'use client'

import { useState, useEffect } from 'react'
import { Target, Zap, Heart, Brain, Sparkles, Trophy, Clock, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'

interface Challenge {
  id: string
  title: string
  description: string
  icon: any
  xp: number
  completed: boolean
  category: 'habits' | 'wellness' | 'social'
  difficulty: 'easy' | 'medium' | 'hard'
}

export default function DailyChallenges() {
  const [challenges, setChallenges] = useState<Challenge[]>([
    {
      id: 'drink-water',
      title: 'Hydration Goal',
      description: 'Drink 8 glasses of water today',
      icon: Sparkles,
      xp: 50,
      completed: false,
      category: 'habits',
      difficulty: 'easy'
    },
    {
      id: 'meditation',
      title: 'Mindful Moments',
      description: 'Meditate for 10 minutes',
      icon: Brain,
      xp: 100,
      completed: false,
      category: 'wellness',
      difficulty: 'medium'
    },
    {
      id: 'help-community',
      title: 'Support Others',
      description: 'Comment on 3 community posts',
      icon: Heart,
      xp: 75,
      completed: true,
      category: 'social',
      difficulty: 'easy'
    },
    {
      id: 'perfect-day',
      title: 'Perfect Day',
      description: 'Complete all your daily habits',
      icon: Trophy,
      xp: 200,
      completed: false,
      category: 'habits',
      difficulty: 'hard'
    }
  ])

  const [totalXP, setTotalXP] = useState(2450)
  const [level, setLevel] = useState(5)
  const [xpToNextLevel, setXpToNextLevel] = useState(500)

  const difficultyColors = {
    easy: 'from-emerald-500 to-teal-600',
    medium: 'from-blue-500 to-indigo-600',
    hard: 'from-purple-500 to-fuchsia-600'
  }

  const completeChallenge = (challengeId: string) => {
    setChallenges(prev =>
      prev.map(c =>
        c.id === challengeId ? { ...c, completed: true } : c
      )
    )
    const challenge = challenges.find(c => c.id === challengeId)
    if (challenge) {
      setTotalXP(prev => prev + challenge.xp)
      toast.success(`🎯 Challenge completed! +${challenge.xp} XP`, {
        icon: '⚡',
        style: {
          background: '#1f2937',
          color: '#fff'
        }
      })
    }
  }

  const completedCount = challenges.filter(c => c.completed).length
  const totalChallenges = challenges.length

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-3xl p-8 border-2 border-white/10 shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-400">
            Daily Challenges
          </h2>
          <p className="text-gray-400 mt-1">
            {completedCount} of {totalChallenges} completed
          </p>
        </div>
        <div className="text-center">
          <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
            LVL {level}
          </div>
          <div className="text-sm text-gray-400">{totalXP} XP</div>
        </div>
      </div>

      {/* XP Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-sm text-gray-400 mb-2">
          <span>Level {level}</span>
          <span>{totalXP % xpToNextLevel} / {xpToNextLevel} XP</span>
          <span>Level {level + 1}</span>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 transition-all duration-500"
            style={{ width: `${((totalXP % xpToNextLevel) / xpToNextLevel) * 100}%` }}
          />
        </div>
      </div>

      {/* Time Remaining */}
      <div className="flex items-center space-x-2 text-amber-400 bg-amber-500/10 px-4 py-2 rounded-xl mb-6">
        <Clock className="w-5 h-5" />
        <span className="font-bold">Resets in 18h 24m</span>
      </div>

      {/* Challenges List */}
      <div className="space-y-4">
        {challenges.map((challenge) => {
          const Icon = challenge.icon
          return (
            <div
              key={challenge.id}
              className={`relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl p-6 border-2 ${
                challenge.completed ? 'border-emerald-500/50' : 'border-white/10'
              } transform hover:scale-105 transition-all duration-300`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 flex-1">
                  <div className={`w-14 h-14 bg-gradient-to-br ${difficultyColors[challenge.difficulty]} rounded-xl flex items-center justify-center ${
                    challenge.completed && 'opacity-50 grayscale'
                  }`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className={`text-xl font-bold ${challenge.completed ? 'text-gray-400 line-through' : 'text-white'}`}>
                        {challenge.title}
                      </h3>
                      <span className={`px-2 py-0.5 bg-gradient-to-r ${difficultyColors[challenge.difficulty]} rounded-full text-white text-xs font-black uppercase`}>
                        {challenge.difficulty}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm">{challenge.description}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <div className="text-2xl font-black text-amber-400">+{challenge.xp}</div>
                    <div className="text-xs text-gray-500">XP</div>
                  </div>
                  {challenge.completed ? (
                    <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center">
                      <CheckCircle className="w-8 h-8 text-white" />
                    </div>
                  ) : (
                    <button
                      onClick={() => completeChallenge(challenge.id)}
                      className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-violet-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-cyan-500/50 transform hover:scale-110 transition-all duration-300"
                    >
                      Complete
                    </button>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
