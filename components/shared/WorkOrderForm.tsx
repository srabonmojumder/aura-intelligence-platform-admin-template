'use client'

import { useState } from 'react'
import { Clipboard, MapPin, Calendar, Users, DollarSign, X } from 'lucide-react'
import { Alert } from '@/lib/types'
import { Button } from '../ui/Button'

interface WorkOrderFormProps {
  alert?: Alert
  onSubmit: (workOrder: WorkOrderData) => void
  onCancel: () => void
}

export interface WorkOrderData {
  title: string
  description: string
  priority: 'P1' | 'P2' | 'P3' | 'P4'
  site: string
  zone: string
  estimatedCost: number
  assignedTeam: string
  scheduledDate: string
  estimatedDuration: number
  alertId?: string
}

const teams = [
  'Irrigation Team A',
  'Irrigation Team B',
  'Maintenance Crew',
  'Landscape Team',
  'Emergency Response',
]

export default function WorkOrderForm({ alert, onSubmit, onCancel }: WorkOrderFormProps) {
  const [formData, setFormData] = useState<WorkOrderData>({
    title: alert ? `${alert.type} - ${alert.site}` : '',
    description: alert?.description || '',
    priority: alert?.priority || 'P3',
    site: alert?.site || '',
    zone: alert?.zone || '',
    estimatedCost: 0,
    assignedTeam: '',
    scheduledDate: new Date().toISOString().split('T')[0],
    estimatedDuration: 2,
    alertId: alert?.id,
  })

  const [errors, setErrors] = useState<Partial<Record<keyof WorkOrderData, string>>>({})

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof WorkOrderData, string>> = {}

    if (!formData.title.trim()) newErrors.title = 'Title is required'
    if (!formData.description.trim()) newErrors.description = 'Description is required'
    if (!formData.site.trim()) newErrors.site = 'Site is required'
    if (!formData.zone.trim()) newErrors.zone = 'Zone is required'
    if (!formData.assignedTeam) newErrors.assignedTeam = 'Team assignment is required'
    if (formData.estimatedCost < 0) newErrors.estimatedCost = 'Cost must be positive'
    if (formData.estimatedDuration <= 0) newErrors.estimatedDuration = 'Duration must be positive'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      onSubmit(formData)
    }
  }

  const updateField = (field: keyof WorkOrderData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
      <div className="bg-slate-800 rounded-2xl border border-white/10 shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-slate-800 border-b border-white/10 p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-info-500/20 rounded-lg">
              <Clipboard className="w-6 h-6 text-info-400" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Create Work Order</h2>
              {alert && (
                <p className="text-sm text-slate-400 mt-1">
                  Generated from Alert #{alert.id}
                </p>
              )}
            </div>
          </div>
          <button
            onClick={onCancel}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Work Order Title *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => updateField('title', e.target.value)}
              className={`w-full px-4 py-3 bg-slate-700/50 border rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-info-500 ${
                errors.title ? 'border-critical-500' : 'border-white/10'
              }`}
              placeholder="e.g., Fix irrigation system in Zone A"
            />
            {errors.title && (
              <p className="text-critical-400 text-sm mt-1">{errors.title}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Description *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => updateField('description', e.target.value)}
              rows={4}
              className={`w-full px-4 py-3 bg-slate-700/50 border rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-info-500 resize-none ${
                errors.description ? 'border-critical-500' : 'border-white/10'
              }`}
              placeholder="Detailed description of the work to be performed..."
            />
            {errors.description && (
              <p className="text-critical-400 text-sm mt-1">{errors.description}</p>
            )}
          </div>

          {/* Priority */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Priority Level
            </label>
            <div className="grid grid-cols-4 gap-2">
              {(['P1', 'P2', 'P3', 'P4'] as const).map((priority) => (
                <button
                  key={priority}
                  type="button"
                  onClick={() => updateField('priority', priority)}
                  className={`px-4 py-3 rounded-lg font-medium transition-all ${
                    formData.priority === priority
                      ? priority === 'P1'
                        ? 'bg-critical-500 text-white'
                        : priority === 'P2'
                        ? 'bg-urgent-500 text-white'
                        : priority === 'P3'
                        ? 'bg-warning-500 text-white'
                        : 'bg-info-500 text-white'
                      : 'bg-slate-700/50 text-slate-400 hover:bg-slate-700'
                  }`}
                >
                  {priority}
                </button>
              ))}
            </div>
          </div>

          {/* Location */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                <MapPin className="w-4 h-4 inline mr-1" />
                Site *
              </label>
              <input
                type="text"
                value={formData.site}
                onChange={(e) => updateField('site', e.target.value)}
                className={`w-full px-4 py-3 bg-slate-700/50 border rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-info-500 ${
                  errors.site ? 'border-critical-500' : 'border-white/10'
                }`}
                placeholder="Site name"
              />
              {errors.site && (
                <p className="text-critical-400 text-sm mt-1">{errors.site}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Zone *
              </label>
              <input
                type="text"
                value={formData.zone}
                onChange={(e) => updateField('zone', e.target.value)}
                className={`w-full px-4 py-3 bg-slate-700/50 border rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-info-500 ${
                  errors.zone ? 'border-critical-500' : 'border-white/10'
                }`}
                placeholder="Zone identifier"
              />
              {errors.zone && (
                <p className="text-critical-400 text-sm mt-1">{errors.zone}</p>
              )}
            </div>
          </div>

          {/* Team Assignment */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              <Users className="w-4 h-4 inline mr-1" />
              Assigned Team *
            </label>
            <select
              value={formData.assignedTeam}
              onChange={(e) => updateField('assignedTeam', e.target.value)}
              className={`w-full px-4 py-3 bg-slate-700/50 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-info-500 ${
                errors.assignedTeam ? 'border-critical-500' : 'border-white/10'
              }`}
            >
              <option value="">Select a team...</option>
              {teams.map((team) => (
                <option key={team} value={team}>
                  {team}
                </option>
              ))}
            </select>
            {errors.assignedTeam && (
              <p className="text-critical-400 text-sm mt-1">{errors.assignedTeam}</p>
            )}
          </div>

          {/* Scheduling */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                <Calendar className="w-4 h-4 inline mr-1" />
                Scheduled Date
              </label>
              <input
                type="date"
                value={formData.scheduledDate}
                onChange={(e) => updateField('scheduledDate', e.target.value)}
                className="w-full px-4 py-3 bg-slate-700/50 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-info-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Est. Duration (hours)
              </label>
              <input
                type="number"
                value={formData.estimatedDuration}
                onChange={(e) => updateField('estimatedDuration', parseFloat(e.target.value))}
                min="0.5"
                step="0.5"
                className={`w-full px-4 py-3 bg-slate-700/50 border rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-info-500 ${
                  errors.estimatedDuration ? 'border-critical-500' : 'border-white/10'
                }`}
              />
              {errors.estimatedDuration && (
                <p className="text-critical-400 text-sm mt-1">{errors.estimatedDuration}</p>
              )}
            </div>
          </div>

          {/* Estimated Cost */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              <DollarSign className="w-4 h-4 inline mr-1" />
              Estimated Cost (£)
            </label>
            <input
              type="number"
              value={formData.estimatedCost}
              onChange={(e) => updateField('estimatedCost', parseFloat(e.target.value))}
              min="0"
              step="10"
              className={`w-full px-4 py-3 bg-slate-700/50 border rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-info-500 ${
                errors.estimatedCost ? 'border-critical-500' : 'border-white/10'
              }`}
              placeholder="0"
            />
            {errors.estimatedCost && (
              <p className="text-critical-400 text-sm mt-1">{errors.estimatedCost}</p>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-white/10">
            <Button
              type="button"
              variant="secondary"
              onClick={onCancel}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="info"
              className="flex-1"
            >
              Create Work Order
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
