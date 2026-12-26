import { CITY } from '@shared/config/constants';
import { Link } from 'react-router-dom';
import { GridFiltersContainer, GridTableContainer, registryLink, useRegistry } from '@features/city-grid';

export function GridPage() {
  const { full, filters } = useRegistry();
  return (
    <div className="page">
      <h1 className="page__title">Реестр территориальных ячеек</h1>
      <p className="page__lead">
        Индекс приоритета озеленения рассчитывается по загрязнению воздуха,
        дефициту зелени, источникам пыли и плотности застройки.
      </p>
      <Link to={registryLink(CITY.id, { ...filters, page: 1 }, !full)}>
        {full ? 'Вернуться к страницам по 25 ячеек' : 'Показать всю сетку'}
      </Link>
      <GridFiltersContainer />
      <GridTableContainer />
    </div>
  );
}
