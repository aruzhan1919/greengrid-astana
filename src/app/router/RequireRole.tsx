import { Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useAppSelector } from '@app/model/hooks';
import { selectRole } from '@app/model/authSlice';
import type { Role } from '@shared/types';

/**
 * Guard маршрута. На неделе 6 курса расширяется до полноценного RBAC
 * с вложенными защищёнными маршрутами.
 */
export function RequireRole({
  allow,
  children,
}: {
  allow: Role[];
  children: ReactNode;
}) {
  const role = useAppSelector(selectRole);
  if (!allow.includes(role)) return <Navigate to="/" replace />;
  return <>{children}</>;
}
