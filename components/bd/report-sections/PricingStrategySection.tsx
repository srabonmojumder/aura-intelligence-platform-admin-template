'use client';

import { PricingStrategy } from '@/lib/types';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { formatCurrency } from '@/lib/utils';
import { DollarSign, TrendingUp, AlertTriangle, Target, PieChart } from 'lucide-react';
import { PieChart as RechartsPie, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface PricingStrategySectionProps {
  strategy: PricingStrategy;
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];

export function PricingStrategySection({ strategy }: PricingStrategySectionProps) {
  const costData = [
    { name: 'Labor', value: strategy.costBreakdown.labor },
    { name: 'Materials', value: strategy.costBreakdown.materials },
    { name: 'Equipment', value: strategy.costBreakdown.equipment },
    { name: 'Overhead', value: strategy.costBreakdown.overhead },
    { name: 'Profit', value: strategy.costBreakdown.profit },
  ];

  const totalCost = Object.values(strategy.costBreakdown).reduce((sum, val) => sum + val, 0);

  return (
    <div className="space-y-6">
      {/* Recommended Bid */}
      <Card>
        <CardHeader title="Recommended Bid Strategy" />
        <CardContent>
          <div className="bg-gradient-to-r from-healthy-500 to-healthy-600 rounded-xl p-8 text-white mb-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-healthy-100 text-sm mb-2">Recommended Bid Price</div>
                <div className="text-5xl font-bold mb-2">{formatCurrency(strategy.recommendedBidPrice)}</div>
                <div className="flex items-center gap-3">
                  <Badge variant="white">{strategy.winProbability}% Win Probability</Badge>
                  <Badge variant="white-outline">
                    {strategy.winProbability >= 70 ? 'High Confidence' : 'Medium Confidence'}
                  </Badge>
                </div>
              </div>
              <Target className="w-16 h-16 text-healthy-200" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Cost Breakdown</h4>
              <div className="space-y-3">
                {costData.map((item, index) => {
                  const percentage = (item.value / totalCost) * 100;
                  return (
                    <div key={item.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                        <span className="text-sm font-medium text-gray-700">{item.name}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-gray-900">{formatCurrency(item.value)}</div>
                        <div className="text-xs text-gray-500">{percentage.toFixed(1)}%</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Visual Breakdown</h4>
              <ResponsiveContainer width="100%" height={250}>
                <RechartsPie>
                  <Pie
                    data={costData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => `${entry.name}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {costData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => formatCurrency(value as number)} />
                </RechartsPie>
              </ResponsiveContainer>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Competitive Analysis */}
      <Card>
        <CardHeader title="Competitive Analysis" />
        <CardContent>
          <div className="bg-info-50 rounded-lg p-6 border border-info-200">
            <div className="flex items-start gap-4">
              <TrendingUp className="w-6 h-6 text-info-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700 leading-relaxed">{strategy.competitiveAnalysis}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Risk Factors */}
      <Card>
        <CardHeader title="Risk Factors" subtitle="Considerations for this pricing strategy" />
        <CardContent>
          <div className="space-y-3">
            {strategy.riskFactors.map((risk, index) => (
              <div key={index} className="flex items-start gap-3 p-4 bg-warning-50 rounded-lg border border-warning-200">
                <AlertTriangle className="w-5 h-5 text-warning-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-700">{risk}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Value Narrative */}
      <Card>
        <CardHeader title="Value Narrative" subtitle="How to position this pricing" />
        <CardContent>
          <div className="bg-gradient-to-r from-info-500 to-info-600 rounded-xl p-6 text-white">
            <div className="flex items-start gap-4">
              <DollarSign className="w-8 h-8 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-lg mb-3">Recommended Positioning</h3>
                <p className="text-info-50 italic text-lg leading-relaxed">
                  "Our {formatCurrency(strategy.recommendedBidPrice)} bid includes comprehensive site improvements and
                  cutting-edge satellite monitoring technology. While the initial investment may be {
                    ((strategy.recommendedBidPrice / totalCost - 1) * 100).toFixed(0)
                  }% above traditional approaches,
                  our predictive maintenance approach will deliver measurable cost savings and service excellence from day one."
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
