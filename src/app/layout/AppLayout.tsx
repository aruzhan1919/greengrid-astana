import { NavLink, Outlet } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@app/model/hooks';
import { selectRole, setRole } from '@app/model/authSlice';
import type { Role } from '@shared/types';

const ROLE_LABELS: Record<Role, string> = {
  guest: 'Гость',
  analyst: 'Аналитик',
  admin: 'Администратор',
};

export function AppLayout() {
  const dispatch = useAppDispatch();
  const role = useAppSelector(selectRole);

  return (
    <div className="shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand__mark" aria-hidden="true" />
          GreenGrid <span className="brand__city">Астана</span>
        </div>
        <nav className="nav">
          <NavLink to="/" end>Сводка</NavLink>
          <NavLink to="/grid">Реестр ячеек</NavLink>
          <NavLink to="/scenarios">Сценарии</NavLink>
          {role === 'admin' && <NavLink to="/settings">Настройки</NavLink>}
        </nav>
        <label className="role">
          <span className="muted">Роль</span>
          <select
            className="input input--sm"
            value={role}
            onChange={(e) => dispatch(setRole(e.target.value as Role))}
          >
            {(Object.keys(ROLE_LABELS) as Role[]).map((r) => (
              <option key={r} value={r}>{ROLE_LABELS[r]}</option>
            ))}
          </select>
        </label>
      </header>

      <main className="main">
        <Outlet />
      </main>

      <footer className="footer">
        Данные: © OpenStreetMap contributors (ODbL) · Open-Meteo / Copernicus CAMS (CC BY 4.0).
        Текущая сборка работает на mock-бэкенде MSW.
      </footer>
    </div>
  );
}
