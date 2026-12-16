import type { GridCellFilters } from '@entities/cell';
import { Field } from '@shared/ui';

interface Props {
  value: GridCellFilters;
  districts: string[];
  searchInput: string;
  onSearchInput: (v: string) => void;
  onDistrict: (v: string) => void;
  onMinPriority: (v: number) => void;
  onSortBy: (v: GridCellFilters['sortBy']) => void;
  onReset: () => void;
}

/** Presentational-компонент: только отображение, никакого доступа к store. */
export function GridFiltersView({
  value,
  districts,
  searchInput,
  onSearchInput,
  onDistrict,
  onMinPriority,
  onSortBy,
  onReset,
}: Props) {
  return (
    <div className="filters">
      <Field label="Поиск по коду или району" hint="Запрос отправляется с задержкой 350 мс">
        <input
          className="input"
          value={searchInput}
          placeholder="A-2322 или Есиль"
          onChange={(e) => onSearchInput(e.target.value)}
        />
      </Field>

      <Field label="Район">
        <select
          className="input"
          value={value.district}
          onChange={(e) => onDistrict(e.target.value)}
        >
          <option value="all">Все районы</option>
          {districts.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </Field>

      <Field label={`Индекс приоритета от ${value.minPriority}`}>
        <input
          className="input"
          type="range"
          min={0}
          max={90}
          step={5}
          value={value.minPriority}
          onChange={(e) => onMinPriority(Number(e.target.value))}
        />
      </Field>

      <Field label="Сортировка">
        <select
          className="input"
          value={value.sortBy}
          onChange={(e) => onSortBy(e.target.value as GridCellFilters['sortBy'])}
        >
          <option value="priority">По индексу приоритета</option>
          <option value="pm10">По PM10</option>
          <option value="greenShare">По дефициту зелени</option>
        </select>
      </Field>

      <button type="button" className="btn btn--ghost" onClick={onReset}>
        Сбросить
      </button>
    </div>
  );
}
