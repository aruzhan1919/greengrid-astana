import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { GridCellFilters } from '@entities/cell';

const initialState: GridCellFilters = {
  search: '',
  district: 'all',
  minPriority: 0,
  sortBy: 'priority',
  page: 1,
  pageSize: 25,
};

const filtersSlice = createSlice({
  name: 'gridFilters',
  initialState,
  reducers: {
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
      state.page = 1;
    },
    setDistrict: (state, action: PayloadAction<string>) => {
      state.district = action.payload;
      state.page = 1;
    },
    setMinPriority: (state, action: PayloadAction<number>) => {
      state.minPriority = action.payload;
      state.page = 1;
    },
    setSortBy: (state, action: PayloadAction<GridCellFilters['sortBy']>) => {
      state.sortBy = action.payload;
      state.page = 1;
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },
    resetFilters: () => initialState,
  },
  selectors: {
    selectFilters: (state) => state,
  },
});

export const {
  setSearch,
  setDistrict,
  setMinPriority,
  setSortBy,
  setPage,
  resetFilters,
} = filtersSlice.actions;
export const { selectFilters } = filtersSlice.selectors;
export const gridFiltersReducer = filtersSlice.reducer;
export const gridFiltersSliceName = filtersSlice.name;
