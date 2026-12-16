export const CITY = {
  id: 'astana',
  name: 'Астана',
  center: { lat: 51.1605, lon: 71.4704 },
  /** Шаг сетки в градусах (~500 м по широте). */
  cellStep: 0.0045,
  gridSize: 48,
} as const;

export const POLLUTANTS = ['pm10', 'pm2_5', 'dust', 'nitrogen_dioxide'] as const;
export type PollutantKey = (typeof POLLUTANTS)[number];

export const POLLUTANT_LABELS: Record<PollutantKey, string> = {
  pm10: 'PM10',
  pm2_5: 'PM2.5',
  dust: 'Пыль (dust)',
  nitrogen_dioxide: 'NO₂',
};

/** Предельно допустимые среднесуточные концентрации, мкг/м³ (ориентир ВОЗ). */
export const WHO_DAILY_LIMIT: Record<PollutantKey, number> = {
  pm10: 45,
  pm2_5: 15,
  dust: 50,
  nitrogen_dioxide: 25,
};

export const PRIORITY_WEIGHTS = {
  pollution: 0.4,
  greenDeficit: 0.25,
  dustSources: 0.2,
  population: 0.15,
} as const;
