'use client'

import { useEffect, useState } from 'react'

interface GaugeChartProps {
  value: number
  max?: number
  min?: number
  label?: string
  size?: number
  showValue?: boolean
  thresholds?: {
    critical: number
    warning: number
    good: number
  }
}

export default function GaugeChart({
  value,
  max = 100,
  min = 0,
  label,
  size = 200,
  showValue = true,
  thresholds = { critical: 40, warning: 60, good: 80 },
}: GaugeChartProps) {
  const [animatedValue, setAnimatedValue] = useState(min)

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedValue(value)
    }, 100)
    return () => clearTimeout(timer)
  }, [value])

  const percentage = ((animatedValue - min) / (max - min)) * 100
  const angle = (percentage / 100) * 180 - 90

  // Determine color based on value
  const getColor = () => {
    if (value >= thresholds.good) return '#22c55e' // Healthy (green)
    if (value >= thresholds.warning) return '#eab308' // Monitor (yellow)
    if (value >= thresholds.critical) return '#f97316' // Urgent (orange)
    return '#ef4444' // Critical (red)
  }

  const color = getColor()
  const strokeWidth = size * 0.08
  const radius = (size - strokeWidth) / 2
  const circumference = radius * Math.PI // Half circle

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative" style={{ width: size, height: size / 2 + 20 }}>
        {/* Background Arc */}
        <svg
          width={size}
          height={size / 2 + 20}
          className="transform"
        >
          {/* Background track */}
          <path
            d={`M ${strokeWidth / 2} ${size / 2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth / 2} ${size / 2}`}
            fill="none"
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          {/* Colored arc */}
          <path
            d={`M ${strokeWidth / 2} ${size / 2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth / 2} ${size / 2}`}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={`${(percentage / 100) * circumference} ${circumference}`}
            className="transition-all duration-1000 ease-out"
            style={{
              filter: `drop-shadow(0 0 8px ${color})`,
            }}
          />
        </svg>

        {/* Center value display */}
        {showValue && (
          <div
            className="absolute inset-0 flex flex-col items-center justify-end pb-2"
            style={{ top: size / 3 }}
          >
            <div className="text-center">
              <div
                className="text-4xl font-bold transition-all duration-1000"
                style={{ color }}
              >
                {Math.round(animatedValue)}
              </div>
              {label && (
                <div className="text-sm text-slate-400 mt-1 font-medium">
                  {label}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Min/Max labels */}
        <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-slate-500 px-1">
          <span>{min}</span>
          <span>{max}</span>
        </div>
      </div>

      {/* Threshold indicators */}
      <div className="flex gap-3 mt-4 text-xs">
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-critical-500"></div>
          <span className="text-slate-400">&lt;{thresholds.critical}</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-urgent-500"></div>
          <span className="text-slate-400">{thresholds.critical}-{thresholds.warning - 1}</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-warning-500"></div>
          <span className="text-slate-400">{thresholds.warning}-{thresholds.good - 1}</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-healthy-500"></div>
          <span className="text-slate-400">{thresholds.good}+</span>
        </div>
      </div>
    </div>
  )
}
