import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { appConfig, type AppConfig } from '@shared/config/env';

const AppConfigContext = createContext<AppConfig>(appConfig);

/**
 * Context/Provider-граница для конфигурации.
 * Аналог иерархического DI в Angular: значение можно переопределить
 * для поддерева компонентов — например, в тестах или в Storybook.
 */
export function AppConfigProvider({
  children,
  value,
}: {
  children: ReactNode;
  value?: Partial<AppConfig>;
}) {
  const merged = useMemo(() => ({ ...appConfig, ...value }), [value]);
  return <AppConfigContext.Provider value={merged}>{children}</AppConfigContext.Provider>;
}

export const useAppConfig = () => useContext(AppConfigContext);
