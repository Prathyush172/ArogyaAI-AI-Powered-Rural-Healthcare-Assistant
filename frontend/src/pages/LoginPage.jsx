import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HeartPulse, Stethoscope, Mic, FileHeart, ChevronRight, User, Lock, Mail, Phone, MapPin, Activity } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true)
  const { login, register, isLoading, isAuthenticated } = useAuthStore()
  const navigate = useNavigate()

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard')
    }
  }, [isAuthenticated, navigate])

  // Form states
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [username, setUsername] = useState('')
  const [role, setRole] = useState('patient')
  const [age, setAge] = useState('')
  const [gender, setGender] = useState('')
  const [bloodGroup, setBloodGroup] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()
    if (!email || !password) return toast.error('Email and password required')
    
    const res = await login({ email, password })
    if (res.success) {
      toast.success('Login successful!')
      navigate('/dashboard')
    } else {
      toast.error(res.error || 'Login failed')
    }
  }


  const handleRegister = async (e) => {
    e.preventDefault()
    if (!email || !password || !fullName || !username) {
      return toast.error('Please fill all required fields')
    }

    const res = await register({
      email, password, full_name: fullName, username,
      role, age: age ? parseInt(age) : null, gender, blood_group: bloodGroup
    })

    if (res.success) {
      toast.success('Registration successful! Please login.')
      setIsLogin(true)
      setPassword('')
    } else {
      toast.error(res.error || 'Registration failed')
    }
  }

  return (
    <div className="min-h-screen bg-surface-900 flex text-slate-200">
      
      {/* LEFT SIDE - Hero branding (hidden on mobile) */}
      <div className="hidden lg:flex w-[45%] flex-col justify-between p-12 relative overflow-hidden bg-gradient-to-br from-surface-900 via-surface-800 to-primary-900/50">
        {/* Animated Background blobs */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-float"></div>
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-secondary-500/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 animate-pulse-slow"></div>

        <div className="relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 mb-16"
          >
            <div className="bg-gradient-to-br from-primary-500 to-secondary-500 p-3 rounded-2xl shadow-lg shadow-primary-500/20">
              <HeartPulse size={36} className="text-white" />
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white">
              Arogya<span className="text-primary-400">AI</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <h2 className="text-5xl font-bold leading-tight text-white">
              Healthcare <br/>
              <span className="gradient-text">At Your Doorstep</span>
            </h2>
            <p className="text-lg text-slate-400 max-w-md leading-relaxed">
              Empowering rural communities with AI-driven symptom checking, voice assistance, and digital health records.
            </p>

            <div className="space-y-6 mt-12">
              {[
                { icon: Stethoscope, title: "AI Symptom Analysis", desc: "Instant risk assessment for your symptoms" },
                { icon: Mic, title: "Voice-Powered Assistant", desc: "Speak naturally in your local language" },
                { icon: FileHeart, title: "Digital Health Records", desc: "Securely store prescriptions and history" }
              ].map((item, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + (i * 0.1) }}
                  key={i} 
                  className="flex items-start gap-4"
                >
                  <div className="bg-surface-800/50 p-3 rounded-xl border border-white/5">
                    <item.icon className="text-primary-400" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{item.title}</h3>
                    <p className="text-sm text-slate-400">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="relative z-10 text-sm text-slate-500 mt-auto pt-8 border-t border-white/10">
          "Bringing quality healthcare to every corner of India"
        </div>
      </div>

      {/* RIGHT SIDE - Forms */}
      <div className="w-full lg:w-[55%] flex items-center justify-center p-6 sm:p-12 relative">
        <div className="w-full max-w-md z-10">
          
          <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
            <HeartPulse size={32} className="text-primary-500" />
            <h1 className="text-2xl font-black text-white">ArogyaAI</h1>
          </div>

          <div className="glass-card p-1 sm:p-2 mb-8 flex bg-surface-800/50">
            <button 
              className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${isLogin ? 'bg-primary-500 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
              onClick={() => setIsLogin(true)}
            >
              Sign In
            </button>
            <button 
              className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${!isLogin ? 'bg-primary-500 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
              onClick={() => setIsLogin(false)}
            >
              Create Account
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={isLogin ? "login" : "register"}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              {isLogin ? (
                <form onSubmit={handleLogin} className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300 ml-1">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 text-slate-500" size={20} />
                      <input 
                        type="email" 
                        required
                        className="input-field pl-10" 
                        placeholder="your@email.com"
                        value={email} onChange={e => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center ml-1">
                      <label className="text-sm font-medium text-slate-300">Password</label>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 text-slate-500" size={20} />
                      <input 
                        type="password" 
                        required
                        className="input-field pl-10" 
                        placeholder="••••••••"
                        value={password} onChange={e => setPassword(e.target.value)}
                      />
                    </div>
                  </div>

                  <button type="submit" disabled={isLoading} className="btn-primary w-full justify-center py-3 mt-6 text-lg">
                    {isLoading ? 'Signing in...' : 'Sign In'} <ChevronRight size={20} />
                  </button>
                </form>
              ) : (
                <form onSubmit={handleRegister} className="space-y-4 max-h-[60vh] overflow-y-auto custom-scrollbar pr-2 pb-2">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs text-slate-400">Full Name *</label>
                      <input type="text" required className="input-field py-2" value={fullName} onChange={e => setFullName(e.target.value)} />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-slate-400">Username *</label>
                      <input type="text" required className="input-field py-2" value={username} onChange={e => setUsername(e.target.value)} />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-slate-400">Email *</label>
                    <input type="email" required className="input-field py-2" value={email} onChange={e => setEmail(e.target.value)} />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-slate-400">Password *</label>
                    <input type="password" required className="input-field py-2" value={password} onChange={e => setPassword(e.target.value)} />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs text-slate-400">Age</label>
                      <input type="number" className="input-field py-2" value={age} onChange={e => setAge(e.target.value)} />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-slate-400">Gender</label>
                      <select className="input-field py-2" value={gender} onChange={e => setGender(e.target.value)}>
                        <option value="">Select</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-slate-400">Blood</label>
                      <select className="input-field py-2" value={bloodGroup} onChange={e => setBloodGroup(e.target.value)}>
                        <option value="">Group</option>
                        {['A+','A-','B+','B-','O+','O-','AB+','AB-'].map(bg => <option key={bg} value={bg}>{bg}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-slate-400">Role</label>
                    <div className="grid grid-cols-2 gap-2">
                      <div 
                        className={`p-3 rounded-lg border text-center cursor-pointer transition-colors text-sm
                          ${role === 'patient' ? 'bg-primary-500/20 border-primary-500 text-primary-300' : 'bg-surface-800 border-white/10 hover:border-white/30'}`}
                        onClick={() => setRole('patient')}
                      >
                        Patient
                      </div>
                      <div 
                        className={`p-3 rounded-lg border text-center cursor-pointer transition-colors text-sm
                          ${role === 'admin' ? 'bg-primary-500/20 border-primary-500 text-primary-300' : 'bg-surface-800 border-white/10 hover:border-white/30'}`}
                        onClick={() => setRole('admin')}
                      >
                        Health Worker
                      </div>
                    </div>
                  </div>

                  <button type="submit" disabled={isLoading} className="btn-primary w-full justify-center py-3 mt-4 text-lg">
                    {isLoading ? 'Creating Account...' : 'Create Account'}
                  </button>
                </form>
              )}
            </motion.div>
          </AnimatePresence>

          <p className="text-center text-xs text-slate-500 mt-8 max-w-xs mx-auto">
            By continuing, you agree to our Terms of Service and Privacy Policy. This system does not replace professional medical advice.
          </p>
        </div>
      </div>
    </div>
  )
}
