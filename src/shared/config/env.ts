/**
 * Единая точка доступа к конфигурации окружения.
 * Ни один модуль фич не читает import.meta.env напрямую — это упрощает
 * подмену конфигурации в тестах и при переходе на SSR (Next.js, неделя 9).
 */
export type DataSource = 'mock' | 'live';

export interface AppConfig {
  dataSource: DataSource;
  openMeteoAirQualityUrl: string;
  overpassUrl: string;
  apiBaseUrl: string;
}

export const appConfig: AppConfig = {
  dataSource: (import.meta.env.VITE_DATA_SOURCE as DataSource) ?? 'mock',
  openMeteoAirQualityUrl:
    import.meta.env.VITE_OPEN_METEO_AQ_URL ??
    'https://air-quality-api.open-meteo.com/v1/air-quality',
  overpassUrl:
    import.meta.env.VITE_OVERPASS_URL ?? 'https://overpass-api.de/api/interpreter',
  apiBaseUrl: '/api',
};
