import { getCity } from './cities';
import { readWeights } from './weights';

export const CITY = getCity(new URLSearchParams(window.location.search).get('city'));
export const cityPath = (path: string) => path + '?city=' + CITY.id;
export const weightsKey = 'jasyl.weights.' + CITY.id;
export const percentages = readWeights(weightsKey);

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
  pollution: percentages.pollution / 100,
  greenDeficit: percentages.greenDeficit / 100,
  dustSources: percentages.dustSources / 100,
  population: percentages.population / 100,
};
