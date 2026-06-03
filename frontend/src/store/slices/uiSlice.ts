import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface ToastState {
  open: boolean;
  message: string;
  severity: 'success' | 'info' | 'warning' | 'error';
}

interface UiState {
  sidebarOpen: boolean;
  toast: ToastState;
}

const initialState: UiState = {
  sidebarOpen: true,
  toast: {
    open: false,
    message: '',
    severity: 'info',
  },
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload;
    },
    showToast: (
      state,
      action: PayloadAction<{ message: string; severity?: 'success' | 'info' | 'warning' | 'error' }>
    ) => {
      state.toast.open = true;
      state.toast.message = action.payload.message;
      state.toast.severity = action.payload.severity || 'info';
    },
    hideToast: (state) => {
      state.toast.open = false;
    },
  },
});

export const { toggleSidebar, setSidebarOpen, showToast, hideToast } = uiSlice.actions;
export default uiSlice.reducer;
