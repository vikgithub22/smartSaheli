import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, CheckCircle, Circle, Clock, BookOpen, Award, Play } from 'lucide-react'
import { modules } from '../data'
import toast from 'react-hot-toast'

export default function ModuleDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const mod = modules.find(m => m.id === Number(id))
  const [completedTopics, setCompletedTopics] = useState<number[]>(
    mod?.progress === 100 ? mod.topics.map((_, i) => i) : []
  )

  if (!mod) return (
    <div className="min-h-screen flex items-center justify-center pt-16">
      <div className="text-center">
        <div className="text-6xl mb-4">😕</div>
        <h2 className="text-2xl font-bold mb-2">Module not found</h2>
        <Link to="/learn" className="btn-primary">Back to Learn</Link>
      </div>
    </div>
  )

  const toggleTopic = (i: number) => {
    setCompletedTopics(prev =>
      prev.includes(i) ? prev.filter(t => t !== i) : [...prev, i]
    )
  }

  const progress = Math.round((completedTopics.length / mod.topics.length) * 100)

  const handleComplete = () => {
    toast.success('🎉 Module completed! Certificate ready.', { duration: 4000 })
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen pt-20 pb-16 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/learn" className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 mb-6 mt-6">
          <ArrowLeft size={16} /> Back to Modules
        </Link>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card mb-6">
          <div className="flex gap-6 items-start">
            <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${mod.color} flex items-center justify-center text-4xl flex-shrink-0`}>
              {mod.icon}
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="badge bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400">{mod.level}</span>
                <span className="flex items-center gap-1 text-xs text-gray-500"><Clock size={12}/> {mod.duration}</span>
                <span className="flex items-center gap-1 text-xs text-gray-500"><BookOpen size={12}/> {mod.lessons} lessons</span>
              </div>
              <h1 className="text-2xl font-display font-bold mb-2">{mod.title}</h1>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{mod.description}</p>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600 dark:text-gray-400">Progress</span>
              <span className="font-medium">{progress}%</span>
            </div>
            <div className="progress-bar">
              <motion.div className="progress-fill" initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.8 }} />
            </div>
          </div>
        </motion.div>

        {/* Topics */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card mb-6">
          <h2 className="text-xl font-display font-semibold mb-4">📚 Topics in this Module</h2>
          <div className="space-y-3">
            {mod.topics.map((topic, i) => (
              <div
                key={i}
                onClick={() => toggleTopic(i)}
                className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${
                  completedTopics.includes(i)
                    ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                    : 'bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-primary-300'
                }`}
              >
                {completedTopics.includes(i)
                  ? <CheckCircle size={20} className="text-green-500 flex-shrink-0" />
                  : <Circle size={20} className="text-gray-400 flex-shrink-0" />
                }
                <span className="flex items-center gap-2 flex-1 text-sm font-medium">
                  <Play size={12} className="text-primary-500" /> {topic}
                </span>
                {completedTopics.includes(i) && (
                  <span className="text-xs text-green-600 dark:text-green-400 font-medium">Done</span>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Action */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex gap-4">
          <button
            onClick={handleComplete}
            disabled={progress < 100}
            className={`flex-1 btn-primary flex items-center justify-center gap-2 ${progress < 100 ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <Award size={18} /> Complete & Earn Certificate
          </button>
          <Link to="/quiz" className="btn-secondary flex items-center gap-2 px-6">
            Take Quiz
          </Link>
        </motion.div>

        {progress < 100 && (
          <p className="text-center text-sm text-gray-500 mt-3">
            Mark all {mod.topics.length - completedTopics.length} remaining topics as done to unlock the certificate.
          </p>
        )}
      </div>
    </div>
  )
}
