import React from 'react'
import { useLocation } from 'react-router-dom'
import { Bell, Globe, Menu } from 'lucide-react'
import useAppStore from '../store/appStore'
import useAuthStore from '../store/authStore'

export default function Header() {
  const location = useLocation()
  const { language, setLanguage, activeReminders, toggleSidebar } = useAppStore()
  const { user } = useAuthStore()

  // Generate title from path
  const path = location.pathname.split('/')[1] || 'Dashboard'
  const title = path.charAt(0).toUpperCase() + path.slice(1)

  return (
    <header className="h-16 glass z-10 flex items-center justify-between px-4 md:px-6 sticky top-0 border-b border-white/5">
      <div className="flex items-center gap-4">
        <button className="md:hidden text-slate-300 hover:text-white" onClick={toggleSidebar}>
          <Menu size={24} />
        </button>
        <h1 className="text-xl font-semibold text-slate-100 hidden sm:block">{title}</h1>
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        {/* Language Selector */}
        <div className="flex items-center gap-2 bg-surface-800/50 rounded-lg px-2 py-1 border border-white/5">
          <Globe size={16} className="text-primary-400" />
          <select 
            value={language} 
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-transparent text-sm text-slate-200 outline-none cursor-pointer"
          >
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
            <option value="kn">ಕನ್ನಡ</option>
          </select>
        </div>

        {/* Notifications */}
        <div className="relative cursor-pointer hover:text-primary-400 transition-colors">
          <Bell size={20} />
          {activeReminders?.length > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-danger-500 rounded-full text-[10px] flex items-center justify-center font-bold border border-surface-900">
              {activeReminders.length}
            </span>
          )}
        </div>
        
        {/* User Info (Mobile hidden) */}
        <div className="hidden sm:flex items-center gap-3 pl-4 border-l border-white/10">
          <div className="text-right">
            <p className="text-sm font-medium text-slate-200">{user?.username}</p>
            <p className="text-xs text-primary-500 capitalize">{user?.role}</p>
          </div>
        </div>
      </div>
    </header>
  )
}
