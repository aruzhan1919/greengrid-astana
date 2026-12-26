import { allowed } from '@shared/config/access';
import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '@app/model/hooks';
import { selectRole } from '@app/model/authSlice';
import { selectSelectedCellId } from '@entities/cell';
import { PLANTING_SPECS, calcScenarioEffect, type PlantingType } from '@entities/scenario';
import { useGetCellQuery } from '@features/city-grid';
import { Card, Field } from '@shared/ui';
import { formatMoney, formatPercent } from '@shared/lib/format';
import { useCreateScenarioMutation } from '../api/scenariosApi';
import {
  addItem,
  removeItem,
  resetDraft,
  selectDraft,
  setBudget,
  setField,
} from '../model/draftSlice';

/**
 * Форма создания сценария.
 *
 * Второй пример взаимодействия независимых модулей: ячейка, выбранная
 * в city-grid, попадает сюда через разделяемый срез сущности cell,
 * а её данные подтягиваются публичным хуком фичи city-grid.
 */
export function ScenarioFormContainer() {
  const dispatch = useAppDispatch();
  const role = useAppSelector(selectRole);
  const draft = useAppSelector(selectDraft);
  const selectedCellId = useAppSelector(selectSelectedCellId);
  const { data: selectedCell } = useGetCellQuery(selectedCellId ?? '', {
    skip: !selectedCellId,
  });

  const [plantingType, setPlantingType] = useState<PlantingType>('trees');
  const [areaHa, setAreaHa] = useState(5);
  const [createScenario, { isLoading, isError, error }] = useCreateScenarioMutation();
  const [done, setDone] = useState<string>();

  const effect = calcScenarioEffect(draft);
  const canSubmit = draft.name.trim().length >= 3 && draft.items.length > 0 && !isLoading && effect.withinBudget;
  const available = selectedCell ? selectedCell.areaHa * selectedCell.plantableShare : 0;
  const validArea = areaHa >= 0.5 && areaHa <= available && Number.isInteger(areaHa * 2);

  if (!role || !allowed(role, 'scenarios')) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setDone(undefined);
    const result = await createScenario({
      name: draft.name,
      description: draft.description,
      budgetKzt: draft.budgetKzt,
      items: draft.items,
      author: role,
    });
    if (!result.data) return;
    setDone(result.data.name);
    dispatch(resetDraft());
  };

  return (
    <Card title="Новый сценарий">
      <form className="form" onSubmit={(e) => void handleSubmit(e)}>
        <Field label="Название" error={draft.name && draft.name.trim().length < 3 ? 'Минимум 3 символа' : undefined}>
          <input
            className="input"
            value={draft.name}
            onChange={(e) => dispatch(setField({ field: 'name', value: e.target.value }))}
            placeholder="Зелёный маршрут до школы"
          />
        </Field>

        <Field label="Описание">
          <input
            className="input"
            value={draft.description}
            onChange={(e) =>
              dispatch(setField({ field: 'description', value: e.target.value }))
            }
          />
        </Field>

        <Field label="Бюджет, тыс. ₸">
          <input
            className="input"
            type="number"
            min={0}
            step={1}
            value={draft.budgetKzt}
            onChange={(e) => dispatch(setBudget(Number(e.target.value)))}
          />
        </Field>

        <div className="form__row">
          <Field label="Тип насаждений">
            <select
              className="input"
              value={plantingType}
              onChange={(e) => setPlantingType(e.target.value as PlantingType)}
            >
              {Object.values(PLANTING_SPECS).map((spec) => (
                <option key={spec.id} value={spec.id}>
                  {spec.label} — {spec.costPerHa} тыс. ₸/га
                </option>
              ))}
            </select>
          </Field>
          <Field label="Площадь, га">
            <input
              className="input"
              type="number"
              min={0.5}
              step={0.5}
              value={areaHa}
              onChange={(e) => setAreaHa(Number(e.target.value))}
            />
          </Field>
          <button
            type="button"
            className="btn"
            disabled={!selectedCell || !validArea}
            onClick={() =>
              selectedCell &&
              dispatch(
                addItem({
                  cellId: selectedCell.id,
                  cellCode: selectedCell.code,
                  plantingType,
                  areaHa,
                }),
              )
            }
          >
            {selectedCell ? `Добавить ${selectedCell.code}` : 'Выберите ячейку'}
          </button>
        </div>

        {selectedCell ? (
          <small className={validArea ? 'muted' : 'field__error'}>
            Доступно под посадки до {available.toFixed(2)} га. Шаг площади 0,5 га.
          </small>
        ) : <small>В реестре нажмите на код ячейки и вернитесь в «Сценарии».</small>}

        {draft.items.length > 0 && (
          <ul className="chips">
            {draft.items.map((item) => (
              <li key={item.cellId} className="chip">
                {item.cellCode} · {PLANTING_SPECS[item.plantingType].label} ·{' '}
                {item.areaHa} га
                <button
                  type="button"
                  aria-label={`Убрать ${item.cellCode}`}
                  onClick={() => dispatch(removeItem(item.cellId))}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="estimate">
          <span>Расчётная стоимость: <strong>{formatMoney(effect.totalCost)}</strong></span>
          <span>Снижение PM10: <strong>{formatPercent(effect.pm10Reduction)}</strong></span>
          <span>Снижение пыли: <strong>{formatPercent(effect.dustReduction)}</strong></span>
          {!effect.withinBudget && draft.items.length > 0 && (
            <span className="field__error">Бюджет превышен</span>
          )}
        </div>

        {isError && (
          <p className="field__error">
            Не удалось сохранить сценарий:{' '}
            {'status' in (error as object) ? String((error as { status: unknown }).status) : 'ошибка сети'}
          </p>
        )}
        {done && <p className="ok">Сценарий «{done}» сохранён.</p>}

        <button type="submit" className="btn btn--primary" disabled={!canSubmit}>
          {isLoading ? 'Сохранение…' : 'Рассчитать и сохранить'}
        </button>
      </form>
    </Card>
  );
}
