import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { appConfig } from '@shared/config/env';
import { optimized } from '@shared/config/experiment';
import { useRegistry } from '../model/useRegistry';
import { fetchCells, selectRegistry } from '../model/filtersSlice';
import { useAppDispatch, useAppSelector } from '@app/model/hooks';
import { selectCell, selectSelectedCellId } from '@entities/cell';
import { Card, EmptyState, ErrorState, Spinner } from '@shared/ui';
import { GridTableView } from './GridTableView';

/**
 * Container реестра ячеек.
 * Явно обрабатывает три состояния асинхронного запроса: loading / error / success.
 */
export function GridTableContainer() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { filters, full, update } = useRegistry();
  const selectedId = useAppSelector(selectSelectedCellId);
  const { search } = useLocation();
  const { status, data, error } = useAppSelector(selectRegistry);
  const [attempt, setAttempt] = useState<{ filters: typeof filters; fail: boolean }>();
  useEffect(() => {
    let running: { abort: () => void } | undefined;
    // Coalesce rapid changes and cancel the StrictMode rehearsal before fetch.
    const timer = window.setTimeout(() => {
      running = dispatch(fetchCells({ filters, fail: attempt?.filters === filters && attempt.fail }));
    }, 30);
    return () => {
      window.clearTimeout(timer);
      running?.abort();
    };
  }, [dispatch, filters, attempt]);

  const select = useCallback((id: string) => { dispatch(selectCell(id)); }, [dispatch]);
  const open = useCallback((id: string) => {
    dispatch(selectCell(id));
    navigate('/grid/' + id + search);
  }, [dispatch, navigate, search]);

  const totalPages = data ? Math.max(1, Math.ceil(data.total / data.pageSize)) : 1;

  return (
    <Card
      title={full ? (optimized ? 'A2 · После оптимизации' : 'A2 · До оптимизации') : 'Реестр территориальных ячеек'}
      action={<div className="inline-controls">
        {data && <span className="muted">Найдено {data.total}</span>}
        {appConfig.dataSource === 'mock' && status === 'success' && (
          <button className="btn btn--sm" onClick={() => setAttempt({ filters, fail: true })}>
            Проверить ошибку
          </button>
        )}
      </div>}
    >
      {(status === 'idle' || status === 'loading') && <Spinner label="Загрузка ячеек…" />}
      {status === 'error' && (
        <ErrorState message={error} onRetry={() => setAttempt({ filters, fail: false })} />
      )}
      {data?.items.length === 0 && (
        <EmptyState message="Под заданные фильтры не попала ни одна ячейка" />
      )}
      {data && data.items.length > 0 && (
        <>
          <GridTableView
            items={data.items}
            selectedId={selectedId}
            key={JSON.stringify(filters)}
            full={full}
            onSelect={optimized ? select : (id) => select(id)}
            onOpen={optimized ? open : (id) => open(id)}
          />
          {!full && <div className="pager">
            <button
              type="button"
              className="btn btn--sm"
              disabled={filters.page <= 1}
              onClick={() => update({ page: filters.page - 1 })}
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
              onClick={() => update({ page: filters.page + 1 })}
            >
              Вперёд
            </button>
          </div>}
        </>
      )}
    </Card>
  );
}
