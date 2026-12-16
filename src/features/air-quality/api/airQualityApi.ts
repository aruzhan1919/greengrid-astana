import { baseApi } from '@shared/api/baseApi';
import type { MeasurementSeries } from '@entities/measurement';

export const airQualityApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getMeasurements: build.query<MeasurementSeries, { cellId: string; days: number }>({
      query: ({ cellId, days }) => ({
        url: `/cells/${cellId}/measurements`,
        params: { days },
      }),
      providesTags: (_r, _e, arg) => [{ type: 'Measurement' as const, id: arg.cellId }],
    }),
  }),
});

export const { useGetMeasurementsQuery } = airQualityApi;
