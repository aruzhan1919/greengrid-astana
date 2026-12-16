import { baseApi } from '@shared/api/baseApi';
import type { GridCellFilters, GridCellWithPriority } from '@entities/cell';
import type { Paginated } from '@shared/types';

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
    getCells: build.query<Paginated<GridCellWithPriority>, GridCellFilters>({
      query: (filters) => ({
        url: '/cells',
        params: {
          search: filters.search,
          district: filters.district,
          minPriority: filters.minPriority,
          sortBy: filters.sortBy,
          page: filters.page,
          pageSize: filters.pageSize,
        },
      }),
      providesTags: ['Cell'],
    }),
    getCell: build.query<GridCellWithPriority, string>({
      query: (id) => `/cells/${id}`,
      providesTags: (_r, _e, id) => [{ type: 'Cell' as const, id }],
    }),
    getDistricts: build.query<string[], void>({
      query: () => '/cells/districts',
    }),
    getCitySummary: build.query<CitySummary, void>({
      query: () => '/cells/summary/city',
    }),
  }),
});

export const {
  useGetCellsQuery,
  useGetCellQuery,
  useGetDistrictsQuery,
  useGetCitySummaryQuery,
} = cityGridApi;
