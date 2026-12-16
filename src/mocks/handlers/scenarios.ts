import { http, HttpResponse, delay } from 'msw';
import type { Scenario } from '@entities/scenario';
import { calcScenarioEffect } from '@entities/scenario';
import { initialScenarios } from '../data/scenarios';

let scenarios: Scenario[] = [...initialScenarios];

const withEffect = (s: Scenario) => ({ ...s, effect: calcScenarioEffect(s) });

export const scenariosHandlers = [
  http.get('/api/scenarios', async () => {
    await delay(300);
    return HttpResponse.json(scenarios.map(withEffect));
  }),

  http.get('/api/scenarios/:id', async ({ params }) => {
    await delay(200);
    const scenario = scenarios.find((s) => s.id === params.id);
    if (!scenario) {
      return HttpResponse.json({ message: 'Сценарий не найден' }, { status: 404 });
    }
    return HttpResponse.json(withEffect(scenario));
  }),

  http.post('/api/scenarios', async ({ request }) => {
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

    const created: Scenario = {
      ...body,
      id: `sc-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
      status: 'calculated',
    };
    scenarios = [created, ...scenarios];
    return HttpResponse.json(withEffect(created), { status: 201 });
  }),

  http.delete('/api/scenarios/:id', async ({ params }) => {
    await delay(240);
    scenarios = scenarios.filter((s) => s.id !== params.id);
    return new HttpResponse(null, { status: 204 });
  }),
];
