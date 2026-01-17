'use client'

import { LucideIcon, TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { motion } from 'framer-motion'
import { useSidebar } from '@/lib/contexts/SidebarContext'

interface ModernKPICardProps {
  title: string
  value: string | number
  subtitle?: string
  icon?: LucideIcon
  trend?: {
    value: number
    direction: 'up' | 'down' | 'neutral'
    label?: string
  }
  color?: 'healthy' | 'warning' | 'urgent' | 'critical' | 'info'
  size?: 'sm' | 'md' | 'lg'
  onClick?: () => void
}

const colorClasses = {
  healthy: {
    bg: 'bg-healthy-500/10',
    border: 'border-healthy-500/30',
    icon: 'text-healthy-400',
    value: 'text-healthy-500',
    trend: 'text-healthy-400',
  },
  warning: {
    bg: 'bg-warning-500/10',
    border: 'border-warning-500/30',
    icon: 'text-warning-400',
    value: 'text-warning-500',
    trend: 'text-warning-400',
  },
  urgent: {
    bg: 'bg-urgent-500/10',
    border: 'border-urgent-500/30',
    icon: 'text-urgent-400',
    value: 'text-urgent-500',
    trend: 'text-urgent-400',
  },
  critical: {
    bg: 'bg-critical-500/10',
    border: 'border-critical-500/30',
    icon: 'text-critical-400',
    value: 'text-critical-500',
    trend: 'text-critical-400',
  },
  info: {
    bg: 'bg-info-500/10',
    border: 'border-info-500/30',
    icon: 'text-info-400',
    value: 'text-info-500',
    trend: 'text-info-400',
  },
}

export default function ModernKPICard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  color = 'info',
  size = 'md',
  onClick,
}: ModernKPICardProps) {
  const { theme } = useSidebar()
  const isDark = theme === 'dark'
  const classes = colorClasses[color]

  const getTrendIcon = () => {
    if (!trend) return null
    if (trend.direction === 'up') return <TrendingUp className="w-4 h-4" />
    if (trend.direction === 'down') return <TrendingDown className="w-4 h-4" />
    return <Minus className="w-4 h-4" />
  }

  const getTrendColor = () => {
    if (!trend) return ''
    if (trend.direction === 'up') return 'text-healthy-400'
    if (trend.direction === 'down') return 'text-critical-400'
    return isDark ? 'text-gray-400' : 'text-slate-400'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`
        relative overflow-hidden rounded-2xl border backdrop-blur-xl shadow-lg
        ${isDark ? 'bg-slate-900/90 border-slate-700/60' : 'bg-white/95 border-slate-200'}
        ${classes.bg} ${classes.border}
        ${onClick ? 'cursor-pointer hover:scale-105 hover:shadow-2xl' : ''}
        transition-all duration-300
        ${size === 'sm' ? 'p-4' : size === 'lg' ? 'p-8' : 'p-6'}
      `}
      onClick={onClick}
    >
      {/* Background gradient effect */}
      <div className={`absolute inset-0 opacity-5 ${classes.value.replace('text-', 'bg-')}`}></div>

      <div className="relative z-10">
        {/* Header with icon */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className={`text-sm font-bold uppercase tracking-wide mb-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              {title}
            </h3>
          </div>
          {Icon && (
            <div className={`p-3 rounded-xl ${classes.bg} border ${classes.border} shadow-sm`}>
              <Icon className={`${size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-8 h-8' : 'w-6 h-6'} ${classes.icon}`} />
            </div>
          )}
        </div>

        {/* Main value */}
        <div className={`
          font-bold mb-2 ${classes.value}
          ${size === 'sm' ? 'text-2xl' : size === 'lg' ? 'text-5xl' : 'text-4xl'}
        `}>
          {value}
        </div>

        {/* Subtitle and trend */}
        <div className="flex items-center justify-between">
          {subtitle && (
            <p className={`text-sm font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              {subtitle}
            </p>
          )}
          {trend && (
            <div className={`flex items-center gap-1 text-sm font-semibold ${getTrendColor()}`}>
              {getTrendIcon()}
              <span>{Math.abs(trend.value)}%</span>
              {trend.label && <span className={`text-xs ml-1 font-medium ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>{trend.label}</span>}
            </div>
          )}
        </div>
      </div>

      {/* Hover effect overlay */}
      {onClick && (
        <div className={`absolute inset-0 transition-colors duration-300 ${isDark ? 'hover:bg-white/5' : 'hover:bg-black/5'}`}></div>
      )}
    </motion.div>
  )
}
