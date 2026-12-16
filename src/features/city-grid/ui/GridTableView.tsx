import { PRIORITY_LEVEL_LABEL, priorityLevel } from '@entities/cell';
import type { GridCellWithPriority } from '@entities/cell';
import { Badge } from '@shared/ui';
import { formatNumber } from '@shared/lib/format';

interface Props {
  items: GridCellWithPriority[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onOpen: (id: string) => void;
}

/** Presentational-компонент таблицы реестра ячеек. */
export function GridTableView({ items, selectedId, onSelect, onOpen }: Props) {
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Код</th>
            <th>Район</th>
            <th>PM10</th>
            <th>Пыль</th>
            <th>Зелень</th>
            <th>ИПО</th>
            <th>Уровень</th>
            <th aria-label="Действия" />
          </tr>
        </thead>
        <tbody>
          {items.map((cell) => {
            const level = priorityLevel(cell.priority.total);
            return (
              <tr
                key={cell.id}
                className={cell.id === selectedId ? 'is-selected' : undefined}
                onClick={() => onSelect(cell.id)}
              >
                <td><code>{cell.code}</code></td>
                <td>{cell.district}</td>
                <td>{formatNumber(cell.pollutants.pm10)}</td>
                <td>{formatNumber(cell.pollutants.dust)}</td>
                <td>{formatNumber(cell.greenShare * 100, 0)} %</td>
                <td><strong>{formatNumber(cell.priority.total)}</strong></td>
                <td><Badge tone={level}>{PRIORITY_LEVEL_LABEL[level]}</Badge></td>
                <td>
                  <button
                    type="button"
                    className="btn btn--sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpen(cell.id);
                    }}
                  >
                    Открыть
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
