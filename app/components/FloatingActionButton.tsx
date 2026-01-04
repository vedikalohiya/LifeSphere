'use client'

import { useState } from 'react'
import { Plus, Heart, Brain, Users, BarChart3, Zap, X, Calendar, MessageCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

export default function FloatingActionButton() {
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()

  const actions = [
    { icon: Heart, label: 'Log Habit', action: () => router.push('/dashboard/habits'), color: 'from-cyan-500 to-blue-600' },
    { icon: Brain, label: 'Track Mood', action: () => router.push('/dashboard/wellness'), color: 'from-violet-500 to-purple-600' },
    { icon: Calendar, label: 'Quick Log', action: () => toast.success('Quick log opened!'), color: 'from-emerald-500 to-teal-600' },
    { icon: MessageCircle, label: 'Post Update', action: () => router.push('/dashboard/community'), color: 'from-fuchsia-500 to-pink-600' },
  ]

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Action Buttons */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 space-y-3 mb-2">
          {actions.map((action, index) => {
            const Icon = action.icon
            return (
              <div
                key={index}
                className="flex items-center space-x-3 animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <span className="bg-slate-900 text-white px-4 py-2 rounded-xl font-bold text-sm shadow-xl whitespace-nowrap">
                  {action.label}
                </span>
                <button
                  onClick={() => {
                    action.action()
                    setIsOpen(false)
                  }}
                  className={`w-14 h-14 bg-gradient-to-br ${action.color} rounded-full shadow-2xl flex items-center justify-center transform hover:scale-110 transition-all duration-300`}
                >
                  <Icon className="w-7 h-7 text-white" />
                </button>
              </div>
            )
          })}
        </div>
      )}

      {/* Main FAB */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 bg-gradient-to-br from-cyan-500 via-blue-600 to-violet-600 rounded-full shadow-2xl hover:shadow-cyan-500/50 flex items-center justify-center transform hover:scale-110 transition-all duration-300 ${
          isOpen ? 'rotate-45' : ''
        }`}
      >
        {isOpen ? (
          <X className="w-8 h-8 text-white" />
        ) : (
          <Plus className="w-8 h-8 text-white" />
        )}
      </button>
    </div>
  )
}
