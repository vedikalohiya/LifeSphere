'use client'

import { useState } from 'react'
import { Dumbbell, Zap, Timer, TrendingUp, Play, Award, Calendar, Target, Flame, Trophy, CheckCircle2, AlertCircle, Lightbulb, Droplet, Moon, Heart, Activity, Plus, ChevronRight, Star, TrendingDown, Coffee } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import toast from 'react-hot-toast'

interface Workout {
  id: string
  name: string
  duration: number
  calories: number
  exercises: number
  completed: boolean
  type: 'strength' | 'cardio' | 'flexibility' | 'hiit'
  intensity: 'low' | 'medium' | 'high'
}

interface Exercise {
  id: string
  name: string
  category: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  equipment: string[]
  muscleGroups: string[]
}

export default function FitnessPage() {
  const [workouts] = useState<Workout[]>([
    { id: '1', name: 'Upper Body Strength', duration: 45, calories: 320, exercises: 8, completed: true, type: 'strength', intensity: 'high' },
    { id: '2', name: 'HIIT Cardio', duration: 30, calories: 280, exercises: 6, completed: false, type: 'hiit', intensity: 'high' },
    { id: '3', name: 'Leg Day', duration: 50, calories: 380, exercises: 10, completed: false, type: 'strength', intensity: 'medium' },
    { id: '4', name: 'Core & Abs', duration: 20, calories: 150, exercises: 5, completed: true, type: 'flexibility', intensity: 'low' },
  ])

  const [todaysFocus] = useState({
    type: 'Strength Training',
    duration: 40,
    difficulty: 'Intermediate',
    targetMuscles: ['Chest', 'Triceps', 'Shoulders']
  })

  const [muscleSoreness, setMuscleSoreness] = useState({
    chest: 2,
    back: 1,
    legs: 3,
    arms: 0,
    core: 1
  })

  const [showExerciseLibrary, setShowExerciseLibrary] = useState(false)

  const weeklyProgress = [
    { day: 'Mon', workouts: 1, calories: 320, duration: 45, intensity: 8 },
    { day: 'Tue', workouts: 2, calories: 580, duration: 75, intensity: 9 },
    { day: 'Wed', workouts: 1, calories: 280, duration: 30, intensity: 7 },
    { day: 'Thu', workouts: 0, calories: 0, duration: 0, intensity: 0 },
    { day: 'Fri', workouts: 1, calories: 380, duration: 50, intensity: 8 },
    { day: 'Sat', workouts: 2, calories: 470, duration: 65, intensity: 6 },
    { day: 'Sun', workouts: 1, calories: 320, duration: 45, intensity: 7 },
  ]

  const stats = {
    totalWorkouts: 8,
    weeklyGoal: 5,
    caloriesBurned: 2350,
    activeMinutes: 310,
    currentStreak: 6,
    restDaysTaken: 1,
    avgSleep: 7.2,
  }

  // Workout Quality Score (0-10)
  const workoutsCompleted = workouts.filter(w => w.completed).length
  const consistencyRate = (stats.totalWorkouts / stats.weeklyGoal) * 100
  const avgDuration = stats.activeMinutes / stats.totalWorkouts
  
  let workoutQuality = 10
  if (consistencyRate < 80) workoutQuality -= 2
  if (avgDuration < 30) workoutQuality -= 1.5
  if (stats.restDaysTaken === 0) workoutQuality -= 1
  if (stats.avgSleep < 7) workoutQuality -= 1.5
  workoutQuality = Math.max(0, Math.min(10, workoutQuality))

  // Workout Type Breakdown
  const strengthCount = workouts.filter(w => w.type === 'strength').length
  const cardioCount = workouts.filter(w => w.type === 'cardio' || w.type === 'hiit').length
  const flexibilityCount = workouts.filter(w => w.type === 'flexibility').length
  const totalCount = workouts.length

  const workoutBreakdown = [
    { name: 'Strength', value: strengthCount, percentage: (strengthCount / totalCount) * 100, color: '#3b82f6' },
    { name: 'Cardio', value: cardioCount, percentage: (cardioCount / totalCount) * 100, color: '#f97316' },
    { name: 'Flexibility', value: flexibilityCount, percentage: (flexibilityCount / totalCount) * 100, color: '#a855f7' },
  ]

  // Performance Progress
  const performanceStats = {
    squatPR: 185,
    squatImprovement: 12,
    runTime: '25:30',
    runImprovement: -8,
    volumeIncrease: 15
  }

  // Smart Insights
  const insights: Array<{ type: 'success' | 'warning' | 'tip' | 'alert', text: string }> = []
  
  if (consistencyRate >= 100) {
    insights.push({ type: 'success', text: 'Crushed your weekly workout goal! Outstanding consistency! 🎉' })
  }
  
  if (stats.restDaysTaken === 0 && stats.totalWorkouts >= 6) {
    insights.push({ type: 'warning', text: 'No rest days this week. Recovery is crucial for muscle growth and injury prevention.' })
  }
  
  if (muscleSoreness.legs >= 3 || muscleSoreness.chest >= 3) {
    insights.push({ type: 'tip', text: 'High muscle soreness detected. Consider active recovery or stretching today.' })
  }
  
  if (cardioCount < strengthCount * 0.3) {
    insights.push({ type: 'tip', text: 'Balance your training! Add more cardio for heart health and endurance.' })
  }

  // Exercise Library
  const exerciseLibrary: Exercise[] = [
    { id: '1', name: 'Push-ups', category: 'Strength', difficulty: 'beginner', equipment: ['None'], muscleGroups: ['Chest', 'Triceps', 'Shoulders'] },
    { id: '2', name: 'Squats', category: 'Strength', difficulty: 'beginner', equipment: ['None'], muscleGroups: ['Legs', 'Glutes', 'Core'] },
    { id: '3', name: 'Plank', category: 'Core', difficulty: 'beginner', equipment: ['None'], muscleGroups: ['Core', 'Shoulders'] },
    { id: '4', name: 'Dumbbell Curls', category: 'Strength', difficulty: 'intermediate', equipment: ['Dumbbells'], muscleGroups: ['Biceps'] },
    { id: '5', name: 'Burpees', category: 'HIIT', difficulty: 'intermediate', equipment: ['None'], muscleGroups: ['Full Body'] },
    { id: '6', name: 'Yoga Flow', category: 'Flexibility', difficulty: 'beginner', equipment: ['Mat'], muscleGroups: ['Full Body'] },
  ]

  // Calories from nutrition (mock - would come from nutrition page)
  const caloriesEaten = 2200
  const netCalories = caloriesEaten - stats.caloriesBurned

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

        {/* Today's Workout Focus */}
        <div className="bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20 backdrop-blur-xl rounded-3xl p-8 border-2 border-indigo-400/40 shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-black text-white mb-2 flex items-center space-x-2">
                <Target className="w-8 h-8 text-indigo-400" />
                <span>Today's Workout Focus</span>
              </h2>
              <p className="text-indigo-200">Your personalized workout plan for today</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-black bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
                {todaysFocus.duration}min
              </div>
              <div className="text-sm text-gray-400">Estimated</div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white/10 backdrop-blur-xl rounded-xl p-4 border border-white/20">
              <div className="text-gray-400 text-sm mb-1">Type</div>
              <div className="text-white font-bold text-lg">{todaysFocus.type}</div>
            </div>
            <div className="bg-white/10 backdrop-blur-xl rounded-xl p-4 border border-white/20">
              <div className="text-gray-400 text-sm mb-1">Difficulty</div>
              <div className="text-white font-bold text-lg">{todaysFocus.difficulty}</div>
            </div>
            <div className="bg-white/10 backdrop-blur-xl rounded-xl p-4 border border-white/20">
              <div className="text-gray-400 text-sm mb-1">Target</div>
              <div className="text-white font-bold text-lg">{todaysFocus.targetMuscles.join(', ')}</div>
            </div>
          </div>

          <button
            onClick={() => toast.success('Starting workout! \ud83d\udcaa')}
            className="w-full py-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-700 hover:via-purple-700 hover:to-pink-700 text-white font-black text-xl rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 flex items-center justify-center space-x-3"
          >
            <Play className="w-6 h-6" />
            <span>Start Workout</span>
            <Zap className="w-6 h-6" />
          </button>
        </div>

        {/* Workout Quality Score & Consistency */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Workout Quality Score */}
          <div className="bg-gradient-to-br from-emerald-500/20 to-teal-500/20 backdrop-blur-xl rounded-3xl p-8 border-2 border-emerald-400/40">
            <div className="text-center">
              <h3 className="text-xl font-black text-white mb-4 flex items-center justify-center space-x-2">
                <Trophy className="w-6 h-6 text-yellow-400" />
                <span>Workout Quality Score</span>
              </h3>
              <div className="relative inline-flex items-center justify-center mb-4">
                <svg className="w-40 h-40">
                  <circle cx="80" cy="80" r="70" stroke="#1e293b" strokeWidth="10" fill="none" />
                  <circle 
                    cx="80" 
                    cy="80" 
                    r="70" 
                    stroke="url(#qualityGradient)" 
                    strokeWidth="10" 
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${(workoutQuality / 10) * 439.6} 439.6`}
                    transform="rotate(-90 80 80)"
                  />
                  <defs>
                    <linearGradient id="qualityGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="50%" stopColor="#14b8a6" />
                      <stop offset="100%" stopColor="#06b6d4" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute">
                  <div className="text-5xl font-black bg-gradient-to-r from-emerald-300 to-teal-300 bg-clip-text text-transparent">
                    {workoutQuality.toFixed(1)}
                  </div>
                  <div className="text-sm text-gray-400 font-bold text-center">/ 10</div>
                </div>
              </div>
              <div className="space-y-2 text-sm text-gray-300">
                <div className="flex items-center justify-between px-4">
                  <span>Consistency</span>
                  <span className="text-emerald-300 font-bold">{consistencyRate >= 100 ? '\u2713 Excellent' : consistencyRate >= 80 ? '\u25b3 Good' : '\u2717 Build It'}</span>
                </div>
                <div className="flex items-center justify-between px-4">
                  <span>Duration</span>
                  <span className="text-emerald-300 font-bold">{avgDuration >= 40 ? '\u2713 Optimal' : avgDuration >= 25 ? '\u25b3 Fair' : '\u2717 Too Short'}</span>
                </div>
                <div className="flex items-center justify-between px-4">
                  <span>Recovery</span>
                  <span className="text-emerald-300 font-bold">{stats.restDaysTaken > 0 ? '\u2713 Balanced' : '\u2717 Need Rest'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Weekly Consistency */}
          <div className="bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 backdrop-blur-xl rounded-3xl p-8 border-2 border-violet-400/40">
            <h3 className="text-xl font-black text-white mb-6 flex items-center space-x-2">
              <Calendar className="w-6 h-6 text-violet-400" />
              <span>Weekly Consistency</span>
            </h3>
            
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-300 font-semibold">Workouts Completed</span>
                <span className="text-2xl font-black text-violet-300">{stats.totalWorkouts}/{stats.weeklyGoal}</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-4">
                <div 
                  className="h-full bg-gradient-to-r from-violet-400 to-fuchsia-500 rounded-full transition-all"
                  style={{width: `${Math.min(consistencyRate, 100)}%`}}
                ></div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between bg-white/5 rounded-xl p-3">
                <span className="text-gray-300">This Week</span>
                <span className="text-white font-bold">{stats.totalWorkouts} workouts</span>
              </div>
              <div className="flex items-center justify-between bg-white/5 rounded-xl p-3">
                <span className="text-gray-300">Best Day</span>
                <span className="text-white font-bold">Tuesday (2 workouts)</span>
              </div>
              <div className="flex items-center justify-between bg-white/5 rounded-xl p-3">
                <span className="text-gray-300">Consistency</span>
                <span className={`font-bold ${consistencyRate >= 100 ? 'text-green-400' : 'text-yellow-400'}`}>
                  {consistencyRate.toFixed(0)}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Smart Insights */}
        {insights.length > 0 && (
          <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-xl rounded-3xl p-8 border border-cyan-500/30">
            <div className="flex items-center space-x-2 mb-4">
              <Lightbulb className="w-7 h-7 text-cyan-400" />
              <h2 className="text-2xl font-black text-white">Smart Insights</h2>
            </div>
            <div className="space-y-3">
              {insights.map((insight, idx) => {
                const icons = {
                  success: { icon: CheckCircle2, color: 'from-green-500 to-emerald-500' },
                  warning: { icon: AlertCircle, color: 'from-yellow-500 to-amber-500' },
                  tip: { icon: Lightbulb, color: 'from-blue-500 to-indigo-500' },
                  alert: { icon: AlertCircle, color: 'from-red-500 to-orange-500' },
                }
                const InsightIcon = icons[insight.type].icon
                return (
                  <div key={idx} className={`bg-gradient-to-r ${icons[insight.type].color} bg-opacity-10 border border-opacity-30 rounded-xl p-4 flex items-center space-x-3`}>
                    <InsightIcon className="w-6 h-6 text-white flex-shrink-0" />
                    <p className="text-white font-medium">{insight.text}</p>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Workout Type Breakdown & Performance Progress */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Workout Type Breakdown */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center space-x-2">
              <Activity className="w-7 h-7 text-blue-400" />
              <span>Workout Balance</span>
            </h2>
            
            <div className="space-y-4">
              {workoutBreakdown.map((type) => (
                <div key={type.name}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-300 font-semibold">{type.name}</span>
                    <span className="text-white font-bold">{type.value} workouts ({type.percentage.toFixed(0)}%)</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-3">
                    <div 
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${type.percentage}%`,
                        background: type.color
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-blue-500/10 rounded-xl border border-blue-500/30">
              <p className="text-blue-300 text-sm">
                {strengthCount > cardioCount * 2 
                  ? '💡 Balance tip: Add more cardio for heart health' 
                  : cardioCount > strengthCount * 2
                  ? '💡 Balance tip: Add strength training for muscle growth'
                  : '✓ Great workout balance!'}
              </p>
            </div>
          </div>

          {/* Performance Progress */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center space-x-2">
              <TrendingUp className="w-7 h-7 text-emerald-400" />
              <span>Performance Progress</span>
            </h2>
            
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-blue-500/20 to-indigo-500/20 rounded-xl p-4 border border-blue-500/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-300 font-semibold">Squat Strength</span>
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400 font-bold">+{performanceStats.squatImprovement}%</span>
                  </div>
                </div>
                <div className="text-3xl font-black text-white">{performanceStats.squatPR} lbs</div>
                <div className="text-sm text-gray-400">Personal Record</div>
              </div>

              <div className="bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-xl p-4 border border-orange-500/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-300 font-semibold">5K Run Time</span>
                  <div className="flex items-center space-x-2">
                    <TrendingDown className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400 font-bold">{performanceStats.runImprovement}%</span>
                  </div>
                </div>
                <div className="text-3xl font-black text-white">{performanceStats.runTime}</div>
                <div className="text-sm text-gray-400">Faster than last month!</div>
              </div>

              <div className="bg-gradient-to-r from-purple-500/20 to-fuchsia-500/20 rounded-xl p-4 border border-purple-500/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-300 font-semibold">Training Volume</span>
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400 font-bold">+{performanceStats.volumeIncrease}%</span>
                  </div>
                </div>
                <div className="text-3xl font-black text-white">Great!</div>
                <div className="text-sm text-gray-400">Increased this month</div>
              </div>
            </div>
          </div>
        </div>

        {/* Recovery & Rest + Calories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recovery & Rest */}
          <div className="bg-gradient-to-br from-pink-500/10 to-rose-500/10 backdrop-blur-xl rounded-3xl p-8 border border-pink-500/30">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center space-x-2">
              <Heart className="w-7 h-7 text-pink-400" />
              <span>Recovery & Rest</span>
            </h2>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-white/5 rounded-xl p-4">
                <div className="text-gray-400 text-sm mb-1">Rest Days</div>
                <div className="text-3xl font-black text-white">{stats.restDaysTaken}</div>
                <div className="text-xs text-gray-500">This week</div>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <div className="text-gray-400 text-sm mb-1">Avg Sleep</div>
                <div className="text-3xl font-black text-white">{stats.avgSleep}h</div>
                <div className="text-xs text-gray-500">Per night</div>
              </div>
            </div>

            <div>
              <h3 className="text-white font-bold mb-3">Muscle Soreness</h3>
              <div className="space-y-2">
                {Object.entries(muscleSoreness).map(([muscle, level]) => (
                  <div key={muscle} className="flex items-center justify-between">
                    <span className="text-gray-300 capitalize">{muscle}</span>
                    <div className="flex space-x-1">
                      {[1, 2, 3, 4, 5].map((dot) => (
                        <div
                          key={dot}
                          className={`w-2 h-2 rounded-full ${
                            dot <= level 
                              ? level >= 4 ? 'bg-red-400' : level >= 2 ? 'bg-yellow-400' : 'bg-green-400'
                              : 'bg-gray-700'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 p-3 bg-pink-500/20 rounded-xl border border-pink-500/30">
              <p className="text-pink-300 text-sm">
                {stats.restDaysTaken > 0 
                  ? '✓ Good recovery balance this week!' 
                  : '⚠ Consider taking a rest day soon'}
              </p>
            </div>
          </div>

          {/* Calories Burned vs Nutrition */}
          <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 backdrop-blur-xl rounded-3xl p-8 border border-amber-500/30">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center space-x-2">
              <Flame className="w-7 h-7 text-amber-400" />
              <span>Calories Balance</span>
            </h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                <div>
                  <div className="text-gray-400 text-sm">Calories Eaten</div>
                  <div className="text-2xl font-black text-white">{caloriesEaten}</div>
                </div>
                <Coffee className="w-8 h-8 text-emerald-400" />
              </div>

              <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                <div>
                  <div className="text-gray-400 text-sm">Calories Burned</div>
                  <div className="text-2xl font-black text-white">{stats.caloriesBurned}</div>
                </div>
                <Flame className="w-8 h-8 text-orange-400" />
              </div>

              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-xl border-2 border-amber-500/40">
                <div>
                  <div className="text-gray-400 text-sm font-bold">Net Calories</div>
                  <div className="text-3xl font-black bg-gradient-to-r from-amber-300 to-orange-300 bg-clip-text text-transparent">
                    {netCalories > 0 ? '+' : ''}{netCalories}
                  </div>
                </div>
                <div className={`px-4 py-2 rounded-lg ${netCalories < 0 ? 'bg-red-500/20 text-red-300' : 'bg-green-500/20 text-green-300'} font-bold`}>
                  {netCalories < 0 ? 'Deficit' : 'Surplus'}
                </div>
              </div>
            </div>

            <div className="p-4 bg-amber-500/20 rounded-xl border border-amber-500/30">
              <p className="text-amber-300 font-bold mb-1">Post-Workout Nutrition</p>
              <p className="text-white text-sm">
                {netCalories < -500 
                  ? 'Consider a protein-rich meal for recovery' 
                  : netCalories > 500
                  ? 'Watch your intake - you\'re in surplus'
                  : 'Good balance! Maintain this for your goals'}
              </p>
            </div>
          </div>
        </div>

        {/* Exercise Library */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-black text-white flex items-center space-x-2">
                <Dumbbell className="w-8 h-8 text-indigo-400" />
                <span>Exercise Library & Suggestions</span>
              </h2>
              <p className="text-gray-400 mt-2">Quick exercises you can do today</p>
            </div>
            <button
              onClick={() => setShowExerciseLibrary(!showExerciseLibrary)}
              className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold rounded-xl transition-all transform hover:scale-105 flex items-center space-x-2"
            >
              {showExerciseLibrary ? 'Hide Library' : 'View All'}
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {exerciseLibrary.slice(0, showExerciseLibrary ? exerciseLibrary.length : 3).map((exercise) => (
              <div key={exercise.id} className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 backdrop-blur-xl rounded-2xl p-6 border border-indigo-500/30 hover:border-indigo-400/50 transition-all transform hover:scale-105">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-black text-white">{exercise.name}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    exercise.difficulty === 'beginner' ? 'bg-green-500/20 text-green-300' :
                    exercise.difficulty === 'intermediate' ? 'bg-yellow-500/20 text-yellow-300' :
                    'bg-red-500/20 text-red-300'
                  }`}>
                    {exercise.difficulty}
                  </span>
                </div>
                <div className="text-sm text-gray-400 mb-3">{exercise.category}</div>
                <div className="text-xs text-gray-500 mb-3">
                  <span className="font-semibold">Targets:</span> {exercise.muscleGroups.join(', ')}
                </div>
                <div className="text-xs text-gray-500 mb-4">
                  <span className="font-semibold">Equipment:</span> {exercise.equipment.join(', ')}
                </div>
                <button
                  onClick={() => toast.success(`Added ${exercise.name} to workout!`)}
                  className="w-full py-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold rounded-lg transition-all flex items-center justify-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add to Workout</span>
                </button>
              </div>
            ))}
          </div>

          {!showExerciseLibrary && (
            <div className="mt-4 text-center">
              <p className="text-gray-400 text-sm">Showing 3 of {exerciseLibrary.length} exercises</p>
            </div>
          )}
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
