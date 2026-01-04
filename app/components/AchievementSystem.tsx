'use client'

import { useState, useEffect } from 'react'
import { Award, Trophy, Star, Zap, Heart, Flame, Target, Crown, Medal, Sparkles, X } from 'lucide-react'
import toast from 'react-hot-toast'

interface Achievement {
  id: string
  title: string
  description: string
  icon: any
  unlocked: boolean
  unlockedAt?: Date
  progress: number
  total: number
  rarity: 'common' | 'rare' | 'epic' | 'legendary'
  category: 'habits' | 'wellness' | 'social' | 'streak'
}

export default function AchievementSystem() {
  const [achievements, setAchievements] = useState<Achievement[]>([
    {
      id: 'first-step',
      title: 'First Steps',
      description: 'Log your first habit',
      icon: Star,
      unlocked: true,
      unlockedAt: new Date(),
      progress: 1,
      total: 1,
      rarity: 'common',
      category: 'habits'
    },
    {
      id: 'week-warrior',
      title: 'Week Warrior',
      description: 'Maintain a 7-day streak',
      icon: Flame,
      unlocked: true,
      progress: 7,
      total: 7,
      rarity: 'rare',
      category: 'streak'
    },
    {
      id: 'hydration-hero',
      title: 'Hydration Hero',
      description: 'Drink 8 glasses of water for 30 days',
      icon: Sparkles,
      unlocked: false,
      progress: 12,
      total: 30,
      rarity: 'epic',
      category: 'habits'
    },
    {
      id: 'meditation-master',
      title: 'Meditation Master',
      description: 'Complete 100 meditation sessions',
      icon: Target,
      unlocked: false,
      progress: 23,
      total: 100,
      rarity: 'epic',
      category: 'wellness'
    },
    {
      id: 'community-champion',
      title: 'Community Champion',
      description: 'Help 50 community members',
      icon: Heart,
      unlocked: false,
      progress: 8,
      total: 50,
      rarity: 'rare',
      category: 'social'
    },
    {
      id: 'perfect-month',
      title: 'Perfect Month',
      description: 'Complete all habits for 30 days straight',
      icon: Crown,
      unlocked: false,
      progress: 5,
      total: 30,
      rarity: 'legendary',
      category: 'streak'
    },
    {
      id: 'early-bird',
      title: 'Early Bird',
      description: 'Sleep 8+ hours for 14 days',
      icon: Trophy,
      unlocked: false,
      progress: 6,
      total: 14,
      rarity: 'rare',
      category: 'habits'
    },
    {
      id: 'zen-warrior',
      title: 'Zen Warrior',
      description: 'Track mood for 60 consecutive days',
      icon: Medal,
      unlocked: false,
      progress: 18,
      total: 60,
      rarity: 'epic',
      category: 'wellness'
    }
  ])

  const [isOpen, setIsOpen] = useState(false)
  const [newUnlock, setNewUnlock] = useState<Achievement | null>(null)

  const rarityColors = {
    common: 'from-gray-400 to-gray-600',
    rare: 'from-blue-400 to-blue-600',
    epic: 'from-purple-400 to-fuchsia-600',
    legendary: 'from-amber-400 to-orange-600'
  }

  const rarityBorders = {
    common: 'border-gray-500',
    rare: 'border-blue-500',
    epic: 'border-purple-500',
    legendary: 'border-amber-500'
  }

  const unlockedCount = achievements.filter(a => a.unlocked).length
  const totalCount = achievements.length

  const showAchievementUnlock = (achievement: Achievement) => {
    setNewUnlock(achievement)
    toast.success(`🏆 Achievement Unlocked: ${achievement.title}!`, {
      duration: 5000,
      style: {
        background: '#1f2937',
        color: '#fff',
        border: '2px solid #fbbf24'
      }
    })
    setTimeout(() => setNewUnlock(null), 5000)
  }

  return (
    <>
      {/* Achievement Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-6 w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full shadow-2xl hover:shadow-amber-500/50 flex items-center justify-center transform hover:scale-110 transition-all duration-300 z-40 group"
      >
        <Trophy className="w-8 h-8 text-white group-hover:rotate-12 transition-transform" />
        <div className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-black border-2 border-white">
          {unlockedCount}
        </div>
      </button>

      {/* New Achievement Unlock Popup */}
      {newUnlock && (
        <div className="fixed top-24 right-6 z-50 animate-bounce">
          <div className={`bg-gradient-to-br ${rarityColors[newUnlock.rarity]} p-1 rounded-2xl shadow-2xl`}>
            <div className="bg-slate-900 rounded-xl p-6">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center">
                  <newUnlock.icon className="w-10 h-10 text-white" />
                </div>
                <div>
                  <div className="text-xs font-bold text-amber-400 mb-1">ACHIEVEMENT UNLOCKED!</div>
                  <div className="text-white font-black text-lg">{newUnlock.title}</div>
                  <div className="text-gray-300 text-sm">{newUnlock.description}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Achievements Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-3xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto border-2 border-white/10 shadow-2xl">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
                  Achievements
                </h2>
                <p className="text-gray-400 mt-2">
                  {unlockedCount} of {totalCount} unlocked ({Math.round((unlockedCount / totalCount) * 100)}%)
                </p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center transition-colors"
              >
                <X className="w-6 h-6 text-white" />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-slate-800 rounded-full h-4 mb-8 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all duration-500"
                style={{ width: `${(unlockedCount / totalCount) * 100}%` }}
              />
            </div>

            {/* Achievements Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {achievements.map((achievement) => {
                const Icon = achievement.icon
                const progressPercent = (achievement.progress / achievement.total) * 100

                return (
                  <div
                    key={achievement.id}
                    className={`relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl p-6 border-2 ${
                      achievement.unlocked ? rarityBorders[achievement.rarity] : 'border-white/10'
                    } ${
                      achievement.unlocked ? 'shadow-xl' : 'opacity-60'
                    } transform hover:scale-105 transition-all duration-300`}
                  >
                    {/* Rarity Badge */}
                    <div className={`absolute top-4 right-4 px-3 py-1 bg-gradient-to-r ${rarityColors[achievement.rarity]} rounded-full text-white text-xs font-black uppercase`}>
                      {achievement.rarity}
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className={`w-16 h-16 bg-gradient-to-br ${rarityColors[achievement.rarity]} rounded-xl flex items-center justify-center ${
                        !achievement.unlocked && 'opacity-30 grayscale'
                      }`}>
                        <Icon className="w-10 h-10 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-black text-white mb-1">{achievement.title}</h3>
                        <p className="text-gray-400 text-sm mb-3">{achievement.description}</p>
                        
                        {!achievement.unlocked && (
                          <>
                            <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                              <span>Progress</span>
                              <span>{achievement.progress} / {achievement.total}</span>
                            </div>
                            <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                              <div
                                className={`h-full bg-gradient-to-r ${rarityColors[achievement.rarity]} transition-all duration-500`}
                                style={{ width: `${progressPercent}%` }}
                              />
                            </div>
                          </>
                        )}

                        {achievement.unlocked && achievement.unlockedAt && (
                          <div className="text-xs text-emerald-400 font-bold">
                            ✓ Unlocked {new Date(achievement.unlockedAt).toLocaleDateString()}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
