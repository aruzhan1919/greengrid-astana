import { PRIORITY_WEIGHTS, WHO_DAILY_LIMIT, POLLUTANT_LABELS, POLLUTANTS } from '@shared/config/constants';
import { useAppConfig } from '@app/providers/AppConfigProvider';
import { Card } from '@shared/ui';

export function SettingsPage() {
  const config = useAppConfig();

  return (
    <div className="page">
      <h1 className="page__title">Настройки расчёта</h1>
      <Card title="Веса факторов индекса приоритета">
        <table className="table table--compact">
          <tbody>
            {Object.entries(PRIORITY_WEIGHTS).map(([key, weight]) => (
              <tr key={key}>
                <td>{key}</td>
                <td>{Math.round(weight * 100)} %</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Card title="Пороговые значения (ориентир ВОЗ, мкг/м³)">
        <table className="table table--compact">
          <tbody>
            {POLLUTANTS.map((p) => (
              <tr key={p}>
                <td>{POLLUTANT_LABELS[p]}</td>
                <td>{WHO_DAILY_LIMIT[p]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Card title="Источники данных">
        <p className="muted">Режим: <code>{config.dataSource}</code></p>
        <p className="muted">Качество воздуха: <code>{config.openMeteoAirQualityUrl}</code></p>
        <p className="muted">Геометрия OSM: <code>{config.overpassUrl}</code></p>
      </Card>
    </div>
  );
}
