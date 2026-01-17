'use client';

import { HistoricalDataPoint } from '@/lib/types';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingDown, TrendingUp, Activity } from 'lucide-react';

interface HistoricalTimelineSectionProps {
  timeline: HistoricalDataPoint[];
}

export function HistoricalTimelineSection({ timeline }: HistoricalTimelineSectionProps) {
  const firstPoint = timeline[0];
  const lastPoint = timeline[timeline.length - 1];
  const ndviChange = ((lastPoint.ndvi - firstPoint.ndvi) / firstPoint.ndvi) * 100;
  const healthChange = lastPoint.health - firstPoint.health;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader title="Historical Timeline" subtitle="Site evolution over time" />
        <CardContent>
          {/* Summary Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-gradient-to-br from-info-50 to-transparent rounded-xl p-6 border border-info-200">
              <div className="text-sm text-gray-600 mb-2">Analysis Period</div>
              <div className="text-2xl font-bold text-info-700">{timeline.length} months</div>
              <div className="text-xs text-gray-500 mt-1">
                {firstPoint.date} to {lastPoint.date}
              </div>
            </div>

            <div className={`bg-gradient-to-br ${ndviChange >= 0 ? 'from-healthy-50' : 'from-critical-50'} to-transparent rounded-xl p-6 border ${ndviChange >= 0 ? 'border-healthy-200' : 'border-critical-200'}`}>
              <div className="text-sm text-gray-600 mb-2">NDVI Change</div>
              <div className="flex items-center gap-2">
                <div className={`text-2xl font-bold ${ndviChange >= 0 ? 'text-healthy-700' : 'text-critical-700'}`}>
                  {ndviChange >= 0 ? '+' : ''}{ndviChange.toFixed(1)}%
                </div>
                {ndviChange >= 0 ? (
                  <TrendingUp className="w-5 h-5 text-healthy-600" />
                ) : (
                  <TrendingDown className="w-5 h-5 text-critical-600" />
                )}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {firstPoint.ndvi.toFixed(2)} → {lastPoint.ndvi.toFixed(2)}
              </div>
            </div>

            <div className={`bg-gradient-to-br ${healthChange >= 0 ? 'from-healthy-50' : 'from-warning-50'} to-transparent rounded-xl p-6 border ${healthChange >= 0 ? 'border-healthy-200' : 'border-warning-200'}`}>
              <div className="text-sm text-gray-600 mb-2">Health Score Change</div>
              <div className="flex items-center gap-2">
                <div className={`text-2xl font-bold ${healthChange >= 0 ? 'text-healthy-700' : 'text-warning-700'}`}>
                  {healthChange >= 0 ? '+' : ''}{healthChange}
                </div>
                {healthChange >= 0 ? (
                  <TrendingUp className="w-5 h-5 text-healthy-600" />
                ) : (
                  <TrendingDown className="w-5 h-5 text-warning-600" />
                )}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {firstPoint.health} → {lastPoint.health}
              </div>
            </div>
          </div>

          {/* Chart */}
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={timeline}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis yAxisId="left" domain={[0, 1]} label={{ value: 'NDVI', angle: -90, position: 'insideLeft' }} />
                <YAxis yAxisId="right" orientation="right" domain={[0, 100]} label={{ value: 'Health Score', angle: 90, position: 'insideRight' }} />
                <Tooltip />
                <Legend />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="ndvi"
                  stroke="#10b981"
                  strokeWidth={3}
                  name="NDVI Index"
                  dot={{ r: 4 }}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="health"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  name="Health Score"
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Timeline Events */}
      <Card>
        <CardHeader title="Notable Events" subtitle="Key changes detected over time" />
        <CardContent>
          <div className="space-y-4">
            {ndviChange < -10 && (
              <div className="flex items-start gap-3 p-4 bg-critical-50 rounded-lg border border-critical-200">
                <TrendingDown className="w-5 h-5 text-critical-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-critical-900">Significant NDVI Decline</h4>
                  <p className="text-sm text-gray-700">
                    NDVI has decreased by {Math.abs(ndviChange).toFixed(1)}% over the analysis period, indicating deteriorating vegetation health.
                  </p>
                </div>
              </div>
            )}

            {healthChange < -10 && (
              <div className="flex items-start gap-3 p-4 bg-warning-50 rounded-lg border border-warning-200">
                <Activity className="w-5 h-5 text-warning-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-warning-900">Health Score Decline</h4>
                  <p className="text-sm text-gray-700">
                    Overall site health has decreased by {Math.abs(healthChange)} points, suggesting maintenance quality issues.
                  </p>
                </div>
              </div>
            )}

            {ndviChange >= 0 && healthChange >= 0 && (
              <div className="flex items-start gap-3 p-4 bg-healthy-50 rounded-lg border border-healthy-200">
                <TrendingUp className="w-5 h-5 text-healthy-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-healthy-900">Positive Trend</h4>
                  <p className="text-sm text-gray-700">
                    Site conditions are improving with NDVI up {ndviChange.toFixed(1)}% and health score increased by {healthChange} points.
                  </p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
