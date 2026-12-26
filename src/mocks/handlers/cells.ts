import { http, HttpResponse, delay } from 'msw';
import { calcPriority } from '@entities/cell';
import type { GridCell } from '@entities/cell';
import { generateCells } from '../data/generateCells';

const cells: GridCell[] = generateCells();
export const cellsStore = cells;

export const cellsHandlers = [
  http.get('/api/cells', async ({ request }) => {
    const url = new URL(request.url, 'http://localhost');
    await delay(url.searchParams.get('failMe') === '1' ? 3000 : 320);
    const search = (url.searchParams.get('search') ?? '').trim().toLowerCase();
    const district = url.searchParams.get('district') ?? 'all';
    const minPriority = Number(url.searchParams.get('minPriority') ?? 0);
    const sortBy = url.searchParams.get('sortBy') ?? 'priority';
    const page = Number(url.searchParams.get('page') ?? 1);
    const pageSize = Number(url.searchParams.get('pageSize') ?? 25);

    // Имитация нестабильной сети, чтобы ветка error была воспроизводимой.
    if (url.searchParams.get('failMe') === '1') {
      return HttpResponse.json({ message: 'Источник данных недоступен' }, { status: 503 });
    }

    let result = cells.map((cell) => ({ ...cell, priority: calcPriority(cell) }));

    if (search) {
      result = result.filter(
        (c) =>
          c.code.toLowerCase().includes(search) ||
          c.district.toLowerCase().includes(search),
      );
    }
    if (district !== 'all') result = result.filter((c) => c.district === district);
    if (minPriority > 0) result = result.filter((c) => c.priority.total >= minPriority);

    result.sort((a, b) =>
      sortBy === 'pm10'
        ? b.pollutants.pm10 - a.pollutants.pm10
        : sortBy === 'greenShare'
          ? a.greenShare - b.greenShare
          : b.priority.total - a.priority.total,
    );

    const total = result.length;
    const start = (page - 1) * pageSize;

    return HttpResponse.json({
      items: result.slice(start, start + pageSize),
      total,
      page,
      pageSize,
    });
  }),

  http.get('/api/cells/districts', async () => {
    await delay(120);
    return HttpResponse.json([...new Set(cells.map((c) => c.district))].sort());
  }),

  http.get('/api/cells/:id', async ({ params }) => {
    await delay(220);
    const cell = cells.find((c) => c.id === params.id);
    if (!cell) {
      return HttpResponse.json({ message: 'Ячейка не найдена' }, { status: 404 });
    }
    return HttpResponse.json({ ...cell, priority: calcPriority(cell) });
  }),

  http.get('/api/cells/summary/city', async () => {
    await delay(260);
    const withPriority = cells.map((c) => ({ ...c, priority: calcPriority(c) }));
    const mean = (fn: (c: (typeof withPriority)[number]) => number) =>
      Math.round((withPriority.reduce((a, c) => a + fn(c), 0) / withPriority.length) * 10) / 10;

    return HttpResponse.json({
      cellCount: withPriority.length,
      meanPm10: mean((c) => c.pollutants.pm10),
      meanDust: mean((c) => c.pollutants.dust),
      meanGreenShare: mean((c) => c.greenShare * 100),
      criticalCells: withPriority.filter((c) => c.priority.total >= 70).length,
    });
  }),
];
