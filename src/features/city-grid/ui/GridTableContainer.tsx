import { useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { CITY } from '@shared/config/constants';
import { optimized } from '@shared/config/experiment';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@app/model/hooks';
import { selectCell, selectSelectedCellId } from '@entities/cell';
import { Card, EmptyState, ErrorState, Spinner } from '@shared/ui';
import { useGetCellsQuery } from '../api/cityGridApi';
import { selectFilters, setPage } from '../model/filtersSlice';
import { GridTableView } from './GridTableView';

/**
 * Container реестра ячеек.
 * Явно обрабатывает три состояния асинхронного запроса: loading / error / success.
 */
export function GridTableContainer() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const filters = useAppSelector(selectFilters);
  const selectedId = useAppSelector(selectSelectedCellId);

  const { search } = useLocation();
  const full = new URLSearchParams(search).get('a2') === '1';
  const query = full ? { ...filters, page: 1, pageSize: CITY.gridSize ** 2 } : filters;
  const { data, isLoading, isFetching, isError, refetch } = useGetCellsQuery(query);
  const select = useCallback((id: string) => { dispatch(selectCell(id)); }, [dispatch]);
  const open = useCallback((id: string) => navigate('/grid/' + id + (full ? '?a2=1' : '')), [navigate, full]);

  const totalPages = data ? Math.max(1, Math.ceil(data.total / data.pageSize)) : 1;

  return (
    <Card
      title={full ? (optimized ? 'A2 · После оптимизации' : 'A2 · До оптимизации') : 'Реестр территориальных ячеек'}
      action={
        data && (
          <span className="muted">
            найдено {data.total}
            {isFetching && !isLoading ? ' · обновление…' : ''}
          </span>
        )
      }
    >
      {isLoading && <Spinner />}
      {isError && (
        <ErrorState
          message="Сервис данных по ячейкам недоступен (HTTP 503)"
          onRetry={() => void refetch()}
        />
      )}
      {!isLoading && !isError && data?.items.length === 0 && (
        <EmptyState message="Под заданные фильтры не попала ни одна ячейка" />
      )}
      {!isLoading && !isError && data && data.items.length > 0 && (
        <>
          <GridTableView
            items={data.items}
            selectedId={selectedId}
            key={JSON.stringify(query)}
            full={full}
            onSelect={optimized ? select : (id) => select(id)}
            onOpen={optimized ? open : (id) => open(id)}
          />
          {!full && <div className="pager">
            <button
              type="button"
              className="btn btn--sm"
              disabled={filters.page <= 1}
              onClick={() => dispatch(setPage(filters.page - 1))}
            >
              Назад
            </button>
            <span className="muted">
              страница {filters.page} из {totalPages}
            </span>
            <button
              type="button"
              className="btn btn--sm"
              disabled={filters.page >= totalPages}
              onClick={() => dispatch(setPage(filters.page + 1))}
            >
              Вперёд
            </button>
          </div>}
        </>
      )}
    </Card>
  );
}
