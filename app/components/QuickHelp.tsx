'use client'

import { useState } from 'react'
import { HelpCircle, X, Keyboard, Lightbulb, Book } from 'lucide-react'

export default function QuickHelp() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<'shortcuts' | 'tips' | 'guide'>('tips')

  const shortcuts = [
    { key: 'Ctrl + K', action: 'Quick search' },
    { key: 'Ctrl + H', action: 'Go to Habits' },
    { key: 'Ctrl + W', action: 'Go to Wellness' },
    { key: 'Ctrl + C', action: 'Go to Community' },
    { key: 'Ctrl + I', action: 'Go to Insights' },
    { key: 'Esc', action: 'Close dialogs' },
  ]

  const tips = [
    "💡 Click on dashboard cards to navigate to detailed pages",
    "📊 Charts update automatically as you log new data",
    "🔄 Swipe left/right on mobile to switch between rooms",
    "💾 All data saves automatically - no need to click save buttons",
    "🌙 Enable dark mode in Settings for night-time use",
    "📱 The app works offline and syncs when you're back online",
    "🎯 Set realistic goals - you can always adjust them later",
    "📝 Journal entries are private and never shared",
  ]

  const guides = [
    {
      title: "Getting Started",
      content: "Complete your profile in Settings, then explore each section at your own pace."
    },
    {
      title: "Building Habits",
      content: "Start with 1-2 habits. Add more as you build momentum. Consistency > Perfection."
    },
    {
      title: "Using Wellness Tools",
      content: "Check in daily with your mood. Use the meditation timer when feeling stressed."
    },
    {
      title: "Community Guidelines",
      content: "Be kind, supportive, and respectful. Anonymous posting is available for privacy."
    },
  ]

  return (
    <>
      {/* Help Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-full shadow-lg hover:shadow-xl transition flex items-center justify-center z-40"
        title="Help & Tips"
      >
        <HelpCircle className="w-6 h-6" />
      </button>

      {/* Help Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden flex flex-col">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-green-600 p-6 text-white">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Quick Help</h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-white/20 rounded-lg transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-200">
              <button
                onClick={() => setActiveTab('tips')}
                className={`flex-1 px-6 py-3 font-medium transition ${
                  activeTab === 'tips'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <div className="flex items-center justify-center space-x-2">
                  <Lightbulb className="w-4 h-4" />
                  <span>Quick Tips</span>
                </div>
              </button>
              <button
                onClick={() => setActiveTab('shortcuts')}
                className={`flex-1 px-6 py-3 font-medium transition ${
                  activeTab === 'shortcuts'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <div className="flex items-center justify-center space-x-2">
                  <Keyboard className="w-4 h-4" />
                  <span>Shortcuts</span>
                </div>
              </button>
              <button
                onClick={() => setActiveTab('guide')}
                className={`flex-1 px-6 py-3 font-medium transition ${
                  activeTab === 'guide'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <div className="flex items-center justify-center space-x-2">
                  <Book className="w-4 h-4" />
                  <span>Guides</span>
                </div>
              </button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto flex-1">
              {activeTab === 'tips' && (
                <div className="space-y-3">
                  {tips.map((tip, index) => (
                    <div
                      key={index}
                      className="p-4 bg-blue-50 rounded-lg border border-blue-200"
                    >
                      <p className="text-gray-700">{tip}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'shortcuts' && (
                <div className="space-y-3">
                  {shortcuts.map((shortcut, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200"
                    >
                      <span className="text-gray-700">{shortcut.action}</span>
                      <kbd className="px-3 py-1 bg-white border border-gray-300 rounded text-sm font-mono text-gray-900 shadow-sm">
                        {shortcut.key}
                      </kbd>
                    </div>
                  ))}
                  <p className="text-xs text-gray-500 text-center mt-4">
                    Note: Keyboard shortcuts work on desktop only
                  </p>
                </div>
              )}

              {activeTab === 'guide' && (
                <div className="space-y-4">
                  {guides.map((guide, index) => (
                    <div
                      key={index}
                      className="p-4 bg-green-50 rounded-lg border border-green-200"
                    >
                      <h3 className="font-semibold text-green-900 mb-2">{guide.title}</h3>
                      <p className="text-sm text-green-800">{guide.content}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-gray-200 p-4 bg-gray-50">
              <p className="text-sm text-center text-gray-600">
                Need more help? Contact support or restart the tutorial in Settings
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
