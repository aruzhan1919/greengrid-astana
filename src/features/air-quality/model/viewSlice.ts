import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { PollutantKey } from '@shared/config/constants';

interface AirQualityViewState {
  pollutant: PollutantKey;
  days: number;
}

const initialState: AirQualityViewState = { pollutant: 'pm10', days: 30 };

const viewSlice = createSlice({
  name: 'airQualityView',
  initialState,
  reducers: {
    setPollutant: (state, action: PayloadAction<PollutantKey>) => {
      state.pollutant = action.payload;
    },
    setDays: (state, action: PayloadAction<number>) => {
      state.days = action.payload;
    },
  },
  selectors: {
    selectAirQualityView: (state) => state,
  },
});

export const { setPollutant, setDays } = viewSlice.actions;
export const { selectAirQualityView } = viewSlice.selectors;
export const airQualityViewReducer = viewSlice.reducer;
export const airQualityViewSliceName = viewSlice.name;
