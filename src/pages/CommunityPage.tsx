import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, MessageCircle, Send, Award, Search } from 'lucide-react'
import { communityPosts as initialPosts } from '../data'

export default function CommunityPage() {
  const [posts, setPosts] = useState(initialPosts)
  const [newPost, setNewPost] = useState('')
  const [filterTag, setFilterTag] = useState<string | null>(null)

  const allTags = Array.from(new Set(initialPosts.flatMap(p => p.tags)))

  const toggleLike = (id: string) => {
    setPosts(prev => prev.map(p =>
      p.id === id ? { ...p, isLiked: !p.isLiked, likes: p.isLiked ? p.likes - 1 : p.likes + 1 } : p
    ))
  }

  const handlePost = () => {
    if (!newPost.trim()) return
    const post = {
      id: String(Date.now()),
      author: 'Priya Sharma',
      avatar: 'PS',
      shg: 'Mahila Shakti SHG',
      content: newPost,
      likes: 0,
      comments: 0,
      tags: ['New Post'],
      time: 'Just now',
      isLiked: false,
    }
    setPosts([post, ...posts])
    setNewPost('')
  }

  const filtered = filterTag ? posts.filter(p => p.tags.includes(filterTag)) : posts

  return (
    <div className="min-h-screen pt-20 pb-16 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-12">
          <h1 className="text-4xl font-display font-bold mb-4">
            SHG <span className="gradient-text">Community</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-300">Share experiences, ask questions, celebrate wins together.</p>
        </motion.div>

        {/* Compose */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card mb-6">
          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
              PS
            </div>
            <div className="flex-1">
              <textarea
                value={newPost}
                onChange={e => setNewPost(e.target.value)}
                placeholder="Share your experience or ask a question..."
                className="w-full p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary-400"
                rows={3}
              />
              <div className="flex justify-end mt-2">
                <button onClick={handlePost} className="btn-primary text-sm flex items-center gap-2 py-2 px-4">
                  <Send size={14} /> Post
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tag filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setFilterTag(null)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${!filterTag ? 'bg-primary-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700'}`}
          >
            All Posts
          </button>
          {allTags.map(tag => (
            <button
              key={tag}
              onClick={() => setFilterTag(tag)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${filterTag === tag ? 'bg-primary-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700'}`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Feed */}
        <div className="space-y-4">
          {filtered.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              className="card"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {post.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-sm">{post.author}</span>
                    {post.tags.includes('Success Story') && <Award size={14} className="text-yellow-500" />}
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{post.shg} · {post.time}</p>
                </div>
              </div>

              <p className="text-sm text-gray-700 dark:text-gray-300 mb-3 leading-relaxed">{post.content}</p>

              <div className="flex flex-wrap gap-2 mb-3">
                {post.tags.map(tag => (
                  <span key={tag} className="badge bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400 text-xs">{tag}</span>
                ))}
              </div>

              <div className="flex items-center gap-6 pt-3 border-t border-gray-100 dark:border-gray-800">
                <button onClick={() => toggleLike(post.id)} className={`flex items-center gap-1.5 text-sm transition-colors ${post.isLiked ? 'text-red-500' : 'text-gray-500 dark:text-gray-400 hover:text-red-500'}`}>
                  <Heart size={16} className={post.isLiked ? 'fill-red-500' : ''} /> {post.likes}
                </button>
                <button className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-primary-500 transition-colors">
                  <MessageCircle size={16} /> {post.comments}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
