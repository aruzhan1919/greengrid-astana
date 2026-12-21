import { Link, useParams, useLocation } from 'react-router-dom';
import { CellDetailsContainer } from '@features/city-grid';
import { AirQualityPanelContainer } from '@features/air-quality';

export function CellPage() {
  const { cellId = '' } = useParams();
  const { search } = useLocation();
  return (
    <div className="page">
      <Link className="back" to={'/grid' + search}>
        ← к реестру
      </Link>
      <CellDetailsContainer cellId={cellId} />
      <AirQualityPanelContainer cellId={cellId} />
    </div>
  );
}