import { PRIORITY_WEIGHTS, WHO_DAILY_LIMIT } from '@shared/config/constants';
import type { GridCell, PriorityBreakdown } from '../model/types';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Индекс приоритета озеленения (ИПО).
 *
 * Чистая функция без зависимостей от React и store — ядро доменной логики,
 * переиспользуемое в UI, в тестах и в будущем воркере-оптимизаторе (задание 2).
 * Формула намеренно прозрачна: это оценочная модель, а не модель
 * атмосферной дисперсии.
 */
export function calcPriority(cell: GridCell): PriorityBreakdown {
  const pollution =
    clamp01(
      (cell.pollutants.pm10 / WHO_DAILY_LIMIT.pm10 +
        cell.pollutants.pm2_5 / WHO_DAILY_LIMIT.pm2_5 +
        cell.pollutants.dust / WHO_DAILY_LIMIT.dust) /
        3 /
        2,
    ) * 100;

  const greenDeficit = clamp01(1 - cell.greenShare / 0.3) * 100;
  const dustSources = clamp01(cell.roadLengthKm / 6) * 100;
  const population = clamp01(cell.buildingDensity / 25) * 100;

  const total =
    pollution * PRIORITY_WEIGHTS.pollution +
    greenDeficit * PRIORITY_WEIGHTS.greenDeficit +
    dustSources * PRIORITY_WEIGHTS.dustSources +
    population * PRIORITY_WEIGHTS.population;

  return {
    total: Math.round(total * 10) / 10,
    pollution: Math.round(pollution),
    greenDeficit: Math.round(greenDeficit),
    dustSources: Math.round(dustSources),
    population: Math.round(population),
  };
}

export type PriorityLevel = 'low' | 'medium' | 'high' | 'critical';

export const priorityLevel = (total: number): PriorityLevel =>
  total >= 70 ? 'critical' : total >= 55 ? 'high' : total >= 40 ? 'medium' : 'low';

export const PRIORITY_LEVEL_LABEL: Record<PriorityLevel, string> = {
  critical: 'Критический',
  high: 'Высокий',
  medium: 'Средний',
  low: 'Низкий',
};
