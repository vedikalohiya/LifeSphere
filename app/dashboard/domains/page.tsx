'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Apple, Dumbbell, DollarSign, BookOpen, Target, ArrowRight, Search, Zap, CheckCircle2, TrendingUp, Clock, Sparkles, Users, Heart } from 'lucide-react'

export default function DomainsPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'recommended' | 'all' | 'beginner'>('recommended')

  const domains = [
    {
      id: 'nutrition',
      title: 'Nutrition',
      description: 'Track your meals, monitor macros, and achieve your dietary goals',
      outcome: 'Eat smarter, feel better every day',
      icon: Apple,
      gradient: 'from-green-500 to-emerald-600',
      path: '/dashboard/nutrition',
      features: ['Meal Tracking', 'Macro Distribution', 'Calorie Goals', 'Weekly Trends'],
      category: 'health',
      cta: 'Log Meal',
      progress: 68,
      streak: 5,
      recommended: true,
      beginner: true
    },
    {
      id: 'fitness',
      title: 'Fitness',
      description: 'Log workouts, track activity, and build healthy exercise habits',
      outcome: 'Build strength, boost energy, transform your body',
      icon: Dumbbell,
      gradient: 'from-orange-500 to-red-600',
      path: '/dashboard/fitness',
      features: ['Workout Plans', 'Activity Tracking', 'Streak Counter', 'Progress Charts'],
      category: 'health',
      cta: 'Start Workout',
      progress: 45,
      streak: 3,
      recommended: true,
      beginner: true
    },
    {
      id: 'finance',
      title: 'Financial Wellness',
      description: 'Track spending, save smart, achieve your financial goals',
      outcome: 'Build wealth, reduce stress, secure your future',
      icon: DollarSign,
      gradient: 'from-emerald-500 to-teal-600',
      path: '/dashboard/finance',
      features: ['Monthly Budget', 'Expense Tracking', 'Savings Goals', 'Smart Insights'],
      category: 'balance',
      cta: 'Manage Money',
      progress: 52,
      streak: 12,
      recommended: true,
      beginner: true
    },
    {
      id: 'goals',
      title: 'Goals',
      description: 'Set targets, track milestones, and achieve your dreams',
      outcome: 'Dream bigger, achieve more, celebrate wins',
      icon: Target,
      gradient: 'from-indigo-500 to-purple-600',
      path: '/dashboard/goals',
      features: ['Goal Tracking', 'Milestones', 'Progress Analytics', 'Achievement Badges'],
      category: 'growth',
      cta: 'Track Goals',
      progress: 33,
      streak: 8,
      recommended: false,
      beginner: false
    },
    {
      id: 'productivity',
      title: 'Productivity',
      description: 'Organize tasks, manage time, and maximize your efficiency',
      outcome: 'Do more, stress less, master your time',
      icon: Clock,
      gradient: 'from-violet-500 to-fuchsia-600',
      path: '/dashboard/productivity',
      features: ['Task Manager', 'Pomodoro Timer', 'Focus Sessions', 'Weekly Reports'],
      category: 'growth',
      cta: 'See Tasks',
      progress: 71,
      streak: 15,
      recommended: true,
      beginner: false
    },
    {
      id: 'learning',
      title: 'Learning & Skill Growth',
      description: 'Master new skills, track study time, build learning streaks, level up continuously',
      outcome: 'Never stop growing, master what matters',
      icon: BookOpen,
      gradient: 'from-indigo-500 to-blue-600',
      path: '/dashboard/learning',
      features: ['Study Time Tracking', 'Skill Levels', 'Learning Streaks', 'Resources & Goals'],
      category: 'growth',
      cta: 'Learn',
      progress: 58,
      streak: 9,
      recommended: true,
      beginner: true
    },
    {
      id: 'selfcare',
      title: 'Self-Care & Restoration',
      description: 'Rest, recover, and prevent burnout with gentle self-care tracking',
      outcome: 'Rest is not laziness - it\'s balance',
      icon: Heart,
      gradient: 'from-pink-500 to-purple-600',
      path: '/dashboard/selfcare',
      features: ['Daily Check-Ins', 'Quick Relief Tools', 'Burnout Detection', 'Rest Balance'],
      category: 'balance',
      cta: 'Take Care',
      progress: 64,
      streak: 7,
      recommended: true,
      beginner: true
    },
  ]

  const categories = {
    health: { icon: '💚', title: 'Health & Wellness', color: 'from-green-500 to-emerald-500' },
    growth: { icon: '🚀', title: 'Personal Growth', color: 'from-indigo-500 to-purple-500' },
    balance: { icon: '⚖️', title: 'Life Balance', color: 'from-blue-500 to-cyan-500' }
  }

  const quickActions = [
    { icon: Apple, text: 'Log your next meal', color: 'from-green-500 to-emerald-500' },
    { icon: Dumbbell, text: 'Start a quick workout', color: 'from-orange-500 to-red-500' },
    { icon: DollarSign, text: 'Review your budget', color: 'from-emerald-500 to-teal-500' },
    { icon: Target, text: 'Update a goal', color: 'from-indigo-500 to-purple-500' },
  ]

  // Filter and sort domains
  const filteredDomains = domains.filter(domain => {
    const matchesSearch = domain.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         domain.description.toLowerCase().includes(searchQuery.toLowerCase())
    
    if (sortBy === 'recommended') return matchesSearch && domain.recommended
    if (sortBy === 'beginner') return matchesSearch && domain.beginner
    return matchesSearch
  })

  const recommendedDomains = domains.filter(d => d.recommended)
  const groupedDomains = {
    health: filteredDomains.filter(d => d.category === 'health'),
    growth: filteredDomains.filter(d => d.category === 'growth'),
    balance: filteredDomains.filter(d => d.category === 'balance')
  }

  const DomainCard = ({ domain }: { domain: typeof domains[0] }) => {
    const Icon = domain.icon
    return (
      <div
        onClick={() => router.push(domain.path)}
        className="group bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl md:rounded-3xl p-5 md:p-6 border border-white/10 cursor-pointer transform hover:scale-105 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20 active:scale-95 relative overflow-hidden"
      >
        {/* Progress Ring Background */}
        <div className="absolute top-4 right-4">
          <div className="relative w-14 h-14">
            <svg className="transform -rotate-90 w-14 h-14">
              <circle cx="28" cy="28" r="24" stroke="currentColor" strokeWidth="4" fill="none" className="text-slate-800" />
              <circle 
                cx="28" 
                cy="28" 
                r="24" 
                stroke="currentColor" 
                strokeWidth="4" 
                fill="none" 
                strokeDasharray={`${2 * Math.PI * 24}`}
                strokeDashoffset={`${2 * Math.PI * 24 * (1 - domain.progress / 100)}`}
                className={`bg-gradient-to-r ${domain.gradient} text-indigo-500`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs font-bold text-white">{domain.progress}%</span>
            </div>
          </div>
        </div>

        {/* Icon */}
        <div className={`w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br ${domain.gradient} rounded-xl flex items-center justify-center mb-3 group-hover:rotate-12 transition-transform duration-500`}>
          <Icon className="w-7 h-7 md:w-8 md:h-8 text-white" />
        </div>

        {/* Title */}
        <h2 className="text-xl md:text-2xl font-black text-white mb-1 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-300">
          {domain.title}
        </h2>

        {/* Outcome */}
        <p className={`text-sm font-semibold bg-gradient-to-r ${domain.gradient} bg-clip-text text-transparent mb-2`}>
          {domain.outcome}
        </p>

        {/* Description */}
        <p className="text-xs md:text-sm text-gray-400 mb-3 leading-relaxed">
          {domain.description}
        </p>

        {/* Streak Badge */}
        <div className="flex items-center space-x-2 mb-4">
          <div className="flex items-center space-x-1 bg-orange-500/20 border border-orange-500/30 rounded-full px-2 py-1">
            <Zap className="w-3 h-3 text-orange-400" />
            <span className="text-xs font-bold text-orange-400">{domain.streak} day streak</span>
          </div>
        </div>

        {/* Features */}
        <div className="space-y-1.5 mb-4">
          {domain.features.slice(0, 3).map((feature, index) => (
            <div key={index} className="flex items-center space-x-2 text-xs">
              <CheckCircle2 className={`w-3 h-3 text-gray-400`} />
              <span className="text-gray-300">{feature}</span>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <button className={`w-full px-4 py-3 bg-gradient-to-r ${domain.gradient} text-white text-sm font-bold rounded-lg flex items-center justify-center space-x-2 group-hover:shadow-lg transition-all duration-300 active:scale-95`}>
          <span>{domain.cta}</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-4 md:p-6 pb-24 md:pb-6">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-blue-500/30 to-transparent rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 right-1/4 w-[800px] h-[800px] bg-gradient-to-tl from-purple-500/30 to-transparent rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center mb-6 md:mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-2 md:mb-3 px-2">
            Explore Life Domains 🌟
          </h1>
          <p className="text-base md:text-xl text-gray-400 px-4">
            Choose a domain to start tracking and improving your life
          </p>
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 max-w-4xl mx-auto">
          {/* Search Bar */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search domains..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900/90 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500/50 transition-all"
            />
          </div>

          {/* Sort Buttons */}
          <div className="flex gap-2 bg-slate-900/90 border border-white/10 rounded-xl p-1">
            <button
              onClick={() => setSortBy('recommended')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                sortBy === 'recommended'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Recommended
            </button>
            <button
              onClick={() => setSortBy('beginner')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                sortBy === 'beginner'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Beginner
            </button>
            <button
              onClick={() => setSortBy('all')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                sortBy === 'all'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              All
            </button>
          </div>
        </div>

        {/* Recommended For You Section */}
        {sortBy === 'recommended' && recommendedDomains.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-6 h-6 text-purple-400" />
              <h2 className="text-2xl md:text-3xl font-black text-white">Recommended For You</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {recommendedDomains.map((domain) => (
                <DomainCard key={domain.id} domain={domain} />
              ))}
            </div>
          </div>
        )}

        {/* All Domains by Category */}
        {sortBy === 'all' && (
          <div className="space-y-10">
            {Object.entries(groupedDomains).map(([categoryKey, categoryDomains]) => {
              if (categoryDomains.length === 0) return null
              const category = categories[categoryKey as keyof typeof categories]
              
              return (
                <div key={categoryKey} className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className={`text-3xl`}>{category.icon}</div>
                    <h2 className={`text-2xl md:text-3xl font-black bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                      {category.title}
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                    {categoryDomains.map((domain) => (
                      <DomainCard key={domain.id} domain={domain} />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Beginner View */}
        {sortBy === 'beginner' && (
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-6 h-6 text-green-400" />
              <h2 className="text-2xl md:text-3xl font-black text-white">Perfect for Beginners</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {filteredDomains.map((domain) => (
                <DomainCard key={domain.id} domain={domain} />
              ))}
            </div>
          </div>
        )}

        {/* Quick Actions - What You'll Do Next */}
        <div className="mt-12 bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
          <div className="flex items-center space-x-2 mb-6">
            <Zap className="w-7 h-7 text-amber-400" />
            <h2 className="text-2xl md:text-3xl font-black text-white">Quick Actions You Can Do Today</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => {
              const ActionIcon = action.icon
              return (
                <div
                  key={index}
                  className="group bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-4 border border-white/10 cursor-pointer hover:scale-105 transition-all duration-300 hover:shadow-lg"
                >
                  <div className={`w-12 h-12 bg-gradient-to-br ${action.color} rounded-lg flex items-center justify-center mb-3 group-hover:rotate-12 transition-transform`}>
                    <ActionIcon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-white font-semibold text-sm">{action.text}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Bottom Info */}
        <div className="text-center px-4">
          <div className="inline-block bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-xl rounded-xl md:rounded-2xl p-6 md:p-8 border border-white/10 max-w-3xl">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2 md:mb-3">
              🎯 Comprehensive Life Management
            </h3>
            <p className="text-gray-400 max-w-2xl">
              LifeSphere brings together all aspects of your life in one place. Track your health, finances, goals, and productivity to achieve holistic growth and balance.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
