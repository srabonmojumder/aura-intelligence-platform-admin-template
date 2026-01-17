'use client';

import { IntelligenceReport } from '@/lib/types';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { formatCurrency } from '@/lib/utils';
import {
  Target,
  AlertTriangle,
  DollarSign,
  TrendingUp,
  CheckCircle,
  Info
} from 'lucide-react';

interface ExecutiveSummarySectionProps {
  report: IntelligenceReport;
}

export function ExecutiveSummarySection({ report }: ExecutiveSummarySectionProps) {
  const { executiveSummary, criticalIssues, moderateIssues, pricingStrategy } = report;

  return (
    <div className="space-y-6">
      {/* At a Glance */}
      <Card>
        <CardHeader title="Site at a Glance" />
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-critical-50 to-critical-100 rounded-xl p-4 border border-critical-200">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-critical-500 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-medium text-critical-700">Critical Issues</span>
              </div>
              <div className="text-3xl font-bold text-critical-900">{executiveSummary.criticalIssuesCount}</div>
              <p className="text-xs text-critical-600 mt-1">Immediate action required</p>
            </div>

            <div className="bg-gradient-to-br from-warning-50 to-warning-100 rounded-xl p-4 border border-warning-200">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-warning-500 rounded-lg">
                  <Info className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-medium text-warning-700">Moderate Issues</span>
              </div>
              <div className="text-3xl font-bold text-warning-900">{executiveSummary.moderateIssuesCount}</div>
              <p className="text-xs text-warning-600 mt-1">Monitor & schedule</p>
            </div>

            <div className="bg-gradient-to-br from-info-50 to-info-100 rounded-xl p-4 border border-info-200">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-info-500 rounded-lg">
                  <DollarSign className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-medium text-info-700">Total Impact</span>
              </div>
              <div className="text-3xl font-bold text-info-900">
                {formatCurrency(executiveSummary.totalEstimatedCost)}
              </div>
              <p className="text-xs text-info-600 mt-1">Preventable costs</p>
            </div>

            <div className="bg-gradient-to-br from-healthy-50 to-healthy-100 rounded-xl p-4 border border-healthy-200">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-healthy-500 rounded-lg">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-medium text-healthy-700">Win Probability</span>
              </div>
              <div className="text-3xl font-bold text-healthy-900">{pricingStrategy.winProbability}%</div>
              <p className="text-xs text-healthy-600 mt-1">
                {pricingStrategy.winProbability >= 70 ? 'HIGH' : pricingStrategy.winProbability >= 50 ? 'MEDIUM' : 'LOW'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Site Overview */}
      <Card>
        <CardHeader title="Site Overview" />
        <CardContent>
          <p className="text-gray-700 leading-relaxed">{executiveSummary.siteOverview}</p>
        </CardContent>
      </Card>

      {/* Key Findings */}
      <Card>
        <CardHeader title="Key Findings" subtitle="Critical insights from satellite analysis" />
        <CardContent>
          <div className="space-y-3">
            {executiveSummary.keyFindings.map((finding, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 bg-gradient-to-r from-info-50 to-transparent rounded-lg border border-info-200"
              >
                <CheckCircle className="w-5 h-5 text-info-600 flex-shrink-0 mt-0.5" />
                <p className="text-gray-700">{finding}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Win Assessment */}
      <Card>
        <CardHeader title="Win Assessment" />
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Recommended Bid Strategy</h4>
              <div className="bg-healthy-50 border border-healthy-200 rounded-lg p-4">
                <p className="text-gray-700">{executiveSummary.recommendedBidStrategy}</p>
                <div className="mt-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-healthy-600" />
                  <span className="font-semibold text-healthy-700">
                    Recommended Bid: {formatCurrency(pricingStrategy.recommendedBidPrice)}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Competitive Position</h4>
              <div className="bg-info-50 border border-info-200 rounded-lg p-4">
                <p className="text-gray-700">{executiveSummary.competitivePosition}</p>
                <div className="mt-4">
                  <Badge variant="healthy">Strong Position</Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Next Steps */}
      <Card>
        <CardHeader title="Next Steps" subtitle="Recommended actions to win this contract" />
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-info-500 to-info-600 rounded-xl p-6 text-white shadow-lg">
              <div className="text-5xl font-bold mb-2">1</div>
              <h4 className="font-bold mb-2">Review Critical Issues</h4>
              <p className="text-info-100 text-sm">Understand each issue in detail and our proposed solutions</p>
            </div>

            <div className="bg-gradient-to-br from-healthy-500 to-healthy-600 rounded-xl p-6 text-white shadow-lg">
              <div className="text-5xl font-bold mb-2">2</div>
              <h4 className="font-bold mb-2">Generate Proposal</h4>
              <p className="text-healthy-100 text-sm">Use this intelligence to create a winning proposal</p>
            </div>

            <div className="bg-gradient-to-br from-warning-500 to-warning-600 rounded-xl p-6 text-white shadow-lg">
              <div className="text-5xl font-bold mb-2">3</div>
              <h4 className="font-bold mb-2">Schedule Site Visit</h4>
              <p className="text-warning-100 text-sm">Verify findings and demonstrate expertise to client</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
