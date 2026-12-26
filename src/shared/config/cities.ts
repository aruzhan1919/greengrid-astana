// Demo grids and district examples, not administrative boundaries.
export const cities = [
  { id: 'astana', name: 'Астана', prefix: 'A', seed: 20261216,
    center: { lat: 51.1605, lon: 71.4704 },
    districts: ['Есиль', 'Алматы', 'Сарыарка', 'Байконыр', 'Нура'] },
  { id: 'almaty', name: 'Алматы', prefix: 'AL', seed: 20261217,
    center: { lat: 43.2389, lon: 76.8897 },
    districts: ['Алмалинский', 'Бостандыкский', 'Ауэзовский', 'Медеуский', 'Турксибский'] },
  { id: 'shymkent', name: 'Шымкент', prefix: 'SH', seed: 20261218,
    center: { lat: 42.32, lon: 69.59 },
    districts: ['Абайский', 'Енбекшинский', 'Каратауский', 'Аль-Фарабийский', 'Туранский'] },
];

export function getCity(id: string | null) {
  const city = cities.find(item => item.id === id) ?? cities[0];
  return { ...city, gridSize: 48, cellStep: 0.0045 };
}
