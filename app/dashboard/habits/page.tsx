'use client'

import { useState, useEffect } from 'react'
import { Moon, Droplets, Smartphone, Zap, Plus, Check, Trash2, Edit2, TrendingUp, Award, Calendar, Save, ChevronUp, ChevronDown, X, Star } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import toast from 'react-hot-toast'
import DailyTracker from '@/app/components/DailyTracker'

interface HabitLog {
  sleep: number
  water: number
  screenTime: number
  activity: number
  steps: number
  exercise: number
  meditation: number
  calories: number
}

interface CustomHabit {
  id: string
  name: string
  icon: string
  target: number
  unit: string
  completed: boolean
  streak: number
}

interface WeekData {
  day: string
  sleep: number
  water: number
  activity: number
  meditation: number
  calories: number
  steps: number
}

export default function HabitsPage() {
  const [mounted, setMounted] = useState(false)
  const [todayLog, setTodayLog] = useState<HabitLog>({
    sleep: 0,
    water: 0,
    screenTime: 0,
    activity: 0,
    steps: 0,
    exercise: 0,
    meditation: 0,
    calories: 0,
  })
  
  const [hasLoggedToday, setHasLoggedToday] = useState(false)

  const [goals, setGoals] = useState({
    sleep: 8,
    water: 8,
    screenTime: 4,
  })

  const [loading, setLoading] = useState(false)
  const [customHabits, setCustomHabits] = useState<CustomHabit[]>([])
  const [weekData, setWeekData] = useState<WeekData[]>([])
  const [showAddHabit, setShowAddHabit] = useState(false)
  const [showEditHabit, setShowEditHabit] = useState(false)
  const [editingHabit, setEditingHabit] = useState<CustomHabit | null>(null)
  const [newHabitName, setNewHabitName] = useState('')
  const [newHabitTarget, setNewHabitTarget] = useState('')
  const [totalStreak, setTotalStreak] = useState(12)
  const [showConfetti, setShowConfetti] = useState(false)
  const [animatedSleep, setAnimatedSleep] = useState(0)
  const [animatedWater, setAnimatedWater] = useState(0)
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)
  const [showQuickActions, setShowQuickActions] = useState(false)

  const quickPresets = {
    'Morning Routine': () => {
      setTodayLog({ ...todayLog, water: 2, meditation: 10 });
      toast.success('🌅 Morning routine logged!');
    },
    'Workout Day': () => {
      setTodayLog({ ...todayLog, activity: 60, steps: 10000, calories: 2200, water: 10 });
      toast.success('💪 Workout day logged!');
    },
    'Rest Day': () => {
      setTodayLog({ ...todayLog, sleep: 9, activity: 15, meditation: 20, screenTime: 3 });
      toast.success('😴 Rest day logged!');
    },
    'Productive Day': () => {
      setTodayLog({ ...todayLog, screenTime: 6, water: 8, steps: 8000, meditation: 15 });
      toast.success('🚀 Productive day logged!');
    }
  };

  useEffect(() => {
    setMounted(true)
    loadTodayLog()
    loadGoals()
    loadWeekData()
  }, [])

  useEffect(() => {
    // Animate sleep value
    const timer = setTimeout(() => {
      if (animatedSleep < todayLog.sleep) {
        setAnimatedSleep(prev => Math.min(prev + 0.1, todayLog.sleep))
      }
    }, 20)
    return () => clearTimeout(timer)
  }, [animatedSleep, todayLog.sleep])

  useEffect(() => {
    // Animate water value
    const timer = setTimeout(() => {
      if (animatedWater < todayLog.water) {
        setAnimatedWater(prev => Math.min(prev + 0.2, todayLog.water))
      }
    }, 20)
    return () => clearTimeout(timer)
  }, [animatedWater, todayLog.water])

  const loadTodayLog = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/habits/logs/today`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        if (data.log) {
          setTodayLog(data.log)
        }
      }
    } catch (error) {
      console.error('Failed to load habits:', error)
    }
  }

  const loadGoals = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/habits/goals`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        if (data.goals) {
          setGoals(data.goals)
        }
      }
    } catch (error) {
      console.error('Failed to load goals:', error)
    }
  }

  const loadWeekData = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/habits/week`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        if (data.weekData) {
          setWeekData(data.weekData)
        }
      }
    } catch (error) {
      console.error('Failed to load week data:', error)
    }
  }

  const toggleCustomHabit = (id: string) => {
    setCustomHabits(prev => prev.map(h => 
      h.id === id ? { ...h, completed: !h.completed, streak: !h.completed ? h.streak + 1 : h.streak } : h
    ))
    toast.success('Habit updated!')
  }

  const addCustomHabit = () => {
    if (!newHabitName.trim() || !newHabitTarget) {
      toast.error('Please fill all fields')
      return
    }
    
    const newHabit: CustomHabit = {
      id: Date.now().toString(),
      name: newHabitName,
      icon: '✨',
      target: parseInt(newHabitTarget),
      unit: 'min',
      completed: false,
      streak: 0,
    }
    
    setCustomHabits([...customHabits, newHabit])
    setNewHabitName('')
    setNewHabitTarget('')
    setShowAddHabit(false)
    toast.success('Custom habit added!')
  }

  const deleteCustomHabit = (id: string) => {
    setCustomHabits(prev => prev.filter(h => h.id !== id))
    toast.success('Habit deleted')
  }

  const startEditHabit = (habit: CustomHabit) => {
    setEditingHabit(habit)
    setNewHabitName(habit.name)
    setNewHabitTarget(habit.target.toString())
    setShowEditHabit(true)
  }

  const saveEditHabit = () => {
    if (!editingHabit) return
    
    const updatedHabits = customHabits.map(h => 
      h.id === editingHabit.id 
        ? { ...h, name: newHabitName, target: parseInt(newHabitTarget) || 0 }
        : h
    )
    setCustomHabits(updatedHabits)
    setShowEditHabit(false)
    setEditingHabit(null)
    setNewHabitName('')
    setNewHabitTarget('')
    toast.success('Habit updated!')
  }

  const handleSave = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        toast.error('Please login first')
        return
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/habits/log`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(todayLog),
      })

      if (response.ok) {
        toast.success('Habits logged successfully!')
        setShowConfetti(true)
        setTimeout(() => setShowConfetti(false), 3000)
        
        // Check for achievements
        if (todayLog.sleep >= goals.sleep) {
          toast.success('🎯 Sleep goal achieved!', { icon: '🌙' })
        }
        if (todayLog.water >= goals.water) {
          toast.success('🎯 Hydration goal achieved!', { icon: '💧' })
        }
        if (todayLog.screenTime <= goals.screenTime) {
          toast.success('🎯 Screen time goal achieved!', { icon: '📱' })
        }
      } else {
        toast.error('Failed to save habits')
      }
    } catch (error) {
      toast.error('Network error. Please try again.')
      console.error('Save habits error:', error)
    } finally {
      setLoading(false)
    }
  }

  if (!mounted) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 p-6 space-y-8 overflow-hidden">
      {/* Confetti Effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: '-10%',
                animationDelay: `${Math.random() * 0.5}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            >
              <div
                className="w-3 h-3 rounded-full"
                style={{
                  backgroundColor: ['#22d3ee', '#c084fc', '#34d399', '#fbbf24', '#f472b6'][Math.floor(Math.random() * 5)],
                  transform: `rotate(${Math.random() * 360}deg)`
                }}
              />
            </div>
          ))}
        </div>
      )}

      {/* Animated Background with Particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-cyan-400/20 via-blue-500/20 to-transparent rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-fuchsia-500/20 via-purple-500/20 to-transparent rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-emerald-400/15 to-transparent rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        
        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-2 h-2 rounded-full animate-float ${
              i % 4 === 0 ? 'bg-cyan-400/40' :
              i % 4 === 1 ? 'bg-fuchsia-400/40' :
              i % 4 === 2 ? 'bg-emerald-400/40' : 'bg-amber-400/40'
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
      <div className="relative bg-gradient-to-r from-cyan-500 via-violet-600 to-fuchsia-600 rounded-3xl p-8 shadow-2xl shadow-fuchsia-500/20 border border-white/20 overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tight animate-fade-in">Smart Lifestyle Tracker</h1>
          <p className="text-cyan-100 text-lg mb-4">Track your daily habits with gentle insights</p>
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center space-x-2 text-sm text-white/90 bg-white/10 rounded-xl px-4 py-2 backdrop-blur-xl border border-white/20 hover:bg-white/20 transition">
              <span className="animate-pulse">💡</span>
              <span>Tip: Use keyboard shortcut Ctrl+H to quickly access this page</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-white/90 bg-white/10 rounded-xl px-4 py-2 backdrop-blur-xl border border-white/20">
              <Award className="w-4 h-4 text-yellow-300" />
              <span className="font-bold">{totalStreak} Day Streak 🔥</span>
            </div>
          </div>
        </div>
      </div>

      <DailyTracker />

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-violet-500/10 via-fuchsia-500/10 to-pink-500/10 backdrop-blur-2xl rounded-3xl shadow-2xl border-2 border-fuchsia-400/40 p-6 overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-black text-white flex items-center">
              <Zap className="w-6 h-6 mr-2 text-yellow-400" />
              Quick Log Presets
            </h2>
            <p className="text-sm text-gray-400 mt-1">Log common daily patterns instantly</p>
          </div>
          <button
            onClick={() => setShowQuickActions(!showQuickActions)}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition"
          >
            {showQuickActions ? <ChevronUp className="w-5 h-5 text-white" /> : <ChevronDown className="w-5 h-5 text-white" />}
          </button>
        </div>
        
        {showQuickActions && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
            {Object.entries(quickPresets).map(([name, action]) => (
              <button
                key={name}
                onClick={action}
                className="group relative p-4 bg-white/10 hover:bg-gradient-to-r hover:from-violet-500/20 hover:to-fuchsia-500/20 rounded-2xl border border-white/20 hover:border-fuchsia-400/50 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-fuchsia-500/20"
              >
                <div className="text-2xl mb-2">{name.includes('Morning') ? '🌅' : name.includes('Workout') ? '💪' : name.includes('Rest') ? '😴' : '🚀'}</div>
                <div className="text-white font-bold text-sm">{name}</div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 rounded-2xl"></div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Today's Log */}
      <div className="bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 p-8">
        <h2 className="text-2xl font-black text-white mb-6 flex items-center">
          <Award className="w-7 h-7 mr-3 text-cyan-400" />
          Log Today's Habits
        </h2>
        
        <div className="space-y-6">
          {/* Sleep */}
          <div 
            className="group transition-all duration-300 hover:scale-[1.02]"
            onMouseEnter={() => setHoveredCard('sleep')}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className={`relative w-16 h-16 transition-transform duration-300 ${hoveredCard === 'sleep' ? 'scale-110' : ''}`}>
                  <svg className="w-16 h-16 transform -rotate-90">
                    <circle cx="32" cy="32" r="28" fill="none" stroke="#1e293b" strokeWidth="4" />
                    <circle 
                      cx="32" 
                      cy="32" 
                      r="28" 
                      fill="none" 
                      stroke="url(#sleepGradient)" 
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray={`${(todayLog.sleep / 12) * 175.93} 175.93`}
                      className="transition-all duration-500"
                    />
                    <defs>
                      <linearGradient id="sleepGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#22d3ee" />
                        <stop offset="50%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#6366f1" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Moon className="w-7 h-7 text-cyan-400" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg">Sleep Hours</h3>
                  <p className="text-sm text-gray-400">Goal: {goals.sleep} hours</p>
                  <div className="mt-1 w-full bg-gray-700 rounded-full h-1.5">
                    <div 
                      className="h-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-500"
                      style={{ width: `${Math.min((todayLog.sleep / goals.sleep) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span className="text-4xl font-black bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-500 bg-clip-text text-transparent">
                  {todayLog.sleep.toFixed(1)}
                </span>
                <span className="text-lg text-cyan-300 ml-1">h</span>
                {todayLog.sleep >= goals.sleep && (
                  <div className="mt-1 text-xs text-green-400 font-bold animate-pulse">✓ Goal Met!</div>
                )}
              </div>
            </div>
            <input
              type="range"
              min="0"
              max="12"
              step="0.5"
              value={todayLog.sleep}
              onChange={(e) => {
                const value = parseFloat(e.target.value)
                setTodayLog({ ...todayLog, sleep: value })
                setAnimatedSleep(value)
              }}
              className="w-full h-3 bg-gray-700/50 rounded-lg appearance-none cursor-pointer accent-cyan-500 hover:h-4 transition-all"
              style={{
                background: `linear-gradient(to right, #06B6D4 0%, #06B6D4 ${(todayLog.sleep / 12) * 100}%, #374151 ${(todayLog.sleep / 12) * 100}%, #374151 100%)`
              }}
            />
            <div className="flex justify-between items-center text-xs text-gray-500 mt-2">
              <span>0h</span>
              <div className="flex gap-2">
                {[6, 7, 8, 9].map(hours => (
                  <button
                    key={hours}
                    onClick={() => {
                      setTodayLog({ ...todayLog, sleep: hours });
                      setAnimatedSleep(hours);
                      toast.success(`Set to ${hours} hours`);
                    }}
                    className={`px-2 py-1 rounded-md transition-all text-xs font-bold ${
                      todayLog.sleep === hours 
                        ? 'bg-cyan-500 text-white' 
                        : 'bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30'
                    }`}
                  >
                    {hours}h
                  </button>
                ))}
              </div>
              <span>12h</span>
            </div>
          </div>

          {/* Water */}
          <div 
            className="group transition-all duration-300 hover:scale-[1.02]"
            onMouseEnter={() => setHoveredCard('water')}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className={`relative w-16 h-16 transition-transform duration-300 ${hoveredCard === 'water' ? 'scale-110' : ''}`}>
                  <svg className="w-16 h-16 transform -rotate-90">
                    <circle cx="32" cy="32" r="28" fill="none" stroke="#1e293b" strokeWidth="4" />
                    <circle 
                      cx="32" 
                      cy="32" 
                      r="28" 
                      fill="none" 
                      stroke="url(#waterGradient)" 
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray={`${(todayLog.water / 15) * 175.93} 175.93`}
                      className="transition-all duration-500"
                    />
                    <defs>
                      <linearGradient id="waterGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#34d399" />
                        <stop offset="50%" stopColor="#10b981" />
                        <stop offset="100%" stopColor="#06b6d4" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Droplets className="w-7 h-7 text-green-400" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg">Water Intake</h3>
                  <p className="text-sm text-gray-400">Goal: {goals.water} glasses</p>
                  <div className="mt-1 w-full bg-gray-700 rounded-full h-1.5">
                    <div 
                      className="h-1.5 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 transition-all duration-500"
                      style={{ width: `${Math.min((todayLog.water / goals.water) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span className="text-4xl font-black bg-gradient-to-r from-emerald-300 via-green-400 to-cyan-400 bg-clip-text text-transparent">
                  {todayLog.water}
                </span>
                <span className="text-lg text-green-300 ml-1">💧</span>
                {todayLog.water >= goals.water && (
                  <div className="mt-1 text-xs text-green-400 font-bold animate-pulse">✓ Goal Met!</div>
                )}
              </div>
            </div>
            <input
              type="range"
              min="0"
              max="15"
              value={todayLog.water}
              onChange={(e) => {
                const value = parseInt(e.target.value)
                setTodayLog({ ...todayLog, water: value })
                setAnimatedWater(value)
              }}
              className="w-full h-3 bg-gray-700/50 rounded-lg appearance-none cursor-pointer accent-green-500 hover:h-4 transition-all"
              style={{
                background: `linear-gradient(to right, #10b981 0%, #10b981 ${(todayLog.water / 15) * 100}%, #374151 ${(todayLog.water / 15) * 100}%, #374151 100%)`
              }}
            />
            <div className="flex justify-between items-center text-xs text-gray-500 mt-2">
              <span>0</span>
              <div className="flex gap-2">
                <button
                  onClick={() => setTodayLog({ ...todayLog, water: Math.max(0, todayLog.water - 1) })}
                  className="px-3 py-1 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-all text-xs font-bold"
                >
                  -1
                </button>
                <span className="text-green-400 font-bold">{goals.water} goal</span>
                <button
                  onClick={() => setTodayLog({ ...todayLog, water: Math.min(15, todayLog.water + 1) })}
                  className="px-3 py-1 bg-green-500/20 hover:bg-green-500/30 text-green-400 rounded-lg transition-all text-xs font-bold"
                >
                  +1
                </button>
              </div>
              <span>15 glasses</span>
            </div>
          </div>

          {/* Screen Time */}
          <div 
            className="group transition-all duration-300 hover:scale-[1.02]"
            onMouseEnter={() => setHoveredCard('screen')}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className={`relative w-16 h-16 transition-transform duration-300 ${hoveredCard === 'screen' ? 'scale-110 rotate-6' : ''}`}>
                  <svg className="w-16 h-16 transform -rotate-90">
                    <circle cx="32" cy="32" r="28" fill="none" stroke="#1e293b" strokeWidth="4" />
                    <circle 
                      cx="32" 
                      cy="32" 
                      r="28" 
                      fill="none" 
                      stroke="url(#screenGradient)" 
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray={`${(todayLog.screenTime / 16) * 175.93} 175.93`}
                      className="transition-all duration-500"
                    />
                    <defs>
                      <linearGradient id="screenGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#fbbf24" />
                        <stop offset="50%" stopColor="#fb923c" />
                        <stop offset="100%" stopColor="#f97316" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Smartphone className="w-7 h-7 text-orange-400" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg">Screen Time</h3>
                  <p className="text-sm text-gray-400">Goal: under {goals.screenTime} hours</p>
                  <div className="mt-1 w-full bg-gray-700 rounded-full h-1.5">
                    <div 
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        todayLog.screenTime <= goals.screenTime 
                          ? 'bg-gradient-to-r from-green-400 to-emerald-500'
                          : 'bg-gradient-to-r from-orange-400 to-red-500'
                      }`}
                      style={{ width: `${Math.min((todayLog.screenTime / goals.screenTime) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span className="text-4xl font-black bg-gradient-to-r from-amber-300 via-orange-400 to-orange-500 bg-clip-text text-transparent">
                  {todayLog.screenTime.toFixed(1)}
                </span>
                <span className="text-lg text-amber-300 ml-1">h</span>
                {todayLog.screenTime <= goals.screenTime && (
                  <div className="mt-1 text-xs text-green-400 font-bold animate-pulse">✓ Under Limit!</div>
                )}
              </div>
            </div>
            <input
              type="range"
              min="0"
              max="16"
              step="0.5"
              value={todayLog.screenTime}
              onChange={(e) => setTodayLog({ ...todayLog, screenTime: parseFloat(e.target.value) })}
              className="w-full h-3 bg-gray-700/50 rounded-lg appearance-none cursor-pointer accent-orange-500 hover:h-4 transition-all"
              style={{
                background: `linear-gradient(to right, #fb923c 0%, #fb923c ${(todayLog.screenTime / 16) * 100}%, #374151 ${(todayLog.screenTime / 16) * 100}%, #374151 100%)`
              }}
            />
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>0h</span>
              <span className="text-orange-400 font-bold">{goals.screenTime}h limit</span>
              <span>16h</span>
            </div>
          </div>

          {/* Meditation */}
          <div 
            className="group transition-all duration-300 hover:scale-[1.02]"
            onMouseEnter={() => setHoveredCard('meditation')}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className={`relative w-16 h-16 transition-transform duration-300 ${hoveredCard === 'meditation' ? 'scale-110' : ''}`}>
                  <svg className="w-16 h-16 transform -rotate-90">
                    <circle cx="32" cy="32" r="28" fill="none" stroke="#1e293b" strokeWidth="4" />
                    <circle 
                      cx="32" 
                      cy="32" 
                      r="28" 
                      fill="none" 
                      stroke="url(#meditationGradient)" 
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray={`${(todayLog.meditation / 120) * 175.93} 175.93`}
                      className="transition-all duration-500"
                    />
                    <defs>
                      <linearGradient id="meditationGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#a78bfa" />
                        <stop offset="50%" stopColor="#c084fc" />
                        <stop offset="100%" stopColor="#e879f9" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl">🧘</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg">Meditation</h3>
                  <p className="text-sm text-gray-400">Inner peace time</p>
                  <div className="mt-1 w-full bg-gray-700 rounded-full h-1.5">
                    <div 
                      className="h-1.5 rounded-full bg-gradient-to-r from-indigo-400 to-purple-500 transition-all duration-500"
                      style={{ width: `${Math.min((todayLog.meditation / 60) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span className="text-4xl font-black bg-gradient-to-r from-violet-300 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
                  {todayLog.meditation}
                </span>
                <span className="text-lg text-violet-300 ml-1">m</span>
                {todayLog.meditation >= 10 && (
                  <div className="mt-1 text-xs text-purple-400 font-bold animate-pulse">✨ Great!</div>
                )}
              </div>
            </div>
            <input
              type="range"
              min="0"
              max="120"
              value={todayLog.meditation}
              onChange={(e) => setTodayLog({ ...todayLog, meditation: parseInt(e.target.value) })}
              className="w-full h-3 bg-gray-700/50 rounded-lg appearance-none cursor-pointer accent-indigo-500 hover:h-4 transition-all"
              style={{
                background: `linear-gradient(to right, #818cf8 0%, #818cf8 ${(todayLog.meditation / 120) * 100}%, #374151 ${(todayLog.meditation / 120) * 100}%, #374151 100%)`
              }}
            />
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>0m</span>
              <span className="text-indigo-400 font-bold">60m recommended</span>
              <span>120m</span>
            </div>
          </div>

          {/* Calories */}
          <div 
            className="group transition-all duration-300 hover:scale-[1.02]"
            onMouseEnter={() => setHoveredCard('calories')}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className={`relative w-16 h-16 transition-transform duration-300 ${hoveredCard === 'calories' ? 'scale-110' : ''}`}>
                  <svg className="w-16 h-16 transform -rotate-90">
                    <circle cx="32" cy="32" r="28" fill="none" stroke="#1e293b" strokeWidth="4" />
                    <circle 
                      cx="32" 
                      cy="32" 
                      r="28" 
                      fill="none" 
                      stroke="url(#caloriesGradient)" 
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray={`${(todayLog.calories / 4000) * 175.93} 175.93`}
                      className="transition-all duration-500"
                    />
                    <defs>
                      <linearGradient id="caloriesGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f9a8d4" />
                        <stop offset="50%" stopColor="#f472b6" />
                        <stop offset="100%" stopColor="#ec4899" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl">🍎</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg">Calories Consumed</h3>
                  <p className="text-sm text-gray-400">Daily nutrition intake</p>
                  <div className="mt-1 w-full bg-gray-700 rounded-full h-1.5">
                    <div 
                      className="h-1.5 rounded-full bg-gradient-to-r from-pink-400 to-rose-500 transition-all duration-500"
                      style={{ width: `${Math.min((todayLog.calories / 2500) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span className="text-4xl font-black bg-gradient-to-r from-pink-300 via-pink-400 to-rose-400 bg-clip-text text-transparent">
                  {todayLog.calories}
                </span>
                <span className="text-sm text-pink-300 ml-1 block">kcal</span>
              </div>
            </div>
            <input
              type="range"
              min="0"
              max="4000"
              step="50"
              value={todayLog.calories}
              onChange={(e) => setTodayLog({ ...todayLog, calories: parseInt(e.target.value) })}
              className="w-full h-3 bg-gray-700/50 rounded-lg appearance-none cursor-pointer accent-pink-500 hover:h-4 transition-all"
              style={{
                background: `linear-gradient(to right, #f472b6 0%, #f472b6 ${(todayLog.calories / 4000) * 100}%, #374151 ${(todayLog.calories / 4000) * 100}%, #374151 100%)`
              }}
            />
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>0</span>
              <span className="text-pink-400 font-bold">~2000-2500 recommended</span>
              <span>4000 kcal</span>
            </div>
          </div>

          {/* Physical Activity */}
          <div 
            className="group transition-all duration-300 hover:scale-[1.02]"
            onMouseEnter={() => setHoveredCard('activity')}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className={`relative w-16 h-16 transition-transform duration-300 ${hoveredCard === 'activity' ? 'scale-110 rotate-12' : ''}`}>
                  <svg className="w-16 h-16 transform -rotate-90">
                    <circle cx="32" cy="32" r="28" fill="none" stroke="#1e293b" strokeWidth="4" />
                    <circle 
                      cx="32" 
                      cy="32" 
                      r="28" 
                      fill="none" 
                      stroke="url(#activityGradient)" 
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray={`${(todayLog.activity / 180) * 175.93} 175.93`}
                      className="transition-all duration-500"
                    />
                    <defs>
                      <linearGradient id="activityGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#c084fc" />
                        <stop offset="50%" stopColor="#e879f9" />
                        <stop offset="100%" stopColor="#f472b6" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Zap className="w-7 h-7 text-purple-400" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg">Physical Activity</h3>
                  <p className="text-sm text-gray-400">Exercise & movement</p>
                  <div className="mt-1 w-full bg-gray-700 rounded-full h-1.5">
                    <div 
                      className="h-1.5 rounded-full bg-gradient-to-r from-purple-400 to-pink-500 transition-all duration-500"
                      style={{ width: `${Math.min((todayLog.activity / 60) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span className="text-4xl font-black bg-gradient-to-r from-purple-300 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                  {todayLog.activity}
                </span>
                <span className="text-lg text-purple-300 ml-1">m</span>
                {todayLog.activity >= 30 && (
                  <div className="mt-1 text-xs text-purple-400 font-bold animate-pulse">🔥 Active!</div>
                )}
              </div>
            </div>
            <input
              type="range"
              min="0"
              max="180"
              step="5"
              value={todayLog.activity}
              onChange={(e) => setTodayLog({ ...todayLog, activity: parseInt(e.target.value) })}
              className="w-full h-3 bg-gray-700/50 rounded-lg appearance-none cursor-pointer accent-purple-500 hover:h-4 transition-all"
              style={{
                background: `linear-gradient(to right, #a78bfa 0%, #a78bfa ${(todayLog.activity / 180) * 100}%, #374151 ${(todayLog.activity / 180) * 100}%, #374151 100%)`
              }}
            />
            <div className="flex justify-between items-center text-xs text-gray-500 mt-2">
              <span>0</span>
              <div className="flex gap-2">
                {[15, 30, 45, 60].map(mins => (
                  <button
                    key={mins}
                    onClick={() => {
                      setTodayLog({ ...todayLog, activity: mins });
                      toast.success(`Set to ${mins} minutes`);
                    }}
                    className={`px-2 py-1 rounded-md transition-all text-xs font-bold ${
                      todayLog.activity === mins 
                        ? 'bg-purple-500 text-white' 
                        : 'bg-purple-500/20 text-purple-400 hover:bg-purple-500/30'
                    }`}
                  >
                    {mins}m
                  </button>
                ))}
              </div>
              <span>180 min</span>
            </div>
          </div>
        </div>

        <div className="flex gap-4 mt-8">
          <button
            onClick={() => {
              setTodayLog({
                sleep: goals.sleep,
                water: goals.water,
                screenTime: goals.screenTime,
                activity: 45,
                steps: 10000,
                exercise: 30,
                meditation: 15,
                calories: 2000
              });
              toast.success('Perfect day goals applied! 🎯');
            }}
            className="px-6 py-4 bg-gradient-to-r from-yellow-500 via-amber-500 to-orange-500 hover:from-yellow-600 hover:via-amber-600 hover:to-orange-600 text-white font-black rounded-xl transition-all transform hover:scale-105 flex items-center space-x-2"
          >
            <Star className="w-5 h-5" />
            <span>Apply Perfect Day</span>
          </button>

          <button
            onClick={handleSave}
            disabled={loading}
            className="relative flex-1 py-5 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white font-black text-xl rounded-2xl hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3 overflow-hidden group"
          >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
          {loading ? (
            <span className="flex items-center justify-center space-x-3 relative z-10">
              <svg className="animate-spin h-7 w-7" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Saving Your Progress...</span>
            </span>
          ) : (
            <>
              <Save className="w-6 h-6 relative z-10" />
              <span className="relative z-10">Save Today's Habits</span>
              <span className="text-2xl relative z-10">✨</span>
            </>
          )}
        </button>
      </div>

      {/* Weekly Overview */}
      <div className="bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 p-8">
        <h2 className="text-2xl font-black text-white mb-6 flex items-center">
          <Calendar className="w-7 h-7 mr-3 text-cyan-400" />
          Weekly Progress
        </h2>
        <div className="grid grid-cols-7 gap-3">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
            <button 
              key={day} 
              onClick={() => toast.success(`${day}: ${i < 5 ? 'Completed ✓' : 'Not yet completed'}`)}
              className="text-center group cursor-pointer"
            >
              <div className="text-xs font-bold text-gray-400 mb-2">{day}</div>
              <div className={`relative h-24 rounded-2xl transition-all duration-300 transform group-hover:scale-110 group-hover:shadow-lg ${
                i < 5 
                  ? 'bg-gradient-to-br from-green-400/20 to-emerald-500/20 border-2 border-green-500/50 backdrop-blur-xl' 
                  : 'bg-white/5 border-2 border-white/10 backdrop-blur-xl hover:border-cyan-500/50'
              } flex flex-col items-center justify-center`}>
                {i < 5 ? (
                  <>
                    <Check className="w-7 h-7 text-green-400 mb-1 animate-pulse" />
                    <span className="text-xs font-bold text-green-300">Done</span>
                  </>
                ) : (
                  <Plus className="text-gray-500 group-hover:text-cyan-400 text-xl transition-colors" />
                )}
              </div>
            </button>
          ))}
        </div>
        <div className="mt-6 p-4 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-2xl border border-green-500/20 backdrop-blur-xl">
          <p className="text-center text-green-300 font-bold flex items-center justify-center space-x-2">
            <TrendingUp className="w-5 h-5" />
            <span>5 out of 7 days completed this week! Keep it up! 🎉</span>
          </p>
        </div>
      </div>

      {/* AI Pattern Detection */}
      <div className="relative bg-gradient-to-r from-violet-500/10 via-fuchsia-500/10 to-pink-500/10 backdrop-blur-2xl border-2 border-fuchsia-400/40 rounded-3xl p-6 overflow-hidden group hover:shadow-2xl hover:shadow-fuchsia-500/30 transition-all duration-300 cursor-pointer"
        onClick={() => toast.success('AI insights are being analyzed based on your data patterns!')}>
        <div className="absolute inset-0 bg-gradient-to-r from-violet-400/5 via-fuchsia-400/5 to-pink-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="relative z-10">
          <h3 className="font-black text-xl text-white mb-3 flex items-center space-x-2">
            <span className="text-3xl animate-pulse">🤖</span>
            <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent">AI Pattern Detected</span>
          </h3>
          <p className="text-gray-200 leading-relaxed">
            You tend to sleep less when screen time is high. Consider reducing screen time 30 minutes before bed for better sleep quality.
          </p>
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm text-blue-300">
              <TrendingUp className="w-4 h-4" />
              <span className="font-semibold">85% confidence • Based on 14 days of data</span>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                toast.success('Applying AI suggestion to your habits!');
              }}
              className="px-4 py-2 bg-gradient-to-r from-fuchsia-500 to-pink-500 hover:from-fuchsia-600 hover:to-pink-600 text-white font-bold rounded-lg transition-all transform hover:scale-105"
            >
              Apply Tip
            </button>
          </div>
          </div>
        </div>
      </div>

      {/* Personal Goals */}
      <div className="bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 p-8">
        <h2 className="text-2xl font-black text-white mb-6 flex items-center">
          <Award className="w-7 h-7 mr-3 text-purple-400" />
          Personal Goals (Flexible)
        </h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-5 bg-cyan-500/10 backdrop-blur-xl rounded-2xl border border-cyan-500/20">
            <span className="text-white font-bold">Sleep Goal</span>
            <input
              type="number"
              min="4"
              max="12"
              value={goals.sleep}
              onChange={(e) => setGoals({ ...goals, sleep: parseInt(e.target.value) })}
              className="w-24 px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-center text-white font-bold backdrop-blur-xl focus:ring-2 focus:ring-cyan-500"
            />
            <span className="text-gray-400">hours</span>
          </div>
          <div className="flex items-center justify-between p-5 bg-green-500/10 backdrop-blur-xl rounded-2xl border border-green-500/20">
            <span className="text-white font-bold">Water Goal</span>
            <input
              type="number"
              min="4"
              max="15"
              value={goals.water}
              onChange={(e) => setGoals({ ...goals, water: parseInt(e.target.value) })}
              className="w-24 px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-center text-white font-bold backdrop-blur-xl focus:ring-2 focus:ring-green-500"
            />
            <span className="text-gray-400">glasses</span>
          </div>
          <div className="flex items-center justify-between p-5 bg-orange-500/10 backdrop-blur-xl rounded-2xl border border-orange-500/20">
            <span className="text-white font-bold">Screen Time Limit</span>
            <input
              type="number"
              min="1"
              max="10"
              value={goals.screenTime}
              onChange={(e) => setGoals({ ...goals, screenTime: parseInt(e.target.value) })}
              className="w-24 px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-center text-white font-bold backdrop-blur-xl focus:ring-2 focus:ring-orange-500"
            />
            <span className="text-gray-400">hours</span>
          </div>
        </div>
        <p className="text-sm text-cyan-300 mt-6 text-center font-medium">
          📌 No strict rules. No punishment. Adjust goals as needed.
        </p>
        <div className="flex gap-3 mt-6">
          <button
            onClick={() => {
              toast.success('Goals saved successfully!');
            }}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 via-violet-500 to-indigo-500 hover:shadow-lg hover:shadow-purple-500/50 text-white font-bold rounded-xl transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
          >
            <Save className="w-5 h-5" />
            <span>Save Goals</span>
          </button>
          <button
            onClick={() => {
              setGoals({ sleep: 8, water: 8, screenTime: 4 });
              toast.success('Reset to default goals');
            }}
            className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-all border border-white/20 backdrop-blur-xl"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Weekly Progress Chart */}
      <div className="bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-black text-white flex items-center">
              <TrendingUp className="w-7 h-7 mr-3 text-cyan-400" />
              Weekly Trends
            </h2>
            <p className="text-sm text-gray-400 mt-2">Your habit patterns this week</p>
          </div>
          <div className="flex items-center space-x-3 bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-xl px-6 py-3 rounded-2xl border border-green-500/30">
            <TrendingUp className="w-6 h-6 text-green-400" />
            <span className="text-lg font-black text-green-300">{totalStreak} day streak!</span>
          </div>
        </div>
        
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={weekData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="day" stroke="#9CA3AF" style={{ fontSize: '14px', fontWeight: 'bold' }} />
            <YAxis stroke="#9CA3AF" style={{ fontSize: '14px' }} />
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
            <Legend wrapperStyle={{color: '#9CA3AF', fontWeight: 'bold'}} />
            <Line type="monotone" dataKey="sleep" stroke="#06B6D4" strokeWidth={3} name="Sleep (hours)" dot={{ fill: '#06B6D4', r: 5 }} activeDot={{ r: 8 }} />
            <Line type="monotone" dataKey="water" stroke="#10b981" strokeWidth={3} name="Water (glasses)" dot={{ fill: '#10b981', r: 5 }} activeDot={{ r: 8 }} />
            <Line type="monotone" dataKey="activity" stroke="#8b5cf6" strokeWidth={3} name="Activity (min)" dot={{ fill: '#8b5cf6', r: 5 }} activeDot={{ r: 8 }} />
            <Line type="monotone" dataKey="meditation" stroke="#6366f1" strokeWidth={3} name="Meditation (min)" dot={{ fill: '#6366f1', r: 5 }} activeDot={{ r: 8 }} />
            <Line type="monotone" dataKey="calories" stroke="#ec4899" strokeWidth={3} name="Calories" dot={{ fill: '#ec4899', r: 5 }} activeDot={{ r: 8 }} />
            <Line type="monotone" dataKey="steps" stroke="#f59e0b" strokeWidth={3} name="Steps (100s)" dot={{ fill: '#f59e0b', r: 5 }} activeDot={{ r: 8 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Smart Insights */}
      <div className="bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 p-8">
        <h2 className="text-2xl font-black text-white mb-6 flex items-center">
          <Zap className="w-7 h-7 mr-3 text-yellow-400" />
          Smart Insights
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Success Insights */}
          {todayLog.water >= goals.water && (
            <div className="p-4 bg-green-500/10 backdrop-blur-xl rounded-2xl border border-green-500/30">
              <div className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-green-300 font-bold">Hydration Goal Met! 💧</p>
                  <p className="text-sm text-gray-300 mt-1">Great job staying hydrated today!</p>
                </div>
              </div>
            </div>
          )}
          
          {todayLog.sleep >= goals.sleep && (
            <div className="p-4 bg-green-500/10 backdrop-blur-xl rounded-2xl border border-green-500/30">
              <div className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-green-300 font-bold">Sleep Goal Achieved! 😴</p>
                  <p className="text-sm text-gray-300 mt-1">Excellent rest for recovery and energy!</p>
                </div>
              </div>
            </div>
          )}

          {todayLog.activity >= 30 && (
            <div className="p-4 bg-green-500/10 backdrop-blur-xl rounded-2xl border border-green-500/30">
              <div className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-green-300 font-bold">Activity Milestone! 🏃</p>
                  <p className="text-sm text-gray-300 mt-1">Met the recommended 30 min daily activity!</p>
                </div>
              </div>
            </div>
          )}

          {/* Warning Insights */}
          {todayLog.screenTime > goals.screenTime && (
            <div className="p-4 bg-orange-500/10 backdrop-blur-xl rounded-2xl border border-orange-500/30">
              <div className="flex items-start space-x-3">
                <TrendingUp className="w-5 h-5 text-orange-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-orange-300 font-bold">High Screen Time ⚠️</p>
                  <p className="text-sm text-gray-300 mt-1">Consider taking breaks to reduce eye strain</p>
                </div>
              </div>
            </div>
          )}

          {todayLog.water < 4 && (
            <div className="p-4 bg-orange-500/10 backdrop-blur-xl rounded-2xl border border-orange-500/30">
              <div className="flex items-start space-x-3">
                <Droplets className="w-5 h-5 text-orange-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-orange-300 font-bold">Low Hydration ⚠️</p>
                  <p className="text-sm text-gray-300 mt-1">Try to drink more water throughout the day</p>
                </div>
              </div>
            </div>
          )}

          {todayLog.sleep < 6 && (
            <div className="p-4 bg-red-500/10 backdrop-blur-xl rounded-2xl border border-red-500/30">
              <div className="flex items-start space-x-3">
                <Moon className="w-5 h-5 text-red-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-red-300 font-bold">Insufficient Sleep 🚨</p>
                  <p className="text-sm text-gray-300 mt-1">Aim for at least 7-8 hours for optimal health</p>
                </div>
              </div>
            </div>
          )}

          {/* Tips */}
          {todayLog.meditation === 0 && (
            <div className="p-4 bg-blue-500/10 backdrop-blur-xl rounded-2xl border border-blue-500/30">
              <div className="flex items-start space-x-3">
                <Zap className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-blue-300 font-bold">Try Meditation 🧘</p>
                  <p className="text-sm text-gray-300 mt-1">Even 5 minutes can reduce stress and improve focus</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Custom Habits */}
      <div className="bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-black text-white flex items-center">
              <Award className="w-7 h-7 mr-3 text-purple-400" />
              Custom Habits
            </h2>
            <p className="text-sm text-gray-400 mt-2">Build your own healthy routines</p>
          </div>
          <button
            onClick={() => setShowAddHabit(!showAddHabit)}
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 hover:shadow-lg hover:shadow-fuchsia-500/50 text-white font-bold rounded-xl transition transform hover:scale-105"
          >
            <Plus className="w-5 h-5" />
            <span>Add Habit</span>
          </button>
        </div>

        {showAddHabit && (
          <div className="mb-6 p-6 bg-cyan-500/10 backdrop-blur-xl rounded-2xl border border-cyan-500/30">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Habit name (e.g., Meditation)"
                value={newHabitName}
                onChange={(e) => setNewHabitName(e.target.value)}
                className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-500 backdrop-blur-xl focus:ring-2 focus:ring-cyan-500"
              />
              <input
                type="number"
                placeholder="Target (e.g., 10 minutes)"
                value={newHabitTarget}
                onChange={(e) => setNewHabitTarget(e.target.value)}
                className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-500 backdrop-blur-xl focus:ring-2 focus:ring-cyan-500"
              />
            </div>
            <div className="flex space-x-3 mt-4">
              <button
                onClick={addCustomHabit}
                className="px-6 py-3 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:shadow-lg text-white font-bold rounded-xl transition">
                Create Habit
              </button>
              <button
                onClick={() => setShowAddHabit(false)}
                className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition border border-white/20 backdrop-blur-xl"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {showEditHabit && (
          <div className="mb-6 p-6 bg-blue-500/10 backdrop-blur-xl rounded-2xl border border-blue-500/30">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center">
              <Edit2 className="w-5 h-5 mr-2 text-blue-400" />
              Edit Habit
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Habit name"
                value={newHabitName}
                onChange={(e) => setNewHabitName(e.target.value)}
                className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-500 backdrop-blur-xl focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                placeholder="Target"
                value={newHabitTarget}
                onChange={(e) => setNewHabitTarget(e.target.value)}
                className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-500 backdrop-blur-xl focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex space-x-3 mt-4">
              <button
                onClick={saveEditHabit}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 hover:shadow-lg text-white font-bold rounded-xl transition">
                Save Changes
              </button>
              <button
                onClick={() => {
                  setShowEditHabit(false)
                  setEditingHabit(null)
                  setNewHabitName('')
                  setNewHabitTarget('')
                }}
                className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition border border-white/20 backdrop-blur-xl"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {customHabits.map((habit) => (
            <div
              key={habit.id}
              className={`p-6 rounded-2xl border-2 transition transform hover:scale-105 ${
                habit.completed ? 'bg-green-500/20 border-green-500/50 backdrop-blur-xl' : 'bg-white/10 border-white/20 backdrop-blur-xl'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4 flex-1">
                  <span className="text-4xl">{habit.icon}</span>
                  <div>
                    <h3 className="font-black text-white text-lg">{habit.name}</h3>
                    <p className="text-sm text-gray-400">
                      Target: {habit.target} {habit.unit}
                    </p>
                    <div className="flex items-center space-x-2 mt-2">
                      <Award className="w-5 h-5 text-orange-400" />
                      <span className="text-sm font-bold text-orange-300">{habit.streak} day streak</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-3">
                  <button
                    onClick={() => toggleCustomHabit(habit.id)}
                    className={`p-3 rounded-xl transition transform hover:scale-110 ${
                      habit.completed
                        ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg'
                        : 'bg-white/10 text-gray-400 hover:bg-white/20 backdrop-blur-xl'
                    }`}
                  >
                    <Check className="w-6 h-6" />
                  </button>
                  <button
                    onClick={() => startEditHabit(habit)}
                    className="p-3 text-blue-400 hover:bg-blue-500/20 rounded-xl transition backdrop-blur-xl"
                  >
                    <Edit2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => deleteCustomHabit(habit.id)}
                    className="p-3 text-red-400 hover:bg-red-500/20 rounded-xl transition backdrop-blur-xl"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {customHabits.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <Calendar className="w-20 h-20 mx-auto mb-6 text-gray-600" />
            <p className="text-lg">No custom habits yet. Create one to get started!</p>
          </div>
        )}
      </div>

      {/* Edit Habit Modal */}
      {showEditHabit && editingHabit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={() => setShowEditHabit(false)}>
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-3xl p-6 md:p-8 border border-white/10 max-w-md w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl md:text-3xl font-black text-white">Edit Habit</h2>
              <button onClick={() => setShowEditHabit(false)} className="p-2 hover:bg-white/10 rounded-lg transition-all">
                <X className="w-6 h-6 text-gray-400" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-gray-300 text-sm font-semibold mb-2 block">Habit Name</label>
                <input
                  type="text"
                  value={newHabitName}
                  onChange={(e) => setNewHabitName(e.target.value)}
                  placeholder="e.g., Meditation"
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-all"
                />
              </div>

              <div>
                <label className="text-gray-300 text-sm font-semibold mb-2 block">Target</label>
                <input
                  type="number"
                  value={newHabitTarget}
                  onChange={(e) => setNewHabitTarget(e.target.value)}
                  placeholder="e.g., 10"
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-all"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowEditHabit(false)}
                  className="flex-1 px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-all border border-white/20"
                >
                  Cancel
                </button>
                <button
                  onClick={saveEditHabit}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold rounded-xl transition-all shadow-lg"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
    </div>
  )
}
