import { Link, useParams } from 'react-router-dom';
import { CellDetailsContainer } from '@features/city-grid';
import { AirQualityPanelContainer } from '@features/air-quality';

export function CellPage() {
  const { cellId = '' } = useParams();
  return (
    <div className="page">
      <Link className="back" to="/grid">
        ← к реестру
      </Link>
      <CellDetailsContainer cellId={cellId} />
      <AirQualityPanelContainer cellId={cellId} />
    </div>
  );
}
