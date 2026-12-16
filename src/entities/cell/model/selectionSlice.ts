import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

/**
 * Разделяемый выбор ячейки.
 *
 * Живёт на уровне сущности, а не внутри фичи: три независимые фичи
 * (city-grid, air-quality, green-scenarios) реагируют на один и тот же выбор,
 * но не импортируют друг друга. Это и есть «взаимодействие между
 * независимыми компонентами» из задания 3.
 */
interface SelectionState {
  selectedCellId: string | null;
}

const initialState: SelectionState = { selectedCellId: null };

const selectionSlice = createSlice({
  name: 'cellSelection',
  initialState,
  reducers: {
    selectCell: (state, action: PayloadAction<string>) => {
      state.selectedCellId = action.payload;
    },
    clearSelection: (state) => {
      state.selectedCellId = null;
    },
  },
  selectors: {
    selectSelectedCellId: (state) => state.selectedCellId,
  },
});

export const { selectCell, clearSelection } = selectionSlice.actions;
export const { selectSelectedCellId } = selectionSlice.selectors;
export const selectionReducer = selectionSlice.reducer;
export const selectionSliceName = selectionSlice.name;
