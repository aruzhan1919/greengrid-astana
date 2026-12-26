import { useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CITY } from '@shared/config/constants';
import type { GridCellFilters } from '@entities/cell';
import { parseFilters, registryLink } from './params';

export function useRegistry() {
  const { search } = useLocation();
  const navigate = useNavigate();
  const filters = useMemo(() => parseFilters(search, CITY.districts, CITY.gridSize ** 2), [search]);
  const full = filters.pageSize > 25;
  function update(patch: Partial<GridCellFilters>, replace = false) {
    const next = { ...filters, page: 1, ...patch };
    navigate(registryLink(CITY.id, next, full), { replace });
  }
  return { filters, full, update };
}
