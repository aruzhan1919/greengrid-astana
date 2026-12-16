import { POLLUTANTS, WHO_DAILY_LIMIT, type PollutantKey } from '@shared/config/constants';
import type { Measurement, MeasurementStats } from '../model/types';

export function calcStats(points: Measurement[]): MeasurementStats[] {
  if (points.length === 0) return [];
  return POLLUTANTS.map((pollutant: PollutantKey) => {
    const values = points.map((p) => p.values[pollutant]);
    const sum = values.reduce((acc, v) => acc + v, 0);
    return {
      pollutant,
      mean: Math.round((sum / values.length) * 10) / 10,
      max: Math.round(Math.max(...values) * 10) / 10,
      exceedanceDays: values.filter((v) => v > WHO_DAILY_LIMIT[pollutant]).length,
    };
  });
}
