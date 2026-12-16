/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_DATA_SOURCE?: 'mock' | 'live';
  readonly VITE_OPEN_METEO_AQ_URL?: string;
  readonly VITE_OVERPASS_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
