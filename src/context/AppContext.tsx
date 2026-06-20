import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Role = 'learner' | 'trainer' | 'admin'

interface User {
  id: string
  name: string
  email: string
  phone?: string
  role: Role
  avatar?: string
  shgName?: string
  progress: {
    completedModules: number[]
    quizScores: Record<string, number>
    streak: number
    totalHours: number
    certificates: string[]
  }
}

interface AppContextType {
  theme: 'light' | 'dark'
  toggleTheme: () => void
  fontSize: 'normal' | 'large'
  toggleFontSize: () => void
  user: User | null
  setUser: (user: User | null) => void
  isAuthenticated: boolean
  logout: () => void
  bookmarks: string[]
  toggleBookmark: (id: string) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

const DEMO_USER: User = {
  id: '1',
  name: 'Priya Sharma',
  email: 'priya@example.com',
  phone: '+91 98765 43210',
  role: 'learner',
  shgName: 'Mahila Shakti SHG',
  progress: {
    completedModules: [1, 2],
    quizScores: { 'otp-fraud': 85, 'password-safety': 90 },
    streak: 7,
    totalHours: 12.5,
    certificates: ['Smartphone Basics'],
  },
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme')
    return (saved as 'light' | 'dark') || 'light'
  })
  const [fontSize, setFontSize] = useState<'normal' | 'large'>('normal')
  const [user, setUser] = useState<User | null>(DEMO_USER)
  const [bookmarks, setBookmarks] = useState<string[]>([])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.classList.toggle('text-lg', fontSize === 'large')
  }, [fontSize])

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light')
  const toggleFontSize = () => setFontSize(f => f === 'normal' ? 'large' : 'normal')
  const logout = () => setUser(null)

  const toggleBookmark = (id: string) => {
    setBookmarks(prev =>
      prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id]
    )
  }

  return (
    <AppContext.Provider value={{
      theme, toggleTheme, fontSize, toggleFontSize,
      user, setUser, isAuthenticated: !!user,
      logout, bookmarks, toggleBookmark,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used within AppProvider')
  return context
}
