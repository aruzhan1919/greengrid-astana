import { CitySummaryContainer } from '@features/city-grid';
import { AirQualityPanelContainer } from '@features/air-quality';

export function DashboardPage() {
  return (
    <div className="page">
      <h1 className="page__title">Качество воздуха и пылевая нагрузка</h1>
      <p className="page__lead">
        Сводные показатели по сетке территориальных ячеек Астаны и динамика
        концентраций по выбранной ячейке.
      </p>
      <CitySummaryContainer />
      <AirQualityPanelContainer />
    </div>
  );
}
