import { useEffect, useRef, useState } from 'react';
import { CITY } from '@shared/config/constants';
import { useRegistry } from '../model/useRegistry';
import { GridFiltersView } from './GridFiltersView';

export function GridFiltersContainer() {
  const { filters, update } = useRegistry();
  const [input, setInput] = useState(filters.search);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    setInput(filters.search);
    return () => window.clearTimeout(timer.current);
  }, [filters]);

  function search(value: string) {
    setInput(value);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      if (value !== filters.search) update({ search: value }, true);
    }, 350);
  }

  return (
    <GridFiltersView
      value={filters}
      districts={CITY.districts}
      searchInput={input}
      onSearchInput={search}
      onDistrict={district => update({ district, search: input })}
      onMinPriority={minPriority => update({ minPriority, search: input }, true)}
      onSortBy={sortBy => update({ sortBy, search: input })}
      onReset={() => {
        window.clearTimeout(timer.current);
        setInput('');
        update({ search: '', district: 'all', minPriority: 0, sortBy: 'priority' });
      }}
    />
  );
}
