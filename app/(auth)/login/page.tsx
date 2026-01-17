'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import {
  Satellite,
  ChevronRight,
  Globe2,
  TrendingUp,
  Shield,
  Zap,
  BarChart3,
  Users,
  Activity,
  Layout,
  Cpu,
  Eye,
  Lock,
  MessageSquare,
  Bell
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const roles = [
  {
    id: 'business_development',
    title: 'Business Development',
    description: 'Optimize tender management, analyze site potential, and accelerate your growth pipeline with AI-driven site intelligence.',
    route: '/bd',
    icon: TrendingUp,
    gradient: 'from-blue-600 via-indigo-600 to-violet-600',
    stats: '15 Active Tenders',
  },
  {
    id: 'operations',
    title: 'Operations Manager',
    description: 'Ensure operational excellence through real-time site monitoring, predictive maintenance alerts, and efficient team orchestration.',
    route: '/operations',
    icon: BarChart3,
    gradient: 'from-emerald-600 via-teal-600 to-cyan-600',
    stats: '124 Sites Monitored',
  },
  {
    id: 'account_manager',
    title: 'Account Manager',
    description: 'Cultivate high-value client relationships, showcase ROI through detailed performance reports, and drive strategic renewals.',
    route: '/account-manager',
    icon: Users,
    gradient: 'from-orange-600 via-amber-600 to-yellow-600',
    stats: '48 Key Accounts',
  },
];

const recentActivities = [
  "New satellite data ingest from Sentinel-2 complete",
  "Anomaly detected in Sector 7G: Site vegetation density shift",
  "Operation report generated for 'Global Logistics Hub'",
  "Weather overlay updated: High precision wind forecasting enabled",
  "AI Model v4.2 deployed: Site classification accuracy increased to 98%"
];

export default function LoginPage() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [tickerIndex, setTickerIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % recentActivities.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleLogin = () => {
    const role = roles.find((r) => r.id === selectedRole);
    if (role) {
      router.push(role.route);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#020617]">
      {/* Dynamic Aura Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-violet-600/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-indigo-950/30"></div>
      </div>

      {/* Grid Mesh */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20"></div>

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">

        {/* Top Utility Bar */}
        <div className="absolute top-4 sm:top-8 left-0 right-0 px-4 sm:px-8 flex justify-between items-center w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-[10px] sm:text-xs font-medium text-emerald-400 uppercase tracking-widest outline-none">System Operational</span>
          </div>
          <div className="flex gap-4">
            <button className="text-slate-400 hover:text-white transition-colors">
              <Lock className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button className="text-slate-400 hover:text-white transition-colors">
              <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        <div className="w-full max-w-6xl mt-12 sm:mt-0">
          {/* Brand Identity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8 sm:mb-16"
          >
            <div className="flex items-center justify-center gap-4 sm:gap-6 mb-6 sm:mb-8">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-violet-600 rounded-full blur-xl opacity-40 group-hover:opacity-60 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
                <div className="relative p-4 sm:p-5 bg-black rounded-2xl sm:rounded-3xl border border-white/10 shadow-2xl">
                  <Globe2 className="w-10 h-10 sm:w-14 sm:h-14 text-white" />
                </div>
              </div>
              <div className="text-left">
                <h1 className="text-4xl sm:text-6xl lg:text-8xl font-black tracking-tighter text-white">
                  AURA<span className="text-indigo-500 text-3xl sm:text-4xl lg:text-5xl ml-1 leading-none">.</span>
                </h1>
                <p className="text-xs sm:text-sm font-semibold text-indigo-400 tracking-[0.2em] uppercase mt-[-4px] sm:mt-[-8px]">Intelligence Platform</p>
              </div>
            </div>
          </motion.div>

          {/* Main Interface */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* Left Column: Context & Stats */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-4 h-full flex flex-col justify-between space-y-8 order-2 lg:order-1"
            >
              <div className="space-y-6">
                <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
                  <div className="flex items-center gap-3 mb-4 text-indigo-400">
                    <Activity className="w-5 h-5" />
                    <span className="text-sm font-bold uppercase tracking-wider">Live System Feed</span>
                  </div>
                  <div className="h-16 relative overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={tickerIndex}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="text-slate-300 text-sm leading-relaxed"
                      >
                        {recentActivities[tickerIndex]}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
                    <div className="text-2xl font-bold text-white mb-1">99.8%</div>
                    <div className="text-[10px] text-slate-400 uppercase tracking-widest">Uptime</div>
                  </div>
                  <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
                    <div className="text-2xl font-bold text-white mb-1">2.4TB</div>
                    <div className="text-[10px] text-slate-400 uppercase tracking-widest">Daily Data</div>
                  </div>
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-gradient-to-br from-indigo-600/20 to-transparent border border-white/10 hidden lg:block">
                <p className="text-white font-medium mb-4">Empowering decisions with planetary-scale intelligence.</p>
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center overflow-hidden">
                      <img src={`https://i.pravatar.cc/40?img=${i + 10}`} alt="User" />
                    </div>
                  ))}
                  <div className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-[10px] text-white font-bold">
                    +500
                  </div>
                </div>
                <p className="text-[10px] text-slate-400 mt-4 uppercase tracking-widest">Trusted by leading organizations</p>
              </div>
            </motion.div>

            {/* Right Column: Role Selection */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-8 order-1 lg:order-2"
            >
              <div className="p-1 sm:p-2 rounded-4xl bg-white/5 border border-white/10 backdrop-blur-2xl shadow-3xl">
                <div className="p-4 sm:p-8 bg-[#0f172a]/50 rounded-[2.5rem] border border-white/5">
                  <div className="mb-8 text-center sm:text-left">
                    <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">Initialize Session</h2>
                    <p className="text-slate-400 text-sm">Select your specialized workspace to begin monitoring.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                    {roles.map((role) => {
                      const Icon = role.icon;
                      const isSelected = selectedRole === role.id;
                      return (
                        <button
                          key={role.id}
                          onClick={() => setSelectedRole(role.id)}
                          className={`relative group p-6 rounded-3xl text-left transition-all duration-500 ${isSelected
                              ? 'bg-white/10 border-white/20 shadow-2xl scale-[1.02]'
                              : 'bg-white/5 border-transparent hover:bg-white/[0.07]'
                            } border-2 overflow-hidden`}
                        >
                          <div className={`absolute inset-0 bg-gradient-to-br ${role.gradient} opacity-0 ${isSelected ? 'opacity-10' : 'group-hover:opacity-5'} transition-opacity`}></div>

                          <div className={`w-12 h-12 rounded-2xl mb-6 flex items-center justify-center bg-gradient-to-br ${role.gradient} shadow-lg shadow-black/20`}>
                            <Icon className="w-6 h-6 text-white" />
                          </div>

                          <h3 className="font-bold text-white mb-2 text-lg leading-tight">{role.title}</h3>
                          <p className="text-slate-400 text-xs leading-relaxed line-clamp-2 sm:line-clamp-none mb-4">{role.description}</p>

                          <div className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest ${isSelected ? 'text-white' : 'text-slate-500'}`}>
                            <span className="px-2 py-1 rounded-md bg-white/5">{role.stats}</span>
                          </div>

                          {isSelected && (
                            <motion.div
                              layoutId="active-glow"
                              className="absolute inset-0 border-2 border-indigo-500/50 rounded-3xl pointer-events-none"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <Button
                    variant="primary"
                    disabled={!selectedRole}
                    onClick={handleLogin}
                    className={`w-full h-16 sm:h-20 rounded-3xl text-lg font-black tracking-widest uppercase transition-all duration-500 flex items-center justify-center gap-4 ${!selectedRole
                        ? 'bg-slate-800 text-slate-600'
                        : 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-2xl shadow-blue-500/20 hover:scale-[1.02] active:scale-95'
                      }`}
                  >
                    Authorize Clearance
                    <ChevronRight className={`w-6 h-6 transition-transform duration-500 ${selectedRole ? 'translate-x-2' : ''}`} />
                  </Button>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Footer Features */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-16 pt-8 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {[
              { icon: Cpu, label: "Quantum Site Analysis" },
              { icon: Shield, label: "Military-Grade Security" },
              { icon: Satellite, label: "Real-time LEO Ingest" },
              { icon: Layout, label: "Multi-Role Dashboards" }
            ].map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3 text-slate-500 hover:text-indigo-400 transition-colors cursor-default group">
                <feature.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest">{feature.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
