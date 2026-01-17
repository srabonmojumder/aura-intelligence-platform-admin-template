'use client';

import { use, useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Progress } from '@/components/ui/Progress';
import { mockTasks } from '@/lib/mock-data';
import {
  CheckCircle,
  Clock,
  MapPin,
  Calendar,
  Navigation,
  Camera,
  AlertTriangle,
  Activity,
  Image as ImageIcon,
  Satellite,
  X,
  ChevronLeft,
  FileText,
  Droplets,
  Leaf,
  Check,
} from 'lucide-react';
import { formatDate } from '@/lib/utils';

export default function TaskDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const resolvedParams = use(params);

  // In real app, fetch task by ID
  const task = mockTasks.find(t => t.id === resolvedParams.id) || mockTasks[0];

  const [checklistItems, setChecklistItems] = useState(task.checklistItems);
  const [notes, setNotes] = useState(task.notes);
  const [photos, setPhotos] = useState<string[]>(task.photos);
  const [showSatelliteView, setShowSatelliteView] = useState(false);

  const toggleChecklistItem = (itemId: string) => {
    setChecklistItems(items =>
      items.map(item =>
        item.id === itemId ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleAddPhoto = () => {
    // In real app, open camera/file picker
    console.log('Open camera');
  };

  const handleNavigate = () => {
    // In real app, open maps navigation
    window.open(`https://maps.google.com/?q=${task.location.lat},${task.location.lng}`, '_blank');
  };

  const handleComplete = () => {
    // In real app, submit completion
    console.log('Task completed');
    router.push('/site-manager');
  };

  const completedCount = checklistItems.filter(i => i.completed).length;
  const progressPercent = (completedCount / checklistItems.length) * 100;

  return (
    <DashboardLayout userRole="operations" userName="James Walsh">
      {/* Header - Mobile Optimized */}
      <div className="mb-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.back()}
          className="mb-4 text-slate-300 hover:text-white"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back to Tasks
        </Button>

        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3">
              <Badge variant={task.priority === 'URGENT' ? 'critical' : 'warning'} size="md">
                {task.priority}
              </Badge>
              <Badge variant={task.status === 'COMPLETED' ? 'healthy' : 'info'} size="md">
                {task.status.replace('_', ' ')}
              </Badge>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">{task.title}</h1>
            <p className="text-slate-300 text-sm md:text-base">{task.description}</p>
          </div>
        </div>

        {/* Quick Info */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10">
            <div className="flex items-center gap-2 mb-1">
              <MapPin className="w-4 h-4 text-info-400" />
              <span className="text-xs text-slate-400">Location</span>
            </div>
            <div className="text-sm font-bold text-white truncate">{task.zoneName}</div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10">
            <div className="flex items-center gap-2 mb-1">
              <Calendar className="w-4 h-4 text-warning-400" />
              <span className="text-xs text-slate-400">Due Date</span>
            </div>
            <div className="text-sm font-bold text-white">{formatDate(task.dueDate)}</div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10">
            <div className="flex items-center gap-2 mb-1">
              <FileText className="w-4 h-4 text-info-400" />
              <span className="text-xs text-slate-400">Type</span>
            </div>
            <div className="text-sm font-bold text-white">{task.type}</div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10">
            <div className="flex items-center gap-2 mb-1">
              <Activity className="w-4 h-4 text-healthy-400" />
              <span className="text-xs text-slate-400">Progress</span>
            </div>
            <div className="text-sm font-bold text-white">{completedCount}/{checklistItems.length}</div>
          </div>
        </div>
      </div>

      {/* Satellite Context - If Available */}
      {task.satelliteContext && (
        <Card className="mb-6">
          <CardHeader
            title="Satellite Intelligence"
            subtitle="Why this task was created"
            action={
              <Button
                variant="info"
                size="sm"
                onClick={() => setShowSatelliteView(!showSatelliteView)}
              >
                <Satellite className="w-4 h-4 mr-2" />
                {showSatelliteView ? 'Hide' : 'View'} Evidence
              </Button>
            }
          />
          <CardContent>
            <div className="space-y-4">
              <div className="bg-info-500/10 border border-info-500/20 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-info-400 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-semibold text-white mb-2">Detection Reason</h4>
                    <p className="text-sm text-slate-300">{task.satelliteContext.reason}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                  <div className="flex items-center gap-2 mb-2">
                    <Leaf className="w-4 h-4 text-healthy-400" />
                    <span className="text-xs text-slate-400">NDVI</span>
                  </div>
                  <div className="text-2xl font-bold text-white">{task.satelliteContext.ndvi.toFixed(2)}</div>
                  <Progress value={task.satelliteContext.ndvi * 100} variant="healthy" size="sm" className="mt-2" />
                </div>

                <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                  <div className="flex items-center gap-2 mb-2">
                    <Droplets className="w-4 h-4 text-info-400" />
                    <span className="text-xs text-slate-400">NDMI</span>
                  </div>
                  <div className="text-2xl font-bold text-white">{task.satelliteContext.ndmi.toFixed(2)}</div>
                  <Progress value={task.satelliteContext.ndmi * 100} variant="info" size="sm" className="mt-2" />
                </div>

                <div className="bg-white/5 rounded-xl p-4 border border-white/10 col-span-2 md:col-span-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Satellite className="w-4 h-4 text-warning-400" />
                    <span className="text-xs text-slate-400">Status</span>
                  </div>
                  <div className="text-sm font-bold text-warning-400">Anomaly Detected</div>
                </div>
              </div>

              {showSatelliteView && (
                <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden border border-white/10">
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                      <Satellite className="w-12 h-12 text-slate-500 mx-auto mb-3" />
                      <p className="text-sm text-slate-400">Satellite Image</p>
                      <p className="text-xs text-slate-500 mt-1">Evidence visualization</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Checklist */}
      <Card className="mb-6">
        <CardHeader
          title="Task Checklist"
          subtitle={`${completedCount} of ${checklistItems.length} completed`}
        />
        <CardContent>
          <Progress value={progressPercent} variant="info" size="lg" className="mb-4" />

          <div className="space-y-2">
            {checklistItems.map((item) => (
              <button
                key={item.id}
                onClick={() => toggleChecklistItem(item.id)}
                className={`w-full flex items-start gap-3 p-4 rounded-xl border-2 transition-all text-left ${
                  item.completed
                    ? 'bg-healthy-500/10 border-healthy-500/30'
                    : 'bg-white/5 border-white/10 hover:border-info-500/30'
                }`}
              >
                <div
                  className={`flex-shrink-0 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
                    item.completed
                      ? 'bg-healthy-500 border-healthy-500'
                      : 'border-slate-500'
                  }`}
                >
                  {item.completed && <Check className="w-4 h-4 text-white" />}
                </div>
                <span className={`flex-1 font-medium ${item.completed ? 'text-slate-400 line-through' : 'text-white'}`}>
                  {item.text}
                </span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Photos */}
      <Card className="mb-6">
        <CardHeader
          title="Photos"
          subtitle={`${photos.length} photos attached`}
          action={
            <Button variant="info" size="sm" onClick={handleAddPhoto}>
              <Camera className="w-4 h-4 mr-2" />
              Add Photo
            </Button>
          }
        />
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {photos.map((photo, index) => (
              <div key={index} className="aspect-square bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden border border-white/10">
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <ImageIcon className="w-8 h-8 text-slate-500 mx-auto mb-2" />
                    <p className="text-xs text-slate-400">Photo {index + 1}</p>
                  </div>
                </div>
              </div>
            ))}

            {/* Add Photo Button */}
            <button
              onClick={handleAddPhoto}
              className="aspect-square bg-white/5 rounded-xl border-2 border-dashed border-white/20 hover:border-info-500/50 hover:bg-info-500/10 transition-all flex items-center justify-center"
            >
              <div className="text-center">
                <Camera className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <p className="text-xs text-slate-400">Add Photo</p>
              </div>
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Notes */}
      <Card className="mb-6">
        <CardHeader title="Notes" />
        <CardContent>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder-slate-500 focus:outline-none focus:border-info-500/50 min-h-[120px]"
            placeholder="Add notes about this task..."
          />
        </CardContent>
      </Card>

      {/* Actions - Sticky Bottom on Mobile */}
      <div className="sticky bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900 via-slate-900 to-transparent pt-6 pb-safe z-40">
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="secondary"
            size="lg"
            onClick={handleNavigate}
            fullWidth
          >
            <Navigation className="w-5 h-5 mr-2" />
            Navigate
          </Button>

          <Button
            variant="healthy"
            size="lg"
            onClick={handleComplete}
            fullWidth
            disabled={completedCount < checklistItems.length}
          >
            <CheckCircle className="w-5 h-5 mr-2" />
            Complete Task
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
