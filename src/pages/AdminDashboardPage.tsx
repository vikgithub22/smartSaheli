import React from 'react'
import { motion } from 'framer-motion'
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts'
import { Users, BookOpen, TrendingUp, MapPin, Award, AlertCircle } from 'lucide-react'

const activeUsersData = [
  { month: 'Jan', users: 1200 }, { month: 'Feb', users: 1800 }, { month: 'Mar', users: 2400 },
  { month: 'Apr', users: 3100 }, { month: 'May', users: 4200 }, { month: 'Jun', users: 5600 },
]

const completionData = [
  { module: 'Smartphone', rate: 92 }, { module: 'Internet', rate: 85 }, { module: 'Social Media', rate: 78 },
  { module: 'Payments', rate: 65 }, { module: 'Cyber Security', rate: 58 }, { module: 'Shopping', rate: 71 },
]

const regionalData = [
  { name: 'Maharashtra', value: 2400 }, { name: 'Uttar Pradesh', value: 1800 },
  { name: 'Tamil Nadu', value: 1500 }, { name: 'West Bengal', value: 1200 }, { name: 'Others', value: 3100 },
]

const COLORS = ['#7C3AED', '#EC4899', '#06B6D4', '#10B981', '#F59E0B']

export default function AdminDashboardPage() {
  const stats = [
    { icon: <Users size={20} />, label: 'Total Users', value: '10,247', change: '+12%', color: 'from-purple-500 to-violet-600' },
    { icon: <BookOpen size={20} />, label: 'Active Courses', value: '52', change: '+4', color: 'from-blue-500 to-indigo-600' },
    { icon: <TrendingUp size={20} />, label: 'Avg. Completion', value: '74%', change: '+8%', color: 'from-green-500 to-emerald-600' },
    { icon: <MapPin size={20} />, label: 'SHGs Connected', value: '512', change: '+23', color: 'from-pink-500 to-rose-600' },
  ]

  return (
    <div className="min-h-screen pt-20 pb-16 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="py-8">
          <h1 className="text-3xl font-display font-bold mb-1">Admin Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Platform-wide analytics and management</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="card">
              <div className="flex justify-between items-start mb-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white`}>{s.icon}</div>
                <span className="text-xs font-semibold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded-full">{s.change}</span>
              </div>
              <div className="text-2xl font-display font-bold">{s.value}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Active users trend */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card">
            <h3 className="font-display font-semibold mb-4">📈 Active Users Growth</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={activeUsersData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Line type="monotone" dataKey="users" stroke="#7C3AED" strokeWidth={3} dot={{ fill: '#7C3AED', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Module completion */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="card">
            <h3 className="font-display font-semibold mb-4">✅ Course Completion Rates</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={completionData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" tick={{ fontSize: 12 }} domain={[0, 100]} />
                <YAxis dataKey="module" type="category" tick={{ fontSize: 11 }} width={90} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="rate" fill="#EC4899" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Regional participation */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card">
            <h3 className="font-display font-semibold mb-4">🗺️ Regional Participation</h3>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={regionalData} cx="50%" cy="50%" innerRadius={40} outerRadius={70} paddingAngle={3} dataKey="value">
                  {regionalData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-1 mt-2 text-xs">
              {regionalData.map((d, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ background: COLORS[i] }} />
                  {d.name}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent activity / reports */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="card lg:col-span-2">
            <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
              <AlertCircle size={18} className="text-orange-500" /> Recent Reports
            </h3>
            <div className="space-y-3">
              {[
                { text: '512 SHGs onboarded this quarter', type: 'success', time: '2h ago' },
                { text: 'Cyber Security module completion below target (58%)', type: 'warning', time: '5h ago' },
                { text: 'New trainer applications: 23 pending review', type: 'info', time: '1d ago' },
                { text: 'Server uptime: 99.8% this month', type: 'success', time: '1d ago' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${item.type === 'success' ? 'bg-green-500' : item.type === 'warning' ? 'bg-orange-500' : 'bg-blue-500'}`} />
                    <span className="text-sm">{item.text}</span>
                  </div>
                  <span className="text-xs text-gray-400">{item.time}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
