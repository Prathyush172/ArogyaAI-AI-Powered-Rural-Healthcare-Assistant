import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import VoiceAssistant from '../components/VoiceAssistant'
import { symptomsAPI } from '../services/api'
import toast from 'react-hot-toast'
import useAppStore from '../store/appStore'
import { AlertTriangle, ShieldCheck, Stethoscope, ChevronDown } from 'lucide-react'
import DoctorRecommendation from '../components/DoctorRecommendation'

export default function VoicePage() {
  const [analyzing, setAnalyzing] = useState(false)
  const [result, setResult] = useState(null)
  const { setEmergencyAlert } = useAppStore()

  const handleAnalyze = async (symptomsList, rawTranscript) => {
    setAnalyzing(true)
    const toastId = toast.loading('Analyzing your voice symptoms...')
    
    try {
      const res = await symptomsAPI.analyze({
        symptoms: symptomsList,
        severity: 'moderate',
        duration_days: 1,
        additional_symptoms: rawTranscript
      })
      
      setResult(res.data)
      
      if (res.data.is_emergency) {
        setEmergencyAlert(res.data)
        toast.dismiss(toastId)
      } else {
        toast.success('Analysis complete', { id: toastId })
      }
    } catch (error) {
      toast.error('Failed to analyze symptoms', { id: toastId })
    } finally {
      setAnalyzing(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-secondary-400 mb-2">
          Voice Assistant
        </h2>
        <p className="text-slate-400">Speak your symptoms naturally in your local language</p>
      </div>

      {!result && !analyzing && (
        <VoiceAssistant onAnalyze={handleAnalyze} />
      )}

      {analyzing && (
        <div className="glass-card p-12 text-center">
          <div className="w-16 h-16 border-4 border-primary-500/30 border-t-primary-500 rounded-full animate-spin mx-auto mb-6"></div>
          <h3 className="text-xl font-bold text-white mb-2">AI is analyzing your symptoms...</h3>
          <p className="text-slate-400">Matching with our medical knowledge base</p>
        </div>
      )}

      <AnimatePresence>
        {result && !analyzing && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Same result UI as Symptom Checker */}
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
                  <p className="text-slate-300">Based on voice analysis</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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

              <div className="space-y-6">
                <DoctorRecommendation specialist={result.specialist} />
                
                <button 
                  onClick={() => setResult(null)}
                  className="w-full bg-surface-800 hover:bg-surface-700 text-slate-300 py-3 rounded-xl border border-white/10 transition-colors"
                >
                  Start New Voice Check
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
