'use client'

import { useState, useEffect } from 'react'
import { Smile, Meh, Frown, Brain, BookOpen, Heart, Play, Pause, RotateCcw, TrendingUp, Phone } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts'
import toast from 'react-hot-toast'
import VoiceJournal from '@/app/components/VoiceJournal'

type Mood = 'great' | 'good' | 'okay' | 'low' | 'stressed'

interface MoodHistory {
  date: string
  mood: number
  stress: number
}

export default function WellnessPage() {
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null)
  const [journalEntry, setJournalEntry] = useState('')
  const [stressLevel, setStressLevel] = useState(3)
  const [loading, setLoading] = useState(false)
  const [meditationTime, setMeditationTime] = useState(300) // 5 minutes default
  const [meditationActive, setMeditationActive] = useState(false)
  const [meditationSeconds, setMeditationSeconds] = useState(300)
  const [moodHistory, setMoodHistory] = useState<MoodHistory[]>([
    { date: 'Mon', mood: 4, stress: 3 },
    { date: 'Tue', mood: 5, stress: 2 },
    { date: 'Wed', mood: 3, stress: 4 },
    { date: 'Thu', mood: 4, stress: 3 },
    { date: 'Fri', mood: 5, stress: 2 },
    { date: 'Sat', mood: 5, stress: 1 },
    { date: 'Sun', mood: 4, stress: 2 },
  ])

  const moods = [
    { value: 'great' as Mood, emoji: '😊', label: 'Great', color: 'from-emerald-400 to-teal-500' },
    { value: 'good' as Mood, emoji: '🙂', label: 'Good', color: 'from-cyan-400 to-blue-500' },
    { value: 'okay' as Mood, emoji: '😐', label: 'Okay', color: 'from-amber-400 to-orange-500' },
    { value: 'low' as Mood, emoji: '😔', label: 'Low', color: 'from-orange-400 to-rose-500' },
    { value: 'stressed' as Mood, emoji: '😰', label: 'Stressed', color: 'from-rose-400 to-pink-500' },
  ]

  const journalPrompts = [
    "What made you smile today?",
    "What's one thing you're grateful for?",
    "How did you take care of yourself today?",
    "What challenged you today and how did you handle it?",
    "What are you looking forward to tomorrow?",
  ]

  const groundingTechniques = [
    "5-4-3-2-1: Name 5 things you see, 4 you hear, 3 you can touch, 2 you smell, 1 you taste",
    "Deep breathing: Breathe in for 4, hold for 4, out for 4, repeat 5 times",
    "Progressive muscle relaxation: Tense and release each muscle group",
    "Take a short walk outside and notice nature",
    "Write down 3 things going well right now",
  ]

  const mentalHealthResources = [
    { name: "National Suicide Prevention Lifeline", number: "988", description: "24/7 crisis support" },
    { name: "Crisis Text Line", number: "Text HOME to 741741", description: "Free 24/7 text support" },
    { name: "SAMHSA Helpline", number: "1-800-662-4357", description: "Mental health & substance abuse" },
    { name: "NAMI HelpLine", number: "1-800-950-6264", description: "Mental health information & support" },
  ]

  useEffect(() => {
    loadTodayWellness()
  }, [])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (meditationActive && meditationSeconds > 0) {
      interval = setInterval(() => {
        setMeditationSeconds(prev => prev - 1)
      }, 1000)
    } else if (meditationSeconds === 0) {
      setMeditationActive(false)
      toast.success('Meditation complete! 🧘 Great job!', { duration: 5000 })
      setMeditationSeconds(meditationTime)
    }
    return () => clearInterval(interval)
  }, [meditationActive, meditationSeconds, meditationTime])

  const toggleMeditation = () => {
    setMeditationActive(!meditationActive)
  }

  const resetMeditation = () => {
    setMeditationActive(false)
    setMeditationSeconds(meditationTime)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const loadTodayWellness = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/wellness/today`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        if (data.entry) {
          setSelectedMood(data.entry.mood)
          setJournalEntry(data.entry.journal_text || '')
          setStressLevel(data.entry.stress_level || 3)
        }
      }
    } catch (error) {
      console.error('Failed to load wellness data:', error)
    }
  }

  const handleSave = async () => {
    if (!selectedMood) {
      toast.error('Please select your mood first')
      return
    }

    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        toast.error('Please login first')
        return
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/wellness/log`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          mood: selectedMood,
          journal_text: journalEntry,
          stress_level: stressLevel,
        }),
      })

      if (response.ok) {
        toast.success('Wellness check saved!')
      } else {
        toast.error('Failed to save wellness check')
      }
    } catch (error) {
      toast.error('Network error. Please try again.')
      console.error('Save wellness error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 p-6 space-y-8 overflow-hidden">
      {/* Animated Background with Particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-emerald-400/20 via-teal-500/20 to-transparent rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-fuchsia-500/20 via-purple-500/20 to-transparent rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-cyan-400/15 to-transparent rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        
        {/* Floating Particles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-2 h-2 rounded-full animate-float ${
              i % 3 === 0 ? 'bg-emerald-400/40' :
              i % 3 === 1 ? 'bg-violet-400/40' : 'bg-pink-400/40'
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 space-y-6">
      {/* Header */}
      <div className="relative bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-3xl p-8 shadow-2xl shadow-emerald-500/20 border border-white/20 overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tight">Mental Wellness</h1>
          <p className="text-emerald-100 text-lg">Reflect, journal, and ground yourself — ethically and safely</p>
        </div>
      </div>

      {/* Important Notice */}
      <div className="relative bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-cyan-500/10 border-2 border-emerald-400/40 rounded-3xl p-6 backdrop-blur-2xl shadow-xl group hover:shadow-emerald-500/30 transition-all duration-300">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/5 to-teal-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
        <div className="relative z-10 flex items-start space-x-4">
          <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0">
            <Heart className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-black text-emerald-200 text-lg mb-2">Safe & Ethical</h3>
            <p className="text-sm text-emerald-100/90 leading-relaxed">
              ⚠️ This is not therapy or medical diagnosis. If you're in crisis, please contact a mental health professional.
              This tool helps with daily reflection only.
            </p>
          </div>
        </div>
      </div>

      {/* Daily Mood Check */}
      <div className="bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 p-8">
        <div className="flex items-center space-x-4 mb-6">
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl animate-pulse opacity-50"></div>
            <div className="relative w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg shadow-cyan-500/50">
              <Smile className="w-8 h-8 text-white" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-black text-white">How are you feeling today?</h2>
            <p className="text-sm text-gray-400">Choose what resonates with you</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {moods.map((mood) => (
            <button
              key={mood.value}
              onClick={() => setSelectedMood(mood.value)}
              className={`group relative p-6 border-2 rounded-2xl transition-all duration-300 transform ${
                selectedMood === mood.value
                  ? `bg-gradient-to-br ${mood.color} bg-opacity-20 border-white/40 shadow-2xl scale-105`
                  : 'bg-white/5 border-white/20 hover:border-white/40 hover:scale-105 backdrop-blur-xl'
              }`}
            >
              <div className="text-5xl mb-3 transform group-hover:scale-110 transition-transform">{mood.emoji}</div>
              <div className="text-sm font-bold text-white">{mood.label}</div>
              {selectedMood === mood.value && (
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br ${mood.color} opacity-10 animate-pulse"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Stress Reflection */}
      <div className="bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 p-8">
        <div className="flex items-center space-x-4 mb-6">
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-400 to-fuchsia-500 rounded-2xl animate-pulse opacity-50"></div>
            <div className="relative w-16 h-16 bg-gradient-to-br from-violet-400 to-fuchsia-500 rounded-2xl flex items-center justify-center shadow-lg shadow-violet-500/50">
              <Brain className="w-8 h-8 text-white" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-black text-white">Stress Level Check</h2>
            <p className="text-sm text-gray-400">No judgment, just awareness</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400 font-medium">Low</span>
            <div className="text-center">
              <div className="text-5xl font-black bg-gradient-to-r from-violet-300 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                {stressLevel}
              </div>
              <div className="text-xs text-gray-400 font-bold">/10</div>
            </div>
            <span className="text-sm text-gray-400 font-medium">High</span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            value={stressLevel}
            onChange={(e) => setStressLevel(parseInt(e.target.value))}
            className="w-full h-3 bg-gray-700/50 rounded-lg appearance-none cursor-pointer accent-violet-500 hover:h-4 transition-all"
            style={{
              background: `linear-gradient(to right, #a78bfa 0%, #a78bfa ${(stressLevel / 10) * 100}%, #374151 ${(stressLevel / 10) * 100}%, #374151 100%)`
            }}
          />
        </div>

        {stressLevel >= 7 && (
          <div className="mt-6 p-6 bg-gradient-to-r from-violet-500/20 via-fuchsia-500/20 to-pink-500/20 border-2 border-fuchsia-400/40 rounded-2xl backdrop-blur-xl animate-fade-in">
            <p className="text-sm text-fuchsia-200 font-bold mb-3 flex items-center">
              <span className="text-2xl mr-2">🌿</span>
              Grounding Technique Suggestion:
            </p>
            <p className="text-sm text-fuchsia-100 leading-relaxed">
              {groundingTechniques[Math.floor(Math.random() * groundingTechniques.length)]}
            </p>
          </div>
        )}
      </div>

      {/* Guided Journaling */}
      <div className="bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 p-8">
        <div className="flex items-center space-x-4 mb-6">
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl animate-pulse opacity-50"></div>
            <div className="relative w-16 h-16 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/50">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-black text-white">Guided Journal</h2>
            <p className="text-sm text-gray-400">Reflect at your own pace</p>
          </div>
        </div>

        <div className="mb-6 p-6 bg-gradient-to-r from-emerald-500/20 via-teal-500/20 to-cyan-500/20 border-2 border-emerald-400/40 rounded-2xl backdrop-blur-xl">
          <p className="text-sm text-emerald-200 font-bold mb-3 flex items-center">
            <span className="text-2xl mr-2">✨</span>
            Today's Prompt:
          </p>
          <p className="text-emerald-100 italic text-lg leading-relaxed">
            "{journalPrompts[new Date().getDay() % journalPrompts.length]}"
          </p>
        </div>

        <textarea
          value={journalEntry}
          onChange={(e) => setJournalEntry(e.target.value)}
          placeholder="Write your thoughts here... This is private and safe."
          className="w-full h-48 px-5 py-4 bg-white/10 border-2 border-white/20 rounded-2xl focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 resize-none text-white placeholder-gray-500 backdrop-blur-xl transition-all"
        />

        <div className="mt-3 flex items-center justify-between text-xs text-gray-400 font-medium">
          <span>{journalEntry.length} characters</span>
          <span className="flex items-center space-x-2">
            <span>🔒</span>
            <span>Your entries are private</span>
          </span>
        </div>
      </div>

      {/* Weekly Mood Summary */}
      <div className="bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-black text-white">Weekly Mood & Stress Trends</h2>
            <p className="text-sm text-gray-400 mt-1">Track your emotional patterns</p>
          </div>
          <div className="p-3 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl shadow-lg">
            <TrendingUp className="w-7 h-7 text-white" />
          </div>
        </div>
        
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={moodHistory}>
            <defs>
              <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#34d399" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#34d399" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorStress" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f472b6" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#f472b6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="date" stroke="#9CA3AF" style={{ fontSize: '14px', fontWeight: 'bold' }} />
            <YAxis domain={[0, 5]} stroke="#9CA3AF" style={{ fontSize: '14px' }} />
            <Tooltip 
              contentStyle={{
                backgroundColor: '#1F2937', 
                border: '2px solid #374151', 
                borderRadius: '16px', 
                color: '#fff',
                padding: '12px',
                fontWeight: 'bold'
              }} 
            />
            <Area type="monotone" dataKey="mood" stroke="#34d399" fillOpacity={1} fill="url(#colorMood)" strokeWidth={3} name="Mood Level" />
            <Area type="monotone" dataKey="stress" stroke="#f472b6" fillOpacity={1} fill="url(#colorStress)" strokeWidth={3} name="Stress Level" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Meditation Timer */}
      <div className="relative bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 rounded-3xl shadow-2xl shadow-fuchsia-500/30 p-10 text-white border-2 border-white/20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
        <div className="relative z-10 text-center">
          <h2 className="text-3xl font-black mb-3 flex items-center justify-center space-x-2">
            <span className="text-4xl">🧘</span>
            <span>Guided Meditation Timer</span>
          </h2>
          <p className="text-purple-100 text-lg mb-8">Take a moment to breathe and relax</p>
          
          <div className="relative bg-white/20 backdrop-blur-xl rounded-3xl p-10 mb-8 border-2 border-white/30 shadow-2xl">
            {/* Circular Progress */}
            <div className="relative w-48 h-48 mx-auto mb-6">
              <svg className="w-48 h-48 transform -rotate-90">
                <circle cx="96" cy="96" r="90" fill="none" stroke="#ffffff20" strokeWidth="8" />
                <circle 
                  cx="96" 
                  cy="96" 
                  r="90" 
                  fill="none" 
                  stroke="#ffffff" 
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${(meditationSeconds / meditationTime) * 565.48} 565.48`}
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-7xl font-black text-white drop-shadow-lg">{formatTime(meditationSeconds)}</div>
              </div>
            </div>
            
            <div className="flex items-center justify-center space-x-6">
              <button
                onClick={toggleMeditation}
                className="flex items-center space-x-3 px-8 py-4 bg-white text-violet-600 rounded-2xl hover:bg-purple-50 transition font-black text-lg shadow-xl transform hover:scale-110"
              >
                {meditationActive ? (
                  <>
                    <Pause className="w-6 h-6" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-6 h-6" />
                    <span>Start</span>
                  </>
                )}
              </button>
              
              <button
                onClick={resetMeditation}
                className="flex items-center space-x-3 px-8 py-4 bg-white/30 hover:bg-white/40 rounded-2xl transition font-bold text-lg backdrop-blur-xl transform hover:scale-110"
              >
                <RotateCcw className="w-6 h-6" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center space-x-4">
            {[5, 10, 15, 20].map((mins) => (
              <button
                key={mins}
                onClick={() => {
                  setMeditationTime(mins * 60)
                  setMeditationSeconds(mins * 60)
                  setMeditationActive(false)
                }}
                className={`px-6 py-3 rounded-xl transition transform hover:scale-110 ${
                  meditationTime === mins * 60
                    ? 'bg-white text-violet-600 font-black shadow-lg'
                    : 'bg-white/20 hover:bg-white/30 font-bold backdrop-blur-xl border border-white/30'
                }`}
              >
                {mins} min
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* AI Summary */}
      <div className="relative bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-violet-500/10 border-2 border-cyan-400/40 rounded-3xl p-6 backdrop-blur-2xl group hover:shadow-2xl hover:shadow-cyan-500/30 transition-all duration-300">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/5 to-violet-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
        <div className="relative z-10">
          <h3 className="font-black text-lg mb-3 flex items-center space-x-2">
            <span className="text-3xl animate-pulse">🤖</span>
            <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-300 bg-clip-text text-transparent">AI Emotional Trend Summary</span>
          </h3>
          <p className="text-gray-200 leading-relaxed">
            Your mood has been stable this week. You mentioned gratitude in 4 out of 5 journal entries. 
            Continue what you're doing — self-reflection seems to help you!
          </p>
        </div>
      </div>

      {/* Save Button */}
      <button
        onClick={handleSave}
        disabled={loading || !selectedMood}
        className="relative w-full py-6 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white font-black text-xl rounded-2xl hover:shadow-2xl hover:shadow-emerald-500/50 transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden group"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
        {loading ? (
          <span className="flex items-center justify-center space-x-3 relative z-10">
            <svg className="animate-spin h-7 w-7" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Saving Your Reflection...</span>
          </span>
        ) : !selectedMood ? (
          <span className="relative z-10">Select your mood first</span>
        ) : (
          <span className="relative z-10 flex items-center justify-center space-x-2">
            <span>Save Today's Wellness Check</span>
            <span className="text-2xl">✨</span>
          </span>
        )}
      </button>

      {/* Grounding Techniques Library */}
      <div className="bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 p-8">
        <h2 className="text-2xl font-black text-white mb-6 flex items-center space-x-2">
          <span className="text-3xl">🌿</span>
          <span>Grounding Techniques Library</span>
        </h2>
        <div className="grid grid-cols-1 gap-4">
          {groundingTechniques.map((technique, index) => (
            <div 
              key={index} 
              className="group p-6 bg-gradient-to-r from-violet-500/10 via-purple-500/10 to-fuchsia-500/10 border-2 border-violet-400/30 rounded-2xl backdrop-blur-xl hover:border-violet-400/60 hover:shadow-lg hover:shadow-violet-500/30 transition-all duration-300 transform hover:scale-[1.02]"
            >
              <div className="flex items-start space-x-3">
                <div className="text-2xl flex-shrink-0">•</div>
                <p className="text-sm text-violet-100 leading-relaxed group-hover:text-white transition-colors">{technique}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mental Health Resources */}
      <div className="bg-red-500/10 border-2 border-red-500/30 rounded-3xl p-8 backdrop-blur-2xl">
        <div className="flex items-start space-x-4 mb-6">
          <Phone className="w-8 h-8 text-red-400 flex-shrink-0 mt-1" />
          <div>
            <h2 className="text-2xl font-black text-red-300 mb-3">Crisis Support Resources</h2>
            <p className="text-sm text-red-200 leading-relaxed">
              If you're in crisis or need immediate support, these resources are available 24/7:
            </p>
          </div>
        </div>
        
        <div className="space-y-4">
          {mentalHealthResources.map((resource, index) => (
            <div key={index} className="p-6 bg-white/10 rounded-2xl border border-red-500/20 backdrop-blur-xl hover:bg-white/15 transition">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-black text-white text-lg">{resource.name}</h3>
                  <p className="text-sm text-gray-300 mt-2">{resource.description}</p>
                </div>
                <a
                  href={`tel:${resource.number.replace(/[^0-9]/g, '')}`}
                  className="ml-4 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-bold whitespace-nowrap transition shadow-lg transform hover:scale-110"
                >
                  {resource.number}
                </a>
              </div>
            </div>
          ))}
        </div>
        
        <p className="text-sm text-red-300 mt-6 text-center font-bold">
          ❤️ You are not alone. Help is available. Please reach out.
        </p>
      </div>

      {/* Voice Journal */}
      <VoiceJournal />
    </div>
    </div>
  )
}
