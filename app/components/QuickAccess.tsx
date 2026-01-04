'use client'

import { useState, useEffect } from 'react'
import { Search, TrendingUp, Heart, Brain, Users, BarChart3, Settings as SettingsIcon } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function QuickAccess() {
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const router = useRouter()

  const menuItems = [
    { name: 'Habits Tracker', path: '/dashboard/habits', icon: Heart, color: 'text-blue-600', description: 'Log daily habits and track streaks' },
    { name: 'Wellness Check', path: '/dashboard/wellness', icon: Brain, color: 'text-green-600', description: 'Mood journal and meditation' },
    { name: 'Community', path: '/dashboard/community', icon: Users, color: 'text-purple-600', description: 'Connect with supportive peers' },
    { name: 'Insights & Analytics', path: '/dashboard/insights', icon: BarChart3, color: 'text-orange-600', description: 'View progress charts and AI insights' },
    { name: 'Settings', path: '/dashboard/settings', icon: SettingsIcon, color: 'text-gray-600', description: 'Manage preferences and account' },
    { name: 'Dashboard', path: '/dashboard', icon: TrendingUp, color: 'text-indigo-600', description: 'Overview of your journey' },
  ]

  const filteredItems = menuItems.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        setIsOpen(true)
      }
      if (e.key === 'Escape') {
        setIsOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [])

  const handleNavigate = (path: string) => {
    router.push(path)
    setIsOpen(false)
    setSearchQuery('')
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-center pt-20 px-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden">
        {/* Search Input */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center space-x-3 px-4 py-3 bg-gray-50 rounded-lg">
            <Search className="w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Quick search... (Ctrl+K)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              className="flex-1 bg-transparent outline-none text-gray-900 placeholder-gray-400"
            />
            <kbd className="px-2 py-1 bg-gray-200 rounded text-xs text-gray-600">ESC</kbd>
          </div>
        </div>

        {/* Results */}
        <div className="max-h-96 overflow-y-auto p-2">
          {filteredItems.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <Search className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p>No results found</p>
            </div>
          ) : (
            <div className="space-y-1">
              {filteredItems.map((item, index) => {
                const Icon = item.icon
                return (
                  <button
                    key={index}
                    onClick={() => handleNavigate(item.path)}
                    className="w-full flex items-center space-x-4 p-4 hover:bg-gray-50 rounded-lg transition text-left"
                  >
                    <div className={`w-10 h-10 ${item.color.replace('text-', 'bg-').replace('600', '100')} rounded-lg flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 ${item.color}`} />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{item.name}</div>
                      <div className="text-sm text-gray-500">{item.description}</div>
                    </div>
                    <div className="text-gray-400">→</div>
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-3 bg-gray-50 text-center text-xs text-gray-500">
          Press <kbd className="px-2 py-0.5 bg-white border border-gray-300 rounded mx-1">↑</kbd> 
          <kbd className="px-2 py-0.5 bg-white border border-gray-300 rounded mx-1">↓</kbd> to navigate, 
          <kbd className="px-2 py-0.5 bg-white border border-gray-300 rounded mx-1">Enter</kbd> to select
        </div>
      </div>
    </div>
  )
}
