import { Badge } from '@shared/ui';
import { formatMoney, formatNumber, formatPercent } from '@shared/lib/format';
import type { ScenarioWithEffect } from '../api/scenariosApi';

interface Props {
  scenarios: ScenarioWithEffect[];
  canDelete: boolean;
  deletingId?: string;
  onDelete: (id: string) => void;
}

export function ScenarioListView({ scenarios, canDelete, deletingId, onDelete }: Props) {
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Сценарий</th>
            <th>Ячеек</th>
            <th>Площадь</th>
            <th>Стоимость</th>
            <th>Снижение PM10</th>
            <th>Снижение пыли</th>
            <th>Бюджет</th>
            {canDelete && <th aria-label="Действия" />}
          </tr>
        </thead>
        <tbody>
          {scenarios.map((s) => (
            <tr key={s.id}>
              <td>
                <strong>{s.name}</strong>
                <div className="muted">{s.description}</div>
              </td>
              <td>{s.items.length}</td>
              <td>{formatNumber(s.effect.totalAreaHa)} га</td>
              <td>{formatMoney(s.effect.totalCost)}</td>
              <td>{formatPercent(s.effect.pm10Reduction)}</td>
              <td>{formatPercent(s.effect.dustReduction)}</td>
              <td>
                <Badge tone={s.effect.withinBudget ? 'low' : 'critical'}>
                  {s.effect.withinBudget ? 'в пределах' : 'превышен'}
                </Badge>
              </td>
              {canDelete && (
                <td>
                  <button
                    type="button"
                    className="btn btn--sm btn--danger"
                    disabled={deletingId === s.id}
                    onClick={() => onDelete(s.id)}
                  >
                    {deletingId === s.id ? '…' : 'Удалить'}
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
