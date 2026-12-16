import { baseApi } from '@shared/api/baseApi';
import type { Scenario, ScenarioEffect } from '@entities/scenario';

export type ScenarioWithEffect = Scenario & { effect: ScenarioEffect };

export type CreateScenarioPayload = Pick<
  Scenario,
  'name' | 'description' | 'budgetKzt' | 'items' | 'author'
>;

export const scenariosApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getScenarios: build.query<ScenarioWithEffect[], void>({
      query: () => '/scenarios',
      providesTags: ['Scenario'],
    }),
    createScenario: build.mutation<ScenarioWithEffect, CreateScenarioPayload>({
      query: (body) => ({ url: '/scenarios', method: 'POST', body }),
      invalidatesTags: ['Scenario'],
    }),
    deleteScenario: build.mutation<void, string>({
      query: (id) => ({ url: `/scenarios/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Scenario'],
    }),
  }),
});

export const {
  useGetScenariosQuery,
  useCreateScenarioMutation,
  useDeleteScenarioMutation,
} = scenariosApi;
