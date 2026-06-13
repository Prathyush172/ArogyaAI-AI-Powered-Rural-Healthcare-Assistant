import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Plus, X, AlertTriangle, ShieldCheck, Stethoscope, ChevronDown } from 'lucide-react'
import toast from 'react-hot-toast'
import { symptomsAPI } from '../services/api'
import DoctorRecommendation from '../components/DoctorRecommendation'
import useAppStore from '../store/appStore'

const COMMON_SYMPTOMS = [
  "Fever", "Cough", "Headache", "Chest Pain", "Nausea", "Vomiting", 
  "Diarrhea", "Fatigue", "Body Ache", "Breathlessness", "Sore Throat", "Rash"
]

export default function SymptomChecker() {
  const [selectedSymptoms, setSelectedSymptoms] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [severity, setSeverity] = useState('moderate')
  const [duration, setDuration] = useState(1)
  
  const [analyzing, setAnalyzing] = useState(false)
  const [result, setResult] = useState(null)
  
  const { setEmergencyAlert } = useAppStore()

  const handleAddSymptom = (sym) => {
    if (!selectedSymptoms.includes(sym)) {
      setSelectedSymptoms([...selectedSymptoms, sym])
    }
    setSearchTerm('')
  }

  const handleRemoveSymptom = (sym) => {
    setSelectedSymptoms(selectedSymptoms.filter(s => s !== sym))
  }

  const handleAnalyze = async () => {
    if (selectedSymptoms.length === 0) {
      return toast.error('Please select at least one symptom')
    }

    setAnalyzing(true)
    try {
      const res = await symptomsAPI.analyze({
        symptoms: selectedSymptoms,
        severity,
        duration_days: duration
      })
      
      setResult(res.data)
      
      if (res.data.is_emergency) {
        setEmergencyAlert(res.data)
      } else {
        toast.success('Analysis complete')
      }
    } catch (error) {
      toast.error('Failed to analyze symptoms')
    } finally {
      setAnalyzing(false)
    }
  }

  const resetForm = () => {
    setResult(null)
    setSelectedSymptoms([])
    setSeverity('moderate')
    setDuration(1)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-secondary-400 mb-2">
          AI Symptom Checker
        </h2>
        <p className="text-slate-400">Describe your symptoms for an instant AI health assessment</p>
      </div>

      <AnimatePresence mode="wait">
        {!result ? (
          <motion.div 
            key="form"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="glass-card p-6 md:p-8"
          >
            <div className="mb-8">
              <label className="block text-sm font-medium text-slate-300 mb-3">What are you feeling?</label>
              
              {/* Selected Symptoms */}
              <div className="flex flex-wrap gap-2 mb-4">
                <AnimatePresence>
                  {selectedSymptoms.map(sym => (
                    <motion.div 
                      key={sym}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="bg-primary-500/20 border border-primary-500/50 text-primary-300 px-3 py-1.5 rounded-full flex items-center gap-2 text-sm"
                    >
                      {sym}
                      <button onClick={() => handleRemoveSymptom(sym)} className="hover:text-white transition-colors">
                        <X size={14} />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Search input */}
              <div className="relative">
                <Search className="absolute left-3 top-3 text-slate-500" size={20} />
                <input 
                  type="text" 
                  className="input-field pl-10"
                  placeholder="Search symptoms or pick from below..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && searchTerm.trim()) {
                      handleAddSymptom(searchTerm.trim())
                    }
                  }}
                />
                {searchTerm && (
                  <button 
                    className="absolute right-2 top-2 bg-primary-600 p-1 rounded text-white"
                    onClick={() => handleAddSymptom(searchTerm.trim())}
                  >
                    <Plus size={16} />
                  </button>
                )}
              </div>

              {/* Suggestions */}
              {!searchTerm && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {COMMON_SYMPTOMS.filter(s => !selectedSymptoms.includes(s)).map(sym => (
                    <button 
                      key={sym}
                      onClick={() => handleAddSymptom(sym)}
                      className="text-xs bg-surface-800 border border-white/5 hover:border-primary-500/50 text-slate-400 hover:text-primary-300 px-3 py-1.5 rounded-full transition-colors"
                    >
                      + {sym}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Severity</label>
                <div className="grid grid-cols-3 gap-2">
                  {['mild', 'moderate', 'severe'].map(s => (
                    <button
                      key={s}
                      onClick={() => setSeverity(s)}
                      className={`py-2 px-3 rounded-lg border text-sm capitalize transition-colors
                        ${severity === s 
                          ? s === 'severe' ? 'bg-danger-500/20 border-danger-500 text-danger-300' : 'bg-primary-500/20 border-primary-500 text-primary-300' 
                          : 'bg-surface-800 border-white/5 text-slate-400 hover:border-white/20'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Duration (Days): {duration}</label>
                <input 
                  type="range" 
                  min="1" max="30" 
                  value={duration}
                  onChange={(e) => setDuration(parseInt(e.target.value))}
                  className="w-full accent-primary-500 h-2 bg-surface-800 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-2">
                  <span>1 day</span>
                  <span>15 days</span>
                  <span>30+ days</span>
                </div>
              </div>
            </div>

            <button 
              onClick={handleAnalyze} 
              disabled={analyzing || selectedSymptoms.length === 0}
              className="btn-primary w-full py-4 text-lg justify-center shadow-lg shadow-primary-500/20"
            >
              {analyzing ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Analyzing Symptoms...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Stethoscope size={24} /> Get AI Assessment
                </div>
              )}
            </button>
          </motion.div>
        ) : (
          <motion.div 
            key="result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Risk Banner */}
            <div className={`p-6 rounded-2xl border flex items-center justify-between shadow-lg
              ${result.risk_level === 'Critical' ? 'bg-danger-900/40 border-danger-500/50' : 
                result.risk_level === 'High' ? 'bg-warning-900/40 border-warning-500/50' : 
                'bg-success-900/40 border-success-500/50'}`}
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl 
                  ${result.risk_level === 'Critical' ? 'bg-danger-500/20 text-danger-400' : 
                    result.risk_level === 'High' ? 'bg-warning-500/20 text-warning-400' : 
                    'bg-success-500/20 text-success-400'}`}
                >
                  {result.risk_level === 'Critical' || result.risk_level === 'High' ? <AlertTriangle size={32} /> : <ShieldCheck size={32} />}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{result.risk_level} Risk Assessment</h3>
                  <p className="text-slate-300">Based on {selectedSymptoms.length} reported symptoms</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Conditions */}
              <div className="glass-card p-6 md:col-span-2">
                <h3 className="text-lg font-semibold mb-4 text-white flex items-center gap-2 border-b border-white/10 pb-2">
                  <Stethoscope className="text-primary-400" /> Possible Conditions
                </h3>
                <div className="space-y-3">
                  {result.possible_conditions.map((cond, i) => (
                    <div key={i} className="bg-surface-800/50 rounded-lg p-4 border border-white/5 flex items-center justify-between">
                      <span className="font-medium text-slate-200">{cond.name}</span>
                      <div className="flex items-center gap-3">
                        <div className="w-32 h-2 bg-surface-900 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"
                            style={{ width: `${cond.confidence * 100}%` }}
                          />
                        </div>
                        <span className="text-sm font-bold text-primary-400 w-12 text-right">
                          {Math.round(cond.confidence * 100)}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <h3 className="text-lg font-semibold mt-8 mb-4 text-white flex items-center gap-2 border-b border-white/10 pb-2">
                  <ShieldCheck className="text-secondary-400" /> Recommendations
                </h3>
                <ul className="space-y-3">
                  {result.recommendations.map((rec, i) => (
                    <li key={i} className="flex items-start gap-3 bg-surface-800/30 p-3 rounded-lg">
                      <div className="bg-secondary-500/20 text-secondary-400 p-1 rounded-full shrink-0 mt-0.5">
                        <ChevronDown size={14} className="-rotate-90" />
                      </div>
                      <span className="text-slate-300 leading-relaxed">{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Specialist */}
              <div className="space-y-6">
                <DoctorRecommendation specialist={result.specialist} />
                
                <button 
                  onClick={resetForm}
                  className="w-full bg-surface-800 hover:bg-surface-700 text-slate-300 py-3 rounded-xl border border-white/10 transition-colors"
                >
                  Start New Assessment
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
