import type { Role } from '@shared/types';

export const roleLabels: Record<Role, string> = {
  user: 'Пользователь', manager: 'Менеджер', admin: 'Администратор',
};
export const roles = Object.keys(roleLabels) as Role[];
export const demoPassword = 'demo123';
export const sessionKey = 'jasyl.session';

export function asRole(value: string | null): Role | null {
  return roles.find(role => role === value) ?? null;
}

export function authenticate(name: string, password: string) {
  return password === demoPassword ? asRole(name.trim().toLowerCase()) : null;
}

export function currentRole() {
  return asRole(sessionStorage.getItem(sessionKey));
}

export type Permission = 'read' | 'scenarios' | 'delete' | 'settings';
const grants: Record<Role, Permission[]> = {
  user: ['read'],
  manager: ['read', 'scenarios'],
  admin: ['read', 'scenarios', 'delete', 'settings'],
};
export function allowed(role: Role | null, permission: Permission) {
  return role !== null && grants[role].includes(permission);
}
