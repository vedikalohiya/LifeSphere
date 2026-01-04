'use client'

import { useState, useEffect } from 'react'
import { TrendingUp, Brain, Heart, Users, BarChart3, Activity, Sparkles } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, PieChart, Pie, Cell } from 'recharts'
import toast from 'react-hot-toast'
import AdvancedReports from '../../components/AdvancedReports'

export default function InsightsPage() {
  const [weeklyMoodData, setWeeklyMoodData] = useState([
    { day: 'Mon', mood: 7, sleep: 7, activity: 6 },
    { day: 'Tue', mood: 8, sleep: 8, activity: 7 },
    { day: 'Wed', mood: 6, sleep: 6, activity: 5 },
    { day: 'Thu', mood: 9, sleep: 8, activity: 8 },
    { day: 'Fri', mood: 8, sleep: 7, activity: 7 },
    { day: 'Sat', mood: 9, sleep: 9, activity: 9 },
    { day: 'Sun', mood: 8, sleep: 8, activity: 6 },
  ])

  const [aiInsights, setAiInsights] = useState<string[]>([])
  const [balanceScore, setBalanceScore] = useState(78)

  const habitCorrelation = [
    { habit: 'Sleep', score: 85 },
    { habit: 'Water', score: 72 },
    { habit: 'Exercise', score: 78 },
    { habit: 'Screen Time', score: 45 },
    { habit: 'Journaling', score: 88 },
  ]

  const balanceData = [
    { category: 'Sleep', value: 85 },
    { category: 'Physical', value: 70 },
    { category: 'Mental', value: 80 },
    { category: 'Social', value: 65 },
    { category: 'Nutrition', value: 75 },
  ]

  const moodDistribution = [
    { mood: 'Great', value: 30, color: '#10b981' },
    { mood: 'Good', value: 35, color: '#3b82f6' },
    { mood: 'Okay', value: 20, color: '#f59e0b' },
    { mood: 'Low', value: 10, color: '#f97316' },
    { mood: 'Stressed', value: 5, color: '#ef4444' },
  ]

  useEffect(() => {
    loadInsights()
  }, [])

  const loadInsights = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/insights/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          days: 7
        }),
      })

      if (response.ok) {
        const data = await response.json()
        if (data.insights) {
          setAiInsights(data.insights)
        }
      }
    } catch (error) {
      console.error('Failed to load insights:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 p-6 space-y-8 overflow-hidden">
      {/* Animated Background with Particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30 z-0">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-cyan-400/20 via-blue-500/20 to-transparent rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-fuchsia-500/20 via-purple-500/20 to-transparent rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-gradient-to-br from-violet-400/15 to-transparent rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        
        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-2 h-2 rounded-full animate-float ${
              i % 4 === 0 ? 'bg-cyan-400/40' :
              i % 4 === 1 ? 'bg-violet-400/40' :
              i % 4 === 2 ? 'bg-fuchsia-400/40' : 'bg-amber-400/40'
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
      <div className="relative bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 rounded-3xl p-8 shadow-2xl shadow-cyan-500/20 border border-white/20 overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <h1 className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tight">AI-Powered Insights</h1>
            <p className="text-cyan-100 text-lg">Discover patterns and optimize your lifestyle</p>
          </div>
          <div className="hidden md:flex items-center space-x-2">
            <div className="px-6 py-3 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20">
              <div className="text-4xl font-black bg-gradient-to-r from-cyan-200 to-blue-200 bg-clip-text text-transparent">{balanceScore}</div>
              <div className="text-xs text-cyan-200 font-bold">Balance Score</div>
            </div>
          </div>
        </div>
      </div>

      {/* Life Balance Score */}
      <div className="relative bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 rounded-3xl shadow-2xl shadow-emerald-500/30 p-8 text-white border-2 border-white/20 overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-black mb-2">Weekly Life Balance Score</h2>
              <p className="text-emerald-100 text-lg">Based on your habits, mood, and community engagement</p>
            </div>
            <div className="relative">
              <div className="text-7xl font-black drop-shadow-lg">{balanceScore}</div>
              <div className="absolute -top-2 -right-2 text-4xl animate-pulse">✨</div>
            </div>
          </div>
          
          <div className="grid grid-cols-5 gap-4">
            {['Sleep', 'Physical', 'Mental', 'Social', 'Nutrition'].map((category, i) => {
              const scores = [85, 70, 80, 65, 75]
              return (
                <div key={category} className="text-center p-4 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 hover:bg-white/20 hover:scale-105 transition-all duration-300">
                  <div className="text-3xl font-black mb-1">{scores[i]}</div>
                  <div className="text-sm text-emerald-100 font-bold">{category}</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Mood vs Habits Correlation */}
      <div className="bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 p-8">
        <div className="flex items-center space-x-4 mb-6">
          <div className="relative w-14 h-14">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl animate-pulse opacity-50"></div>
            <div className="relative w-14 h-14 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg shadow-cyan-500/50">
              <TrendingUp className="w-7 h-7 text-white" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-black text-white">Mood vs Habits Trend</h2>
            <p className="text-sm text-gray-400">How your habits affect your mood over time</p>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={weeklyMoodData}>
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
            <Line type="monotone" dataKey="mood" stroke="#22d3ee" strokeWidth={3} name="Mood" dot={{ fill: '#22d3ee', r: 5 }} activeDot={{ r: 8 }} />
            <Line type="monotone" dataKey="sleep" stroke="#34d399" strokeWidth={3} name="Sleep (hrs)" dot={{ fill: '#34d399', r: 5 }} activeDot={{ r: 8 }} />
            <Line type="monotone" dataKey="activity" stroke="#fbbf24" strokeWidth={3} name="Activity" dot={{ fill: '#fbbf24', r: 5 }} activeDot={{ r: 8 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Habit Impact Correlation */}
      <div className="bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 p-8">
        <div className="flex items-center space-x-4 mb-6">
          <div className="relative w-14 h-14">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl animate-pulse opacity-50"></div>
            <div className="relative w-14 h-14 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/50">
              <BarChart3 className="w-7 h-7 text-white" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-black text-white">Habit Impact on Wellbeing</h2>
            <p className="text-sm text-gray-400">Which habits correlate most with better mood</p>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={habitCorrelation}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="habit" stroke="#9CA3AF" style={{ fontSize: '14px', fontWeight: 'bold' }} />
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
            <Bar dataKey="score" fill="url(#habitGradient)" radius={[8, 8, 0, 0]} />
            <defs>
              <linearGradient id="habitGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#34d399" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Life Balance Radar & Mood Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 p-8">
          <div className="flex items-center space-x-4 mb-6">
            <div className="relative w-14 h-14">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-400 to-fuchsia-500 rounded-2xl animate-pulse opacity-50"></div>
              <div className="relative w-14 h-14 bg-gradient-to-br from-violet-400 to-fuchsia-500 rounded-2xl flex items-center justify-center shadow-lg shadow-violet-500/50">
                <Activity className="w-7 h-7 text-white" />
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-black text-white">Life Balance Overview</h2>
              <p className="text-sm text-gray-400">Holistic view of all life areas</p>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={400}>
            <RadarChart data={balanceData}>
              <PolarGrid stroke="#374151" />
              <PolarAngleAxis dataKey="category" stroke="#9CA3AF" style={{ fontSize: '12px', fontWeight: 'bold', fill: '#fff' }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#9CA3AF" />
              <Radar name="Balance Score" dataKey="value" stroke="#c084fc" fill="#c084fc" fillOpacity={0.6} strokeWidth={2} />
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
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Mood Distribution Pie Chart */}
        <div className="bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 p-8">
          <div className="flex items-center space-x-4 mb-6">
            <div className="relative w-14 h-14">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-400 to-rose-500 rounded-2xl animate-pulse opacity-50"></div>
              <div className="relative w-14 h-14 bg-gradient-to-br from-pink-400 to-rose-500 rounded-2xl flex items-center justify-center shadow-lg shadow-pink-500/50">
                <Heart className="w-7 h-7 text-white" />
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-black text-white">Mood Distribution</h2>
              <p className="text-sm text-gray-400">Weekly mood breakdown</p>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={moodDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ mood, value }) => `${mood}: ${value}%`}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {moodDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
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
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {aiInsights.length > 0 ? (
          aiInsights.map((insight, index) => (
            <div key={index} className="relative bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-violet-500/10 border-2 border-cyan-400/40 rounded-3xl p-6 backdrop-blur-2xl group hover:shadow-2xl hover:shadow-cyan-500/30 transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/5 to-violet-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
              <div className="relative z-10">
                <div className="flex items-center space-x-2 mb-3">
                  <span className="text-3xl animate-pulse">🤖</span>
                  <h3 className="font-black text-lg bg-gradient-to-r from-cyan-300 to-violet-300 bg-clip-text text-transparent">AI Insight</h3>
                </div>
                <p className="text-gray-200 text-sm leading-relaxed">{insight}</p>
              </div>
            </div>
          ))
        ) : (
          <>
            <div className="relative bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-violet-500/10 border-2 border-cyan-400/40 rounded-3xl p-6 backdrop-blur-2xl group hover:shadow-2xl hover:shadow-cyan-500/30 transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/5 to-violet-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
              <div className="relative z-10">
                <div className="flex items-center space-x-2 mb-3">
                  <Brain className="w-7 h-7 text-cyan-400" />
                  <h3 className="font-black text-lg text-white">Pattern Recognition</h3>
                </div>
                <p className="text-gray-200 text-sm leading-relaxed">
                  Track your habits for a few more days to see personalized AI insights about your patterns.
                </p>
              </div>
            </div>

            <div className="relative bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-cyan-500/10 border-2 border-emerald-400/40 rounded-3xl p-6 backdrop-blur-2xl group hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/5 to-cyan-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
              <div className="relative z-10">
                <div className="flex items-center space-x-2 mb-3">
                  <Heart className="w-7 h-7 text-emerald-400" />
                  <h3 className="font-black text-lg text-white">Mood Boost Factors</h3>
                </div>
                <p className="text-gray-200 text-sm leading-relaxed">
                  Continue logging your mood and activities to discover what makes you feel your best.
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
    </div>
  )
}
