export const defaults = { pollution: 40, greenDeficit: 25, dustSources: 20, population: 15 };
export type Weights = typeof defaults;
export const weightKeys = Object.keys(defaults) as (keyof Weights)[];
export const labels: Record<keyof Weights, string> = {
  pollution: 'Загрязнение воздуха', greenDeficit: 'Дефицит зелени',
  dustSources: 'Источники пыли', population: 'Плотность застройки',
};
export function validWeights(values: Weights) {
  return Boolean(values) && weightKeys.every(k => Number.isInteger(values[k]) && values[k] >= 0)
    && weightKeys.reduce((sum, k) => sum + values[k], 0) === 100;
}
export function readWeights(key: string): Weights {
  try {
    const data = JSON.parse(sessionStorage.getItem(key) || 'null');
    return validWeights(data) ? data : defaults;
  } catch {
    return defaults;
  }
}
