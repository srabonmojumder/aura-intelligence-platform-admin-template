'use client';

import { useState } from 'react';
import { IntelligenceReport } from '@/lib/types';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import {
  FileText,
  AlertTriangle,
  TrendingUp,
  MapPin,
  Calendar,
  DollarSign,
  Leaf,
  Download,
  Printer,
  Share2,
  CheckCircle,
  XCircle,
  Clock,
  Target,
  Activity,
  BarChart3,
  Info
} from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/utils';

// Import report sections
import { ExecutiveSummarySection } from './report-sections/ExecutiveSummarySection';
import { CriticalIssuesSection } from './report-sections/CriticalIssuesSection';
import { SiteCharacteristicsSection } from './report-sections/SiteCharacteristicsSection';
import { HistoricalTimelineSection } from './report-sections/HistoricalTimelineSection';
import { IncumbentPerformanceSection } from './report-sections/IncumbentPerformanceSection';
import { PricingStrategySection } from './report-sections/PricingStrategySection';
import { ESGMetricsSection } from './report-sections/ESGMetricsSection';
import { ImplementationPlanSection } from './report-sections/ImplementationPlanSection';

interface IntelligenceReportViewerProps {
  report: IntelligenceReport;
  onGenerateProposal?: () => void;
  onScheduleSiteVisit?: () => void;
  onClose?: () => void;
}

export function IntelligenceReportViewer({
  report,
  onGenerateProposal,
  onScheduleSiteVisit,
  onClose
}: IntelligenceReportViewerProps) {
  const [activeSection, setActiveSection] = useState('executive');
  const [viewMode, setViewMode] = useState<'sections' | 'full'>('sections');

  const handleExport = (format: 'pdf' | 'docx') => {
    console.log(`Exporting report as ${format}`);
    // In real app, this would trigger report generation
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Header - Sticky */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-info-100 rounded-xl">
                <FileText className="w-6 h-6 text-info-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Intelligence Report</h1>
                <p className="text-sm text-gray-600">{report.siteName} • Generated {formatDate(report.generatedAt)}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm" onClick={() => handleExport('pdf')}>
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </Button>
              <Button variant="secondary" size="sm" onClick={handlePrint}>
                <Printer className="w-4 h-4 mr-2" />
                Print
              </Button>
              <Button variant="secondary" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              {onClose && (
                <Button variant="ghost" size="sm" onClick={onClose}>
                  Close
                </Button>
              )}
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="border-t border-gray-200 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
            <div className="flex gap-1 overflow-x-auto py-2 scrollbar-hide">
              {[
                { id: 'executive', label: 'Executive Summary', icon: Target },
                { id: 'critical', label: 'Critical Issues', icon: AlertTriangle },
                { id: 'moderate', label: 'Moderate Issues', icon: Info },
                { id: 'characteristics', label: 'Site Info', icon: MapPin },
                { id: 'timeline', label: 'Timeline', icon: Calendar },
                { id: 'incumbent', label: 'Competitor', icon: Activity },
                { id: 'pricing', label: 'Pricing', icon: DollarSign },
                { id: 'esg', label: 'ESG', icon: Leaf },
                { id: 'implementation', label: 'Plan', icon: BarChart3 },
              ].map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                    activeSection === section.id
                      ? 'bg-info-100 text-info-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <section.icon className="w-4 h-4" />
                  {section.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Actions Bar */}
        <div className="mb-6 bg-gradient-to-r from-info-500 to-info-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold mb-1">Ready to Take Action?</h3>
              <p className="text-info-100">Use this intelligence to win the contract</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="white" size="md" onClick={onGenerateProposal}>
                <FileText className="w-4 h-4 mr-2" />
                Generate Proposal
              </Button>
              <Button variant="white-outline" size="md" onClick={onScheduleSiteVisit}>
                <Calendar className="w-4 h-4 mr-2" />
                Schedule Visit
              </Button>
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="space-y-6">
          {activeSection === 'executive' && <ExecutiveSummarySection report={report} />}
          {activeSection === 'critical' && <CriticalIssuesSection issues={report.criticalIssues} />}
          {activeSection === 'moderate' && <CriticalIssuesSection issues={report.moderateIssues} title="Moderate Issues" />}
          {activeSection === 'characteristics' && <SiteCharacteristicsSection characteristics={report.siteCharacteristics} />}
          {activeSection === 'timeline' && <HistoricalTimelineSection timeline={report.historicalTimeline} />}
          {activeSection === 'incumbent' && <IncumbentPerformanceSection incumbent={report.incumbentPerformance} />}
          {activeSection === 'pricing' && <PricingStrategySection strategy={report.pricingStrategy} />}
          {activeSection === 'esg' && <ESGMetricsSection metrics={report.esgMetrics} />}
          {activeSection === 'implementation' && <ImplementationPlanSection plan={report.implementationPlan} />}
        </div>
      </div>
    </div>
  );
}
