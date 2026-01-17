'use client';

import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { MapPin, Droplets, Mountain, CloudRain, Navigation } from 'lucide-react';

interface SiteCharacteristicsSectionProps {
  characteristics: {
    totalArea: number;
    vegetation: string;
    terrain: string;
    climateZone: string;
    accessibility: string;
  };
}

export function SiteCharacteristicsSection({ characteristics }: SiteCharacteristicsSectionProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader title="Site Characteristics" subtitle="Physical and environmental attributes" />
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-info-50 to-transparent rounded-xl p-6 border border-info-200">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="w-6 h-6 text-info-600" />
                <h3 className="font-bold text-gray-900">Total Area</h3>
              </div>
              <div className="text-4xl font-bold text-info-700 mb-2">
                {(characteristics.totalArea / 10000).toFixed(1)} ha
              </div>
              <p className="text-sm text-gray-600">{characteristics.totalArea.toLocaleString()} m²</p>
            </div>

            <div className="bg-gradient-to-br from-healthy-50 to-transparent rounded-xl p-6 border border-healthy-200">
              <div className="flex items-center gap-3 mb-4">
                <Droplets className="w-6 h-6 text-healthy-600" />
                <h3 className="font-bold text-gray-900">Vegetation</h3>
              </div>
              <p className="text-gray-700">{characteristics.vegetation}</p>
            </div>

            <div className="bg-gradient-to-br from-warning-50 to-transparent rounded-xl p-6 border border-warning-200">
              <div className="flex items-center gap-3 mb-4">
                <Mountain className="w-6 h-6 text-warning-600" />
                <h3 className="font-bold text-gray-900">Terrain</h3>
              </div>
              <p className="text-gray-700">{characteristics.terrain}</p>
            </div>

            <div className="bg-gradient-to-br from-info-50 to-transparent rounded-xl p-6 border border-info-200">
              <div className="flex items-center gap-3 mb-4">
                <CloudRain className="w-6 h-6 text-info-600" />
                <h3 className="font-bold text-gray-900">Climate Zone</h3>
              </div>
              <p className="text-gray-700">{characteristics.climateZone}</p>
            </div>
          </div>

          <div className="mt-6 bg-gradient-to-r from-gray-50 to-transparent rounded-xl p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-3">
              <Navigation className="w-6 h-6 text-gray-600" />
              <h3 className="font-bold text-gray-900">Accessibility</h3>
            </div>
            <p className="text-gray-700">{characteristics.accessibility}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
