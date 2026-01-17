'use client';

import { use } from 'react';
import { useRouter } from 'next/navigation';
import { IntelligenceReportViewer } from '@/components/bd/IntelligenceReportViewer';
import { mockIntelligenceReport } from '@/lib/mock-data';

export default function ReportPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const resolvedParams = use(params);

  // In a real app, fetch the report based on resolvedParams.id
  const report = mockIntelligenceReport;

  const handleGenerateProposal = () => {
    console.log('Generate proposal for tender:', resolvedParams.id);
    router.push(`/bd/proposal/${resolvedParams.id}`);
  };

  const handleScheduleSiteVisit = () => {
    console.log('Schedule site visit for tender:', resolvedParams.id);
    // Open scheduling modal
  };

  const handleClose = () => {
    router.push('/bd/tenders');
  };

  return (
    <IntelligenceReportViewer
      report={report}
      onGenerateProposal={handleGenerateProposal}
      onScheduleSiteVisit={handleScheduleSiteVisit}
      onClose={handleClose}
    />
  );
}
