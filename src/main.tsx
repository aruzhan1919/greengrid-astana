import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '@app/App';
import { appConfig } from '@shared/config/env';
import './styles.css';

async function bootstrap() {
  if (appConfig.dataSource === 'mock') {
    const { worker } = await import('@mocks/browser');
    await worker.start({ onUnhandledRequest: 'bypass' });
  }

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

// Discard snapshots of a previous login/city when navigating through browser history.
window.addEventListener('pageshow', event => {
  if (event.persisted) window.location.reload();
});

void bootstrap();
