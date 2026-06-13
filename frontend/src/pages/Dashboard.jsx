import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, Activity, FileText, AlertTriangle, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { recordsAPI, remindersAPI } from '../services/api'
import useAuthStore from '../store/authStore'
import useAppStore from '../store/appStore'
import HealthMetricCard from '../components/HealthMetricCard'
import { DashboardSkeleton } from '../components/LoadingSkeleton'

// MongoDB returns native arrays; safely handles both array and JSON-string
const safeArray = (val) => {
  if (Array.isArray(val)) return val
  if (typeof val === 'string') { try { return JSON.parse(val) } catch { return [] } }
  return []
}


export default function Dashboard() {
  const { user } = useAuthStore()
  const { setEmergencyAlert } = useAppStore()
  const [profile, setProfile] = useState(null)
  const [reminders, setReminders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, remindersRes] = await Promise.all([
          recordsAPI.getProfile(),
          remindersAPI.getToday()
        ])
        setProfile(profileRes.data)
        setReminders(remindersRes.data)
      } catch (error) {
        console.error('Error fetching dashboard data:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) return <DashboardSkeleton />

  const latestCheck = profile?.symptom_history?.[0]
  if (latestCheck && latestCheck.risk_level === 'Critical' && !sessionStorage.getItem('alertShown')) {
    setEmergencyAlert(latestCheck)
    sessionStorage.setItem('alertShown', 'true')
  }

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-center shadow-lg relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="relative z-10 text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Welcome back, {user?.full_name}! 👋</h2>
          <p className="text-primary-100 max-w-xl">
            Keep track of your health, check symptoms, and manage your medical records all in one place.
          </p>
        </div>
        <div className="mt-6 md:mt-0 relative z-10">
          <Link to="/symptoms" className="bg-white text-primary-600 px-6 py-3 rounded-xl font-bold hover:bg-slate-100 transition-colors shadow-lg flex items-center gap-2">
            <Activity size={20} /> New Symptom Check
          </Link>
        </div>
      </motion.div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <HealthMetricCard 
          title="Total Checks" 
          value={profile?.symptom_history?.length || 0} 
          icon={Activity} 
          colorClass="bg-blue-500" 
          trend="down"
        />
        <HealthMetricCard 
          title="Health Records" 
          value={profile?.health_records?.length || 0} 
          icon={FileText} 
          colorClass="bg-purple-500"
        />
        <HealthMetricCard 
          title="Active Reminders" 
          value={reminders.length} 
          icon={Clock} 
          colorClass="bg-warning-500"
        />
        <HealthMetricCard 
          title="Last Check Risk" 
          value={latestCheck?.risk_level || 'None'} 
          icon={AlertTriangle} 
          colorClass={latestCheck?.risk_level === 'High' || latestCheck?.risk_level === 'Critical' ? 'bg-danger-500' : 'bg-success-500'}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Symptom Checks */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-6"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Activity className="text-primary-400" /> Recent Symptom Checks
            </h3>
            <Link to="/symptoms" className="text-sm text-primary-400 hover:text-primary-300 flex items-center gap-1">
              View All <ArrowRight size={14} />
            </Link>
          </div>
          
          <div className="space-y-4">
            {profile?.symptom_history?.length > 0 ? (
              profile.symptom_history.slice(0, 4).map(check => {
                const symptomsList = safeArray(check.symptoms).join(', ')
                return (
                  <div key={check.id} className="bg-surface-800/50 rounded-xl p-4 border border-white/5 hover:border-white/10 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <p className="font-medium text-slate-200 capitalize line-clamp-1">{symptomsList}</p>
                      <span className={`badge-${check.risk_level.toLowerCase()} shrink-0 ml-2`}>
                        {check.risk_level} Risk
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs text-slate-400">
                      <span className="flex items-center gap-1"><Calendar size={12} /> {new Date(check.created_at).toLocaleDateString()}</span>
                      <span className="text-secondary-400 font-medium">{check.specialist_recommended}</span>
                    </div>
                  </div>
                )
              })
            ) : (
              <div className="text-center py-8 text-slate-400">
                <p>No symptom checks yet.</p>
                <Link to="/symptoms" className="text-primary-400 hover:underline mt-2 inline-block">Start your first check</Link>
              </div>
            )}
          </div>
        </motion.div>

        {/* Today's Reminders */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-6"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Clock className="text-secondary-400" /> Today's Medicines
            </h3>
            <Link to="/reminders" className="text-sm text-secondary-400 hover:text-secondary-300 flex items-center gap-1">
              Manage <ArrowRight size={14} />
            </Link>
          </div>

          <div className="space-y-4">
            {reminders.length > 0 ? (
              reminders.map(reminder => (
                <div key={reminder.id} className="bg-surface-800/50 rounded-xl p-4 border border-secondary-500/20 flex items-center gap-4">
                  <div className="bg-secondary-500/20 p-3 rounded-full shrink-0">
                    <Clock size={20} className="text-secondary-400" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-slate-200">{reminder.medicine_name}</h4>
                    <p className="text-sm text-slate-400">{reminder.dosage}</p>
                  </div>
                  <div className="flex flex-wrap gap-1 justify-end max-w-[120px]">
                    {reminder.reminder_times.map((time, idx) => (
                      <span key={idx} className="bg-surface-700 text-xs px-2 py-1 rounded text-slate-300 border border-white/5">{time}</span>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-slate-400">
                <p>No active reminders for today.</p>
                <Link to="/reminders" className="text-secondary-400 hover:underline mt-2 inline-block">Add a reminder</Link>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
