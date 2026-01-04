'use client'

import { useState } from 'react'
import { Menu, X, Settings, LogOut, Sparkles } from 'lucide-react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

export default function MobileHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem('token')
    toast.success('Logged out successfully')
    router.push('/login')
  }

  return (
    <>
      <header className="md:hidden sticky top-0 bg-white border-b border-gray-200 z-30 px-4 py-3">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              LifeSphere
            </h1>
          </div>
          
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40 pt-16" onClick={() => setMenuOpen(false)}>
          <div className="bg-white rounded-t-2xl p-6 space-y-4 animate-slide-up" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => {
                router.push('/dashboard/domains')
                setMenuOpen(false)
              }}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-left transform hover:scale-105 transition-all duration-300 shadow-lg"
            >
              <div className="flex items-center space-x-4">
                <Sparkles className="w-8 h-8 text-white" />
                <div>
                  <h3 className="text-white font-bold text-xl mb-1">Explore Domains</h3>
                  <p className="text-blue-100 text-sm">Nutrition, Fitness, Finance & More</p>
                </div>
              </div>
            </button>

            <button
              onClick={() => {
                router.push('/dashboard/settings')
                setMenuOpen(false)
              }}
              className="w-full flex items-center space-x-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition text-left"
            >
              <Settings className="w-5 h-5 text-gray-600" />
              <span className="font-medium text-gray-900">Settings</span>
            </button>
            
            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 p-4 bg-red-50 rounded-lg hover:bg-red-100 transition text-left"
            >
              <LogOut className="w-5 h-5 text-red-600" />
              <span className="font-medium text-red-600">Logout</span>
            </button>
          </div>
        </div>
      )}
    </>
  )
}
