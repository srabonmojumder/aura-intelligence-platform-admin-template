'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts'

interface SiteComparisonData {
  name: string
  healthScore: number
  slaCompliance: number
  costSaved?: number
  alerts?: number
  [key: string]: any
}

interface SiteComparisonChartProps {
  data: SiteComparisonData[]
  metric?: 'healthScore' | 'slaCompliance' | 'costSaved' | 'alerts'
  title?: string
  height?: number
  showLegend?: boolean
}

const getBarColor = (value: number, metric: string): string => {
  if (metric === 'alerts') {
    // Inverse for alerts (less is better)
    if (value === 0) return '#22c55e' // Healthy
    if (value <= 2) return '#eab308' // Monitor
    if (value <= 5) return '#f97316' // Urgent
    return '#ef4444' // Critical
  }

  // Normal metrics (more is better)
  if (value >= 80) return '#22c55e' // Healthy
  if (value >= 60) return '#eab308' // Monitor
  if (value >= 40) return '#f97316' // Urgent
  return '#ef4444' // Critical
}

const metricLabels = {
  healthScore: 'Health Score',
  slaCompliance: 'SLA Compliance',
  costSaved: 'Cost Saved (£K)',
  alerts: 'Active Alerts',
}

export default function SiteComparisonChart({
  data,
  metric = 'healthScore',
  title,
  height = 300,
  showLegend = false,
}: SiteComparisonChartProps) {
  const metricLabel = metricLabels[metric] || metric

  return (
    <div className="w-full">
      {title && <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>}
      <ResponsiveContainer width="100%" height={height}>
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis
            dataKey="name"
            stroke="rgba(255,255,255,0.5)"
            tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12 }}
            angle={-45}
            textAnchor="end"
            height={80}
          />
          <YAxis
            stroke="rgba(255,255,255,0.5)"
            tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12 }}
            label={{
              value: metricLabel,
              angle: -90,
              position: 'insideLeft',
              style: { fill: 'rgba(255,255,255,0.7)', fontSize: 12 },
            }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(15, 23, 42, 0.95)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '8px',
              backdropFilter: 'blur(10px)',
            }}
            labelStyle={{ color: '#fff', fontWeight: 'bold', marginBottom: '8px' }}
            cursor={{ fill: 'rgba(255, 255, 255, 0.1)' }}
          />
          {showLegend && <Legend />}
          <Bar
            dataKey={metric}
            radius={[8, 8, 0, 0]}
            maxBarSize={60}
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={getBarColor(entry[metric], metric)}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Summary stats below chart */}
      <div className="grid grid-cols-3 gap-4 mt-6 text-center">
        <div className="bg-white/5 rounded-lg p-3 border border-white/10">
          <div className="text-2xl font-bold text-healthy-500">
            {data.filter((d) => d[metric] >= 80).length}
          </div>
          <div className="text-xs text-slate-400 mt-1">Healthy</div>
        </div>
        <div className="bg-white/5 rounded-lg p-3 border border-white/10">
          <div className="text-2xl font-bold text-warning-500">
            {data.filter((d) => d[metric] >= 60 && d[metric] < 80).length}
          </div>
          <div className="text-xs text-slate-400 mt-1">Monitoring</div>
        </div>
        <div className="bg-white/5 rounded-lg p-3 border border-white/10">
          <div className="text-2xl font-bold text-critical-500">
            {data.filter((d) => d[metric] < 60).length}
          </div>
          <div className="text-xs text-slate-400 mt-1">Needs Action</div>
        </div>
      </div>
    </div>
  )
}
