import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, Download, Bookmark, FileText, Video, Image as ImageIcon, BookOpenCheck } from 'lucide-react'
import { resources } from '../data'
import { useApp } from '../context/AppContext'
import toast from 'react-hot-toast'

const typeIcons: Record<string, React.ReactNode> = {
  video: <Video size={16} />,
  pdf: <FileText size={16} />,
  infographic: <ImageIcon size={16} />,
  guide: <BookOpenCheck size={16} />,
}

const typeColors: Record<string, string> = {
  video: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  pdf: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  infographic: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  guide: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
}

export default function ResourcesPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [type, setType] = useState('all')
  const { bookmarks, toggleBookmark } = useApp()

  const categories = useMemo(() => ['all', ...Array.from(new Set(resources.map(r => r.category)))], [])
  const types = ['all', 'video', 'pdf', 'infographic', 'guide']

  const filtered = resources.filter(r => {
    const matchesSearch = r.title.toLowerCase().includes(search.toLowerCase()) || r.description.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = category === 'all' || r.category === category
    const matchesType = type === 'all' || r.type === type
    return matchesSearch && matchesCategory && matchesType
  })

  const handleDownload = (title: string) => {
    toast.success(`Downloading "${title}"...`)
  }

  return (
    <div className="min-h-screen pt-20 pb-16 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-12">
          <h1 className="text-4xl font-display font-bold mb-4">
            Resource <span className="gradient-text">Library</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-300">Videos, PDFs, infographics, and training material — all in one place.</p>
        </motion.div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search resources..."
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-400 text-sm"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${category === c ? 'bg-primary-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700'}`}
              >
                {c === 'all' ? 'All Categories' : c}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mb-8">
          {types.map(t => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-all ${type === t ? 'bg-secondary-500 text-white' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700'}`}
            >
              {t === 'all' ? 'All Types' : t}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-gray-500">No resources found. Try a different search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((r, i) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="card hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className={`badge ${typeColors[r.type]} flex items-center gap-1`}>
                    {typeIcons[r.type]} {r.type}
                  </span>
                  <button onClick={() => toggleBookmark(r.id)} className="text-gray-400 hover:text-primary-500 transition-colors">
                    <Bookmark size={18} className={bookmarks.includes(r.id) ? 'fill-primary-500 text-primary-500' : ''} />
                  </button>
                </div>
                <h3 className="font-display font-semibold mb-1">{r.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{r.description}</p>
                <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-3">
                  <span>{r.category}</span>
                  {r.size && <><span>·</span><span>{r.size}</span></>}
                  {r.duration && <><span>·</span><span>{r.duration}</span></>}
                </div>
                <div className="flex flex-wrap gap-1 mb-4">
                  {r.language.map(l => (
                    <span key={l} className="text-xs px-2 py-0.5 bg-gray-100 dark:bg-gray-800 rounded-full text-gray-600 dark:text-gray-400">{l}</span>
                  ))}
                </div>
                <button onClick={() => handleDownload(r.title)} className="btn-primary w-full text-sm flex items-center justify-center gap-2 py-2">
                  <Download size={14} /> Download
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
