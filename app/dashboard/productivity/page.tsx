'use client'

import { useState, useEffect } from 'react'
import { Clock, CheckCircle, Circle, Play, Pause, RotateCcw, Target, Calendar, TrendingUp, ListTodo, Timer, Trophy, Flame, Award, Bell, BellOff, Filter, Tag, Plus, BarChart3, LineChart as LineChartIcon, PieChart as PieChartIcon, Coffee, Zap, Star, Settings, Share2, Phone, Eye, EyeOff, Edit2, Trash2, Save, X } from 'lucide-react'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Area, AreaChart } from 'recharts'

interface Task {
  id: string
  title: string
  completed: boolean
  priority: 'high' | 'medium' | 'low'
  estimatedTime: number
  category: 'Work' | 'Personal' | 'Learning' | 'Health'
  tags: string[]
  dueDate?: string
}

interface Goal {
  id: string
  title: string
  target: number
  current: number
  type: 'tasks' | 'pomodoros' | 'hours'
}

interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  unlocked: boolean
  progress: number
}

interface PomodoroSession {
  id: string
  date: string
  duration: number
  type: 'work' | 'break'
  completed: boolean
}

interface WeeklyData {
  day: string
  tasks: number
  hours: number
  pomodoros: number
}

export default function ProductivityPage() {
  // Load initial data from localStorage
  const loadFromStorage = <T,>(key: string, defaultValue: T): T => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(key)
      if (stored) {
        try {
          return JSON.parse(stored)
        } catch (e) {
          return defaultValue
        }
      }
    }
    return defaultValue
  }

  // Tasks State
  const [tasks, setTasks] = useState<Task[]>(() => loadFromStorage('productivity_tasks', [
    { id: '1', title: 'Complete project proposal', completed: false, priority: 'high', estimatedTime: 120, category: 'Work', tags: ['urgent', 'client'], dueDate: '2026-01-21' },
    { id: '2', title: 'Review code pull requests', completed: true, priority: 'medium', estimatedTime: 45, category: 'Work', tags: ['code-review'], dueDate: '2026-01-21' },
    { id: '3', title: 'Workout session', completed: true, priority: 'medium', estimatedTime: 60, category: 'Health', tags: ['fitness'], dueDate: '2026-01-21' },
    { id: '4', title: 'Plan weekly meals', completed: false, priority: 'low', estimatedTime: 30, category: 'Personal', tags: ['planning'], dueDate: '2026-01-22' },
    { id: '5', title: 'Finish online course module', completed: false, priority: 'high', estimatedTime: 90, category: 'Learning', tags: ['education', 'development'], dueDate: '2026-01-21' },
    { id: '6', title: 'Team meeting preparation', completed: false, priority: 'high', estimatedTime: 45, category: 'Work', tags: ['meeting'], dueDate: '2026-01-21' },
    { id: '7', title: 'Read industry articles', completed: false, priority: 'low', estimatedTime: 30, category: 'Learning', tags: ['reading'], dueDate: '2026-01-23' },
  ]))

  const [filterCategory, setFilterCategory] = useState<string>('All')
  const [filterPriority, setFilterPriority] = useState<string>('All')
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [editingTask, setEditingTask] = useState<string | null>(null)
  const [editForm, setEditForm] = useState<Partial<Task>>({})
  const [showSettings, setShowSettings] = useState(false)
  
  // Pomodoro State
  const [pomodoroTime, setPomodoroTime] = useState(25 * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [pomodoroMode, setPomodoroMode] = useState<'work' | 'break'>('work')
  const [sessionLength, setSessionLength] = useState(() => loadFromStorage('pomodoro_work_length', 25))
  const [breakLength, setBreakLength] = useState(() => loadFromStorage('pomodoro_break_length', 5))
  const [todayPomodoros, setTodayPomodoros] = useState(() => loadFromStorage('today_pomodoros', 0))
  const [pomodoroGoal, setPomodoroGoal] = useState(() => loadFromStorage('pomodoro_goal', 8))
  const [focusMode, setFocusMode] = useState(false)
  const [showBreakSuggestions, setShowBreakSuggestions] = useState(false)
  const [pomodoroSessions, setPomodoroSessions] = useState<PomodoroSession[]>(() => loadFromStorage('pomodoro_sessions', []))
  
  // Goals State
  const [weeklyGoals, setWeeklyGoals] = useState<Goal[]>(() => loadFromStorage('weekly_goals', [
    { id: '1', title: 'Complete Tasks', target: 15, current: 9, type: 'tasks' },
    { id: '2', title: 'Pomodoro Sessions', target: 40, current: 32, type: 'pomodoros' },
    { id: '3', title: 'Focus Hours', target: 30, current: 24.5, type: 'hours' },
  ]))
  
  const [todaysFocus, setTodaysFocus] = useState(() => loadFromStorage('todays_focus', 'Hit 8 Pomodoro sessions and complete 5 high-priority tasks'))
  const [editingGoal, setEditingGoal] = useState<string | null>(null)
  
  // Achievements State
  const [streak, setStreak] = useState(() => loadFromStorage('productivity_streak', 7))
  const [achievements, setAchievements] = useState<Achievement[]>(() => loadFromStorage('achievements', [
    { id: '1', title: '🔥 Week Warrior', description: '7-day focus streak', icon: '🔥', unlocked: true, progress: 100 },
    { id: '2', title: '⏱️ Pomodoro Master', description: '50 Pomodoro sessions', icon: '⏱️', unlocked: false, progress: 64 },
    { id: '3', title: '✅ Task Crusher', description: '100 tasks completed', icon: '✅', unlocked: false, progress: 47 },
    { id: '4', title: '🎯 Perfect Week', description: 'Hit all weekly goals', icon: '🎯', unlocked: false, progress: 80 },
  ]))
  
  // Distraction Tracker
  const [distractionTime, setDistractionTime] = useState(() => loadFromStorage('distraction_time', 45))
  const [lastBreakTime, setLastBreakTime] = useState<Date | null>(null)
  const [showDistractionTracker, setShowDistractionTracker] = useState(false)

  // View States
  const [activeView, setActiveView] = useState<'overview' | 'timeline' | 'insights'>('overview')
  
  // Analytics Data
  const [weeklyProductivity, setWeeklyProductivity] = useState<WeeklyData[]>(() => loadFromStorage('weekly_productivity', [
    { day: 'Mon', tasks: 8, hours: 6.5, pomodoros: 12 },
    { day: 'Tue', tasks: 12, hours: 7.2, pomodoros: 14 },
    { day: 'Wed', tasks: 10, hours: 6.8, pomodoros: 13 },
    { day: 'Thu', tasks: 15, hours: 8.1, pomodoros: 16 },
    { day: 'Fri', tasks: 11, hours: 7.5, pomodoros: 15 },
    { day: 'Sat', tasks: 6, hours: 4.2, pomodoros: 8 },
    { day: 'Sun', tasks: 4, hours: 3.0, pomodoros: 6 },
  ]))
  
  const focusTrend = [
    { week: 'Week 1', hours: 32, tasks: 45 },
    { week: 'Week 2', hours: 35, tasks: 52 },
    { week: 'Week 3', hours: 38, tasks: 48 },
    { week: 'Week 4', hours: 43, tasks: 66 },
  ]
  
  const categoryDistribution = [
    { name: 'Work', value: 45, color: '#8b5cf6' },
    { name: 'Personal', value: 20, color: '#06b6d4' },
    { name: 'Learning', value: 25, color: '#10b981' },
    { name: 'Health', value: 10, color: '#f59e0b' },
  ]
  
  const timeBlocks = [
    { hour: '8 AM', productivity: 65, tasks: 2 },
    { hour: '9 AM', productivity: 75, tasks: 3 },
    { hour: '10 AM', productivity: 92, tasks: 4 },
    { hour: '11 AM', productivity: 88, tasks: 3 },
    { hour: '12 PM', productivity: 50, tasks: 1 },
    { hour: '1 PM', productivity: 45, tasks: 1 },
    { hour: '2 PM', productivity: 85, tasks: 3 },
    { hour: '3 PM', productivity: 90, tasks: 4 },
    { hour: '4 PM', productivity: 70, tasks: 2 },
    { hour: '5 PM', productivity: 55, tasks: 1 },
  ]

  const productivityStats = {
    tasksCompleted: 47,
    focusHours: 43.3,
    pomodorosSessions: 32,
    productivityScore: 87,
    breakdown: {
      taskCompletion: 40,
      focusHours: 30,
      pomodoroSessions: 20,
      consistency: 10,
    }
  }
  
  const insights = [
    { type: 'peak', text: 'Your peak productivity is 10-11 AM. Schedule critical tasks then.', icon: '📊' },
    { type: 'suggestion', text: 'Try 5-min stretches before deep work sessions.', icon: '💡' },
    { type: 'warning', text: 'Distraction time increased by 15% this week.', icon: '⚠️' },
    { type: 'achievement', text: 'You completed 20% more tasks than last week!', icon: '🎉' },
  ]

  // LocalStorage Persistence Effects
  useEffect(() => {
    localStorage.setItem('productivity_tasks', JSON.stringify(tasks))
    updateWeeklyData()
    updateAchievements()
  }, [tasks])

  useEffect(() => {
    localStorage.setItem('weekly_goals', JSON.stringify(weeklyGoals))
  }, [weeklyGoals])

  useEffect(() => {
    localStorage.setItem('today_pomodoros', JSON.stringify(todayPomodoros))
    localStorage.setItem('pomodoro_sessions', JSON.stringify(pomodoroSessions))
    updateWeeklyData()
    updateAchievements()
  }, [todayPomodoros, pomodoroSessions])

  useEffect(() => {
    localStorage.setItem('pomodoro_work_length', JSON.stringify(sessionLength))
  }, [sessionLength])

  useEffect(() => {
    localStorage.setItem('pomodoro_break_length', JSON.stringify(breakLength))
  }, [breakLength])

  useEffect(() => {
    localStorage.setItem('pomodoro_goal', JSON.stringify(pomodoroGoal))
  }, [pomodoroGoal])

  useEffect(() => {
    localStorage.setItem('todays_focus', todaysFocus)
  }, [todaysFocus])

  useEffect(() => {
    localStorage.setItem('achievements', JSON.stringify(achievements))
  }, [achievements])

  useEffect(() => {
    localStorage.setItem('productivity_streak', JSON.stringify(streak))
  }, [streak])

  useEffect(() => {
    localStorage.setItem('distraction_time', JSON.stringify(distractionTime))
  }, [distractionTime])

  useEffect(() => {
    localStorage.setItem('weekly_productivity', JSON.stringify(weeklyProductivity))
  }, [weeklyProductivity])

  // Check and reset daily data
  useEffect(() => {
    const lastDate = localStorage.getItem('last_productivity_date')
    const today = new Date().toDateString()
    if (lastDate !== today) {
      setTodayPomodoros(0)
      localStorage.setItem('last_productivity_date', today)
    }
  }, [])

  // Pomodoro Timer Effect
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isRunning && pomodoroTime > 0) {
      interval = setInterval(() => {
        setPomodoroTime((time) => time - 1)
      }, 1000)
    } else if (pomodoroTime === 0) {
      setIsRunning(false)
      if (pomodoroMode === 'work') {
        const newSession: PomodoroSession = {
          id: Date.now().toString(),
          date: new Date().toISOString(),
          duration: sessionLength,
          type: 'work',
          completed: true
        }
        setPomodoroSessions([...pomodoroSessions, newSession])
        setTodayPomodoros(prev => prev + 1)
        setPomodoroMode('break')
        setPomodoroTime(breakLength * 60)
        setShowBreakSuggestions(true)
      } else {
        setPomodoroMode('work')
        setPomodoroTime(sessionLength * 60)
        setShowBreakSuggestions(false)
      }
    }
    return () => clearInterval(interval)
  }, [isRunning, pomodoroTime, pomodoroMode, sessionLength, breakLength, pomodoroSessions])

  // Helper Functions
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  // Task CRUD Operations
  const toggleTask = (id: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }
  
  const addTask = () => {
    if (newTaskTitle.trim()) {
      const newTask: Task = {
        id: Date.now().toString(),
        title: newTaskTitle,
        completed: false,
        priority: 'medium',
        estimatedTime: 30,
        category: 'Personal',
        tags: [],
        dueDate: new Date().toISOString().split('T')[0]
      }
      setTasks([...tasks, newTask])
      setNewTaskTitle('')
    }
  }

  const deleteTask = (id: string) => {
    if (confirm('Are you sure you want to delete this task?')) {
      setTasks(tasks.filter(task => task.id !== id))
    }
  }

  const startEditTask = (task: Task) => {
    setEditingTask(task.id)
    setEditForm(task)
  }

  const cancelEditTask = () => {
    setEditingTask(null)
    setEditForm({})
  }

  const saveEditTask = () => {
    if (editingTask && editForm.title?.trim()) {
      setTasks(tasks.map(task => 
        task.id === editingTask ? { ...task, ...editForm } : task
      ))
      setEditingTask(null)
      setEditForm({})
    }
  }

  const updateTaskProperty = (id: string, property: keyof Task, value: any) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, [property]: value } : task
    ))
  }

  // Goal Operations
  const updateGoalCurrent = (id: string, value: number) => {
    setWeeklyGoals(weeklyGoals.map(goal => 
      goal.id === id ? { ...goal, current: value } : goal
    ))
  }

  const updateGoalTarget = (id: string, value: number) => {
    setWeeklyGoals(weeklyGoals.map(goal => 
      goal.id === id ? { ...goal, target: value } : goal
    ))
  }

  const addGoal = () => {
    const newGoal: Goal = {
      id: Date.now().toString(),
      title: 'New Goal',
      target: 10,
      current: 0,
      type: 'tasks'
    }
    setWeeklyGoals([...weeklyGoals, newGoal])
  }

  const deleteGoal = (id: string) => {
    if (confirm('Delete this goal?')) {
      setWeeklyGoals(weeklyGoals.filter(goal => goal.id !== id))
    }
  }

  // Update weekly data based on tasks and pomodoros
  const updateWeeklyData = () => {
    const today = new Date().getDay() // 0 = Sunday, 1 = Monday, etc.
    const todayIndex = today === 0 ? 6 : today - 1 // Convert to Mon=0, Sun=6
    
    setWeeklyProductivity(prev => {
      const updated = [...prev]
      if (updated[todayIndex]) {
        updated[todayIndex] = {
          ...updated[todayIndex],
          tasks: tasks.filter(t => t.completed).length,
          pomodoros: todayPomodoros
        }
      }
      return updated
    })
  }

  // Update achievements based on progress
  const updateAchievements = () => {
    const completedTasks = tasks.filter(t => t.completed).length
    const totalSessions = pomodoroSessions.length

    setAchievements(prev => prev.map(ach => {
      let newProgress = ach.progress
      let unlocked = ach.unlocked

      if (ach.id === '1') { // Week Warrior - 7 day streak
        newProgress = Math.min((streak / 7) * 100, 100)
        unlocked = streak >= 7
      } else if (ach.id === '2') { // Pomodoro Master - 50 sessions
        newProgress = Math.min((totalSessions / 50) * 100, 100)
        unlocked = totalSessions >= 50
      } else if (ach.id === '3') { // Task Crusher - 100 tasks
        newProgress = Math.min((completedTasks / 100) * 100, 100)
        unlocked = completedTasks >= 100
      } else if (ach.id === '4') { // Perfect Week - all goals met
        const allGoalsMet = weeklyGoals.every(g => g.current >= g.target)
        newProgress = (weeklyGoals.filter(g => g.current >= g.target).length / weeklyGoals.length) * 100
        unlocked = allGoalsMet
      }

      return { ...ach, progress: newProgress, unlocked }
    }))
  }
  
  const startPomodoro = () => {
    setIsRunning(true)
    if (focusMode && !document.fullscreenElement) {
      document.documentElement.requestFullscreen?.()
    }
  }
  
  const resetPomodoro = () => {
    setIsRunning(false)
    setPomodoroTime(pomodoroMode === 'work' ? sessionLength * 60 : breakLength * 60)
  }
  
  const updateSessionLength = (length: number) => {
    setSessionLength(length)
    if (pomodoroMode === 'work' && !isRunning) {
      setPomodoroTime(length * 60)
    }
  }

  const updateBreakLength = (length: number) => {
    setBreakLength(length)
    if (pomodoroMode === 'break' && !isRunning) {
      setPomodoroTime(length * 60)
    }
  }

  const filteredTasks = tasks.filter(task => {
    const categoryMatch = filterCategory === 'All' || task.category === filterCategory
    const priorityMatch = filterPriority === 'All' || task.priority === filterPriority
    return categoryMatch && priorityMatch
  })

  const completedTasks = tasks.filter(t => t.completed).length
  const totalTasks = tasks.length
  const completionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0
  
  const getMostProductiveHour = () => {
    const maxBlock = timeBlocks.reduce((max, block) => 
      block.productivity > max.productivity ? block : max
    , timeBlocks[0])
    return maxBlock.hour
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-violet-950 to-slate-950 p-4 md:p-6 space-y-6 md:space-y-8">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-0 right-1/3 w-[600px] h-[600px] bg-gradient-to-br from-violet-500/20 to-transparent rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 left-1/3 w-[800px] h-[800px] bg-gradient-to-tl from-fuchsia-500/20 to-transparent rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="relative z-10 space-y-6">
        {/* Header with Productivity Score */}
        <div className="bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-2xl border border-white/10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-2">Productivity Hub ⚡</h1>
              <p className="text-violet-100 text-sm md:text-base lg:text-lg">Track, focus, and achieve your goals</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-5xl font-black text-white">{productivityStats.productivityScore}%</div>
                <div className="text-violet-200 font-bold">Productivity Score</div>
                <button 
                  onClick={() => setActiveView('insights')}
                  className="mt-2 text-xs text-violet-200 hover:text-white underline"
                >
                  View breakdown
                </button>
              </div>
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all"
                title="Settings"
              >
                <Settings className="w-6 h-6 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Settings Panel */}
        {showSettings && (
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-black text-white">⚙️ Settings</h2>
              <button
                onClick={() => setShowSettings(false)}
                className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-all"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Pomodoro Settings */}
              <div className="space-y-4 p-6 bg-purple-500/10 border border-purple-500/30 rounded-xl">
                <h3 className="text-xl font-bold text-white mb-4">Pomodoro Settings</h3>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Daily Pomodoro Goal</label>
                  <input
                    type="number"
                    value={pomodoroGoal}
                    onChange={(e) => setPomodoroGoal(parseInt(e.target.value) || 8)}
                    className="w-full px-4 py-2 bg-slate-800 text-white rounded-lg border border-slate-700 focus:border-purple-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Default Work Session (minutes)</label>
                  <input
                    type="number"
                    value={sessionLength}
                    onChange={(e) => updateSessionLength(parseInt(e.target.value) || 25)}
                    className="w-full px-4 py-2 bg-slate-800 text-white rounded-lg border border-slate-700 focus:border-purple-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Default Break (minutes)</label>
                  <input
                    type="number"
                    value={breakLength}
                    onChange={(e) => updateBreakLength(parseInt(e.target.value) || 5)}
                    className="w-full px-4 py-2 bg-slate-800 text-white rounded-lg border border-slate-700 focus:border-purple-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Productivity Settings */}
              <div className="space-y-4 p-6 bg-blue-500/10 border border-blue-500/30 rounded-xl">
                <h3 className="text-xl font-bold text-white mb-4">Productivity Settings</h3>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Current Streak (days)</label>
                  <input
                    type="number"
                    value={streak}
                    onChange={(e) => setStreak(parseInt(e.target.value) || 0)}
                    className="w-full px-4 py-2 bg-slate-800 text-white rounded-lg border border-slate-700 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Distraction Time Today (minutes)</label>
                  <input
                    type="number"
                    value={distractionTime}
                    onChange={(e) => setDistractionTime(parseInt(e.target.value) || 0)}
                    className="w-full px-4 py-2 bg-slate-800 text-white rounded-lg border border-slate-700 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Today's Focus Goal</label>
                  <input
                    type="text"
                    value={todaysFocus}
                    onChange={(e) => setTodaysFocus(e.target.value)}
                    className="w-full px-4 py-2 bg-slate-800 text-white rounded-lg border border-slate-700 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Data Management */}
              <div className="space-y-4 p-6 bg-emerald-500/10 border border-emerald-500/30 rounded-xl">
                <h3 className="text-xl font-bold text-white mb-4">Data Management</h3>
                <button
                  onClick={() => {
                    const data = {
                      tasks,
                      weeklyGoals,
                      pomodoroSessions,
                      achievements,
                      weeklyProductivity,
                      streak,
                      todayPomodoros,
                      sessionLength,
                      breakLength,
                      pomodoroGoal,
                      todaysFocus,
                      distractionTime
                    }
                    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
                    const url = URL.createObjectURL(blob)
                    const a = document.createElement('a')
                    a.href = url
                    a.download = `productivity-backup-${new Date().toISOString().split('T')[0]}.json`
                    a.click()
                  }}
                  className="w-full px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg transition-all"
                >
                  💾 Export All Data
                </button>
                <button
                  onClick={() => {
                    if (confirm('This will reset all your productivity data. Are you sure?')) {
                      localStorage.clear()
                      window.location.reload()
                    }
                  }}
                  className="w-full px-4 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-all"
                >
                  🗑️ Reset All Data
                </button>
              </div>

              {/* Stats Summary */}
              <div className="space-y-4 p-6 bg-amber-500/10 border border-amber-500/30 rounded-xl">
                <h3 className="text-xl font-bold text-white mb-4">Quick Stats</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Total Tasks:</span>
                    <span className="text-white font-bold">{tasks.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Completed Tasks:</span>
                    <span className="text-emerald-400 font-bold">{tasks.filter(t => t.completed).length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Total Pomodoro Sessions:</span>
                    <span className="text-purple-400 font-bold">{pomodoroSessions.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Today's Pomodoros:</span>
                    <span className="text-purple-400 font-bold">{todayPomodoros}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Unlocked Achievements:</span>
                    <span className="text-amber-400 font-bold">{achievements.filter(a => a.unlocked).length}/{achievements.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Current Streak:</span>
                    <span className="text-orange-400 font-bold">{streak} days 🔥</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* View Tabs */}
        <div className="flex gap-2 md:gap-4 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveView('overview')}
            className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 whitespace-nowrap ${
              activeView === 'overview'
                ? 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-lg'
                : 'bg-slate-800/50 text-gray-400 hover:text-white'
            }`}
          >
            📊 Overview
          </button>
          <button
            onClick={() => setActiveView('timeline')}
            className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 whitespace-nowrap ${
              activeView === 'timeline'
                ? 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-lg'
                : 'bg-slate-800/50 text-gray-400 hover:text-white'
            }`}
          >
            📅 Timeline
          </button>
          <button
            onClick={() => setActiveView('insights')}
            className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 whitespace-nowrap ${
              activeView === 'insights'
                ? 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-lg'
                : 'bg-slate-800/50 text-gray-400 hover:text-white'
            }`}
          >
            🧠 Insights
          </button>
        </div>

        {/* Goals & Focus Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Today's Focus */}
          <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 backdrop-blur-xl rounded-2xl p-6 border border-amber-500/30 lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Target className="w-8 h-8 text-amber-400" />
              <h2 className="text-2xl font-black text-white">Today's Focus Goal</h2>
            </div>
            <p className="text-lg text-amber-100 font-medium mb-4">{todaysFocus}</p>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setTodaysFocus('Complete all high-priority tasks')}
                className="px-4 py-2 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 rounded-lg text-sm font-bold transition-all"
              >
                Focus on priorities
              </button>
              <button
                onClick={() => setTodaysFocus(`Hit ${pomodoroGoal} Pomodoro sessions`)}
                className="px-4 py-2 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 rounded-lg text-sm font-bold transition-all"
              >
                Pomodoro focus
              </button>
              <button
                onClick={() => setTodaysFocus('Complete 10+ tasks across all categories')}
                className="px-4 py-2 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 rounded-lg text-sm font-bold transition-all"
              >
                Task completion
              </button>
            </div>
          </div>

          {/* Streak & Achievements Preview */}
          <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 backdrop-blur-xl rounded-2xl p-6 border border-orange-500/30">
            <div className="flex items-center gap-3 mb-4">
              <Flame className="w-8 h-8 text-orange-400" />
              <div>
                <h2 className="text-2xl font-black text-white">{streak} Days</h2>
                <p className="text-orange-300 text-sm">Focus Streak 🔥</p>
              </div>
            </div>
            <div className="space-y-2">
              {achievements.filter(a => a.unlocked).slice(0, 2).map(achievement => (
                <div key={achievement.id} className="flex items-center gap-2 text-sm">
                  <span className="text-2xl">{achievement.icon}</span>
                  <span className="text-white font-bold">{achievement.title}</span>
                </div>
              ))}
            </div>
            <button className="mt-4 w-full px-4 py-2 bg-orange-500/20 hover:bg-orange-500/30 text-orange-300 rounded-lg text-sm font-bold transition-all">
              View All Achievements →
            </button>
          </div>
        </div>

        {/* Weekly Goals Progress */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-black text-white">Weekly Goals Progress</h2>
            <button
              onClick={addGoal}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg transition-all flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Add Goal
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {weeklyGoals.map((goal) => {
              const progress = (goal.current / goal.target) * 100
              const isEditing = editingGoal === goal.id
              return (
                <div key={goal.id} className="space-y-3 p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                  <div className="flex items-center justify-between">
                    {isEditing ? (
                      <input
                        type="text"
                        value={goal.title}
                        onChange={(e) => setWeeklyGoals(weeklyGoals.map(g => 
                          g.id === goal.id ? {...g, title: e.target.value} : g
                        ))}
                        className="flex-1 px-2 py-1 bg-slate-700 text-white rounded border border-slate-600 focus:border-purple-500 focus:outline-none text-sm"
                      />
                    ) : (
                      <h3 className="text-lg font-bold text-white">{goal.title}</h3>
                    )}
                    <span className="text-2xl">
                      {goal.type === 'tasks' && '✅'}
                      {goal.type === 'pomodoros' && '⏱️'}
                      {goal.type === 'hours' && '⏰'}
                    </span>
                  </div>
                  
                  {isEditing ? (
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-xs text-gray-400">Current</label>
                        <input
                          type="number"
                          value={goal.current}
                          onChange={(e) => updateGoalCurrent(goal.id, parseFloat(e.target.value))}
                          className="w-full px-2 py-1 bg-slate-700 text-white rounded border border-slate-600 focus:border-purple-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-400">Target</label>
                        <input
                          type="number"
                          value={goal.target}
                          onChange={(e) => updateGoalTarget(goal.id, parseFloat(e.target.value))}
                          className="w-full px-2 py-1 bg-slate-700 text-white rounded border border-slate-600 focus:border-purple-500 focus:outline-none"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-black text-purple-400">{goal.current}</span>
                      <span className="text-xl text-gray-400">/ {goal.target}</span>
                    </div>
                  )}
                  
                  <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-purple-500 to-fuchsia-500 rounded-full transition-all duration-500"
                      style={{width: `${Math.min(progress, 100)}%`}}
                    ></div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">
                      {progress >= 100 ? '🎉 Goal achieved!' : `${(100 - progress).toFixed(0)}% to go`}
                    </span>
                    <div className="flex gap-1">
                      <button
                        onClick={() => setEditingGoal(isEditing ? null : goal.id)}
                        className={`p-1 rounded transition-all ${
                          isEditing ? 'bg-emerald-600 text-white' : 'bg-slate-700 hover:bg-slate-600 text-gray-400'
                        }`}
                        title={isEditing ? 'Save' : 'Edit'}
                      >
                        {isEditing ? <Save className="w-3 h-3" /> : <Edit2 className="w-3 h-3" />}
                      </button>
                      <button
                        onClick={() => deleteGoal(goal.id)}
                        className="p-1 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded transition-all"
                        title="Delete"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {activeView === 'overview' && (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 backdrop-blur-xl rounded-2xl p-6 border border-emerald-500/30">
                <CheckCircle className="w-10 h-10 text-emerald-400 mb-4" />
                <div className="text-sm text-gray-400 mb-2">Tasks Completed</div>
                <div className="text-4xl font-black text-white mb-2">{productivityStats.tasksCompleted}</div>
                <div className="text-emerald-400 font-bold">This week</div>
              </div>

              <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 backdrop-blur-xl rounded-2xl p-6 border border-blue-500/30">
                <Clock className="w-10 h-10 text-blue-400 mb-4" />
                <div className="text-sm text-gray-400 mb-2">Focus Hours</div>
                <div className="text-4xl font-black text-white mb-2">{productivityStats.focusHours}h</div>
                <div className="text-blue-400 font-bold">Deep work time</div>
              </div>

              <div className="bg-gradient-to-br from-purple-500/10 to-fuchsia-500/10 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/30">
                <Timer className="w-10 h-10 text-purple-400 mb-4" />
                <div className="text-sm text-gray-400 mb-2">Pomodoro Sessions</div>
                <div className="text-4xl font-black text-white mb-2">{productivityStats.pomodorosSessions}</div>
                <div className="text-purple-400 font-bold">Focus sessions</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Enhanced Pomodoro Timer */}
              <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-3xl font-black text-white">Pomodoro Timer</h2>
                  <button
                    onClick={() => setFocusMode(!focusMode)}
                    className={`p-2 rounded-lg transition-all ${
                      focusMode ? 'bg-purple-600 text-white' : 'bg-slate-700 text-gray-400'
                    }`}
                    title="Focus Mode (Fullscreen)"
                  >
                    <Zap className="w-5 h-5" />
                  </button>
                </div>
                
                {/* Session Goal Progress */}
                <div className="mb-6 p-4 bg-slate-800/50 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400">Today's Goal</span>
                    <span className="text-sm font-bold text-purple-400">{todayPomodoros}/{pomodoroGoal}</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div 
                      className="h-full bg-gradient-to-r from-purple-500 to-fuchsia-500 rounded-full transition-all duration-500"
                      style={{width: `${Math.min((todayPomodoros / pomodoroGoal) * 100, 100)}%`}}
                    ></div>
                  </div>
                </div>
                
                <div className="flex justify-center mb-6 md:mb-8">
                  <div className="relative">
                    <svg className="w-48 h-48 md:w-64 md:h-64 transform -rotate-90">
                      <circle
                        cx="128"
                        cy="128"
                        r="120"
                        stroke="#1e293b"
                        strokeWidth="16"
                        fill="none"
                      />
                      <circle
                        cx="128"
                        cy="128"
                        r="120"
                        stroke={pomodoroMode === 'work' ? '#8b5cf6' : '#10b981'}
                        strokeWidth="16"
                        fill="none"
                        strokeDasharray={`${2 * Math.PI * 120}`}
                        strokeDashoffset={`${2 * Math.PI * 120 * (1 - (pomodoroMode === 'work' ? pomodoroTime / (sessionLength * 60) : pomodoroTime / (breakLength * 60)))}`}
                        strokeLinecap="round"
                        className="transition-all duration-1000"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="text-4xl md:text-6xl font-black text-white mb-2">{formatTime(pomodoroTime)}</div>
                      <div className={`text-xl font-bold ${pomodoroMode === 'work' ? 'text-purple-400' : 'text-emerald-400'}`}>
                        {pomodoroMode === 'work' ? 'Focus Time' : 'Break Time'}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center space-x-4 mb-6">
                  <button
                    onClick={isRunning ? () => setIsRunning(false) : startPomodoro}
                    className="px-8 py-4 bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white font-bold rounded-2xl hover:shadow-lg transform hover:scale-110 transition-all duration-300 flex items-center space-x-2"
                  >
                    {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                    <span>{isRunning ? 'Pause' : 'Start'}</span>
                  </button>
                  <button
                    onClick={resetPomodoro}
                    className="px-8 py-4 bg-slate-700 text-white font-bold rounded-2xl hover:bg-slate-600 transition-all duration-300 flex items-center space-x-2"
                  >
                    <RotateCcw className="w-5 h-5" />
                    <span>Reset</span>
                  </button>
                </div>

                {/* Custom Session Length */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="space-y-2">
                    <label className="text-sm text-gray-400">Work Session (min)</label>
                    <div className="flex gap-2">
                      {[15, 25, 45, 60].map(length => (
                        <button
                          key={length}
                          onClick={() => updateSessionLength(length)}
                          className={`flex-1 py-2 rounded-lg font-bold transition-all ${
                            sessionLength === length
                              ? 'bg-purple-600 text-white'
                              : 'bg-slate-700 text-gray-400 hover:bg-slate-600'
                          }`}
                        >
                          {length}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-gray-400">Break (min)</label>
                    <div className="flex gap-2">
                      {[5, 10, 15].map(length => (
                        <button
                          key={length}
                          onClick={() => updateBreakLength(length)}
                          className={`flex-1 py-2 rounded-lg font-bold transition-all ${
                            breakLength === length
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-700 text-gray-400 hover:bg-slate-600'
                          }`}
                        >
                          {length}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Break Suggestions */}
                {showBreakSuggestions && (
                  <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <Coffee className="w-5 h-5 text-emerald-400" />
                      <span className="font-bold text-emerald-400">Break Time Suggestions:</span>
                    </div>
                    <ul className="text-sm text-emerald-100 space-y-1">
                      <li>• Stretch for 2 minutes</li>
                      <li>• Drink water and hydrate</li>
                      <li>• Look away from screen (20-20-20 rule)</li>
                      <li>• Take a short walk</li>
                    </ul>
                  </div>
                )}
              </div>

              {/* Enhanced Task List */}
              <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-3xl font-black text-white">Today's Tasks</h2>
                  <div className="text-right">
                    <div className="text-3xl font-black text-purple-400">{completedTasks}/{totalTasks}</div>
                    <div className="text-sm text-gray-400">completed</div>
                  </div>
                </div>

                {/* Filters */}
                <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                  <button
                    onClick={() => setFilterCategory('All')}
                    className={`px-4 py-2 rounded-lg font-bold text-sm whitespace-nowrap transition-all ${
                      filterCategory === 'All'
                        ? 'bg-purple-600 text-white'
                        : 'bg-slate-700 text-gray-400 hover:bg-slate-600'
                    }`}
                  >
                    All
                  </button>
                  {['Work', 'Personal', 'Learning', 'Health'].map(category => (
                    <button
                      key={category}
                      onClick={() => setFilterCategory(category)}
                      className={`px-4 py-2 rounded-lg font-bold text-sm whitespace-nowrap transition-all ${
                        filterCategory === category
                          ? 'bg-purple-600 text-white'
                          : 'bg-slate-700 text-gray-400 hover:bg-slate-600'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>

                {/* Priority Filter */}
                <div className="flex gap-2 mb-6">
                  <Filter className="w-5 h-5 text-gray-400 mt-2" />
                  {['All', 'high', 'medium', 'low'].map(priority => (
                    <button
                      key={priority}
                      onClick={() => setFilterPriority(priority)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                        filterPriority === priority
                          ? 'bg-fuchsia-600 text-white'
                          : 'bg-slate-800 text-gray-400 hover:bg-slate-700'
                      }`}
                    >
                      {priority === 'All' ? 'All' : priority.toUpperCase()}
                    </button>
                  ))}
                </div>

                {/* Add Task */}
                <div className="mb-4 flex gap-2">
                  <input
                    type="text"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addTask()}
                    placeholder="Add a new task..."
                    className="flex-1 px-4 py-3 bg-slate-800 text-white rounded-xl border border-slate-700 focus:border-purple-500 focus:outline-none"
                  />
                  <button
                    onClick={addTask}
                    className="px-6 py-3 bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white font-bold rounded-xl hover:shadow-lg transition-all"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>

                <div className="mb-6">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">Completion Rate</span>
                    <span className="text-purple-400 font-bold">{completionRate.toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-3">
                    <div 
                      className="h-full bg-gradient-to-r from-purple-500 to-fuchsia-500 rounded-full transition-all duration-500"
                      style={{width: `${completionRate}%`}}
                    ></div>
                  </div>
                </div>

                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {filteredTasks.map((task) => (
                    <div
                      key={task.id}
                      className={`p-4 rounded-xl border transition-all duration-300 ${
                        task.completed
                          ? 'bg-emerald-500/10 border-emerald-500/30'
                          : task.priority === 'high'
                          ? 'bg-red-500/10 border-red-500/30'
                          : task.priority === 'medium'
                          ? 'bg-amber-500/10 border-amber-500/30'
                          : 'bg-blue-500/10 border-blue-500/30'
                      }`}
                    >
                      {editingTask === task.id ? (
                        // Edit Mode
                        <div className="space-y-3">
                          <input
                            type="text"
                            value={editForm.title || ''}
                            onChange={(e) => setEditForm({...editForm, title: e.target.value})}
                            className="w-full px-3 py-2 bg-slate-800 text-white rounded-lg border border-slate-700 focus:border-purple-500 focus:outline-none"
                            placeholder="Task title"
                          />
                          <div className="grid grid-cols-2 gap-2">
                            <select
                              value={editForm.category}
                              onChange={(e) => setEditForm({...editForm, category: e.target.value as Task['category']})}
                              className="px-3 py-2 bg-slate-800 text-white rounded-lg border border-slate-700 focus:border-purple-500 focus:outline-none"
                            >
                              <option value="Work">Work</option>
                              <option value="Personal">Personal</option>
                              <option value="Learning">Learning</option>
                              <option value="Health">Health</option>
                            </select>
                            <select
                              value={editForm.priority}
                              onChange={(e) => setEditForm({...editForm, priority: e.target.value as Task['priority']})}
                              className="px-3 py-2 bg-slate-800 text-white rounded-lg border border-slate-700 focus:border-purple-500 focus:outline-none"
                            >
                              <option value="high">High Priority</option>
                              <option value="medium">Medium Priority</option>
                              <option value="low">Low Priority</option>
                            </select>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="number"
                              value={editForm.estimatedTime || 30}
                              onChange={(e) => setEditForm({...editForm, estimatedTime: parseInt(e.target.value)})}
                              className="px-3 py-2 bg-slate-800 text-white rounded-lg border border-slate-700 focus:border-purple-500 focus:outline-none"
                              placeholder="Minutes"
                            />
                            <input
                              type="date"
                              value={editForm.dueDate || ''}
                              onChange={(e) => setEditForm({...editForm, dueDate: e.target.value})}
                              className="px-3 py-2 bg-slate-800 text-white rounded-lg border border-slate-700 focus:border-purple-500 focus:outline-none"
                            />
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={saveEditTask}
                              className="flex-1 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2"
                            >
                              <Save className="w-4 h-4" /> Save
                            </button>
                            <button
                              onClick={cancelEditTask}
                              className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2"
                            >
                              <X className="w-4 h-4" /> Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        // View Mode
                        <div className="flex items-start space-x-3">
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              toggleTask(task.id)
                            }}
                            className="flex-shrink-0 mt-0.5"
                          >
                            {task.completed ? (
                              <CheckCircle className="w-6 h-6 text-emerald-400" />
                            ) : (
                              <Circle className="w-6 h-6 text-gray-400 hover:text-purple-400 transition-colors" />
                            )}
                          </button>
                          <div className="flex-1">
                            <h3 className={`text-lg font-bold ${task.completed ? 'text-gray-500 line-through' : 'text-white'}`}>
                              {task.title}
                            </h3>
                            <div className="flex items-center flex-wrap gap-2 mt-2">
                              <span className="text-sm text-gray-400">{task.category}</span>
                              <span className="text-sm text-gray-400">•</span>
                              <span className="text-sm text-gray-400">{task.estimatedTime} min</span>
                              <span className={`text-xs px-2 py-1 rounded-full font-bold ${
                                task.priority === 'high' ? 'bg-red-500/20 text-red-400' :
                                task.priority === 'medium' ? 'bg-amber-500/20 text-amber-400' :
                                'bg-blue-500/20 text-blue-400'
                              }`}>
                                {task.priority.toUpperCase()}
                              </span>
                              {task.tags.map(tag => (
                                <span key={tag} className="text-xs px-2 py-1 bg-purple-500/20 text-purple-400 rounded-full">
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                startEditTask(task)
                              }}
                              className="p-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-lg transition-all"
                              title="Edit task"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                deleteTask(task.id)
                              }}
                              className="p-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-all"
                              title="Delete task"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                  {filteredTasks.length === 0 && (
                    <div className="text-center py-8 text-gray-400">
                      No tasks match your filters
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Category Distribution & Weekly Productivity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Category Distribution */}
              <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
                <h2 className="text-3xl font-black text-white mb-6">Task Distribution by Category</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {categoryDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px' }} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-2 gap-3 mt-4">
                  {categoryDistribution.map((cat) => (
                    <div key={cat.name} className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full" style={{backgroundColor: cat.color}}></div>
                      <span className="text-sm text-gray-300">{cat.name}: {cat.value}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Weekly Productivity Analytics */}
              <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
                <h2 className="text-3xl font-black text-white mb-6">Weekly Productivity</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={weeklyProductivity}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="day" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px' }} />
                    <Legend />
                    <Bar dataKey="tasks" fill="#8b5cf6" radius={[8, 8, 0, 0]} name="Tasks" />
                    <Bar dataKey="pomodoros" fill="#ec4899" radius={[8, 8, 0, 0]} name="Pomodoros" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Actionable Insights */}
            <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
              <h2 className="text-3xl font-black text-white mb-6">💡 Actionable Insights</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {insights.map((insight, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-xl border ${
                      insight.type === 'peak' ? 'bg-blue-500/10 border-blue-500/30' :
                      insight.type === 'suggestion' ? 'bg-purple-500/10 border-purple-500/30' :
                      insight.type === 'warning' ? 'bg-amber-500/10 border-amber-500/30' :
                      'bg-emerald-500/10 border-emerald-500/30'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{insight.icon}</span>
                      <p className="text-white text-sm">{insight.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements Grid */}
            <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
              <h2 className="text-3xl font-black text-white mb-6">🏆 Achievements & Streaks</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {achievements.map((achievement) => (
                  <div
                    key={achievement.id}
                    className={`p-6 rounded-xl border transform hover:scale-105 transition-all cursor-pointer ${
                      achievement.unlocked
                        ? 'bg-gradient-to-br from-amber-500/20 to-orange-500/20 border-amber-500/50'
                        : 'bg-slate-800/50 border-slate-700'
                    }`}
                  >
                    <div className="text-center">
                      <div className={`text-5xl mb-3 ${achievement.unlocked ? '' : 'opacity-30 grayscale'}`}>
                        {achievement.icon}
                      </div>
                      <h3 className="text-white font-bold mb-1">{achievement.title}</h3>
                      <p className="text-xs text-gray-400 mb-3">{achievement.description}</p>
                      {!achievement.unlocked && (
                        <div className="space-y-1">
                          <div className="w-full bg-slate-700 rounded-full h-2">
                            <div 
                              className="h-full bg-gradient-to-r from-purple-500 to-fuchsia-500 rounded-full transition-all"
                              style={{width: `${achievement.progress}%`}}
                            ></div>
                          </div>
                          <span className="text-xs text-purple-400">{achievement.progress}%</span>
                        </div>
                      )}
                      {achievement.unlocked && (
                        <div className="flex items-center justify-center gap-1 text-amber-400 text-sm font-bold">
                          <Star className="w-4 h-4 fill-current" />
                          <span>Unlocked!</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Optional Distraction Tracker */}
            <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-black text-white">📱 Distraction Tracker</h2>
                <button
                  onClick={() => setShowDistractionTracker(!showDistractionTracker)}
                  className="p-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-all"
                >
                  {showDistractionTracker ? <Eye className="w-5 h-5 text-white" /> : <EyeOff className="w-5 h-5 text-gray-400" />}
                </button>
              </div>
              
              {showDistractionTracker && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
                      <Phone className="w-8 h-8 text-red-400 mb-2" />
                      <div className="text-3xl font-black text-white">{distractionTime} min</div>
                      <div className="text-sm text-red-400">Distraction time today</div>
                    </div>
                    <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl">
                      <Coffee className="w-8 h-8 text-blue-400 mb-2" />
                      <div className="text-3xl font-black text-white">12</div>
                      <div className="text-sm text-blue-400">Breaks taken</div>
                    </div>
                    <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl">
                      <Target className="w-8 h-8 text-emerald-400 mb-2" />
                      <div className="text-3xl font-black text-white">-15%</div>
                      <div className="text-sm text-emerald-400">Reduction goal</div>
                    </div>
                  </div>
                  <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl">
                    <p className="text-amber-100">
                      <strong className="text-amber-400">Tip:</strong> Try reducing distraction time by 5 minutes each day. Use focus mode during Pomodoro sessions for better concentration.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        {/* Timeline View */}
        {activeView === 'timeline' && (
          <>
            <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
              <h2 className="text-3xl font-black text-white mb-6">📅 Daily Timeline & Schedule</h2>
              
              {/* Weekly Calendar */}
              <div className="grid grid-cols-7 gap-2 mb-8">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => {
                  const dayData = weeklyProductivity[index]
                  const isToday = index === 3 // Thu is today
                  return (
                    <div
                      key={day}
                      className={`p-4 rounded-xl border text-center cursor-pointer hover:scale-105 transition-all ${
                        isToday
                          ? 'bg-purple-500/20 border-purple-500/50'
                          : 'bg-slate-800/50 border-slate-700'
                      }`}
                    >
                      <div className={`text-sm font-bold mb-2 ${isToday ? 'text-purple-400' : 'text-gray-400'}`}>
                        {day}
                      </div>
                      <div className="text-2xl font-black text-white mb-1">{dayData.tasks}</div>
                      <div className="text-xs text-gray-400">tasks</div>
                      <div className="text-xs text-gray-400 mt-1">{dayData.hours}h focus</div>
                    </div>
                  )
                })}
              </div>

              {/* Hourly Productivity Heatmap */}
              <h3 className="text-2xl font-bold text-white mb-4">Today's Productivity by Hour</h3>
              <div className="space-y-2">
                {timeBlocks.map((block) => (
                  <div key={block.hour} className="flex items-center gap-4">
                    <div className="w-20 text-sm font-bold text-gray-400">{block.hour}</div>
                    <div className="flex-1 relative">
                      <div className="w-full bg-slate-800 rounded-lg h-10 overflow-hidden">
                        <div
                          className={`h-full rounded-lg transition-all flex items-center justify-between px-4 ${
                            block.productivity >= 80
                              ? 'bg-gradient-to-r from-emerald-600 to-teal-600'
                              : block.productivity >= 60
                              ? 'bg-gradient-to-r from-blue-600 to-cyan-600'
                              : block.productivity >= 40
                              ? 'bg-gradient-to-r from-amber-600 to-orange-600'
                              : 'bg-gradient-to-r from-red-600 to-rose-600'
                          }`}
                          style={{width: `${block.productivity}%`}}
                        >
                          <span className="text-white font-bold text-sm">{block.productivity}%</span>
                          <span className="text-white text-xs">{block.tasks} tasks</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Best Time Recommendation */}
              <div className="mt-8 p-6 bg-gradient-to-r from-purple-500/10 to-fuchsia-500/10 border border-purple-500/30 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <Zap className="w-6 h-6 text-purple-400" />
                  <h3 className="text-xl font-bold text-white">Peak Performance Time</h3>
                </div>
                <p className="text-purple-100">
                  Your most productive hour is <strong className="text-purple-400">{getMostProductiveHour()}</strong>. 
                  Schedule your most important tasks during this time for maximum efficiency!
                </p>
              </div>
            </div>

            {/* Task Timeline */}
            <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
              <h2 className="text-3xl font-black text-white mb-6">Task Timeline (This Week)</h2>
              <div className="space-y-4">
                {tasks.slice(0, 5).map((task, index) => (
                  <div key={task.id} className="flex items-start gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-4 h-4 rounded-full ${task.completed ? 'bg-emerald-500' : 'bg-purple-500'}`}></div>
                      {index < 4 && <div className="w-0.5 h-16 bg-slate-700 my-1"></div>}
                    </div>
                    <div className="flex-1 pb-4">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className={`font-bold ${task.completed ? 'text-gray-500 line-through' : 'text-white'}`}>
                          {task.title}
                        </h3>
                        <span className="text-sm text-gray-400">{task.dueDate}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs px-2 py-1 bg-slate-700 text-gray-300 rounded">{task.category}</span>
                        <span className="text-xs text-gray-400">{task.estimatedTime} min</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Insights View */}
        {activeView === 'insights' && (
          <>
            {/* Productivity Score Breakdown */}
            <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
              <h2 className="text-3xl font-black text-white mb-6">📊 Productivity Score Breakdown</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <div className="text-center mb-6">
                    <div className="text-7xl font-black text-white mb-2">{productivityStats.productivityScore}%</div>
                    <div className="text-gray-400">Overall Score</div>
                  </div>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Task Completion', value: productivityStats.breakdown.taskCompletion, color: '#8b5cf6' },
                          { name: 'Focus Hours', value: productivityStats.breakdown.focusHours, color: '#06b6d4' },
                          { name: 'Pomodoro Sessions', value: productivityStats.breakdown.pomodoroSessions, color: '#ec4899' },
                          { name: 'Consistency', value: productivityStats.breakdown.consistency, color: '#10b981' },
                        ]}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="value"
                      >
                        {[
                          { color: '#8b5cf6' },
                          { color: '#06b6d4' },
                          { color: '#ec4899' },
                          { color: '#10b981' }
                        ].map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-purple-500/10 border border-purple-500/30 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white font-bold">Task Completion</span>
                      <span className="text-2xl font-black text-purple-400">{productivityStats.breakdown.taskCompletion}%</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2">
                      <div className="h-full bg-purple-500 rounded-full" style={{width: `${productivityStats.breakdown.taskCompletion}%`}}></div>
                    </div>
                  </div>

                  <div className="p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white font-bold">Focus Hours</span>
                      <span className="text-2xl font-black text-cyan-400">{productivityStats.breakdown.focusHours}%</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2">
                      <div className="h-full bg-cyan-500 rounded-full" style={{width: `${productivityStats.breakdown.focusHours}%`}}></div>
                    </div>
                  </div>

                  <div className="p-4 bg-pink-500/10 border border-pink-500/30 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white font-bold">Pomodoro Sessions</span>
                      <span className="text-2xl font-black text-pink-400">{productivityStats.breakdown.pomodoroSessions}%</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2">
                      <div className="h-full bg-pink-500 rounded-full" style={{width: `${productivityStats.breakdown.pomodoroSessions}%`}}></div>
                    </div>
                  </div>

                  <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white font-bold">Consistency</span>
                      <span className="text-2xl font-black text-emerald-400">{productivityStats.breakdown.consistency}%</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2">
                      <div className="h-full bg-emerald-500 rounded-full" style={{width: `${productivityStats.breakdown.consistency}%`}}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Focus & Task Trends */}
            <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
              <h2 className="text-3xl font-black text-white mb-6">📈 Focus & Task Trends</h2>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={focusTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="week" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px' }} />
                  <Legend />
                  <Area type="monotone" dataKey="hours" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} name="Focus Hours" />
                  <Area type="monotone" dataKey="tasks" stroke="#ec4899" fill="#ec4899" fillOpacity={0.6} name="Tasks Completed" />
                </AreaChart>
              </ResponsiveContainer>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-center">
                  <TrendingUp className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                  <div className="text-2xl font-black text-white">+12%</div>
                  <div className="text-sm text-emerald-400">Focus hours increase</div>
                </div>
                <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl text-center">
                  <BarChart3 className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                  <div className="text-2xl font-black text-white">+20%</div>
                  <div className="text-sm text-blue-400">Task completion growth</div>
                </div>
                <div className="p-4 bg-purple-500/10 border border-purple-500/30 rounded-xl text-center">
                  <Trophy className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                  <div className="text-2xl font-black text-white">Best Week</div>
                  <div className="text-sm text-purple-400">Week 4 performance</div>
                </div>
              </div>
            </div>

            {/* Detailed Actionable Recommendations */}
            <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
              <h2 className="text-3xl font-black text-white mb-6">💡 Personalized Recommendations</h2>
              <div className="space-y-4">
                <div className="p-6 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/30 rounded-xl">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">⏰</div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">Optimize Your Schedule</h3>
                      <p className="text-blue-100 mb-3">
                        Your peak productivity is between 10-11 AM with 92% efficiency. Schedule critical tasks and important meetings during this golden hour.
                      </p>
                      <button className="px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 rounded-lg text-sm font-bold transition-all">
                        Adjust Schedule →
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-r from-purple-500/10 to-fuchsia-500/10 border border-purple-500/30 rounded-xl">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">🧘</div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">Improve Focus Sessions</h3>
                      <p className="text-purple-100 mb-3">
                        Try 5-minute warmup exercises before starting deep work. Studies show this can increase focus by up to 30%.
                      </p>
                      <button className="px-4 py-2 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 rounded-lg text-sm font-bold transition-all">
                        Start Warmup →
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/30 rounded-xl">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">🎯</div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">Reduce Low-Priority Tasks</h3>
                      <p className="text-amber-100 mb-3">
                        You have 3 low-priority tasks this week. Consider delegating or scheduling them for less productive hours.
                      </p>
                      <button className="px-4 py-2 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 rounded-lg text-sm font-bold transition-all">
                        Review Tasks →
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/30 rounded-xl">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">🎉</div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">Celebrate Your Progress</h3>
                      <p className="text-emerald-100 mb-3">
                        You completed 20% more tasks than last week! Keep up the momentum by maintaining your current Pomodoro routine.
                      </p>
                      <button className="px-4 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 rounded-lg text-sm font-bold transition-all">
                        Share Progress →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
