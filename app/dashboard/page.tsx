'use client'

import { useState, useEffect } from 'react'
import { Heart, Brain, Users, TrendingUp, Droplets, Moon, Smartphone, Zap, Sparkles, Award, Target, Trophy, Flame, Plus, Clock, BarChart3, Calendar, Filter, Settings, Info, RefreshCw, Activity, Sun, CheckCircle2, AlertCircle, Bell, BellOff, Wind, Smile, Meh, Frown, BookOpen, MessageCircle, ThumbsUp, Share2, Edit3, ChevronRight, TrendingDown, Coffee } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts'
import Tutorial from '../components/Tutorial'
import QuickHelp from '../components/QuickHelp'
import QuickAccess from '../components/QuickAccess'
import Gamification from '../components/Gamification'
import DailyChallenges from '../components/DailyChallenges'

type TimeFilter = 'today' | 'week' | 'month'
type ThemeMode = 'dark' | 'light'

interface TodayGoal {
  id: string
  title: string
  current: number
  target: number
  unit: string
  icon: any
  color: string
  completed: boolean
}

interface Notification {
  id: string
  type: 'warning' | 'success' | 'info'
  message: string
  time: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [stats, setStats] = useState({
    lifestyleScore: 85,
    mood: '😊',
    moodText: 'Feeling positive',
    communityInteractions: 12,
    currentStreak: 5,
    todaySleep: 7.5,
    todayWater: 6,
    todaySteps: 8234,
    todayActivity: 45,
    avgSleep: 7.2,
    stressLevel: 3,
  })
  const [userName, setUserName] = useState('User')
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('today')
  const [theme, setTheme] = useState<ThemeMode>('dark')
  const [lastUpdated, setLastUpdated] = useState(new Date())
  const [showTooltip, setShowTooltip] = useState<string | null>(null)
  const [notifications, setNotifications] = useState<Notification[]>([
    { id: '1', type: 'warning', message: "You haven't logged water today", time: '10m ago' },
    { id: '2', type: 'success', message: '🎉 5-day habit streak achieved!', time: '1h ago' },
    { id: '3', type: 'info', message: '⏰ Time to wind down for better sleep', time: '2h ago' },
  ])
  const [showNotifications, setShowNotifications] = useState(false)
  
  // Today's Goals
  const [todayGoals, setTodayGoals] = useState<TodayGoal[]>([
    { id: '1', title: 'Sleep', current: 7.5, target: 8, unit: 'hours', icon: Moon, color: 'cyan', completed: false },
    { id: '2', title: 'Water', current: 6, target: 8, unit: 'glasses', icon: Droplets, color: 'green', completed: false },
    { id: '3', title: 'Steps', current: 8234, target: 10000, unit: 'steps', icon: Activity, color: 'orange', completed: false },
    { id: '4', title: 'Exercise', current: 45, target: 60, unit: 'min', icon: Zap, color: 'purple', completed: false },
    { id: '5', title: 'Mood Log', current: 1, target: 1, unit: 'check-in', icon: Smile, color: 'pink', completed: true },
  ])
  
  // Mood heatmap data (last 14 days)
  const [moodHistory, setMoodHistory] = useState([
    { date: 'Jan 6', mood: 7, emoji: '😊' },
    { date: 'Jan 7', mood: 6, emoji: '🙂' },
    { date: 'Jan 8', mood: 8, emoji: '😄' },
    { date: 'Jan 9', mood: 5, emoji: '😐' },
    { date: 'Jan 10', mood: 7, emoji: '😊' },
    { date: 'Jan 11', mood: 9, emoji: '🤩' },
    { date: 'Jan 12', mood: 8, emoji: '😄' },
    { date: 'Jan 13', mood: 7, emoji: '😊' },
    { date: 'Jan 14', mood: 6, emoji: '🙂' },
    { date: 'Jan 15', mood: 8, emoji: '😄' },
    { date: 'Jan 16', mood: 7, emoji: '😊' },
    { date: 'Jan 17', mood: 9, emoji: '🤩' },
    { date: 'Jan 18', mood: 8, emoji: '😄' },
    { date: 'Jan 19', mood: 7, emoji: '😊' },
  ])
  
  // Community feed
  const [communityFeed, setCommunityFeed] = useState([
    { id: '1', message: '24 people completed their goals today', icon: '🔥', time: 'Just now' },
    { id: '2', message: 'Sarah started a 7-day hydration challenge', icon: '💧', time: '15m ago' },
    { id: '3', message: '156 people are staying active this week', icon: '⚡', time: '1h ago' },
  ])
  
  // Latest journal entry
  const [latestJournal, setLatestJournal] = useState({
    date: 'Today, 9:30 AM',
    preview: 'Feeling grateful for a good night\'s sleep. Ready to tackle the day with energy and focus...',
    emotion: '😊',
    tags: ['grateful', 'energized', 'focused']
  })
  
  // Mock trend data
  const [trendData, setTrendData] = useState([
    { day: 'Mon', sleep: 7, water: 6, mood: 7, steps: 7000 },
    { day: 'Tue', sleep: 6.5, water: 7, mood: 6, steps: 8500 },
    { day: 'Wed', sleep: 8, water: 8, mood: 8, steps: 9200 },
    { day: 'Thu', sleep: 7.5, water: 6, mood: 7, steps: 8234 },
    { day: 'Fri', sleep: 7, water: 5, mood: 6, steps: 6800 },
    { day: 'Sat', sleep: 8.5, water: 8, mood: 9, steps: 10200 },
    { day: 'Sun', sleep: 7.5, water: 7, mood: 8, steps: 8500 },
  ])

  useEffect(() => {
    loadDashboardData()
    
    // Update last refreshed time
    const interval = setInterval(() => {
      setLastUpdated(new Date())
    }, 60000) // Update every minute

    // Keyboard shortcuts
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        switch(e.key.toLowerCase()) {
          case 'h':
            e.preventDefault()
            router.push('/dashboard/habits')
            break
          case 'w':
            e.preventDefault()
            router.push('/dashboard/wellness')
            break
          case 'c':
            e.preventDefault()
            router.push('/dashboard/community')
            break
          case 'i':
            e.preventDefault()
            router.push('/dashboard/insights')
            break
          case 'r':
            e.preventDefault()
            refreshDashboard()
            break
        }
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => {
      window.removeEventListener('keydown', handleKeyPress)
      clearInterval(interval)
    }
  }, [])

  const loadDashboardData = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/profile`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setUserName(data.name || 'User')
      }
    } catch (error) {
      console.error('Failed to load dashboard:', error)
    }
  }

  const refreshDashboard = () => {
    loadDashboardData()
    setLastUpdated(new Date())
  }

  const formatLastUpdated = () => {
    const now = new Date()
    const diff = Math.floor((now.getTime() - lastUpdated.getTime()) / 1000)
    if (diff < 60) return 'Just now'
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
    return `${Math.floor(diff / 3600)}h ago`
  }

  const getProgressColor = (value: number, goal: number) => {
    const percentage = (value / goal) * 100
    if (percentage >= 100) return 'from-green-400 to-emerald-500'
    if (percentage >= 75) return 'from-yellow-400 to-orange-400'
    return 'from-orange-400 to-red-500'
  }

  const CircularProgress = ({ value, max, size = 120, strokeWidth = 8, color = 'cyan', label = '', icon }: any) => {
    const radius = (size - strokeWidth) / 2
    const circumference = radius * 2 * Math.PI
    const progress = ((value / max) * 100)
    const offset = circumference - (progress / 100) * circumference
    
    const colorMap: any = {
      cyan: '#22d3ee',
      green: '#34d399',
      orange: '#fb923c',
      purple: '#c084fc'
    }

    return (
      <div className="relative inline-flex items-center justify-center group">
        <svg width={size} height={size} className="transform -rotate-90 transition-all duration-700">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="none"
            className="text-gray-700/50"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={colorMap[color]}
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-700 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]"
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          {icon && <div className="mb-1">{icon}</div>}
          <span className="text-2xl font-black text-white">{Math.round(progress)}%</span>
          {label && <span className="text-xs text-gray-400 mt-0.5">{label}</span>}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-4 md:p-6 space-y-6">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-cyan-500/10 to-transparent rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-purple-500/10 to-transparent rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="relative z-10 space-y-6 max-w-7xl mx-auto">
      <Tutorial />
      <QuickHelp />
      <QuickAccess />
      
      {/* Header with Controls */}
      <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 rounded-3xl p-6 md:p-8 shadow-2xl border border-white/10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl font-black text-white mb-2">
              Your Wellness Summary Today
            </h1>
            <p className="text-cyan-100 text-base md:text-lg">
              Track sleep, log mood insights, and monitor your wellness journey
            </p>
            <div className="flex items-center gap-2 mt-3 text-sm text-cyan-200">
              <Clock className="w-4 h-4" />
              <span>Last updated: {formatLastUpdated()}</span>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            {/* Time Filter */}
            <div className="flex bg-white/10 backdrop-blur-xl rounded-xl p-1 border border-white/20">
              {(['today', 'week', 'month'] as TimeFilter[]).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setTimeFilter(filter)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    timeFilter === filter
                      ? 'bg-white text-blue-600 shadow-lg'
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  {filter.charAt(0).toUpperCase() + filter.slice(1)}
                </button>
              ))}
            </div>

            {/* Refresh Button */}
            <button
              onClick={refreshDashboard}
              className="p-3 bg-white/10 hover:bg-white/20 backdrop-blur-xl rounded-xl border border-white/20 transition-all group"
              title="Refresh dashboard (Ctrl+R)"
            >
              <RefreshCw className="w-5 h-5 text-white group-hover:rotate-180 transition-transform duration-500" />
            </button>

            {/* Notifications Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-3 bg-white/10 hover:bg-white/20 backdrop-blur-xl rounded-xl border border-white/20 transition-all relative"
              >
                <Bell className="w-5 h-5 text-white" />
                {notifications.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center font-bold">
                    {notifications.length}
                  </span>
                )}
              </button>
              
              {/* Notifications Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 top-14 w-80 bg-gray-900 border border-white/20 rounded-2xl shadow-2xl z-50 overflow-hidden">
                  <div className="p-4 border-b border-white/10">
                    <h3 className="font-bold text-white flex items-center justify-between">
                      Notifications
                      <button onClick={() => setNotifications([])} className="text-xs text-cyan-400 hover:text-cyan-300">
                        Clear all
                      </button>
                    </h3>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.map(notif => (
                      <div key={notif.id} className={`p-4 border-b border-white/5 hover:bg-white/5 transition ${
                        notif.type === 'warning' ? 'bg-orange-500/5' :
                        notif.type === 'success' ? 'bg-green-500/5' : 'bg-blue-500/5'
                      }`}>
                        <div className="flex items-start gap-3">
                          {notif.type === 'warning' && <AlertCircle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />}
                          {notif.type === 'success' && <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />}
                          {notif.type === 'info' && <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />}
                          <div className="flex-1">
                            <p className="text-sm text-white">{notif.message}</p>
                            <p className="text-xs text-gray-400 mt-1">{notif.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Streak Badge */}
            <div className="hidden sm:flex bg-white/20 backdrop-blur-xl px-4 py-2 rounded-xl border border-white/30 items-center gap-2">
              <Flame className="w-5 h-5 text-orange-300" />
              <span className="text-white font-bold">{stats.currentStreak} Day Streak!</span>
            </div>
          </div>
        </div>
      </div>

      {/* Greeting + Date + Motivation Banner */}
      <div className="bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 backdrop-blur-xl rounded-2xl p-6 border border-purple-400/30">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-white mb-2">
              Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 18 ? 'Afternoon' : 'Evening'}, {userName}! 👋
            </h2>
            <p className="text-purple-200 text-sm md:text-base">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-xl px-6 py-4 rounded-xl border border-white/20">
            <div className="text-center">
              <div className="text-3xl mb-1">✨</div>
              <p className="text-sm text-purple-200 font-medium">"Progress, not perfection"</p>
            </div>
          </div>
        </div>
      </div>

      {/* 1️⃣ TODAY'S FOCUS SECTION - Top Priority */}
      <div className="bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10 backdrop-blur-2xl rounded-3xl shadow-2xl border-2 border-cyan-400/30 p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-white flex items-center gap-3">
              <Target className="w-8 h-8 text-cyan-400" />
              Today's Focus
            </h2>
            <p className="text-cyan-200 text-sm mt-1">Your goals for {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-black text-white">{todayGoals.filter(g => g.completed).length}/{todayGoals.length}</div>
            <div className="text-sm text-gray-300">completed</div>
          </div>
        </div>

        {/* Goals Progress */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {todayGoals.map(goal => {
            const Icon = goal.icon
            const progress = Math.min((goal.current / goal.target) * 100, 100)
            const colorClasses = {
              cyan: 'from-cyan-400 to-blue-500',
              green: 'from-green-400 to-emerald-500',
              orange: 'from-orange-400 to-red-500',
              purple: 'from-purple-400 to-pink-500',
              pink: 'from-pink-400 to-rose-500',
            }

            return (
              <div key={goal.id} className="bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20 hover:border-white/40 transition-all group">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 bg-gradient-to-br ${colorClasses[goal.color as keyof typeof colorClasses]} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-sm">{goal.title}</h3>
                      <p className="text-xs text-gray-400">{goal.current.toLocaleString()} / {goal.target.toLocaleString()} {goal.unit}</p>
                    </div>
                  </div>
                  {goal.completed && <CheckCircle2 className="w-5 h-5 text-green-400" />}
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                  <div 
                    className={`h-2 bg-gradient-to-r ${colorClasses[goal.color as keyof typeof colorClasses]} rounded-full transition-all duration-700 ${progress >= 100 ? 'animate-pulse' : ''}`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => router.push('/dashboard/wellness')}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-green-500/50 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            Log Mood
          </button>
          <button
            onClick={() => router.push('/dashboard/habits')}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-cyan-500/50 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            Add Habit
          </button>
          <button
            onClick={() => router.push('/dashboard/wellness')}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-purple-500/50 active:scale-95"
          >
            <BookOpen className="w-4 h-4" />
            Journal Entry
          </button>
        </div>
      </div>

      {/* 2️⃣ SMART INSIGHTS SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        {/* Insight 1 */}
        <div className="bg-orange-500/10 backdrop-blur-2xl rounded-2xl p-6 border-2 border-orange-400/30 hover:border-orange-400/60 transition-all group">
          <div className="flex items-start gap-3 mb-3">
            <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <TrendingDown className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <h3 className="font-bold text-white text-sm mb-1">Sleep Insight</h3>
              <p className="text-xs text-gray-300">You slept <span className="text-orange-400 font-bold">1.5 hrs less</span> than your average this week</p>
            </div>
          </div>
          <button className="text-xs text-orange-400 hover:text-orange-300 font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
            View details <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        {/* Insight 2 */}
        <div className="bg-green-500/10 backdrop-blur-2xl rounded-2xl p-6 border-2 border-green-400/30 hover:border-green-400/60 transition-all group">
          <div className="flex items-start gap-3 mb-3">
            <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <h3 className="font-bold text-white text-sm mb-1">Mood Pattern</h3>
              <p className="text-xs text-gray-300">Your mood improves on days when you <span className="text-green-400 font-bold">walk more</span> 🚶‍♀️</p>
            </div>
          </div>
          <button className="text-xs text-green-400 hover:text-green-300 font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
            See analysis <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        {/* Insight 3 */}
        <div className="bg-purple-500/10 backdrop-blur-2xl rounded-2xl p-6 border-2 border-purple-400/30 hover:border-purple-400/60 transition-all group">
          <div className="flex items-start gap-3 mb-3">
            <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <Coffee className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h3 className="font-bold text-white text-sm mb-1">Productivity Peak</h3>
              <p className="text-xs text-gray-300">You're most productive between <span className="text-purple-400 font-bold">10-12 AM</span></p>
            </div>
          </div>
          <button className="text-xs text-purple-400 hover:text-purple-300 font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
            Optimize schedule <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Primary Metrics - Top Priority */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Progress - Largest Card */}
        <div className="lg:col-span-2 bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-black text-white flex items-center gap-2">
              <Activity className="w-7 h-7 text-cyan-400" />
              Today's Progress
              <button
                onMouseEnter={() => setShowTooltip('progress')}
                onMouseLeave={() => setShowTooltip(null)}
                className="relative"
              >
                <Info className="w-4 h-4 text-gray-400 hover:text-white transition" />
                {showTooltip === 'progress' && (
                  <div className="absolute left-0 top-6 bg-gray-900 text-white text-xs rounded-lg p-3 w-48 z-50 shadow-xl border border-white/20">
                    Your daily wellness metrics tracking sleep, hydration, and activity
                  </div>
                )}
              </button>
            </h2>
            <button
              onClick={() => router.push('/dashboard/habits')}
              className="flex items-center gap-2 px-4 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-xl font-semibold transition-all duration-200 active:scale-95"
            >
              <Plus className="w-4 h-4" />
              Quick Add
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {/* Sleep Progress Circle */}
            <div className="flex flex-col items-center">
              <CircularProgress 
                value={stats.todaySleep} 
                max={8} 
                size={100} 
                color="cyan"
                icon={<Moon className="w-5 h-5 text-cyan-400" />}
              />
              <p className="text-white font-semibold mt-3">Sleep</p>
              <p className="text-sm text-gray-400">{stats.todaySleep}h / 8h</p>
            </div>

            {/* Water Progress Circle */}
            <div className="flex flex-col items-center">
              <CircularProgress 
                value={stats.todayWater} 
                max={8} 
                size={100} 
                color="green"
                icon={<Droplets className="w-5 h-5 text-green-400" />}
              />
              <p className="text-white font-semibold mt-3">Water</p>
              <p className="text-sm text-gray-400">{stats.todayWater} / 8 glasses</p>
            </div>

            {/* Steps Progress Circle */}
            <div className="flex flex-col items-center">
              <CircularProgress 
                value={stats.todaySteps} 
                max={10000} 
                size={100} 
                color="orange"
                icon={<Zap className="w-5 h-5 text-orange-400" />}
              />
              <p className="text-white font-semibold mt-3">Steps</p>
              <p className="text-sm text-gray-400">{stats.todaySteps.toLocaleString()}</p>
            </div>

            {/* Activity Progress Circle */}
            <div className="flex flex-col items-center">
              <CircularProgress 
                value={stats.todayActivity} 
                max={60} 
                size={100} 
                color="purple"
                icon={<Heart className="w-5 h-5 text-purple-400" />}
              />
              <p className="text-white font-semibold mt-3">Activity</p>
              <p className="text-sm text-gray-400">{stats.todayActivity} / 60 min</p>
            </div>
          </div>
        </div>

        {/* Lifestyle Score - Prominent Display */}
        <div className="bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-600 rounded-3xl shadow-2xl border-2 border-white/20 p-6 md:p-8 flex flex-col items-center justify-center text-center relative overflow-hidden group cursor-pointer hover:scale-105 transition-transform duration-300"
          onClick={() => router.push('/dashboard/insights')}
        >
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="relative z-10">
            <Award className="w-12 h-12 text-yellow-300 mx-auto mb-4 animate-pulse" />
            <h3 className="text-lg font-semibold text-cyan-100 mb-2">Overall Wellness</h3>
            <div className="text-7xl font-black text-white mb-2">{stats.lifestyleScore}</div>
            <div className="text-2xl font-bold text-cyan-200 mb-4">out of 100</div>
            <div className="w-full bg-white/20 rounded-full h-2 mb-4">
              <div 
                className="bg-gradient-to-r from-yellow-300 to-green-400 h-2 rounded-full transition-all duration-1000"
                style={{ width: `${stats.lifestyleScore}%` }}
              />
            </div>
            <p className="text-cyan-50 text-sm">Great progress this week! 🎉</p>
            <button className="mt-4 px-6 py-2 bg-white/20 hover:bg-white/30 rounded-xl text-sm font-semibold transition backdrop-blur-xl">
              View Details →
            </button>
          </div>
        </div>
      </div>

      {/* Trend Visualization */}
      <div className="bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
          <h2 className="text-2xl font-black text-white flex items-center gap-2">
            <BarChart3 className="w-7 h-7 text-cyan-400" />
            7-Day Trends
          </h2>
          <div className="flex gap-2 flex-wrap">
            <div className="flex items-center gap-2 text-sm">
              <div className="w-3 h-3 rounded-full bg-cyan-400"></div>
              <span className="text-gray-300">Sleep</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
              <span className="text-gray-300">Water</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-3 h-3 rounded-full bg-purple-400"></div>
              <span className="text-gray-300">Mood</span>
            </div>
          </div>
        </div>
        
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={trendData}>
            <defs>
              <linearGradient id="sleepGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="waterGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#34d399" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#34d399" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="day" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1f2937', 
                border: '1px solid #374151',
                borderRadius: '12px',
                color: '#fff'
              }}
            />
            <Area type="monotone" dataKey="sleep" stroke="#22d3ee" strokeWidth={2} fill="url(#sleepGradient)" />
            <Area type="monotone" dataKey="water" stroke="#34d399" strokeWidth={2} fill="url(#waterGradient)" />
            <Line type="monotone" dataKey="mood" stroke="#c084fc" strokeWidth={2} dot={{ fill: '#c084fc' }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Quick Access Cards - 4 Main Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {/* Habits Tracker Card */}
        <button 
          onClick={() => router.push('/dashboard/habits')}
          className="group bg-white/10 backdrop-blur-2xl p-6 rounded-2xl shadow-2xl border-2 border-white/20 hover:border-cyan-400 hover:bg-white/20 hover:shadow-cyan-500/50 transition-all duration-300 cursor-pointer text-left transform hover:scale-[1.08] hover:-translate-y-3 active:scale-[1.02] active:translate-y-0"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center shadow-xl group-hover:rotate-12 group-hover:shadow-cyan-400/50 transition-all duration-300">
              <Heart className="w-7 h-7 text-white group-hover:scale-110 transition-transform" />
            </div>
            <span className="text-2xl font-black text-cyan-400 group-hover:text-cyan-300 transition-colors">{stats.lifestyleScore}%</span>
          </div>
          <h3 className="font-bold text-lg text-white group-hover:text-cyan-300 transition-colors mb-1">Track Habits</h3>
          <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors mb-3">Monitor daily wellness</p>
          <div className="flex items-center text-xs text-cyan-400 font-semibold">
            <span>Quick add →</span>
          </div>
        </button>

        {/* Wellness/Mood Card */}
        <button 
          onClick={() => router.push('/dashboard/wellness')}
          className="group bg-white/10 backdrop-blur-2xl p-6 rounded-2xl shadow-2xl border-2 border-white/20 hover:border-green-400 hover:bg-white/20 hover:shadow-green-500/50 transition-all duration-300 cursor-pointer text-left transform hover:scale-[1.08] hover:-translate-y-3 active:scale-[1.02] active:translate-y-0"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center shadow-xl group-hover:rotate-12 group-hover:shadow-green-400/50 transition-all duration-300">
              <Brain className="w-7 h-7 text-white group-hover:scale-110 transition-transform" />
            </div>
            <span className="text-4xl group-hover:scale-110 transition-transform">{stats.mood}</span>
          </div>
          <h3 className="font-bold text-lg text-white group-hover:text-green-300 transition-colors mb-1">Log Mood</h3>
          <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors mb-3">{stats.moodText}</p>
          <div className="flex items-center text-xs text-green-400 font-semibold">
            <span>Check-in now →</span>
          </div>
        </button>

        {/* Community Card */}
        <button 
          onClick={() => router.push('/dashboard/community')}
          className="group bg-white/10 backdrop-blur-2xl p-6 rounded-2xl shadow-2xl border-2 border-white/20 hover:border-purple-400 hover:bg-white/20 hover:shadow-purple-500/50 transition-all duration-300 cursor-pointer text-left transform hover:scale-[1.08] hover:-translate-y-3 active:scale-[1.02] active:translate-y-0"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center shadow-xl group-hover:rotate-12 group-hover:shadow-purple-400/50 transition-all duration-300">
              <Users className="w-7 h-7 text-white group-hover:scale-110 transition-transform" />
            </div>
            <span className="text-2xl font-black text-purple-400 group-hover:text-purple-300 transition-colors">{stats.communityInteractions}</span>
          </div>
          <h3 className="font-bold text-lg text-white group-hover:text-purple-300 transition-colors mb-1">Community</h3>
          <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors mb-3">Connect with others</p>
          <div className="flex items-center text-xs text-purple-400 font-semibold">
            <span>Join discussion →</span>
          </div>
        </button>

        {/* Insights Card */}
        <button 
          onClick={() => router.push('/dashboard/insights')}
          className="group bg-white/10 backdrop-blur-2xl p-6 rounded-2xl shadow-2xl border-2 border-white/20 hover:border-orange-400 hover:bg-white/20 hover:shadow-orange-500/50 transition-all duration-300 cursor-pointer text-left transform hover:scale-[1.08] hover:-translate-y-3 active:scale-[1.02] active:translate-y-0"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl flex items-center justify-center shadow-xl group-hover:rotate-12 group-hover:shadow-orange-400/50 transition-all duration-300">
              <TrendingUp className="w-7 h-7 text-white group-hover:scale-110 transition-transform" />
            </div>
            <span className="text-2xl font-black text-orange-400 group-hover:text-orange-300 transition-colors">↑</span>
          </div>
          <h3 className="font-bold text-lg text-white group-hover:text-orange-300 transition-colors mb-1">AI Insights</h3>
          <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors mb-3">View your analytics</p>
          <div className="flex items-center text-xs text-orange-400 font-semibold">
            <span>See patterns →</span>
          </div>
        </button>
      </div>

      {/* Today's Quick Actions - Collapsible on Mobile */}
      <div className="bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl md:text-2xl font-black text-white flex items-center gap-2">
            <Target className="w-6 h-6 md:w-7 md:h-7 text-cyan-400" />
            Today's Activities
          </h2>
          <button
            onClick={() => router.push('/dashboard/habits')}
            className="text-cyan-400 hover:text-cyan-300 text-sm font-semibold transition flex items-center gap-1"
          >
            View All
            <TrendingUp className="w-4 h-4" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button 
            onClick={() => router.push('/dashboard/habits')}
            className="w-full flex items-center justify-between p-4 bg-cyan-500/10 backdrop-blur-xl rounded-xl border-2 border-cyan-500/20 hover:border-cyan-500/60 hover:bg-cyan-500/20 transition-all duration-200 group cursor-pointer active:scale-[0.98]"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:shadow-cyan-400/50 transition-all">
                <Moon className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <p className="font-bold text-white group-hover:text-cyan-300 transition-colors text-sm">Sleep Tracker</p>
                <p className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors">{stats.todaySleep}h logged today</p>
              </div>
            </div>
            <div className="text-green-400 font-bold text-xl group-hover:scale-110 transition-transform">✓</div>
          </button>

          <button 
            onClick={() => router.push('/dashboard/habits')}
            className="w-full flex items-center justify-between p-4 bg-green-500/10 backdrop-blur-xl rounded-xl border-2 border-green-500/20 hover:border-green-500/60 hover:bg-green-500/20 transition-all duration-200 group cursor-pointer active:scale-[0.98]"
          >
            <div className="flex items-center gap-3 flex-1">
              <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:shadow-green-400/50 transition-all">
                <Droplets className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <p className="font-bold text-white group-hover:text-green-300 transition-colors text-sm">Hydration</p>
                <p className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors">{stats.todayWater} / 8 glasses</p>
              </div>
            </div>
            <div className="w-16 bg-gray-700 rounded-full h-2 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-green-400 to-emerald-500 h-2 rounded-full group-hover:shadow-green-400/50 transition-all"
                style={{ width: `${(stats.todayWater / 8) * 100}%` }}
              ></div>
            </div>
          </button>

          <button 
            onClick={() => router.push('/dashboard/habits')}
            className="w-full flex items-center justify-between p-4 bg-orange-500/10 backdrop-blur-xl rounded-xl border-2 border-orange-500/20 hover:border-orange-500/60 hover:bg-orange-500/20 transition-all duration-200 group cursor-pointer active:scale-[0.98]"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:shadow-orange-400/50 transition-all">
                <Smartphone className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <p className="font-bold text-white group-hover:text-orange-300 transition-colors text-sm">Screen Time</p>
                <p className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors">3.2h today</p>
              </div>
            </div>
            <div className="text-orange-400 font-bold text-xl group-hover:scale-110 transition-transform">⚠️</div>
          </button>

          <button 
            onClick={() => router.push('/dashboard/habits')}
            className="w-full flex items-center justify-between p-4 bg-purple-500/10 backdrop-blur-xl rounded-xl border-2 border-purple-500/20 hover:border-purple-500/60 hover:bg-purple-500/20 transition-all duration-200 group cursor-pointer active:scale-[0.98]"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:shadow-purple-400/50 transition-all">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <p className="font-bold text-white group-hover:text-purple-300 transition-colors text-sm">Exercise</p>
                <p className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors">{stats.todayActivity} min completed</p>
              </div>
            </div>
            <div className="text-green-400 font-bold text-xl group-hover:scale-110 transition-transform">✓</div>
          </button>
        </div>
      </div>

      {/* AI Insights with Last Updated */}
      <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 rounded-3xl shadow-2xl p-6 md:p-8 text-white border-2 border-white/20 relative overflow-hidden group hover:shadow-purple-500/50 transition-shadow duration-300">
        <div className="absolute inset-0 opacity-20 bg-grid-pattern"></div>
        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-white/30 backdrop-blur-xl rounded-xl flex items-center justify-center flex-shrink-0 shadow-xl">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl md:text-2xl font-black mb-2 flex items-center gap-2">
                  <Trophy className="w-5 h-5 md:w-6 md:h-6 text-yellow-300" />
                  AI-Powered Insight
                </h3>
                <p className="text-xs text-cyan-200 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  Updated {formatLastUpdated()}
                </p>
              </div>
            </div>
          </div>
          
          <p className="text-cyan-50 text-base md:text-lg leading-relaxed mb-6">
            Your mood has been improving on days with better sleep and regular physical activity. 
            Try maintaining your current sleep schedule — it seems to work well for you! 💪
          </p>
          
          <div className="flex flex-wrap gap-3">
            <button 
              onClick={() => router.push('/dashboard/insights')}
              className="px-6 py-3 bg-white/20 hover:bg-white/30 rounded-xl text-sm font-bold transition-all duration-200 transform hover:scale-105 shadow-xl backdrop-blur-xl active:scale-95 flex items-center gap-2"
            >
              View Full Analysis
              <TrendingUp className="w-4 h-4" />
            </button>
            <button 
              onClick={() => router.push('/dashboard/wellness')}
              className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-semibold transition-all duration-200 backdrop-blur-xl flex items-center gap-2"
            >
              Log Mood Now
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 5️⃣ MENTAL HEALTH & WELLNESS SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Mood Heatmap */}
        <div className="bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl md:text-2xl font-black text-white flex items-center gap-2">
              <Brain className="w-6 h-6 text-green-400" />
              Mood Tracker
            </h2>
            <button
              onClick={() => router.push('/dashboard/wellness')}
              className="text-green-400 hover:text-green-300 text-sm font-semibold transition"
            >
              View All
            </button>
          </div>

          {/* Mood Chart */}
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={moodHistory.slice(-7)}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="date" stroke="#9ca3af" fontSize={12} />
              <YAxis stroke="#9ca3af" domain={[0, 10]} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1f2937', 
                  border: '1px solid #374151',
                  borderRadius: '12px',
                  color: '#fff'
                }}
                formatter={(value: any, name: string) => {
                  const entry = moodHistory.find(m => m.mood === value)
                  return [value, `Mood ${entry?.emoji || ''}`]
                }}
              />
              <Bar dataKey="mood" fill="#34d399" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>

          {/* Mood Summary */}
          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="bg-green-500/10 rounded-xl p-3 text-center border border-green-500/20">
              <div className="text-2xl mb-1">😄</div>
              <div className="text-xs text-gray-400">Avg Mood</div>
              <div className="text-lg font-bold text-white">7.5/10</div>
            </div>
            <div className="bg-blue-500/10 rounded-xl p-3 text-center border border-blue-500/20">
              <div className="text-2xl mb-1">🤩</div>
              <div className="text-xs text-gray-400">Best Day</div>
              <div className="text-sm font-bold text-white">Jan 11</div>
            </div>
            <div className="bg-purple-500/10 rounded-xl p-3 text-center border border-purple-500/20">
              <div className="text-2xl mb-1">📈</div>
              <div className="text-xs text-gray-400">Trend</div>
              <div className="text-sm font-bold text-green-400">Improving</div>
            </div>
          </div>

          {/* Quick Breathing Exercise */}
          <button
            onClick={() => router.push('/dashboard/wellness')}
            className="w-full mt-4 flex items-center justify-center gap-2 p-4 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-2 border-green-400/30 hover:border-green-400/60 rounded-xl transition-all group"
          >
            <Wind className="w-5 h-5 text-green-400 group-hover:animate-pulse" />
            <span className="font-semibold text-white">Start Breathing Exercise</span>
          </button>
        </div>

        {/* Stress Level & Well-being */}
        <div className="bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 p-6 md:p-8">
          <h2 className="text-xl md:text-2xl font-black text-white mb-6 flex items-center gap-2">
            <Activity className="w-6 h-6 text-purple-400" />
            Wellness Metrics
          </h2>

          {/* Stress Level */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-white font-semibold">Stress Level</span>
              <span className="text-sm text-gray-400">{stats.stressLevel}/10</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
              <div 
                className={`h-3 rounded-full transition-all duration-700 ${
                  stats.stressLevel <= 3 ? 'bg-gradient-to-r from-green-400 to-emerald-500' :
                  stats.stressLevel <= 6 ? 'bg-gradient-to-r from-yellow-400 to-orange-400' :
                  'bg-gradient-to-r from-orange-400 to-red-500'
                }`}
                style={{ width: `${stats.stressLevel * 10}%` }}
              />
            </div>
            <p className="text-xs text-gray-400 mt-2">
              {stats.stressLevel <= 3 ? '✓ Low stress - You\'re doing great!' :
               stats.stressLevel <= 6 ? '⚠ Moderate stress - Consider taking a break' :
               '🔴 High stress - Time for self-care'}
            </p>
          </div>

          {/* Emotion Tags from Journal */}
          <div className="mb-6">
            <h3 className="text-white font-semibold mb-3 text-sm">Recent Emotions</h3>
            <div className="flex flex-wrap gap-2">
              {latestJournal.tags.map((tag, idx) => (
                <span key={idx} className="px-3 py-1 bg-purple-500/20 border border-purple-400/30 rounded-full text-xs text-purple-300 font-medium">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Wellness Score Breakdown */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-300 flex items-center gap-2">
                <Moon className="w-4 h-4 text-cyan-400" />
                Sleep Quality
              </span>
              <div className="flex items-center gap-2">
                <div className="w-20 bg-gray-700 rounded-full h-1.5">
                  <div className="w-4/5 bg-cyan-400 h-1.5 rounded-full"></div>
                </div>
                <span className="text-xs text-white font-semibold">80%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-300 flex items-center gap-2">
                <Heart className="w-4 h-4 text-red-400" />
                Physical Health
              </span>
              <div className="flex items-center gap-2">
                <div className="w-20 bg-gray-700 rounded-full h-1.5">
                  <div className="w-3/4 bg-red-400 h-1.5 rounded-full"></div>
                </div>
                <span className="text-xs text-white font-semibold">75%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-300 flex items-center gap-2">
                <Brain className="w-4 h-4 text-green-400" />
                Mental Well-being
              </span>
              <div className="flex items-center gap-2">
                <div className="w-20 bg-gray-700 rounded-full h-1.5">
                  <div className="w-5/6 bg-green-400 h-1.5 rounded-full"></div>
                </div>
                <span className="text-xs text-white font-semibold">85%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 6️⃣ COMMUNITY & SOCIAL PANEL */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Community Feed */}
        <div className="lg:col-span-2 bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl md:text-2xl font-black text-white flex items-center gap-2">
              <Users className="w-6 h-6 text-purple-400" />
              Community Activity
            </h2>
            <button
              onClick={() => router.push('/dashboard/community')}
              className="text-purple-400 hover:text-purple-300 text-sm font-semibold transition flex items-center gap-1"
            >
              Join Now
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3">
            {communityFeed.map(item => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl hover:border-purple-500/40 transition-all group cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{item.icon}</div>
                  <div>
                    <p className="text-white text-sm font-medium group-hover:text-purple-300 transition">{item.message}</p>
                    <p className="text-xs text-gray-400">{item.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2 hover:bg-white/10 rounded-lg transition">
                    <ThumbsUp className="w-4 h-4 text-gray-400 hover:text-white" />
                  </button>
                  <button className="p-2 hover:bg-white/10 rounded-lg transition">
                    <MessageCircle className="w-4 h-4 text-gray-400 hover:text-white" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Active Challenge Banner */}
          <div className="mt-6 p-5 bg-gradient-to-r from-orange-500/20 to-red-500/20 border-2 border-orange-400/30 rounded-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-orange-500/30 rounded-xl flex items-center justify-center">
                  <Droplets className="w-6 h-6 text-orange-400" />
                </div>
                <div>
                  <h3 className="font-bold text-white">7-Day Hydration Challenge</h3>
                  <p className="text-sm text-gray-300">24 people joined • 3 days left</p>
                </div>
              </div>
              <button className="px-5 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-semibold text-sm transition active:scale-95">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Stats Card */}
        <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-2xl rounded-3xl shadow-2xl border-2 border-purple-400/30 p-6">
          <h3 className="text-lg font-black text-white mb-6">Your Impact</h3>
          
          <div className="space-y-4">
            <div className="text-center p-4 bg-white/10 rounded-xl border border-white/20">
              <div className="text-3xl font-black text-white mb-1">{stats.communityInteractions}</div>
              <div className="text-xs text-gray-300">Interactions this week</div>
            </div>
            
            <div className="text-center p-4 bg-white/10 rounded-xl border border-white/20">
              <div className="text-3xl font-black text-purple-400 mb-1">156</div>
              <div className="text-xs text-gray-300">People inspired</div>
            </div>
            
            <div className="text-center p-4 bg-white/10 rounded-xl border border-white/20">
              <div className="text-3xl font-black text-pink-400 mb-1">8</div>
              <div className="text-xs text-gray-300">Helpful tips shared</div>
            </div>
          </div>

          <button
            onClick={() => router.push('/dashboard/community')}
            className="w-full mt-6 px-5 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl font-semibold transition shadow-lg hover:shadow-purple-500/50 active:scale-95"
          >
            Share Your Progress
          </button>
        </div>
      </div>

      {/* 7️⃣ REFLECTION & JOURNAL AREA */}
      <div className="bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl md:text-2xl font-black text-white flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-amber-400" />
            Daily Reflection
          </h2>
          <button
            onClick={() => router.push('/dashboard/wellness')}
            className="flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-semibold text-sm transition active:scale-95"
          >
            <Edit3 className="w-4 h-4" />
            New Entry
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Latest Journal Entry */}
          <div className="lg:col-span-2 bg-amber-500/10 border border-amber-400/20 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="text-3xl">{latestJournal.emotion}</div>
                <div>
                  <h3 className="font-bold text-white">Latest Entry</h3>
                  <p className="text-xs text-gray-400">{latestJournal.date}</p>
                </div>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">{latestJournal.preview}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {latestJournal.tags.map((tag, idx) => (
                <span key={idx} className="px-3 py-1 bg-amber-500/20 border border-amber-400/30 rounded-full text-xs text-amber-300 font-medium">
                  #{tag}
                </span>
              ))}
            </div>
            <button className="text-sm text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1">
              Read full entry <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Daily Prompt */}
          <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-2 border-blue-400/30 rounded-2xl p-6">
            <div className="w-12 h-12 bg-blue-500/30 rounded-xl flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="font-bold text-white mb-3">Today's Prompt</h3>
            <p className="text-sm text-gray-300 mb-4">"What made you smile today?"</p>
            <button
              onClick={() => router.push('/dashboard/wellness')}
              className="w-full px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-semibold text-sm transition active:scale-95"
            >
              Reflect Now
            </button>
          </div>
        </div>

        {/* AI Reflection Summary (Future-Ready) */}
        <div className="mt-6 p-5 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-400/20 rounded-2xl">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-indigo-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <Brain className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <h3 className="font-bold text-white text-sm mb-2">AI Reflection Summary</h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Based on your recent entries, you've shown consistent gratitude and increased energy levels. 
                Your focus on morning routines seems to positively impact your day.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Gamification & Challenges - Keep existing */}
      <Gamification />
      <DailyChallenges />
    </div>
    </div>
  )
}
