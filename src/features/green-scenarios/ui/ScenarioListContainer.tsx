import { useState } from 'react';
import { useAppSelector } from '@app/model/hooks';
import { selectRole } from '@app/model/authSlice';
import { Card, EmptyState, ErrorState, Spinner } from '@shared/ui';
import { useDeleteScenarioMutation, useGetScenariosQuery } from '../api/scenariosApi';
import { ScenarioListView } from './ScenarioListView';

export function ScenarioListContainer() {
  const role = useAppSelector(selectRole);
  const { data, isLoading, isError, refetch } = useGetScenariosQuery();
  const [deleteScenario] = useDeleteScenarioMutation();
  const [deletingId, setDeletingId] = useState<string>();

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await deleteScenario(id).unwrap();
    } finally {
      setDeletingId(undefined);
    }
  };

  return (
    <Card title="Сценарии озеленения">
      {isLoading && <Spinner label="Загрузка сценариев…" />}
      {isError && <ErrorState onRetry={() => void refetch()} />}
      {data?.length === 0 && <EmptyState message="Сценариев пока нет" />}
      {data && data.length > 0 && (
        <ScenarioListView
          scenarios={data}
          canDelete={role === 'admin'}
          deletingId={deletingId}
          onDelete={(id) => void handleDelete(id)}
        />
      )}
    </Card>
  );
}
