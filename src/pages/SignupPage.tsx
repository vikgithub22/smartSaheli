import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { User, Mail, Lock, Users, BookOpen } from 'lucide-react'
import { useApp } from '../context/AppContext'
import toast from 'react-hot-toast'

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Enter a valid email address'),
  shgName: z.string().min(2, 'SHG name is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.enum(['learner', 'trainer', 'admin']),
})
type FormData = z.infer<typeof schema>

export default function SignupPage() {
  const navigate = useNavigate()
  const { setUser } = useApp()
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { role: 'learner' },
  })
  const role = watch('role')

  const onSubmit = (data: FormData) => {
    setUser({
      id: '1', name: data.name, email: data.email, role: data.role, shgName: data.shgName,
      progress: { completedModules: [], quizScores: {}, streak: 0, totalHours: 0, certificates: [] },
    })
    toast.success('Account created! Welcome to Smart Saheli 🌸')
    navigate('/dashboard')
  }

  const roles = [
    { id: 'learner', label: 'Learner', icon: <BookOpen size={18} />, desc: 'Take courses & quizzes' },
    { id: 'trainer', label: 'Trainer', icon: <Users size={18} />, desc: 'Train SHG members' },
    { id: 'admin', label: 'Admin', icon: <User size={18} />, desc: 'Manage the platform' },
  ] as const

  return (
    <div className="min-h-screen pt-16 flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 p-4 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card max-w-md w-full">
        <div className="text-center mb-6">
          <div className="w-14 h-14 bg-gradient-to-br from-primary-600 to-secondary-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <span className="text-2xl">🌸</span>
          </div>
          <h1 className="text-2xl font-display font-bold">Join Smart Saheli</h1>
          <p className="text-gray-500 text-sm mt-1">Start your digital empowerment journey</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Role selection */}
          <div>
            <label className="block text-sm font-medium mb-2">I am a...</label>
            <div className="grid grid-cols-3 gap-2">
              {roles.map(r => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setValue('role', r.id)}
                  className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all ${role === r.id ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400' : 'border-gray-200 dark:border-gray-700 text-gray-500'}`}
                >
                  {r.icon}
                  <span className="text-xs font-medium">{r.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">Full Name</label>
            <div className="relative">
              <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input {...register('name')} placeholder="Priya Sharma" className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400" />
            </div>
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">SHG Name</label>
            <div className="relative">
              <Users size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input {...register('shgName')} placeholder="Mahila Shakti SHG" className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400" />
            </div>
            {errors.shgName && <p className="text-red-500 text-xs mt-1">{errors.shgName.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">Email Address</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input {...register('email')} type="email" placeholder="you@example.com" className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400" />
            </div>
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">Password</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input {...register('password')} type="password" placeholder="••••••••" className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400" />
            </div>
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
          </div>

          <button type="submit" className="btn-primary w-full">Create Account</button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account? <Link to="/login" className="text-primary-600 dark:text-primary-400 font-medium">Login</Link>
        </p>
      </motion.div>
    </div>
  )
}
