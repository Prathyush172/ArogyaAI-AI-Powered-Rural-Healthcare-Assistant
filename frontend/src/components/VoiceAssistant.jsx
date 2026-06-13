import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mic, Square, Volume2, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'

export default function VoiceAssistant({ onAnalyze }) {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [supported, setSupported] = useState(true)
  const recognitionRef = useRef(null)

  useEffect(() => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      setSupported(false)
      return
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    recognitionRef.current = new SpeechRecognition()
    recognitionRef.current.continuous = true
    recognitionRef.current.interimResults = true

    recognitionRef.current.onresult = (event) => {
      let finalTranscript = ''
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript + ' '
        }
      }
      if (finalTranscript) {
        setTranscript(prev => prev + finalTranscript)
      }
    }

    recognitionRef.current.onerror = (event) => {
      console.error('Speech recognition error', event.error)
      if (event.error === 'not-allowed') {
        toast.error('Microphone access denied')
        setIsListening(false)
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
    }
  }, [])

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop()
      setIsListening(false)
      if (transcript.trim() && onAnalyze) {
        // Extract keywords roughly by splitting and removing common words
        const words = transcript.toLowerCase().replace(/[.,?]/g, '').split(' ')
        const common = new Set(['i', 'have', 'been', 'feeling', 'a', 'the', 'my', 'is', 'and', 'with'])
        const symptoms = words.filter(w => w.length > 2 && !common.has(w))
        
        if (symptoms.length > 0) {
          onAnalyze(symptoms, transcript)
        } else {
          toast.error("Couldn't identify clear symptoms. Please try again.")
        }
      }
    } else {
      setTranscript('')
      recognitionRef.current?.start()
      setIsListening(true)
    }
  }

  if (!supported) {
    return (
      <div className="bg-danger-500/10 border border-danger-500/30 rounded-xl p-4 text-center">
        <AlertCircle className="mx-auto text-danger-400 mb-2" size={24} />
        <p className="text-danger-300">Your browser does not support Voice Recognition.</p>
        <p className="text-sm text-danger-400/80 mt-1">Please use Chrome, Edge, or Safari.</p>
      </div>
    )
  }

  return (
    <div className="glass-card p-8 flex flex-col items-center">
      <div className="relative mb-8">
        {/* Pulsing background when listening */}
        {isListening && (
          <motion.div
            initial={{ scale: 1, opacity: 0.5 }}
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute inset-0 bg-primary-500 rounded-full"
          />
        )}
        
        <button
          onClick={toggleListening}
          className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center transition-all shadow-xl
            ${isListening 
              ? 'bg-danger-500 text-white shadow-danger-500/50' 
              : 'bg-gradient-to-br from-primary-500 to-secondary-500 text-white hover:scale-105'
            }`}
        >
          {isListening ? <Square size={32} /> : <Mic size={40} />}
        </button>
      </div>

      <div className="h-8 mb-6 flex items-end gap-1">
        {isListening ? (
          <>
            <div className="wave-bar"></div>
            <div className="wave-bar"></div>
            <div className="wave-bar"></div>
            <div className="wave-bar"></div>
            <div className="wave-bar"></div>
          </>
        ) : (
          <p className="text-slate-400 font-medium flex items-center gap-2">
            <Volume2 size={18} /> Tap the microphone and describe your symptoms
          </p>
        )}
      </div>

      <div className="w-full max-w-md bg-surface-900/50 border border-white/5 rounded-xl p-4 min-h-[120px]">
        {transcript ? (
          <p className="text-slate-200 text-lg leading-relaxed">{transcript}</p>
        ) : (
          <p className="text-slate-500 italic text-center mt-4">
            "I have been having a severe headache and fever since yesterday..."
          </p>
        )}
      </div>
      
      {isListening && (
        <p className="text-primary-400 text-sm mt-4 animate-pulse">
          Listening... Tap square to stop & analyze
        </p>
      )}
    </div>
  )
}
