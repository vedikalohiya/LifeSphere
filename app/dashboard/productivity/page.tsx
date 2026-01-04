'use client'

import { useState, useEffect } from 'react'
import { Clock, CheckCircle, Circle, Play, Pause, RotateCcw, Target, Calendar, TrendingUp, ListTodo, Timer } from 'lucide-react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface Task {
  id: string
  title: string
  completed: boolean
  priority: 'high' | 'medium' | 'low'
  estimatedTime: number
  category: string
}

export default function ProductivityPage() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: 'Complete project proposal', completed: false, priority: 'high', estimatedTime: 120, category: 'Work' },
    { id: '2', title: 'Review code pull requests', completed: true, priority: 'medium', estimatedTime: 45, category: 'Work' },
    { id: '3', title: 'Workout session', completed: true, priority: 'medium', estimatedTime: 60, category: 'Health' },
    { id: '4', title: 'Plan weekly meals', completed: false, priority: 'low', estimatedTime: 30, category: 'Personal' },
    { id: '5', title: 'Finish online course module', completed: false, priority: 'high', estimatedTime: 90, category: 'Learning' },
  ])

  const [pomodoroTime, setPomodoroTime] = useState(25 * 60) // 25 minutes in seconds
  const [isRunning, setIsRunning] = useState(false)
  const [pomodoroMode, setPomodoroMode] = useState<'work' | 'break'>('work')

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isRunning && pomodoroTime > 0) {
      interval = setInterval(() => {
        setPomodoroTime((time) => time - 1)
      }, 1000)
    } else if (pomodoroTime === 0) {
      setIsRunning(false)
      // Auto switch mode
      if (pomodoroMode === 'work') {
        setPomodoroMode('break')
        setPomodoroTime(5 * 60)
      } else {
        setPomodoroMode('work')
        setPomodoroTime(25 * 60)
      }
    }
    return () => clearInterval(interval)
  }, [isRunning, pomodoroTime, pomodoroMode])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const weeklyProductivity = [
    { day: 'Mon', tasks: 8, hours: 6.5 },
    { day: 'Tue', tasks: 12, hours: 7.2 },
    { day: 'Wed', tasks: 10, hours: 6.8 },
    { day: 'Thu', tasks: 15, hours: 8.1 },
    { day: 'Fri', tasks: 11, hours: 7.5 },
    { day: 'Sat', tasks: 6, hours: 4.2 },
    { day: 'Sun', tasks: 4, hours: 3.0 },
  ]

  const productivityStats = {
    tasksCompleted: 47,
    focusHours: 43.3,
    pomodorosSessions: 32,
    productivityScore: 87,
  }

  const completedTasks = tasks.filter(t => t.completed).length
  const totalTasks = tasks.length
  const completionRate = (completedTasks / totalTasks) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-violet-950 to-slate-950 p-4 md:p-6 space-y-6 md:space-y-8">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-0 right-1/3 w-[600px] h-[600px] bg-gradient-to-br from-violet-500/20 to-transparent rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 left-1/3 w-[800px] h-[800px] bg-gradient-to-tl from-fuchsia-500/20 to-transparent rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="relative z-10 space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-2xl border border-white/10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-2">Productivity Hub ⚡</h1>
              <p className="text-violet-100 text-sm md:text-base lg:text-lg">Manage tasks, track time, maximize efficiency</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-black text-white">{productivityStats.productivityScore}%</div>
              <div className="text-violet-200 font-bold">Productivity Score</div>
            </div>
          </div>
        </div>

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
          {/* Pomodoro Timer */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
            <h2 className="text-3xl font-black text-white mb-6">Pomodoro Timer</h2>
            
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
                    strokeDashoffset={`${2 * Math.PI * 120 * (1 - (pomodoroMode === 'work' ? pomodoroTime / (25 * 60) : pomodoroTime / (5 * 60)))}`}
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

            <div className="flex items-center justify-center space-x-4">
              <button
                onClick={() => setIsRunning(!isRunning)}
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white font-bold rounded-2xl hover:shadow-lg transform hover:scale-110 transition-all duration-300 flex items-center space-x-2"
              >
                {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                <span>{isRunning ? 'Pause' : 'Start'}</span>
              </button>
              <button
                onClick={() => {
                  setIsRunning(false)
                  setPomodoroTime(pomodoroMode === 'work' ? 25 * 60 : 5 * 60)
                }}
                className="px-8 py-4 bg-slate-700 text-white font-bold rounded-2xl hover:bg-slate-600 transition-all duration-300 flex items-center space-x-2"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Task List */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-black text-white">Today's Tasks</h2>
              <div className="text-right">
                <div className="text-3xl font-black text-purple-400">{completedTasks}/{totalTasks}</div>
                <div className="text-sm text-gray-400">completed</div>
              </div>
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
              {tasks.map((task) => (
                <div
                  key={task.id}
                  onClick={() => toggleTask(task.id)}
                  className={`p-4 rounded-xl border cursor-pointer transform hover:scale-105 transition-all duration-300 ${
                    task.completed
                      ? 'bg-emerald-500/10 border-emerald-500/30'
                      : task.priority === 'high'
                      ? 'bg-red-500/10 border-red-500/30'
                      : task.priority === 'medium'
                      ? 'bg-amber-500/10 border-amber-500/30'
                      : 'bg-blue-500/10 border-blue-500/30'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    {task.completed ? (
                      <CheckCircle className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-6 h-6 text-gray-400 flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <h3 className={`text-lg font-bold ${task.completed ? 'text-gray-500 line-through' : 'text-white'}`}>
                        {task.title}
                      </h3>
                      <div className="flex items-center space-x-3 mt-2">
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
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Productivity Analytics */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
          <h2 className="text-3xl font-black text-white mb-6">Weekly Productivity</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyProductivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="day" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px' }} />
              <Bar dataKey="tasks" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
