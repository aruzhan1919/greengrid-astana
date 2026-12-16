import type { Scenario } from '@entities/scenario';

export const initialScenarios: Scenario[] = [
  {
    id: 'sc-1',
    name: 'Защитные полосы вдоль пр. Туран',
    description:
      'Лесополосы вдоль магистрали в ячейках с наибольшей пылевой нагрузкой.',
    status: 'calculated',
    budgetKzt: 180000,
    createdAt: '2026-11-28',
    author: 'analyst',
    items: [
      { cellId: 'cell-1130', cellCode: 'A-2322', plantingType: 'green_belt', areaHa: 12 },
      { cellId: 'cell-1131', cellCode: 'A-2323', plantingType: 'trees', areaHa: 8 },
      { cellId: 'cell-1178', cellCode: 'A-2418', plantingType: 'shrubs', areaHa: 6 },
    ],
  },
  {
    id: 'sc-2',
    name: 'Дворовое озеленение, Алматинский район',
    description: 'Точечные посадки во дворах многоэтажной застройки.',
    status: 'draft',
    budgetKzt: 95000,
    createdAt: '2026-12-05',
    author: 'analyst',
    items: [
      { cellId: 'cell-905', cellCode: 'A-1833', plantingType: 'trees', areaHa: 5.5 },
      { cellId: 'cell-906', cellCode: 'A-1834', plantingType: 'lawn', areaHa: 9 },
    ],
  },
];
