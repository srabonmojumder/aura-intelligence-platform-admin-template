'use client'

import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Polygon, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { Site } from '@/lib/types'

// Fix Leaflet default icon issue with Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

interface Zone {
  id: string
  name: string
  coordinates: [number, number][]
  healthScore: number
  type: 'grass' | 'trees' | 'shrubs' | 'water'
  alerts?: number
}

interface InteractiveMapProps {
  sites?: Site[]
  zones?: Zone[]
  center?: [number, number]
  zoom?: number
  onZoneClick?: (zone: Zone) => void
  onSiteClick?: (site: Site) => void
  showSatellite?: boolean
  showNavigation?: boolean
  height?: string
  userLocation?: [number, number] | null
}

// Helper to get color based on health score
const getHealthColor = (healthScore: number): string => {
  if (healthScore >= 80) return '#22c55e' // Healthy (green)
  if (healthScore >= 60) return '#eab308' // Monitor (yellow)
  if (healthScore >= 40) return '#f97316' // Urgent (orange)
  return '#ef4444' // Critical (red)
}

// Helper to create custom marker icon based on health
const createHealthIcon = (healthScore: number) => {
  const color = getHealthColor(healthScore)
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        background-color: ${color};
        width: 32px;
        height: 32px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        border: 3px solid white;
        box-shadow: 0 4px 8px rgba(0,0,0,0.3);
      ">
        <div style="
          transform: rotate(45deg);
          color: white;
          font-weight: bold;
          font-size: 12px;
          text-align: center;
          line-height: 26px;
        ">${Math.round(healthScore)}</div>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  })
}

// Component to handle map movement and user location
function MapController({ center, userLocation }: { center: [number, number]; userLocation?: [number, number] | null }) {
  const map = useMap()

  useEffect(() => {
    if (userLocation) {
      map.setView(userLocation, 15, { animate: true })
    }
  }, [map, userLocation])

  return null
}

export default function InteractiveMap({
  sites = [],
  zones = [],
  center = [51.505, -0.09], // Default London coordinates
  zoom = 13,
  onZoneClick,
  onSiteClick,
  showSatellite = true,
  showNavigation = false,
  height = '600px',
  userLocation = null,
}: InteractiveMapProps) {
  const [selectedLayer, setSelectedLayer] = useState<'street' | 'satellite'>('street')
  const [mapReady, setMapReady] = useState(false)

  useEffect(() => {
    setMapReady(true)
  }, [])

  if (!mapReady) {
    return (
      <div
        className="flex items-center justify-center bg-slate-800/50 backdrop-blur-sm rounded-xl border border-white/10"
        style={{ height }}
      >
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500 mb-2"></div>
          <p className="text-slate-400">Loading map...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-glass">
      {/* Map Layer Controls */}
      {showSatellite && (
        <div className="absolute top-4 right-4 z-[1000] flex gap-2">
          <button
            onClick={() => setSelectedLayer('street')}
            className={`px-4 py-2 rounded-lg backdrop-blur-md transition-all ${
              selectedLayer === 'street'
                ? 'bg-primary-500 text-white shadow-lg'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            Street
          </button>
          <button
            onClick={() => setSelectedLayer('satellite')}
            className={`px-4 py-2 rounded-lg backdrop-blur-md transition-all ${
              selectedLayer === 'satellite'
                ? 'bg-primary-500 text-white shadow-lg'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            Satellite
          </button>
        </div>
      )}

      {/* Legend */}
      <div className="absolute bottom-4 left-4 z-[1000] bg-white/90 backdrop-blur-md rounded-lg p-3 shadow-lg">
        <h4 className="font-semibold text-sm text-slate-800 mb-2">Health Status</h4>
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-healthy-500"></div>
            <span className="text-slate-700">Healthy (80-100)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-warning-500"></div>
            <span className="text-slate-700">Monitor (60-79)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-urgent-500"></div>
            <span className="text-slate-700">Urgent (40-59)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-critical-500"></div>
            <span className="text-slate-700">Critical (&lt;40)</span>
          </div>
        </div>
      </div>

      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height, width: '100%' }}
        className="z-0"
      >
        <MapController center={center} userLocation={userLocation} />

        {/* Base Tile Layer - Street Map */}
        {selectedLayer === 'street' ? (
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
        ) : (
          // Satellite Imagery
          <TileLayer
            attribution='&copy; <a href="https://www.esri.com/">Esri</a>'
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          />
        )}

        {/* Zone Polygons */}
        {zones.map((zone) => (
          <Polygon
            key={zone.id}
            positions={zone.coordinates}
            pathOptions={{
              color: getHealthColor(zone.healthScore),
              fillColor: getHealthColor(zone.healthScore),
              fillOpacity: 0.3,
              weight: 3,
            }}
            eventHandlers={{
              click: () => onZoneClick?.(zone),
              mouseover: (e) => {
                e.target.setStyle({ fillOpacity: 0.5 })
              },
              mouseout: (e) => {
                e.target.setStyle({ fillOpacity: 0.3 })
              },
            }}
          >
            <Popup>
              <div className="p-2 min-w-[200px]">
                <h3 className="font-semibold text-lg mb-2">{zone.name}</h3>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Health Score:</span>
                    <span className="font-semibold" style={{ color: getHealthColor(zone.healthScore) }}>
                      {zone.healthScore}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Type:</span>
                    <span className="font-medium capitalize">{zone.type}</span>
                  </div>
                  {zone.alerts && zone.alerts > 0 && (
                    <div className="flex justify-between">
                      <span className="text-slate-600">Active Alerts:</span>
                      <span className="font-semibold text-critical-500">{zone.alerts}</span>
                    </div>
                  )}
                </div>
                <button
                  onClick={() => onZoneClick?.(zone)}
                  className="mt-3 w-full bg-primary-500 text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-primary-600 transition-colors"
                >
                  View Details
                </button>
              </div>
            </Popup>
          </Polygon>
        ))}

        {/* Site Markers */}
        {sites.map((site) => (
          <Marker
            key={site.id}
            position={[site.location.lat, site.location.lng]}
            icon={createHealthIcon(site.healthScore)}
            eventHandlers={{
              click: () => onSiteClick?.(site),
            }}
          >
            <Popup>
              <div className="p-2 min-w-[220px]">
                <h3 className="font-semibold text-lg mb-2">{site.name}</h3>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Health Score:</span>
                    <span className="font-semibold" style={{ color: getHealthColor(site.healthScore) }}>
                      {site.healthScore}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Zones:</span>
                    <span className="font-medium">{site.zones}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Last Update:</span>
                    <span className="font-medium text-xs">
                      {new Date(site.lastSatelliteUpdate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => onSiteClick?.(site)}
                  className="mt-3 w-full bg-primary-500 text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-primary-600 transition-colors"
                >
                  View Site Dashboard
                </button>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* User Location Marker */}
        {userLocation && (
          <Marker
            position={userLocation}
            icon={L.divIcon({
              className: 'user-location-marker',
              html: `
                <div style="
                  background-color: #0ea5e9;
                  width: 20px;
                  height: 20px;
                  border-radius: 50%;
                  border: 4px solid white;
                  box-shadow: 0 0 10px rgba(14, 165, 233, 0.5);
                  animation: pulse 2s infinite;
                "></div>
              `,
              iconSize: [20, 20],
              iconAnchor: [10, 10],
            })}
          >
            <Popup>
              <div className="p-2 text-center">
                <p className="font-semibold text-primary-600">Your Location</p>
                <p className="text-xs text-slate-600 mt-1">
                  {userLocation[0].toFixed(6)}, {userLocation[1].toFixed(6)}
                </p>
              </div>
            </Popup>
          </Marker>
        )}
      </MapContainer>

      <style jsx global>{`
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.8;
          }
        }
      `}</style>
    </div>
  )
}
