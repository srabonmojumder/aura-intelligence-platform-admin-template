'use client';

import { Modal } from '@/components/ui/Modal';
import { Progress, ProgressSteps } from '@/components/ui/Progress';
import { Button } from '@/components/ui/Button';
import { AnalysisProgress } from '@/lib/types';
import { CheckCircle, Clock, AlertCircle } from 'lucide-react';

interface AnalysisProgressModalProps {
  isOpen: boolean;
  onClose: () => void;
  progress: AnalysisProgress;
}

export function AnalysisProgressModal({ isOpen, onClose, progress }: AnalysisProgressModalProps) {
  const isComplete = progress.overallProgress === 100;
  const hasFailed = progress.steps.some(step => step.status === 'failed');

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Site Analysis in Progress"
      size="lg"
      footer={
        isComplete || hasFailed ? (
          <Button variant="info" onClick={onClose}>
            {hasFailed ? 'Close' : 'View Report'}
          </Button>
        ) : null
      }
    >
      <div className="space-y-6">
        {/* Overall Progress */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Overall Progress</span>
            <span className="text-sm font-semibold text-info-700">
              {progress.overallProgress.toFixed(0)}%
            </span>
          </div>
          <Progress value={progress.overallProgress} variant="info" size="lg" />

          {!isComplete && !hasFailed && (
            <p className="text-sm text-gray-600 mt-2 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Estimated time remaining: {progress.estimatedTimeRemaining} minutes
            </p>
          )}
        </div>

        {/* Current Step */}
        {!isComplete && !hasFailed && (
          <div className="bg-info-50 border border-info-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-info-600 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-info-900">Currently Processing</h4>
                <p className="text-sm text-info-700 mt-1">{progress.currentStep}</p>
              </div>
            </div>
          </div>
        )}

        {/* Success Message */}
        {isComplete && (
          <div className="bg-healthy-50 border border-healthy-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-healthy-600 flex-shrink-0" />
              <div>
                <h4 className="text-sm font-semibold text-healthy-900">Analysis Complete!</h4>
                <p className="text-sm text-healthy-700 mt-1">
                  Intelligence report has been generated successfully. Click below to view the full report.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Failure Message */}
        {hasFailed && (
          <div className="bg-critical-50 border border-critical-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-critical-600 flex-shrink-0" />
              <div>
                <h4 className="text-sm font-semibold text-critical-900">Analysis Failed</h4>
                <p className="text-sm text-critical-700 mt-1">
                  An error occurred during the analysis process. Please try again or contact support.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Detailed Steps */}
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Analysis Steps</h4>
          <ProgressSteps steps={progress.steps} />
        </div>

        {/* Info Box */}
        {!isComplete && !hasFailed && (
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-gray-900 mb-2">
              What happens during analysis?
            </h4>
            <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
              <li>Satellite imagery acquisition from multiple sources</li>
              <li>Calculation of vegetation health indices (NDVI, NDMI, NDWI)</li>
              <li>Historical trend analysis (24-month lookback)</li>
              <li>Issue detection and severity classification</li>
              <li>Cost estimation and pricing strategy generation</li>
              <li>Comprehensive intelligence report compilation</li>
            </ul>
          </div>
        )}
      </div>
    </Modal>
  );
}
