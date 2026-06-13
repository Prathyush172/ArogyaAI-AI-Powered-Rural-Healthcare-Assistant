import React, { useState, useEffect } from 'react'
import { Shield, Users, Activity, AlertTriangle } from 'lucide-react'
import { adminAPI } from '../services/api'
import HealthMetricCard from '../components/HealthMetricCard'

export default function AdminDashboard() {
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const res = await adminAPI.getAllPatients()
        setPatients(res.data)
      } catch (error) {
        console.error('Failed to load patients', error)
      } finally {
        setLoading(false)
      }
    }
    fetchPatients()
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-8">
        <div className="bg-danger-500/20 p-3 rounded-xl">
          <Shield size={32} className="text-danger-400" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">Health Worker Dashboard</h2>
          <p className="text-slate-400">Monitor village health metrics and critical patients</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <HealthMetricCard 
          title="Total Registered Patients" 
          value={patients.length} 
          icon={Users} 
          colorClass="bg-blue-500" 
        />
        <HealthMetricCard 
          title="Active Cases (Today)" 
          value={Math.floor(patients.length * 0.3)} 
          icon={Activity} 
          colorClass="bg-warning-500" 
        />
        <HealthMetricCard 
          title="Critical Alerts" 
          value={0} 
          icon={AlertTriangle} 
          colorClass="bg-danger-500" 
        />
      </div>

      <div className="glass-card p-6">
        <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">Patient Directory</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-slate-400">
                <th className="py-3 px-4 font-medium">Patient Name</th>
                <th className="py-3 px-4 font-medium">Age/Gender</th>
                <th className="py-3 px-4 font-medium">Blood Group</th>
                <th className="py-3 px-4 font-medium">Phone</th>
                <th className="py-3 px-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="5" className="text-center py-8 text-slate-500">Loading directory...</td></tr>
              ) : patients.length === 0 ? (
                <tr><td colSpan="5" className="text-center py-8 text-slate-500">No patients registered yet.</td></tr>
              ) : (
                patients.map(p => (
                  <tr key={p.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4">
                      <div className="font-medium text-white">{p.full_name}</div>
                      <div className="text-xs text-slate-500">{p.email}</div>
                    </td>
                    <td className="py-4 px-4 text-slate-300">{p.age || '-'} / {p.gender || '-'}</td>
                    <td className="py-4 px-4 text-danger-400 font-semibold">{p.blood_group || '-'}</td>
                    <td className="py-4 px-4 text-slate-300">{p.phone || '-'}</td>
                    <td className="py-4 px-4">
                      <span className="badge-low">Stable</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
