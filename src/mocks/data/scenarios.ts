import { CITY } from '@shared/config/constants';
import type { Scenario } from '@entities/scenario';

export const initialScenarios: Scenario[] = [
  {
    id: 'sc-1',
    name: `Защитные полосы · ${CITY.name}`,
    description:
      'Лесополосы вдоль магистрали в ячейках с наибольшей пылевой нагрузкой.',
    status: 'calculated',
    budgetKzt: 180000,
    createdAt: '2026-11-28',
    author: 'manager',
    items: [
      { cellId: 'cell-1126', cellCode: `${CITY.prefix}-2322`, plantingType: 'green_belt', areaHa: 4 },
      { cellId: 'cell-1127', cellCode: `${CITY.prefix}-2323`, plantingType: 'trees', areaHa: 4 },
      { cellId: 'cell-1170', cellCode: `${CITY.prefix}-2418`, plantingType: 'shrubs', areaHa: 4 },
    ],
  },
  {
    id: 'sc-2',
    name: `Дворовое озеленение · ${CITY.name}`,
    description: 'Точечные посадки во дворах многоэтажной застройки.',
    status: 'draft',
    budgetKzt: 95000,
    createdAt: '2026-12-05',
    author: 'manager',
    items: [
      { cellId: 'cell-897', cellCode: `${CITY.prefix}-1833`, plantingType: 'trees', areaHa: 4 },
      { cellId: 'cell-898', cellCode: `${CITY.prefix}-1834`, plantingType: 'lawn', areaHa: 4 },
    ],
  },
];
