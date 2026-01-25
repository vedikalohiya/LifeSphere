'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { 
  User, Bell, Shield, Database, Trash2, Download, Moon, Sun,
  ChevronDown, ChevronRight, Lock, Mail, Eye, EyeOff, LogOut,
  Palette, Globe, Volume2, Zap, BarChart3, Heart, BookOpen,
  Users, MessageSquare, Target, Calendar, FileText, HelpCircle,
  Settings, Smartphone, Monitor, Accessibility, Type, MinusCircle,
  PlusCircle, Sliders, Clock, Filter, Layout, Grid, List as ListIcon,
  CheckCircle2, AlertTriangle, Info, X, Edit3, Camera, Save, Check, Loader2
} from 'lucide-react'

// ==============================
// TYPES
// ==============================

interface SettingsSection {
  id: string
  title: string
  icon: any
  color: string
}

interface UserProfile {
  name: string
  username: string
  email: string
  photo?: string
  bio?: string
}

interface PersonalizationSettings {
  focusAreas: string[]
  goalIntensity: 'gentle' | 'balanced' | 'ambitious'
  languageTone: 'friendly' | 'neutral' | 'motivational'
}

interface NotificationSettings {
  dailyCheckIns: boolean
  habitReminders: boolean
  wellnessNudges: boolean
  studyReminders: boolean
  communityNotifications: boolean
  weeklySummaries: boolean
  timing: 'morning' | 'afternoon' | 'evening' | 'custom'
  customTime?: string
}

interface LowEnergyMode {
  enabled: boolean
  fewerNotifications: boolean
  softerLanguage: boolean
  reducedGoals: boolean
  moreSelfCare: boolean
}

interface DataPrivacySettings {
  useMoodData: boolean
  useSleepData: boolean
  useActivityData: boolean
  useCommunityData: boolean
  dataRetention: '30days' | '90days' | '1year' | 'forever'
}

interface DomainVisibility {
  nutrition: boolean
  fitness: boolean
  habits: boolean
  learning: boolean
  community: boolean
  selfCare: boolean
  wellness: boolean
  productivity: boolean
}

interface AppearanceSettings {
  theme: 'light' | 'dark' | 'system'
  layout: 'compact' | 'spacious'
  reducedAnimations: boolean
  fontSize: 'small' | 'medium' | 'large'
}

interface CommunitySettings {
  publicProfile: boolean
  showActivity: boolean
  allowEncouragement: boolean
  hideLikesCount: boolean
}

interface HabitsGoalsSettings {
  graceDays: number
  autoPauseAfterMisses: number
  reviewFrequency: 'daily' | 'weekly'
  streakStyle: 'gentle' | 'strict'
}

interface ReportsSettings {
  weeklyWellnessSummary: boolean
  monthlyProgressReport: boolean
  deliveryMethod: 'email' | 'inApp' | 'both'
  exportFormat: 'pdf' | 'json'
}

interface AccessibilitySettings {
  reduceMotion: boolean
  highContrast: boolean
  simpleLanguage: boolean
  showEmojis: boolean
}

// ==============================
// SETTINGS SECTIONS
// ==============================

const SETTINGS_SECTIONS: SettingsSection[] = [
  { id: 'account', title: 'Account & Profile', icon: User, color: 'from-blue-500 to-cyan-500' },
  { id: 'personalization', title: 'Personalization', icon: Palette, color: 'from-purple-500 to-pink-500' },
  { id: 'notifications', title: 'Notifications & Reminders', icon: Bell, color: 'from-orange-500 to-red-500' },
  { id: 'lowEnergy', title: 'Focus & Low Energy Mode', icon: Zap, color: 'from-yellow-500 to-amber-500' },
  { id: 'privacy', title: 'Data & Privacy', icon: Shield, color: 'from-green-500 to-emerald-500' },
  { id: 'domains', title: 'Domains & Features', icon: Grid, color: 'from-indigo-500 to-purple-500' },
  { id: 'appearance', title: 'Appearance', icon: Monitor, color: 'from-pink-500 to-rose-500' },
  { id: 'community', title: 'Community Settings', icon: Users, color: 'from-teal-500 to-cyan-500' },
  { id: 'habitsGoals', title: 'Habits & Goals', icon: Target, color: 'from-violet-500 to-purple-500' },
  { id: 'reports', title: 'Reports & Summaries', icon: BarChart3, color: 'from-blue-500 to-indigo-500' },
  { id: 'accessibility', title: 'Accessibility', icon: Accessibility, color: 'from-emerald-500 to-teal-500' },
  { id: 'help', title: 'Help & About', icon: HelpCircle, color: 'from-gray-500 to-slate-500' },
]

export default function SettingsPage() {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  // ==============================
  // STATE
  // ==============================
  const [activeSection, setActiveSection] = useState<string | null>('account')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null)
  
  // Profile
  const [profile, setProfile] = useState<UserProfile>({
    name: 'Alex Johnson',
    username: 'alexj',
    email: 'alex@example.com',
    bio: 'Building better habits one day at a time'
  })
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)
  
  // Personalization
  const [personalization, setPersonalization] = useState<PersonalizationSettings>({
    focusAreas: ['Wellness', 'Habits', 'Self-Care'],
    goalIntensity: 'balanced',
    languageTone: 'friendly'
  })
  
  // Notifications
  const [notifications, setNotifications] = useState<NotificationSettings>({
    dailyCheckIns: true,
    habitReminders: true,
    wellnessNudges: true,
    studyReminders: false,
    communityNotifications: false,
    weeklySummaries: true,
    timing: 'morning'
  })
  
  // Low Energy Mode
  const [lowEnergyMode, setLowEnergyMode] = useState<LowEnergyMode>({
    enabled: false,
    fewerNotifications: true,
    softerLanguage: true,
    reducedGoals: true,
    moreSelfCare: true
  })
  
  // Privacy
  const [privacy, setPrivacy] = useState<DataPrivacySettings>({
    useMoodData: true,
    useSleepData: true,
    useActivityData: true,
    useCommunityData: false,
    dataRetention: '1year'
  })
  
  // Domains
  const [domains, setDomains] = useState<DomainVisibility>({
    nutrition: true,
    fitness: true,
    habits: true,
    learning: true,
    community: true,
    selfCare: true,
    wellness: true,
    productivity: true
  })
  
  // Appearance
  const [appearance, setAppearance] = useState<AppearanceSettings>({
    theme: 'dark',
    layout: 'spacious',
    reducedAnimations: false,
    fontSize: 'medium'
  })
  
  // Community
  const [community, setCommunity] = useState<CommunitySettings>({
    publicProfile: true,
    showActivity: true,
    allowEncouragement: true,
    hideLikesCount: false
  })
  
  // Habits & Goals
  const [habitsGoals, setHabitsGoals] = useState<HabitsGoalsSettings>({
    graceDays: 2,
    autoPauseAfterMisses: 3,
    reviewFrequency: 'weekly',
    streakStyle: 'gentle'
  })
  
  // Reports
  const [reports, setReports] = useState<ReportsSettings>({
    weeklyWellnessSummary: true,
    monthlyProgressReport: true,
    deliveryMethod: 'both',
    exportFormat: 'pdf'
  })
  
  // Accessibility
  const [accessibility, setAccessibility] = useState<AccessibilitySettings>({
    reduceMotion: false,
    highContrast: false,
    simpleLanguage: false,
    showEmojis: true
  })

  // ==============================
  // FUNCTIONS
  // ==============================
  
  // Toast notification helper
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }
  
  // Load settings from localStorage on mount
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const savedProfile = localStorage.getItem('lifesphere_profile')
        const savedPersonalization = localStorage.getItem('lifesphere_personalization')
        const savedNotifications = localStorage.getItem('lifesphere_notifications')
        const savedLowEnergy = localStorage.getItem('lifesphere_lowEnergy')
        const savedPrivacy = localStorage.getItem('lifesphere_privacy')
        const savedDomains = localStorage.getItem('lifesphere_domains')
        const savedAppearance = localStorage.getItem('lifesphere_appearance')
        const savedCommunity = localStorage.getItem('lifesphere_community')
        const savedHabitsGoals = localStorage.getItem('lifesphere_habitsGoals')
        const savedReports = localStorage.getItem('lifesphere_reports')
        const savedAccessibility = localStorage.getItem('lifesphere_accessibility')
        
        if (savedProfile) setProfile(JSON.parse(savedProfile))
        if (savedPersonalization) setPersonalization(JSON.parse(savedPersonalization))
        if (savedNotifications) setNotifications(JSON.parse(savedNotifications))
        if (savedLowEnergy) setLowEnergyMode(JSON.parse(savedLowEnergy))
        if (savedPrivacy) setPrivacy(JSON.parse(savedPrivacy))
        if (savedDomains) setDomains(JSON.parse(savedDomains))
        if (savedAppearance) {
          const appearance = JSON.parse(savedAppearance)
          setAppearance(appearance)
          applyTheme(appearance.theme)
          applyFontSize(appearance.fontSize)
        }
        if (savedCommunity) setCommunity(JSON.parse(savedCommunity))
        if (savedHabitsGoals) setHabitsGoals(JSON.parse(savedHabitsGoals))
        if (savedReports) setReports(JSON.parse(savedReports))
        if (savedAccessibility) setAccessibility(JSON.parse(savedAccessibility))
        
        setLoading(false)
      } catch (error) {
        console.error('Failed to load settings:', error)
        setLoading(false)
      }
    }
    
    loadSettings()
  }, [])
  
  // Apply theme
  const applyTheme = (theme: 'light' | 'dark' | 'system') => {
    if (theme === 'system') {
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      document.documentElement.classList.toggle('dark', isDark)
    } else {
      document.documentElement.classList.toggle('dark', theme === 'dark')
    }
  }
  
  // Apply font size
  const applyFontSize = (size: 'small' | 'medium' | 'large') => {
    const root = document.documentElement
    root.style.fontSize = size === 'small' ? '14px' : size === 'large' ? '18px' : '16px'
  }
  
  // Auto-save settings to localStorage
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('lifesphere_personalization', JSON.stringify(personalization))
      setHasUnsavedChanges(true)
    }
  }, [personalization, loading])
  
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('lifesphere_notifications', JSON.stringify(notifications))
    }
  }, [notifications, loading])
  
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('lifesphere_lowEnergy', JSON.stringify(lowEnergyMode))
    }
  }, [lowEnergyMode, loading])
  
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('lifesphere_privacy', JSON.stringify(privacy))
    }
  }, [privacy, loading])
  
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('lifesphere_domains', JSON.stringify(domains))
    }
  }, [domains, loading])
  
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('lifesphere_appearance', JSON.stringify(appearance))
      applyTheme(appearance.theme)
      applyFontSize(appearance.fontSize)
    }
  }, [appearance, loading])
  
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('lifesphere_community', JSON.stringify(community))
    }
  }, [community, loading])
  
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('lifesphere_habitsGoals', JSON.stringify(habitsGoals))
    }
  }, [habitsGoals, loading])
  
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('lifesphere_reports', JSON.stringify(reports))
    }
  }, [reports, loading])
  
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('lifesphere_accessibility', JSON.stringify(accessibility))
    }
  }, [accessibility, loading])
  
  // Profile photo upload
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        showToast('Photo must be less than 5MB', 'error')
        return
      }
      
      const reader = new FileReader()
      reader.onloadend = () => {
        const newProfile = { ...profile, photo: reader.result as string }
        setProfile(newProfile)
        localStorage.setItem('lifesphere_profile', JSON.stringify(newProfile))
        showToast('Profile photo updated!', 'success')
      }
      reader.readAsDataURL(file)
    }
  }
  
  // Save profile
  const handleSaveProfile = async () => {
    setSaving(true)
    try {
      // Save to localStorage
      localStorage.setItem('lifesphere_profile', JSON.stringify(profile))
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // In real app, make API call:
      // await fetch('/api/profile', {
      //   method: 'PUT',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(profile)
      // })
      
      if (password) {
        // Handle password change
        // await fetch('/api/password', {
        //   method: 'PUT',
        //   body: JSON.stringify({ password })
        // })
        setPassword('')
        showToast('Profile and password updated!', 'success')
      } else {
        showToast('Profile saved successfully!', 'success')
      }
      
      setHasUnsavedChanges(false)
    } catch (error) {
      showToast('Failed to save profile', 'error')
    } finally {
      setSaving(false)
    }
  }
  
  // Logout
  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      // Clear auth tokens
      localStorage.removeItem('lifesphere_token')
      // Keep settings but clear session
      showToast('Logged out successfully', 'success')
      setTimeout(() => {
        router.push('/login')
      }, 1000)
    }
  }
  
  const toggleSection = (sectionId: string) => {
    setActiveSection(activeSection === sectionId ? null : sectionId)
  }
  
  const toggleFocusArea = (area: string) => {
    const current = personalization.focusAreas
    if (current.includes(area)) {
      setPersonalization({
        ...personalization,
        focusAreas: current.filter(a => a !== area)
      })
    } else {
      setPersonalization({
        ...personalization,
        focusAreas: [...current, area]
      })
    }
  }
  
  const toggleDomain = (domain: keyof DomainVisibility) => {
    setDomains({ ...domains, [domain]: !domains[domain] })
  }
  
  // Export all data
  const exportData = async () => {
    try {
      // In real app, fetch all user data from API
      const data = {
        profile,
        personalization,
        notifications,
        lowEnergyMode,
        privacy,
        domains,
        appearance,
        community,
        habitsGoals,
        reports,
        accessibility,
        // Add more data from API
        habits: JSON.parse(localStorage.getItem('lifesphere_habits') || '[]'),
        goals: JSON.parse(localStorage.getItem('lifesphere_goals') || '[]'),
        wellness: JSON.parse(localStorage.getItem('lifesphere_wellness') || '{}'),
        exportedAt: new Date().toISOString(),
        version: '2.0.1'
      }
      
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `lifesphere-complete-data-${new Date().toISOString().split('T')[0]}.json`
      document.body.appendChild(a)
      a.click()
      URL.revokeObjectURL(url)
      document.body.removeChild(a)
      
      showToast('Data exported successfully!', 'success')
    } catch (error) {
      showToast('Failed to export data', 'error')
    }
  }
  
  // Clear history
  const handleClearHistory = async () => {
    if (confirm('Are you sure you want to clear all your history? This cannot be undone.')) {
      try {
        // Clear specific history items
        localStorage.removeItem('lifesphere_habits')
        localStorage.removeItem('lifesphere_goals')
        localStorage.removeItem('lifesphere_wellness')
        localStorage.removeItem('lifesphere_insights')
        
        // In real app:
        // await fetch('/api/history', { method: 'DELETE' })
        
        showToast('History cleared successfully', 'success')
      } catch (error) {
        showToast('Failed to clear history', 'error')
      }
    }
  }
  
  // Delete account
  const handleDeleteAccount = async () => {
    const confirmation = prompt('This will permanently delete your account and all data. Type "DELETE" to confirm:')
    if (confirmation === 'DELETE') {
      try {
        // Clear all localStorage
        Object.keys(localStorage).forEach(key => {
          if (key.startsWith('lifesphere_')) {
            localStorage.removeItem(key)
          }
        })
        
        // In real app:
        // await fetch('/api/account', { method: 'DELETE' })
        
        showToast('Account deleted. Redirecting...', 'success')
        setTimeout(() => {
          router.push('/signup')
        }, 2000)
      } catch (error) {
        showToast('Failed to delete account', 'error')
      }
    }
  }
  
  // Generate report
  const handleGenerateReport = async () => {
    try {
      showToast('Generating report...', 'info')
      
      // Simulate report generation
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // In real app, fetch report data from API
      const reportData = {
        weeklyWellness: { score: 78, trend: '+5%' },
        monthlyProgress: { habits: 12, goals: 8, wellness: 82 },
        generatedAt: new Date().toISOString()
      }
      
      if (reports.exportFormat === 'pdf') {
        // In real app, generate PDF
        showToast('PDF report would be generated here', 'success')
      } else {
        const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `lifesphere-report-${new Date().toISOString().split('T')[0]}.json`
        document.body.appendChild(a)
        a.click()
        URL.revokeObjectURL(url)
        document.body.removeChild(a)
        showToast('Report exported successfully!', 'success')
      }
    } catch (error) {
      showToast('Failed to generate report', 'error')
    }
  }
  
  // ==============================
  // RENDER
  // ==============================
  
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-blue-400 animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Loading your settings...</p>
        </div>
      </div>
    )
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Toast Notification */}
        {toast && (
          <div className={`fixed top-4 right-4 z-50 p-4 rounded-xl shadow-2xl border-2 flex items-center space-x-3 animate-in slide-in-from-top-5 fade-in duration-300 ${
            toast.type === 'success' ? 'bg-green-500/20 border-green-500/50 text-green-200' :
            toast.type === 'error' ? 'bg-red-500/20 border-red-500/50 text-red-200' :
            'bg-blue-500/20 border-blue-500/50 text-blue-200'
          }`}>
            {toast.type === 'success' && <CheckCircle2 className="w-5 h-5" />}
            {toast.type === 'error' && <AlertTriangle className="w-5 h-5" />}
            {toast.type === 'info' && <Info className="w-5 h-5" />}
            <span className="font-medium">{toast.message}</span>
            <button onClick={() => setToast(null)} className="hover:opacity-70">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
        
        {/* Hidden file input for profile photo */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handlePhotoUpload}
          className="hidden"
        />
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl mb-4">
            <Settings className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent mb-2">
            Settings
          </h1>
          <p className="text-gray-400 text-lg">This app adapts to you — not the other way around</p>
        </div>

        {/* Settings Sections (Accordion) */}
        <div className="space-y-3">
          {SETTINGS_SECTIONS.map(section => {
            const Icon = section.icon
            const isActive = activeSection === section.id
            
            return (
              <div key={section.id} className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden">
                {/* Section Header */}
                <button
                  onClick={() => toggleSection(section.id)}
                  className="w-full p-5 flex items-center justify-between hover:bg-white/5 transition-all"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${section.color} rounded-xl flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="text-xl font-black text-white">{section.title}</h2>
                  </div>
                  {isActive ? (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  )}
                </button>

                {/* Section Content */}
                {isActive && (
                  <div className="p-6 pt-0 space-y-4 border-t border-white/10">
                    {section.id === 'account' && (
                      <div className="space-y-4">
                        <div className="flex items-center space-x-4">
                          <div className="relative">
                            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-2xl font-black text-white overflow-hidden">
                              {profile.photo ? (
                                <img src={profile.photo} alt="Profile" className="w-full h-full object-cover" />
                              ) : (
                                profile.name.charAt(0)
                              )}
                            </div>
                            <button 
                              onClick={() => fileInputRef.current?.click()}
                              className="absolute bottom-0 right-0 w-7 h-7 bg-blue-500 rounded-full flex items-center justify-center hover:bg-blue-600 transition-all"
                            >
                              <Camera className="w-4 h-4 text-white" />
                            </button>
                          </div>
                          <div className="flex-1">
                            <h3 className="text-white font-bold text-lg">{profile.name}</h3>
                            <p className="text-gray-400 text-sm">@{profile.username}</p>
                          </div>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                          <input
                            type="text"
                            value={profile.name}
                            onChange={(e) => {
                              setProfile({ ...profile, name: e.target.value })
                              setHasUnsavedChanges(true)
                            }}
                            className="w-full px-4 py-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-400 mb-2">Username</label>
                          <input
                            type="text"
                            value={profile.username}
                            onChange={(e) => {
                              setProfile({ ...profile, username: e.target.value })
                              setHasUnsavedChanges(true)
                            }}
                            className="w-full px-4 py-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                          <input
                            type="email"
                            value={profile.email}
                            onChange={(e) => {
                              setProfile({ ...profile, email: e.target.value })
                              setHasUnsavedChanges(true)
                            }}
                            className="w-full px-4 py-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-400 mb-2">Bio</label>
                          <textarea
                            value={profile.bio || ''}
                            onChange={(e) => {
                              setProfile({ ...profile, bio: e.target.value })
                              setHasUnsavedChanges(true)
                            }}
                            className="w-full px-4 py-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 h-20 resize-none"
                            placeholder="Tell us about yourself..."
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-400 mb-2">Change Password</label>
                          <div className="relative">
                            <input
                              type={showPassword ? 'text' : 'password'}
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              placeholder="Enter new password (leave blank to keep current)"
                              className="w-full px-4 py-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                            >
                              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                          </div>
                        </div>
                        
                        <div className="flex space-x-3 pt-2">
                          <button 
                            onClick={handleSaveProfile}
                            disabled={saving}
                            className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold rounded-xl hover:shadow-lg transition-all flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {saving ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span>Saving...</span>
                              </>
                            ) : (
                              <>
                                <Save className="w-4 h-4" />
                                <span>Save Changes</span>
                              </>
                            )}
                          </button>
                          <button 
                            onClick={handleLogout}
                            className="px-6 py-3 bg-red-500/20 hover:bg-red-500/30 text-red-300 font-bold rounded-xl transition-all flex items-center justify-center space-x-2"
                          >
                            <LogOut className="w-4 h-4" />
                            <span>Logout</span>
                          </button>
                        </div>
                        
                        {hasUnsavedChanges && (
                          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-3 flex items-center space-x-2">
                            <AlertTriangle className="w-4 h-4 text-yellow-400" />
                            <p className="text-sm text-yellow-200">You have unsaved changes</p>
                          </div>
                        )}
                      </div>
                    )}

                    {section.id === 'notifications' && (
                      <div className="space-y-4">
                        <div className="bg-orange-500/10 border border-orange-500/30 rounded-xl p-4 mb-4">
                          <div className="flex items-start space-x-2">
                            <Info className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="text-sm text-orange-200 font-medium">Prevent notification fatigue</p>
                              <p className="text-xs text-orange-300/80 mt-1">Start gentle, increase later</p>
                            </div>
                          </div>
                        </div>
                        
                        {[
                          { key: 'dailyCheckIns', label: 'Daily Check-Ins', icon: Calendar, desc: 'Morning/evening wellness prompts' },
                          { key: 'habitReminders', label: 'Habit Reminders', icon: CheckCircle2, desc: 'Nudges for tracked habits' },
                          { key: 'wellnessNudges', label: 'Wellness Nudges', icon: Heart, desc: 'Self-care and wellness tips' },
                          { key: 'studyReminders', label: 'Study/Focus Reminders', icon: BookOpen, desc: 'Learning session prompts' },
                          { key: 'communityNotifications', label: 'Community Notifications', icon: Users, desc: 'Replies and interactions' },
                          { key: 'weeklySummaries', label: 'Weekly Summaries', icon: BarChart3, desc: 'Progress reports' }
                        ].map(item => {
                          const ItemIcon = item.icon
                          return (
                            <div key={item.key} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                              <div className="flex items-center space-x-3 flex-1">
                                <ItemIcon className="w-5 h-5 text-orange-400" />
                                <div>
                                  <p className="text-white font-medium">{item.label}</p>
                                  <p className="text-xs text-gray-400">{item.desc}</p>
                                </div>
                              </div>
                              <button
                                onClick={() => setNotifications({ ...notifications, [item.key]: !notifications[item.key as keyof NotificationSettings] })}
                                className={`w-12 h-6 rounded-full transition-all ${
                                  notifications[item.key as keyof NotificationSettings] 
                                    ? 'bg-gradient-to-r from-orange-500 to-red-500' 
                                    : 'bg-gray-600'
                                }`}
                              >
                                <div className={`w-5 h-5 bg-white rounded-full transition-all ${
                                  notifications[item.key as keyof NotificationSettings] ? 'translate-x-6' : 'translate-x-0.5'
                                }`} />
                              </button>
                            </div>
                          )
                        })}
                        
                        <div>
                          <h3 className="text-white font-bold mb-3">Timing</h3>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                            {['morning', 'afternoon', 'evening', 'custom'].map(time => (
                              <button
                                key={time}
                                onClick={() => setNotifications({ ...notifications, timing: time as any })}
                                className={`p-3 rounded-xl font-medium capitalize transition-all ${
                                  notifications.timing === time
                                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white'
                                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                }`}
                              >
                                {time}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {section.id === 'lowEnergy' && (
                      <div className="space-y-4">
                        <div className="bg-gradient-to-r from-yellow-500/10 to-amber-500/10 border border-yellow-500/30 rounded-xl p-4 mb-4">
                          <div className="flex items-start space-x-3">
                            <Zap className="w-6 h-6 text-yellow-400 flex-shrink-0" />
                            <div>
                              <h3 className="text-white font-bold mb-1">Emotionally Intelligent Mode</h3>
                              <p className="text-sm text-yellow-200">When life gets overwhelming, LifeSphere adapts to support you</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between p-5 bg-white/5 rounded-xl border-2 border-white/10">
                          <div>
                            <h3 className="text-white font-bold text-lg">Low Energy Mode</h3>
                            <p className="text-sm text-gray-400">Reduce pressure, increase support</p>
                          </div>
                          <button
                            onClick={() => setLowEnergyMode({ ...lowEnergyMode, enabled: !lowEnergyMode.enabled })}
                            className={`w-16 h-8 rounded-full transition-all ${
                              lowEnergyMode.enabled ? 'bg-gradient-to-r from-yellow-500 to-amber-500' : 'bg-gray-600'
                            }`}
                          >
                            <div className={`w-7 h-7 bg-white rounded-full transition-all ${
                              lowEnergyMode.enabled ? 'translate-x-8' : 'translate-x-0.5'
                            }`} />
                          </button>
                        </div>
                        
                        {lowEnergyMode.enabled && (
                          <div className="space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
                            {[
                              { key: 'fewerNotifications', label: 'Fewer Notifications', desc: 'Only essentials' },
                              { key: 'softerLanguage', label: 'Softer Language', desc: 'Gentler encouragement' },
                              { key: 'reducedGoals', label: 'Reduced Goals', desc: 'Lower daily targets' },
                              { key: 'moreSelfCare', label: 'More Self-Care Suggestions', desc: 'Prioritize rest' }
                            ].map(item => (
                              <label key={item.key} className="flex items-center justify-between p-4 bg-yellow-500/10 rounded-lg cursor-pointer hover:bg-yellow-500/20 transition-all">
                                <div>
                                  <p className="text-white font-medium">{item.label}</p>
                                  <p className="text-xs text-yellow-200/80">{item.desc}</p>
                                </div>
                                <input
                                  type="checkbox"
                                  checked={lowEnergyMode[item.key as keyof LowEnergyMode] as boolean}
                                  onChange={(e) => setLowEnergyMode({ ...lowEnergyMode, [item.key]: e.target.checked })}
                                  className="w-5 h-5 rounded border-2 border-yellow-500 text-yellow-500 focus:ring-yellow-500"
                                />
                              </label>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {section.id === 'privacy' && (
                      <div className="space-y-4">
                        <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-xl p-4 mb-4">
                          <h3 className="text-white font-bold mb-2">Your Privacy Matters</h3>
                          <ul className="text-sm text-green-200 space-y-1">
                            <li>✓ Your data is encrypted and secure</li>
                            <li>✓ We never share your personal information</li>
                            <li>✓ AI analysis happens locally when possible</li>
                            <li>✓ You can export or delete your data anytime</li>
                          </ul>
                        </div>
                        
                        <h3 className="text-white font-bold">Data Usage</h3>
                        {[
                          { key: 'useMoodData', label: 'Use Mood Data', desc: 'For wellness insights' },
                          { key: 'useSleepData', label: 'Use Sleep Data', desc: 'For rest patterns' },
                          { key: 'useActivityData', label: 'Use Activity Data', desc: 'For habit tracking' },
                          { key: 'useCommunityData', label: 'Use Community Activity', desc: 'For social insights' }
                        ].map(item => (
                          <label key={item.key} className="flex items-center justify-between p-4 bg-white/5 rounded-xl cursor-pointer hover:bg-white/10 transition-all">
                            <div>
                              <p className="text-white font-medium">{item.label}</p>
                              <p className="text-xs text-gray-400">{item.desc}</p>
                            </div>
                            <input
                              type="checkbox"
                              checked={privacy[item.key as keyof DataPrivacySettings] as boolean}
                              onChange={(e) => setPrivacy({ ...privacy, [item.key]: e.target.checked })}
                              className="w-5 h-5 rounded border-2 border-green-500 text-green-500 focus:ring-green-500"
                            />
                          </label>
                        ))}
                        
                        <div>
                          <h3 className="text-white font-bold mb-3">Data Retention</h3>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                            {[
                              { value: '30days', label: '30 Days' },
                              { value: '90days', label: '90 Days' },
                              { value: '1year', label: '1 Year' },
                              { value: 'forever', label: 'Forever' }
                            ].map(option => (
                              <button
                                key={option.value}
                                onClick={() => setPrivacy({ ...privacy, dataRetention: option.value as any })}
                                className={`p-3 rounded-xl font-medium transition-all ${
                                  privacy.dataRetention === option.value
                                    ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
                                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                }`}
                              >
                                {option.label}
                              </button>
                            ))}
                          </div>
                        </div>
                        
                        <div className="space-y-3 pt-4">
                          <button
                            onClick={exportData}
                            className="w-full p-4 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 rounded-xl font-bold text-white transition-all flex items-center justify-center space-x-2"
                          >
                            <Download className="w-5 h-5" />
                            <span>Download All My Data</span>
                          </button>
                          
                          <button 
                            onClick={handleClearHistory}
                            className="w-full p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-medium text-gray-300 transition-all"
                          >
                            Clear My History
                          </button>
                          
                          <button 
                            onClick={handleDeleteAccount}
                            className="w-full p-4 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 rounded-xl font-bold text-red-300 transition-all flex items-center justify-center space-x-2"
                          >
                            <Trash2 className="w-5 h-5" />
                            <span>Delete My Account</span>
                          </button>
                        </div>
                      </div>
                    )}

                    {section.id === 'domains' && (
                      <div className="space-y-4">
                        <p className="text-gray-400 text-sm">Show or hide domains to reduce clutter</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {Object.entries(domains).map(([key, value]) => (
                            <label
                              key={key}
                              className={`p-4 rounded-xl cursor-pointer transition-all border-2 ${
                                value 
                                  ? 'bg-indigo-500/20 border-indigo-500/50' 
                                  : 'bg-white/5 border-white/10 opacity-50'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-white font-medium capitalize">{key}</span>
                                <input
                                  type="checkbox"
                                  checked={value}
                                  onChange={() => toggleDomain(key as keyof DomainVisibility)}
                                  className="w-5 h-5 rounded border-2 border-indigo-500 text-indigo-500 focus:ring-indigo-500"
                                />
                              </div>
                            </label>
                          ))}
                        </div>
                        
                        <div className="bg-indigo-500/10 border border-indigo-500/30 rounded-xl p-4 mt-4">
                          <div className="flex items-start space-x-2">
                            <Info className="w-5 h-5 text-indigo-400 mt-0.5 flex-shrink-0" />
                            <p className="text-sm text-indigo-200">Disabled domains won't show in navigation or dashboard</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {section.id === 'appearance' && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-white font-bold mb-3">Theme</h3>
                          <div className="grid grid-cols-3 gap-3">
                            {[
                              { value: 'light', label: 'Light', icon: Sun },
                              { value: 'dark', label: 'Dark', icon: Moon },
                              { value: 'system', label: 'System', icon: Monitor }
                            ].map(option => {
                              const Icon = option.icon
                              return (
                                <button
                                  key={option.value}
                                  onClick={() => setAppearance({ ...appearance, theme: option.value as any })}
                                  className={`p-4 rounded-xl transition-all ${
                                    appearance.theme === option.value
                                      ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white'
                                      : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                  }`}
                                >
                                  <Icon className="w-6 h-6 mx-auto mb-2" />
                                  <div className="font-bold">{option.label}</div>
                                </button>
                              )
                            })}
                          </div>
                        </div>
                        
                        <div>
                          <h3 className="text-white font-bold mb-3">Layout</h3>
                          <div className="grid grid-cols-2 gap-3">
                            {[
                              { value: 'compact', label: 'Compact', desc: 'More content' },
                              { value: 'spacious', label: 'Spacious', desc: 'More breathing room' }
                            ].map(option => (
                              <button
                                key={option.value}
                                onClick={() => setAppearance({ ...appearance, layout: option.value as any })}
                                className={`p-4 rounded-xl transition-all text-center ${
                                  appearance.layout === option.value
                                    ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white'
                                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                }`}
                              >
                                <div className="font-bold">{option.label}</div>
                                <div className="text-xs mt-1">{option.desc}</div>
                              </button>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h3 className="text-white font-bold mb-3">Font Size</h3>
                          <div className="grid grid-cols-3 gap-3">
                            {['small', 'medium', 'large'].map(size => (
                              <button
                                key={size}
                                onClick={() => setAppearance({ ...appearance, fontSize: size as any })}
                                className={`p-4 rounded-xl transition-all capitalize ${
                                  appearance.fontSize === size
                                    ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white'
                                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                }`}
                              >
                                {size}
                              </button>
                            ))}
                          </div>
                        </div>
                        
                        <label className="flex items-center justify-between p-4 bg-white/5 rounded-xl cursor-pointer hover:bg-white/10 transition-all">
                          <span className="text-white font-medium">Reduced Animations</span>
                          <input
                            type="checkbox"
                            checked={appearance.reducedAnimations}
                            onChange={(e) => setAppearance({ ...appearance, reducedAnimations: e.target.checked })}
                            className="w-5 h-5 rounded border-2 border-pink-500 text-pink-500 focus:ring-pink-500"
                          />
                        </label>
                      </div>
                    )}

                    {section.id === 'community' && (
                      <div className="space-y-4">
                        {[
                          { key: 'publicProfile', label: 'Public Profile', desc: 'Others can view your profile' },
                          { key: 'showActivity', label: 'Show Activity in Community', desc: 'Display your posts and comments' },
                          { key: 'allowEncouragement', label: 'Allow Private Encouragement', desc: 'Receive support messages' },
                          { key: 'hideLikesCount', label: 'Hide Likes/Reactions Count', desc: 'Focus on content, not numbers' }
                        ].map(item => (
                          <label key={item.key} className="flex items-center justify-between p-4 bg-white/5 rounded-xl cursor-pointer hover:bg-white/10 transition-all">
                            <div>
                              <p className="text-white font-medium">{item.label}</p>
                              <p className="text-xs text-gray-400">{item.desc}</p>
                            </div>
                            <input
                              type="checkbox"
                              checked={community[item.key as keyof CommunitySettings]}
                              onChange={(e) => setCommunity({ ...community, [item.key]: e.target.checked })}
                              className="w-5 h-5 rounded border-2 border-teal-500 text-teal-500 focus:ring-teal-500"
                            />
                          </label>
                        ))}
                      </div>
                    )}

                    {section.id === 'habitsGoals' && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-white font-bold mb-3">Grace Days for Habits</h3>
                          <div className="flex items-center space-x-4">
                            <button
                              onClick={() => setHabitsGoals({ ...habitsGoals, graceDays: Math.max(0, habitsGoals.graceDays - 1) })}
                              className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center"
                            >
                              <MinusCircle className="w-5 h-5 text-white" />
                            </button>
                            <div className="flex-1 text-center">
                              <div className="text-3xl font-black text-white">{habitsGoals.graceDays}</div>
                              <div className="text-sm text-gray-400">days</div>
                            </div>
                            <button
                              onClick={() => setHabitsGoals({ ...habitsGoals, graceDays: Math.min(7, habitsGoals.graceDays + 1) })}
                              className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center"
                            >
                              <PlusCircle className="w-5 h-5 text-white" />
                            </button>
                          </div>
                          <p className="text-xs text-gray-400 text-center mt-2">Habits won't break if you miss this many days</p>
                        </div>
                        
                        <div>
                          <h3 className="text-white font-bold mb-3">Auto-Pause After Misses</h3>
                          <div className="flex items-center space-x-4">
                            <button
                              onClick={() => setHabitsGoals({ ...habitsGoals, autoPauseAfterMisses: Math.max(0, habitsGoals.autoPauseAfterMisses - 1) })}
                              className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center"
                            >
                              <MinusCircle className="w-5 h-5 text-white" />
                            </button>
                            <div className="flex-1 text-center">
                              <div className="text-3xl font-black text-white">{habitsGoals.autoPauseAfterMisses}</div>
                              <div className="text-sm text-gray-400">misses</div>
                            </div>
                            <button
                              onClick={() => setHabitsGoals({ ...habitsGoals, autoPauseAfterMisses: Math.min(10, habitsGoals.autoPauseAfterMisses + 1) })}
                              className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center"
                            >
                              <PlusCircle className="w-5 h-5 text-white" />
                            </button>
                          </div>
                        </div>
                        
                        <div>
                          <h3 className="text-white font-bold mb-3">Review Frequency</h3>
                          <div className="grid grid-cols-2 gap-3">
                            {['daily', 'weekly'].map(freq => (
                              <button
                                key={freq}
                                onClick={() => setHabitsGoals({ ...habitsGoals, reviewFrequency: freq as any })}
                                className={`p-4 rounded-xl font-medium capitalize transition-all ${
                                  habitsGoals.reviewFrequency === freq
                                    ? 'bg-gradient-to-r from-violet-500 to-purple-500 text-white'
                                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                }`}
                              >
                                {freq}
                              </button>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h3 className="text-white font-bold mb-3">Streak Style</h3>
                          <div className="grid grid-cols-2 gap-3">
                            {[
                              { value: 'gentle', label: 'Gentle', desc: 'Forgiving, focus on consistency' },
                              { value: 'strict', label: 'Strict', desc: 'Break on first miss' }
                            ].map(option => (
                              <button
                                key={option.value}
                                onClick={() => setHabitsGoals({ ...habitsGoals, streakStyle: option.value as any })}
                                className={`p-4 rounded-xl transition-all text-center ${
                                  habitsGoals.streakStyle === option.value
                                    ? 'bg-gradient-to-r from-violet-500 to-purple-500 text-white'
                                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                }`}
                              >
                                <div className="font-bold">{option.label}</div>
                                <div className="text-xs mt-1">{option.desc}</div>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {section.id === 'reports' && (
                      <div className="space-y-4">
                        {[
                          { key: 'weeklyWellnessSummary', label: 'Weekly Wellness Summary' },
                          { key: 'monthlyProgressReport', label: 'Monthly Progress Report' }
                        ].map(item => (
                          <label key={item.key} className="flex items-center justify-between p-4 bg-white/5 rounded-xl cursor-pointer hover:bg-white/10 transition-all">
                            <span className="text-white font-medium">{item.label}</span>
                            <input
                              type="checkbox"
                              checked={reports[item.key as keyof ReportsSettings] as boolean}
                              onChange={(e) => setReports({ ...reports, [item.key]: e.target.checked })}
                              className="w-5 h-5 rounded border-2 border-blue-500 text-blue-500 focus:ring-blue-500"
                            />
                          </label>
                        ))}
                        
                        <div>
                          <h3 className="text-white font-bold mb-3">Delivery Method</h3>
                          <div className="grid grid-cols-3 gap-3">
                            {['email', 'inApp', 'both'].map(method => (
                              <button
                                key={method}
                                onClick={() => setReports({ ...reports, deliveryMethod: method as any })}
                                className={`p-3 rounded-xl font-medium capitalize transition-all ${
                                  reports.deliveryMethod === method
                                    ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white'
                                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                }`}
                              >
                                {method === 'inApp' ? 'In-App' : method}
                              </button>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h3 className="text-white font-bold mb-3">Export Format</h3>
                          <div className="grid grid-cols-2 gap-3">
                            {['pdf', 'json'].map(format => (
                              <button
                                key={format}
                                onClick={() => setReports({ ...reports, exportFormat: format as any })}
                                className={`p-3 rounded-xl font-medium uppercase transition-all ${
                                  reports.exportFormat === format
                                    ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white'
                                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                }`}
                              >
                                {format}
                              </button>
                            ))}
                          </div>
                        </div>
                        
                        <button
                          onClick={handleGenerateReport}
                          className="w-full p-4 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 rounded-xl font-bold text-white transition-all flex items-center justify-center space-x-2 mt-4"
                        >
                          <FileText className="w-5 h-5" />
                          <span>Generate Report Now</span>
                        </button>
                      </div>
                    )}

                    {section.id === 'accessibility' && (
                      <div className="space-y-4">
                        {[
                          { key: 'reduceMotion', label: 'Reduce Motion', desc: 'Minimize animations' },
                          { key: 'highContrast', label: 'High Contrast Mode', desc: 'Increase text visibility' },
                          { key: 'simpleLanguage', label: 'Simple Language Mode', desc: 'Clearer explanations' },
                          { key: 'showEmojis', label: 'Show Emojis', desc: 'Visual indicators' }
                        ].map(item => (
                          <label key={item.key} className="flex items-center justify-between p-4 bg-white/5 rounded-xl cursor-pointer hover:bg-white/10 transition-all">
                            <div>
                              <p className="text-white font-medium">{item.label}</p>
                              <p className="text-xs text-gray-400">{item.desc}</p>
                            </div>
                            <input
                              type="checkbox"
                              checked={accessibility[item.key as keyof AccessibilitySettings]}
                              onChange={(e) => setAccessibility({ ...accessibility, [item.key]: e.target.checked })}
                              className="w-5 h-5 rounded border-2 border-emerald-500 text-emerald-500 focus:ring-emerald-500"
                            />
                          </label>
                        ))}
                      </div>
                    )}

                    {section.id === 'help' && (
                      <div className="space-y-3">
                        {[
                          { label: 'Help Center', icon: HelpCircle, action: 'View guides and tutorials' },
                          { label: 'FAQs', icon: MessageSquare, action: 'Common questions' },
                          { label: 'Send Feedback', icon: Mail, action: 'Share suggestions' },
                          { label: 'Report a Problem', icon: AlertTriangle, action: 'Technical issues' },
                          { label: 'Terms & Privacy', icon: Shield, action: 'Legal information' }
                        ].map(item => {
                          const Icon = item.icon
                          return (
                            <button
                              key={item.label}
                              className="w-full p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-all flex items-center justify-between"
                            >
                              <div className="flex items-center space-x-3">
                                <Icon className="w-5 h-5 text-gray-400" />
                                <div className="text-left">
                                  <p className="text-white font-medium">{item.label}</p>
                                  <p className="text-xs text-gray-400">{item.action}</p>
                                </div>
                              </div>
                              <ChevronRight className="w-5 h-5 text-gray-500" />
                            </button>
                          )
                        })}
                        
                        <div className="bg-white/5 rounded-xl p-4 mt-6">
                          <p className="text-sm text-gray-400">App Version</p>
                          <p className="text-white font-bold">LifeSphere v2.0.1</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>

      </div>
    </div>
  )
}
