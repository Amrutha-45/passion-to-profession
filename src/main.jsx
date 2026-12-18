import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { LoadingSpinner } from './components/UI'
import { AppProvider, useApp } from './context/AppContext'
import DashboardLayout from './layouts/DashboardLayout'
import DashboardPage from './pages/DashboardPage'
import JobsPortalPage from './pages/JobsPortalPage'
import KnowPassionPage from './pages/KnowPassionPage'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import ProfilePage from './pages/ProfilePage'
import './styles/app.css'

function ProtectedRoute({ children }) {
  const { user, ready } = useApp()
  if (!ready) return <LoadingSpinner label="Loading your account…" />
  if (!user) return <Navigate to="/login" replace />
  return <DashboardLayout>{children}</DashboardLayout>
}

function AppRoutes() {
  const { user, ready } = useApp()
  if (!ready) return <LoadingSpinner label="Loading Passion to Profession…" />

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route
        path="/login"
        element={user ? <Navigate to="/dashboard" replace /> : <LoginPage />}
      />
      <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
      <Route path="/passion" element={<ProtectedRoute><KnowPassionPage /></ProtectedRoute>} />
      <Route path="/jobs" element={<ProtectedRoute><JobsPortalPage /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AppProvider>
      <AppRoutes />
    </AppProvider>
  </BrowserRouter>
)
