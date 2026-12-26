import type { GridCellFilters } from '@entities/cell';

export function parseFilters(search: string, districts: string[], size: number): GridCellFilters {
  const params = new URLSearchParams(search);
  const district = params.get('district') || 'all';
  const sortBy = params.get('sortBy');
  const page = Number(params.get('page'));
  const min = Number(params.get('minPriority'));
  const full = params.get('a2') === '1';
  return {
    search: params.get('search') || '',
    district: districts.includes(district) ? district : 'all',
    minPriority: min >= 0 && min <= 90 && min % 5 === 0 ? min : 0,
    sortBy: sortBy === 'pm10' || sortBy === 'greenShare' ? sortBy : 'priority',
    page: !full && Number.isInteger(page) && page > 0 && page <= Math.ceil(size / 25) ? page : 1,
    pageSize: full ? size : 25,
  };
}

export function registryLink(city: string, filters: GridCellFilters, full: boolean) {
  const params = new URLSearchParams({ city });
  if (full) params.set('a2', '1');
  if (filters.search) params.set('search', filters.search);
  if (filters.district !== 'all') params.set('district', filters.district);
  if (filters.minPriority) params.set('minPriority', String(filters.minPriority));
  if (filters.sortBy !== 'priority') params.set('sortBy', filters.sortBy);
  if (!full && filters.page > 1) params.set('page', String(filters.page));
  return '/grid?' + params.toString();
}
