import type { Measurement } from '@entities/measurement';
import type { GridCell } from '@entities/cell';

/**
 * Суточный ряд за N дней для конкретной ячейки.
 * Форма ответа повторяет Open-Meteo Air Quality API (hourly → агрегация в сутки).
 */
export function generateSeries(cell: GridCell, days = 30): Measurement[] {
  const points: Measurement[] = [];
  const end = new Date('2026-12-15T00:00:00Z');

  for (let d = days - 1; d >= 0; d -= 1) {
    const date = new Date(end);
    date.setUTCDate(end.getUTCDate() - d);

    // Зимний отопительный сезон: рост к середине периода + недельная волна.
    const season = 1 + 0.28 * Math.sin((d / days) * Math.PI);
    const weekly = 1 + 0.12 * Math.sin((d / 7) * Math.PI * 2);
    const jitter = 0.9 + ((d * 37) % 23) / 100;
    const k = season * weekly * jitter;

    points.push({
      date: date.toISOString().slice(0, 10),
      values: {
        pm10: Math.round(cell.pollutants.pm10 * k * 10) / 10,
        pm2_5: Math.round(cell.pollutants.pm2_5 * k * 10) / 10,
        dust: Math.round(cell.pollutants.dust * k * 10) / 10,
        nitrogen_dioxide: Math.round(cell.pollutants.nitrogen_dioxide * k * 10) / 10,
      },
    });
  }

  return points;
}
