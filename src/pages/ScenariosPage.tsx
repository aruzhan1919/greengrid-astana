import { ScenarioFormContainer, ScenarioListContainer } from '@features/green-scenarios';

export function ScenariosPage() {
  return (
    <div className="page">
      <h1 className="page__title">Сценарии озеленения</h1>
      <p className="page__lead">
        Сценарий — набор ячеек с типом насаждений и площадью. Эффект оценивается
        по коэффициентам осаждения с учётом насыщения.
      </p>
      <ScenarioFormContainer />
      <ScenarioListContainer />
    </div>
  );
}
