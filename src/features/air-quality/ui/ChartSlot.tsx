import { lazy, Suspense } from 'react';
import { Spinner } from '@shared/ui';
import type { ComponentProps } from 'react';

const Chart = lazy(() => import('./MeasurementsChartView').then(module => ({
  default: module.MeasurementsChartView,
})));

export function MeasurementsChartView(props: ComponentProps<typeof Chart>) {
  return <Suspense fallback={<Spinner label="Загрузка графика…" />}><Chart {...props} /></Suspense>;
}
