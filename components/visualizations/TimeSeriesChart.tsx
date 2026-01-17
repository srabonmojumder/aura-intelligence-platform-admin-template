'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

interface TimeSeriesDataPoint {
  date: string
  NDVI?: number
  NDMI?: number
  NDWI?: number
  EVI?: number
  [key: string]: any
}

interface TimeSeriesChartProps {
  data: TimeSeriesDataPoint[]
  metrics?: string[]
  title?: string
  height?: number
  showLegend?: boolean
}

const metricConfig = {
  NDVI: { color: '#22c55e', name: 'NDVI (Vegetation)' },
  NDMI: { color: '#0ea5e9', name: 'NDMI (Moisture)' },
  NDWI: { color: '#3b82f6', name: 'NDWI (Water)' },
  EVI: { color: '#10b981', name: 'EVI (Enhanced Veg)' },
  SAVI: { color: '#84cc16', name: 'SAVI (Soil Adjusted)' },
  GCI: { color: '#059669', name: 'GCI (Chlorophyll)' },
}

export default function TimeSeriesChart({
  data,
  metrics = ['NDVI', 'NDMI', 'NDWI'],
  title,
  height = 300,
  showLegend = true,
}: TimeSeriesChartProps) {
  return (
    <div className="w-full">
      {title && <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>}
      <ResponsiveContainer width="100%" height={height}>
        <LineChart
          data={data}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis
            dataKey="date"
            stroke="rgba(255,255,255,0.5)"
            tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12 }}
          />
          <YAxis
            stroke="rgba(255,255,255,0.5)"
            tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12 }}
            domain={[-1, 1]}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(15, 23, 42, 0.9)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '8px',
              backdropFilter: 'blur(10px)',
            }}
            labelStyle={{ color: '#fff', fontWeight: 'bold' }}
          />
          {showLegend && (
            <Legend
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="line"
            />
          )}
          {metrics.map((metric) => (
            <Line
              key={metric}
              type="monotone"
              dataKey={metric}
              stroke={metricConfig[metric as keyof typeof metricConfig]?.color || '#8b5cf6'}
              name={metricConfig[metric as keyof typeof metricConfig]?.name || metric}
              strokeWidth={2}
              dot={{ fill: metricConfig[metric as keyof typeof metricConfig]?.color, r: 4 }}
              activeDot={{ r: 6 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
