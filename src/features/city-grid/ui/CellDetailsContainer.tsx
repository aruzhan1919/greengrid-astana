import { percentages } from '@shared/config/constants';
import { PRIORITY_LEVEL_LABEL, priorityLevel } from '@entities/cell';
import { Badge, Card, ErrorState, Spinner, Stat } from '@shared/ui';
import { formatNumber } from '@shared/lib/format';
import { useGetCellQuery } from '../api/cityGridApi';

/** Карточка ячейки: вклад каждого фактора в индекс приоритета. */
export function CellDetailsContainer({ cellId }: { cellId: string }) {
  const { data: cell, isLoading, isError, refetch } = useGetCellQuery(cellId);

  if (isLoading) return <Card title="Ячейка"><Spinner /></Card>;
  if (isError || !cell) {
    return (
      <Card title="Ячейка">
        <ErrorState message="Ячейка не найдена" onRetry={() => void refetch()} />
      </Card>
    );
  }

  const level = priorityLevel(cell.priority.total);
  const factors = [
    { label: 'Загрязнение воздуха', value: cell.priority.pollution, weight: percentages.pollution + ' %' },
    { label: 'Дефицит зелени', value: cell.priority.greenDeficit, weight: percentages.greenDeficit + ' %' },
    { label: 'Источники пыли', value: cell.priority.dustSources, weight: percentages.dustSources + ' %' },
    { label: 'Плотность застройки', value: cell.priority.population, weight: percentages.population + ' %' },
  ];

  return (
    <Card
      title={`Ячейка ${cell.code} · ${cell.district}`}
      action={<Badge tone={level}>{PRIORITY_LEVEL_LABEL[level]} приоритет</Badge>}
    >
      <div className="stats">
        <Stat label="Индекс приоритета" value={formatNumber(cell.priority.total)} sub="0–100" />
        <Stat label="PM10" value={`${formatNumber(cell.pollutants.pm10)} мкг/м³`} />
        <Stat label="PM2.5" value={`${formatNumber(cell.pollutants.pm2_5)} мкг/м³`} />
        <Stat label="Пыль" value={`${formatNumber(cell.pollutants.dust)} мкг/м³`} />
        <Stat label="NO₂" value={`${formatNumber(cell.pollutants.nitrogen_dioxide)} мкг/м³`} />
        <Stat
          label="Пригодно под посадки"
          value={`${formatNumber(cell.areaHa * cell.plantableShare)} га`}
          sub={`из ${cell.areaHa} га`}
        />
      </div>

      <table className="table table--compact">
        <thead>
          <tr><th>Фактор</th><th>Вес</th><th>Оценка 0–100</th></tr>
        </thead>
        <tbody>
          {factors.map((f) => (
            <tr key={f.label}>
              <td>{f.label}</td>
              <td className="muted">{f.weight}</td>
              <td>
                <div className="bar"><span style={{ width: `${f.value}%` }} /></div>
                {f.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="muted">
        Координаты центроида: {cell.centroid.lat}, {cell.centroid.lon}. В рабочей версии
        эти координаты используются для запроса к Open-Meteo Air Quality API.
      </p>
    </Card>
  );
}
