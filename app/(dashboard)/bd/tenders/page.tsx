'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { TenderTable } from '@/components/bd/TenderTable';
import { AddTenderModal, TenderFormData } from '@/components/bd/AddTenderModal';
import { AnalysisProgressModal } from '@/components/bd/AnalysisProgressModal';
import { mockTenders, mockAnalysisProgress } from '@/lib/mock-data';
import { Tender } from '@/lib/types';
import { Plus, FileText } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function TendersPage() {
  const router = useRouter();
  const [tenders, setTenders] = useState<Tender[]>(mockTenders);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isAnalysisModalOpen, setIsAnalysisModalOpen] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState(mockAnalysisProgress);

  const handleAddTender = (data: TenderFormData) => {
    const newTender: Tender = {
      id: `TND-${String(tenders.length + 1).padStart(3, '0')}`,
      name: data.name,
      clientName: data.clientName,
      clientContact: data.clientContact,
      clientEmail: data.clientEmail,
      estimatedValue: data.estimatedValue,
      duration: data.duration,
      startDate: data.startDate,
      deadline: data.deadline,
      status: 'DRAFT',
      siteArea: data.siteArea,
      location: data.lat && data.lng ? { lat: data.lat, lng: data.lng } : undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setTenders([newTender, ...tenders]);
  };

  const handleAnalyzeSite = (tenderId: string) => {
    setCurrentAnalysis({
      ...mockAnalysisProgress,
      tenderId,
    });
    setIsAnalysisModalOpen(true);

    // Simulate progress updates
    // In real app, this would be polling an API or using WebSockets
  };

  const handleViewReport = (tenderId: string) => {
    router.push(`/bd/report/${tenderId}`);
  };

  return (
    <DashboardLayout userRole="business_development" userName="Sarah Chen">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Tender Management
            </h1>
            <p className="text-gray-600 mt-1">
              Manage your tender pipeline and site analyses
            </p>
          </div>
          <Button
            variant="primary"
            size="lg"
            onClick={() => setIsAddModalOpen(true)}
          >
            <Plus className="w-5 h-5 mr-2" />
            Add New Tender
          </Button>
        </div>

        {/* Tender Table */}
        <Card>
          <CardHeader
            title="All Tenders"
            subtitle={`${tenders.length} total tenders`}
          />
          <div className="p-4 md:p-6">
            <TenderTable
              tenders={tenders}
              onViewReport={handleViewReport}
              onAnalyzeSite={handleAnalyzeSite}
            />
          </div>
        </Card>
      </div>

      {/* Modals */}
      <AddTenderModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSubmit={handleAddTender}
      />

      <AnalysisProgressModal
        isOpen={isAnalysisModalOpen}
        onClose={() => setIsAnalysisModalOpen(false)}
        progress={currentAnalysis}
      />
    </DashboardLayout>
  );
}
