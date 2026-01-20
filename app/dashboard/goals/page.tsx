'use client'

import { useState } from 'react'
import { Target, Award, CheckCircle, TrendingUp, Clock, Flag, Trophy, Rocket, Calendar, Star } from 'lucide-react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface Goal {
  id: string
  title: string
  category: string
  progress: number
  targetValue: number
  currentValue: number
  unit: string
  deadline?: string
  priority: 'low' | 'medium' | 'high'
}

interface Milestone {
  id: string
  goalId: string
  title: string
  completed: boolean
  dueDate?: string
}

export default function GoalsPage() {
  const [goals] = useState<Goal[]>([
    { id: '1', title: 'Run 5K Marathon', category: 'Fitness', progress: 68, targetValue: 5, currentValue: 3.4, unit: 'km', deadline: '2026-03-15', priority: 'high' },
    { id: '2', title: 'Save $10,000', category: 'Finance', progress: 45, targetValue: 10000, currentValue: 4500, unit: '$', deadline: '2026-12-31', priority: 'high' },
    { id: '3', title: 'Read 24 Books', category: 'Personal', progress: 33, targetValue: 24, currentValue: 8, unit: 'books', deadline: '2026-12-31', priority: 'medium' },
    { id: '4', title: 'Lose 10kg Weight', category: 'Health', progress: 60, targetValue: 10, currentValue: 6, unit: 'kg', priority: 'high' },
  ])

  const [milestones] = useState<Milestone[]>([
    { id: '1', goalId: '1', title: 'Run first 1km non-stop', completed: true },
    { id: '2', goalId: '1', title: 'Complete 3km run', completed: true },
    { id: '3', goalId: '1', title: 'Run 5km under 35 mins', completed: false, dueDate: '2026-03-15' },
    { id: '4', goalId: '2', title: 'Save first $1000', completed: true },
    { id: '5', goalId: '2', title: 'Reach $5000 savings', completed: false, dueDate: '2026-06-30' },
  ])

  const weeklyProgress = [
    { week: 'Week 1', completed: 3, total: 8 },
    { week: 'Week 2', completed: 5, total: 8 },
    { week: 'Week 3', completed: 2, total: 8 },
    { week: 'Week 4', completed: 6, total: 8 },
  ]

  const goalStats = {
    totalGoals: 12,
    completedGoals: 3,
    inProgressGoals: 4,
    overallProgress: 52,
    activeStreak: 15,
    milestonesCompleted: 18,
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 p-4 md:p-6 space-y-6 md:space-y-8">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-indigo-500/20 to-transparent rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 right-1/4 w-[800px] h-[800px] bg-gradient-to-tl from-purple-500/20 to-transparent rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="relative z-10 space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600 rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-2xl border border-white/10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-2">Goals & Achievements 🎯</h1>
              <p className="text-indigo-100 text-sm md:text-base lg:text-lg">Set targets, track progress, achieve your dreams</p>
            </div>
            <div className="text-right">
              <div className="text-5xl font-black text-white">{goalStats.activeStreak}</div>
              <div className="text-indigo-200 font-bold">Day Streak 🔥</div>
            </div>
          </div>
        </div>

        {/* Goals Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 backdrop-blur-xl rounded-2xl p-6 border border-blue-500/30">
            <Target className="w-10 h-10 text-blue-400 mb-4" />
            <div className="text-sm text-gray-400 mb-2">Active Goals</div>
            <div className="text-4xl font-black text-white mb-2">{goalStats.inProgressGoals}</div>
            <div className="text-blue-400 font-bold">of {goalStats.totalGoals} total</div>
          </div>

          <div className="bg-gradient-to-br from-purple-500/10 to-fuchsia-500/10 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/30">
            <TrendingUp className="w-10 h-10 text-purple-400 mb-4" />
            <div className="text-sm text-gray-400 mb-2">Overall Progress</div>
            <div className="text-4xl font-black text-white mb-2">{goalStats.overallProgress}%</div>
            <div className="text-purple-400 font-bold">Average completion</div>
          </div>

          <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 backdrop-blur-xl rounded-2xl p-6 border border-amber-500/30">
            <Trophy className="w-10 h-10 text-amber-400 mb-4" />
            <div className="text-sm text-gray-400 mb-2">Milestones</div>
            <div className="text-4xl font-black text-white mb-2">{goalStats.milestonesCompleted}</div>
            <div className="text-amber-400 font-bold">Achievements unlocked</div>
          </div>
        </div>

        {/* Active Goals */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
          <h2 className="text-3xl font-black text-white mb-6">Active Goals</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {goals.map((goal) => {
              const priorityColor = {
                high: 'from-red-500/20 to-orange-500/20 border-red-500/30',
                medium: 'from-yellow-500/20 to-amber-500/20 border-yellow-500/30',
                low: 'from-blue-500/20 to-cyan-500/20 border-blue-500/30'
              }
              
              return (
                <div key={goal.id} className={`bg-gradient-to-br ${priorityColor[goal.priority]} rounded-2xl p-6 border transform hover:scale-105 transition-all duration-300`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <Flag className="w-8 h-8 text-indigo-400" />
                      <div>
                        <h3 className="text-xl font-bold text-white">{goal.title}</h3>
                        <p className="text-gray-400">{goal.category}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-400">Progress</span>
                      <span className="text-indigo-400 font-bold">{goal.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-3">
                      <div 
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
                        style={{width: `${goal.progress}%`}}
                      ></div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="text-gray-400">
                      {goal.currentValue}{goal.unit} of {goal.targetValue}{goal.unit}
                    </div>
                    {goal.deadline && (
                      <div className="text-amber-400 font-bold flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {goal.deadline}
                      </div>
                    )}
                  </div>

                  <button className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                    Track Progress
                  </button>
                </div>
              )
            })}
          </div>
        </div>

        {/* Milestones */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
          <h2 className="text-3xl font-black text-white mb-6">Key Milestones</h2>
          <div className="space-y-4">
            {milestones.map((milestone) => (
              <div key={milestone.id} className={`bg-gradient-to-r ${milestone.completed ? 'from-green-500/20 to-emerald-500/20 border-green-500/30' : 'from-indigo-500/10 to-purple-500/10 border-indigo-500/20'} rounded-xl p-4 border flex items-center justify-between`}>
                <div className="flex items-center space-x-4">
                  {milestone.completed ? (
                    <CheckCircle className="w-8 h-8 text-green-400" />
                  ) : (
                    <Clock className="w-8 h-8 text-indigo-400" />
                  )}
                  <div>
                    <h3 className="text-lg font-bold text-white">{milestone.title}</h3>
                    {milestone.dueDate && !milestone.completed && (
                      <p className="text-gray-400 text-sm flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        Due: {milestone.dueDate}
                      </p>
                    )}
                    {milestone.completed && (
                      <p className="text-green-400 text-sm font-bold">✓ Completed</p>
                    )}
                  </div>
                </div>
                {!milestone.completed && (
                  <button className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                    Complete
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Goal Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Weekly Progress */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-6">Weekly Goal Completion</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={weeklyProgress}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="week" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px' }} />
                <Bar dataKey="completed" fill="url(#colorCompleted)" radius={[8, 8, 0, 0]} />
                <defs>
                  <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity={1} />
                    <stop offset="100%" stopColor="#a855f7" stopOpacity={1} />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Achievements */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-6">Recent Achievements</h2>
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-xl p-4 border border-amber-500/30 flex items-center space-x-4">
                <Trophy className="w-10 h-10 text-amber-400" />
                <div>
                  <h3 className="text-lg font-bold text-white">5K Runner</h3>
                  <p className="text-gray-400 text-sm">Completed 3km milestone • Dec 2025</p>
                </div>
              </div>
              <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-xl p-4 border border-blue-500/30 flex items-center space-x-4">
                <Rocket className="w-10 h-10 text-blue-400" />
                <div>
                  <h3 className="text-lg font-bold text-white">Savings Champion</h3>
                  <p className="text-gray-400 text-sm">Saved first $1000 • Nov 2025</p>
                </div>
              </div>
              <div className="bg-gradient-to-r from-purple-500/20 to-fuchsia-500/20 rounded-xl p-4 border border-purple-500/30 flex items-center space-x-4">
                <Star className="w-10 h-10 text-purple-400" />
                <div>
                  <h3 className="text-lg font-bold text-white">Book Lover</h3>
                  <p className="text-gray-400 text-sm">Read 5 books this year • Oct 2025</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
