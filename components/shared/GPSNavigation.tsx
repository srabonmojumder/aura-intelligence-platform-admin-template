'use client'

import { useState, useEffect } from 'react'
import { useGeolocated } from 'react-geolocated'
import { Navigation, MapPin, Target, AlertCircle, Loader } from 'lucide-react'
import { Button } from '../ui/Button'

interface Destination {
  lat: number
  lng: number
  name: string
  address?: string
}

interface GPSNavigationProps {
  destination?: Destination
  onNavigate?: () => void
  showMap?: boolean
  compact?: boolean
}

export default function GPSNavigation({
  destination,
  onNavigate,
  showMap = true,
  compact = false,
}: GPSNavigationProps) {
  const { coords, isGeolocationAvailable, isGeolocationEnabled, positionError } = useGeolocated({
    positionOptions: {
      enableHighAccuracy: true,
      maximumAge: 0,
      timeout: Infinity,
    },
    watchPosition: true,
    userDecisionTimeout: null,
    suppressLocationOnMount: false,
  })

  const [distance, setDistance] = useState<number | null>(null)
  const [bearing, setBearing] = useState<number | null>(null)

  // Calculate distance and bearing when coords or destination change
  useEffect(() => {
    if (coords && destination) {
      const dist = calculateDistance(
        coords.latitude,
        coords.longitude,
        destination.lat,
        destination.lng
      )
      setDistance(dist)

      const brg = calculateBearing(
        coords.latitude,
        coords.longitude,
        destination.lat,
        destination.lng
      )
      setBearing(brg)
    }
  }, [coords, destination])

  // Calculate distance between two points using Haversine formula (in kilometers)
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371 // Earth's radius in kilometers
    const dLat = toRadians(lat2 - lat1)
    const dLon = toRadians(lon2 - lon1)
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRadians(lat1)) *
        Math.cos(toRadians(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
    return R * c
  }

  // Calculate bearing between two points
  const calculateBearing = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const dLon = toRadians(lon2 - lon1)
    const y = Math.sin(dLon) * Math.cos(toRadians(lat2))
    const x =
      Math.cos(toRadians(lat1)) * Math.sin(toRadians(lat2)) -
      Math.sin(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.cos(dLon)
    const bearing = Math.atan2(y, x)
    return (toDegrees(bearing) + 360) % 360
  }

  const toRadians = (degrees: number) => (degrees * Math.PI) / 180
  const toDegrees = (radians: number) => (radians * 180) / Math.PI

  const formatDistance = (km: number): string => {
    if (km < 1) return `${Math.round(km * 1000)}m`
    return `${km.toFixed(2)}km`
  }

  const getDirectionLabel = (degrees: number): string => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
    const index = Math.round(degrees / 45) % 8
    return directions[index]
  }

  const openMapsApp = () => {
    if (coords && destination) {
      // Try to open Apple Maps on iOS, Google Maps on Android, or default maps app
      const mapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${coords.latitude},${coords.longitude}&destination=${destination.lat},${destination.lng}`
      window.open(mapsUrl, '_blank')
      onNavigate?.()
    }
  }

  // Error states
  if (!isGeolocationAvailable) {
    return (
      <div className="p-4 bg-critical-500/10 border-2 border-critical-500/30 rounded-xl">
        <div className="flex items-center gap-2 text-critical-400">
          <AlertCircle className="w-5 h-5" />
          <p className="font-medium">Geolocation not supported by your browser</p>
        </div>
      </div>
    )
  }

  if (!isGeolocationEnabled) {
    return (
      <div className="p-4 bg-warning-500/10 border-2 border-warning-500/30 rounded-xl">
        <div className="flex items-center gap-2 text-warning-400">
          <AlertCircle className="w-5 h-5" />
          <p className="font-medium">Please enable location services</p>
        </div>
      </div>
    )
  }

  if (positionError) {
    return (
      <div className="p-4 bg-urgent-500/10 border-2 border-urgent-500/30 rounded-xl">
        <div className="flex items-center gap-2 text-urgent-400">
          <AlertCircle className="w-5 h-5" />
          <p className="font-medium">Error: {positionError.message}</p>
        </div>
      </div>
    )
  }

  if (!coords) {
    return (
      <div className="p-6 bg-info-500/10 border-2 border-info-500/30 rounded-xl">
        <div className="flex items-center gap-3 text-info-400">
          <Loader className="w-5 h-5 animate-spin" />
          <p className="font-medium">Acquiring GPS location...</p>
        </div>
      </div>
    )
  }

  // Compact view for mobile
  if (compact) {
    return (
      <div className="p-4 bg-info-500/10 border-2 border-info-500/30 rounded-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Target className="w-5 h-5 text-info-400" />
            <div>
              <div className="text-sm text-slate-400">Current Location</div>
              <div className="text-white font-medium text-sm">
                {coords.latitude.toFixed(6)}, {coords.longitude.toFixed(6)}
              </div>
            </div>
          </div>
          {destination && distance !== null && (
            <Button variant="info" size="sm" onClick={openMapsApp}>
              <Navigation className="w-4 h-4 mr-1" />
              Navigate
            </Button>
          )}
        </div>
      </div>
    )
  }

  // Full view
  return (
    <div className="space-y-4">
      {/* Current Location */}
      <div className="p-6 bg-info-500/10 border-2 border-info-500/30 rounded-xl backdrop-blur-sm">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-info-500/20 rounded-lg">
            <MapPin className="w-6 h-6 text-info-400" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-white mb-2">Your Location</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <div className="text-slate-400">Latitude</div>
                <div className="text-white font-mono">{coords.latitude.toFixed(6)}</div>
              </div>
              <div>
                <div className="text-slate-400">Longitude</div>
                <div className="text-white font-mono">{coords.longitude.toFixed(6)}</div>
              </div>
              <div>
                <div className="text-slate-400">Accuracy</div>
                <div className="text-white">±{Math.round(coords.accuracy)}m</div>
              </div>
              <div>
                <div className="text-slate-400">Altitude</div>
                <div className="text-white">
                  {coords.altitude ? `${Math.round(coords.altitude)}m` : 'N/A'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Destination & Navigation */}
      {destination && distance !== null && bearing !== null && (
        <div className="p-6 bg-healthy-500/10 border-2 border-healthy-500/30 rounded-xl backdrop-blur-sm">
          <div className="flex items-start gap-4 mb-4">
            <div className="p-3 bg-healthy-500/20 rounded-lg">
              <Navigation className="w-6 h-6 text-healthy-400" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-white mb-1">{destination.name}</h3>
              {destination.address && (
                <p className="text-sm text-slate-400">{destination.address}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="p-4 bg-white/5 rounded-lg text-center">
              <div className="text-3xl font-bold text-healthy-400 mb-1">
                {formatDistance(distance)}
              </div>
              <div className="text-xs text-slate-400">Distance</div>
            </div>
            <div className="p-4 bg-white/5 rounded-lg text-center">
              <div className="text-3xl font-bold text-healthy-400 mb-1">
                {getDirectionLabel(bearing)}
              </div>
              <div className="text-xs text-slate-400">Direction ({Math.round(bearing)}°)</div>
            </div>
          </div>

          <Button variant="healthy" onClick={openMapsApp} className="w-full">
            <Navigation className="w-5 h-5 mr-2" />
            Start Navigation in Maps
          </Button>
        </div>
      )}

      {showMap && coords && (
        <div className="text-center text-sm text-slate-400">
          <p>GPS is active and tracking your location</p>
        </div>
      )}
    </div>
  )
}
