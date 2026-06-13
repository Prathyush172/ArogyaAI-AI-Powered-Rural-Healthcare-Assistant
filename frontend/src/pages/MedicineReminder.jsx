import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, Plus, Clock, Pill, Check, X, Calendar } from 'lucide-react'
import toast from 'react-hot-toast'
import { remindersAPI } from '../services/api'
import useAppStore from '../store/appStore'

// MongoDB returns native arrays; this safely handles both array and JSON-string
const safeArray = (val) => {
  if (Array.isArray(val)) return val
  if (typeof val === 'string') { try { return JSON.parse(val) } catch { return [] } }
  return []
}


export default function MedicineReminder() {
  const [reminders, setReminders] = useState([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { setActiveReminders } = useAppStore()
  
  const [formData, setFormData] = useState({ 
    medicine_name: '', dosage: '', frequency: 'Daily', 
    reminder_times: ['09:00'], start_date: new Date().toISOString().split('T')[0]
  })

  const fetchReminders = async () => {
    try {
      const res = await remindersAPI.getAll()
      setReminders(res.data)
      const active = res.data.filter(r => r.is_active)
      setActiveReminders(active)
    } catch (error) {
      toast.error('Failed to load reminders')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchReminders() }, [])

  const handleToggle = async (id) => {
    try {
      await remindersAPI.toggle(id)
      fetchReminders()
      toast.success('Reminder status updated')
    } catch {
      toast.error('Failed to update status')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this reminder?')) return
    try {
      await remindersAPI.delete(id)
      fetchReminders()
      toast.success('Reminder deleted')
    } catch {
      toast.error('Failed to delete')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await remindersAPI.create(formData)
      toast.success('Reminder added')
      setIsModalOpen(false)
      fetchReminders()
      setFormData({ medicine_name: '', dosage: '', frequency: 'Daily', reminder_times: ['09:00'], start_date: new Date().toISOString().split('T')[0] })
    } catch {
      toast.error('Failed to add reminder')
    }
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center bg-gradient-to-r from-secondary-600/20 to-primary-600/20 p-6 rounded-2xl border border-secondary-500/20">
        <div className="flex items-center gap-4">
          <div className="bg-secondary-500 p-3 rounded-xl shadow-lg shadow-secondary-500/30">
            <Bell size={32} className="text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Medicine Reminders</h2>
            <p className="text-secondary-200">Never miss a dose again</p>
          </div>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="btn-primary bg-gradient-to-r from-secondary-500 to-secondary-600 shadow-secondary-500/20">
          <Plus size={20} /> Add Medicine
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? <p>Loading...</p> : 
          reminders.map(reminder => (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} key={reminder.id} 
              className={`glass-card p-5 border ${reminder.is_active ? 'border-secondary-500/30' : 'border-white/5 opacity-70'}`}>
              
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${reminder.is_active ? 'bg-secondary-500/20 text-secondary-400' : 'bg-surface-800 text-slate-500'}`}>
                    <Pill size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg">{reminder.medicine_name}</h3>
                    <p className="text-slate-400 text-sm">{reminder.dosage} • {reminder.frequency}</p>
                  </div>
                </div>
              </div>

              <div className="bg-surface-900/50 rounded-lg p-3 mb-4 flex flex-wrap gap-2 border border-white/5">
                {safeArray(reminder.reminder_times).map((time, i) => (

                  <span key={i} className="flex items-center gap-1 text-sm bg-surface-800 px-2 py-1 rounded text-slate-300 border border-white/10">
                    <Clock size={14} className="text-primary-400" /> {time}
                  </span>
                ))}
              </div>

              <div className="flex gap-2 mt-auto pt-4 border-t border-white/5">
                <button 
                  onClick={() => handleToggle(reminder.id)}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2
                    ${reminder.is_active ? 'bg-surface-800 text-slate-300 hover:bg-surface-700' : 'bg-secondary-500/20 text-secondary-300 hover:bg-secondary-500/30'}`}
                >
                  {reminder.is_active ? <X size={16} /> : <Check size={16} />} 
                  {reminder.is_active ? 'Pause' : 'Resume'}
                </button>
                <button onClick={() => handleDelete(reminder.id)} className="btn-ghost text-danger-400 hover:text-danger-300 hover:bg-danger-500/10 p-2">
                  <X size={20} />
                </button>
              </div>
            </motion.div>
          ))
        }
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="relative bg-surface-900 border border-white/10 rounded-2xl p-6 w-full max-w-md shadow-2xl">
              <h2 className="text-xl font-bold text-white mb-6">Add Reminder</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div><label className="text-sm text-slate-400">Medicine Name</label><input required className="input-field" value={formData.medicine_name} onChange={e=>setFormData({...formData, medicine_name: e.target.value})} /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="text-sm text-slate-400">Dosage</label><input required className="input-field" placeholder="e.g. 1 Tablet" value={formData.dosage} onChange={e=>setFormData({...formData, dosage: e.target.value})} /></div>
                  <div><label className="text-sm text-slate-400">Frequency</label>
                    <select className="input-field" value={formData.frequency} onChange={e=>setFormData({...formData, frequency: e.target.value})}>
                      <option>Daily</option><option>Twice Daily</option><option>Weekly</option><option>As Needed</option>
                    </select>
                  </div>
                </div>
                <div><label className="text-sm text-slate-400">Time (HH:MM)</label>
                  <input type="time" required className="input-field" value={formData.reminder_times[0]} onChange={e=>setFormData({...formData, reminder_times: [e.target.value]})} />
                </div>
                <div><label className="text-sm text-slate-400">Start Date</label>
                  <input type="date" required className="input-field" value={formData.start_date} onChange={e=>setFormData({...formData, start_date: e.target.value})} />
                </div>
                <div className="flex gap-3 pt-4"><button type="button" onClick={() => setIsModalOpen(false)} className="btn-ghost flex-1">Cancel</button><button type="submit" className="btn-primary flex-1 justify-center">Save</button></div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
