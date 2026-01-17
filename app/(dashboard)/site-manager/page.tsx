'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { mockTasks, mockTeamMembers, mockSites } from '@/lib/mock-data';
import { Task, TeamMember } from '@/lib/types';
import {
  CheckCircle,
  Clock,
  MapPin,
  Calendar,
  Users,
  Navigation,
  Camera,
  AlertTriangle,
  Activity,
  TrendingUp,
  Sun,
  CloudRain,
  Wind,
  List,
  Grid,
  Filter,
  ChevronRight
} from 'lucide-react';
import { formatDate } from '@/lib/utils';
import { useRouter } from 'next/navigation';

const priorityConfig = {
  URGENT: { variant: 'critical' as const, icon: AlertTriangle, color: 'text-critical-600 bg-critical-100' },
  HIGH: { variant: 'urgent' as const, icon: AlertTriangle, color: 'text-urgent-600 bg-urgent-100' },
  MEDIUM: { variant: 'warning' as const, icon: Clock, color: 'text-warning-600 bg-warning-100' },
  LOW: { variant: 'info' as const, icon: Clock, color: 'text-info-600 bg-info-100' },
};

const statusConfig = {
  TODO: { label: 'To Do', color: 'gray', icon: Clock },
  IN_PROGRESS: { label: 'In Progress', color: 'info', icon: Activity },
  COMPLETED: { label: 'Completed', color: 'healthy', icon: CheckCircle },
};

export default function SiteManagerDashboard() {
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [filterStatus, setFilterStatus] = useState<'all' | 'TODO' | 'IN_PROGRESS' | 'COMPLETED'>('all');
  const [filterPriority, setFilterPriority] = useState<'all' | 'URGENT' | 'HIGH' | 'MEDIUM' | 'LOW'>('all');

  const siteName = 'Riverside Corporate Campus';
  const currentUser = 'James Walsh';

  // Filter tasks
  const filteredTasks = tasks.filter(task => {
    if (filterStatus !== 'all' && task.status !== filterStatus) return false;
    if (filterPriority !== 'all' && task.priority !== filterPriority) return false;
    return true;
  });

  const stats = {
    total: tasks.length,
    todo: tasks.filter(t => t.status === 'TODO').length,
    inProgress: tasks.filter(t => t.status === 'IN_PROGRESS').length,
    completed: tasks.filter(t => t.status === 'COMPLETED').length,
  };

  return (
    <DashboardLayout userRole="operations" userName={currentUser}>
      {/* Mobile-First Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
              <div className="p-2 md:p-3 bg-info-500/20 rounded-xl">
                <Activity className="w-6 h-6 md:w-8 md:h-8 text-info-400" />
              </div>
              <span className="hidden md:inline">Site Manager</span>
              <span className="md:hidden">Tasks</span>
            </h1>
            <p className="text-slate-400 text-sm md:text-base mt-1">{siteName}</p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === 'list' ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setViewMode('list')}
            >
              <List className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'grid' ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setViewMode('grid')}
            >
              <Grid className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Weather & Time Info */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 md:p-4 border border-white/10">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="w-4 h-4 text-info-400" />
              <span className="text-xs text-slate-400">Time</span>
            </div>
            <div className="text-lg md:text-xl font-bold text-white">
              {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 md:p-4 border border-white/10">
            <div className="flex items-center gap-2 mb-1">
              <Sun className="w-4 h-4 text-warning-400" />
              <span className="text-xs text-slate-400">Weather</span>
            </div>
            <div className="text-lg md:text-xl font-bold text-white">15°C ☁️</div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 md:p-4 border border-white/10">
            <div className="flex items-center gap-2 mb-1">
              <Activity className="w-4 h-4 text-healthy-400" />
              <span className="text-xs text-slate-400">Active</span>
            </div>
            <div className="text-lg md:text-xl font-bold text-white">{stats.inProgress}</div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 md:p-4 border border-white/10">
            <div className="flex items-center gap-2 mb-1">
              <CheckCircle className="w-4 h-4 text-healthy-400" />
              <span className="text-xs text-slate-400">Done</span>
            </div>
            <div className="text-lg md:text-xl font-bold text-white">{stats.completed}/{stats.total}</div>
          </div>
        </div>
      </div>

      {/* Filters - Mobile Optimized */}
      <div className="mb-6">
        <Card>
          <CardContent className="p-3 md:p-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1">
                <label className="text-xs text-slate-400 mb-1 block">Status</label>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {(['all', 'TODO', 'IN_PROGRESS', 'COMPLETED'] as const).map((status) => (
                    <button
                      key={status}
                      onClick={() => setFilterStatus(status)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                        filterStatus === status
                          ? 'bg-info-500 text-white shadow-lg'
                          : 'bg-white/5 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      {status === 'all' ? 'All' : statusConfig[status].label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1">
                <label className="text-xs text-slate-400 mb-1 block">Priority</label>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {(['all', 'URGENT', 'HIGH', 'MEDIUM', 'LOW'] as const).map((priority) => (
                    <button
                      key={priority}
                      onClick={() => setFilterPriority(priority)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                        filterPriority === priority
                          ? 'bg-info-500 text-white shadow-lg'
                          : 'bg-white/5 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      {priority === 'all' ? 'All' : priority}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tasks List */}
      {viewMode === 'list' ? (
        <div className="space-y-3 md:space-y-4">
          {filteredTasks.map((task) => {
            const priorityInfo = priorityConfig[task.priority];
            const statusInfo = statusConfig[task.status];
            const PriorityIcon = priorityInfo.icon;
            const StatusIcon = statusInfo.icon;

            return (
              <Card
                key={task.id}
                className="hover:shadow-xl transition-all cursor-pointer"
                onClick={() => router.push(`/site-manager/tasks/${task.id}`)}
              >
                <CardContent className="p-4 md:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      {/* Header */}
                      <div className="flex items-center gap-2 mb-2">
                        <div className={`p-1.5 rounded-lg ${priorityInfo.color}`}>
                          <PriorityIcon className="w-4 h-4" />
                        </div>
                        <Badge variant={priorityInfo.variant} size="sm">{task.priority}</Badge>
                        <Badge variant={statusInfo.color as any} size="sm">{statusInfo.label}</Badge>
                      </div>

                      {/* Title */}
                      <h3 className="font-bold text-lg text-white mb-2">{task.title}</h3>
                      <p className="text-sm text-slate-300 mb-3 line-clamp-2">{task.description}</p>

                      {/* Info Grid */}
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="flex items-center gap-2 text-slate-400">
                          <MapPin className="w-3.5 h-3.5" />
                          <span className="truncate">{task.zoneName}</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-400">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{formatDate(task.dueDate)}</span>
                        </div>
                      </div>

                      {/* Satellite Context Indicator */}
                      {task.satelliteContext && (
                        <div className="mt-3 bg-info-500/10 border border-info-500/20 rounded-lg p-2">
                          <div className="flex items-center gap-2">
                            <Activity className="w-3.5 h-3.5 text-info-400" />
                            <span className="text-xs text-info-300">Satellite-detected issue</span>
                          </div>
                        </div>
                      )}
                    </div>

                    <ChevronRight className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        /* Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTasks.map((task) => {
            const priorityInfo = priorityConfig[task.priority];
            const statusInfo = statusConfig[task.status];
            const PriorityIcon = priorityInfo.icon;

            return (
              <Card
                key={task.id}
                className="hover:shadow-xl transition-all cursor-pointer"
                onClick={() => router.push(`/site-manager/tasks/${task.id}`)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <div className={`p-2 rounded-lg ${priorityInfo.color}`}>
                      <PriorityIcon className="w-5 h-5" />
                    </div>
                    <Badge variant={statusInfo.color as any} size="sm">{statusInfo.label}</Badge>
                  </div>

                  <h3 className="font-bold text-white mb-2">{task.title}</h3>
                  <p className="text-sm text-slate-300 mb-3 line-clamp-3">{task.description}</p>

                  <div className="space-y-2 text-xs text-slate-400">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5" />
                      <span className="truncate">{task.zoneName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{formatDate(task.dueDate)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Empty State */}
      {filteredTasks.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <CheckCircle className="w-16 h-16 text-healthy-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No Tasks Found</h3>
            <p className="text-slate-400">All tasks are completed or filters don't match any tasks</p>
          </CardContent>
        </Card>
      )}

      {/* Team Status - Mobile Bottom Panel */}
      <div className="mt-6">
        <Card>
          <CardHeader
            title="Team Status"
            action={
              <Badge variant="healthy">
                {mockTeamMembers.filter(m => m.status === 'AVAILABLE').length} Available
              </Badge>
            }
          />
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {mockTeamMembers.map((member) => (
                <div
                  key={member.id}
                  className={`p-3 rounded-xl border-2 ${
                    member.status === 'AVAILABLE'
                      ? 'bg-healthy-500/10 border-healthy-500/30'
                      : member.status === 'BUSY'
                      ? 'bg-warning-500/10 border-warning-500/30'
                      : 'bg-gray-500/10 border-gray-500/30'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        member.status === 'AVAILABLE'
                          ? 'bg-healthy-500'
                          : member.status === 'BUSY'
                          ? 'bg-warning-500'
                          : 'bg-gray-500'
                      }`}
                    />
                    <span className="text-sm font-semibold text-white truncate">{member.name}</span>
                  </div>
                  <div className="text-xs text-slate-400">{member.role}</div>
                  <div className="text-xs text-slate-500 mt-1">{member.tasksCompleted} completed</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
