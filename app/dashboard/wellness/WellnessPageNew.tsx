'use client'

import { useState, useEffect } from 'react'
import { 
  Heart, Smile, Meh, Frown, Zap, Battery, Brain, Moon, Users,
  TrendingUp, TrendingDown, AlertCircle, CheckCircle2, Wind,
  Activity, Coffee, Book, Sun, Cloud, CloudRain, CloudDrizzle,
  Sparkles, Target, Award, Calendar, BarChart3, MessageSquare,
  Plus, X, ChevronRight, Play, Eye, Droplet, ChevronDown,
  RefreshCcw, Flame, Star, Shield, Phone, LifeBuoy
} from 'lucide-react'
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Area, AreaChart, PieChart, Pie, Cell
} from 'recharts'

// ==============================
// TYPES & INTERFACES
// ==============================

type WellnessState = 'balanced' | 'slightly_drained' | 'overloaded' | 'recovering'
type Mood = 'great' | 'good' | 'okay' | 'low'
type EnergyLevel = 'low' | 'medium' | 'high'
type StressLevel = 'low' | 'medium' | 'high'
type PillarStatus = 'good' | 'okay' | 'needs_care'

interface DailyCheckIn {
  id: string
  date: string
  mood: Mood
  energy: EnergyLevel
  stress: StressLevel
  note?: string
  timestamp: string
}

interface WellnessPillar {
  id: 'mind' | 'body' | 'rest' | 'selfcare' | 'social'
  name: string
  status: PillarStatus
  insight: string
  score: number
  icon: any
  color: string
}

interface InfluencingFactor {
  factor: string
  impact: 'positive' | 'negative'
  value: string
}

interface WellnessWin {
  id: string
  text: string
  date: string
  auto: boolean
}

interface DayPattern {
  type: 'good' | 'bad'
  factors: string[]
}

interface ReflectionEntry {
  id: string
  date: string
  affected: string
  helped: string
  timestamp: string
}

interface QuickAction {
  id: string
  title: string
  description: string
  duration: string
  icon: any
  path: string
  color: string
}

// ==============================
// CONSTANTS
// ==============================

const WELLNESS_STATES = {
  balanced: {
    label: 'Balanced',
    icon: Sun,
    color: 'from-green-500 to-emerald-500',
    emoji: '🌱'
  },
  slightly_drained: {
    label: 'Slightly Drained',
    icon: Cloud,
    color: 'from-blue-500 to-cyan-500',
    emoji: '🌥'
  },
  overloaded: {
    label: 'Overloaded',
    icon: CloudRain,
    color: 'from-red-500 to-orange-500',
    emoji: '🌧'
  },
  recovering: {
    label: 'Recovering',
    icon: CloudDrizzle,
    color: 'from-purple-500 to-pink-500',
    emoji: '🌤'
  }
}

const MOOD_OPTIONS = [
  { value: 'great', emoji: '😄', label: 'Great', color: 'text-green-400' },
  { value: 'good', emoji: '🙂', label: 'Good', color: 'text-blue-400' },
  { value: 'okay', emoji: '😐', label: 'Okay', color: 'text-yellow-400' },
  { value: 'low', emoji: '😔', label: 'Low', color: 'text-gray-400' }
]

const QUICK_ACTIONS: QuickAction[] = [
  {
    id: '1',
    title: '2-Min Breathing',
    description: 'Box breathing to calm down',
    duration: '2 min',
    icon: Wind,
    path: '/dashboard/selfcare',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: '2',
    title: 'Short Walk',
    description: 'Step outside for fresh air',
    duration: '5 min',
    icon: Activity,
    path: '/dashboard/fitness',
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: '3',
    title: 'Drink Water',
    description: 'Hydrate your body',
    duration: '1 min',
    icon: Droplet,
    path: '/dashboard/nutrition',
    color: 'from-cyan-500 to-blue-500'
  },
  {
    id: '4',
    title: 'Write One Thought',
    description: 'Quick mental release',
    duration: '3 min',
    icon: MessageSquare,
    path: '/dashboard/wellness',
    color: 'from-purple-500 to-pink-500'
  }
]

export default function WellnessPageNew() {
  // ==============================
  // STATE
  // ==============================
  const [checkIns, setCheckIns] = useState<DailyCheckIn[]>([])
  const [reflections, setReflections] = useState<ReflectionEntry[]>([])
  const [wins, setWins] = useState<WellnessWin[]>([])
  
  // UI State
  const [showCheckIn, setShowCheckIn] = useState(false)
  const [showReflection, setShowReflection] = useState(false)
  const [showBurnoutReset, setShowBurnoutReset] = useState(false)
  const [expandedSection, setExpandedSection] = useState<string | null>(null)
  
  // Form State
  const [checkInForm, setCheckInForm] = useState({
    mood: 'good' as Mood,
    energy: 'medium' as EnergyLevel,
    stress: 'medium' as StressLevel,
    note: ''
  })
  
  const [reflectionForm, setReflectionForm] = useState({
    affected: '',
    helped: ''
  })

  // ==============================
  // LOCALSTORAGE
  // ==============================
  useEffect(() => {
    const saved = {
      checkIns: localStorage.getItem('wellness_checkins'),
      reflections: localStorage.getItem('wellness_reflections'),
      wins: localStorage.getItem('wellness_wins')
    }

    if (saved.checkIns) setCheckIns(JSON.parse(saved.checkIns))
    if (saved.reflections) setReflections(JSON.parse(saved.reflections))
    if (saved.wins) setWins(JSON.parse(saved.wins))
  }, [])

  useEffect(() => {
    localStorage.setItem('wellness_checkins', JSON.stringify(checkIns))
  }, [checkIns])

  useEffect(() => {
    localStorage.setItem('wellness_reflections', JSON.stringify(reflections))
  }, [reflections])

  useEffect(() => {
    localStorage.setItem('wellness_wins', JSON.stringify(wins))
  }, [wins])

  // ==============================
  // CORE FUNCTIONS
  // ==============================
  
  const saveCheckIn = () => {
    const today = new Date().toISOString().split('T')[0]
    const existing = checkIns.find(c => c.date === today)
    
    if (existing) {
      setCheckIns(checkIns.map(c => 
        c.date === today 
          ? { ...c, ...checkInForm, timestamp: new Date().toISOString() }
          : c
      ))
    } else {
      const checkIn: DailyCheckIn = {
        id: Date.now().toString(),
        date: today,
        ...checkInForm,
        timestamp: new Date().toISOString()
      }
      setCheckIns([checkIn, ...checkIns])
    }
    
    // Auto-detect wins
    if (checkInForm.energy === 'high') {
      addWin('You have high energy today!', true)
    }
    if (checkInForm.stress === 'low') {
      addWin('You\'re managing stress well', true)
    }
    
    setShowCheckIn(false)
  }
  
  const saveReflection = () => {
    const today = new Date().toISOString().split('T')[0]
    const existing = reflections.find(r => r.date === today)
    
    if (existing) {
      setReflections(reflections.map(r => 
        r.date === today 
          ? { ...r, ...reflectionForm, timestamp: new Date().toISOString() }
          : r
      ))
    } else {
      const reflection: ReflectionEntry = {
        id: Date.now().toString(),
        date: today,
        ...reflectionForm,
        timestamp: new Date().toISOString()
      }
      setReflections([reflection, ...reflections])
    }
    
    setReflectionForm({ affected: '', helped: '' })
    setShowReflection(false)
  }
  
  const addWin = (text: string, auto: boolean = false) => {
    const today = new Date().toISOString().split('T')[0]
    const win: WellnessWin = {
      id: Date.now().toString(),
      text,
      date: today,
      auto
    }
    setWins([win, ...wins])
  }
  
  const activateBurnoutReset = () => {
    // Reset expectations and provide gentle guidance
    setShowBurnoutReset(true)
  }

  // ==============================
  // ANALYTICS & INSIGHTS
  // ==============================
  
  const getTodayCheckIn = () => {
    const today = new Date().toISOString().split('T')[0]
    return checkIns.find(c => c.date === today)
  }
  
  const getWellnessScore = () => {
    const todayCheckIn = getTodayCheckIn()
    if (!todayCheckIn) return 75 // Default
    
    const moodScore = { great: 100, good: 80, okay: 60, low: 40 }[todayCheckIn.mood]
    const energyScore = { high: 100, medium: 70, low: 40 }[todayCheckIn.energy]
    const stressScore = { low: 100, medium: 70, high: 40 }[todayCheckIn.stress]
    
    return Math.round((moodScore + energyScore + stressScore) / 3)
  }
  
  const getWellnessState = (): WellnessState => {
    const score = getWellnessScore()
    if (score >= 80) return 'balanced'
    if (score >= 60) return 'recovering'
    if (score >= 40) return 'slightly_drained'
    return 'overloaded'
  }
  
  const getStateExplanation = () => {
    const todayCheckIn = getTodayCheckIn()
    if (!todayCheckIn) return 'Complete your check-in to get insights'
    
    const parts = []
    if (todayCheckIn.energy === 'high') parts.push('high energy')
    if (todayCheckIn.energy === 'low') parts.push('low energy')
    if (todayCheckIn.stress === 'high') parts.push('high stress')
    if (todayCheckIn.mood === 'low') parts.push('low mood')
    
    if (parts.length === 0) return 'Things are looking good today'
    return parts.join(', ')
  }
  
  const getInfluencingFactors = (): InfluencingFactor[] => {
    const todayCheckIn = getTodayCheckIn()
    if (!todayCheckIn) return []
    
    const factors: InfluencingFactor[] = []
    
    // Mock data - in real app, pull from other domains
    if (todayCheckIn.stress === 'high') {
      factors.push({ factor: 'Workload', impact: 'negative', value: 'High' })
    }
    if (todayCheckIn.energy === 'low') {
      factors.push({ factor: 'Sleep', impact: 'negative', value: 'Low' })
    }
    if (todayCheckIn.mood === 'great') {
      factors.push({ factor: 'Self-care', impact: 'positive', value: 'Good' })
    }
    
    return factors
  }
  
  const getWellnessPillars = (): WellnessPillar[] => {
    const todayCheckIn = getTodayCheckIn()
    
    return [
      {
        id: 'mind',
        name: 'Mind',
        status: todayCheckIn?.mood === 'great' || todayCheckIn?.mood === 'good' ? 'good' : todayCheckIn?.mood === 'okay' ? 'okay' : 'needs_care',
        insight: todayCheckIn?.mood === 'low' ? 'Mood lower than usual' : 'Mental state is stable',
        score: todayCheckIn ? { great: 100, good: 80, okay: 60, low: 40 }[todayCheckIn.mood] : 75,
        icon: Brain,
        color: 'from-purple-500 to-indigo-500'
      },
      {
        id: 'body',
        name: 'Body',
        status: todayCheckIn?.energy === 'high' ? 'good' : todayCheckIn?.energy === 'medium' ? 'okay' : 'needs_care',
        insight: todayCheckIn?.energy === 'low' ? 'Energy levels are low' : 'Physical energy is good',
        score: todayCheckIn ? { high: 100, medium: 70, low: 40 }[todayCheckIn.energy] : 70,
        icon: Activity,
        color: 'from-green-500 to-emerald-500'
      },
      {
        id: 'rest',
        name: 'Rest',
        status: 'okay',
        insight: 'Sleep pattern is consistent',
        score: 75,
        icon: Moon,
        color: 'from-indigo-500 to-purple-500'
      },
      {
        id: 'selfcare',
        name: 'Self-Care',
        status: todayCheckIn?.stress === 'low' ? 'good' : 'okay',
        insight: todayCheckIn?.stress === 'high' ? 'Need more self-care time' : 'Taking care of yourself',
        score: todayCheckIn ? { low: 100, medium: 70, high: 40 }[todayCheckIn.stress] : 70,
        icon: Heart,
        color: 'from-pink-500 to-rose-500'
      },
      {
        id: 'social',
        name: 'Social',
        status: 'okay',
        insight: 'Social connections are balanced',
        score: 70,
        icon: Users,
        color: 'from-blue-500 to-cyan-500'
      }
    ]
  }
  
  const getEnergyLoad = () => {
    const todayCheckIn = getTodayCheckIn()
    return {
      mental: todayCheckIn?.stress === 'high' ? 'high' : todayCheckIn?.stress === 'medium' ? 'medium' : 'low',
      physical: todayCheckIn?.energy === 'low' ? 'high' : todayCheckIn?.energy === 'medium' ? 'medium' : 'low',
      emotional: todayCheckIn?.mood === 'low' ? 'high' : todayCheckIn?.mood === 'okay' ? 'medium' : 'low'
    }
  }
  
  const getWellnessTimeline = () => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date()
      date.setDate(date.getDate() - (6 - i))
      return date.toISOString().split('T')[0]
    })
    
    return last7Days.map(date => {
      const checkIn = checkIns.find(c => c.date === date)
      const moodScore = checkIn ? { great: 4, good: 3, okay: 2, low: 1 }[checkIn.mood] : 0
      const energyScore = checkIn ? { high: 3, medium: 2, low: 1 }[checkIn.energy] : 0
      
      return {
        date: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
        fullDate: date,
        mood: moodScore,
        energy: energyScore,
        checkIn
      }
    })
  }
  
  const getGoodDayPattern = (): DayPattern => {
    // Analyze good days
    const goodDays = checkIns.filter(c => c.mood === 'great' || c.mood === 'good')
    // Mock - in real app, analyze cross-domain data
    return {
      type: 'good',
      factors: ['Morning walk', 'Good sleep', 'Self-care time', 'Social connection']
    }
  }
  
  const getBadDayPattern = (): DayPattern => {
    // Analyze bad days
    const badDays = checkIns.filter(c => c.mood === 'low')
    return {
      type: 'bad',
      factors: ['Late screen time', 'Skipped self-care', 'High workload', 'Poor sleep']
    }
  }
  
  const getTodayWin = () => {
    const today = new Date().toISOString().split('T')[0]
    return wins.filter(w => w.date === today).slice(0, 3)
  }
  
  const getBurnoutRisk = (): 'low' | 'medium' | 'high' => {
    const last7Days = checkIns.slice(0, 7)
    if (last7Days.length < 3) return 'low'
    
    const highStressDays = last7Days.filter(c => c.stress === 'high').length
    const lowEnergyDays = last7Days.filter(c => c.energy === 'low').length
    const lowMoodDays = last7Days.filter(c => c.mood === 'low').length
    
    const riskScore = highStressDays + lowEnergyDays + lowMoodDays
    
    if (riskScore >= 5) return 'high'
    if (riskScore >= 3) return 'medium'
    return 'low'
  }
  
  const getWeeklySummary = () => {
    const last7Days = checkIns.slice(0, 7)
    if (last7Days.length === 0) return null
    
    const avgMood = last7Days.reduce((sum, c) => 
      sum + { great: 4, good: 3, okay: 2, low: 1 }[c.mood], 0
    ) / last7Days.length
    
    const trend = avgMood >= 3 ? 'improving' : avgMood >= 2 ? 'stable' : 'declining'
    
    return {
      checkInsCount: last7Days.length,
      trend,
      avgMood: Math.round(avgMood * 25), // Convert to percentage
      insight: trend === 'improving' ? 'Your wellness is trending upward' : 
               trend === 'stable' ? 'Your wellness is stable' :
               'Your wellness needs attention',
      suggestion: trend === 'declining' ? 'Consider increasing self-care and rest' : 
                  'Keep up the good habits'
    }
  }

  // ==============================
  // RENDER DATA
  // ==============================
  
  const wellnessScore = getWellnessScore()
  const wellnessState = getWellnessState()
  const stateConfig = WELLNESS_STATES[wellnessState]
  const stateExplanation = getStateExplanation()
  const todayCheckIn = getTodayCheckIn()
  const influencingFactors = getInfluencingFactors()
  const wellnessPillars = getWellnessPillars()
  const energyLoad = getEnergyLoad()
  const wellnessTimeline = getWellnessTimeline()
  const goodDayPattern = getGoodDayPattern()
  const badDayPattern = getBadDayPattern()
  const todayWins = getTodayWin()
  const burnoutRisk = getBurnoutRisk()
  const weeklySummary = getWeeklySummary()

  // ==============================
  // RENDER
  // ==============================
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-500 rounded-2xl mb-4">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent mb-2">
            Wellness Dashboard
          </h1>
          <p className="text-gray-400 text-lg">How are you doing today?</p>
        </div>

        {/* SECTION 1: OVERALL WELLNESS STATE */}
        <div className={`bg-gradient-to-br ${stateConfig.color} bg-opacity-10 backdrop-blur-xl rounded-3xl p-8 border border-white/10`}>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${stateConfig.color} flex items-center justify-center`}>
                <stateConfig.icon className="w-8 h-8 text-white" />
              </div>
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-3xl">{stateConfig.emoji}</span>
                  <h2 className="text-3xl font-black text-white">{stateConfig.label}</h2>
                </div>
                <p className="text-gray-300">{stateExplanation}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-400 mb-1">Wellness Score</p>
              <p className="text-5xl font-black text-white">{wellnessScore}</p>
              <p className="text-xs text-gray-500">out of 100</p>
            </div>
          </div>
        </div>

        {/* SECTION 2: DAILY CHECK-IN */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-black text-white flex items-center">
              <Heart className="w-6 h-6 mr-2 text-pink-400" />
              Daily Wellness Check-In
            </h2>
            <button
              onClick={() => setShowCheckIn(true)}
              className="px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-xl text-white font-bold hover:shadow-lg transition-all flex items-center"
            >
              <Plus className="w-4 h-4 mr-2" />
              {todayCheckIn ? 'Update' : 'Check In'}
            </button>
          </div>
          
          {todayCheckIn ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white/5 rounded-2xl p-4">
                <p className="text-sm text-gray-400 mb-2">Mood</p>
                <div className="flex items-center space-x-2">
                  <span className="text-3xl">
                    {MOOD_OPTIONS.find(m => m.value === todayCheckIn.mood)?.emoji}
                  </span>
                  <span className="text-xl font-bold text-white capitalize">{todayCheckIn.mood}</span>
                </div>
              </div>
              
              <div className="bg-white/5 rounded-2xl p-4">
                <p className="text-sm text-gray-400 mb-2">Energy</p>
                <div className="flex items-center space-x-2">
                  <Zap className={`w-6 h-6 ${
                    todayCheckIn.energy === 'high' ? 'text-green-400' :
                    todayCheckIn.energy === 'medium' ? 'text-yellow-400' :
                    'text-red-400'
                  }`} />
                  <span className="text-xl font-bold text-white capitalize">{todayCheckIn.energy}</span>
                </div>
              </div>
              
              <div className="bg-white/5 rounded-2xl p-4">
                <p className="text-sm text-gray-400 mb-2">Stress</p>
                <div className="flex items-center space-x-2">
                  <Activity className={`w-6 h-6 ${
                    todayCheckIn.stress === 'low' ? 'text-green-400' :
                    todayCheckIn.stress === 'medium' ? 'text-yellow-400' :
                    'text-red-400'
                  }`} />
                  <span className="text-xl font-bold text-white capitalize">{todayCheckIn.stress}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-400 mb-4">You haven't checked in today yet</p>
              <button
                onClick={() => setShowCheckIn(true)}
                className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 rounded-xl text-white font-bold hover:shadow-lg transition-all"
              >
                Take 30 Seconds to Check In
              </button>
            </div>
          )}
        </div>

        {/* SECTION 3: WHY DO I FEEL THIS WAY? */}
        {influencingFactors.length > 0 && (
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-4 flex items-center">
              <Target className="w-6 h-6 mr-2 text-blue-400" />
              Why Do I Feel This Way?
            </h2>
            
            <div className="space-y-3">
              {influencingFactors.map((factor, index) => (
                <div key={index} className="flex items-center justify-between bg-white/5 rounded-xl p-4">
                  <div className="flex items-center space-x-3">
                    {factor.impact === 'negative' ? (
                      <TrendingDown className="w-5 h-5 text-red-400" />
                    ) : (
                      <TrendingUp className="w-5 h-5 text-green-400" />
                    )}
                    <span className="text-white font-bold">{factor.factor}</span>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                    factor.impact === 'negative' ? 'bg-red-500/20 text-red-300' : 'bg-green-500/20 text-green-300'
                  }`}>
                    {factor.value}
                  </span>
                </div>
              ))}
            </div>
            
            <p className="text-sm text-gray-400 mt-4 italic">
              These factors most affected your wellness today
            </p>
          </div>
        )}

        {/* SECTION 4: WELLNESS PILLARS */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
          <h2 className="text-2xl font-black text-white mb-6 flex items-center">
            <BarChart3 className="w-6 h-6 mr-2 text-purple-400" />
            Wellness Pillars
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {wellnessPillars.map(pillar => {
              const Icon = pillar.icon
              return (
                <div key={pillar.id} className="bg-white/5 rounded-2xl p-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${pillar.color} flex items-center justify-center mb-3`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">{pillar.name}</h3>
                  <div className="flex items-center space-x-2 mb-2">
                    {pillar.status === 'good' && <CheckCircle2 className="w-4 h-4 text-green-400" />}
                    {pillar.status === 'okay' && <AlertCircle className="w-4 h-4 text-yellow-400" />}
                    {pillar.status === 'needs_care' && <AlertCircle className="w-4 h-4 text-red-400" />}
                    <span className={`text-sm font-bold capitalize ${
                      pillar.status === 'good' ? 'text-green-400' :
                      pillar.status === 'okay' ? 'text-yellow-400' :
                      'text-red-400'
                    }`}>
                      {pillar.status === 'needs_care' ? 'Needs Care' : pillar.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400">{pillar.insight}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* SECTION 5: DO ONE THING NOW */}
        <div className="bg-gradient-to-br from-amber-500/20 via-orange-500/20 to-pink-500/20 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-amber-500/30">
          <h2 className="text-2xl font-black text-white mb-4 flex items-center">
            <Sparkles className="w-6 h-6 mr-2 text-amber-400" />
            Do One Thing Now
          </h2>
          <p className="text-gray-300 mb-6">Gentle actions to feel better right now</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {QUICK_ACTIONS.slice(0, 2).map(action => {
              const Icon = action.icon
              return (
                <button
                  key={action.id}
                  onClick={() => window.location.href = action.path}
                  className={`bg-gradient-to-br ${action.color} hover:opacity-90 rounded-2xl p-6 transition-all text-left`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <Icon className="w-8 h-8 text-white" />
                    <span className="text-sm text-white/80">{action.duration}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{action.title}</h3>
                  <p className="text-white/80 text-sm">{action.description}</p>
                </button>
              )
            })}
          </div>
        </div>

        {/* SECTION 6: ENERGY & LOAD */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
          <h2 className="text-2xl font-black text-white mb-6 flex items-center">
            <Battery className="w-6 h-6 mr-2 text-green-400" />
            Energy & Load Awareness
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white/5 rounded-2xl p-4">
              <p className="text-sm text-gray-400 mb-2">Mental Load</p>
              <div className="flex items-center space-x-2">
                <Brain className={`w-6 h-6 ${
                  energyLoad.mental === 'low' ? 'text-green-400' :
                  energyLoad.mental === 'medium' ? 'text-yellow-400' :
                  'text-red-400'
                }`} />
                <span className="text-xl font-bold text-white capitalize">{energyLoad.mental}</span>
              </div>
            </div>
            
            <div className="bg-white/5 rounded-2xl p-4">
              <p className="text-sm text-gray-400 mb-2">Physical Load</p>
              <div className="flex items-center space-x-2">
                <Activity className={`w-6 h-6 ${
                  energyLoad.physical === 'low' ? 'text-green-400' :
                  energyLoad.physical === 'medium' ? 'text-yellow-400' :
                  'text-red-400'
                }`} />
                <span className="text-xl font-bold text-white capitalize">{energyLoad.physical}</span>
              </div>
            </div>
            
            <div className="bg-white/5 rounded-2xl p-4">
              <p className="text-sm text-gray-400 mb-2">Emotional Load</p>
              <div className="flex items-center space-x-2">
                <Heart className={`w-6 h-6 ${
                  energyLoad.emotional === 'low' ? 'text-green-400' :
                  energyLoad.emotional === 'medium' ? 'text-yellow-400' :
                  'text-red-400'
                }`} />
                <span className="text-xl font-bold text-white capitalize">{energyLoad.emotional}</span>
              </div>
            </div>
          </div>
          
          {(energyLoad.mental === 'high' || energyLoad.emotional === 'high') && (
            <div className="mt-4 bg-orange-500/10 border border-orange-500/30 rounded-xl p-4">
              <p className="text-orange-300 text-sm">
                ⚠️ High load detected. Consider a lighter evening and prioritize rest.
              </p>
            </div>
          )}
        </div>

        {/* SECTION 7: WELLNESS TIMELINE */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
          <h2 className="text-2xl font-black text-white mb-6 flex items-center">
            <Calendar className="w-6 h-6 mr-2 text-blue-400" />
            Wellness Timeline (7 Days)
          </h2>
          
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={wellnessTimeline}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="date" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" domain={[0, 4]} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
              />
              <Area type="monotone" dataKey="mood" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} />
              <Area type="monotone" dataKey="energy" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* SECTION 8: PATTERN DISCOVERY */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 backdrop-blur-xl rounded-2xl p-6 border border-green-500/30">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center">
              <CheckCircle2 className="w-5 h-5 mr-2 text-green-400" />
              Good Days Usually Include
            </h3>
            <ul className="space-y-2">
              {goodDayPattern.factors.map((factor, index) => (
                <li key={index} className="flex items-center space-x-2 text-green-300">
                  <span className="text-green-400">✔</span>
                  <span>{factor}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="bg-gradient-to-br from-red-500/10 to-orange-500/10 backdrop-blur-xl rounded-2xl p-6 border border-red-500/30">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center">
              <X className="w-5 h-5 mr-2 text-red-400" />
              Bad Days Usually Include
            </h3>
            <ul className="space-y-2">
              {badDayPattern.factors.map((factor, index) => (
                <li key={index} className="flex items-center space-x-2 text-red-300">
                  <span className="text-red-400">✖</span>
                  <span>{factor}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* SECTION 9: ONE SMALL WIN */}
        {todayWins.length > 0 && (
          <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 backdrop-blur-xl rounded-2xl p-6 border border-amber-500/30">
            <h2 className="text-2xl font-black text-white mb-4 flex items-center">
              <Star className="w-6 h-6 mr-2 text-amber-400" />
              Today's Wins
            </h2>
            <div className="space-y-2">
              {todayWins.map(win => (
                <div key={win.id} className="flex items-center space-x-3 bg-white/5 rounded-xl p-3">
                  <Award className="w-5 h-5 text-amber-400" />
                  <span className="text-white">{win.text}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SECTION 10: BURNOUT & RESET */}
        <div className={`bg-gradient-to-br backdrop-blur-xl rounded-2xl p-6 border ${
          burnoutRisk === 'high' ? 'from-red-500/20 to-orange-500/20 border-red-500/30' :
          burnoutRisk === 'medium' ? 'from-yellow-500/20 to-orange-500/20 border-yellow-500/30' :
          'from-green-500/20 to-emerald-500/20 border-green-500/30'
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-black text-white mb-2 flex items-center">
                <Shield className="w-6 h-6 mr-2" />
                Burnout Risk: <span className={`ml-2 capitalize ${
                  burnoutRisk === 'high' ? 'text-red-400' :
                  burnoutRisk === 'medium' ? 'text-yellow-400' :
                  'text-green-400'
                }`}>{burnoutRisk}</span>
              </h2>
              <p className="text-gray-300">
                {burnoutRisk === 'high' ? 'Take immediate action to prevent burnout' :
                 burnoutRisk === 'medium' ? 'Monitor your wellness closely' :
                 'You\'re managing well'}
              </p>
            </div>
            {burnoutRisk !== 'low' && (
              <button
                onClick={activateBurnoutReset}
                className="px-6 py-3 bg-gradient-to-r from-red-500 to-orange-500 rounded-xl text-white font-bold hover:shadow-lg transition-all"
              >
                I'm Not Okay Today
              </button>
            )}
          </div>
        </div>

        {/* SECTION 11: REFLECTION */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-black text-white flex items-center">
              <MessageSquare className="w-6 h-6 mr-2 text-purple-400" />
              Daily Reflection
            </h2>
            <button
              onClick={() => setShowReflection(true)}
              className="px-4 py-2 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-xl text-white font-bold hover:shadow-lg transition-all flex items-center"
            >
              <Plus className="w-4 h-4 mr-2" />
              Reflect
            </button>
          </div>
          
          {reflections.length > 0 ? (
            <div className="space-y-3">
              {reflections.slice(0, 3).map(reflection => (
                <div key={reflection.id} className="bg-white/5 rounded-xl p-4">
                  <p className="text-xs text-gray-500 mb-2">
                    {new Date(reflection.date).toLocaleDateString()}
                  </p>
                  {reflection.affected && (
                    <p className="text-sm text-gray-300 mb-2">
                      <span className="text-red-400">Affected by:</span> {reflection.affected}
                    </p>
                  )}
                  {reflection.helped && (
                    <p className="text-sm text-gray-300">
                      <span className="text-green-400">Helped by:</span> {reflection.helped}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">No reflections yet</p>
          )}
        </div>

        {/* SECTION 12: WEEKLY SUMMARY */}
        {weeklySummary && (
          <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-indigo-500/30">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center">
              <BarChart3 className="w-6 h-6 mr-2 text-indigo-400" />
              Weekly Wellness Summary
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white/5 rounded-2xl p-4">
                <p className="text-sm text-gray-400 mb-1">Check-Ins</p>
                <p className="text-3xl font-black text-white">{weeklySummary.checkInsCount}</p>
              </div>
              
              <div className="bg-white/5 rounded-2xl p-4">
                <p className="text-sm text-gray-400 mb-1">Trend</p>
                <div className="flex items-center space-x-2">
                  {weeklySummary.trend === 'improving' && <TrendingUp className="w-6 h-6 text-green-400" />}
                  {weeklySummary.trend === 'stable' && <Activity className="w-6 h-6 text-yellow-400" />}
                  {weeklySummary.trend === 'declining' && <TrendingDown className="w-6 h-6 text-red-400" />}
                  <span className="text-xl font-bold text-white capitalize">{weeklySummary.trend}</span>
                </div>
              </div>
              
              <div className="bg-white/5 rounded-2xl p-4">
                <p className="text-sm text-gray-400 mb-1">Avg Wellness</p>
                <p className="text-3xl font-black text-white">{weeklySummary.avgMood}%</p>
              </div>
            </div>
            
            <div className="bg-white/5 rounded-2xl p-4">
              <p className="text-white font-bold mb-2">{weeklySummary.insight}</p>
              <p className="text-gray-400 text-sm">{weeklySummary.suggestion}</p>
            </div>
          </div>
        )}

        {/* Emergency Resources */}
        <div className="bg-gradient-to-br from-red-900/20 to-orange-900/20 backdrop-blur-xl rounded-2xl p-6 border border-red-500/30">
          <h3 className="text-lg font-bold text-white mb-3 flex items-center">
            <Phone className="w-5 h-5 mr-2 text-red-400" />
            Need Immediate Support?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <div className="text-gray-300">
              <p className="font-bold text-white mb-1">Crisis Hotline</p>
              <p>Call or Text: <span className="text-white font-bold">988</span></p>
            </div>
            <div className="text-gray-300">
              <p className="font-bold text-white mb-1">Crisis Text Line</p>
              <p>Text <span className="text-white font-bold">HELLO</span> to <span className="text-white font-bold">741741</span></p>
            </div>
          </div>
        </div>

      </div>

      {/* MODALS - Check-In Modal */}
      {showCheckIn && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-3xl p-6 md:p-8 max-w-lg w-full border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white">Daily Check-In</h3>
              <button onClick={() => setShowCheckIn(false)} className="text-gray-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="text-sm text-gray-400 mb-3 block">How's your mood?</label>
                <div className="grid grid-cols-4 gap-2">
                  {MOOD_OPTIONS.map(mood => (
                    <button
                      key={mood.value}
                      onClick={() => setCheckInForm({ ...checkInForm, mood: mood.value as Mood })}
                      className={`p-4 rounded-xl transition-all ${
                        checkInForm.mood === mood.value
                          ? 'bg-purple-500 text-white'
                          : 'bg-white/5 text-gray-400 hover:bg-white/10'
                      }`}
                    >
                      <div className="text-3xl mb-1">{mood.emoji}</div>
                      <div className="text-xs font-bold">{mood.label}</div>
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="text-sm text-gray-400 mb-3 block">Energy Level</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['low', 'medium', 'high'] as EnergyLevel[]).map(level => (
                    <button
                      key={level}
                      onClick={() => setCheckInForm({ ...checkInForm, energy: level })}
                      className={`py-3 rounded-xl font-bold capitalize transition-all ${
                        checkInForm.energy === level
                          ? 'bg-green-500 text-white'
                          : 'bg-white/5 text-gray-400 hover:bg-white/10'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="text-sm text-gray-400 mb-3 block">Stress Level</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['low', 'medium', 'high'] as StressLevel[]).map(level => (
                    <button
                      key={level}
                      onClick={() => setCheckInForm({ ...checkInForm, stress: level })}
                      className={`py-3 rounded-xl font-bold capitalize transition-all ${
                        checkInForm.stress === level
                          ? level === 'high' ? 'bg-red-500 text-white' :
                            level === 'medium' ? 'bg-yellow-500 text-white' :
                            'bg-green-500 text-white'
                          : 'bg-white/5 text-gray-400 hover:bg-white/10'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Anything you want to note? (Optional)</label>
                <textarea
                  value={checkInForm.note}
                  onChange={(e) => setCheckInForm({ ...checkInForm, note: e.target.value })}
                  placeholder="How are you feeling today?"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-purple-400 focus:outline-none resize-none"
                  rows={3}
                />
              </div>
              
              <button
                onClick={saveCheckIn}
                className="w-full px-6 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold rounded-2xl hover:shadow-lg transition-all"
              >
                Save Check-In
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reflection Modal */}
      {showReflection && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-3xl p-6 md:p-8 max-w-lg w-full border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white">Daily Reflection</h3>
              <button onClick={() => setShowReflection(false)} className="text-gray-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-400 mb-2 block">What affected your wellbeing today?</label>
                <textarea
                  value={reflectionForm.affected}
                  onChange={(e) => setReflectionForm({ ...reflectionForm, affected: e.target.value })}
                  placeholder="Stress, work, relationships..."
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-purple-400 focus:outline-none resize-none"
                  rows={3}
                />
              </div>
              
              <div>
                <label className="text-sm text-gray-400 mb-2 block">What helped?</label>
                <textarea
                  value={reflectionForm.helped}
                  onChange={(e) => setReflectionForm({ ...reflectionForm, helped: e.target.value })}
                  placeholder="Activities, people, moments..."
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-purple-400 focus:outline-none resize-none"
                  rows={3}
                />
              </div>
              
              <button
                onClick={saveReflection}
                className="w-full px-6 py-4 bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-bold rounded-2xl hover:shadow-lg transition-all"
              >
                Save Reflection
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Burnout Reset Modal */}
      {showBurnoutReset && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-3xl p-6 md:p-8 max-w-lg w-full border border-red-500/30">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white flex items-center">
                <LifeBuoy className="w-6 h-6 mr-2 text-red-400" />
                Wellness Reset
              </h3>
              <button onClick={() => setShowBurnoutReset(false)} className="text-gray-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              <p className="text-gray-300">It's okay to not be okay. Let's take this step by step.</p>
              
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
                <h4 className="text-white font-bold mb-2">Right Now:</h4>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>✓ Pause all non-essential activities</li>
                  <li>✓ Take 5 deep breaths</li>
                  <li>✓ Drink water</li>
                  <li>✓ Step away from screens</li>
                </ul>
              </div>
              
              <div className="bg-white/5 rounded-xl p-4">
                <h4 className="text-white font-bold mb-2">Today:</h4>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>✓ Reduce your to-do list by 50%</li>
                  <li>✓ Say no to new commitments</li>
                  <li>✓ Rest without guilt</li>
                </ul>
              </div>
              
              <div className="bg-white/5 rounded-xl p-4">
                <h4 className="text-white font-bold mb-2">If you need help:</h4>
                <p className="text-sm text-gray-300 mb-2">Call or text: <span className="text-white font-bold">988</span></p>
                <p className="text-xs text-gray-500">24/7 crisis support</p>
              </div>
              
              <button
                onClick={() => setShowBurnoutReset(false)}
                className="w-full px-6 py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold rounded-2xl hover:shadow-lg transition-all"
              >
                I'm Taking Care of Myself
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}
