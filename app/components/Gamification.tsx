'use client'

import { useState, useEffect } from 'react'
import { Trophy, Award, Star, Zap, Target, TrendingUp, X } from 'lucide-react'
import toast from 'react-hot-toast'

interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  unlocked: boolean
  unlockedAt?: string
  progress?: number
  maxProgress?: number
}

export default function Gamification() {
  const [level, setLevel] = useState(5)
  const [xp, setXp] = useState(450)
  const [xpToNextLevel, setXpToNextLevel] = useState(500)
  const [showAchievements, setShowAchievements] = useState(false)
  const [achievements, setAchievements] = useState<Achievement[]>([
    { id: '1', name: 'First Steps', description: 'Complete your first habit log', icon: '🎯', unlocked: true, unlockedAt: '2 days ago' },
    { id: '2', name: 'Week Warrior', description: 'Maintain a 7-day streak', icon: '🔥', unlocked: true, unlockedAt: '1 day ago' },
    { id: '3', name: 'Wellness Champion', description: 'Log mood for 14 days', icon: '🧘', unlocked: false, progress: 9, maxProgress: 14 },
    { id: '4', name: 'Community Hero', description: 'Post 10 supportive messages', icon: '💬', unlocked: false, progress: 6, maxProgress: 10 },
    { id: '5', name: 'Early Bird', description: 'Log habits before 8 AM 5 times', icon: '🌅', unlocked: false, progress: 2, maxProgress: 5 },
    { id: '6', name: 'Meditation Master', description: 'Complete 30 meditation sessions', icon: '🧠', unlocked: false, progress: 12, maxProgress: 30 },
    { id: '7', name: 'Streak Legend', description: 'Achieve a 30-day streak', icon: '⚡', unlocked: false, progress: 5, maxProgress: 30 },
    { id: '8', name: 'Water Warrior', description: 'Hit water goal for 20 days', icon: '💧', unlocked: false, progress: 15, maxProgress: 20 },
  ])

  const xpPercentage = (xp / xpToNextLevel) * 100

  const checkAchievements = () => {
    // Simulate achievement unlock
    const unlockedAchievements = achievements.filter(a => !a.unlocked && a.progress === a.maxProgress)
    if (unlockedAchievements.length > 0) {
      unlockedAchievements.forEach(achievement => {
        toast.success(
          <div className="flex items-center space-x-3">
            <span className="text-3xl">{achievement.icon}</span>
            <div>
              <div className="font-semibold">Achievement Unlocked!</div>
              <div className="text-sm">{achievement.name}</div>
            </div>
          </div>,
          { duration: 5000 }
        )
      })
    }
  }

  useEffect(() => {
    checkAchievements()
  }, [])

  return (
    <>
      {/* Level & XP Bar */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl shadow-lg p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <Trophy className="w-8 h-8" />
            </div>
            <div>
              <div className="text-sm opacity-90">Your Level</div>
              <div className="text-3xl font-bold">Level {level}</div>
            </div>
          </div>
          <button
            onClick={() => setShowAchievements(true)}
            className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition flex items-center space-x-2"
          >
            <Award className="w-5 h-5" />
            <span>Achievements</span>
          </button>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span>{xp} XP</span>
            <span>{xpToNextLevel} XP</span>
          </div>
          <div className="h-3 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full transition-all duration-500"
              style={{ width: `${xpPercentage}%` }}
            />
          </div>
          <div className="text-sm text-center opacity-90">
            {xpToNextLevel - xp} XP to Level {level + 1}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mt-4">
          <div className="bg-white/10 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold">{achievements.filter(a => a.unlocked).length}</div>
            <div className="text-xs opacity-75">Unlocked</div>
          </div>
          <div className="bg-white/10 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold">5</div>
            <div className="text-xs opacity-75">Day Streak</div>
          </div>
          <div className="bg-white/10 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold">89%</div>
            <div className="text-xs opacity-75">Completion</div>
          </div>
        </div>
      </div>

      {/* Achievements Modal */}
      {showAchievements && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[80vh] overflow-hidden">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Trophy className="w-8 h-8" />
                  <div>
                    <h2 className="text-2xl font-bold">Achievements</h2>
                    <p className="text-sm opacity-90">{achievements.filter(a => a.unlocked).length} / {achievements.length} Unlocked</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowAchievements(false)}
                  className="p-2 hover:bg-white/20 rounded-lg transition"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="p-6 overflow-y-auto max-h-[calc(80vh-120px)]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {achievements.map((achievement) => (
                  <div
                    key={achievement.id}
                    className={`p-4 rounded-xl border-2 transition ${
                      achievement.unlocked
                        ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-300'
                        : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`text-4xl ${!achievement.unlocked && 'grayscale opacity-50'}`}>
                        {achievement.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-gray-900">{achievement.name}</h3>
                            <p className="text-sm text-gray-600 mt-1">{achievement.description}</p>
                          </div>
                          {achievement.unlocked && (
                            <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                          )}
                        </div>

                        {achievement.unlocked ? (
                          <div className="mt-2 text-xs text-green-600 font-medium">
                            Unlocked {achievement.unlockedAt}
                          </div>
                        ) : achievement.progress !== undefined && achievement.maxProgress !== undefined ? (
                          <div className="mt-3">
                            <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                              <span>Progress</span>
                              <span>{achievement.progress} / {achievement.maxProgress}</span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all"
                                style={{ width: `${(achievement.progress / achievement.maxProgress) * 100}%` }}
                              />
                            </div>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
