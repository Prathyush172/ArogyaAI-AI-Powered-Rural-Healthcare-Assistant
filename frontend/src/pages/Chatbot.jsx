import React, { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Send, User, Bot, Loader2 } from 'lucide-react'
import { chatbotAPI } from '../services/api'
import ReactMarkdown from 'react-markdown'

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: '👋 Hello! I am ArogyaAI, your personal health assistant. How can I help you today?\n\n*Note: I provide general health information and do not replace a doctor.*' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [suggestions, setSuggestions] = useState([])
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    const fetchSuggestions = async () => {
      try {
        const res = await chatbotAPI.getSuggestions()
        setSuggestions(res.data.suggestions)
      } catch (e) {
        console.error('Failed to load suggestions')
      }
    }
    fetchSuggestions()
  }, [])

  const handleSend = async (text) => {
    if (!text.trim()) return
    
    const userMsg = { id: Date.now(), type: 'user', text }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const res = await chatbotAPI.sendMessage(text)
      const botMsg = { id: Date.now() + 1, type: 'bot', text: res.data.response }
      setMessages(prev => [...prev, botMsg])
      if (res.data.suggestions) setSuggestions(res.data.suggestions)
    } catch (error) {
      setMessages(prev => [...prev, { id: Date.now() + 1, type: 'bot', text: 'Sorry, I am having trouble connecting to my knowledge base right now. Please try again later.' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="h-[calc(100vh-8rem)] md:h-[calc(100vh-6rem)] max-w-4xl mx-auto flex flex-col glass-card overflow-hidden">
      
      {/* Header */}
      <div className="bg-surface-800 p-4 border-b border-white/5 flex items-center gap-3">
        <div className="bg-primary-500/20 p-2 rounded-lg text-primary-400">
          <Bot size={24} />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white">ArogyaAI Health Assistant</h2>
          <p className="text-xs text-slate-400">Powered by AI • Always Online</p>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 custom-scrollbar bg-surface-900/50">
        {messages.map(msg => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={msg.id} 
            className={`flex items-start gap-3 max-w-[85%] ${msg.type === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
          >
            <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center 
              ${msg.type === 'user' ? 'bg-secondary-500' : 'bg-primary-500'}`}
            >
              {msg.type === 'user' ? <User size={16} className="text-white"/> : <Bot size={16} className="text-white"/>}
            </div>
            
            <div className={`p-4 rounded-2xl ${msg.type === 'user' 
              ? 'bg-secondary-600 text-white rounded-tr-none' 
              : 'bg-surface-800 text-slate-200 border border-white/5 rounded-tl-none'}`}
            >
              <div className="prose prose-invert prose-sm max-w-none prose-p:leading-relaxed">
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              </div>
            </div>
          </motion.div>
        ))}
        {loading && (
          <div className="flex items-center gap-3 max-w-[80%]">
             <div className="shrink-0 w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center">
              <Bot size={16} className="text-white"/>
            </div>
            <div className="bg-surface-800 p-4 rounded-2xl rounded-tl-none flex items-center gap-2 text-slate-400 border border-white/5">
              <Loader2 size={16} className="animate-spin" /> Thinking...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-surface-800 border-t border-white/5">
        {/* Suggestions */}
        {suggestions.length > 0 && (
          <div className="flex gap-2 overflow-x-auto pb-3 custom-scrollbar mb-2">
            {suggestions.map((sug, i) => (
              <button 
                key={i}
                onClick={() => handleSend(sug)}
                className="whitespace-nowrap bg-surface-700 hover:bg-surface-600 text-slate-300 text-xs px-3 py-1.5 rounded-full border border-white/5 transition-colors"
              >
                {sug}
              </button>
            ))}
          </div>
        )}
        
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(input); }}
          className="flex items-center gap-2"
        >
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a health question..."
            className="flex-1 bg-surface-900 border border-white/10 text-white rounded-xl px-4 py-3 outline-none focus:border-primary-500 transition-colors"
            disabled={loading}
          />
          <button 
            type="submit" 
            disabled={!input.trim() || loading}
            className="bg-primary-500 hover:bg-primary-600 disabled:opacity-50 text-white p-3 rounded-xl transition-colors shrink-0 shadow-lg shadow-primary-500/20"
          >
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  )
}
