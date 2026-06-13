import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, Phone, MapPin, X } from 'lucide-react'

export default function EmergencyAlert({ alert, onDismiss }) {
  if (!alert) return null

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-red-950/80 backdrop-blur-md"
          onClick={onDismiss}
        />
        
        {/* Alert Card */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-lg bg-surface-900 emergency-border rounded-2xl shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="bg-danger-600 p-6 text-center">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="inline-block bg-white/20 p-3 rounded-full mb-3"
            >
              <AlertTriangle size={40} className="text-white" />
            </motion.div>
            <h2 className="text-2xl font-bold text-white tracking-wide">CRITICAL SYMPTOMS DETECTED</h2>
          </div>
          
          {/* Content */}
          <div className="p-6 space-y-6">
            <p className="text-lg text-slate-300 text-center">
              Your reported symptoms indicate a potentially life-threatening medical emergency.
            </p>
            
            <div className="bg-surface-800 rounded-xl p-4 border border-danger-500/30">
              <h3 className="text-danger-400 font-semibold mb-2 flex items-center gap-2">
                <AlertTriangle size={18} /> Symptoms Triggers:
              </h3>
              <p className="text-slate-300">
                {alert.symptoms ? alert.symptoms.join(', ') : 'Emergency keywords detected'}
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:108"
                className="flex-1 btn-danger py-4 flex justify-center items-center gap-3 text-lg"
              >
                <Phone size={24} /> Call 108 Now
              </a>
              <button
                className="flex-1 bg-surface-800 hover:bg-surface-700 text-white py-4 rounded-xl font-semibold transition-colors flex justify-center items-center gap-2 border border-surface-600"
                onClick={() => {
                  window.open('https://www.google.com/maps/search/nearest+hospital', '_blank')
                }}
              >
                <MapPin size={20} /> Find Hospital
              </button>
            </div>
            
            <button
              onClick={onDismiss}
              className="w-full text-center text-slate-500 hover:text-slate-300 underline text-sm pt-2"
            >
              I understand the risks, dismiss this alert
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
