import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-16 bg-gray-50 dark:bg-gray-950">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center px-4">
        <div className="text-8xl mb-6">🌸</div>
        <h1 className="text-4xl font-display font-bold mb-2 gradient-text">404</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">Oops! This page seems to have wandered off.</p>
        <Link to="/" className="btn-primary inline-flex items-center gap-2">
          <Home size={18} /> Back to Home
        </Link>
      </motion.div>
    </div>
  )
}
