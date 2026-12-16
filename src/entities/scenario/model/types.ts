export type PlantingType = 'trees' | 'shrubs' | 'green_belt' | 'lawn';

export interface PlantingTypeSpec {
  id: PlantingType;
  label: string;
  /** Стоимость озеленения 1 га, тыс. тенге. */
  costPerHa: number;
  /** Коэффициент осаждения пыли, доля снижения PM10 на 1 единицу покрытия. */
  depositionFactor: number;
}

export type ScenarioStatus = 'draft' | 'calculated' | 'archived';

export interface ScenarioItem {
  cellId: string;
  cellCode: string;
  plantingType: PlantingType;
  /** Озеленяемая площадь, га. */
  areaHa: number;
}

export interface Scenario {
  id: string;
  name: string;
  description: string;
  status: ScenarioStatus;
  budgetKzt: number;
  createdAt: string;
  author: string;
  items: ScenarioItem[];
}

export interface ScenarioEffect {
  /** Суммарная стоимость, тыс. тенге. */
  totalCost: number;
  /** Озеленяемая площадь, га. */
  totalAreaHa: number;
  /** Ожидаемое снижение средневзвешенной PM10, %. */
  pm10Reduction: number;
  /** Ожидаемое снижение пылевой нагрузки, %. */
  dustReduction: number;
  /** Эффективность: снижение PM10 на миллион тенге. */
  efficiency: number;
  withinBudget: boolean;
}

export interface ScenarioDraft {
  step: number;
  name: string;
  description: string;
  budgetKzt: number;
  items: ScenarioItem[];
}
