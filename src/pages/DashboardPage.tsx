import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, PieChart, Pie, Cell,
} from 'recharts'
import { Clock, BookOpen, Shield, Users, Award, Flame, ChevronRight } from 'lucide-react'
import { dashboardStats, modules } from '../data'
import { useApp } from '../context/AppContext'

const COLORS = ['#7C3AED', '#EC4899', '#06B6D4', '#10B981', '#F59E0B']

export default function DashboardPage() {
  const { user } = useApp()

  const completedCount = modules.filter(m => m.progress === 100).length
  const inProgressCount = modules.filter(m => m.progress && m.progress > 0 && m.progress < 100).length

  const pieData = [
    { name: 'Completed', value: completedCount },
    { name: 'In Progress', value: inProgressCount },
    { name: 'Not Started', value: modules.length - completedCount - inProgressCount },
  ]

  const radarData = dashboardStats.quizPerformance.map(q => ({ subject: q.name, score: q.score, fullMark: 100 }))

  const stats = [
    { icon: <Clock size={20} />, label: 'Total Learning Hours', value: user?.progress.totalHours ?? 0, color: 'from-purple-500 to-violet-600' },
    { icon: <BookOpen size={20} />, label: 'Modules Completed', value: user?.progress.completedModules.length ?? 0, color: 'from-blue-500 to-indigo-600' },
    { icon: <Shield size={20} />, label: 'Safety Score', value: '87%', color: 'from-green-500 to-emerald-600' },
    { icon: <Users size={20} />, label: 'Community Posts', value: 5, color: 'from-pink-500 to-rose-600' },
  ]

  return (
    <div className="min-h-screen pt-20 pb-16 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="py-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-display font-bold mb-1">
                Welcome back, <span className="gradient-text">{user?.name.split(' ')[0]}</span>! 👋
              </h1>
              <p className="text-gray-600 dark:text-gray-400">{user?.shgName} · Member since 2024</p>
            </div>
            <div className="flex items-center gap-2 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 px-4 py-2 rounded-full font-semibold">
              <Flame size={18} /> {user?.progress.streak} day streak
            </div>
          </div>
        </motion.div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              className="card"
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white mb-3`}>{s.icon}</div>
              <div className="text-2xl font-display font-bold">{s.value}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Weekly progress */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card lg:col-span-2">
            <h3 className="font-display font-semibold mb-4">📈 Weekly Learning Hours</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={dashboardStats.weeklyProgress}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="hours" fill="#7C3AED" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Module completion pie */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="card">
            <h3 className="font-display font-semibold mb-4">📊 Module Status</h3>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={4} dataKey="value">
                  {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 text-xs mt-2">
              {pieData.map((d, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i] }} />
                  {d.name}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Quiz performance radar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card">
            <h3 className="font-display font-semibold mb-4">🎯 Quiz Performance</h3>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10 }} />
                <Radar dataKey="score" stroke="#EC4899" fill="#EC4899" fillOpacity={0.4} />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Certificates */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="card lg:col-span-2">
            <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
              <Award size={18} className="text-yellow-500" /> Certificates Earned
            </h3>
            {user?.progress.certificates.length ? (
              <div className="space-y-3">
                {user.progress.certificates.map((cert, i) => (
                  <Link key={i} to="/certificate" className="flex items-center justify-between p-4 bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 rounded-xl border border-yellow-200 dark:border-yellow-800 hover:shadow-md transition-all">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-xl flex items-center justify-center text-white">
                        <Award size={20} />
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{cert}</p>
                        <p className="text-xs text-gray-500">Completed · Verified</p>
                      </div>
                    </div>
                    <ChevronRight size={18} className="text-gray-400" />
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">Complete a module to earn your first certificate!</p>
            )}
          </motion.div>
        </div>

        {/* Continue learning */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <h3 className="font-display font-semibold mb-4 text-lg">📚 Continue Learning</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {modules.filter(m => m.progress !== undefined && m.progress < 100).slice(0, 3).map(m => (
              <Link key={m.id} to={`/learn/${m.id}`} className="card hover:shadow-lg transition-all flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${m.color} flex items-center justify-center text-2xl flex-shrink-0`}>{m.icon}</div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm truncate">{m.title}</p>
                  <div className="progress-bar mt-1.5">
                    <div className="progress-fill" style={{ width: `${m.progress}%` }} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
