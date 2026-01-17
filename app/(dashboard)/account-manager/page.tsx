'use client';

import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { StatCard } from '@/components/shared/StatCard';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { formatCurrency, formatNumber, getDaysUntil } from '@/lib/utils';
import {
  Users,
  TrendingUp,
  DollarSign,
  Calendar,
  Star,
  Phone,
  Mail,
  FileText,
  AlertCircle,
  CheckCircle,
  Clock,
} from 'lucide-react';

// Mock data
const mockStats = {
  activeAccounts: 18,
  portfolioValue: 14200000,
  avgNPS: 72,
  renewalsDue: 3,
};

const mockAccounts = [
  {
    id: '1',
    name: 'University Hospital Galway',
    contact: 'Mary O\'Sullivan',
    email: 'mary.osullivan@hse.ie',
    value: 1560000,
    health: 92,
    nps: 85,
    nextReview: '2025-01-15',
    status: 'Excellent',
    alerts: 0,
  },
  {
    id: '2',
    name: 'Trinity College Dublin',
    contact: 'John Murphy',
    email: 'john.murphy@tcd.ie',
    value: 2400000,
    health: 88,
    nps: 78,
    nextReview: '2025-01-22',
    status: 'Good',
    alerts: 0,
  },
  {
    id: '3',
    name: 'Business Park North',
    contact: 'Sarah Johnson',
    email: 'sarah.j@bpn.com',
    value: 890000,
    health: 65,
    nps: 62,
    nextReview: '2025-01-18',
    status: 'Monitoring',
    alerts: 1,
  },
  {
    id: '4',
    name: 'Tech Campus South',
    contact: 'David Lee',
    email: 'david.lee@techcampus.com',
    value: 1200000,
    health: 45,
    nps: 48,
    nextReview: '2025-01-10',
    status: 'Action Required',
    alerts: 3,
  },
];

const mockUpcomingRenewals = [
  {
    id: '1',
    name: 'Corporate Plaza',
    value: 780000,
    renewalDate: '2025-03-15',
    probability: 85,
    status: 'On Track',
  },
  {
    id: '2',
    name: 'Medical Center',
    value: 650000,
    renewalDate: '2025-03-28',
    probability: 72,
    status: 'Pending Meeting',
  },
  {
    id: '3',
    name: 'University Campus',
    value: 1100000,
    renewalDate: '2025-04-12',
    probability: 95,
    status: 'Committed',
  },
];

const mockRecentInteractions = [
  {
    id: '1',
    account: 'University Hospital Galway',
    type: 'Meeting',
    description: 'Quarterly Business Review',
    date: '2 days ago',
    outcome: 'Positive',
  },
  {
    id: '2',
    account: 'Trinity College Dublin',
    type: 'Email',
    description: 'Performance report sent',
    date: '3 days ago',
    outcome: 'Neutral',
  },
  {
    id: '3',
    account: 'Tech Campus South',
    type: 'Call',
    description: 'Discussed alert resolution',
    date: '5 days ago',
    outcome: 'Concern',
  },
];

export default function AccountManagerDashboard() {
  const excellentCount = mockAccounts.filter((a) => a.health >= 80).length;
  const goodCount = mockAccounts.filter((a) => a.health >= 60 && a.health < 80).length;
  const actionCount = mockAccounts.filter((a) => a.health < 60).length;

  return (
    <DashboardLayout userRole="account_manager" userName="James Murphy">
      {/* Header */}
      <div className="mb-6 md:mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Account Manager Dashboard
            </h1>
            <p className="text-gray-600 mt-1">Manage relationships and drive renewals</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <Button variant="secondary" size="md">
              <FileText className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Generate Report</span>
              <span className="sm:hidden">Report</span>
            </Button>
            <Button variant="primary" size="md">
              <Calendar className="w-4 h-4 mr-2" />
              Schedule Meeting
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
        <StatCard
          label="Active Accounts"
          value={mockStats.activeAccounts}
          icon={<Users className="w-5 h-5" />}
          trend={{ value: 5.6, isPositive: true }}
        />
        <StatCard
          label="Portfolio Value"
          value={formatCurrency(formatNumber(mockStats.portfolioValue))}
          icon={<DollarSign className="w-5 h-5" />}
          trend={{ value: 8.2, isPositive: true }}
        />
        <StatCard
          label="Avg NPS Score"
          value={mockStats.avgNPS}
          icon={<Star className="w-5 h-5" />}
          trend={{ value: 4.3, isPositive: true }}
        />
        <StatCard
          label="Renewals Due"
          value={`${mockStats.renewalsDue} (90d)`}
          icon={<Calendar className="w-5 h-5" />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {/* Account Health */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader
              title="Account Health"
              subtitle={`${mockAccounts.length} active accounts`}
              action={
                <div className="flex items-center gap-2 text-sm">
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-success-500 rounded-full" />
                    <span className="text-gray-600">{excellentCount}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-warning-500 rounded-full" />
                    <span className="text-gray-600">{goodCount}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-danger-500 rounded-full" />
                    <span className="text-gray-600">{actionCount}</span>
                  </div>
                </div>
              }
            />
            <CardContent>
              <div className="space-y-3">
                {mockAccounts.map((account) => {
                  const daysUntilReview = getDaysUntil(account.nextReview);
                  return (
                    <div
                      key={account.id}
                      className={`p-4 rounded-lg border-2 transition-colors cursor-pointer hover:shadow-md ${
                        account.health >= 80
                          ? 'bg-success-50 border-success-200'
                          : account.health >= 60
                          ? 'bg-warning-50 border-warning-200'
                          : 'bg-danger-50 border-danger-200'
                      }`}
                    >
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="font-semibold text-gray-900">{account.name}</h4>
                            {account.alerts > 0 && (
                              <Badge variant="danger" size="sm">
                                {account.alerts} alert{account.alerts > 1 ? 's' : ''}
                              </Badge>
                            )}
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-600">
                            <div className="flex items-center gap-1">
                              <Mail className="w-4 h-4" />
                              <span className="truncate">{account.email}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Phone className="w-4 h-4" />
                              <span>{account.contact}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <DollarSign className="w-4 h-4" />
                              <span>{formatCurrency(formatNumber(account.value))}/year</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              <span>Review in {daysUntilReview} days</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex md:flex-col items-center md:items-end gap-2">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-gray-900">
                              {account.health}
                            </div>
                            <div className="text-xs text-gray-600">Health</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-primary-600">
                              {account.nps}
                            </div>
                            <div className="text-xs text-gray-600">NPS</div>
                          </div>
                          <Button variant="secondary" size="sm" className="whitespace-nowrap">
                            View Details
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Renewals */}
          <Card>
            <CardHeader
              title="Upcoming Renewals"
              subtitle="Next 90 days"
              action={<Badge variant="primary">{mockUpcomingRenewals.length} contracts</Badge>}
            />
            <CardContent>
              <div className="space-y-3">
                {mockUpcomingRenewals.map((renewal) => {
                  const daysUntil = getDaysUntil(renewal.renewalDate);
                  return (
                    <div
                      key={renewal.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex-1 mb-3 sm:mb-0">
                        <h4 className="font-semibold text-gray-900 mb-1">{renewal.name}</h4>
                        <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4" />
                            {formatCurrency(formatNumber(renewal.value))}
                          </span>
                          <span className="hidden sm:inline">•</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {daysUntil} days
                          </span>
                          <span className="hidden sm:inline">•</span>
                          <span className="flex items-center gap-1">
                            <TrendingUp className="w-4 h-4" />
                            {renewal.probability}% probability
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant={
                            renewal.probability >= 85
                              ? 'success'
                              : renewal.probability >= 70
                              ? 'primary'
                              : 'warning'
                          }
                        >
                          {renewal.status}
                        </Badge>
                        <Button variant="secondary" size="sm" className="whitespace-nowrap">
                          Plan Renewal
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Recent Interactions */}
          <Card>
            <CardHeader title="Recent Interactions" subtitle="Last 7 days" />
            <CardContent>
              <div className="space-y-3">
                {mockRecentInteractions.map((interaction) => (
                  <div key={interaction.id} className="space-y-2">
                    <div className="flex items-start gap-3">
                      <div
                        className={`p-2 rounded-lg ${
                          interaction.outcome === 'Positive'
                            ? 'bg-success-50 text-success-600'
                            : interaction.outcome === 'Concern'
                            ? 'bg-danger-50 text-danger-600'
                            : 'bg-gray-50 text-gray-600'
                        }`}
                      >
                        {interaction.outcome === 'Positive' ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : interaction.outcome === 'Concern' ? (
                          <AlertCircle className="w-4 h-4" />
                        ) : (
                          <FileText className="w-4 h-4" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">
                          {interaction.account}
                        </p>
                        <p className="text-xs text-gray-600">{interaction.description}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="gray" size="sm">
                            {interaction.type}
                          </Badge>
                          <span className="text-xs text-gray-500">{interaction.date}</span>
                        </div>
                      </div>
                    </div>
                    {interaction !== mockRecentInteractions[mockRecentInteractions.length - 1] && (
                      <div className="border-b border-gray-200 ml-11" />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Performance Summary */}
          <Card>
            <CardHeader title="Performance Summary" subtitle="This Quarter" />
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Client Meetings</span>
                  <span className="text-sm font-semibold text-gray-900">24</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">QBRs Completed</span>
                  <span className="text-sm font-semibold text-gray-900">12/18</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Upsells Closed</span>
                  <span className="text-sm font-semibold text-success-600">£2.1M</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Retention Rate</span>
                  <span className="text-sm font-semibold text-success-600">96%</span>
                </div>
                <div className="pt-2 border-t">
                  <Button variant="primary" fullWidth size="sm">
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Full Report
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader title="Quick Actions" />
            <CardContent>
              <div className="space-y-2">
                <Button variant="secondary" fullWidth size="sm">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule QBR
                </Button>
                <Button variant="secondary" fullWidth size="sm">
                  <Mail className="w-4 h-4 mr-2" />
                  Send Performance Report
                </Button>
                <Button variant="secondary" fullWidth size="sm">
                  <Star className="w-4 h-4 mr-2" />
                  Request NPS Survey
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
