import { CITY } from '@shared/config/constants';
import { allowed, currentRole } from '@shared/config/access';
import { cellsStore } from './cells';
import { http, HttpResponse, delay } from 'msw';
import type { Scenario } from '@entities/scenario';
import { calcScenarioEffect } from '@entities/scenario';
import { initialScenarios } from '../data/scenarios';

const key = 'jasyl.scenarios.' + CITY.id;
const forbidden = () => HttpResponse.json({ message: 'Доступ запрещён' }, { status: 403 });

function readScenarios(): Scenario[] {
  try {
    const saved = JSON.parse(sessionStorage.getItem(key) || 'null');
    if (Array.isArray(saved)) return saved;
  } catch {
    // Ignore corrupted demo data.
  }
  return initialScenarios;
}
let scenarios = readScenarios();

const withEffect = (s: Scenario) => ({ ...s, effect: calcScenarioEffect(s) });

export const scenariosHandlers = [
  http.get('/api/scenarios', async () => {
    if (!allowed(currentRole(), 'scenarios')) return forbidden();
    await delay(300);
    return HttpResponse.json(scenarios.map(withEffect));
  }),

  http.get('/api/scenarios/:id', async ({ params }) => {
    if (!allowed(currentRole(), 'scenarios')) return forbidden();
    await delay(200);
    const scenario = scenarios.find((s) => s.id === params.id);
    if (!scenario) {
      return HttpResponse.json({ message: 'Сценарий не найден' }, { status: 404 });
    }
    return HttpResponse.json(withEffect(scenario));
  }),

  http.post('/api/scenarios', async ({ request }) => {
    const role = currentRole();
    if (!role || !allowed(role, 'scenarios')) return forbidden();
    await delay(520);
    const body = (await request.json()) as Omit<Scenario, 'id' | 'createdAt' | 'status'>;

    if (!body.name?.trim()) {
      return HttpResponse.json({ message: 'Название обязательно' }, { status: 422 });
    }
    if (!body.items?.length) {
      return HttpResponse.json(
        { message: 'Добавьте хотя бы одну ячейку' },
        { status: 422 },
      );
    }

    const invalid = body.items.some(item => {
      const cell = cellsStore.find(c => c.id === item.cellId && c.code === item.cellCode);
      return !cell || item.areaHa <= 0 || !Number.isInteger(item.areaHa * 2)
        || item.areaHa > cell.plantableShare * cell.areaHa;
    });
    if (invalid || new Set(body.items.map(i => i.cellId)).size !== body.items.length ||
        !calcScenarioEffect(body).withinBudget) {
      return HttpResponse.json({ message: 'Проверьте площадь и бюджет' }, { status: 422 });
    }
    const created: Scenario = {
      ...body,
      author: role,
      id: `sc-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
      status: 'calculated',
    };
    scenarios = [created, ...scenarios];
    sessionStorage.setItem(key, JSON.stringify(scenarios));
    return HttpResponse.json(withEffect(created), { status: 201 });
  }),

  http.delete('/api/scenarios/:id', async ({ params }) => {
    if (!allowed(currentRole(), 'delete')) return forbidden();
    await delay(240);
    scenarios = scenarios.filter((s) => s.id !== params.id);
    sessionStorage.setItem(key, JSON.stringify(scenarios));
    return new HttpResponse(null, { status: 204 });
  }),
];
