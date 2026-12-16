import { http, HttpResponse, delay } from 'msw';
import { generateSeries } from '../data/generateMeasurements';
import { cellsStore } from './cells';

export const measurementsHandlers = [
  http.get('/api/cells/:id/measurements', async ({ params, request }) => {
    await delay(420);
    const url = new URL(request.url, 'http://localhost');
    const days = Number(url.searchParams.get('days') ?? 30);
    const cell = cellsStore.find((c) => c.id === params.id);

    if (!cell) {
      return HttpResponse.json({ message: 'Ячейка не найдена' }, { status: 404 });
    }

    const points = generateSeries(cell, days);
    return HttpResponse.json({
      cellId: cell.id,
      from: points[0].date,
      to: points[points.length - 1].date,
      points,
      source: 'mock',
    });
  }),
];
