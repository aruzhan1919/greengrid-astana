import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { GridCellFilters, GridCellWithPriority } from '@entities/cell';
import type { Paginated } from '@shared/types';
import { appConfig } from '@shared/config/env';
import { CITY } from '@shared/config/constants';

type Page = Paginated<GridCellWithPriority>;
interface Request { filters: GridCellFilters; fail?: boolean }
interface Registry {
  status: 'idle' | 'loading' | 'success' | 'error';
  activeId?: string;
  data?: Page;
  error?: string;
}

export const fetchCells = createAsyncThunk<Page, Request, { rejectValue: string }>(
  'registry/fetchCells',
  async ({ filters, fail }, { signal, rejectWithValue }) => {
    const params = new URLSearchParams({ city: CITY.id });
    for (const [name, value] of Object.entries(filters)) params.set(name, String(value));
    if (fail) params.set('failMe', '1');
    const response = await fetch(appConfig.apiBaseUrl + '/cells?' + params, { signal });
    if (!response.ok) return rejectWithValue('Не удалось загрузить ячейки (HTTP ' + response.status + ')');
    return await response.json() as Page;
  },
);

const initialState: Registry = { status: 'idle' };
const registry = createSlice({
  name: 'registry',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(fetchCells.pending, (state, action) => {
      state.activeId = action.meta.requestId;
      state.status = 'loading';
      state.error = undefined;
      state.data = undefined;
    }).addCase(fetchCells.fulfilled, (state, action) => {
      if (action.meta.requestId !== state.activeId) return;
      state.status = 'success';
      state.data = action.payload;
      state.activeId = undefined;
    }).addCase(fetchCells.rejected, (state, action) => {
      if (action.meta.requestId !== state.activeId) return;
      state.activeId = undefined;
      state.status = action.meta.aborted ? 'idle' : 'error';
      state.error = action.meta.aborted ? undefined : action.payload ?? 'Проверьте подключение к сети';
    });
  },
  selectors: { selectRegistry: state => state },
});
export const { selectRegistry } = registry.selectors;
export const gridFiltersReducer = registry.reducer;
export const gridFiltersSliceName = registry.name;
