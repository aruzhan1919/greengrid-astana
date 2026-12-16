import { useAppDispatch, useAppSelector } from '@app/model/hooks';
import { selectSelectedCellId } from '@entities/cell';
import { calcStats } from '@entities/measurement';
import { POLLUTANTS, POLLUTANT_LABELS, type PollutantKey } from '@shared/config/constants';
import { Card, EmptyState, ErrorState, Spinner } from '@shared/ui';
import { formatNumber } from '@shared/lib/format';
import { useGetMeasurementsQuery } from '../api/airQualityApi';
import { selectAirQualityView, setDays, setPollutant } from '../model/viewSlice';
import { MeasurementsChartView } from './MeasurementsChartView';

interface Props {
  /** Если не передан, панель берёт ячейку из разделяемого выбора. */
  cellId?: string;
}

/**
 * Container модуля качества воздуха.
 *
 * Демонстрирует связь между независимыми модулями: ячейку выбирают в фиче
 * city-grid, а реагирует на это фича air-quality — через срез сущности,
 * без прямого импорта одной фичи в другую.
 */
export function AirQualityPanelContainer({ cellId }: Props) {
  const dispatch = useAppDispatch();
  const selectedId = useAppSelector(selectSelectedCellId);
  const { pollutant, days } = useAppSelector(selectAirQualityView);
  const activeCellId = cellId ?? selectedId;

  const { data, isLoading, isFetching, isError, refetch } = useGetMeasurementsQuery(
    { cellId: activeCellId ?? '', days },
    { skip: !activeCellId },
  );

  const stats = data ? calcStats(data.points) : [];
  const currentStat = stats.find((s) => s.pollutant === pollutant);

  return (
    <Card
      title="Динамика загрязнения"
      action={
        <div className="inline-controls">
          <select
            className="input input--sm"
            value={pollutant}
            onChange={(e) => dispatch(setPollutant(e.target.value as PollutantKey))}
          >
            {POLLUTANTS.map((p) => (
              <option key={p} value={p}>
                {POLLUTANT_LABELS[p]}
              </option>
            ))}
          </select>
          <select
            className="input input--sm"
            value={days}
            onChange={(e) => dispatch(setDays(Number(e.target.value)))}
          >
            <option value={14}>14 дней</option>
            <option value={30}>30 дней</option>
            <option value={90}>90 дней</option>
          </select>
        </div>
      }
    >
      {!activeCellId && (
        <EmptyState message="Выберите ячейку в реестре, чтобы увидеть динамику" />
      )}
      {activeCellId && isLoading && <Spinner label="Загрузка ряда наблюдений…" />}
      {activeCellId && isError && (
        <ErrorState message="Ряд наблюдений недоступен" onRetry={() => void refetch()} />
      )}
      {activeCellId && data && (
        <>
          <div style={{ opacity: isFetching ? 0.55 : 1, transition: 'opacity .15s' }}>
            <MeasurementsChartView points={data.points} pollutant={pollutant} />
          </div>
          {currentStat && (
            <p className="muted">
              Среднее {formatNumber(currentStat.mean)} мкг/м³, максимум{' '}
              {formatNumber(currentStat.max)} мкг/м³, превышений нормы ВОЗ:{' '}
              <strong>{currentStat.exceedanceDays}</strong> из {data.points.length} суток.
            </p>
          )}
        </>
      )}
    </Card>
  );
}
