'use client'

import { useState } from 'react'
import { Palette, Check } from 'lucide-react'

export default function ThemeCustomizer() {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedTheme, setSelectedTheme] = useState('default')

  const themes = [
    { id: 'default', name: 'Ocean Breeze', gradient: 'from-cyan-500 via-blue-600 to-violet-600', bg: 'from-slate-950 to-indigo-950' },
    { id: 'sunset', name: 'Sunset Glow', gradient: 'from-orange-500 via-pink-600 to-purple-600', bg: 'from-slate-950 to-orange-950' },
    { id: 'forest', name: 'Forest Green', gradient: 'from-emerald-500 via-teal-600 to-cyan-600', bg: 'from-slate-950 to-emerald-950' },
    { id: 'midnight', name: 'Midnight Purple', gradient: 'from-violet-500 via-purple-600 to-fuchsia-600', bg: 'from-slate-950 to-purple-950' },
    { id: 'cherry', name: 'Cherry Blossom', gradient: 'from-pink-500 via-rose-600 to-red-600', bg: 'from-slate-950 to-pink-950' },
    { id: 'gold', name: 'Golden Hour', gradient: 'from-amber-500 via-yellow-600 to-orange-600', bg: 'from-slate-950 to-amber-950' },
  ]

  const applyTheme = (themeId: string) => {
    setSelectedTheme(themeId)
    // Here you would apply the theme globally
    localStorage.setItem('theme', themeId)
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-44 right-6 w-16 h-16 bg-gradient-to-br from-fuchsia-500 to-pink-600 rounded-full shadow-2xl hover:shadow-fuchsia-500/50 flex items-center justify-center transform hover:scale-110 transition-all duration-300 z-40 group"
      >
        <Palette className="w-8 h-8 text-white group-hover:rotate-12 transition-transform" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-3xl p-8 max-w-2xl w-full border-2 border-white/10 shadow-2xl">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-pink-500">
                Theme Customizer
              </h2>
              <button
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {themes.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => applyTheme(theme.id)}
                  className={`relative group`}
                >
                  <div className={`h-32 rounded-2xl bg-gradient-to-br ${theme.gradient} p-1 ${
                    selectedTheme === theme.id ? 'ring-4 ring-white/50' : ''
                  } transform hover:scale-105 transition-all duration-300`}>
                    <div className={`h-full rounded-xl bg-gradient-to-br ${theme.bg} flex items-center justify-center`}>
                      {selectedTheme === theme.id && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl">
                            <Check className="w-8 h-8 text-slate-900" />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <p className="text-white font-bold mt-3 text-center">{theme.name}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
