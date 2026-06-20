import React, { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AppProvider } from './context/AppContext'
import { ErrorBoundary } from './components/ui/ErrorBoundary'
import { PageLoader } from './components/ui/Loaders'
import MainLayout from './components/layout/MainLayout'

const HomePage = lazy(() => import('./pages/HomePage'))
const LearnPage = lazy(() => import('./pages/LearnPage'))
const ModuleDetailPage = lazy(() => import('./pages/ModuleDetailPage'))
const QuizPage = lazy(() => import('./pages/QuizPage'))
const SafetyPage = lazy(() => import('./pages/SafetyPage'))
const CommunityPage = lazy(() => import('./pages/CommunityPage'))
const ResourcesPage = lazy(() => import('./pages/ResourcesPage'))
const DashboardPage = lazy(() => import('./pages/DashboardPage'))
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage'))
const CertificatePage = lazy(() => import('./pages/CertificatePage'))
const LoginPage = lazy(() => import('./pages/LoginPage'))
const SignupPage = lazy(() => import('./pages/SignupPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <Toaster
          position="top-center"
          toastOptions={{
            style: { borderRadius: '12px', background: '#1f2937', color: '#fff', fontSize: '14px' },
          }}
        />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/learn" element={<LearnPage />} />
              <Route path="/learn/:id" element={<ModuleDetailPage />} />
              <Route path="/quiz" element={<QuizPage />} />
              <Route path="/safety" element={<SafetyPage />} />
              <Route path="/community" element={<CommunityPage />} />
              <Route path="/resources" element={<ResourcesPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/admin" element={<AdminDashboardPage />} />
              <Route path="/certificate" element={<CertificatePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Suspense>
      </AppProvider>
    </ErrorBoundary>
  )
}
