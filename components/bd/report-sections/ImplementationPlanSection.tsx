'use client';

import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { CheckCircle, Calendar, Flag, TrendingUp } from 'lucide-react';

interface ImplementationPlanSectionProps {
  plan: {
    phases: string[];
    timeline: string;
    keyMilestones: string[];
  };
}

export function ImplementationPlanSection({ plan }: ImplementationPlanSectionProps) {
  return (
    <div className="space-y-6">
      {/* Overview */}
      <Card>
        <CardHeader
          title="Implementation Plan"
          subtitle={`${plan.timeline} phased approach`}
        />
        <CardContent>
          <div className="bg-gradient-to-r from-info-500 to-info-600 rounded-xl p-6 text-white mb-6">
            <div className="flex items-center gap-4">
              <TrendingUp className="w-12 h-12" />
              <div>
                <h3 className="font-bold text-xl mb-2">Structured Deployment</h3>
                <p className="text-info-100">
                  Our proven implementation methodology ensures smooth transition, minimal disruption,
                  and rapid value delivery through clearly defined phases.
                </p>
              </div>
            </div>
          </div>

          {/* Phases */}
          <div className="space-y-4">
            {plan.phases.map((phase, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-5 bg-gradient-to-r from-healthy-50 to-transparent rounded-xl border border-healthy-200"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-healthy-500 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                    {index + 1}
                  </div>
                </div>
                <div className="flex-1 pt-1">
                  <h3 className="font-bold text-gray-900 text-lg">{phase}</h3>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Key Milestones */}
      <Card>
        <CardHeader title="Key Milestones" subtitle="Critical checkpoints for success" />
        <CardContent>
          <div className="space-y-3">
            {plan.keyMilestones.map((milestone, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-4 bg-gradient-to-r from-info-50 to-transparent rounded-lg border border-info-200 hover:shadow-md transition-shadow"
              >
                <CheckCircle className="w-6 h-6 text-info-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-700 font-medium">{milestone}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Wins */}
      <Card>
        <CardHeader title="Quick Wins (First 90 Days)" />
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-healthy-500 to-healthy-600 rounded-xl p-6 text-white shadow-lg">
              <Flag className="w-8 h-8 mb-3" />
              <h4 className="font-bold mb-2">Month 1</h4>
              <ul className="text-sm text-healthy-100 space-y-1">
                <li>• Site mobilization complete</li>
                <li>• OVERWATCH monitoring active</li>
                <li>• Team fully deployed</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-info-500 to-info-600 rounded-xl p-6 text-white shadow-lg">
              <Flag className="w-8 h-8 mb-3" />
              <h4 className="font-bold mb-2">Month 2</h4>
              <ul className="text-sm text-info-100 space-y-1">
                <li>• Critical issues resolved</li>
                <li>• First cost savings documented</li>
                <li>• Client portal operational</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-warning-500 to-warning-600 rounded-xl p-6 text-white shadow-lg">
              <Flag className="w-8 h-8 mb-3" />
              <h4 className="font-bold mb-2">Month 3</h4>
              <ul className="text-sm text-warning-100 space-y-1">
                <li>• All systems optimized</li>
                <li>• Visible improvements on-site</li>
                <li>• Q1 performance review</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Success Metrics */}
      <Card>
        <CardHeader title="Success Metrics" subtitle="How we'll measure progress" />
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900">Operational Excellence</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">SLA Compliance</span>
                  <span className="font-bold text-healthy-600">≥95%</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">Response Time</span>
                  <span className="font-bold text-healthy-600">≤4 hours</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">Site Health Score</span>
                  <span className="font-bold text-healthy-600">≥85/100</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900">Financial Performance</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">Cost Avoidance (Year 1)</span>
                  <span className="font-bold text-info-600">£120K+</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">Water Savings</span>
                  <span className="font-bold text-info-600">20%+</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">Energy Reduction</span>
                  <span className="font-bold text-info-600">15%+</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
