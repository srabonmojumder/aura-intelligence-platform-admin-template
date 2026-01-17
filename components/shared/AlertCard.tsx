'use client';

import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Alert, AlertPriority } from '@/lib/types';
import { formatCurrency, getDaysUntil } from '@/lib/utils';
import { AlertCircle, Clock, TrendingUp } from 'lucide-react';

interface AlertCardProps {
  alert: Alert;
  onViewDetails?: () => void;
  onTakeAction?: () => void;
}

export function AlertCard({ alert, onViewDetails, onTakeAction }: AlertCardProps) {
  const daysUntil = getDaysUntil(alert.responseDeadline);
  const hoursUntil = daysUntil * 24;

  const getPriorityVariant = (priority: AlertPriority) => {
    switch (priority) {
      case 'P1':
        return 'critical';
      case 'P2':
        return 'urgent';
      case 'P3':
        return 'warning';
      default:
        return 'info';
    }
  };

  const getPriorityIcon = (priority: AlertPriority) => {
    return <AlertCircle className="w-4 h-4" />;
  };

  return (
    <Card hover className="border-l-4 border-l-critical-500">
      <div className="space-y-3">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant={getPriorityVariant(alert.priority)} size="sm">
                <span className="flex items-center gap-1">
                  {getPriorityIcon(alert.priority)}
                  {alert.priority}
                </span>
              </Badge>
              <Badge variant="gray" size="sm">
                {alert.type.replace('_', ' ')}
              </Badge>
            </div>
            <h4 className="font-semibold text-gray-900 text-sm md:text-base">
              {alert.siteName} - {alert.zoneName}
            </h4>
            <p className="text-sm text-gray-600 mt-1">{alert.title}</p>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          <div className="flex items-center gap-2 text-sm">
            <Clock className="w-4 h-4 text-gray-400" />
            <div>
              <p className="text-gray-500">Response</p>
              <p className="font-semibold text-gray-900">
                {hoursUntil < 48 ? `${hoursUntil}h` : `${daysUntil}d`}
              </p>
            </div>
          </div>
          <div className="text-sm">
            <p className="text-gray-500">Cost to Fix</p>
            <p className="font-semibold text-gray-900">{formatCurrency(alert.costToFix)}</p>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <TrendingUp className="w-4 h-4 text-healthy-500" />
            <div>
              <p className="text-gray-500">ROI</p>
              <p className="font-semibold text-healthy-600">{alert.roi}x</p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-2 pt-2">
          <Button size="sm" variant="info" onClick={onTakeAction} className="flex-1">
            Take Action
          </Button>
          <Button size="sm" variant="secondary" onClick={onViewDetails} className="flex-1">
            View Details
          </Button>
        </div>
      </div>
    </Card>
  );
}
