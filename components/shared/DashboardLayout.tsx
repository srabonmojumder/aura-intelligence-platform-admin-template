'use client'

import { ReactNode } from 'react'
import { Navigation } from './Navigation'
import { UserRole } from '@/lib/types'
import { SidebarProvider, useSidebar } from '@/lib/contexts/SidebarContext'
import { cn } from '@/lib/utils'

interface DashboardLayoutProps {
  children: ReactNode
  userRole: UserRole
  userName: string
}

function DashboardContent({ children }: { children: ReactNode }) {
  const { collapsed, theme } = useSidebar()
  const isDark = theme === 'dark'

  return (
    <main
      className={cn(
        'min-h-screen relative z-10 transition-all duration-500',
        collapsed ? 'lg:pl-28' : 'lg:pl-80'
      )}
    >
      <div className="px-4 py-6 sm:px-6 lg:px-8 max-w-[1920px] mx-auto">
        <div className="animate-fade-in">{children}</div>
      </div>
    </main>
  )
}

export function DashboardLayout({ children, userRole, userName }: DashboardLayoutProps) {
  return (
    <SidebarProvider>
      <ThemedLayout userRole={userRole} userName={userName}>
        {children}
      </ThemedLayout>
    </SidebarProvider>
  )
}

function ThemedLayout({ children, userRole, userName }: DashboardLayoutProps) {
  const { theme } = useSidebar()
  const isDark = theme === 'dark'

  return (
    <div className={cn(
      'min-h-screen relative overflow-hidden transition-colors duration-500',
      isDark
        ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-gray-100'
        : 'bg-gradient-to-br from-slate-50 via-white to-blue-50 text-slate-900'
    )}>
      {/* Background Pattern - Modern */}
      <div className="fixed inset-0 z-0 opacity-20">
        <div className={cn(
          'absolute inset-0',
          isDark
            ? 'bg-[radial-gradient(circle_at_30%_30%,rgba(99,102,241,0.15),transparent_70%)]'
            : 'bg-[radial-gradient(circle_at_30%_30%,rgba(59,130,246,0.12),transparent_70%)]'
        )} />
        <div className={cn(
          'absolute inset-0',
          isDark
            ? 'bg-[radial-gradient(circle_at_70%_70%,rgba(139,92,246,0.1),transparent_70%)]'
            : 'bg-[radial-gradient(circle_at_70%_70%,rgba(99,102,241,0.08),transparent_70%)]'
        )} />
        <div className={cn(
          'absolute inset-0',
          isDark
            ? 'bg-[linear-gradient(to_right,rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.03)_1px,transparent_1px)]'
            : 'bg-[linear-gradient(to_right,rgba(99,102,241,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.04)_1px,transparent_1px)]'
        )} style={{ backgroundSize: '3rem 3rem' }} />
      </div>

      <Navigation userRole={userRole} userName={userName} />
      <DashboardContent>{children}</DashboardContent>
    </div>
  )
}
