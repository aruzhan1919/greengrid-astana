import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AppLayout } from '@app/layout/AppLayout';
import { LoginPage } from '@pages/LoginPage';
import { NotFoundPage } from '@pages/NotFoundPage';
import { Spinner } from '@shared/ui';
import { RequireRole } from './RequireRole';

const Dashboard = lazy(() => import('@pages/DashboardPage').then(m => ({ default: m.DashboardPage })));
const Grid = lazy(() => import('@pages/GridPage').then(m => ({ default: m.GridPage })));
const Cell = lazy(() => import('@pages/CellPage').then(m => ({ default: m.CellPage })));
const Scenarios = lazy(() => import('@pages/ScenariosPage').then(m => ({ default: m.ScenariosPage })));
const Settings = lazy(() => import('@pages/SettingsPage').then(m => ({ default: m.SettingsPage })));

export function AppRouter() {
  return (
    <Suspense fallback={<Spinner label="Открываем раздел…" />}>
      <Routes>
        <Route path="login" element={<LoginPage />} />
        <Route element={<RequireRole />}>
          <Route element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="grid">
              <Route index element={<Grid />} />
              <Route path=":cellId" element={<Cell />} />
            </Route>
            <Route element={<RequireRole permission="scenarios" />}>
              <Route path="scenarios" element={<Scenarios />} />
            </Route>
            <Route element={<RequireRole permission="settings" />}>
              <Route path="settings" element={<Settings />} />
            </Route>
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Route>
      </Routes>
    </Suspense>
  );
}
