import { memo, useMemo, useState } from 'react';
import { optimized } from '@shared/config/experiment';
import './registry.css';
import { PRIORITY_LEVEL_LABEL, priorityLevel } from '@entities/cell';
import type { GridCellWithPriority } from '@entities/cell';
import { Badge } from '@shared/ui';
import { formatNumber } from '@shared/lib/format';

interface Props {
  full: boolean;
  items: GridCellWithPriority[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onOpen: (id: string) => void;
}


type RowProps = Pick<Props, 'onOpen' | 'onSelect'> & {
  cell: GridCellWithPriority;
  selected: boolean;
};

function GridRow({ cell, selected, onSelect, onOpen }: RowProps) {
  const level = priorityLevel(cell.priority.total);
  return (
    <tr data-cell={cell.id} className={selected ? 'is-selected' : undefined}
        onClick={() => onSelect(cell.id)}>
      <td><button type="button" className="cell-code" aria-pressed={selected}
        onClick={(event) => { event.stopPropagation(); onSelect(cell.id); }}>
        {cell.code}
      </button></td>
      <td>{cell.district}</td>
      <td>{formatNumber(cell.pollutants.pm10)}</td>
      <td>{formatNumber(cell.pollutants.dust)}</td>
      <td>{formatNumber(cell.greenShare * 100, 0)} %</td>
      <td><strong>{formatNumber(cell.priority.total)}</strong></td>
      <td><Badge tone={level}>{PRIORITY_LEVEL_LABEL[level]}</Badge></td>
      <td><button type="button" className="btn btn--sm"
        onClick={(event) => { event.stopPropagation(); onOpen(cell.id); }}>Открыть</button></td>
    </tr>
  );
}

const Row = optimized ? memo(GridRow) : GridRow;
const height = 52;
const viewport = 416;
const buffer = 4;

function Spacer({ count }: { count: number }) {
  return count > 0 ? <tr aria-hidden="true"><td colSpan={8}
    style={{ height: count * height, padding: 0, border: 0 }} /></tr> : null;
}

function average(items: GridCellWithPriority[]) {
  return formatNumber(items.reduce((sum, cell) => sum + cell.priority.total, 0) / items.length);
}

export function GridTableView({ full, items, selectedId, onSelect, onOpen }: Props) {
  const [first, setFirst] = useState(0);
  const virtual = optimized && full;
  const start = virtual ? Math.max(0, first - buffer) : 0;
  const end = virtual ? Math.min(items.length, first + viewport / height + buffer + 1) : items.length;
  const cached = useMemo(() => optimized ? average(items) : null, [items]);
  return (
    <>
      <p className="muted">
        {full ? 'В выборке' : 'На странице'}: {items.length} · строк в DOM: {end - start}
        {' · '}средний ИПО: {cached ?? average(items)}
      </p>
      <div className="table-wrap registry-scroll" tabIndex={0} role="region"
        aria-label="Реестр ячеек" style={{ maxHeight: viewport }}
        onScroll={virtual ? e => setFirst(Math.floor(e.currentTarget.scrollTop / height)) : undefined}>
        <table className="table" aria-rowcount={items.length + 1}>
          <thead><tr>
            <th>Код</th><th>Район</th><th>PM10</th><th>Пыль</th>
            <th>Зелень</th><th>ИПО</th><th>Уровень</th><th aria-label="Действия" />
          </tr></thead>
          <tbody>
            <Spacer count={start} />
            {items.slice(start, end).map(cell => (
              <Row key={cell.id} cell={cell} selected={selectedId === cell.id}
                onSelect={onSelect} onOpen={onOpen} />
            ))}
            <Spacer count={items.length - end} />
          </tbody>
        </table>
      </div>
    </>
  );
}
