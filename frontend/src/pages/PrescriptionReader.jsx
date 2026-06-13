import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { UploadCloud, FileText, ScanLine, X, Pill, Clock } from 'lucide-react'
import { useDropzone } from 'react-dropzone'
import toast from 'react-hot-toast'
import { prescriptionsAPI } from '../services/api'
import { ListSkeleton } from '../components/LoadingSkeleton'

// MongoDB returns native arrays; this safely handles both array and JSON-string
const safeArray = (val) => {
  if (Array.isArray(val)) return val
  if (typeof val === 'string') { try { return JSON.parse(val) } catch { return [] } }
  return []
}

export default function PrescriptionReader() {
  const [prescriptions, setPrescriptions] = useState([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [selectedPrescription, setSelectedPrescription] = useState(null)

  const fetchPrescriptions = async () => {
    try {
      const res = await prescriptionsAPI.getAll()
      setPrescriptions(res.data)
    } catch (error) {
      toast.error('Failed to fetch prescriptions')
    } finally { setLoading(false) }
  }

  useEffect(() => { fetchPrescriptions() }, [])

  const onDrop = async (acceptedFiles) => {
    const file = acceptedFiles[0]
    if (!file) return

    const formData = new FormData()
    formData.append('file', file)

    setUploading(true)
    const toastId = toast.loading('Extracting text using OCR...')
    try {
      await prescriptionsAPI.upload(formData)
      toast.success('Prescription digitized successfully!', { id: toastId })
      fetchPrescriptions()
    } catch (error) {
      toast.error('Failed to process prescription', { id: toastId })
    } finally {
      setUploading(false)
    }
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpeg', '.jpg', '.png', '.webp'], 'application/pdf': ['.pdf'] },
    multiple: false
  })

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Smart Prescription Reader</h2>
        <p className="text-slate-400">Upload handwritten prescriptions and let AI extract the medicines automatically.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Upload Zone */}
        <div className="lg:col-span-1 space-y-6">
          <div 
            {...getRootProps()} 
            className={`glass-card p-8 border-2 border-dashed flex flex-col items-center justify-center text-center cursor-pointer transition-all min-h-[300px]
              ${isDragActive ? 'border-primary-500 bg-primary-500/10 scale-[1.02]' : 'border-white/20 hover:border-primary-400 hover:bg-white/5'}
              ${uploading ? 'opacity-50 pointer-events-none' : ''}`}
          >
            <input {...getInputProps()} />
            
            {uploading ? (
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }}>
                <ScanLine size={48} className="text-primary-500 mb-4" />
              </motion.div>
            ) : (
              <div className="bg-surface-800 p-4 rounded-full mb-4 shadow-lg">
                <UploadCloud size={40} className="text-primary-400" />
              </div>
            )}
            
            <h3 className="text-lg font-bold text-white mb-2">
              {uploading ? 'Analyzing via OCR...' : isDragActive ? 'Drop file here' : 'Upload Prescription'}
            </h3>
            <p className="text-sm text-slate-400">
              Drag & drop an image or PDF, or click to browse
            </p>
          </div>
        </div>

        {/* List */}
        <div className="lg:col-span-2">
          <div className="glass-card p-6 min-h-[500px]">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2 border-b border-white/10 pb-4">
              <FileText className="text-primary-400" /> Your Digitized Prescriptions
            </h3>
            
            <div className="space-y-4">
              {loading ? <ListSkeleton count={4} /> : 
                prescriptions.length === 0 ? (
                  <div className="text-center py-12 text-slate-500">
                    <ScanLine size={48} className="mx-auto mb-4 opacity-50" />
                    <p>No prescriptions digitized yet.</p>
                  </div>
                ) : (
                  prescriptions.map(p => (
                    <div 
                      key={p.id} 
                      onClick={() => setSelectedPrescription(p)}
                      className="bg-surface-800/50 hover:bg-surface-700/80 p-4 rounded-xl border border-white/5 cursor-pointer transition-all flex items-center justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <div className="bg-primary-500/20 p-3 rounded-lg text-primary-400">
                          <FileText size={24} />
                        </div>
                        <div>
                          <h4 className="font-bold text-white">{p.doctor_name || 'Unknown Doctor'}</h4>
                          <p className="text-sm text-slate-400">{new Date(p.created_at).toLocaleDateString()} • {safeArray(p.medicines).length} medicines</p>
                        </div>
                      </div>
                      <button className="btn-ghost">View Details</button>
                    </div>
                  ))
                )
              }
            </div>
          </div>
        </div>
      </div>

      {/* Details Modal */}
      <AnimatePresence>
        {selectedPrescription && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedPrescription(null)} />
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="relative bg-surface-900 border border-white/10 rounded-2xl w-full max-w-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
              
              <div className="p-6 border-b border-white/10 flex justify-between items-center bg-surface-800">
                <div>
                  <h2 className="text-2xl font-bold text-white">Prescription Details</h2>
                  <p className="text-primary-400">Prescribed by {selectedPrescription.doctor_name}</p>
                </div>
                <button onClick={() => setSelectedPrescription(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors"><X size={24} /></button>
              </div>

              <div className="p-6 overflow-y-auto custom-scrollbar flex-1 grid grid-cols-1 md:grid-cols-2 gap-8">
                
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4 border-b border-white/10 pb-2">Extracted Medicines</h3>
                  <div className="space-y-3">
                    {safeArray(selectedPrescription.medicines).map((med, i) => (
                      <div key={i} className="bg-surface-800 rounded-xl p-4 border border-primary-500/20">
                        <h4 className="font-bold text-primary-300 text-lg mb-2 flex items-center gap-2"><Pill size={18}/>{med.name}</h4>
                        <div className="grid grid-cols-2 gap-2 text-sm text-slate-300">
                          <div className="flex items-center gap-1"><Clock size={14} className="text-slate-500"/> {med.dosage}</div>
                          <div>{med.frequency}</div>
                          <div className="col-span-2 text-slate-400 mt-1">Duration: {med.duration}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <button className="btn-primary w-full mt-6 py-3">Add All to Reminders</button>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-4 border-b border-white/10 pb-2">Raw OCR Text</h3>
                  <div className="bg-black/50 p-4 rounded-xl border border-white/5 h-[300px] overflow-y-auto font-mono text-sm text-slate-400 whitespace-pre-wrap">
                    {selectedPrescription.extracted_text}
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
