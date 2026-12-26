import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useAppSelector } from '@app/model/hooks';
import { selectRole } from '@app/model/authSlice';
import { allowed, roleLabels, sessionKey } from '@shared/config/access';
import { cities } from '@shared/config/cities';
import { CITY, cityPath } from '@shared/config/constants';
import { Brand } from './Brand';

export function AppLayout() {
  const role = useAppSelector(selectRole);
  const { pathname } = useLocation();
  if (!role) return null;

  function switchCity(id: string) {
    // Rebuild the mock database and clear city-specific caches and drafts.
    const page = pathname.startsWith('/grid/') ? '/grid' : pathname;
    window.location.assign(page + '?city=' + id);
  }

  function logout() {
    sessionStorage.removeItem(sessionKey);
    window.location.replace(cityPath('/login'));
  }

  return (
    <div className="shell">
      <header className="topbar">
        <Brand />
        <select aria-label="Город" className="input input--sm" value={CITY.id}
          onChange={e => switchCity(e.target.value)}>
          {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <nav className="nav">
          <NavLink to={cityPath('/')} end>Сводка</NavLink>
          <NavLink to={cityPath('/grid')}>Реестр ячеек</NavLink>
          {allowed(role, 'scenarios') && <NavLink to={cityPath('/scenarios')}>Сценарии</NavLink>}
          {allowed(role, 'settings') && <NavLink to={cityPath('/settings')}>Настройки</NavLink>}
        </nav>
        <div className="role">
          <strong>{roleLabels[role]}</strong>
          <button className="btn btn--sm" onClick={logout}>Выйти</button>
        </div>
      </header>
      <main className="main"><Outlet /></main>
      <footer className="footer">
        Jasyl Qala · {CITY.name} · Учебная модель. Все показатели и границы ячеек условные.
      </footer>
    </div>
  );
}
