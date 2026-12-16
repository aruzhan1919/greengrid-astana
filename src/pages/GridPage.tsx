import { GridFiltersContainer, GridTableContainer } from '@features/city-grid';

export function GridPage() {
  return (
    <div className="page">
      <h1 className="page__title">Реестр территориальных ячеек</h1>
      <p className="page__lead">
        Индекс приоритета озеленения рассчитывается по загрязнению воздуха,
        дефициту зелени, источникам пыли и плотности застройки.
      </p>
      <GridFiltersContainer />
      <GridTableContainer />
    </div>
  );
}
