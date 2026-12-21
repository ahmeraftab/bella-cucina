'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Zap, Calendar, Star, LogOut } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { cn } from '@/lib/utils';

const ADMIN_PASSWORD = 'bellacucina2024';

const KPI_CARDS = [
  {
    label: 'Total Conversations',
    value: '1,284',
    icon: MessageCircle,
    accent: 'text-[#C4622D]',
  },
  {
    label: 'Avg Response Time',
    value: '1.2s',
    icon: Zap,
    accent: 'text-[#5C6B2E]',
  },
  {
    label: 'Top Category',
    value: 'Reservations',
    icon: Calendar,
    accent: 'text-[#C4622D]',
  },
  {
    label: 'Satisfaction Rate',
    value: '94%',
    icon: Star,
    accent: 'text-[#5C6B2E]',
  },
] as const;

const CHART_DATA = [
  { label: 'Menu', value: 34 },
  { label: 'Reservations', value: 28 },
  { label: 'Hours', value: 18 },
  { label: 'Dietary', value: 12 },
  { label: 'Other', value: 8 },
];

const MAX_BAR = Math.max(...CHART_DATA.map((d) => d.value));
const BAR_MAX_PX = 160;

const CONVERSATIONS = [
  { time: '2:34 PM', message: 'What time do you open on Sundays?', category: 'Hours', status: 'Resolved' },
  { time: '2:18 PM', message: 'Can I book a table for 8 guests?', category: 'Reservations', status: 'Resolved' },
  { time: '1:55 PM', message: 'Do you have gluten-free pasta options?', category: 'Dietary', status: 'Resolved' },
  { time: '1:42 PM', message: 'What is your most popular dish?', category: 'Menu', status: 'Resolved' },
  { time: '1:30 PM', message: 'I need to cancel my reservation for tonight.', category: 'Reservations', status: 'Escalated' },
  { time: '12:58 PM', message: 'Do you have vegan options on the menu?', category: 'Dietary', status: 'Resolved' },
  { time: '12:41 PM', message: 'What is included in the tasting menu?', category: 'Menu', status: 'Resolved' },
  { time: '12:15 PM', message: 'Is there parking near the restaurant?', category: 'Hours', status: 'Resolved' },
];

export default function AdminPage() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsLoggedIn(true);
      setError('');
    } else {
      setError('Incorrect password. Please try again.');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setPassword('');
    setError('');
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#FDF8F0]">
      <SiteHeader
        rightAction={
          isLoggedIn ? (
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-white/45 hover:text-white/80 text-[10px] tracking-[0.15em] uppercase transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          ) : undefined
        }
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {!isLoggedIn ? (
            /* ── Password gate ── */
            <motion.div
              key="gate"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center px-6 py-20"
            >
              <div className="w-full max-w-sm">
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-[#F0EBE3] text-center">
                  <p className="text-[10px] tracking-[0.3em] uppercase text-[#C4622D] font-medium mb-2">
                    Bella Cucina
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#2C2C2C] mb-1">
                    Admin Dashboard
                  </h2>
                  <p className="text-sm text-[#8C7B6B] mb-8">Enter your password to continue</p>

                  <form onSubmit={handleLogin} className="space-y-4">
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setError('');
                      }}
                      placeholder="Admin password"
                      autoComplete="current-password"
                      className="w-full px-4 py-3 rounded-xl border border-[#EDE5DB] bg-[#FDFAF7] text-sm text-[#2C2C2C] placeholder:text-[#C0B0A8] focus:outline-none focus:ring-2 focus:ring-[#C4622D]/20 focus:border-[#C4622D]/40 transition-all"
                      autoFocus
                    />

                    <AnimatePresence>
                      {error && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="text-xs text-red-500 text-left"
                        >
                          {error}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    <button
                      type="submit"
                      className="w-full py-3 bg-[#C4622D] text-white rounded-xl text-sm font-medium hover:bg-[#B35527] active:bg-[#A04B22] transition-colors shadow-sm"
                    >
                      Sign In
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          ) : (
            /* ── Dashboard ── */
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="max-w-5xl mx-auto px-6 py-10 space-y-8"
            >
              {/* Page title */}
              <div>
                <h2 className="font-display text-3xl font-semibold text-[#2C2C2C] tracking-wide mb-1">
                  Dashboard
                </h2>
                <p className="text-sm text-[#8C7B6B]">Sofia AI Concierge · Sample data for demonstration, not real analytics</p>
              </div>

              {/* KPI cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {KPI_CARDS.map(({ label, value, icon: Icon, accent }) => (
                  <div
                    key={label}
                    className="bg-white rounded-2xl p-5 border border-[#F0EBE3] shadow-sm"
                  >
                    <Icon className={cn('mb-3', accent)} style={{ width: 20, height: 20 }} />
                    <p className={cn('text-2xl font-semibold mb-0.5', accent)}>{value}</p>
                    <p className="text-xs text-[#8C7B6B] leading-tight">{label}</p>
                  </div>
                ))}
              </div>

              {/* Bar chart */}
              <div className="bg-white rounded-2xl p-6 border border-[#F0EBE3] shadow-sm">
                <h3 className="font-display text-lg font-medium text-[#2C2C2C] mb-6">
                  Query Categories This Month
                </h3>

                <div className="flex items-end gap-4" style={{ height: `${BAR_MAX_PX + 28}px` }}>
                  {CHART_DATA.map(({ label, value }) => (
                    <div key={label} className="flex-1 flex flex-col items-center gap-1.5">
                      <span className="text-xs font-medium text-[#8C7B6B]">{value}%</span>
                      <div
                        className="w-full rounded-t-lg bg-[#C4622D] transition-all duration-700"
                        style={{ height: `${Math.round((value / MAX_BAR) * BAR_MAX_PX)}px` }}
                      />
                    </div>
                  ))}
                </div>

                {/* X-axis labels */}
                <div className="flex gap-4 border-t border-[#EDE5DB] pt-2.5 mt-0">
                  {CHART_DATA.map(({ label }) => (
                    <div key={label} className="flex-1 text-center">
                      <span className="text-[10px] text-[#8C7B6B]">{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent conversations */}
              <div className="bg-white rounded-2xl border border-[#F0EBE3] shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-[#F0EBE3]">
                  <h3 className="font-display text-lg font-medium text-[#2C2C2C]">
                    Recent Conversations
                  </h3>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[#F0EBE3]">
                        <th className="text-left px-6 py-3 text-[10px] tracking-[0.15em] uppercase text-[#8C7B6B] font-medium whitespace-nowrap">
                          Time
                        </th>
                        <th className="text-left px-6 py-3 text-[10px] tracking-[0.15em] uppercase text-[#8C7B6B] font-medium">
                          First Message
                        </th>
                        <th className="text-left px-6 py-3 text-[10px] tracking-[0.15em] uppercase text-[#8C7B6B] font-medium whitespace-nowrap">
                          Category
                        </th>
                        <th className="text-left px-6 py-3 text-[10px] tracking-[0.15em] uppercase text-[#8C7B6B] font-medium whitespace-nowrap">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {CONVERSATIONS.map((row, i) => (
                        <tr
                          key={i}
                          className={cn(
                            'border-b border-[#F9F5F0] last:border-0 transition-colors',
                            i % 2 === 0 ? 'bg-white' : 'bg-[#FDFAF7]',
                          )}
                        >
                          <td className="px-6 py-3.5 text-[#8C7B6B] text-xs whitespace-nowrap">
                            {row.time}
                          </td>
                          <td className="px-6 py-3.5 text-[#2C2C2C] max-w-xs truncate">
                            {row.message}
                          </td>
                          <td className="px-6 py-3.5 whitespace-nowrap">
                            <span className="text-xs px-2.5 py-1 rounded-full bg-[#FEF3EE] text-[#C4622D] font-medium">
                              {row.category}
                            </span>
                          </td>
                          <td className="px-6 py-3.5 whitespace-nowrap">
                            <span
                              className={cn(
                                'text-xs px-2.5 py-1 rounded-full font-medium',
                                row.status === 'Resolved'
                                  ? 'bg-[#ECFCE5] text-[#2E7D32]'
                                  : 'bg-[#FEE2E2] text-[#C62828]',
                              )}
                            >
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <SiteFooter />
    </div>
  );
}
