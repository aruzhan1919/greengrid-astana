import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@app/model/hooks';
import { useDebouncedValue } from '@shared/lib/hooks/useDebouncedValue';
import type { GridCellFilters } from '@entities/cell';
import { useGetDistrictsQuery } from '../api/cityGridApi';
import {
  resetFilters,
  selectFilters,
  setDistrict,
  setMinPriority,
  setSearch,
  setSortBy,
} from '../model/filtersSlice';
import { GridFiltersView } from './GridFiltersView';

/**
 * Container: подключение к store и API.
 * Вся логика здесь, разметка — в GridFiltersView.
 */
export function GridFiltersContainer() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector(selectFilters);
  const { data: districts = [] } = useGetDistrictsQuery();

  const [searchInput, setSearchInput] = useState(filters.search);
  const debouncedSearch = useDebouncedValue(searchInput, 350);

  useEffect(() => {
    if (debouncedSearch !== filters.search) dispatch(setSearch(debouncedSearch));
  }, [debouncedSearch, filters.search, dispatch]);

  return (
    <GridFiltersView
      value={filters}
      districts={districts}
      searchInput={searchInput}
      onSearchInput={setSearchInput}
      onDistrict={(v) => dispatch(setDistrict(v))}
      onMinPriority={(v) => dispatch(setMinPriority(v))}
      onSortBy={(v: GridCellFilters['sortBy']) => dispatch(setSortBy(v))}
      onReset={() => {
        setSearchInput('');
        dispatch(resetFilters());
      }}
    />
  );
}
