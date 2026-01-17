'use client';

import { ReportIssue, IssueSeverity } from '@/lib/types';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { CollapsiblePanel } from '@/components/ui/CollapsiblePanel';
import { formatCurrency, formatDate } from '@/lib/utils';
import {
  AlertTriangle,
  MapPin,
  DollarSign,
  Clock,
  Wrench,
  Image as ImageIcon,
  CheckCircle,
  XCircle,
  TrendingUp,
  ExternalLink
} from 'lucide-react';
import { useState } from 'react';

interface CriticalIssuesSectionProps {
  issues: ReportIssue[];
  title?: string;
}

const severityConfig: Record<IssueSeverity, {
  variant: 'critical' | 'urgent' | 'warning' | 'info';
  icon: typeof AlertTriangle;
  label: string;
  color: string;
}> = {
  CRITICAL: {
    variant: 'critical',
    icon: AlertTriangle,
    label: 'Critical',
    color: 'bg-critical-500'
  },
  HIGH: {
    variant: 'urgent',
    icon: AlertTriangle,
    label: 'High',
    color: 'bg-urgent-500'
  },
  MODERATE: {
    variant: 'warning',
    icon: AlertTriangle,
    label: 'Moderate',
    color: 'bg-warning-500'
  },
  LOW: {
    variant: 'info',
    icon: AlertTriangle,
    label: 'Low',
    color: 'bg-info-500'
  }
};

export function CriticalIssuesSection({ issues, title = "Critical Issues" }: CriticalIssuesSectionProps) {
  const [selectedIssues, setSelectedIssues] = useState<Set<string>>(
    new Set(issues.filter(i => i.includedInProposal).map(i => i.id))
  );

  const toggleIssue = (issueId: string) => {
    const newSelected = new Set(selectedIssues);
    if (newSelected.has(issueId)) {
      newSelected.delete(issueId);
    } else {
      newSelected.add(issueId);
    }
    setSelectedIssues(newSelected);
  };

  const totalCost = issues
    .filter(i => selectedIssues.has(i.id))
    .reduce((sum, i) => sum + i.estimatedCost, 0);

  return (
    <div className="space-y-6">
      {/* Summary Card */}
      <Card>
        <CardHeader
          title={title}
          subtitle={`${issues.length} ${title.toLowerCase()} identified from satellite analysis`}
          action={
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-sm text-gray-500">Selected for Proposal</div>
                <div className="text-2xl font-bold text-info-600">{selectedIssues.size} / {issues.length}</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500">Total Investment</div>
                <div className="text-2xl font-bold text-healthy-600">{formatCurrency(totalCost)}</div>
              </div>
            </div>
          }
        />
      </Card>

      {/* Issues List */}
      {issues.map((issue, index) => {
        const config = severityConfig[issue.severity];
        const Icon = config.icon;
        const isSelected = selectedIssues.has(issue.id);

        return (
          <Card key={issue.id}>
            <CardContent>
              <div className="space-y-6">
                {/* Issue Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className={`p-3 ${config.color} rounded-xl`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge variant={config.variant} size="lg">
                          {config.label}
                        </Badge>
                        <Badge variant="gray">{issue.category.replace('_', ' ')}</Badge>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        Issue #{index + 1}: {issue.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">{issue.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant={isSelected ? "healthy" : "secondary"}
                      size="sm"
                      onClick={() => toggleIssue(issue.id)}
                    >
                      {isSelected ? (
                        <>
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Included
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4 mr-2" />
                          Excluded
                        </>
                      )}
                    </Button>
                  </div>
                </div>

                {/* Location & Detection */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-4 h-4 text-gray-600" />
                      <span className="text-sm font-semibold text-gray-700">Location</span>
                    </div>
                    <div className="text-sm text-gray-900 font-medium">{issue.location}</div>
                    <div className="text-xs text-gray-500 mt-1">
                      {issue.coordinates.lat.toFixed(4)}°, {issue.coordinates.lng.toFixed(4)}°
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-4 h-4 text-gray-600" />
                      <span className="text-sm font-semibold text-gray-700">Detected</span>
                    </div>
                    <div className="text-sm text-gray-900 font-medium">{formatDate(issue.detectedDate)}</div>
                    <div className="text-xs text-gray-500 mt-1">Via satellite analysis</div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <div className="flex items-center gap-2 mb-2">
                      <DollarSign className="w-4 h-4 text-gray-600" />
                      <span className="text-sm font-semibold text-gray-700">Cost to Fix</span>
                    </div>
                    <div className="text-sm text-gray-900 font-medium">{formatCurrency(issue.estimatedCost)}</div>
                    <div className="text-xs text-gray-500 mt-1">Investment required</div>
                  </div>
                </div>

                {/* Satellite Evidence */}
                {issue.evidenceImages && issue.evidenceImages.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <ImageIcon className="w-4 h-4" />
                      Satellite Evidence
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {issue.evidenceImages.map((image, idx) => (
                        <div key={idx} className="relative group">
                          <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg overflow-hidden border border-gray-300">
                            <div className="flex items-center justify-center h-full">
                              <div className="text-center">
                                <ImageIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                                <p className="text-xs text-gray-500">Satellite Image {idx + 1}</p>
                              </div>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white shadow-sm"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Recommended Solution */}
                <div className="bg-gradient-to-r from-healthy-50 to-transparent border-l-4 border-healthy-500 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <Wrench className="w-5 h-5 text-healthy-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-healthy-900 mb-2">Recommended Solution</h4>
                      <p className="text-sm text-gray-700 mb-3">{issue.recommendedAction}</p>
                      <div className="flex items-center gap-4 text-xs">
                        <div className="flex items-center gap-1 text-gray-600">
                          <Clock className="w-3 h-3" />
                          <span>Timeline: {issue.timelineImpact}</span>
                        </div>
                        <div className="flex items-center gap-1 text-healthy-600">
                          <DollarSign className="w-3 h-3" />
                          <span>Budget: {formatCurrency(issue.estimatedCost)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Differentiation Opportunity */}
                <div className="bg-gradient-to-r from-info-50 to-transparent border-l-4 border-info-500 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <TrendingUp className="w-5 h-5 text-info-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-info-900 mb-2">Differentiation Opportunity</h4>
                      <p className="text-sm text-gray-700 italic">
                        "Our satellite analysis identified {issue.title.toLowerCase()} that has cost significant resources over the years.
                        The incumbent's reactive approach fails. Our proactive solution eliminates this permanently through {issue.recommendedAction.split('.')[0].toLowerCase()}."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}

      {/* Action Summary */}
      <Card>
        <CardHeader title="Proposal Summary" />
        <CardContent>
          <div className="bg-gradient-to-r from-info-500 to-info-600 rounded-xl p-6 text-white">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="text-info-100 text-sm mb-1">Issues Selected</div>
                <div className="text-3xl font-bold">{selectedIssues.size}</div>
              </div>
              <div>
                <div className="text-info-100 text-sm mb-1">Total Investment</div>
                <div className="text-3xl font-bold">{formatCurrency(totalCost)}</div>
              </div>
              <div className="flex items-center">
                <Button variant="white" fullWidth size="lg">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Include in Proposal
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
