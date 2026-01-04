'use client'

import { useState, useEffect } from 'react'
import { Heart, Brain, Users, TrendingUp, Droplets, Moon, Smartphone, Zap, Sparkles, Award, Target, Trophy, Flame } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Tutorial from '../components/Tutorial'
import QuickHelp from '../components/QuickHelp'
import QuickAccess from '../components/QuickAccess'
import Gamification from '../components/Gamification'
import DailyChallenges from '../components/DailyChallenges'

export default function DashboardPage() {
  const router = useRouter()
  const [stats, setStats] = useState({
    lifestyleScore: 85,
    mood: '😊',
    moodText: 'Feeling positive',
    communityInteractions: 12,
    currentStreak: 5,
  })
  const [userName, setUserName] = useState('User')

  useEffect(() => {
    loadDashboardData()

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
        }
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6 space-y-8">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-cyan-500/10 to-transparent rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-purple-500/10 to-transparent rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="relative z-10 space-y-6">
      <Tutorial />
      <QuickHelp />
      <QuickAccess />
      
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 rounded-3xl p-8 shadow-2xl border border-white/10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-black text-white mb-2">Welcome back, {userName}! 🎉</h1>
            <p className="text-cyan-100 text-lg">Here's your life overview for today</p>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <div className="bg-white/20 backdrop-blur-xl px-6 py-3 rounded-2xl border border-white/30">
              <div className="flex items-center space-x-2">
                <Flame className="w-5 h-5 text-orange-300" />
                <span className="text-white font-bold">{stats.currentStreak} Day Streak!</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <Gamification />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <button 
          onClick={() => router.push('/dashboard/habits')}
          className="group bg-white/10 backdrop-blur-2xl p-8 rounded-3xl shadow-2xl border border-white/20 hover:border-cyan-500/50 hover:shadow-cyan-500/30 transition-all duration-500 cursor-pointer text-left transform hover:scale-105 hover:-translate-y-2"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center shadow-xl group-hover:rotate-12 transition-all">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <span className="text-3xl font-black text-cyan-400">{stats.lifestyleScore}%</span>
          </div>
          <h3 className="font-bold text-xl text-white">Lifestyle Score</h3>
          <p className="text-sm text-gray-400 mt-2">Good balance this week</p>
        </button>

        <button 
          onClick={() => router.push('/dashboard/wellness')}
          className="group bg-white/10 backdrop-blur-2xl p-8 rounded-3xl shadow-2xl border border-white/20 hover:border-green-500/50 hover:shadow-green-500/30 transition-all duration-500 cursor-pointer text-left transform hover:scale-105 hover:-translate-y-2"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center shadow-xl group-hover:rotate-12 transition-all">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <span className="text-4xl">{stats.mood}</span>
          </div>
          <h3 className="font-bold text-xl text-white">Mood Today</h3>
          <p className="text-sm text-gray-400 mt-2">{stats.moodText}</p>
        </button>

        <button 
          onClick={() => router.push('/dashboard/community')}
          className="group bg-white/10 backdrop-blur-2xl p-8 rounded-3xl shadow-2xl border border-white/20 hover:border-purple-500/50 hover:shadow-purple-500/30 transition-all duration-500 cursor-pointer text-left transform hover:scale-105 hover:-translate-y-2"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center shadow-xl group-hover:rotate-12 transition-all">
              <Users className="w-8 h-8 text-white" />
            </div>
            <span className="text-3xl font-black text-purple-400">{stats.communityInteractions}</span>
          </div>
          <h3 className="font-bold text-xl text-white">Community</h3>
          <p className="text-sm text-gray-400 mt-2">Interactions this week</p>
        </button>

        <button 
          onClick={() => router.push('/dashboard/insights')}
          className="group bg-white/10 backdrop-blur-2xl p-8 rounded-3xl shadow-2xl border border-white/20 hover:border-orange-500/50 hover:shadow-orange-500/30 transition-all duration-500 cursor-pointer text-left transform hover:scale-105 hover:-translate-y-2"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl flex items-center justify-center shadow-xl group-hover:rotate-12 transition-all">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <span className="text-3xl font-black text-orange-400">↑</span>
          </div>
          <h3 className="font-bold text-xl text-white">Progress</h3>
          <p className="text-sm text-gray-400 mt-2">Trending upward</p>
        </button>
      </div>

      {/* Today's Habits */}
      <div className="bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 p-8">
        <h2 className="text-2xl font-black text-white mb-6 flex items-center">
          <Target className="w-7 h-7 mr-3 text-cyan-400" />
          Today's Habits
        </h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-5 bg-cyan-500/10 backdrop-blur-xl rounded-2xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all group">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-all">
                <Moon className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-white">Sleep</p>
                <p className="text-sm text-gray-400">7.5 hours logged</p>
              </div>
            </div>
            <div className="text-green-400 font-bold text-2xl">✓</div>
          </div>

          <div className="flex items-center justify-between p-5 bg-green-500/10 backdrop-blur-xl rounded-2xl border border-green-500/20 hover:border-green-500/40 transition-all group">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-all">
                <Droplets className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-white">Water Intake</p>
                <p className="text-sm text-gray-400">6 / 8 glasses</p>
              </div>
            </div>
            <div className="w-32 bg-gray-700 rounded-full h-3">
              <div className="w-3/4 bg-gradient-to-r from-green-400 to-emerald-500 h-3 rounded-full shadow-lg"></div>
            </div>
          </div>

          <div className="flex items-center justify-between p-5 bg-orange-500/10 backdrop-blur-xl rounded-2xl border border-orange-500/20 hover:border-orange-500/40 transition-all group">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-all">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-white">Screen Time</p>
                <p className="text-sm text-gray-400">3.2 hours today</p>
              </div>
            </div>
            <div className="text-orange-400 font-bold text-2xl">⚠️</div>
          </div>

          <div className="flex items-center justify-between p-5 bg-purple-500/10 backdrop-blur-xl rounded-2xl border border-purple-500/20 hover:border-purple-500/40 transition-all group">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-all">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-white">Physical Activity</p>
                <p className="text-sm text-gray-400">30 min walk</p>
              </div>
            </div>
            <div className="text-green-400 font-bold text-2xl">✓</div>
          </div>
        </div>
      </div>

      {/* AI Insight */}
      <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 rounded-3xl shadow-2xl p-8 text-white border-2 border-white/20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-grid-pattern"></div>
        <div className="relative z-10 flex items-start space-x-6">
          <div className="w-16 h-16 bg-white/30 backdrop-blur-xl rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xl">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-black mb-3 flex items-center">
              <Trophy className="w-6 h-6 mr-2 text-yellow-300" />
              AI Insight for Today
            </h3>
            <p className="text-cyan-50 text-lg leading-relaxed">
              Your mood has been improving on days with better sleep and regular physical activity. 
              Try maintaining your current sleep schedule — it seems to work well for you!
            </p>
            <button 
              onClick={() => router.push('/dashboard/insights')}
              className="mt-6 px-8 py-3 bg-white/20 hover:bg-white/30 rounded-xl text-sm font-bold transition transform hover:scale-105 shadow-xl backdrop-blur-xl"
            >
              View Full Analysis →
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <button 
          onClick={() => router.push('/dashboard/wellness')}
          className="group p-8 bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 hover:border-green-500/50 hover:shadow-green-500/30 transition-all duration-500 text-left transform hover:scale-105 hover:-translate-y-2"
        >
          <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center mb-4 shadow-xl group-hover:rotate-12 transition-all">
            <Brain className="w-7 h-7 text-white" />
          </div>
          <h3 className="font-bold text-xl text-white mb-2">Log Mood</h3>
          <p className="text-sm text-gray-400">Quick check-in</p>
        </button>

        <button 
          onClick={() => router.push('/dashboard/habits')}
          className="group p-8 bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 hover:border-cyan-500/50 hover:shadow-cyan-500/30 transition-all duration-500 text-left transform hover:scale-105 hover:-translate-y-2"
        >
          <div className="w-14 h-14 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center mb-4 shadow-xl group-hover:rotate-12 transition-all">
            <Heart className="w-7 h-7 text-white" />
          </div>
          <h3 className="font-bold text-xl text-white mb-2">Track Habits</h3>
          <p className="text-sm text-gray-400">Update today's data</p>
        </button>

        <button 
          onClick={() => router.push('/dashboard/community')}
          className="group p-8 bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 hover:border-purple-500/50 hover:shadow-purple-500/30 transition-all duration-500 text-left transform hover:scale-105 hover:-translate-y-2"
        >
          <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center mb-4 shadow-xl group-hover:rotate-12 transition-all">
            <Users className="w-7 h-7 text-white" />
          </div>
          <h3 className="font-bold text-xl text-white mb-2">Join Community</h3>
          <p className="text-sm text-gray-400">Connect & share</p>
        </button>
      </div>

      {/* Daily Challenges */}
      <DailyChallenges />
    </div>
    </div>
  )
}
