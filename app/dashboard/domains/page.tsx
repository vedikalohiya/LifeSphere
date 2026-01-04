'use client'

import { useRouter } from 'next/navigation'
import { Apple, Dumbbell, DollarSign, BookOpen, Target, ArrowRight } from 'lucide-react'

export default function DomainsPage() {
  const router = useRouter()

  const domains = [
    {
      id: 'nutrition',
      title: 'Nutrition',
      description: 'Track your meals, monitor macros, and achieve your dietary goals',
      icon: Apple,
      gradient: 'from-green-500 to-emerald-600',
      path: '/dashboard/nutrition',
      features: ['Meal Tracking', 'Macro Distribution', 'Calorie Goals', 'Weekly Trends']
    },
    {
      id: 'fitness',
      title: 'Fitness',
      description: 'Log workouts, track activity, and build healthy exercise habits',
      icon: Dumbbell,
      gradient: 'from-orange-500 to-red-600',
      path: '/dashboard/fitness',
      features: ['Workout Plans', 'Activity Tracking', 'Streak Counter', 'Progress Charts']
    },
    {
      id: 'finance',
      title: 'Finance',
      description: 'Manage budget, track expenses, and achieve financial wellness',
      icon: DollarSign,
      gradient: 'from-emerald-500 to-teal-600',
      path: '/dashboard/finance',
      features: ['Budget Tracking', 'Expense Categories', 'Savings Goals', 'Financial Trends']
    },
    {
      id: 'learning',
      title: 'Learning',
      description: 'Master new skills, complete courses, and expand your knowledge',
      icon: BookOpen,
      gradient: 'from-indigo-500 to-purple-600',
      path: '/dashboard/learning',
      features: ['Course Progress', 'Skill Mastery', 'Certifications', 'Learning Analytics']
    },
    {
      id: 'productivity',
      title: 'Productivity',
      description: 'Organize tasks, manage time, and maximize your efficiency',
      icon: Target,
      gradient: 'from-violet-500 to-fuchsia-600',
      path: '/dashboard/productivity',
      features: ['Task Manager', 'Pomodoro Timer', 'Focus Sessions', 'Weekly Reports']
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-4 md:p-6">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-blue-500/30 to-transparent rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 right-1/4 w-[800px] h-[800px] bg-gradient-to-tl from-purple-500/30 to-transparent rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-3 md:mb-4 px-2">
            Explore Life Domains 🌟
          </h1>
          <p className="text-base md:text-xl text-gray-400 px-4">
            Choose a domain to start tracking and improving your life
          </p>
        </div>

        {/* Domain Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
          {domains.map((domain) => {
            const Icon = domain.icon
            return (
              <div
                key={domain.id}
                onClick={() => router.push(domain.path)}
                className="group bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl md:rounded-3xl p-5 md:p-8 border border-white/10 cursor-pointer transform hover:scale-105 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20 active:scale-95"
              >
                {/* Icon */}
                <div className={`w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br ${domain.gradient} rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 group-hover:rotate-12 transition-transform duration-500`}>
                  <Icon className="w-8 h-8 md:w-10 md:h-10 text-white" />
                </div>

                {/* Title */}
                <h2 className="text-2xl md:text-3xl font-black text-white mb-2 md:mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-300">
                  {domain.title}
                </h2>

                {/* Description */}
                <p className="text-sm md:text-base text-gray-400 mb-4 md:mb-6 leading-relaxed">
                  {domain.description}
                </p>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  {domain.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2 text-sm">
                      <div className={`w-1.5 h-1.5 bg-gradient-to-r ${domain.gradient} rounded-full`}></div>
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <button className={`w-full px-4 md:px-6 py-3 md:py-4 bg-gradient-to-r ${domain.gradient} text-white text-sm md:text-base font-bold rounded-lg md:rounded-xl flex items-center justify-center space-x-2 group-hover:shadow-lg transition-all duration-300 active:scale-95`}>
                  <span>Get Started</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </button>
              </div>
            )
          })}
        </div>

        {/* Bottom Info */}
        <div className="mt-10 md:mt-16 text-center px-4">
          <div className="inline-block bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-xl rounded-xl md:rounded-2xl p-6 md:p-8 border border-white/10 max-w-3xl">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2 md:mb-3">
              🎯 Comprehensive Life Management
            </h3>
            <p className="text-gray-400 max-w-2xl">
              LifeSphere brings together all aspects of your life in one place. Track your health, finances, learning, and productivity to achieve holistic growth and balance.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
