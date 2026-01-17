'use client'

interface HeatmapDataPoint {
  site: string
  metric: string
  value: number
}

interface HeatmapChartProps {
  data: HeatmapDataPoint[]
  title?: string
  height?: number
}

const getHeatColor = (value: number): string => {
  // Value expected to be 0-100
  if (value >= 80) return 'bg-healthy-500'
  if (value >= 60) return 'bg-warning-500'
  if (value >= 40) return 'bg-urgent-500'
  return 'bg-critical-500'
}

const getHeatColorRGB = (value: number): string => {
  // Returns RGB for gradient effect
  if (value >= 80) return '34, 197, 94' // green
  if (value >= 60) return '234, 179, 8' // yellow
  if (value >= 40) return '249, 115, 22' // orange
  return '239, 68, 68' // red
}

export default function HeatmapChart({ data, title, height = 400 }: HeatmapChartProps) {
  // Get unique sites and metrics
  const sites = Array.from(new Set(data.map((d) => d.site)))
  const metrics = Array.from(new Set(data.map((d) => d.metric)))

  // Create a lookup map for quick access
  const dataMap = new Map<string, number>()
  data.forEach((d) => {
    dataMap.set(`${d.site}-${d.metric}`, d.value)
  })

  return (
    <div className="w-full">
      {title && <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>}
      <div className="overflow-x-auto">
        <div className="min-w-[600px]" style={{ maxHeight: height }}>
          {/* Header */}
          <div className="flex sticky top-0 z-10 bg-slate-800/90 backdrop-blur-sm">
            <div className="w-32 p-3 font-semibold text-sm text-slate-300 border-r border-white/10">
              Site / Metric
            </div>
            {metrics.map((metric) => (
              <div
                key={metric}
                className="flex-1 min-w-[100px] p-3 font-semibold text-sm text-slate-300 border-r border-white/10 text-center"
              >
                {metric}
              </div>
            ))}
          </div>

          {/* Data Rows */}
          {sites.map((site, siteIndex) => (
            <div key={site} className="flex border-b border-white/5 hover:bg-white/5 transition-colors">
              <div className="w-32 p-3 font-medium text-sm text-white border-r border-white/10 flex items-center">
                {site}
              </div>
              {metrics.map((metric) => {
                const value = dataMap.get(`${site}-${metric}`) ?? 0
                return (
                  <div
                    key={`${site}-${metric}`}
                    className="flex-1 min-w-[100px] p-3 border-r border-white/10 relative group cursor-pointer"
                  >
                    <div
                      className="absolute inset-0 transition-opacity"
                      style={{
                        backgroundColor: `rgba(${getHeatColorRGB(value)}, ${value / 100})`,
                      }}
                    />
                    <div className="relative z-10 text-center">
                      <div className="text-sm font-semibold text-white drop-shadow-lg">
                        {value}%
                      </div>
                    </div>

                    {/* Tooltip on hover */}
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-slate-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-20 shadow-lg">
                      <div className="font-semibold">{site}</div>
                      <div className="text-slate-300">{metric}: {value}%</div>
                      <div
                        className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-slate-900"
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 flex items-center justify-center gap-6 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-8 h-3 bg-critical-500 rounded"></div>
          <span className="text-slate-400">Critical (&lt;40)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-3 bg-urgent-500 rounded"></div>
          <span className="text-slate-400">Urgent (40-59)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-3 bg-warning-500 rounded"></div>
          <span className="text-slate-400">Monitor (60-79)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-3 bg-healthy-500 rounded"></div>
          <span className="text-slate-400">Healthy (80+)</span>
        </div>
      </div>
    </div>
  )
}
