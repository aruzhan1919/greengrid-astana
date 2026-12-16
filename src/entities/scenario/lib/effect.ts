import type {
  PlantingType,
  PlantingTypeSpec,
  Scenario,
  ScenarioEffect,
} from '../model/types';

export const PLANTING_SPECS: Record<PlantingType, PlantingTypeSpec> = {
  trees: { id: 'trees', label: 'Деревья', costPerHa: 4800, depositionFactor: 0.34 },
  shrubs: { id: 'shrubs', label: 'Кустарники', costPerHa: 2600, depositionFactor: 0.21 },
  green_belt: {
    id: 'green_belt',
    label: 'Защитная лесополоса',
    costPerHa: 6100,
    depositionFactor: 0.42,
  },
  lawn: { id: 'lawn', label: 'Газон', costPerHa: 900, depositionFactor: 0.08 },
};

/**
 * Оценка эффекта сценария.
 *
 * Упрощённая модель: эффект пропорционален площади и коэффициенту осаждения
 * выбранного типа насаждений с насыщением. Коэффициенты вынесены в PLANTING_SPECS
 * и подлежат уточнению по литературе в рамках диссертационного исследования.
 */
export function calcScenarioEffect(
  scenario: Pick<Scenario, 'budgetKzt' | 'items'>,
): ScenarioEffect {
  let totalCost = 0;
  let totalAreaHa = 0;
  let weightedDeposition = 0;

  for (const item of scenario.items) {
    const spec = PLANTING_SPECS[item.plantingType];
    totalCost += spec.costPerHa * item.areaHa;
    totalAreaHa += item.areaHa;
    weightedDeposition += spec.depositionFactor * item.areaHa;
  }

  const saturation = 1 - Math.exp(-totalAreaHa / 40);
  const pm10Reduction =
    totalAreaHa > 0
      ? Math.round((weightedDeposition / totalAreaHa) * saturation * 100 * 10) / 10
      : 0;
  const dustReduction = Math.round(pm10Reduction * 1.25 * 10) / 10;

  return {
    totalCost: Math.round(totalCost),
    totalAreaHa: Math.round(totalAreaHa * 10) / 10,
    pm10Reduction,
    dustReduction,
    efficiency:
      totalCost > 0 ? Math.round((pm10Reduction / (totalCost / 1000)) * 100) / 100 : 0,
    withinBudget: totalCost <= scenario.budgetKzt,
  };
}
