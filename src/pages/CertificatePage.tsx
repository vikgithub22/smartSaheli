import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import { Download, Printer, Award } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function CertificatePage() {
  const { user } = useApp()
  const certRef = useRef<HTMLDivElement>(null)

  const handlePrint = () => window.print()

  return (
    <div className="min-h-screen pt-20 pb-16 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-8">
          <h1 className="text-3xl font-display font-bold mb-2">Your Certificate 🎓</h1>
          <p className="text-gray-600 dark:text-gray-400">Congratulations on completing the module!</p>
        </motion.div>

        {/* Certificate */}
        <motion.div
          ref={certRef}
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-2 mb-6"
        >
          <div className="border-4 border-double border-primary-300 dark:border-primary-700 rounded-xl p-8 md:p-12 text-center bg-gradient-to-br from-primary-50/50 via-white to-secondary-50/50 dark:from-primary-900/10 dark:via-gray-900 dark:to-secondary-900/10">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full flex items-center justify-center shadow-lg">
                <Award size={32} className="text-white" />
              </div>
            </div>
            <p className="text-sm tracking-widest text-gray-500 uppercase mb-2">Certificate of Completion</p>
            <h2 className="text-2xl md:text-3xl font-display font-bold gradient-text mb-6">Smart Saheli</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-2">This certifies that</p>
            <p className="text-3xl md:text-4xl font-display font-bold mb-2 text-gray-900 dark:text-white" style={{ fontFamily: 'cursive' }}>
              {user?.name}
            </p>
            <p className="text-sm text-gray-500 mb-6">{user?.shgName}</p>
            <p className="text-gray-600 dark:text-gray-400 mb-2">has successfully completed the course</p>
            <p className="text-xl md:text-2xl font-display font-semibold mb-6 text-primary-700 dark:text-primary-400">
              Smartphone Basics
            </p>
            <div className="flex justify-center items-center gap-12 mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
              <div className="text-center">
                <p className="font-display italic text-lg border-b-2 border-gray-300 dark:border-gray-600 pb-1 px-4">Smart Saheli Team</p>
                <p className="text-xs text-gray-500 mt-1">Authorized Signature</p>
              </div>
              <div className="text-center">
                <p className="font-semibold text-sm">{new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                <p className="text-xs text-gray-500 mt-1">Date of Completion</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Actions */}
        <div className="flex gap-4 justify-center">
          <button onClick={handlePrint} className="btn-secondary flex items-center gap-2">
            <Printer size={18} /> Print
          </button>
          <button onClick={handlePrint} className="btn-primary flex items-center gap-2">
            <Download size={18} /> Download PDF
          </button>
        </div>
      </div>
    </div>
  )
}
