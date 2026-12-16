import type { PollutantKey } from '@shared/config/constants';

/** Суточное наблюдение по ячейке. */
export interface Measurement {
  date: string;
  values: Record<PollutantKey, number>;
}

export interface MeasurementSeries {
  cellId: string;
  from: string;
  to: string;
  points: Measurement[];
  source: 'open-meteo-cams' | 'mock';
}

export interface MeasurementStats {
  pollutant: PollutantKey;
  mean: number;
  max: number;
  exceedanceDays: number;
}
