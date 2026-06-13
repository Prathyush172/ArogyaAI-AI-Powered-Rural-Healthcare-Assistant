import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown } from 'lucide-react'

export default function HealthMetricCard({ title, value, unit, icon: Icon, colorClass, trend }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="glass-card p-6 flex items-start justify-between group"
    >
      <div>
        <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
        <div className="flex items-baseline gap-1">
          <h3 className="text-3xl font-bold text-white">{value}</h3>
          {unit && <span className="text-slate-400 text-sm">{unit}</span>}
        </div>
        
        {trend && (
          <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${trend === 'up' ? 'text-danger-400' : 'text-primary-400'}`}>
            {trend === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            <span>vs last week</span>
          </div>
        )}
      </div>
      
      <div className={`p-3 rounded-xl ${colorClass} bg-opacity-20 backdrop-blur-sm group-hover:scale-110 transition-transform`}>
        <Icon size={24} className="text-white opacity-90" />
      </div>
    </motion.div>
  )
}
