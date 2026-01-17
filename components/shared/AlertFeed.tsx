'use client'

import { useState, useEffect } from 'react'
import { Bell, MapPin, Clock, TrendingUp, AlertTriangle, CheckCircle, XCircle } from 'lucide-react'
import { Alert } from '@/lib/types'
import { formatDistanceToNow } from 'date-fns'
import { Badge } from '../ui/Badge'

interface AlertFeedProps {
  alerts?: Alert[]
  maxHeight?: string
  onAlertClick?: (alert: Alert) => void
  onCreateWorkOrder?: (alert: Alert) => void
  showActions?: boolean
  autoRefresh?: boolean
  refreshInterval?: number
}

const priorityConfig = {
  P1: {
    color: 'critical',
    icon: XCircle,
    label: 'Critical',
    bgClass: 'bg-critical-500/10 border-critical-500/30',
    textClass: 'text-critical-400',
  },
  P2: {
    color: 'urgent',
    icon: AlertTriangle,
    label: 'Urgent',
    bgClass: 'bg-urgent-500/10 border-urgent-500/30',
    textClass: 'text-urgent-400',
  },
  P3: {
    color: 'warning',
    icon: Bell,
    label: 'Monitor',
    bgClass: 'bg-warning-500/10 border-warning-500/30',
    textClass: 'text-warning-400',
  },
  P4: {
    color: 'info',
    icon: CheckCircle,
    label: 'Low',
    bgClass: 'bg-info-500/10 border-info-500/30',
    textClass: 'text-info-400',
  },
}

export default function AlertFeed({
  alerts = [],
  maxHeight = '600px',
  onAlertClick,
  onCreateWorkOrder,
  showActions = true,
  autoRefresh = false,
  refreshInterval = 30000,
}: AlertFeedProps) {
  const [filter, setFilter] = useState<'all' | 'P1' | 'P2' | 'P3' | 'P4'>('all')
  const [sortBy, setSortBy] = useState<'priority' | 'time' | 'roi'>('priority')
  const [lastUpdate, setLastUpdate] = useState(new Date())

  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        setLastUpdate(new Date())
      }, refreshInterval)
      return () => clearInterval(interval)
    }
  }, [autoRefresh, refreshInterval])

  // Filter and sort alerts
  const filteredAlerts = alerts
    .filter((alert) => filter === 'all' || alert.priority === filter)
    .sort((a, b) => {
      if (sortBy === 'priority') {
        const priorityOrder = { P1: 0, P2: 1, P3: 2, P4: 3 }
        return priorityOrder[a.priority] - priorityOrder[b.priority]
      } else if (sortBy === 'time') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      } else {
        return (b.roi || 0) - (a.roi || 0)
      }
    })

  // Count by priority
  const priorityCounts = {
    P1: alerts.filter((a) => a.priority === 'P1').length,
    P2: alerts.filter((a) => a.priority === 'P2').length,
    P3: alerts.filter((a) => a.priority === 'P3').length,
    P4: alerts.filter((a) => a.priority === 'P4').length,
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header with filters */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Live Alert Feed
          </h2>
          {autoRefresh && (
            <div className="text-xs text-slate-400 flex items-center gap-1">
              <div className="w-2 h-2 bg-healthy-500 rounded-full animate-pulse"></div>
              Updated {formatDistanceToNow(lastUpdate, { addSuffix: true })}
            </div>
          )}
        </div>

        {/* Priority filter tabs - Multi-Color Semantic Design */}
        <div className="flex gap-2 mb-3 overflow-x-auto pb-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 whitespace-nowrap backdrop-blur-sm border-2 ${
              filter === 'all'
                ? 'bg-gradient-to-r from-healthy-500 via-info-500 to-urgent-500 text-white shadow-lg shadow-info-500/50 border-transparent scale-105'
                : 'bg-white/5 text-slate-300 hover:text-white border-info-500/20 hover:border-info-500/40 hover:bg-white/10'
            }`}
          >
            All ({alerts.length})
          </button>
          {(['P1', 'P2', 'P3', 'P4'] as const).map((priority) => (
            <button
              key={priority}
              onClick={() => setFilter(priority)}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 whitespace-nowrap backdrop-blur-sm border-2 ${
                filter === priority
                  ? `bg-${priorityConfig[priority].color}-500 text-white shadow-lg shadow-${priorityConfig[priority].color}-500/50 border-transparent scale-105`
                  : 'bg-white/5 text-slate-300 hover:text-white border-slate-500/20 hover:border-slate-500/40 hover:bg-white/10'
              }`}
            >
              {priorityConfig[priority].label} ({priorityCounts[priority]})
            </button>
          ))}
        </div>

        {/* Sort options - Multi-Color Design */}
        <div className="flex gap-2 text-xs items-center">
          <span className="text-info-400 font-semibold">Sort by:</span>
          {(['priority', 'time', 'roi'] as const).map((sort) => (
            <button
              key={sort}
              onClick={() => setSortBy(sort)}
              className={`px-3 py-1.5 rounded-lg transition-all duration-300 font-medium backdrop-blur-sm border ${
                sortBy === sort
                  ? 'bg-info-500/20 text-info-300 border-info-500/30 shadow-lg shadow-info-500/20'
                  : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-white/5'
              }`}
            >
              {sort === 'priority' && 'Priority'}
              {sort === 'time' && 'Time'}
              {sort === 'roi' && 'ROI'}
            </button>
          ))}
        </div>
      </div>

      {/* Alert list */}
      <div
        className="flex-1 overflow-y-auto space-y-3 pr-2"
        style={{ maxHeight }}
      >
        {filteredAlerts.length === 0 ? (
          <div className="text-center py-12">
            <CheckCircle className="w-12 h-12 text-healthy-500 mx-auto mb-3" />
            <p className="text-slate-400">No alerts matching this filter</p>
          </div>
        ) : (
          filteredAlerts.map((alert) => {
            const config = priorityConfig[alert.priority]
            const Icon = config.icon

            return (
              <div
                key={alert.id}
                className={`p-4 rounded-xl border-2 backdrop-blur-sm transition-all cursor-pointer ${config.bgClass}`}
                onClick={() => onAlertClick?.(alert)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3 flex-1">
                    <Icon className={`w-5 h-5 mt-0.5 ${config.textClass}`} />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant={config.color as any} size="sm">
                          {alert.priority}
                        </Badge>
                        <Badge variant="gray" size="sm">
                          {alert.type}
                        </Badge>
                      </div>
                      <h3 className="font-semibold text-white mb-1">
                        {alert.title}
                      </h3>
                      <p className="text-sm text-slate-300">
                        {alert.description}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs mb-3">
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{alert.siteName} - {alert.zoneName}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{formatDistanceToNow(new Date(alert.createdAt || Date.now()), { addSuffix: true })}</span>
                  </div>
                  {alert.roi && (
                    <div className="flex items-center gap-1.5 text-healthy-400 col-span-2">
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span className="font-semibold">
                        ROI: {alert.roi > 100 ? `£${alert.roi.toLocaleString()}/year` : `${alert.roi}x Return`}
                      </span>
                    </div>
                  )}
                </div>

                {alert.responseDeadline && (
                  <div className="mb-3 p-2 bg-white/5 rounded-lg">
                    <div className="text-xs text-slate-400">Response Required By</div>
                    <div className={`text-sm font-semibold ${
                      new Date(alert.responseDeadline) < new Date(Date.now() + 24 * 60 * 60 * 1000)
                        ? 'text-critical-400'
                        : 'text-white'
                    }`}>
                      {new Date(alert.responseDeadline).toLocaleString()}
                    </div>
                  </div>
                )}

                {showActions && (
                  <div className="flex gap-2 pt-3 border-t border-info-500/20">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onAlertClick?.(alert)
                      }}
                      className="flex-1 px-3 py-2.5 bg-gradient-to-r from-info-500 to-info-600 hover:from-info-600 hover:to-info-700 text-white text-sm font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-info-500/30 hover:shadow-info-500/50 hover:scale-105"
                    >
                      View Details
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onCreateWorkOrder?.(alert)
                      }}
                      className="flex-1 px-3 py-2.5 bg-gradient-to-r from-healthy-500 to-healthy-600 hover:from-healthy-600 hover:to-healthy-700 text-white text-sm font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-healthy-500/30 hover:shadow-healthy-500/50 hover:scale-105"
                    >
                      Create Work Order
                    </button>
                  </div>
                )}
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
