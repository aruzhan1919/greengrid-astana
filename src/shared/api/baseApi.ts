import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { appConfig } from '@shared/config/env';

/**
 * Единая точка доступа к данным (слой data access).
 *
 * Ни один UI-компонент не вызывает fetch напрямую. Фичи расширяют этот
 * базовый API через injectEndpoints, благодаря чему эндпоинты фичи
 * физически живут в папке фичи, а общий кэш и middleware остаются одни.
 */
export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: appConfig.apiBaseUrl }),
  tagTypes: ['Cell', 'Measurement', 'Scenario'],
  endpoints: () => ({}),
});
