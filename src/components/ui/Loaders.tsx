import React from 'react'

export function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-primary-200 dark:border-primary-900 border-t-primary-600 rounded-full animate-spin" />
        <p className="text-gray-500 dark:text-gray-400 text-sm">Loading...</p>
      </div>
    </div>
  )
}

export function CardSkeleton() {
  return (
    <div className="card animate-pulse">
      <div className="h-32 bg-gray-200 dark:bg-gray-800 rounded-xl mb-4" />
      <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-3/4 mb-2" />
      <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded w-full mb-1" />
      <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded w-5/6" />
    </div>
  )
}
