'use client';

import { IncumbentPerformance } from '@/lib/types';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { formatCurrency } from '@/lib/utils';
import { TrendingDown, XCircle, CheckCircle, AlertTriangle, Target } from 'lucide-react';

interface IncumbentPerformanceSectionProps {
  incumbent: IncumbentPerformance;
}

export function IncumbentPerformanceSection({ incumbent }: IncumbentPerformanceSectionProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'healthy';
    if (score >= 60) return 'warning';
    return 'critical';
  };

  const scoreVariant = getScoreColor(incumbent.overallScore);

  return (
    <div className="space-y-6">
      {/* Overall Score */}
      <Card>
        <CardHeader title="Incumbent Performance Analysis" subtitle={incumbent.providerName} />
        <CardContent>
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="text-sm text-gray-600 mb-2">Overall Performance Score</div>
              <div className="flex items-center gap-4">
                <div className={`text-5xl font-bold text-${scoreVariant}-700`}>
                  {incumbent.overallScore}/100
                </div>
                <Badge variant={scoreVariant} size="lg">
                  {incumbent.overallScore >= 80 ? 'Strong' : incumbent.overallScore >= 60 ? 'Average' : 'Poor'}
                </Badge>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600 mb-2">Estimated Contract Value</div>
              <div className="text-2xl font-bold text-gray-900">
                {formatCurrency(incumbent.estimatedContractValue)}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Strengths & Weaknesses */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Strengths" />
          <CardContent>
            <div className="space-y-3">
              {incumbent.strengths.map((strength, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-healthy-50 rounded-lg border border-healthy-200">
                  <CheckCircle className="w-5 h-5 text-healthy-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-700">{strength}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader title="Weaknesses" />
          <CardContent>
            <div className="space-y-3">
              {incumbent.weaknesses.map((weakness, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-critical-50 rounded-lg border border-critical-200">
                  <XCircle className="w-5 h-5 text-critical-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-700">{weakness}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Service Gaps */}
      <Card>
        <CardHeader title="Service Gaps" subtitle="Opportunities for differentiation" />
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {incumbent.serviceGaps.map((gap, index) => (
              <div key={index} className="flex items-start gap-3 p-4 bg-warning-50 rounded-lg border border-warning-200">
                <AlertTriangle className="w-5 h-5 text-warning-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-700 font-medium">{gap}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Differentiation Messaging */}
      <Card>
        <CardHeader title="Competitive Positioning" />
        <CardContent>
          <div className="bg-gradient-to-r from-info-500 to-info-600 rounded-xl p-6 text-white">
            <div className="flex items-start gap-4">
              <Target className="w-8 h-8 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-lg mb-3">Recommended Positioning</h3>
                <p className="text-info-50 italic text-lg leading-relaxed">
                  "While {incumbent.providerName}'s reactive approach has resulted in a performance score of {incumbent.overallScore}/100,
                  Bidvest Noonan's OVERWATCH platform delivers proactive, satellite-powered facilities management
                  that prevents issues before they become problems. This is the difference between traditional FM and intelligent FM."
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
