import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useAuthStore from './store/authStore'
import useAppStore from './store/appStore'

import LoginPage from './pages/LoginPage'
import Dashboard from './pages/Dashboard'
import SymptomChecker from './pages/SymptomChecker'
import VoicePage from './pages/VoicePage'
import HealthRecords from './pages/HealthRecords'
import MedicineReminder from './pages/MedicineReminder'
import PrescriptionReader from './pages/PrescriptionReader'
import Chatbot from './pages/Chatbot'
import AdminDashboard from './pages/AdminDashboard'
import NotFound from './pages/NotFound'

import Sidebar from './components/Sidebar'
import Header from './components/Header'
import EmergencyAlert from './components/EmergencyAlert'

function ProtectedRoute({ children, adminOnly = false }) {
  const { isAuthenticated, user, isLoading } = useAuthStore()
  if (isLoading) return <div className="flex h-screen items-center justify-center text-primary-500">Loading...</div>
  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (adminOnly && user?.role !== 'admin') return <Navigate to="/dashboard" replace />
  return children
}

function AppLayout({ children }) {
  const { sidebarCollapsed } = useAppStore()
  const { emergencyAlert, clearEmergencyAlert } = useAppStore()
  
  return (
    <div className="flex h-screen bg-surface-900 overflow-hidden text-slate-200">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden transition-all duration-300">
        <Header />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 pb-20 md:pb-6 relative z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={window.location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      {emergencyAlert && <EmergencyAlert alert={emergencyAlert} onDismiss={clearEmergencyAlert} />}
    </div>
  )
}

export default function App() {
  const { fetchMe, isAuthenticated, token } = useAuthStore()
  
  useEffect(() => {
    if (token) {
      fetchMe()
    }
  }, [token, fetchMe])
  
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: '#1e293b', color: '#f1f5f9', border: '1px solid rgba(255,255,255,0.1)' },
          success: { iconTheme: { primary: '#10b981', secondary: '#fff' } },
          error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
        }}
      />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        
        <Route path="/dashboard" element={<ProtectedRoute><AppLayout><Dashboard /></AppLayout></ProtectedRoute>} />
        <Route path="/symptoms" element={<ProtectedRoute><AppLayout><SymptomChecker /></AppLayout></ProtectedRoute>} />
        <Route path="/voice" element={<ProtectedRoute><AppLayout><VoicePage /></AppLayout></ProtectedRoute>} />
        <Route path="/records" element={<ProtectedRoute><AppLayout><HealthRecords /></AppLayout></ProtectedRoute>} />
        <Route path="/reminders" element={<ProtectedRoute><AppLayout><MedicineReminder /></AppLayout></ProtectedRoute>} />
        <Route path="/prescriptions" element={<ProtectedRoute><AppLayout><PrescriptionReader /></AppLayout></ProtectedRoute>} />
        <Route path="/chatbot" element={<ProtectedRoute><AppLayout><Chatbot /></AppLayout></ProtectedRoute>} />
        
        <Route path="/admin" element={<ProtectedRoute adminOnly><AppLayout><AdminDashboard /></AppLayout></ProtectedRoute>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
