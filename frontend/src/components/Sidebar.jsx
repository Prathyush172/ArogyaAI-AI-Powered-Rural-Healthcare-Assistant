import React from 'react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  LayoutDashboard, Stethoscope, Mic, FileHeart, Bell, 
  FileText, MessageCircle, Shield, ChevronLeft, ChevronRight, LogOut, HeartPulse
} from 'lucide-react'
import useAppStore from '../store/appStore'
import useAuthStore from '../store/authStore'
import en from '../locales/en.json'
import hi from '../locales/hi.json'
import kn from '../locales/kn.json'

const translations = { en, hi, kn }

export default function Sidebar() {
  const { sidebarCollapsed, toggleSidebar, language } = useAppStore()
  const { user, logout } = useAuthStore()
  const t = translations[language].nav

  const navItems = [
    { id: 'dashboard', path: '/dashboard', icon: LayoutDashboard, label: t.dashboard, roles: ['patient', 'admin'] },
    { id: 'symptoms', path: '/symptoms', icon: Stethoscope, label: t.symptoms, roles: ['patient', 'admin'] },
    { id: 'voice', path: '/voice', icon: Mic, label: t.voice, roles: ['patient', 'admin'] },
    { id: 'records', path: '/records', icon: FileHeart, label: t.records, roles: ['patient', 'admin'] },
    { id: 'reminders', path: '/reminders', icon: Bell, label: t.reminders, roles: ['patient', 'admin'] },
    { id: 'prescriptions', path: '/prescriptions', icon: FileText, label: t.prescriptions, roles: ['patient', 'admin'] },
    { id: 'chatbot', path: '/chatbot', icon: MessageCircle, label: t.chatbot, roles: ['patient', 'admin'] },
    { id: 'admin', path: '/admin', icon: Shield, label: t.admin, roles: ['admin'] },
  ]

  const visibleItems = navItems.filter(item => item.roles.includes(user?.role || 'patient'))

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarCollapsed ? '80px' : '260px' }}
      className="h-full glass-strong border-r border-white/5 flex flex-col z-20 flex-shrink-0"
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-white/5 relative">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="bg-gradient-to-br from-primary-500 to-secondary-500 p-2 rounded-xl">
            <HeartPulse size={24} className="text-white" />
          </div>
          {!sidebarCollapsed && (
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-secondary-400 whitespace-nowrap">
              ArogyaAI
            </span>
          )}
        </div>
        <button 
          onClick={toggleSidebar}
          className="absolute -right-3 top-5 bg-surface-800 rounded-full p-1 border border-white/10 hover:bg-primary-600 transition-colors"
        >
          {sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Nav Links */}
      <div className="flex-1 overflow-y-auto py-6 px-3 space-y-2 custom-scrollbar">
        {visibleItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) => 
                `sidebar-link flex items-center ${isActive ? 'active' : ''} ${sidebarCollapsed ? 'justify-center p-3' : 'px-4'}`
              }
              title={sidebarCollapsed ? item.label : ''}
            >
              <Icon size={sidebarCollapsed ? 24 : 20} className="flex-shrink-0" />
              {!sidebarCollapsed && <span className="whitespace-nowrap">{item.label}</span>}
            </NavLink>
          )
        })}
      </div>

      {/* User & Logout */}
      <div className="p-4 border-t border-white/5">
        <div className={`flex items-center ${sidebarCollapsed ? 'justify-center' : 'gap-3'} mb-4`}>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-600 to-secondary-600 flex items-center justify-center font-bold flex-shrink-0 shadow-lg">
            {user?.full_name?.charAt(0).toUpperCase() || 'U'}
          </div>
          {!sidebarCollapsed && (
            <div className="overflow-hidden">
              <p className="text-sm font-semibold truncate text-slate-200">{user?.full_name}</p>
              <p className="text-xs text-primary-400 capitalize">{user?.role}</p>
            </div>
          )}
        </div>
        
        <button 
          onClick={logout}
          className={`w-full flex items-center text-slate-400 hover:text-danger-400 hover:bg-danger-400/10 transition-colors rounded-xl ${sidebarCollapsed ? 'justify-center p-3' : 'px-4 py-2 gap-3'}`}
          title={sidebarCollapsed ? 'Logout' : ''}
        >
          <LogOut size={sidebarCollapsed ? 24 : 20} />
          {!sidebarCollapsed && <span>Logout</span>}
        </button>
      </div>
    </motion.aside>
  )
}
