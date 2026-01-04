'use client'

import { useState, useEffect } from 'react'
import { User, Bell, Shield, Database, Trash2, Download, Moon, Sun } from 'lucide-react'
import toast from 'react-hot-toast'
import NotificationSettings from '../../components/NotificationSettings'

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(false)
  const [profile, setProfile] = useState({
    name: '',
    email: '',
  })
  const [notifications, setNotifications] = useState({
    dailyMood: true,
    habitTracking: true,
    communityReplies: false,
    weeklyInsights: true,
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadProfile()
    const savedDarkMode = localStorage.getItem('darkMode') === 'true'
    setDarkMode(savedDarkMode)
    if (savedDarkMode) {
      document.documentElement.classList.add('dark')
    }
  }, [])

  const loadProfile = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/profile`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setProfile({
          name: data.name || '',
          email: data.email || '',
        })
      }
    } catch (error) {
      console.error('Failed to load profile:', error)
    }
  }

  const handleSaveProfile = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        toast.error('Please login first')
        return
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(profile),
      })

      if (response.ok) {
        toast.success('Profile updated!')
      } else {
        toast.error('Failed to update profile')
      }
    } catch (error) {
      toast.error('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode
    setDarkMode(newDarkMode)
    localStorage.setItem('darkMode', String(newDarkMode))
    
    if (newDarkMode) {
      document.documentElement.classList.add('dark')
      toast.success('Dark mode enabled')
    } else {
      document.documentElement.classList.remove('dark')
      toast.success('Light mode enabled')
    }
  }

  const exportData = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        toast.error('Please login first')
        return
      }

      toast.loading('Preparing your data...')
      
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/insights/export`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `lifesphere-data-${new Date().toISOString().split('T')[0]}.json`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
        toast.dismiss()
        toast.success('Data exported successfully!')
      } else {
        toast.dismiss()
        toast.error('Failed to export data')
      }
    } catch (error) {
      toast.dismiss()
      toast.error('Export failed. Please try again.')
    }
  }
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings & Privacy</h1>
        <p className="text-gray-600 mt-1">Manage your account and privacy preferences</p>
      </div>

      {/* Profile Settings */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <User className="w-5 h-5 text-blue-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900">Profile Information</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black"
            />
          </div>
          <button
            onClick={handleSaveProfile}
            disabled={loading}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>

      {/* Notifications */}
      <NotificationSettings />

      {/* Appearance */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
            {darkMode ? <Moon className="w-5 h-5 text-indigo-600" /> : <Sun className="w-5 h-5 text-indigo-600" />}
          </div>
          <h2 className="text-xl font-semibold text-gray-900">Appearance</h2>
        </div>

        <button
          onClick={toggleDarkMode}
          className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-lg hover:from-indigo-100 hover:to-purple-100 transition"
        >
          <div className="flex items-center space-x-3">
            {darkMode ? <Moon className="w-5 h-5 text-indigo-600" /> : <Sun className="w-5 h-5 text-indigo-600" />}
            <span className="text-gray-900 font-medium">{darkMode ? 'Dark Mode' : 'Light Mode'}</span>
          </div>
          <span className="text-sm text-indigo-600">Toggle</span>
        </button>
      </div>

      {/* Privacy & Data */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
            <Shield className="w-5 h-5 text-purple-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900">Privacy & Data Control</h2>
        </div>

        <div className="space-y-4">
          <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
            <h3 className="font-semibold text-purple-900 mb-2">Your Privacy Matters</h3>
            <ul className="text-sm text-purple-800 space-y-1">
              <li>✓ Your data is encrypted and secure</li>
              <li>✓ We never share your personal information</li>
              <li>✓ AI analysis happens locally when possible</li>
              <li>✓ You can export or delete your data anytime</li>
            </ul>
          </div>

          <label className="flex items-center justify-between p-4 bg-gray-50 rounded-lg cursor-pointer">
            <span className="text-gray-700">Allow AI to analyze my patterns</span>
            <input type="checkbox" defaultChecked className="rounded border-gray-300 text-purple-600" />
          </label>
          <label className="flex items-center justify-between p-4 bg-gray-50 rounded-lg cursor-pointer">
            <span className="text-gray-700">Share anonymous data for research</span>
            <input type="checkbox" className="rounded border-gray-300 text-purple-600" />
          </label>
        </div>
      </div>

      {/* Data Management */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
            <Database className="w-5 h-5 text-orange-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900">Data Management</h2>
        </div>

        <div className="space-y-3">
          <button
            onClick={exportData}
            className="w-full flex items-center justify-between p-4 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition"
          >
            <div className="flex items-center space-x-3">
              <Download className="w-5 h-5 text-blue-600" />
              <span className="text-gray-900 font-medium">Download All My Data</span>
            </div>
            <span className="text-sm text-blue-600">Export →</span>
          </button>

          <button
            onClick={() => {
              if (confirm('Are you sure? This will permanently delete all your data.')) {
                toast.error('Account deletion initiated')
              }
            }}
            className="w-full flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition"
          >
            <div className="flex items-center space-x-3">
              <Trash2 className="w-5 h-5 text-red-600" />
              <span className="text-gray-900 font-medium">Delete My Account</span>
            </div>
            <span className="text-sm text-red-600">Permanent</span>
          </button>
        </div>
      </div>

      {/* Ethical AI Policy */}
      <div className="bg-gradient-to-br from-blue-50 to-green-50 border border-blue-200 rounded-xl p-6">
        <h3 className="font-semibold text-gray-900 mb-3">Our Ethical AI Promise</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
          <div>
            <h4 className="font-semibold text-blue-900 mb-2">What We DO:</h4>
            <ul className="space-y-1">
              <li>✓ Detect helpful patterns in your habits</li>
              <li>✓ Provide gentle, non-judgmental suggestions</li>
              <li>✓ Summarize your emotional trends</li>
              <li>✓ Moderate community for safety</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-red-900 mb-2">What We DON'T DO:</h4>
            <ul className="space-y-1">
              <li>✗ Make medical diagnoses</li>
              <li>✗ Prescribe treatments or medications</li>
              <li>✗ Share your data with third parties</li>
              <li>✗ Create addictive engagement loops</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
