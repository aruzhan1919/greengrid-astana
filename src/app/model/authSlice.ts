import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Role } from '@shared/types';
import { currentRole } from '@shared/config/access';

const authSlice = createSlice({
  name: 'auth',
  initialState: { role: currentRole() },
  reducers: {
    setSession(state, action: PayloadAction<Role | null>) {
      state.role = action.payload;
    },
  },
  selectors: { selectRole: state => state.role },
});

export const { setSession } = authSlice.actions;
export const { selectRole } = authSlice.selectors;
export const authReducer = authSlice.reducer;
export const authSliceName = authSlice.name;
