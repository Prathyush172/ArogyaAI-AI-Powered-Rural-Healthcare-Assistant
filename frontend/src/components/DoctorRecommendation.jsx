import React from 'react'
import { motion } from 'framer-motion'
import { MapPin, User, Heart, Activity, Brain, Clipboard, Wind, Eye, Mic, Zap, Smile, Stethoscope } from 'lucide-react'
import toast from 'react-hot-toast'

const ICONS = {
  heart: Heart, user: User, activity: Activity, brain: Brain,
  clipboard: Clipboard, wind: Wind, eye: Eye, mic: Mic,
  zap: Zap, smile: Smile, stethoscope: Stethoscope
}

export default function DoctorRecommendation({ specialist }) {
  if (!specialist) return null

  const IconComponent = ICONS[specialist.icon] || User

  const handleFindNearby = () => {
    toast.success(`Searching for nearby ${specialist.name}s...`)
    window.open(`https://www.google.com/maps/search/nearest+${specialist.name.replace(' ', '+')}`, '_blank')
  }

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-gradient-to-br from-surface-800 to-surface-900 border border-primary-500/30 rounded-xl p-5 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute -right-6 -top-6 text-primary-500/10 rotate-12">
        <IconComponent size={120} />
      </div>
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="bg-primary-500/20 p-2.5 rounded-lg border border-primary-500/40">
              <IconComponent size={24} className="text-primary-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">{specialist.name}</h3>
              <p className="text-xs text-primary-300 font-medium">{specialist.description}</p>
            </div>
          </div>
          
          <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider
            ${specialist.priority === 'High' ? 'bg-danger-500/20 text-danger-400 border border-danger-500/30' : 
              'bg-warning-500/20 text-warning-400 border border-warning-500/30'}`}
          >
            {specialist.priority} Priority
          </span>
        </div>
        
        <div className="bg-surface-900/50 rounded-lg p-3 border border-white/5 mb-4">
          <p className="text-sm text-slate-300">
            <span className="text-slate-400 block text-xs mb-1">Why recommended:</span>
            {specialist.reason}
          </p>
        </div>
        
        <button 
          onClick={handleFindNearby}
          className="w-full bg-surface-700 hover:bg-surface-600 border border-white/10 text-white py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
        >
          <MapPin size={16} className="text-primary-400" />
          Find Nearby Specialist
        </button>
      </div>
    </motion.div>
  )
}
