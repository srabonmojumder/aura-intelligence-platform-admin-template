'use client';

import { ESGMetrics } from '@/lib/types';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Progress } from '@/components/ui/Progress';
import { Leaf, Droplets, TreeDeciduous, Recycle, Users, Award } from 'lucide-react';

interface ESGMetricsSectionProps {
  metrics: ESGMetrics;
}

export function ESGMetricsSection({ metrics }: ESGMetricsSectionProps) {
  const esgScores = [
    { label: 'Carbon Footprint Reduction', value: metrics.carbonFootprint, icon: Leaf, color: 'healthy' },
    { label: 'Water Usage Efficiency', value: metrics.waterUsageEfficiency, icon: Droplets, color: 'info' },
    { label: 'Biodiversity Score', value: metrics.biodiversityScore, icon: TreeDeciduous, color: 'healthy' },
    { label: 'Waste Reduction', value: metrics.wasteReduction, icon: Recycle, color: 'warning' },
  ];

  return (
    <div className="space-y-6">
      {/* ESG Overview */}
      <Card>
        <CardHeader title="ESG Metrics" subtitle="Satellite-verified environmental, social & governance performance" />
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {esgScores.map((score, index) => {
              const Icon = score.icon;
              return (
                <div key={index} className={`bg-gradient-to-br from-${score.color}-50 to-transparent rounded-xl p-6 border border-${score.color}-200`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-3 bg-${score.color}-500 rounded-xl`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-gray-900">{score.label}</h3>
                    </div>
                    <div className={`text-3xl font-bold text-${score.color}-700`}>
                      {score.value}%
                    </div>
                  </div>
                  <Progress value={score.value} variant={score.color as any} size="lg" />
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Social Impact */}
      <Card>
        <CardHeader title="Social Impact" />
        <CardContent>
          <div className="space-y-3">
            {metrics.socialImpact.map((impact, index) => (
              <div key={index} className="flex items-start gap-3 p-4 bg-info-50 rounded-lg border border-info-200">
                <Users className="w-5 h-5 text-info-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-700 font-medium">{impact}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Certifications */}
      <Card>
        <CardHeader title="Certifications & Standards" />
        <CardContent>
          <div className="flex flex-wrap gap-3">
            {metrics.certifications.map((cert, index) => (
              <div key={index} className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-healthy-500 to-healthy-600 rounded-xl text-white shadow-lg">
                <Award className="w-5 h-5" />
                <span className="font-semibold">{cert}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* ESG Reporting */}
      <Card>
        <CardHeader title="Automated ESG Reporting" subtitle="Satellite-powered compliance" />
        <CardContent>
          <div className="bg-gradient-to-r from-info-500 to-info-600 rounded-xl p-6 text-white">
            <div className="flex items-start gap-4">
              <Leaf className="w-8 h-8 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-lg mb-3">Real-Time ESG Monitoring</h3>
                <p className="text-info-50 leading-relaxed">
                  OVERWATCH provides automated, satellite-verified ESG metrics that meet CSRD, TCFD, and GRI standards.
                  Monthly automated reports save £15-25K/year compared to manual reporting while providing
                  audit-defensible, scientifically accurate data.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                  <div>
                    <div className="text-2xl font-bold">E1-E5</div>
                    <div className="text-sm text-info-100">CSRD Compliant</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">100%</div>
                    <div className="text-sm text-info-100">Verified</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">Monthly</div>
                    <div className="text-sm text-info-100">Auto Reports</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">£20K</div>
                    <div className="text-sm text-info-100">Annual Savings</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
