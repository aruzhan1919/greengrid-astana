import { CITY } from "@shared/config/constants";
import { CitySummaryContainer } from '@features/city-grid';
import { AirQualityPanelContainer } from '@features/air-quality';

export function DashboardPage() {
  return (
    <div className="page">
      <h1 className="page__title">{CITY.name} · Качество воздуха и пылевая нагрузка</h1>
      <p className="page__lead">
        Демонстрационные показатели по сетке города и динамика
        концентраций по выбранной ячейке.
      </p>
      <CitySummaryContainer />
      <AirQualityPanelContainer />
    </div>
  );
}
