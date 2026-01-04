'use client'

import { useState } from 'react'
import { Dumbbell, Zap, Timer, TrendingUp, Play, Award, Calendar, Target, Flame } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import toast from 'react-hot-toast'

interface Workout {
  id: string
  name: string
  duration: number
  calories: number
  exercises: number
  completed: boolean
}

export default function FitnessPage() {
  const [workouts] = useState<Workout[]>([
    { id: '1', name: 'Upper Body Strength', duration: 45, calories: 320, exercises: 8, completed: true },
    { id: '2', name: 'HIIT Cardio', duration: 30, calories: 280, exercises: 6, completed: false },
    { id: '3', name: 'Leg Day', duration: 50, calories: 380, exercises: 10, completed: false },
    { id: '4', name: 'Core & Abs', duration: 20, calories: 150, exercises: 5, completed: true },
  ])

  const weeklyProgress = [
    { day: 'Mon', workouts: 1, calories: 320, duration: 45 },
    { day: 'Tue', workouts: 2, calories: 580, duration: 75 },
    { day: 'Wed', workouts: 1, calories: 280, duration: 30 },
    { day: 'Thu', workouts: 0, calories: 0, duration: 0 },
    { day: 'Fri', workouts: 1, calories: 380, duration: 50 },
    { day: 'Sat', workouts: 2, calories: 470, duration: 65 },
    { day: 'Sun', workouts: 1, calories: 320, duration: 45 },
  ]

  const stats = {
    totalWorkouts: 8,
    weeklyGoal: 5,
    caloriesBurned: 2350,
    activeMinutes: 310,
    currentStreak: 6,
  }

  const workoutCategories = [
    { name: 'Strength', icon: Dumbbell, color: 'from-blue-500 to-indigo-600', count: 3 },
    { name: 'Cardio', icon: Zap, color: 'from-orange-500 to-red-600', count: 2 },
    { name: 'Flexibility', icon: Target, color: 'from-purple-500 to-fuchsia-600', count: 1 },
    { name: 'HIIT', icon: Flame, color: 'from-emerald-500 to-teal-600', count: 2 },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-orange-950 to-slate-950 p-4 md:p-6 space-y-6 md:space-y-8">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-orange-500/20 to-transparent rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 right-1/4 w-[800px] h-[800px] bg-gradient-to-tl from-blue-500/20 to-transparent rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="relative z-10 space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 rounded-3xl p-8 shadow-2xl border border-white/10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-black text-white mb-2">Fitness & Workouts 💪</h1>
              <p className="text-orange-100 text-lg">Build strength, burn calories, feel amazing</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-white/20 backdrop-blur-xl px-6 py-3 rounded-2xl border border-white/30">
                <div className="flex items-center space-x-2">
                  <Flame className="w-5 h-5 text-orange-300" />
                  <span className="text-white font-bold">{stats.currentStreak} Day Streak!</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-blue-500/10 to-indigo-500/10 backdrop-blur-xl rounded-2xl p-6 border border-blue-500/30">
            <Dumbbell className="w-10 h-10 text-blue-400 mb-4" />
            <div className="text-4xl font-black text-white mb-2">{stats.totalWorkouts}</div>
            <div className="text-blue-400 font-bold">Workouts This Week</div>
            <div className="text-sm text-gray-400 mt-2">Goal: {stats.weeklyGoal}/week</div>
          </div>

          <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 backdrop-blur-xl rounded-2xl p-6 border border-orange-500/30">
            <Flame className="w-10 h-10 text-orange-400 mb-4" />
            <div className="text-4xl font-black text-white mb-2">{stats.caloriesBurned}</div>
            <div className="text-orange-400 font-bold">Calories Burned</div>
            <div className="text-sm text-gray-400 mt-2">This week</div>
          </div>

          <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 backdrop-blur-xl rounded-2xl p-6 border border-emerald-500/30">
            <Timer className="w-10 h-10 text-emerald-400 mb-4" />
            <div className="text-4xl font-black text-white mb-2">{stats.activeMinutes}</div>
            <div className="text-emerald-400 font-bold">Active Minutes</div>
            <div className="text-sm text-gray-400 mt-2">This week</div>
          </div>

          <div className="bg-gradient-to-br from-purple-500/10 to-fuchsia-500/10 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/30">
            <Award className="w-10 h-10 text-purple-400 mb-4" />
            <div className="text-4xl font-black text-white mb-2">{stats.currentStreak}</div>
            <div className="text-purple-400 font-bold">Day Streak</div>
            <div className="text-sm text-gray-400 mt-2">Keep it going!</div>
          </div>
        </div>

        {/* Workout Categories */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {workoutCategories.map((category) => {
            const Icon = category.icon
            return (
              <div key={category.name} className={`bg-gradient-to-br ${category.color} bg-opacity-10 backdrop-blur-xl rounded-2xl p-6 border-2 border-opacity-30 transform hover:scale-105 transition-all duration-300`}>
                <Icon className="w-12 h-12 text-white mb-4" />
                <div className="text-2xl font-black text-white mb-1">{category.count}</div>
                <div className="text-white font-bold">{category.name}</div>
              </div>
            )
          })}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-6">Weekly Activity</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyProgress}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="day" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px' }} />
                <Bar dataKey="calories" fill="url(#fitnessGradient)" radius={[8, 8, 0, 0]} />
                <defs>
                  <linearGradient id="fitnessGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f97316" />
                    <stop offset="100%" stopColor="#dc2626" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-6">Duration Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weeklyProgress}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="day" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px' }} />
                <Line type="monotone" dataKey="duration" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6', r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Workout Plans */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
          <h2 className="text-3xl font-black text-white mb-6">Today's Workouts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {workouts.map((workout) => (
              <div key={workout.id} className={`relative bg-gradient-to-br ${workout.completed ? 'from-emerald-500/20' : 'from-orange-500/20'} to-transparent backdrop-blur-xl rounded-2xl p-6 border-2 ${workout.completed ? 'border-emerald-500/30' : 'border-orange-500/30'} transform hover:scale-105 transition-all duration-300`}>
                {workout.completed && (
                  <div className="absolute top-4 right-4 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                )}
                <h3 className="text-2xl font-black text-white mb-4">{workout.name}</h3>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div>
                    <div className="text-sm text-gray-400">Duration</div>
                    <div className="text-xl font-bold text-white">{workout.duration} min</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Calories</div>
                    <div className="text-xl font-bold text-orange-400">{workout.calories}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Exercises</div>
                    <div className="text-xl font-bold text-blue-400">{workout.exercises}</div>
                  </div>
                </div>
                <button className={`w-full py-3 ${workout.completed ? 'bg-gray-700' : 'bg-gradient-to-r from-orange-500 to-red-600'} text-white font-bold rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2`}>
                  <Play className="w-5 h-5" />
                  <span>{workout.completed ? 'Completed' : 'Start Workout'}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
