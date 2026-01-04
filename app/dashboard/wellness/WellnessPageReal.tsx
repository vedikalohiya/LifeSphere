'use client'

import { useState, useEffect } from 'react'
import { Heart, Brain, Activity, Smile, Save, TrendingUp } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import toast from 'react-hot-toast'
import DailyTracker from '@/app/components/DailyTracker'

interface WellnessLog {
  mood: number
  stress: number
  anxiety: number
  energy: number
  notes: string
}

export default function WellnessPage() {
  const [todayLog, setTodayLog] = useState<WellnessLog>({
    mood: 5,
    stress: 5,
    anxiety: 5,
    energy: 5,
    notes: '',
  })
  
  const [hasLoggedToday, setHasLoggedToday] = useState(false)
  const [loading, setLoading] = useState(false)
  const [weekData, setWeekData] = useState<any[]>([])

  useEffect(() => {
    loadTodayLog()
    loadWeekData()
  }, [])

  const loadTodayLog = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/wellness/logs/today`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        if (data.log) {
          setTodayLog(data.log)
          setHasLoggedToday(true)
        }
      }
    } catch (error) {
      console.error('Failed to load wellness:', error)
    }
  }

  const loadWeekData = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/wellness/week`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        if (data.weekData && data.weekData.length > 0) {
          setWeekData(data.weekData)
        }
      }
    } catch (error) {
      console.error('Failed to load week data:', error)
    }
  }

  const handleSave = async () => {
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
        body: JSON.stringify(todayLog),
      })

      if (response.ok) {
        setHasLoggedToday(true)
        toast.success('✅ Wellness logged successfully!')
        
        // Update streak
        await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/streak/checkin`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
          body: JSON.stringify({ habit_completed: false, wellness_completed: true }),
        })
        
        // Provide encouraging feedback based on mood
        if (todayLog.mood >= 8) {
          toast.success('😊 Great to see you feeling good!')
        } else if (todayLog.mood <= 3) {
          toast('💙 Remember, it\'s okay to have tough days. Take care of yourself.', {
            icon: '💙',
            duration: 5000
          })
        }

        // Reload week data
        await loadWeekData()
      } else {
        toast.error('Failed to save wellness data')
      }
    } catch (error) {
      toast.error('Network error. Please try again.')
      console.error('Save wellness error:', error)
    } finally {
      setLoading(false)
    }
  }

  const getMoodEmoji = (value: number) => {
    if (value >= 9) return '😄'
    if (value >= 7) return '😊'
    if (value >= 5) return '😐'
    if (value >= 3) return '😟'
    return '😢'
  }

  const getStressColor = (value: number) => {
    if (value >= 8) return 'text-red-600'
    if (value >= 5) return 'text-yellow-600'
    return 'text-green-600'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Mental Wellness Tracker</h1>
        <p className="text-gray-600 mt-1">Track how you're REALLY feeling today</p>
        <div className="mt-2 flex items-center space-x-2 text-sm text-blue-600">
          <span className="animate-pulse">💡</span>
          <span>Be honest with yourself - this is your safe space</span>
        </div>
      </div>

      {/* Daily Streak Tracker */}
      <DailyTracker />

      {/* Quick Status */}
      {hasLoggedToday && (
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-medium text-purple-900">✓ You've checked in today!</p>
              <p className="text-sm text-purple-700">Update anytime to reflect how you're feeling</p>
            </div>
          </div>
        </div>
      )}

      {/* Today's Wellness Log */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center space-x-2">
          <Brain className="w-5 h-5" />
          <span>How Are You Feeling Today?</span>
        </h2>
        
        <div className="space-y-6">
          {/* Mood */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Smile className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Overall Mood</h3>
                  <p className="text-sm text-gray-500">Rate how you feel right now</p>
                </div>
              </div>
              <span className="text-4xl">{getMoodEmoji(todayLog.mood)}</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={todayLog.mood}
              onChange={(e) => setTodayLog({ ...todayLog, mood: parseInt(e.target.value) })}
              className="w-full h-2 bg-yellow-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>1 (Very Bad)</span>
              <span className="font-medium text-gray-700">{todayLog.mood}/10</span>
              <span>10 (Excellent)</span>
            </div>
          </div>

          {/* Stress Level */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <Activity className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Stress Level</h3>
                  <p className="text-sm text-gray-500">How stressed do you feel?</p>
                </div>
              </div>
              <span className={`text-2xl font-bold ${getStressColor(todayLog.stress)}`}>
                {todayLog.stress}/10
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={todayLog.stress}
              onChange={(e) => setTodayLog({ ...todayLog, stress: parseInt(e.target.value) })}
              className="w-full h-2 bg-red-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>1 (Relaxed)</span>
              <span>10 (Very Stressed)</span>
            </div>
          </div>

          {/* Anxiety Level */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Anxiety Level</h3>
                  <p className="text-sm text-gray-500">How anxious do you feel?</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-orange-600">
                {todayLog.anxiety}/10
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={todayLog.anxiety}
              onChange={(e) => setTodayLog({ ...todayLog, anxiety: parseInt(e.target.value) })}
              className="w-full h-2 bg-orange-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>1 (Calm)</span>
              <span>10 (Very Anxious)</span>
            </div>
          </div>

          {/* Energy Level */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Activity className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Energy Level</h3>
                  <p className="text-sm text-gray-500">How energetic do you feel?</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-green-600">
                {todayLog.energy}/10
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={todayLog.energy}
              onChange={(e) => setTodayLog({ ...todayLog, energy: parseInt(e.target.value) })}
              className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>1 (Exhausted)</span>
              <span>10 (Energized)</span>
            </div>
          </div>

          {/* Notes */}
          <div>
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Personal Notes (Optional)</h3>
                <p className="text-sm text-gray-500">What's on your mind?</p>
              </div>
            </div>
            <textarea
              placeholder="Write about your feelings, experiences, or anything you want to remember about today..."
              value={todayLog.notes}
              onChange={(e) => setTodayLog({ ...todayLog, notes: e.target.value })}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={loading}
          className="w-full mt-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
        >
          {loading ? (
            <>
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Save className="w-5 h-5" />
              <span>{hasLoggedToday ? 'Update Today\'s Wellness' : 'Save Today\'s Wellness'}</span>
            </>
          )}
        </button>
      </div>

      {/* Weekly Mood Chart */}
      {weekData.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center space-x-2">
            <TrendingUp className="w-5 h-5" />
            <span>Your 7-Day Wellness Trend</span>
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={weekData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis domain={[0, 10]} />
              <Tooltip />
              <Area type="monotone" dataKey="mood" stroke="#f59e0b" fill="#fef3c7" name="Mood" />
              <Area type="monotone" dataKey="stress" stroke="#ef4444" fill="#fee2e2" name="Stress" />
              <Area type="monotone" dataKey="energy" stroke="#10b981" fill="#d1fae5" name="Energy" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Crisis Resources */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-6">
        <h3 className="font-semibold text-red-900 mb-2">🆘 Need Immediate Help?</h3>
        <p className="text-red-800 text-sm mb-3">
          If you're experiencing a mental health crisis, please reach out:
        </p>
        <div className="space-y-2 text-sm">
          <p className="text-red-900">
            <strong>National Crisis Helpline:</strong> 988 (US)
          </p>
          <p className="text-red-900">
            <strong>Crisis Text Line:</strong> Text "HELLO" to 741741
          </p>
        </div>
      </div>

      {/* AI Insight */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
        <h3 className="font-semibold text-blue-900 mb-2">🤖 Wellness Insight</h3>
        <p className="text-blue-800">
          {weekData.length >= 3
            ? "Keep tracking your mood daily to identify patterns and triggers. You're doing great!"
            : "Start logging your daily wellness to unlock personalized insights and mental health patterns."}
        </p>
      </div>
    </div>
  )
}
