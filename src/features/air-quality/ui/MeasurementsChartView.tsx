import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { Measurement } from '@entities/measurement';
import { POLLUTANT_LABELS, WHO_DAILY_LIMIT, type PollutantKey } from '@shared/config/constants';
import { formatDate } from '@shared/lib/format';

interface Props {
  points: Measurement[];
  pollutant: PollutantKey;
}

/** Presentational: получает готовые точки, ничего не запрашивает. */
export function MeasurementsChartView({ points, pollutant }: Props) {
  const data = points.map((p) => ({
    date: formatDate(p.date),
    value: p.values[pollutant],
  }));

  return (
    <div style={{ width: '100%', height: 280 }}>
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top: 8, right: 16, bottom: 4, left: -12 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="date" tick={{ fontSize: 11 }} minTickGap={24} />
          <YAxis tick={{ fontSize: 11 }} unit=" " />
          <Tooltip
            formatter={(v: number) => [`${v} мкг/м³`, POLLUTANT_LABELS[pollutant]]}
            labelStyle={{ fontSize: 12 }}
          />
          <ReferenceLine
            y={WHO_DAILY_LIMIT[pollutant]}
            stroke="#dc2626"
            strokeDasharray="4 4"
            label={{ value: 'норма ВОЗ', fontSize: 11, fill: '#dc2626', position: 'right' }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#15803d"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
