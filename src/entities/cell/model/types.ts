import type { PollutantKey } from '@shared/config/constants';

/** Территориальная ячейка городской сетки — базовая единица анализа. */
export interface GridCell {
  id: string;
  code: string;
  district: string;
  centroid: { lat: number; lon: number };
  /** Площадь ячейки, га. */
  areaHa: number;
  /** Доля озеленённой площади, 0..1. */
  greenShare: number;
  /** Протяжённость магистралей в ячейке, км (прокси источника пыли). */
  roadLengthKm: number;
  /** Плотность застройки, зданий на га (прокси экспонированного населения). */
  buildingDensity: number;
  /** Средние концентрации за расчётный период, мкг/м³. */
  pollutants: Record<PollutantKey, number>;
  /** Доля площади, пригодной под посадки, 0..1. */
  plantableShare: number;
}

export interface GridCellFilters {
  search: string;
  district: string | 'all';
  minPriority: number;
  sortBy: 'priority' | 'pm10' | 'greenShare';
  page: number;
  pageSize: number;
}

export interface PriorityBreakdown {
  /** Итоговый индекс приоритета озеленения, 0..100. */
  total: number;
  pollution: number;
  greenDeficit: number;
  dustSources: number;
  population: number;
}

export interface GridCellWithPriority extends GridCell {
  priority: PriorityBreakdown;
}
