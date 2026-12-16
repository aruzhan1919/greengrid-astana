import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Role } from '@shared/types';

interface AuthState {
  role: Role;
  userName: string;
}

const initialState: AuthState = { role: 'analyst', userName: 'Демо-пользователь' };

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setRole: (state, action: PayloadAction<Role>) => {
      state.role = action.payload;
    },
  },
  selectors: {
    selectRole: (state) => state.role,
    selectUserName: (state) => state.userName,
  },
});

export const { setRole } = authSlice.actions;
export const { selectRole, selectUserName } = authSlice.selectors;
export const authReducer = authSlice.reducer;
export const authSliceName = authSlice.name;
