'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  FileText,
  Activity,
  Users,
  Settings,
  Menu,
  X,
  Satellite,
  LogOut,
  Bell,
  ChevronLeft,
  ChevronRight,
  MapPin,
  BarChart3,
  TrendingUp,
  Calendar,
  Sun,
  Moon,
} from 'lucide-react'
import { UserRole } from '@/lib/types'
import { useSidebar } from '@/lib/contexts/SidebarContext'

interface NavigationProps {
  userRole: UserRole
  userName: string
}

export function Navigation({ userRole, userName }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { collapsed, setCollapsed, isModalOpen, theme, toggleTheme } = useSidebar()
  const pathname = usePathname()
  const isDark = theme === 'dark'

  // Close mobile menu when modal opens
  useEffect(() => {
    if (isModalOpen) {
      setMobileMenuOpen(false)
    }
  }, [isModalOpen])

  const getNavigationItems = () => {
    switch (userRole) {
      case 'business_development':
        return [
          { name: 'Dashboard', href: '/bd', icon: LayoutDashboard, badge: null },
          { name: 'Tenders', href: '/bd/tenders', icon: FileText, badge: '12' },
          { name: 'Pipeline', href: '/bd/pipeline', icon: TrendingUp, badge: null },
          { name: 'Analytics', href: '/bd/analytics', icon: BarChart3, badge: null },
        ]
      case 'operations':
        return [
          { name: 'Dashboard', href: '/operations', icon: LayoutDashboard, badge: null },
          { name: 'Sites', href: '/operations/sites', icon: MapPin, badge: '46' },
          { name: 'Alerts', href: '/operations/alerts', icon: Bell, badge: '12' },
          { name: 'Team', href: '/operations/team', icon: Users, badge: null },
          { name: 'Analytics', href: '/operations/analytics', icon: BarChart3, badge: null },
          { name: 'Satellite', href: '/operations/satellite', icon: Satellite, badge: 'NEW' },
        ]
      case 'account_manager':
        return [
          { name: 'Dashboard', href: '/account-manager', icon: LayoutDashboard, badge: null },
          { name: 'Accounts', href: '/account-manager/accounts', icon: Users, badge: '24' },
          { name: 'Performance', href: '/account-manager/performance', icon: Activity, badge: null },
          { name: 'Calendar', href: '/account-manager/calendar', icon: Calendar, badge: '3' },
        ]
      default:
        return []
    }
  }

  const navigationItems = getNavigationItems()

  return (
    <>
      {/* Mobile menu button - Modern */}
      {!isModalOpen && (
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={cn(
            "lg:hidden fixed top-6 left-6 z-50 p-3 rounded-2xl shadow-xl border backdrop-blur-xl transition-all duration-300 hover:scale-110",
            isDark
              ? "bg-gray-900/90 border-gray-700 hover:border-purple-500"
              : "bg-white/90 border-gray-200 hover:border-blue-500"
          )}
        >
          {mobileMenuOpen ? (
            <X className={cn("w-5 h-5", isDark ? "text-white" : "text-gray-700")} />
          ) : (
            <Menu className={cn("w-5 h-5", isDark ? "text-white" : "text-gray-700")} />
          )}
        </button>
      )}

      {/* Sidebar - Modern Design with Theme Support */}
      <aside
        className={cn(
          'fixed z-40 transform transition-all duration-500 ease-in-out lg:translate-x-0',
          'top-0 left-0 h-screen',
          'backdrop-blur-2xl',
          isDark
            ? 'bg-gradient-to-b from-gray-900/95 via-gray-900/98 to-black/95 border-r border-gray-800'
            : 'bg-gradient-to-b from-white/95 via-white/98 to-gray-50/95 border-r border-gray-200',
          'shadow-2xl',
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full',
          collapsed ? 'w-20' : 'w-72'
        )}
      >
        <div className="relative flex flex-col h-full">
          {/* Logo Section - Modern */}
          <div className={cn(
            "flex items-center gap-4 px-6 py-6 border-b",
            isDark ? "border-gray-800" : "border-gray-200",
            collapsed && "justify-center px-4"
          )}>
            <div className="relative group">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl blur-lg opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative p-3 rounded-xl bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 shadow-lg">
                <Satellite className="w-6 h-6 text-white" />
              </div>
            </div>
            {!collapsed && (
              <div className="flex-1">
                <h1 className={cn(
                  "text-2xl font-black tracking-tighter",
                  isDark ? "text-white" : "text-gray-900"
                )}>
                  AURA<span className="text-blue-500">.</span>
                </h1>
                <p className={cn(
                  "text-xs font-medium mt-1",
                  isDark ? "text-gray-400" : "text-gray-500"
                )}>
                  {userRole === 'business_development' && 'Business Development'}
                  {userRole === 'operations' && 'Operations'}
                  {userRole === 'account_manager' && 'Account Manager'}
                </p>
              </div>
            )}
          </div>

          {/* Collapse Button - Modern */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className={cn(
              "hidden lg:flex absolute -right-4 top-24 z-50 p-2.5 rounded-full shadow-xl border backdrop-blur-xl transition-all duration-300 hover:scale-110",
              isDark
                ? "bg-gray-900/90 border-gray-700 hover:border-purple-500"
                : "bg-white/90 border-gray-200 hover:border-blue-500"
            )}
          >
            {collapsed ? (
              <ChevronRight className={cn("w-4 h-4", isDark ? "text-white" : "text-gray-700")} />
            ) : (
              <ChevronLeft className={cn("w-4 h-4", isDark ? "text-white" : "text-gray-700")} />
            )}
          </button>

          {/* Theme Toggle Button */}
          {!collapsed && (
            <div className="px-4 py-4">
              <button
                onClick={toggleTheme}
                className={cn(
                  "w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 group",
                  isDark
                    ? "bg-gradient-to-r from-indigo-900/40 to-purple-900/40 hover:from-indigo-800/60 hover:to-purple-800/60 border border-indigo-700/50 hover:border-indigo-600"
                    : "bg-gradient-to-r from-blue-100 to-indigo-100 hover:from-blue-200 hover:to-indigo-200 border border-blue-300 hover:border-blue-400"
                )}
              >
                <span className={cn(
                  "text-sm font-bold",
                  isDark ? "text-indigo-100" : "text-indigo-900"
                )}>
                  {isDark ? 'Dark Mode' : 'Light Mode'}
                </span>
                <div className={cn(
                  "p-2 rounded-lg transition-all duration-300",
                  isDark ? "bg-indigo-500/30 group-hover:bg-indigo-400/40" : "bg-blue-600/20 group-hover:bg-blue-600/30"
                )}>
                  {isDark ? (
                    <Moon className="w-4 h-4 text-indigo-200" />
                  ) : (
                    <Sun className="w-4 h-4 text-amber-600" />
                  )}
                </div>
              </button>
            </div>
          )}

          {/* Quick Stats - Modern */}
          {!collapsed && (
            <div className={cn(
              "mx-4 mb-4 p-4 rounded-2xl border backdrop-blur-xl",
              isDark
                ? "bg-gradient-to-br from-gray-800/50 to-gray-900/50 border-gray-700/50"
                : "bg-gradient-to-br from-gray-50 to-blue-50/30 border-gray-200"
            )}>
              <div className="flex items-center justify-between mb-3">
                <span className={cn(
                  "text-xs font-bold uppercase tracking-wider",
                  isDark ? "text-gray-400" : "text-gray-600"
                )}>
                  Overview
                </span>
                <div className={cn(
                  "flex items-center gap-1.5 px-2.5 py-1 rounded-full border",
                  isDark ? "bg-green-500/20 border-green-500/30" : "bg-green-50 border-green-200"
                )}>
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-lg shadow-green-500/50" />
                  <span className={cn(
                    "text-xs font-bold",
                    isDark ? "text-green-300" : "text-green-700"
                  )}>
                    Active
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className={cn(
                  "p-4 rounded-xl border transition-all duration-300 hover:scale-105 cursor-pointer",
                  isDark
                    ? "bg-blue-500/10 border-blue-500/30 hover:bg-blue-500/20"
                    : "bg-blue-50 border-blue-200 hover:border-blue-400"
                )}>
                  <div className={cn(
                    "text-3xl font-bold mb-1",
                    isDark ? "text-blue-400" : "text-blue-600"
                  )}>
                    46
                  </div>
                  <div className={cn(
                    "text-xs font-semibold",
                    isDark ? "text-gray-400" : "text-gray-600"
                  )}>
                    Sites
                  </div>
                </div>
                <div className={cn(
                  "p-4 rounded-xl border transition-all duration-300 hover:scale-105 cursor-pointer",
                  isDark
                    ? "bg-orange-500/10 border-orange-500/30 hover:bg-orange-500/20"
                    : "bg-orange-50 border-orange-200 hover:border-orange-400"
                )}>
                  <div className={cn(
                    "text-3xl font-bold mb-1",
                    isDark ? "text-orange-400" : "text-orange-600"
                  )}>
                    12
                  </div>
                  <div className={cn(
                    "text-xs font-semibold",
                    isDark ? "text-gray-400" : "text-gray-600"
                  )}>
                    Alerts
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation - Modern */}
          <nav className="flex-1 px-4 py-2 space-y-1.5 overflow-y-auto">
            {navigationItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'group relative flex items-center gap-3.5 px-4 py-3.5 rounded-xl font-medium transition-all duration-300',
                    collapsed && 'justify-center px-4',
                    isActive
                      ? isDark
                        ? 'bg-gradient-to-r from-purple-900/50 to-blue-900/50 text-white shadow-lg shadow-purple-900/30 border border-purple-700/50'
                        : 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/30'
                      : isDark
                        ? 'text-gray-400 hover:text-white hover:bg-gray-800/50 border border-transparent hover:border-gray-700'
                        : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100 border border-transparent hover:border-gray-200'
                  )}
                >
                  {/* Active glow effect */}
                  {isActive && (
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-blue-500/20 rounded-xl animate-pulse" />
                  )}

                  <item.icon className={cn(
                    "w-5 h-5 transition-all duration-300 relative z-10",
                    isActive && "drop-shadow-lg",
                    "group-hover:scale-110"
                  )} />
                  {!collapsed && (
                    <>
                      <span className="flex-1 relative z-10 text-sm font-semibold">{item.name}</span>
                      {item.badge && (
                        <span className={cn(
                          "relative z-10 px-2.5 py-1 rounded-full text-xs font-bold shadow-sm",
                          isActive
                            ? "bg-white/20 text-white"
                            : item.badge === 'NEW'
                              ? isDark
                                ? "bg-green-500/20 text-green-300 border border-green-500/30"
                                : "bg-green-100 text-green-700 border border-green-300"
                              : isDark
                                ? "bg-orange-500/20 text-orange-300 border border-orange-500/30"
                                : "bg-orange-100 text-orange-700 border border-orange-300"
                        )}>
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </Link>
              )
            })}
          </nav>

          {/* User section - Modern */}
          <div className={cn(
            "border-t p-4",
            isDark ? "border-gray-800" : "border-gray-200"
          )}>
            <div className={cn(
              "flex items-center gap-3 p-3 rounded-xl transition-all duration-300",
              isDark ? "hover:bg-gray-800/50" : "hover:bg-gray-50",
              collapsed && "justify-center"
            )}>
              <div className="relative group">
                {/* Avatar glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-md opacity-50 group-hover:opacity-100 transition-opacity" />
                <div className="relative w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-sm">
                    {userName.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
              </div>
              {!collapsed && (
                <div className="flex-1 min-w-0">
                  <p className={cn(
                    "text-sm font-bold truncate",
                    isDark ? "text-white" : "text-gray-900"
                  )}>
                    {userName}
                  </p>
                  <p className={cn(
                    "text-xs truncate capitalize",
                    isDark ? "text-gray-400" : "text-gray-500"
                  )}>
                    {userRole.replace('_', ' ')}
                  </p>
                </div>
              )}
            </div>
            {!collapsed && (
              <div className="mt-3 space-y-2">
                <button className={cn(
                  "flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 group",
                  isDark
                    ? "text-gray-300 hover:text-white hover:bg-gray-800 border border-transparent hover:border-gray-700"
                    : "text-gray-700 hover:text-gray-900 hover:bg-gray-100 border border-transparent hover:border-gray-200"
                )}>
                  <Settings className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
                  <span>Settings</span>
                </button>
                <button className={cn(
                  "flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 group",
                  isDark
                    ? "text-red-400 hover:text-red-300 hover:bg-red-500/10 border border-transparent hover:border-red-500/30"
                    : "text-red-600 hover:text-red-700 hover:bg-red-50 border border-transparent hover:border-red-200"
                )}>
                  <LogOut className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Mobile overlay - Enhanced */}
      {mobileMenuOpen && !isModalOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-md z-30 lg:hidden transition-opacity duration-300"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </>
  )
}
