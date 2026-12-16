import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { baseApi } from '@shared/api/baseApi';
import { selectionReducer, selectionSliceName } from '@entities/cell';
import { gridFiltersReducer, gridFiltersSliceName } from '@features/city-grid';
import { airQualityViewReducer, airQualityViewSliceName } from '@features/air-quality';
import { scenarioDraftReducer, scenarioDraftSliceName } from '@features/green-scenarios';
import { authReducer, authSliceName } from './authSlice';

/**
 * Композиционный корень состояния.
 *
 * Единственное место, где слой app знает обо всех фичах. Сами фичи
 * экспортируют только свои редьюсеры и не знают ни о store, ни друг о друге.
 */
export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,
    [authSliceName]: authReducer,
    [selectionSliceName]: selectionReducer,
    [gridFiltersSliceName]: gridFiltersReducer,
    [airQualityViewSliceName]: airQualityViewReducer,
    [scenarioDraftSliceName]: scenarioDraftReducer,
  },
  middleware: (getDefault) => getDefault().concat(baseApi.middleware),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
