import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, Shield, Phone, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react'
import { scams, safetyTips } from '../data'

export default function SafetyPage() {
  const [expanded, setExpanded] = useState<string | null>(null)

  return (
    <div className="min-h-screen pt-20 pb-16 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-12">
          <div className="inline-flex items-center gap-2 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <AlertTriangle size={16} /> Cyber Safety Awareness
          </div>
          <h1 className="text-4xl font-display font-bold mb-4">
            Stay Safe <span className="gradient-text">Online</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
            Learn about common scams, how to protect yourself, and where to get help.
          </p>
        </motion.div>

        {/* Emergency Banner */}
        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-r from-red-600 to-rose-600 text-white rounded-2xl p-5 mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-display font-bold text-lg">🚨 Been scammed? Act immediately!</p>
            <p className="text-red-100 text-sm">Report to the Cyber Crime helpline within 24 hours for best chance of recovery.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="tel:1930" className="bg-white text-red-700 font-bold px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-red-50 transition-colors">
              <Phone size={16} /> Call 1930
            </a>
            <a href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer"
              className="border border-white/40 text-white font-semibold px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-white/10 transition-colors">
              <ExternalLink size={16} /> cybercrime.gov.in
            </a>
          </div>
        </motion.div>

        {/* Common Scams */}
        <h2 className="text-2xl font-display font-bold mb-6 flex items-center gap-2">
          <AlertTriangle className="text-orange-500" size={24} /> Common Scams to Watch Out For
        </h2>
        <div className="space-y-4 mb-12">
          {scams.map((scam, i) => (
            <motion.div
              key={scam.id}
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}
              className="card overflow-hidden"
            >
              <button className="w-full flex items-center gap-4 text-left" onClick={() => setExpanded(expanded === scam.id ? null : scam.id)}>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${scam.color} flex items-center justify-center text-2xl flex-shrink-0`}>
                  {scam.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-display font-semibold text-lg">{scam.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-1">{scam.description}</p>
                </div>
                {expanded === scam.id ? <ChevronUp className="text-gray-400 flex-shrink-0" /> : <ChevronDown className="text-gray-400 flex-shrink-0" />}
              </button>

              {expanded === scam.id && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                  <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">{scam.description}</p>
                  <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-3 mb-3">
                    <p className="text-sm font-semibold text-red-700 dark:text-red-400">⚠️ {scam.warning}</p>
                  </div>
                  <h4 className="text-sm font-semibold mb-2 text-green-700 dark:text-green-400">✅ How to protect yourself:</h4>
                  <ul className="space-y-1">
                    {scam.howToAvoid.map((tip, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                        <Shield size={12} className="text-green-500 flex-shrink-0" /> {tip}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Safety Tips */}
        <h2 className="text-2xl font-display font-bold mb-6 flex items-center gap-2">
          <Shield className="text-green-500" size={24} /> Daily Safety Tips
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {safetyTips.map((tip, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              className="card hover:shadow-md transition-shadow"
            >
              <div className="text-3xl mb-3">{tip.icon}</div>
              <h3 className="font-semibold mb-2">{tip.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{tip.tip}</p>
            </motion.div>
          ))}
        </div>

        {/* Helplines */}
        <h2 className="text-2xl font-display font-bold mb-6">📞 Important Helpline Numbers</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Cyber Crime', number: '1930', color: 'from-red-500 to-rose-600', icon: '🚨' },
            { label: 'Women Helpline', number: '1091', color: 'from-pink-500 to-secondary-600', icon: '👩' },
            { label: 'Police', number: '100', color: 'from-blue-500 to-indigo-600', icon: '👮' },
            { label: 'NCW Helpline', number: '7827170170', color: 'from-purple-500 to-violet-600', icon: '⚖️' },
          ].map((h, i) => (
            <motion.a
              key={i}
              href={`tel:${h.number}`}
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.08 }}
              whileHover={{ scale: 1.04 }}
              className={`bg-gradient-to-br ${h.color} text-white rounded-2xl p-4 text-center shadow-lg`}
            >
              <div className="text-3xl mb-2">{h.icon}</div>
              <div className="font-display font-bold text-xl">{h.number}</div>
              <div className="text-xs text-white/80 mt-1">{h.label}</div>
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  )
}
