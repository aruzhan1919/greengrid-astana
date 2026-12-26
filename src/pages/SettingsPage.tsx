import { useState } from 'react';
import { defaults, weightKeys, labels, validWeights } from '@shared/config/weights';
import { CITY, percentages, weightsKey, WHO_DAILY_LIMIT, POLLUTANT_LABELS, POLLUTANTS } from '@shared/config/constants';
import { useAppConfig } from '@app/providers/AppConfigProvider';
import { Card } from '@shared/ui';

export function SettingsPage() {
  const config = useAppConfig();
  const [values, setValues] = useState(percentages);
  const total = weightKeys.reduce((sum, key) => sum + values[key], 0);
  function save() {
    if (!validWeights(values)) return;
    sessionStorage.setItem(weightsKey, JSON.stringify(values));
    window.location.reload();
  }

  return (
    <div className="page">
      <h1 className="page__title">Настройки расчёта · {CITY.name}</h1>
      <Card title="Веса факторов индекса приоритета">
        <p>Изменения действуют для выбранного города в этой вкладке. Сумма весов должна быть 100 %.</p>
        <div className="stats">
          {weightKeys.map(key => <label className="field" key={key}>{labels[key]}, %
            <input className="input" type="number" min={0} max={100} value={values[key]}
              onChange={e => setValues({ ...values, [key]: Number(e.target.value) })} />
          </label>)}
        </div>
        <div className="inline-controls">
          <strong className={validWeights(values) ? 'ok' : 'field__error'}>Сумма {total} %</strong>
          <button className="btn" onClick={() => setValues(defaults)}>Вернуть исходные</button>
          <button className="btn btn--primary" disabled={!validWeights(values)} onClick={save}>Сохранить</button>
        </div>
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
