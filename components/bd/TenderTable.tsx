'use client';

import { useState, useMemo } from 'react';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Tender, TenderStatus } from '@/lib/types';
import { formatCurrency, formatDate, getDaysUntil } from '@/lib/utils';
import { Search, FileText, TrendingUp, MapPin, Calendar } from 'lucide-react';

interface TenderTableProps {
  tenders: Tender[];
  onViewReport: (tenderId: string) => void;
  onAnalyzeSite: (tenderId: string) => void;
}

const statusVariants: Record<TenderStatus, 'info' | 'healthy' | 'warning' | 'urgent' | 'critical' | 'gray'> = {
  DRAFT: 'gray',
  ANALYZING: 'warning',
  ANALYSIS_COMPLETE: 'info',
  PROPOSAL_GENERATED: 'info',
  SUBMITTED: 'healthy',
  WON: 'healthy',
  LOST: 'critical',
  NO_BID: 'gray',
  CANCELLED: 'gray',
};

const statusLabels: Record<TenderStatus, string> = {
  DRAFT: 'Draft',
  ANALYZING: 'Analyzing',
  ANALYSIS_COMPLETE: 'Analysis Complete',
  PROPOSAL_GENERATED: 'Proposal Ready',
  SUBMITTED: 'Submitted',
  WON: 'Won',
  LOST: 'Lost',
  NO_BID: 'No Bid',
  CANCELLED: 'Cancelled',
};

export function TenderTable({ tenders, onViewReport, onAnalyzeSite }: TenderTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortField, setSortField] = useState<'deadline' | 'value' | 'winProbability'>('deadline');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  const filteredAndSortedTenders = useMemo(() => {
    let filtered = tenders.filter((tender) => {
      const matchesSearch = tender.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tender.clientName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || tender.status === statusFilter;
      return matchesSearch && matchesStatus;
    });

    filtered.sort((a, b) => {
      let comparison = 0;
      if (sortField === 'deadline') {
        comparison = new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
      } else if (sortField === 'value') {
        comparison = a.estimatedValue - b.estimatedValue;
      } else if (sortField === 'winProbability') {
        comparison = (a.winProbability || 0) - (b.winProbability || 0);
      }
      return sortDirection === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [tenders, searchTerm, statusFilter, sortField, sortDirection]);

  const handleSort = (field: typeof sortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="flex-1">
          <Input
            placeholder="Search tenders or clients..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full"
          />
        </div>
        <Select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          options={[
            { value: 'all', label: 'All Statuses' },
            { value: 'DRAFT', label: 'Draft' },
            { value: 'ANALYZING', label: 'Analyzing' },
            { value: 'ANALYSIS_COMPLETE', label: 'Analysis Complete' },
            { value: 'PROPOSAL_GENERATED', label: 'Proposal Ready' },
            { value: 'SUBMITTED', label: 'Submitted' },
            { value: 'WON', label: 'Won' },
            { value: 'LOST', label: 'Lost' },
          ]}
          className="md:w-48"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Site Name</TableHead>
              <TableHead>Client</TableHead>
              <TableHead
                sortable
                onClick={() => handleSort('value')}
              >
                Value {sortField === 'value' && (sortDirection === 'asc' ? '↑' : '↓')}
              </TableHead>
              <TableHead
                sortable
                onClick={() => handleSort('deadline')}
              >
                Deadline {sortField === 'deadline' && (sortDirection === 'asc' ? '↑' : '↓')}
              </TableHead>
              <TableHead
                sortable
                onClick={() => handleSort('winProbability')}
              >
                Win % {sortField === 'winProbability' && (sortDirection === 'asc' ? '↑' : '↓')}
              </TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAndSortedTenders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                  No tenders found
                </TableCell>
              </TableRow>
            ) : (
              filteredAndSortedTenders.map((tender) => {
                const daysUntil = getDaysUntil(tender.deadline);
                const canAnalyze = tender.status === 'DRAFT';
                const canViewReport = ['ANALYSIS_COMPLETE', 'PROPOSAL_GENERATED', 'SUBMITTED', 'WON', 'LOST'].includes(tender.status);

                return (
                  <TableRow key={tender.id} hoverable>
                    <TableCell>
                      <div>
                        <div className="font-medium text-gray-900">{tender.name}</div>
                        {tender.location && (
                          <div className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                            <MapPin className="w-3 h-3" />
                            {tender.location.lat.toFixed(4)}, {tender.location.lng.toFixed(4)}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">{tender.clientName}</div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{formatCurrency(tender.estimatedValue)}</div>
                      <div className="text-xs text-gray-500">{tender.duration} months</div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span className="text-sm">{formatDate(tender.deadline)}</span>
                      </div>
                      <div className={`text-xs mt-1 ${daysUntil < 7 ? 'text-critical-600' : daysUntil < 14 ? 'text-warning-600' : 'text-gray-500'}`}>
                        {daysUntil} days remaining
                      </div>
                    </TableCell>
                    <TableCell>
                      {tender.winProbability !== undefined && tender.winProbability > 0 ? (
                        <div className="flex items-center gap-1">
                          <TrendingUp className="w-4 h-4 text-healthy-600" />
                          <span className="font-medium text-healthy-700">{tender.winProbability}%</span>
                        </div>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusVariants[tender.status]}>
                        {statusLabels[tender.status]}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        {canAnalyze && (
                          <Button
                            size="sm"
                            variant="info"
                            onClick={() => onAnalyzeSite(tender.id)}
                          >
                            Analyze Site
                          </Button>
                        )}
                        {canViewReport && (
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => onViewReport(tender.id)}
                          >
                            <FileText className="w-4 h-4 mr-1" />
                            Report
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* Results summary */}
      <div className="text-sm text-gray-600">
        Showing {filteredAndSortedTenders.length} of {tenders.length} tenders
      </div>
    </div>
  );
}
