import { Link, useLocation } from 'react-router-dom';
import { GridFiltersContainer, GridTableContainer } from '@features/city-grid';

export function GridPage() {
  const full = new URLSearchParams(useLocation().search).get('a2') === '1';
  return (
    <div className="page">
      <h1 className="page__title">Реестр территориальных ячеек</h1>
      <p className="page__lead">
        Индекс приоритета озеленения рассчитывается по загрязнению воздуха,
        дефициту зелени, источникам пыли и плотности застройки.
      </p>
      <Link to={full ? '/grid' : '/grid?a2=1'}>
        {full ? 'Вернуться к страницам по 25 ячеек' : 'A2 · Показать всю сетку'}
      </Link>
      <GridFiltersContainer />
      <GridTableContainer />
    </div>
  );
}
