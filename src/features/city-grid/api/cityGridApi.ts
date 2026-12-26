import { baseApi } from '@shared/api/baseApi';
import type { GridCellWithPriority } from '@entities/cell';

export interface CitySummary {
  cellCount: number;
  meanPm10: number;
  meanDust: number;
  meanGreenShare: number;
  criticalCells: number;
}

/**
 * Эндпоинты фичи city-grid.
 * Внедряются в общий baseApi — кэш и middleware общие, код остаётся в фиче.
 */
export const cityGridApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getCell: build.query<GridCellWithPriority, string>({
      query: (id) => `/cells/${id}`,
      providesTags: (_r, _e, id) => [{ type: 'Cell' as const, id }],
    }),
    getCitySummary: build.query<CitySummary, void>({
      query: () => '/cells/summary/city',
    }),
  }),
});

export const {
  useGetCellQuery,
  useGetCitySummaryQuery,
} = cityGridApi;
