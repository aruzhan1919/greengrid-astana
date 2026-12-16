import { CITY } from '@shared/config/constants';
import type { GridCell } from '@entities/cell';

const DISTRICTS = ['Есиль', 'Алматы', 'Сарыарка', 'Байконыр', 'Нура'];

/** Детерминированный ГПСЧ — одинаковый набор данных при каждом запуске. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Генерация сетки ячеек.
 *
 * В рабочей версии эти данные приходят из Overpass API (геометрия, зелёные зоны,
 * дороги, здания) и Open-Meteo CAMS (концентрации). На этапе задания 1
 * используется детерминированная генерация с теми же полями и единицами.
 */
export function generateCells(count = CITY.gridSize * CITY.gridSize): GridCell[] {
  const rnd = mulberry32(20261216);
  const cells: GridCell[] = [];

  for (let i = 0; i < count; i += 1) {
    const row = Math.floor(i / CITY.gridSize);
    const col = i % CITY.gridSize;
    const dx = col - CITY.gridSize / 2;
    const dy = row - CITY.gridSize / 2;
    const distance = Math.sqrt(dx * dx + dy * dy) / (CITY.gridSize / 2);

    // Ближе к центру — выше трафик и застройка, меньше зелени.
    const centrality = Math.max(0, 1 - distance);
    const noise = rnd();

    const roadLengthKm = Math.round((centrality * 5.5 + noise * 1.5) * 100) / 100;
    const buildingDensity = Math.round((centrality * 22 + noise * 8) * 10) / 10;
    const greenShare = Math.round(Math.min(0.62, (1 - centrality) * 0.45 + noise * 0.18) * 100) / 100;

    const pm10 = Math.round((28 + centrality * 46 + noise * 18) * 10) / 10;
    const pm25 = Math.round((pm10 * 0.47 + noise * 5) * 10) / 10;
    const dust = Math.round((18 + centrality * 38 + noise * 22) * 10) / 10;
    const no2 = Math.round((9 + centrality * 29 + noise * 9) * 10) / 10;

    cells.push({
      id: `cell-${i}`,
      code: `A-${String(row).padStart(2, '0')}${String(col).padStart(2, '0')}`,
      district: DISTRICTS[Math.floor(noise * DISTRICTS.length)],
      centroid: {
        lat: Math.round((CITY.center.lat + dy * CITY.cellStep) * 1e5) / 1e5,
        lon: Math.round((CITY.center.lon + dx * CITY.cellStep * 1.6) * 1e5) / 1e5,
      },
      areaHa: 25,
      greenShare,
      roadLengthKm,
      buildingDensity,
      pollutants: { pm10, pm2_5: pm25, dust, nitrogen_dioxide: no2 },
      plantableShare: Math.round(Math.max(0.02, 0.35 - greenShare * 0.4 + noise * 0.1) * 100) / 100,
    });
  }

  return cells;
}
