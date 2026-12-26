import { Link, Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAppSelector } from '@app/model/hooks';
import { selectRole } from '@app/model/authSlice';
import { allowed, roleLabels, type Permission } from '@shared/config/access';
import { cityPath } from '@shared/config/constants';

export function RequireRole({ permission = 'read' }: { permission?: Permission }) {
  const role = useAppSelector(selectRole);
  const { pathname, search } = useLocation();
  if (!role) {
    return <Navigate to={cityPath('/login')} state={{ from: pathname + search }} replace />;
  }
  if (!allowed(role, permission)) {
    return <section className="page">
      <h1 className="page__title">403 · Доступ запрещён</h1>
      <p>У роли «{roleLabels[role]}» нет доступа к разделу «{permission === 'settings' ? 'Настройки' : 'Сценарии'}».</p>
      <Link to={cityPath('/grid')}>Перейти к реестру</Link>
    </section>;
  }
  return <Outlet />;
}
