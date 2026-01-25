'use client'

import { useState, useEffect } from 'react'
import { 
  Target, Plus, Check, X, Flame, TrendingUp, Calendar, Clock,
  Zap, Edit3, Trash2, ChevronRight, Sun, Moon, Coffee, Book,
  Dumbbell, Brain, Heart, Briefcase, Users, Sparkles, Award,
  BarChart3, AlertCircle, PlayCircle, PauseCircle, RotateCcw,
  Repeat, Timer, Hash, Smile, Meh, Frown, Star, ChevronDown
} from 'lucide-react'
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts'

// ==============================
// TYPES & INTERFACES
// ==============================

type HabitType = 'binary' | 'time' | 'count' | 'flexible' | 'identity'
type HabitCategory = 'health' | 'mind' | 'growth' | 'work' | 'relationships' | 'selfcare'
type HabitDifficulty = 'easy' | 'medium' | 'hard'
type ScheduleType = 'daily' | 'weekdays' | 'custom' | 'weekly'
type Mood = 'great' | 'good' | 'okay' | 'bad'

interface Habit {
  id: string
  name: string
  type: HabitType
  category: HabitCategory
  difficulty: HabitDifficulty
  schedule: ScheduleType
  customDays?: number[] // 0-6 for Sun-Sat
  weeklyTarget?: number // For flexible habits
  targetValue?: number // For time/count habits (minutes or count)
  minimumValue?: number // Minimum viable version
  description?: string
  stackedAfter?: string // ID of parent habit
  icon: string
  color: string
  createdAt: string
  active: boolean
}

interface HabitCompletion {
  id: string
  habitId: string
  date: string
  completed: boolean
  value?: number // Actual time/count achieved
  mood?: Mood
  effort?: number // 1-5
  note?: string
  timestamp: string
}

interface HabitStreak {
  habitId: string
  currentStreak: number
  longestStreak: number
  graceDaysUsed: number
  graceDaysAllowed: number
  lastCompleted?: string
  inRecoveryMode: boolean
}

interface HabitInsight {
  id: string
  habitId: string
  type: 'success_pattern' | 'struggle_pattern' | 'suggestion' | 'correlation'
  message: string
  timestamp: string
}

// ==============================
// CONSTANTS
// ==============================

const CATEGORY_CONFIG = {
  health: { label: 'Health', icon: Heart, color: 'from-red-500 to-pink-500' },
  mind: { label: 'Mind', icon: Brain, color: 'from-purple-500 to-indigo-500' },
  growth: { label: 'Growth', icon: TrendingUp, color: 'from-green-500 to-emerald-500' },
  work: { label: 'Work', icon: Briefcase, color: 'from-blue-500 to-cyan-500' },
  relationships: { label: 'Relationships', icon: Users, color: 'from-pink-500 to-rose-500' },
  selfcare: { label: 'Self-Care', icon: Sparkles, color: 'from-amber-500 to-orange-500' }
}

const HABIT_TEMPLATES = [
  {
    name: 'Morning Routine',
    habits: [
      { name: 'Wake up at 6 AM', type: 'binary', category: 'health', difficulty: 'medium' },
      { name: 'Drink water', type: 'binary', category: 'health', difficulty: 'easy' },
      { name: 'Exercise 20 mins', type: 'time', category: 'health', difficulty: 'medium', targetValue: 20, minimumValue: 5 },
      { name: 'Meditate 10 mins', type: 'time', category: 'mind', difficulty: 'easy', targetValue: 10, minimumValue: 3 },
      { name: 'Healthy breakfast', type: 'binary', category: 'health', difficulty: 'easy' }
    ]
  },
  {
    name: 'Digital Detox',
    habits: [
      { name: 'No phone first hour', type: 'binary', category: 'selfcare', difficulty: 'hard' },
      { name: 'No social media', type: 'binary', category: 'selfcare', difficulty: 'medium' },
      { name: 'Screen-free evening', type: 'binary', category: 'selfcare', difficulty: 'medium' },
      { name: 'Read instead of scroll', type: 'time', category: 'mind', difficulty: 'easy', targetValue: 30, minimumValue: 10 }
    ]
  },
  {
    name: 'Study Routine',
    habits: [
      { name: 'Study session', type: 'time', category: 'growth', difficulty: 'medium', targetValue: 60, minimumValue: 25 },
      { name: 'Review notes', type: 'binary', category: 'growth', difficulty: 'easy' },
      { name: 'Practice problems', type: 'count', category: 'growth', difficulty: 'medium', targetValue: 10, minimumValue: 3 },
      { name: 'No distractions', type: 'binary', category: 'work', difficulty: 'hard' }
    ]
  },
  {
    name: 'Self-Care Essentials',
    habits: [
      { name: 'Sleep 8 hours', type: 'binary', category: 'selfcare', difficulty: 'medium' },
      { name: 'Take breaks', type: 'flexible', category: 'selfcare', difficulty: 'easy', weeklyTarget: 5 },
      { name: 'Journal', type: 'time', category: 'mind', difficulty: 'easy', targetValue: 10, minimumValue: 3 },
      { name: 'Gratitude practice', type: 'binary', category: 'mind', difficulty: 'easy' }
    ]
  }
]

const MOOD_CONFIG = {
  great: { icon: Smile, label: 'Great', color: 'text-green-400' },
  good: { icon: Smile, label: 'Good', color: 'text-blue-400' },
  okay: { icon: Meh, label: 'Okay', color: 'text-yellow-400' },
  bad: { icon: Frown, label: 'Hard', color: 'text-red-400' }
}

export default function HabitsPage() {
  // ==============================
  // STATE
  // ==============================
  const [habits, setHabits] = useState<Habit[]>([])
  const [completions, setCompletions] = useState<HabitCompletion[]>([])
  const [streaks, setStreaks] = useState<HabitStreak[]>([])
  const [insights, setInsights] = useState<HabitInsight[]>([])
  
  // UI State
  const [showNewHabit, setShowNewHabit] = useState(false)
  const [showTemplates, setShowTemplates] = useState(false)
  const [showReflection, setShowReflection] = useState<string | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<HabitCategory | 'all'>('all')
  const [showInsights, setShowInsights] = useState(false)
  const [editingHabit, setEditingHabit] = useState<string | null>(null)
  
  // Form State
  const [habitForm, setHabitForm] = useState<Partial<Habit>>({
    type: 'binary',
    category: 'health',
    difficulty: 'medium',
    schedule: 'daily',
    customDays: [],
    weeklyTarget: 3,
    active: true
  })
  
  const [reflectionForm, setReflectionForm] = useState({
    mood: 'good' as Mood,
    effort: 3,
    note: '',
    value: 0
  })

  // ==============================
  // LOCALSTORAGE
  // ==============================
  useEffect(() => {
    const saved = {
      habits: localStorage.getItem('habits_v2'),
      completions: localStorage.getItem('habit_completions'),
      streaks: localStorage.getItem('habit_streaks'),
      insights: localStorage.getItem('habit_insights')
    }

    if (saved.habits) setHabits(JSON.parse(saved.habits))
    if (saved.completions) setCompletions(JSON.parse(saved.completions))
    if (saved.streaks) setStreaks(JSON.parse(saved.streaks))
    if (saved.insights) setInsights(JSON.parse(saved.insights))
  }, [])

  useEffect(() => {
    localStorage.setItem('habits_v2', JSON.stringify(habits))
  }, [habits])

  useEffect(() => {
    localStorage.setItem('habit_completions', JSON.stringify(completions))
  }, [completions])

  useEffect(() => {
    localStorage.setItem('habit_streaks', JSON.stringify(streaks))
  }, [streaks])

  useEffect(() => {
    localStorage.setItem('habit_insights', JSON.stringify(insights))
  }, [insights])

  // ==============================
  // CORE FUNCTIONS
  // ==============================
  
  const addHabit = () => {
    const habit: Habit = {
      id: Date.now().toString(),
      name: habitForm.name || '',
      type: habitForm.type || 'binary',
      category: habitForm.category || 'health',
      difficulty: habitForm.difficulty || 'medium',
      schedule: habitForm.schedule || 'daily',
      customDays: habitForm.customDays,
      weeklyTarget: habitForm.weeklyTarget,
      targetValue: habitForm.targetValue,
      minimumValue: habitForm.minimumValue,
      description: habitForm.description,
      stackedAfter: habitForm.stackedAfter,
      icon: habitForm.icon || 'Target',
      color: habitForm.color || 'from-blue-500 to-cyan-500',
      createdAt: new Date().toISOString(),
      active: true
    }
    
    setHabits([...habits, habit])
    
    // Initialize streak
    const streak: HabitStreak = {
      habitId: habit.id,
      currentStreak: 0,
      longestStreak: 0,
      graceDaysUsed: 0,
      graceDaysAllowed: 2,
      inRecoveryMode: false
    }
    setStreaks([...streaks, streak])
    
    setHabitForm({
      type: 'binary',
      category: 'health',
      difficulty: 'medium',
      schedule: 'daily',
      customDays: [],
      weeklyTarget: 3,
      active: true
    })
    setShowNewHabit(false)
  }
  
  const addHabitsFromTemplate = (template: typeof HABIT_TEMPLATES[0]) => {
    const newHabits = template.habits.map((h, index) => ({
      id: `${Date.now()}-${index}`,
      name: h.name,
      type: h.type as HabitType,
      category: h.category as HabitCategory,
      difficulty: h.difficulty as HabitDifficulty,
      schedule: 'daily' as ScheduleType,
      targetValue: h.targetValue,
      minimumValue: h.minimumValue,
      weeklyTarget: h.weeklyTarget,
      icon: 'Target',
      color: CATEGORY_CONFIG[h.category as HabitCategory].color,
      createdAt: new Date().toISOString(),
      active: true
    }))
    
    setHabits([...habits, ...newHabits])
    
    const newStreaks = newHabits.map(h => ({
      habitId: h.id,
      currentStreak: 0,
      longestStreak: 0,
      graceDaysUsed: 0,
      graceDaysAllowed: 2,
      inRecoveryMode: false
    }))
    setStreaks([...streaks, ...newStreaks])
    
    setShowTemplates(false)
  }
  
  const completeHabit = (habitId: string, quickComplete: boolean = false) => {
    const today = new Date().toISOString().split('T')[0]
    const existing = completions.find(c => c.habitId === habitId && c.date === today)
    
    if (existing) {
      // Toggle off
      setCompletions(completions.filter(c => c.id !== existing.id))
      updateStreak(habitId, false)
      return
    }
    
    if (quickComplete) {
      // Quick complete without reflection
      const completion: HabitCompletion = {
        id: Date.now().toString(),
        habitId,
        date: today,
        completed: true,
        timestamp: new Date().toISOString()
      }
      setCompletions([...completions, completion])
      updateStreak(habitId, true)
    } else {
      // Show reflection modal
      setShowReflection(habitId)
    }
  }
  
  const saveReflection = (habitId: string) => {
    const today = new Date().toISOString().split('T')[0]
    const habit = habits.find(h => h.id === habitId)
    
    const completion: HabitCompletion = {
      id: Date.now().toString(),
      habitId,
      date: today,
      completed: true,
      value: reflectionForm.value || undefined,
      mood: reflectionForm.mood,
      effort: reflectionForm.effort,
      note: reflectionForm.note || undefined,
      timestamp: new Date().toISOString()
    }
    
    setCompletions([...completions, completion])
    updateStreak(habitId, true)
    
    // Generate insight if low effort/mood
    if (reflectionForm.effort <= 2 || reflectionForm.mood === 'bad') {
      generateInsight(habitId, 'struggle_pattern', 
        `${habit?.name} felt hard today. Consider reducing difficulty or changing the time.`)
    }
    
    setReflectionForm({ mood: 'good', effort: 3, note: '', value: 0 })
    setShowReflection(null)
  }
  
  const updateStreak = (habitId: string, completed: boolean) => {
    const streak = streaks.find(s => s.habitId === habitId)
    if (!streak) return
    
    const today = new Date().toISOString().split('T')[0]
    
    if (completed) {
      const newStreak = {
        ...streak,
        currentStreak: streak.currentStreak + 1,
        longestStreak: Math.max(streak.longestStreak, streak.currentStreak + 1),
        lastCompleted: today,
        inRecoveryMode: false
      }
      setStreaks(streaks.map(s => s.habitId === habitId ? newStreak : s))
    } else {
      // Uncompleted
      const newStreak = {
        ...streak,
        currentStreak: Math.max(0, streak.currentStreak - 1)
      }
      setStreaks(streaks.map(s => s.habitId === habitId ? newStreak : s))
    }
  }
  
  const handleMissedHabit = (habitId: string, action: 'grace' | 'restart' | 'reduce') => {
    const streak = streaks.find(s => s.habitId === habitId)
    if (!streak) return
    
    if (action === 'grace' && streak.graceDaysUsed < streak.graceDaysAllowed) {
      const newStreak = {
        ...streak,
        graceDaysUsed: streak.graceDaysUsed + 1
      }
      setStreaks(streaks.map(s => s.habitId === habitId ? newStreak : s))
      generateInsight(habitId, 'suggestion', 'Grace day used. Streak preserved.')
    } else if (action === 'restart') {
      const newStreak = {
        ...streak,
        currentStreak: 0,
        graceDaysUsed: 0,
        inRecoveryMode: true
      }
      setStreaks(streaks.map(s => s.habitId === habitId ? newStreak : s))
    } else if (action === 'reduce') {
      // Reduce difficulty
      const habit = habits.find(h => h.id === habitId)
      if (habit) {
        const newDifficulty = habit.difficulty === 'hard' ? 'medium' : 'easy'
        setHabits(habits.map(h => h.id === habitId ? { ...h, difficulty: newDifficulty } : h))
        generateInsight(habitId, 'suggestion', `Difficulty reduced to ${newDifficulty}. You got this!`)
      }
    }
  }
  
  const generateInsight = (habitId: string, type: HabitInsight['type'], message: string) => {
    const insight: HabitInsight = {
      id: Date.now().toString(),
      habitId,
      type,
      message,
      timestamp: new Date().toISOString()
    }
    setInsights([insight, ...insights].slice(0, 20)) // Keep last 20
  }
  
  const deleteHabit = (habitId: string) => {
    setHabits(habits.filter(h => h.id !== habitId))
    setCompletions(completions.filter(c => c.habitId !== habitId))
    setStreaks(streaks.filter(s => s.habitId !== habitId))
  }

  // ==============================
  // ANALYTICS & INSIGHTS
  // ==============================
  
  const getTodayHabits = () => {
    const today = new Date().getDay() // 0-6
    return habits.filter(h => {
      if (!h.active) return false
      if (h.schedule === 'daily') return true
      if (h.schedule === 'weekdays') return today >= 1 && today <= 5
      if (h.schedule === 'custom') return h.customDays?.includes(today)
      if (h.schedule === 'weekly') return true // Show all, check weekly target later
      return false
    })
  }
  
  const getTodayFocusHabit = () => {
    const todayHabits = getTodayHabits()
    const today = new Date().toISOString().split('T')[0]
    const completed = completions.filter(c => c.date === today).map(c => c.habitId)
    const incomplete = todayHabits.filter(h => !completed.includes(h.id))
    
    if (incomplete.length === 0) return null
    
    // Prioritize: hard difficulty, low streak, important category
    return incomplete.sort((a, b) => {
      const aStreak = streaks.find(s => s.habitId === a.id)?.currentStreak || 0
      const bStreak = streaks.find(s => s.habitId === b.id)?.currentStreak || 0
      return aStreak - bStreak // Lower streak first
    })[0]
  }
  
  const getCompletionRate = (habitId: string, days: number = 7) => {
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - days)
    
    const habit = habits.find(h => h.id === habitId)
    if (!habit) return 0
    
    const relevantCompletions = completions.filter(c => 
      c.habitId === habitId && new Date(c.date) >= startDate
    )
    
    return (relevantCompletions.length / days) * 100
  }
  
  const getWeeklyProgress = () => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date()
      date.setDate(date.getDate() - (6 - i))
      return date.toISOString().split('T')[0]
    })
    
    return last7Days.map(date => {
      const dayHabits = getTodayHabits().length
      const dayCompletions = completions.filter(c => c.date === date).length
      return {
        date: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
        completed: dayCompletions,
        total: dayHabits,
        percentage: dayHabits > 0 ? (dayCompletions / dayHabits) * 100 : 0
      }
    })
  }
  
  const getCategoryBreakdown = () => {
    const categories: { [key in HabitCategory]: number } = {
      health: 0,
      mind: 0,
      growth: 0,
      work: 0,
      relationships: 0,
      selfcare: 0
    }
    
    habits.filter(h => h.active).forEach(h => {
      categories[h.category]++
    })
    
    return Object.entries(categories)
      .filter(([, count]) => count > 0)
      .map(([name, value]) => ({
        name: CATEGORY_CONFIG[name as HabitCategory].label,
        value,
        color: CATEGORY_CONFIG[name as HabitCategory].color
      }))
  }

  // ==============================
  // RENDER DATA
  // ==============================
  
  const todayHabits = getTodayHabits()
  const focusHabit = getTodayFocusHabit()
  const today = new Date().toISOString().split('T')[0]
  const todayCompletions = completions.filter(c => c.date === today)
  const todayCompletionRate = todayHabits.length > 0 
    ? (todayCompletions.length / todayHabits.length) * 100 
    : 0
  const weeklyProgress = getWeeklyProgress()
  const categoryBreakdown = getCategoryBreakdown()
  
  const filteredHabits = selectedCategory === 'all' 
    ? todayHabits 
    : todayHabits.filter(h => h.category === selectedCategory)

  // ==============================
  // RENDER
  // ==============================
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-2xl mb-4">
            <Target className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-purple-400 via-indigo-400 to-blue-400 bg-clip-text text-transparent mb-2">
            Habits & Routines
          </h1>
          <p className="text-gray-400 text-lg">Build behaviors that last</p>
        </div>

        {/* Today's Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-purple-500/10 to-indigo-500/10 rounded-2xl p-6 border border-purple-500/30">
            <p className="text-sm text-purple-300 mb-1">Today's Progress</p>
            <p className="text-3xl font-black text-white">{Math.round(todayCompletionRate)}%</p>
            <p className="text-xs text-gray-400">{todayCompletions.length} of {todayHabits.length} done</p>
          </div>
          
          <div className="bg-gradient-to-br from-orange-500/10 to-amber-500/10 rounded-2xl p-6 border border-orange-500/30">
            <p className="text-sm text-orange-300 mb-1">Active Streaks</p>
            <p className="text-3xl font-black text-white">
              {streaks.filter(s => s.currentStreak > 0).length}
            </p>
            <p className="text-xs text-gray-400">habits on fire 🔥</p>
          </div>
          
          <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-2xl p-6 border border-green-500/30">
            <p className="text-sm text-green-300 mb-1">Total Habits</p>
            <p className="text-3xl font-black text-white">{habits.filter(h => h.active).length}</p>
            <p className="text-xs text-gray-400">building your life</p>
          </div>
          
          <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-2xl p-6 border border-blue-500/30">
            <p className="text-sm text-blue-300 mb-1">7-Day Average</p>
            <p className="text-3xl font-black text-white">
              {Math.round(weeklyProgress.reduce((sum, d) => sum + d.percentage, 0) / 7)}%
            </p>
            <p className="text-xs text-gray-400">consistency</p>
          </div>
        </div>

        {/* TODAY'S FOCUS HABIT */}
        {focusHabit && (
          <div className="bg-gradient-to-br from-amber-500/20 via-orange-500/20 to-red-500/20 backdrop-blur-xl rounded-3xl p-8 border border-amber-500/30">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <Star className="w-5 h-5 text-amber-400" />
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                    Today's Focus Habit
                  </span>
                </div>
                <h2 className="text-3xl font-black text-white mb-2">{focusHabit.name}</h2>
                {focusHabit.description && (
                  <p className="text-gray-300">{focusHabit.description}</p>
                )}
              </div>
              <div className={`px-4 py-2 rounded-xl font-bold text-sm bg-gradient-to-r ${focusHabit.color}`}>
                {CATEGORY_CONFIG[focusHabit.category].label}
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => completeHabit(focusHabit.id, false)}
                className="flex-1 px-6 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-2xl hover:shadow-lg transition-all flex items-center justify-center space-x-2"
              >
                <Check className="w-5 h-5" />
                <span>Mark Complete</span>
              </button>
              
              {focusHabit.minimumValue && (
                <button
                  onClick={() => {
                    reflectionForm.value = focusHabit.minimumValue!
                    saveReflection(focusHabit.id)
                  }}
                  className="px-6 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl transition-all"
                >
                  Do Minimum ({focusHabit.minimumValue} {focusHabit.type === 'time' ? 'min' : ''})
                </button>
              )}
            </div>
            
            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="text-gray-400">
                Difficulty: <span className="text-white capitalize">{focusHabit.difficulty}</span>
              </span>
              {focusHabit.type !== 'binary' && focusHabit.targetValue && (
                <span className="text-gray-400">
                  Target: <span className="text-white">{focusHabit.targetValue} {focusHabit.type === 'time' ? 'minutes' : focusHabit.type === 'count' ? 'reps' : ''}</span>
                </span>
              )}
              <span className="text-gray-400">
                Streak: <span className="text-amber-400 font-bold">{streaks.find(s => s.habitId === focusHabit.id)?.currentStreak || 0} 🔥</span>
              </span>
            </div>
          </div>
        )}

        {/* Category Filter */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'bg-white text-slate-900'
                : 'bg-white/5 text-gray-400 hover:bg-white/10'
            }`}
          >
            All
          </button>
          {(Object.keys(CATEGORY_CONFIG) as HabitCategory[]).map(cat => {
            const Icon = CATEGORY_CONFIG[cat].icon
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl font-bold transition-all whitespace-nowrap flex items-center space-x-2 ${
                  selectedCategory === cat
                    ? `bg-gradient-to-r ${CATEGORY_CONFIG[cat].color} text-white`
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{CATEGORY_CONFIG[cat].label}</span>
              </button>
            )
          })}
        </div>

        {/* Habits List (to be continued...) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredHabits.map(habit => {
            const isCompleted = todayCompletions.some(c => c.habitId === habit.id)
            const streak = streaks.find(s => s.habitId === habit.id)
            const Icon = CATEGORY_CONFIG[habit.category].icon
            
            return (
              <div
                key={habit.id}
                className={`bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl p-6 border transition-all ${
                  isCompleted
                    ? 'border-green-500/50 bg-green-500/5'
                    : 'border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${habit.color} flex items-center justify-center`}>
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                      <h3 className="text-lg font-bold text-white">{habit.name}</h3>
                    </div>
                    {habit.description && (
                      <p className="text-sm text-gray-400 mb-2">{habit.description}</p>
                    )}
                    <div className="flex items-center space-x-3 text-xs text-gray-500">
                      <span className="capitalize">{habit.difficulty}</span>
                      <span>•</span>
                      <span className="capitalize">{habit.type}</span>
                      {streak && streak.currentStreak > 0 && (
                        <>
                          <span>•</span>
                          <span className="text-orange-400 font-bold">{streak.currentStreak}🔥</span>
                        </>
                      )}
                    </div>
                  </div>
                  
                  <button
                    onClick={() => isCompleted ? completeHabit(habit.id, true) : completeHabit(habit.id, false)}
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                      isCompleted
                        ? 'bg-green-500 text-white'
                        : 'bg-white/5 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    {isCompleted ? <Check className="w-6 h-6" /> : <div className="w-6 h-6 border-2 border-gray-600 rounded" />}
                  </button>
                </div>
                
                {habit.type !== 'binary' && habit.targetValue && (
                  <div className="bg-white/5 rounded-lg p-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Target</span>
                      <span className="text-white font-bold">
                        {habit.targetValue} {habit.type === 'time' ? 'min' : habit.type === 'count' ? 'reps' : ''}
                      </span>
                    </div>
                    {habit.minimumValue && (
                      <div className="flex items-center justify-between text-xs mt-1">
                        <span className="text-gray-500">Minimum</span>
                        <span className="text-gray-400">
                          {habit.minimumValue} {habit.type === 'time' ? 'min' : habit.type === 'count' ? 'reps' : ''}
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={() => setShowNewHabit(true)}
            className="px-6 py-4 bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-bold rounded-2xl hover:shadow-lg transition-all flex items-center justify-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Create Custom Habit</span>
          </button>
          
          <button
            onClick={() => setShowTemplates(true)}
            className="px-6 py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-2xl transition-all flex items-center justify-center space-x-2"
          >
            <Sparkles className="w-5 h-5" />
            <span>Use Template</span>
          </button>
        </div>

        {/* Weekly Progress Chart */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
          <h2 className="text-2xl font-black text-white mb-6 flex items-center">
            <BarChart3 className="w-6 h-6 mr-2 text-blue-400" />
            7-Day Progress
          </h2>
          
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={weeklyProgress}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="date" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
              />
              <Bar dataKey="percentage" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Modals (to be added...) */}
        
      </div>
    </div>
  )
}
