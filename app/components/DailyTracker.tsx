'use client'

import { useState, useEffect } from 'react'
import { Calendar, Flame, TrendingUp, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'

interface DailyCheckIn {
  date: string
  completed: boolean
  habitScore: number
  wellnessScore: number
}

export default function DailyTracker() {
  const [mounted, setMounted] = useState(false)
  const [todayCheckedIn, setTodayCheckedIn] = useState(false)
  const [currentStreak, setCurrentStreak] = useState(0)
  const [lastCheckIn, setLastCheckIn] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setMounted(true)
    loadStreakData()
  }, [])

  const loadStreakData = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/streak/status`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })

      if (response.ok) {
        const data = await response.json()
        setCurrentStreak(data.currentStreak || 0)
        setLastCheckIn(data.lastCheckIn)
        setTodayCheckedIn(data.checkedInToday || false)
      }
    } catch (error) {
      console.error('Failed to load streak:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStreakStatus = () => {
    if (!lastCheckIn) return { status: 'new', message: 'Start your journey today!' }
    
    const lastDate = new Date(lastCheckIn)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    lastDate.setHours(0, 0, 0, 0)
    
    const diffDays = Math.floor((today.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24))
    
    if (diffDays === 0 && todayCheckedIn) {
      return { status: 'complete', message: 'Great! You checked in today' }
    } else if (diffDays === 1) {
      return { status: 'pending', message: 'Check in today to continue your streak!' }
    } else if (diffDays > 1) {
      return { status: 'broken', message: `Streak broken! ${diffDays} days since last check-in` }
    }
    
    return { status: 'new', message: 'Start your journey!' }
  }

  const status = getStreakStatus()

  if (!mounted) {
    return null
  }

  return (
    <div className={`rounded-xl shadow-lg p-6 ${
      status.status === 'complete' ? 'bg-gradient-to-br from-green-500 to-emerald-600' :
      status.status === 'broken' ? 'bg-gradient-to-br from-red-500 to-orange-600' :
      status.status === 'pending' ? 'bg-gradient-to-br from-yellow-500 to-orange-500' :
      'bg-gradient-to-br from-blue-500 to-purple-600'
    } text-white`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
            {status.status === 'complete' ? (
              <Calendar className="w-6 h-6" />
            ) : status.status === 'broken' ? (
              <AlertCircle className="w-6 h-6" />
            ) : (
              <Flame className="w-6 h-6" />
            )}
          </div>
          <div>
            <div className="text-sm opacity-90">Current Streak</div>
            <div className="text-3xl font-bold">{currentStreak} Days</div>
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-xs opacity-75 mb-1">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-medium ${
            status.status === 'complete' ? 'bg-white/30' : 'bg-white/20'
          }`}>
            {todayCheckedIn ? '✓ Checked In' : 'Not Yet'}
          </div>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-sm opacity-90">{status.message}</p>
      </div>

      {!todayCheckedIn && (
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
          <div className="flex items-start space-x-3">
            <TrendingUp className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium mb-1">To check in today:</p>
              <ul className="space-y-1 opacity-90 text-xs">
                <li>• Log your habits (sleep, water, activity)</li>
                <li>• Record your mood and wellness</li>
                <li>• Both sections must be completed</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {status.status === 'broken' && currentStreak === 0 && (
        <div className="mt-4 bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
          <p className="text-xs opacity-90">
            💪 Don't worry! Start fresh today and build an even better streak!
          </p>
        </div>
      )}
    </div>
  )
}
