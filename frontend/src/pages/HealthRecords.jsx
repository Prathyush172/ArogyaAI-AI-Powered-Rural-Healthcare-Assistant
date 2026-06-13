import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Search, FileText, Calendar, Clock, HeartPulse, ChevronDown } from 'lucide-react'
import toast from 'react-hot-toast'
import { recordsAPI } from '../services/api'
import { ListSkeleton } from '../components/LoadingSkeleton'

export default function HealthRecords() {
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState({ title: '', description: '', medical_history: '', allergies: '' })

  const fetchRecords = async () => {
    try {
      const res = await recordsAPI.getAll()
      setRecords(res.data)
    } catch (error) {
      toast.error('Failed to load records')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRecords()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.title || !formData.description) return toast.error('Title and description required')
    
    try {
      await recordsAPI.create(formData)
      toast.success('Record created successfully')
      setIsModalOpen(false)
      setFormData({ title: '', description: '', medical_history: '', allergies: '' })
      fetchRecords()
    } catch (error) {
      toast.error('Failed to create record')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Digital Health Records</h2>
          <p className="text-slate-400">Manage your medical history safely</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="btn-primary">
          <Plus size={20} /> Add Record
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? <div className="col-span-full"><ListSkeleton count={4} /></div> : 
          records.length === 0 ? (
            <div className="col-span-full glass-card p-12 text-center">
              <FileText size={48} className="mx-auto text-slate-500 mb-4" />
              <h3 className="text-xl font-medium text-slate-300">No Records Found</h3>
              <p className="text-slate-500">Create your first health record to get started</p>
            </div>
          ) : (
            records.map(record => (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                key={record.id} 
                className="glass-card p-5 group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-primary-500/20 p-3 rounded-xl border border-primary-500/30">
                    <HeartPulse className="text-primary-400" size={24} />
                  </div>
                  <span className="text-xs text-slate-500 flex items-center gap-1">
                    <Calendar size={12} />
                    {new Date(record.created_at).toLocaleDateString()}
                  </span>
                </div>
                
                <h3 className="text-lg font-semibold text-white mb-2">{record.title}</h3>
                <p className="text-slate-400 text-sm line-clamp-3 mb-4">{record.description}</p>
                
                {(record.allergies || record.medical_history) && (
                  <div className="border-t border-white/10 pt-4 mt-auto space-y-2">
                    {record.allergies && (
                      <p className="text-xs text-danger-300 bg-danger-500/10 px-2 py-1 rounded inline-block mr-2 border border-danger-500/20">
                        <span className="font-semibold">Allergies:</span> {record.allergies}
                      </p>
                    )}
                    {record.medical_history && (
                      <p className="text-xs text-primary-300 bg-primary-500/10 px-2 py-1 rounded inline-block border border-primary-500/20">
                        <span className="font-semibold">History:</span> {record.medical_history}
                      </p>
                    )}
                  </div>
                )}
              </motion.div>
            ))
          )
        }
      </div>

      {/* Add Record Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="relative bg-surface-900 border border-white/10 rounded-2xl p-6 w-full max-w-lg shadow-2xl">
              <h2 className="text-xl font-bold text-white mb-6">Add Health Record</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Title *</label>
                  <input type="text" required className="input-field" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="e.g. Blood Test Results" />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Description *</label>
                  <textarea required className="input-field min-h-[100px]" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="Details about the record..." />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-slate-400 mb-1">Medical History</label>
                    <input type="text" className="input-field" value={formData.medical_history} onChange={e => setFormData({...formData, medical_history: e.target.value})} placeholder="e.g. Diabetes, Hypertension" />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-400 mb-1">Allergies</label>
                    <input type="text" className="input-field" value={formData.allergies} onChange={e => setFormData({...formData, allergies: e.target.value})} placeholder="e.g. Peanuts, Penicillin" />
                  </div>
                </div>
                <div className="flex gap-3 mt-8">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="btn-ghost flex-1">Cancel</button>
                  <button type="submit" className="btn-primary flex-1 justify-center">Save Record</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
