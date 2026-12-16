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

  const { data, isLoading, isFetching, isError, refetch } = useGetCellsQuery(filters);

  const totalPages = data ? Math.max(1, Math.ceil(data.total / data.pageSize)) : 1;

  return (
    <Card
      title="Реестр территориальных ячеек"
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
            onSelect={(id) => dispatch(selectCell(id))}
            onOpen={(id) => navigate(`/grid/${id}`)}
          />
          <div className="pager">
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
          </div>
        </>
      )}
    </Card>
  );
}
