import { setupWorker } from 'msw/browser';
import { cellsHandlers } from './handlers/cells';
import { measurementsHandlers } from './handlers/measurements';
import { scenariosHandlers } from './handlers/scenarios';

export const handlers = [...cellsHandlers, ...measurementsHandlers, ...scenariosHandlers];
export const worker = setupWorker(...handlers);
