import { Route, Routes } from 'react-router-dom';
import { AppLayout } from '@app/layout/AppLayout';
import { DashboardPage } from '@pages/DashboardPage';
import { GridPage } from '@pages/GridPage';
import { CellPage } from '@pages/CellPage';
import { ScenariosPage } from '@pages/ScenariosPage';
import { SettingsPage } from '@pages/SettingsPage';
import { NotFoundPage } from '@pages/NotFoundPage';
import { RequireRole } from './RequireRole';

export function AppRouter() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="grid" element={<GridPage />} />
        <Route path="grid/:cellId" element={<CellPage />} />
        <Route path="scenarios" element={<ScenariosPage />} />
        <Route
          path="settings"
          element={
            <RequireRole allow={['admin']}>
              <SettingsPage />
            </RequireRole>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
