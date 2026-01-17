import { type ClassValue, clsx } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatCurrency(amount: number, currency: string = '£'): string {
  return `${currency}${amount.toLocaleString('en-GB')}`;
}

export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

export function formatDate(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function formatDateTime(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export function getDaysUntil(date: string | Date): number {
  const target = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diff = target.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function getHealthColor(score: number): string {
  if (score >= 80) return 'text-success-600';
  if (score >= 60) return 'text-primary-600';
  if (score >= 40) return 'text-warning-600';
  return 'text-danger-600';
}

export function getHealthBg(score: number): string {
  if (score >= 80) return 'bg-success-50 border-success-200';
  if (score >= 60) return 'bg-primary-50 border-primary-200';
  if (score >= 40) return 'bg-warning-50 border-warning-200';
  return 'bg-danger-50 border-danger-200';
}

export function getPriorityColor(priority: string): string {
  switch (priority) {
    case 'P1':
      return 'text-danger-600 bg-danger-50';
    case 'P2':
      return 'text-warning-600 bg-warning-50';
    case 'P3':
      return 'text-primary-600 bg-primary-50';
    default:
      return 'text-gray-600 bg-gray-50';
  }
}
