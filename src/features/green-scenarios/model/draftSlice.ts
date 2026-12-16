import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ScenarioDraft, ScenarioItem } from '@entities/scenario';

const initialState: ScenarioDraft = {
  step: 1,
  name: '',
  description: '',
  budgetKzt: 120000,
  items: [],
};

/**
 * Черновик сценария.
 * Отдельный срез, потому что на неделях 6–7 он станет многошаговым мастером
 * с валидацией через Zod; структура step/items заложена заранее.
 */
const draftSlice = createSlice({
  name: 'scenarioDraft',
  initialState,
  reducers: {
    setField: (
      state,
      action: PayloadAction<{ field: 'name' | 'description'; value: string }>,
    ) => {
      state[action.payload.field] = action.payload.value;
    },
    setBudget: (state, action: PayloadAction<number>) => {
      state.budgetKzt = action.payload;
    },
    addItem: (state, action: PayloadAction<ScenarioItem>) => {
      const existing = state.items.find((i) => i.cellId === action.payload.cellId);
      if (existing) {
        existing.areaHa = action.payload.areaHa;
        existing.plantingType = action.payload.plantingType;
      } else {
        state.items.push(action.payload);
      }
    },
    removeItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((i) => i.cellId !== action.payload);
    },
    resetDraft: () => initialState,
  },
  selectors: {
    selectDraft: (state) => state,
  },
});

export const { setField, setBudget, addItem, removeItem, resetDraft } =
  draftSlice.actions;
export const { selectDraft } = draftSlice.selectors;
export const scenarioDraftReducer = draftSlice.reducer;
export const scenarioDraftSliceName = draftSlice.name;
