'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/shared/DashboardLayout'
import ModernKPICard from '@/components/shared/ModernKPICard'
import InteractiveMap from '@/components/shared/InteractiveMap'
import AlertFeed from '@/components/shared/AlertFeed'
import WorkOrderForm, { WorkOrderData } from '@/components/shared/WorkOrderForm'
import GPSNavigation from '@/components/shared/GPSNavigation'
import TimeSeriesChart from '@/components/visualizations/TimeSeriesChart'
import GaugeChart from '@/components/visualizations/GaugeChart'
import HeatmapChart from '@/components/visualizations/HeatmapChart'
import SiteComparisonChart from '@/components/visualizations/SiteComparisonChart'
import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import {
  Satellite,
  AlertTriangle,
  TrendingUp,
  Users,
  MapPin,
  Activity,
  BarChart3,
  Waves,
  Navigation,
  Droplets,
  Leaf,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Alert, Site } from '@/lib/types'

// Enhanced mock data
const mockStats = {
  activeSites: 46,
  activeAlerts: 12,
  costSavedYTD: 127000,
  teamSize: 94,
  avgHealthScore: 78,
  slaCompliance: 94,
}

const mockAlerts: Alert[] = [
  {
    id: 'alert-001',
    siteId: 'site-001',
    siteName: 'University Hospital Galway',
    zoneId: 'zone-1',
    zoneName: 'Zone A-3',
    type: 'WATERLOGGING',
    priority: 'P1',
    status: 'ACTIVE',
    title: 'Critical Waterlogging Detected',
    description: 'NDWI indicates standing water for 3+ days. Immediate drainage required to prevent turf damage.',
    responseDeadline: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(),
    costToFix: 12000,
    costIfIgnored: 45000,
    roi: 3.75,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'alert-002',
    siteId: 'site-002',
    siteName: 'Trinity College Dublin',
    zoneId: 'zone-5',
    zoneName: 'Zone B-7',
    type: 'DROUGHT',
    priority: 'P2',
    status: 'ACTIVE',
    title: 'Drought Stress Predicted',
    description: 'NDMI trending below critical threshold. Irrigation recommended within 12 hours.',
    responseDeadline: new Date(Date.now() + 7 * 60 * 60 * 1000).toISOString(),
    costToFix: 5000,
    costIfIgnored: 15000,
    roi: 3.0,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'alert-003',
    siteId: 'site-003',
    siteName: 'Corporate Campus A',
    zoneId: 'zone-2',
    zoneName: 'Zone C-2',
    type: 'PEST',
    priority: 'P3',
    status: 'ACTIVE',
    title: 'Vegetation Health Decline',
    description: 'NDVI showing unusual decline. Possible pest or disease outbreak.',
    responseDeadline: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    costToFix: 3500,
    costIfIgnored: 12000,
    roi: 3.42,
    createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'alert-004',
    siteId: 'site-004',
    siteName: 'Tech Park South',
    zoneId: 'zone-9',
    zoneName: 'Zone D-1',
    type: 'OTHER',
    priority: 'P2',
    status: 'ACTIVE',
    title: 'Irrigation System Malfunction',
    description: 'Uneven water distribution detected. System inspection required.',
    responseDeadline: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(),
    costToFix: 8000,
    costIfIgnored: 24000,
    roi: 3.0,
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
  },
]

const mockSites: Site[] = [
  {
    id: 'site-001',
    contractId: 'contract-001',
    name: 'University Hospital Galway',
    location: { lat: 53.2707, lng: -9.0568 },
    overallHealth: 58,
    healthCategory: 'FAIR',
    zones: [],
    area: 45000,
    lastSatelliteUpdate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'site-002',
    contractId: 'contract-002',
    name: 'Trinity College Dublin',
    location: { lat: 53.3438, lng: -6.2546 },
    overallHealth: 92,
    healthCategory: 'EXCELLENT',
    zones: [],
    area: 67000,
    lastSatelliteUpdate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'site-003',
    contractId: 'contract-003',
    name: 'Corporate Campus A',
    location: { lat: 53.3498, lng: -6.2603 },
    overallHealth: 72,
    healthCategory: 'GOOD',
    zones: [],
    area: 32000,
    lastSatelliteUpdate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'site-004',
    contractId: 'contract-004',
    name: 'Tech Park South',
    location: { lat: 53.3588, lng: -6.2614 },
    overallHealth: 45,
    healthCategory: 'POOR',
    zones: [],
    area: 38000,
    lastSatelliteUpdate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

const mockTimeSeriesData = [
  { date: '2025-01-01', NDVI: 0.65, NDMI: 0.42, NDWI: 0.28 },
  { date: '2025-01-06', NDVI: 0.68, NDMI: 0.45, NDWI: 0.31 },
  { date: '2025-01-11', NDVI: 0.71, NDMI: 0.48, NDWI: 0.29 },
  { date: '2025-01-16', NDVI: 0.69, NDMI: 0.44, NDWI: 0.35 },
  { date: '2025-01-21', NDVI: 0.72, NDMI: 0.51, NDWI: 0.32 },
  { date: '2025-01-26', NDVI: 0.75, NDMI: 0.53, NDWI: 0.28 },
]

const mockHeatmapData = [
  { site: 'UHG', metric: 'NDVI', value: 78 },
  { site: 'UHG', metric: 'NDMI', value: 65 },
  { site: 'UHG', metric: 'Health', value: 58 },
  { site: 'Trinity', metric: 'NDVI', value: 92 },
  { site: 'Trinity', metric: 'NDMI', value: 88 },
  { site: 'Trinity', metric: 'Health', value: 92 },
  { site: 'Campus A', metric: 'NDVI', value: 72 },
  { site: 'Campus A', metric: 'NDMI', value: 70 },
  { site: 'Campus A', metric: 'Health', value: 72 },
  { site: 'Tech Park', metric: 'NDVI', value: 45 },
  { site: 'Tech Park', metric: 'NDMI', value: 42 },
  { site: 'Tech Park', metric: 'Health', value: 45 },
]

export default function OperationsDashboard() {
  const [showWorkOrderForm, setShowWorkOrderForm] = useState(false)
  const [selectedAlert, setSelectedAlert] = useState<Alert | undefined>()
  const [showGPSNav, setShowGPSNav] = useState(false)
  const [viewMode, setViewMode] = useState<'overview' | 'map' | 'analytics'>('overview')

  const handleCreateWorkOrder = (alert: Alert) => {
    setSelectedAlert(alert)
    setShowWorkOrderForm(true)
  }

  const handleSubmitWorkOrder = (workOrder: WorkOrderData) => {
    console.log('Work order created:', workOrder)
    setShowWorkOrderForm(false)
    setSelectedAlert(undefined)
  }

  return (
    <DashboardLayout userRole="operations" userName="Rachel O'Brien">
      {/* Modern Aura Header */}
      <div className="mb-12">
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] font-bold uppercase tracking-widest border border-emerald-500/20">
                Live Sentinel Feed
              </span>
              <div className="flex -space-x-1">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce"></div>
                <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 rounded-full bg-violet-500 animate-bounce" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-none mb-4">
              Aura Operations<span className="text-indigo-500">.</span>
            </h1>
            <p className="text-slate-400 text-lg font-medium max-w-2xl">
              Planetary-scale asset monitoring and intelligent emergency orchestration.
            </p>
          </div>

          {/* View Mode Switcher - Premium Style */}
          <div className="p-2 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl flex gap-2 self-start xl:self-center">
            {[
              { id: 'overview', icon: Activity, label: 'Control' },
              { id: 'map', icon: MapPin, label: 'Geospatial' },
              { id: 'analytics', icon: BarChart3, label: 'Telemetry' },
            ].map((mode) => (
              <Button
                key={mode.id}
                variant={viewMode === mode.id ? 'primary' : 'ghost'}
                size="md"
                className={cn(
                  "rounded-xl px-6 transition-all duration-500 font-bold uppercase tracking-widest text-[10px]",
                  viewMode === mode.id ? "shadow-lg shadow-blue-600/20" : "text-slate-400 hover:text-white"
                )}
                onClick={() => setViewMode(mode.id as any)}
              >
                <mode.icon className="w-4 h-4 mr-2" />
                {mode.label}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Modern KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <ModernKPICard
          title="Active Sites"
          value={mockStats.activeSites}
          subtitle="Monitored 24/7"
          icon={Satellite}
          color="info"
          trend={{ value: 4.3, direction: 'up', label: 'vs last month' }}
        />
        <ModernKPICard
          title="Active Alerts"
          value={mockStats.activeAlerts}
          subtitle="Require attention"
          icon={AlertTriangle}
          color="critical"
          trend={{ value: 12.5, direction: 'down', label: 'from yesterday' }}
          onClick={() => setViewMode('overview')}
        />
        <ModernKPICard
          title="Cost Saved YTD"
          value={`£${(mockStats.costSavedYTD / 1000).toFixed(0)}K`}
          subtitle="Proactive management"
          icon={TrendingUp}
          color="healthy"
          trend={{ value: 18.7, direction: 'up', label: 'vs target' }}
        />
        <ModernKPICard
          title="Avg Health Score"
          value={mockStats.avgHealthScore}
          subtitle="Portfolio-wide"
          icon={Leaf}
          color="warning"
          trend={{ value: 3.2, direction: 'up', label: 'improving' }}
        />
      </div>

      {/* Overview Mode */}
      {viewMode === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Alert Feed - Left Column (2/3 width) */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent>
                <AlertFeed
                  alerts={mockAlerts}
                  maxHeight="700px"
                  onAlertClick={(alert) => console.log('Alert clicked:', alert)}
                  onCreateWorkOrder={handleCreateWorkOrder}
                  showActions={true}
                  autoRefresh={true}
                />
              </CardContent>
            </Card>
          </div>

          {/* Right Column (1/3 width) */}
          <div className="space-y-6">
            {/* Health Gauges */}
            <Card>
              <CardHeader title="Portfolio Health" subtitle="Overall performance" />
              <CardContent>
                <div className="space-y-6">
                  <GaugeChart
                    value={mockStats.avgHealthScore}
                    label="Avg Health Score"
                    size={180}
                  />
                  <GaugeChart
                    value={mockStats.slaCompliance}
                    label="SLA Compliance"
                    size={180}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader title="Quick Actions" />
              <CardContent>
                <div className="space-y-3">
                  <Button
                    variant="primary"
                    fullWidth
                    size="md"
                    onClick={() => setViewMode('map')}
                  >
                    <MapPin className="w-4 h-4 mr-2" />
                    View Portfolio Map
                  </Button>
                  <Button
                    variant="success"
                    fullWidth
                    size="md"
                    onClick={() => setShowGPSNav(!showGPSNav)}
                  >
                    <Navigation className="w-4 h-4 mr-2" />
                    {showGPSNav ? 'Hide' : 'Show'} GPS Navigation
                  </Button>
                  <Button
                    variant="secondary"
                    fullWidth
                    size="md"
                    onClick={() => setViewMode('analytics')}
                  >
                    <BarChart3 className="w-4 h-4 mr-2" />
                    View Analytics
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* SENTINEL Status */}
            <Card>
              <CardHeader
                title="SENTINEL Status"
                action={
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-healthy-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-healthy-400 font-semibold">ONLINE</span>
                  </div>
                }
              />
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-sm text-slate-400">Sites Covered</span>
                    <span className="text-sm font-bold text-white">46/46</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-sm text-slate-400">Update Frequency</span>
                    <span className="text-sm font-bold text-white">Every 5 days</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-sm text-slate-400">Next Satellite Pass</span>
                    <span className="text-sm font-bold text-primary-400">2 days</span>
                  </div>
                  <Button variant="primary" fullWidth size="sm">
                    <Satellite className="w-4 h-4 mr-2" />
                    View Satellite Data
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Map Mode */}
      {viewMode === 'map' && (
        <div className="space-y-6">
          <Card>
            <CardHeader
              title="Interactive Portfolio Map"
              subtitle="Click on sites for details • Toggle satellite/street view"
            />
            <CardContent>
              <InteractiveMap
                sites={mockSites}
                center={[53.3498, -6.2603]}
                zoom={10}
                height="600px"
                showSatellite={true}
                showNavigation={true}
                onSiteClick={(site) => console.log('Site clicked:', site)}
              />
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader title="Site Comparison" subtitle="Health scores across portfolio" />
              <CardContent>
                <SiteComparisonChart
                  data={mockSites.map((site) => ({
                    name: site.name.split(' ').slice(0, 2).join(' '),
                    healthScore: site.overallHealth,
                    slaCompliance: Math.random() * 20 + 80,
                    alerts: Math.floor(Math.random() * 5),
                  }))}
                  metric="healthScore"
                  height={350}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader title="Regional Performance" subtitle="Heatmap visualization" />
              <CardContent>
                <HeatmapChart data={mockHeatmapData} height={350} />
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Analytics Mode */}
      {viewMode === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader
                title="Satellite Index Trends"
                subtitle="University Hospital Galway - 30 day trend"
              />
              <CardContent>
                <TimeSeriesChart
                  data={mockTimeSeriesData}
                  metrics={['NDVI', 'NDMI', 'NDWI']}
                  height={300}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader title="Site Health Distribution" />
              <CardContent>
                <div className="grid grid-cols-2 gap-6">
                  <GaugeChart
                    value={78}
                    label="NDVI Index"
                    size={160}
                    thresholds={{ critical: 40, warning: 60, good: 75 }}
                  />
                  <GaugeChart
                    value={65}
                    label="NDMI Index"
                    size={160}
                    thresholds={{ critical: 40, warning: 60, good: 75 }}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader title="Portfolio Performance Matrix" subtitle="All sites, all metrics" />
            <CardContent>
              <HeatmapChart data={mockHeatmapData} height={400} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader title="Comparative Analysis" subtitle="Health score rankings" />
            <CardContent>
              <SiteComparisonChart
                data={mockSites.map((site) => ({
                  name: site.name.split(' ').slice(0, 2).join(' '),
                  healthScore: site.overallHealth,
                  slaCompliance: Math.random() * 20 + 80,
                  alerts: Math.floor(Math.random() * 5),
                }))}
                metric="healthScore"
                height={400}
              />
            </CardContent>
          </Card>
        </div>
      )}

      {/* GPS Navigation Panel */}
      {showGPSNav && (
        <div className="fixed bottom-6 right-6 z-40 w-96 max-w-[calc(100vw-3rem)]">
          <Card>
            <CardHeader
              title="GPS Navigation"
              action={
                <button
                  onClick={() => setShowGPSNav(false)}
                  className="p-1 hover:bg-white/10 rounded transition-colors"
                >
                  <X className="w-4 h-4 text-slate-400" />
                </button>
              }
            />
            <CardContent>
              <GPSNavigation
                destination={{
                  lat: 53.2707,
                  lng: -9.0568,
                  name: 'University Hospital Galway',
                  address: 'Zone A-3 - Waterlogging Alert',
                }}
                compact={true}
              />
            </CardContent>
          </Card>
        </div>
      )}

      {/* Work Order Form Modal */}
      {showWorkOrderForm && (
        <WorkOrderForm
          alert={selectedAlert}
          onSubmit={handleSubmitWorkOrder}
          onCancel={() => {
            setShowWorkOrderForm(false)
            setSelectedAlert(undefined)
          }}
        />
      )}
    </DashboardLayout>
  )
}
