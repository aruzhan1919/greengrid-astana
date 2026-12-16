import { Card, ErrorState, Spinner, Stat } from '@shared/ui';
import { formatNumber } from '@shared/lib/format';
import { useGetCitySummaryQuery } from '../api/cityGridApi';

export function CitySummaryContainer() {
  const { data, isLoading, isError, refetch } = useGetCitySummaryQuery();

  return (
    <Card title="Сводка по городу">
      {isLoading && <Spinner label="Расчёт сводных показателей…" />}
      {isError && <ErrorState onRetry={() => void refetch()} />}
      {data && (
        <div className="stats">
          <Stat label="Ячеек в сетке" value={String(data.cellCount)} sub="по 25 га" />
          <Stat
            label="Средняя PM10"
            value={`${formatNumber(data.meanPm10)} мкг/м³`}
            sub="норма ВОЗ 45"
          />
          <Stat label="Средняя пыль" value={`${formatNumber(data.meanDust)} мкг/м³`} />
          <Stat
            label="Озеленённость"
            value={`${formatNumber(data.meanGreenShare, 0)} %`}
            sub="средняя доля"
          />
          <Stat
            label="Критических ячеек"
            value={String(data.criticalCells)}
            sub="ИПО ≥ 70"
          />
        </div>
      )}
    </Card>
  );
}
