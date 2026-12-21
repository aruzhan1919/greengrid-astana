import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  resolve: {
    alias: {
      // A static import in the baseline keeps Recharts in the initial graph.
      ...(mode === 'before' ? {
        './ChartSlot': path.resolve(__dirname, 'src/features/air-quality/ui/MeasurementsChartView.tsx'),
      } : {}),
      '@app': path.resolve(__dirname, 'src/app'),
      '@entities': path.resolve(__dirname, 'src/entities'),
      '@features': path.resolve(__dirname, 'src/features'),
      '@pages': path.resolve(__dirname, 'src/pages'),
      '@shared': path.resolve(__dirname, 'src/shared'),
      '@mocks': path.resolve(__dirname, 'src/mocks'),
    },
  },
  server: { port: 5173 },
}));
