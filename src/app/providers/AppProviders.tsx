import type { ReactNode } from 'react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { store } from '@app/model/store';
import { AppConfigProvider } from './AppConfigProvider';

/**
 * Композиция провайдеров приложения.
 *
 * Внедрение зависимостей в React выполняется через границы провайдеров:
 * store (Redux Provider), конфигурация источников данных (AppConfigProvider),
 * маршрутизация (BrowserRouter). Компоненты получают зависимости из контекста,
 * а не импортируют их напрямую.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <Provider store={store}>
      <AppConfigProvider>
        <BrowserRouter>{children}</BrowserRouter>
      </AppConfigProvider>
    </Provider>
  );
}
