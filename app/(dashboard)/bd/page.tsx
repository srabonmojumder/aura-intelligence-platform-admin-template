'use client';

import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { StatCard } from '@/components/shared/StatCard';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { formatCurrency, formatDate, getDaysUntil } from '@/lib/utils';
import { mockTenders } from '@/lib/mock-data';
import {
  Target,
  TrendingUp,
  Clock,
  DollarSign,
  Plus,
  BarChart3,
  FileText,
  Calendar,
  ArrowRight,
} from 'lucide-react';
import Link from 'next/link';

// Calculate stats from mock data
const activeTenders = mockTenders.filter(t => !['WON', 'LOST', 'CANCELLED', 'NO_BID'].includes(t.status));
const pipelineValue = activeTenders.reduce((sum, t) => sum + t.estimatedValue, 0);
const upcomingDeadlines = mockTenders
  .filter(t => !['WON', 'LOST', 'CANCELLED'].includes(t.status))
  .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
  .slice(0, 5);

export default function BDDashboard() {
  return (
    <DashboardLayout userRole="business_development" userName="Sarah Chen">
      {/* Header */}
      <div className="mb-8 md:mb-12">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-500 text-[10px] font-bold uppercase tracking-widest border border-blue-500/20">
                Workspace Alpha
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tighter">
              Business Intelligence<span className="text-blue-600">.</span>
            </h1>
            <p className="text-gray-500 mt-2 font-medium">Strategic tender orchestration and pipeline optimization.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/bd/tenders">
              <Button variant="primary" size="lg" className="rounded-2xl shadow-xl shadow-blue-600/20">
                <Plus className="w-5 h-5 mr-3" />
                Initialize Tender
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 md:mb-12 transition-all">
        <StatCard
          label="Active Tenders"
          value={activeTenders.length}
          icon={<FileText className="w-6 h-6" />}
          trend={{ value: 8.5, isPositive: true }}
          className="border-none shadow-2xl bg-gradient-to-br from-white to-gray-50/50"
        />
        <StatCard
          label="Pipeline Value"
          value={formatCurrency(pipelineValue)}
          icon={<DollarSign className="w-6 h-6" />}
          trend={{ value: 12.3, isPositive: true }}
          className="border-none shadow-2xl bg-gradient-to-br from-white to-gray-50/50"
        />
        <StatCard
          label="Win Prediction"
          value="78%"
          icon={<Target className="w-6 h-6" />}
          trend={{ value: 3.2, isPositive: true }}
          className="border-none shadow-2xl bg-gradient-to-br from-white to-gray-50/50"
        />
        <StatCard
          label="Avg Engagement"
          value="28 days"
          icon={<Clock className="w-6 h-6" />}
          trend={{ value: 2.1, isPositive: false }}
          className="border-none shadow-2xl bg-gradient-to-br from-white to-gray-50/50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        {/* Upcoming Deadlines */}
        <div className="lg:col-span-8">
          <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden">
            <CardHeader
              className="bg-gray-50/50 border-b border-gray-100"
              title="Intelligence Watchlist"
              subtitle={`${upcomingDeadlines.length} high-priority tenders identified`}
              action={
                <Link href="/bd/tenders">
                  <Button variant="ghost" size="sm" className="hover:bg-blue-50 text-blue-600 font-bold">
                    View Complete Stack
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              }
            />
            <CardContent className="p-8">
              <div className="space-y-4">
                {upcomingDeadlines.map((tender) => {
                  const daysUntil = getDaysUntil(tender.deadline);
                  return (
                    <div
                      key={tender.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-white border border-gray-100 rounded-3xl hover:border-blue-200 hover:shadow-xl hover:shadow-blue-500/5 transition-all cursor-pointer group"
                    >
                      <div className="flex-1 mb-4 sm:mb-0">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-bold text-gray-900 text-lg group-hover:text-blue-600 transition-colors uppercase tracking-tight">{tender.name}</h4>
                          <Badge variant="outline" className="rounded-full px-3 py-1 bg-gray-50 border-gray-200 text-[10px] font-bold">Ref: {tender.id.slice(0, 8)}</Badge>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 font-medium">
                          <span className="flex items-center gap-2">
                            <div className="p-1 px-2 rounded-md bg-emerald-50 text-emerald-600 flex items-center gap-1">
                              <DollarSign className="w-3.5 h-3.5" />
                              {formatCurrency(tender.estimatedValue)}
                            </div>
                          </span>
                          <span className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            {formatDate(tender.deadline)}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">Risk Score</p>
                          <p className="text-sm font-black text-emerald-600">Low</p>
                        </div>
                        <Badge
                          className="rounded-xl px-4 py-2 font-black text-xs uppercase"
                          variant={
                            daysUntil < 7 ? 'danger' : daysUntil < 14 ? 'warning' : 'primary'
                          }
                        >
                          {daysUntil < 7 ? 'CRITICAL' : `${daysUntil} DAYS LEFT`}
                        </Badge>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Aura AI Insights - NEW FEATURE */}
        <div className="lg:col-span-4 space-y-8">
          <Card className="border-none bg-gradient-to-br from-indigo-900 to-blue-900 text-white shadow-3xl rounded-[2.5rem] overflow-hidden relative group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <BarChart3 className="w-32 h-32" />
            </div>
            <CardHeader
              className="border-b border-white/10"
              title={<span className="text-white flex items-center gap-2 font-black tracking-tight"><TrendingUp className="w-5 h-5 text-emerald-400" /> AURA AI INSIGHTS</span>}
              subtitle={<span className="text-blue-200/80 font-medium">Predictive Intelligence Summary</span>}
            />
            <CardContent className="p-8">
              <div className="space-y-6">
                <div className="p-4 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-md">
                  <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-2">High Confidence Match</p>
                  <p className="text-sm font-medium leading-relaxed">System identified 3 new tenders that match your win profile (92% correlation).</p>
                  <button className="mt-4 text-xs font-black text-white hover:text-emerald-400 transition-colors flex items-center gap-2">
                    VIEW RECOMMENDATIONS <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-blue-200">Win Probability Index</span>
                    <span className="font-bold text-emerald-400">+12% vs LY</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="w-[78%] h-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20">
                  <p className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-2">Notice</p>
                  <p className="text-[10px] text-amber-200/80 leading-relaxed font-medium">
                    Based on AURA analysis, competitors are bidding 4% lower on regional logistics contracts. Adjust targets accordingly.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-2xl rounded-[2.5rem]">
            <CardHeader title="Pipeline Architecture" subtitle="Distribution by Phase" />
            <CardContent className="p-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-amber-500 shadow-lg shadow-amber-500/20" />
                    <span className="text-sm font-bold text-gray-700">Analyzing</span>
                  </div>
                  <span className="text-sm font-black text-gray-900">
                    {mockTenders.filter(t => t.status === 'ANALYZING').length}
                  </span>
                </div>
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-2xl border border-blue-100">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-blue-500 shadow-lg shadow-blue-500/20" />
                    <span className="text-sm font-bold text-gray-700">Ready to Submit</span>
                  </div>
                  <span className="text-sm font-black text-gray-900">
                    {mockTenders.filter(t => ['ANALYSIS_COMPLETE', 'PROPOSAL_GENERATED'].includes(t.status)).length}
                  </span>
                </div>
                <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/20" />
                    <span className="text-sm font-bold text-gray-700">Submitted</span>
                  </div>
                  <span className="text-sm font-black text-gray-900">
                    {mockTenders.filter(t => t.status === 'SUBMITTED').length}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Quick Access Matrix */}
      <h3 className="text-lg font-black text-gray-900 uppercase tracking-widest mb-6">Strategic Shortcuts</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {[
          { icon: FileText, label: "All Tenders", color: "blue" },
          { icon: BarChart3, label: "Analytics Stack", color: "indigo" },
          { icon: Target, label: "Loss Forensics", color: "rose" },
          { icon: TrendingUp, label: "KPI Synthesis", color: "emerald" }
        ].map((item, idx) => (
          <Button key={idx} variant="secondary" className="h-20 rounded-3xl border-none shadow-lg hover:shadow-xl transition-all bg-white flex items-center justify-start px-8 group">
            <div className={`p-3 rounded-xl bg-${item.color}-50 text-${item.color}-600 group-hover:scale-110 transition-transform mr-4`}>
              <item.icon className="w-5 h-5" />
            </div>
            <span className="font-bold text-gray-700">{item.label}</span>
          </Button>
        ))}
      </div>
    </DashboardLayout>
  );
}
