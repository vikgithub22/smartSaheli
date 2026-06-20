import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Clock, BookOpen, ChevronRight, Filter } from 'lucide-react'
import { modules } from '../data'
import { Link } from 'react-router-dom'

type Level = 'all' | 'beginner' | 'intermediate' | 'advanced'

const levelColors: Record<string, string> = {
  beginner: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  intermediate: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  advanced: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
}

export default function LearnPage() {
  const [filter, setFilter] = useState<Level>('all')

  const filtered = filter === 'all' ? modules : modules.filter(m => m.level === filter)

  return (
    <div className="min-h-screen pt-20 pb-16 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-12">
          <h1 className="text-4xl font-display font-bold mb-4">
            Learning <span className="gradient-text">Modules</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
            Choose a module and learn at your own pace. All content is available in multiple Indian languages.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex items-center gap-3 mb-8 flex-wrap">
          <Filter size={18} className="text-gray-500" />
          {(['all', 'beginner', 'intermediate', 'advanced'] as Level[]).map(level => (
            <button
              key={level}
              onClick={() => setFilter(level)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filter === level
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-primary-400'
              }`}
            >
              {level.charAt(0).toUpperCase() + level.slice(1)}
            </button>
          ))}
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((mod, i) => (
            <motion.div
              key={mod.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -4 }}
              className="card hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              {/* Thumbnail */}
              <div className={`h-32 rounded-xl bg-gradient-to-br ${mod.color} flex items-center justify-center mb-4 text-5xl shadow-inner`}>
                {mod.icon}
              </div>

              {/* Meta */}
              <div className="flex items-center gap-2 mb-2">
                <span className={`badge ${levelColors[mod.level]}`}>{mod.level}</span>
                <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                  <Clock size={12} /> {mod.duration}
                </span>
                <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                  <BookOpen size={12} /> {mod.lessons} lessons
                </span>
              </div>

              <h3 className="text-lg font-display font-semibold mb-1">{mod.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 flex-1">{mod.description}</p>

              {/* Progress */}
              {mod.progress !== undefined && mod.progress > 0 && (
                <div className="mb-4">
                  <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
                    <span>Progress</span><span>{mod.progress}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${mod.progress}%` }} />
                  </div>
                </div>
              )}

              <Link
                to={`/learn/${mod.id}`}
                className={`btn-primary text-center text-sm flex items-center justify-center gap-2 ${mod.progress === 100 ? 'opacity-70' : ''}`}
              >
                {mod.progress === 100 ? '✅ Completed' : mod.progress && mod.progress > 0 ? 'Continue' : 'Start Module'}
                {mod.progress !== 100 && <ChevronRight size={16} />}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
