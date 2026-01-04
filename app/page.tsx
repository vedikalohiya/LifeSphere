'use client'

import Link from 'next/link'
import { Heart, Brain, Users, TrendingUp, Shield, Sparkles, ArrowRight, CheckCircle, Zap, Target, Award, Moon, Sun, Droplets, Activity, Star, Clock, BarChart3, Smile, Check, X } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function HomePage() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
  const [stats, setStats] = useState({ users: 0, habits: 0, wellness: 0, satisfaction: 0 })

  // Animated counter effect
  useEffect(() => {
    const duration = 2000
    const steps = 60
    const interval = duration / steps
    
    const targets = { users: 15420, habits: 2847000, wellness: 892000, satisfaction: 99 }
    let current = { users: 0, habits: 0, wellness: 0, satisfaction: 0 }
    
    const timer = setInterval(() => {
      current = {
        users: Math.min(current.users + Math.ceil(targets.users / steps), targets.users),
        habits: Math.min(current.habits + Math.ceil(targets.habits / steps), targets.habits),
        wellness: Math.min(current.wellness + Math.ceil(targets.wellness / steps), targets.wellness),
        satisfaction: Math.min(current.satisfaction + Math.ceil(targets.satisfaction / steps), targets.satisfaction)
      }
      setStats(current)
      
      if (current.users === targets.users) {
        clearInterval(timer)
      }
    }, interval)
    
    return () => clearInterval(timer)
  }, [])

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M+`
    if (num >= 1000) return `${(num / 1000).toFixed(0)}K+`
    return num.toString()
  }

  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden">
      {/* Mega Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-gradient-to-br from-cyan-500/30 via-blue-500/20 to-transparent rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 right-1/4 w-[1000px] h-[1000px] bg-gradient-to-tl from-violet-500/30 via-purple-500/20 to-transparent rounded-full blur-3xl animate-float" style={{animationDelay: '2s', animationDuration: '25s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-gradient-to-r from-fuchsia-500/20 via-pink-500/15 to-transparent rounded-full blur-3xl animate-float" style={{animationDelay: '4s', animationDuration: '30s'}}></div>
        
        {/* Floating Particles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full animate-float opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${15 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>

      {/* Glassmorphic Navigation */}
      <nav className="relative bg-white/5 backdrop-blur-2xl border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-24">
            <Link href="/" className="flex items-center space-x-2 md:space-x-4 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-violet-500 rounded-xl md:rounded-2xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative w-10 h-10 md:w-14 md:h-14 bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-600 rounded-xl md:rounded-2xl flex items-center justify-center shadow-2xl transform group-hover:rotate-[360deg] transition-all duration-700">
                  <Sparkles className="w-5 h-5 md:w-7 md:h-7 text-white" />
                </div>
              </div>
              <span className="text-xl md:text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 animate-gradient">
                LifeSphere
              </span>
            </Link>
            <div className="flex items-center space-x-2 md:space-x-6">
              <Link href="/login" className="px-3 md:px-8 py-2 md:py-3.5 text-white/80 hover:text-white font-bold text-sm md:text-lg transition-all duration-300 hover:scale-110">
                Sign In
              </Link>
              <Link href="/signup" className="group relative px-4 md:px-10 py-2 md:py-3.5 bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 text-white font-black text-sm md:text-lg rounded-xl md:rounded-2xl shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-110 overflow-hidden">
                <span className="relative z-10 flex items-center space-x-1 md:space-x-2">
                  <span className="hidden sm:inline">Get Started Free</span>
                  <span className="sm:hidden">Start Free</span>
                  <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Revolutionary Hero Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-32 pb-16 md:pb-40">
        <div className="text-center">
          {/* Mega Badge */}
          <div className="inline-flex items-center space-x-2 md:space-x-3 px-4 md:px-6 py-2 md:py-3 bg-gradient-to-r from-cyan-500/20 via-violet-500/20 to-fuchsia-500/20 backdrop-blur-xl rounded-full border-2 border-white/20 mb-6 md:mb-12 shadow-2xl hover:scale-105 transition-transform duration-300">
            <div className="flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full animate-pulse">
              <Zap className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 text-white" />
            </div>
            <span className="text-sm md:text-lg text-white font-bold bg-clip-text">AI-Powered Life Dashboard</span>
            <span className="px-2 md:px-3 py-0.5 md:py-1 bg-emerald-500 text-white text-xs font-black rounded-full">FREE</span>
          </div>
          
          {/* Mega Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-9xl font-black text-white mb-4 md:mb-8 leading-tight md:leading-[0.95]">
            Transform Your Life
            <span className="block mt-2 md:mt-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-violet-400 to-fuchsia-400 animate-gradient">
              One Day at a Time
            </span>
          </h1>
          
          {/* Subheadline */}
          <p className="text-base sm:text-lg md:text-2xl lg:text-3xl text-gray-300 mb-8 md:mb-16 max-w-4xl mx-auto leading-relaxed font-medium px-4">
            Track habits, nurture mental wellness, connect with a supportive community.
            <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-400 font-bold">
              AI insights that empower, never diagnose.
            </span>
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-6 mb-12 md:mb-20 px-4">
            <Link href="/signup" className="group relative px-8 md:px-14 py-4 md:py-6 bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 text-white font-black text-lg md:text-2xl rounded-xl md:rounded-2xl shadow-2xl hover:shadow-cyan-500/60 transform hover:scale-110 transition-all duration-300 overflow-hidden">
              <span className="relative z-10 flex items-center justify-center space-x-2 md:space-x-3">
                <Sparkles className="w-5 h-5 md:w-7 md:h-7 group-hover:rotate-180 transition-transform duration-500" />
                <span>Start Your Journey</span>
                <ArrowRight className="w-5 h-5 md:w-7 md:h-7 group-hover:translate-x-2 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
            <Link href="/login" className="px-8 md:px-14 py-4 md:py-6 bg-white/10 backdrop-blur-xl text-white font-black text-lg md:text-2xl rounded-xl md:rounded-2xl shadow-2xl hover:bg-white/20 border-2 border-white/30 transform hover:scale-110 transition-all duration-300">
              Sign In
            </Link>
          </div>

          {/* Feature Preview Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 max-w-5xl mx-auto mb-8 md:mb-16">
            <div className="group bg-gradient-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-xl p-4 md:p-6 rounded-2xl md:rounded-3xl border border-cyan-500/30 hover:border-cyan-400 shadow-xl hover:shadow-cyan-500/50 transform hover:scale-110 hover:-translate-y-2 transition-all duration-300">
              <Moon className="w-8 h-8 md:w-10 md:h-10 text-cyan-400 mb-2 md:mb-3 mx-auto group-hover:rotate-12 transition-transform" />
              <div className="text-xl md:text-3xl font-black text-white mb-1">Sleep</div>
              <div className="text-xs md:text-sm text-cyan-200">Track & Optimize</div>
            </div>
            <div className="group bg-gradient-to-br from-blue-500/10 to-violet-500/10 backdrop-blur-xl p-4 md:p-6 rounded-2xl md:rounded-3xl border border-blue-500/30 hover:border-blue-400 shadow-xl hover:shadow-blue-500/50 transform hover:scale-110 hover:-translate-y-2 transition-all duration-300">
              <Droplets className="w-8 h-8 md:w-10 md:h-10 text-blue-400 mb-2 md:mb-3 mx-auto group-hover:rotate-12 transition-transform" />
              <div className="text-xl md:text-3xl font-black text-white mb-1">Hydration</div>
              <div className="text-sm text-blue-200">Stay Fresh</div>
            </div>
            <div className="group bg-gradient-to-br from-violet-500/10 to-purple-500/10 backdrop-blur-xl p-6 rounded-3xl border border-violet-500/30 hover:border-violet-400 shadow-xl hover:shadow-violet-500/50 transform hover:scale-110 hover:-translate-y-2 transition-all duration-300">
              <Brain className="w-10 h-10 text-violet-400 mb-3 mx-auto group-hover:rotate-12 transition-transform" />
              <div className="text-3xl font-black text-white mb-1">Mind</div>
              <div className="text-sm text-violet-200">Mental Wellness</div>
            </div>
            <div className="group bg-gradient-to-br from-fuchsia-500/10 to-pink-500/10 backdrop-blur-xl p-6 rounded-3xl border border-fuchsia-500/30 hover:border-fuchsia-400 shadow-xl hover:shadow-fuchsia-500/50 transform hover:scale-110 hover:-translate-y-2 transition-all duration-300">
              <Activity className="w-10 h-10 text-fuchsia-400 mb-3 mx-auto group-hover:rotate-12 transition-transform" />
              <div className="text-3xl font-black text-white mb-1">Activity</div>
              <div className="text-sm text-fuchsia-200">Move Daily</div>
            </div>
          </div>

          {/* Trust Indicators - Redesigned */}
          <div className="grid grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="group text-center transform hover:scale-110 transition-all duration-300">
              <div className="text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-500 mb-2">100%</div>
              <div className="text-gray-400 font-bold text-lg">Private & Secure</div>
            </div>
            <div className="group text-center transform hover:scale-110 transition-all duration-300">
              <div className="text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-500 mb-2">15K+</div>
              <div className="text-gray-400 font-bold text-lg">Happy Users</div>
            </div>
            <div className="group text-center transform hover:scale-110 transition-all duration-300">
              <div className="text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-orange-500 mb-2">∞</div>
              <div className="text-gray-400 font-bold text-lg">Growth Potential</div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Animated Stats Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="group relative bg-gradient-to-br from-cyan-500/10 to-blue-500/5 backdrop-blur-2xl p-8 rounded-3xl border border-cyan-500/30 hover:border-cyan-400/60 shadow-xl hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-110">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative">
              <Users className="w-10 h-10 text-cyan-400 mb-3 mx-auto" />
              <div className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 mb-2">
                {formatNumber(stats.users)}
              </div>
              <div className="text-cyan-200 font-bold">Happy Users</div>
            </div>
          </div>
          <div className="group relative bg-gradient-to-br from-violet-500/10 to-purple-500/5 backdrop-blur-2xl p-8 rounded-3xl border border-violet-500/30 hover:border-violet-400/60 shadow-xl hover:shadow-violet-500/50 transition-all duration-300 transform hover:scale-110">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative">
              <Activity className="w-10 h-10 text-violet-400 mb-3 mx-auto" />
              <div className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-purple-500 mb-2">
                {formatNumber(stats.habits)}
              </div>
              <div className="text-violet-200 font-bold">Habits Tracked</div>
            </div>
          </div>
          <div className="group relative bg-gradient-to-br from-fuchsia-500/10 to-pink-500/5 backdrop-blur-2xl p-8 rounded-3xl border border-fuchsia-500/30 hover:border-fuchsia-400/60 shadow-xl hover:shadow-fuchsia-500/50 transition-all duration-300 transform hover:scale-110">
            <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative">
              <Brain className="w-10 h-10 text-fuchsia-400 mb-3 mx-auto" />
              <div className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-400 to-pink-500 mb-2">
                {formatNumber(stats.wellness)}
              </div>
              <div className="text-fuchsia-200 font-bold">Wellness Logs</div>
            </div>
          </div>
          <div className="group relative bg-gradient-to-br from-emerald-500/10 to-teal-500/5 backdrop-blur-2xl p-8 rounded-3xl border border-emerald-500/30 hover:border-emerald-400/60 shadow-xl hover:shadow-emerald-500/50 transition-all duration-300 transform hover:scale-110">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative">
              <Star className="w-10 h-10 text-emerald-400 mb-3 mx-auto" />
              <div className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-teal-500 mb-2">
                {stats.satisfaction}%
              </div>
              <div className="text-emerald-200 font-bold">Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mega Features Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div className="text-center mb-20">
          <div className="inline-block px-6 py-2 bg-gradient-to-r from-cyan-500/20 to-violet-500/20 backdrop-blur-xl rounded-full border border-white/20 mb-6">
            <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-400">Powerful Features</span>
          </div>
          <h2 className="text-6xl md:text-7xl font-black text-white mb-6">
            Everything You Need to
            <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">
              Live Your Best Life
            </span>
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Feature 1 - Habits */}
          <div className="group relative bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-transparent backdrop-blur-2xl rounded-3xl p-10 border border-cyan-500/20 hover:border-cyan-400/60 shadow-2xl hover:shadow-cyan-500/50 transform hover:scale-105 hover:-translate-y-3 transition-all duration-500">
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500"></div>
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-3xl flex items-center justify-center mb-6 shadow-2xl group-hover:shadow-cyan-500/50 group-hover:rotate-12 transition-all duration-500">
                <Heart className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-4xl font-black text-white mb-4">Smart Habit Tracking</h3>
              <p className="text-gray-300 leading-relaxed text-xl mb-6">
                Monitor sleep, hydration, exercise, meditation, and more. Beautiful circular progress rings and AI-detected patterns keep you motivated. 🎯
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-2 bg-cyan-500/20 backdrop-blur-xl border border-cyan-500/30 rounded-full text-cyan-300 text-sm font-bold">Streak Tracking</span>
                <span className="px-4 py-2 bg-blue-500/20 backdrop-blur-xl border border-blue-500/30 rounded-full text-blue-300 text-sm font-bold">Visual Progress</span>
                <span className="px-4 py-2 bg-violet-500/20 backdrop-blur-xl border border-violet-500/30 rounded-full text-violet-300 text-sm font-bold">AI Insights</span>
              </div>
            </div>
          </div>

          {/* Feature 2 - Wellness */}
          <div className="group relative bg-gradient-to-br from-violet-500/10 via-purple-500/10 to-transparent backdrop-blur-2xl rounded-3xl p-10 border border-violet-500/20 hover:border-violet-400/60 shadow-2xl hover:shadow-violet-500/50 transform hover:scale-105 hover:-translate-y-3 transition-all duration-500">
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-violet-500/20 to-transparent rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500"></div>
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-violet-400 to-purple-500 rounded-3xl flex items-center justify-center mb-6 shadow-2xl group-hover:shadow-violet-500/50 group-hover:rotate-12 transition-all duration-500">
                <Brain className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-4xl font-black text-white mb-4">Mental Wellness Hub</h3>
              <p className="text-gray-300 leading-relaxed text-xl mb-6">
                Track your mood, practice meditation with timers, journal your thoughts, monitor stress levels. A safe space for self-reflection—no diagnosis, just awareness. 🧘
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-2 bg-violet-500/20 backdrop-blur-xl border border-violet-500/30 rounded-full text-violet-300 text-sm font-bold">Mood Tracking</span>
                <span className="px-4 py-2 bg-purple-500/20 backdrop-blur-xl border border-purple-500/30 rounded-full text-purple-300 text-sm font-bold">Meditation Timer</span>
                <span className="px-4 py-2 bg-fuchsia-500/20 backdrop-blur-xl border border-fuchsia-500/30 rounded-full text-fuchsia-300 text-sm font-bold">Journaling</span>
              </div>
            </div>
          </div>

          {/* Feature 3 - Community */}
          <div className="group relative bg-gradient-to-br from-emerald-500/10 via-teal-500/10 to-transparent backdrop-blur-2xl rounded-3xl p-10 border border-emerald-500/20 hover:border-emerald-400/60 shadow-2xl hover:shadow-emerald-500/50 transform hover:scale-105 hover:-translate-y-3 transition-all duration-500">
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-emerald-500/20 to-transparent rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500"></div>
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-3xl flex items-center justify-center mb-6 shadow-2xl group-hover:shadow-emerald-500/50 group-hover:rotate-12 transition-all duration-500">
                <Users className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-4xl font-black text-white mb-4">Supportive Community</h3>
              <p className="text-gray-300 leading-relaxed text-xl mb-6">
                Share experiences, react to posts, offer support. AI-moderated safe space where you can connect with others on similar journeys. 💬
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-2 bg-emerald-500/20 backdrop-blur-xl border border-emerald-500/30 rounded-full text-emerald-300 text-sm font-bold">Share Posts</span>
                <span className="px-4 py-2 bg-teal-500/20 backdrop-blur-xl border border-teal-500/30 rounded-full text-teal-300 text-sm font-bold">AI Moderation</span>
                <span className="px-4 py-2 bg-cyan-500/20 backdrop-blur-xl border border-cyan-500/30 rounded-full text-cyan-300 text-sm font-bold">Safe Space</span>
              </div>
            </div>
          </div>

          {/* Feature 4 - Analytics */}
          <div className="group relative bg-gradient-to-br from-orange-500/10 via-amber-500/10 to-transparent backdrop-blur-2xl rounded-3xl p-10 border border-orange-500/20 hover:border-orange-400/60 shadow-2xl hover:shadow-orange-500/50 transform hover:scale-105 hover:-translate-y-3 transition-all duration-500">
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-orange-500/20 to-transparent rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500"></div>
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-orange-400 to-amber-500 rounded-3xl flex items-center justify-center mb-6 shadow-2xl group-hover:shadow-orange-500/50 group-hover:rotate-12 transition-all duration-500">
                <TrendingUp className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-4xl font-black text-white mb-4">AI-Powered Insights</h3>
              <p className="text-gray-300 leading-relaxed text-xl mb-6">
                Visualize trends with beautiful charts, get personalized recommendations, discover patterns you didn't know existed. AI assists, you control. 📊
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-2 bg-orange-500/20 backdrop-blur-xl border border-orange-500/30 rounded-full text-orange-300 text-sm font-bold">Smart Analytics</span>
                <span className="px-4 py-2 bg-amber-500/20 backdrop-blur-xl border border-amber-500/30 rounded-full text-amber-300 text-sm font-bold">Pattern Detection</span>
                <span className="px-4 py-2 bg-yellow-500/20 backdrop-blur-xl border border-yellow-500/30 rounded-full text-yellow-300 text-sm font-bold">Personalized Tips</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="relative bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 py-24 border-y border-white/10">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
            <div className="transform hover:scale-110 transition-all">
              <div className="text-7xl font-black mb-3 text-white">15K+</div>
              <div className="text-2xl text-cyan-100 font-bold">Happy Users</div>
            </div>
            <div className="transform hover:scale-110 transition-all">
              <div className="text-7xl font-black mb-3 text-white">2M+</div>
              <div className="text-2xl text-blue-100 font-bold">Habits Tracked</div>
            </div>
            <div className="transform hover:scale-110 transition-all">
              <div className="text-7xl font-black mb-3 text-white">800K+</div>
              <div className="text-2xl text-purple-100 font-bold">Wellness Logs</div>
            </div>
            <div className="transform hover:scale-110 transition-all">
              <div className="text-7xl font-black mb-3 text-white">99%</div>
              <div className="text-2xl text-pink-100 font-bold">Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table - LifeSphere vs Others */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div className="text-center mb-20">
          <div className="inline-block px-6 py-2 bg-gradient-to-r from-amber-500/20 to-orange-500/20 backdrop-blur-xl rounded-full border border-white/20 mb-6">
            <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">Why Choose Us</span>
          </div>
          <h2 className="text-6xl md:text-7xl font-black text-white mb-6">
            Not Just Another
            <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-red-400">
              Tracking App
            </span>
          </h2>
        </div>

        <div className="relative bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
          <div className="grid grid-cols-3 gap-px bg-white/10">
            {/* Header Row */}
            <div className="bg-slate-950 p-6"></div>
            <div className="bg-gradient-to-br from-cyan-500/10 to-violet-500/10 backdrop-blur-xl p-6 text-center">
              <div className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-violet-400">LifeSphere</div>
              <div className="text-sm text-cyan-300 font-bold mt-2">🚀 The Smart Choice</div>
            </div>
            <div className="bg-slate-950 p-6 text-center">
              <div className="text-2xl font-bold text-gray-500">Other Apps</div>
              <div className="text-sm text-gray-600 mt-2">😕 Outdated</div>
            </div>

            {/* AI Insights */}
            <div className="bg-slate-950 p-6 flex items-center">
              <span className="text-xl font-bold text-white">AI-Powered Insights</span>
            </div>
            <div className="bg-gradient-to-br from-cyan-500/5 to-violet-500/5 p-6 text-center">
              <Check className="w-10 h-10 text-emerald-400 mx-auto" />
              <div className="text-sm text-emerald-300 font-bold mt-2">Advanced ML</div>
            </div>
            <div className="bg-slate-950 p-6 text-center">
              <X className="w-10 h-10 text-red-400/50 mx-auto" />
              <div className="text-sm text-gray-600 mt-2">Basic or None</div>
            </div>

            {/* Privacy */}
            <div className="bg-slate-950 p-6 flex items-center">
              <span className="text-xl font-bold text-white">Privacy First</span>
            </div>
            <div className="bg-gradient-to-br from-cyan-500/5 to-violet-500/5 p-6 text-center">
              <Check className="w-10 h-10 text-emerald-400 mx-auto" />
              <div className="text-sm text-emerald-300 font-bold mt-2">100% Private</div>
            </div>
            <div className="bg-slate-950 p-6 text-center">
              <X className="w-10 h-10 text-red-400/50 mx-auto" />
              <div className="text-sm text-gray-600 mt-2">Data Sold</div>
            </div>

            {/* Community */}
            <div className="bg-slate-950 p-6 flex items-center">
              <span className="text-xl font-bold text-white">Safe Community</span>
            </div>
            <div className="bg-gradient-to-br from-cyan-500/5 to-violet-500/5 p-6 text-center">
              <Check className="w-10 h-10 text-emerald-400 mx-auto" />
              <div className="text-sm text-emerald-300 font-bold mt-2">AI Moderated</div>
            </div>
            <div className="bg-slate-950 p-6 text-center">
              <X className="w-10 h-10 text-red-400/50 mx-auto" />
              <div className="text-sm text-gray-600 mt-2">No Community</div>
            </div>

            {/* Mental Wellness */}
            <div className="bg-slate-950 p-6 flex items-center">
              <span className="text-xl font-bold text-white">Mental Wellness</span>
            </div>
            <div className="bg-gradient-to-br from-cyan-500/5 to-violet-500/5 p-6 text-center">
              <Check className="w-10 h-10 text-emerald-400 mx-auto" />
              <div className="text-sm text-emerald-300 font-bold mt-2">Full Suite</div>
            </div>
            <div className="bg-slate-950 p-6 text-center">
              <X className="w-10 h-10 text-red-400/50 mx-auto" />
              <div className="text-sm text-gray-600 mt-2">Limited</div>
            </div>

            {/* Price */}
            <div className="bg-slate-950 p-6 flex items-center">
              <span className="text-xl font-bold text-white">Pricing</span>
            </div>
            <div className="bg-gradient-to-br from-cyan-500/5 to-violet-500/5 p-6 text-center">
              <Check className="w-10 h-10 text-emerald-400 mx-auto" />
              <div className="text-sm text-emerald-300 font-bold mt-2">100% FREE</div>
            </div>
            <div className="bg-slate-950 p-6 text-center">
              <X className="w-10 h-10 text-red-400/50 mx-auto" />
              <div className="text-sm text-gray-600 mt-2">$10-30/mo</div>
            </div>

            {/* Beautiful Design */}
            <div className="bg-slate-950 p-6 flex items-center">
              <span className="text-xl font-bold text-white">Modern Design</span>
            </div>
            <div className="bg-gradient-to-br from-cyan-500/5 to-violet-500/5 p-6 text-center">
              <Check className="w-10 h-10 text-emerald-400 mx-auto" />
              <div className="text-sm text-emerald-300 font-bold mt-2">Gorgeous UI</div>
            </div>
            <div className="bg-slate-950 p-6 text-center">
              <X className="w-10 h-10 text-red-400/50 mx-auto" />
              <div className="text-sm text-gray-600 mt-2">Outdated</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div className="text-center mb-20">
          <div className="inline-block px-6 py-2 bg-gradient-to-r from-pink-500/20 to-purple-500/20 backdrop-blur-xl rounded-full border border-white/20 mb-6">
            <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">User Stories</span>
          </div>
          <h2 className="text-6xl md:text-7xl font-black text-white mb-6">
            Loved by Thousands
            <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-400">
              of Happy Users
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Testimonial 1 */}
          <div className="group relative bg-gradient-to-br from-cyan-500/10 to-blue-500/5 backdrop-blur-2xl p-8 rounded-3xl border border-cyan-500/20 hover:border-cyan-400/60 shadow-xl hover:shadow-cyan-500/50 transform hover:scale-105 hover:-rotate-1 transition-all duration-500">
            <div className="flex items-center mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <p className="text-gray-200 text-lg leading-relaxed mb-6 italic">
              "LifeSphere completely transformed how I approach my daily habits. The AI insights are incredibly accurate and the design is just beautiful!"
            </p>
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-black text-xl">SK</span>
              </div>
              <div>
                <div className="text-white font-bold text-lg">Sarah Kim</div>
                <div className="text-cyan-300 text-sm">Software Engineer</div>
              </div>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="group relative bg-gradient-to-br from-violet-500/10 to-purple-500/5 backdrop-blur-2xl p-8 rounded-3xl border border-violet-500/20 hover:border-violet-400/60 shadow-xl hover:shadow-violet-500/50 transform hover:scale-105 hover:rotate-1 transition-all duration-500">
            <div className="flex items-center mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <p className="text-gray-200 text-lg leading-relaxed mb-6 italic">
              "The mental wellness features are game-changing. Finally, an app that cares about my whole well-being, not just productivity."
            </p>
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-gradient-to-br from-violet-400 to-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white font-black text-xl">MR</span>
              </div>
              <div>
                <div className="text-white font-bold text-lg">Marcus Rodriguez</div>
                <div className="text-violet-300 text-sm">Graduate Student</div>
              </div>
            </div>
          </div>

          {/* Testimonial 3 */}
          <div className="group relative bg-gradient-to-br from-fuchsia-500/10 to-pink-500/5 backdrop-blur-2xl p-8 rounded-3xl border border-fuchsia-500/20 hover:border-fuchsia-400/60 shadow-xl hover:shadow-fuchsia-500/50 transform hover:scale-105 hover:-rotate-1 transition-all duration-500">
            <div className="flex items-center mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <p className="text-gray-200 text-lg leading-relaxed mb-6 italic">
              "Best wellness app I've ever used. The community is supportive and the circular progress rings are so satisfying to watch!"
            </p>
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-gradient-to-br from-fuchsia-400 to-pink-500 rounded-full flex items-center justify-center">
                <span className="text-white font-black text-xl">EP</span>
              </div>
              <div>
                <div className="text-white font-bold text-lg">Emma Patel</div>
                <div className="text-fuchsia-300 text-sm">Yoga Instructor</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Demo Preview */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div className="text-center mb-20">
          <div className="inline-block px-6 py-2 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 backdrop-blur-xl rounded-full border border-white/20 mb-6">
            <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400">See It In Action</span>
          </div>
          <h2 className="text-6xl md:text-7xl font-black text-white mb-6">
            Experience the
            <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-400">
              Beautiful Interface
            </span>
          </h2>
        </div>

        <div className="relative bg-gradient-to-br from-slate-900 to-slate-950 rounded-3xl p-8 border-4 border-white/10 shadow-2xl overflow-hidden">
          {/* Mock Dashboard Preview */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-violet-500/5 to-fuchsia-500/5"></div>
          <div className="relative">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Mock Habit Card */}
              <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/10 backdrop-blur-xl p-6 rounded-2xl border border-cyan-500/30 transform hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <Moon className="w-8 h-8 text-cyan-400" />
                    <span className="text-white font-bold text-lg">Sleep</span>
                  </div>
                  <div className="text-cyan-400 font-black text-2xl">8h</div>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" style={{width: '80%'}}></div>
                </div>
              </div>

              {/* Mock Wellness Card */}
              <div className="bg-gradient-to-br from-violet-500/20 to-purple-500/10 backdrop-blur-xl p-6 rounded-2xl border border-violet-500/30 transform hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <Smile className="w-8 h-8 text-violet-400" />
                    <span className="text-white font-bold text-lg">Mood</span>
                  </div>
                  <div className="text-violet-400 font-black text-2xl">😊</div>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-violet-400 to-purple-500 rounded-full" style={{width: '90%'}}></div>
                </div>
              </div>

              {/* Mock Analytics Card */}
              <div className="bg-gradient-to-br from-fuchsia-500/20 to-pink-500/10 backdrop-blur-xl p-6 rounded-2xl border border-fuchsia-500/30 transform hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <BarChart3 className="w-8 h-8 text-fuchsia-400" />
                    <span className="text-white font-bold text-lg">Insights</span>
                  </div>
                  <div className="text-fuchsia-400 font-black text-2xl">↗</div>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-fuchsia-400 to-pink-500 rounded-full" style={{width: '95%'}}></div>
                </div>
              </div>
            </div>

            <div className="mt-8 text-center">
              <Link href="/signup" className="inline-flex items-center px-10 py-4 bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 text-white font-black text-xl rounded-2xl shadow-2xl hover:shadow-cyan-500/50 transform hover:scale-110 transition-all duration-300">
                <span>Try the Full Dashboard</span>
                <ArrowRight className="w-6 h-6 ml-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Principles Section - Modernized */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="text-center mb-20">
          <div className="inline-block px-6 py-2 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 backdrop-blur-xl rounded-full border border-white/20 mb-6">
            <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Core Values</span>
          </div>
          <h2 className="text-6xl md:text-7xl font-black text-white mb-6">
            Built on Strong
            <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400">
              Ethical Principles
            </span>
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="group relative bg-gradient-to-br from-emerald-500/10 to-teal-500/5 backdrop-blur-2xl p-12 rounded-3xl border border-emerald-500/30 hover:border-emerald-400/60 shadow-2xl hover:shadow-emerald-500/50 transition-all duration-500 transform hover:scale-105">
            <div className="flex items-start space-x-6">
              <div className="relative flex-shrink-0">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative w-20 h-20 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center shadow-2xl group-hover:rotate-12 transition-transform duration-500">
                  <CheckCircle className="w-10 h-10 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-4xl font-black text-white mb-4">Genuinely Useful</h3>
                <p className="text-gray-300 text-xl leading-relaxed">Solves real daily challenges. Not just another productivity app. Actually makes life better.</p>
              </div>
            </div>
          </div>

          <div className="group relative bg-gradient-to-br from-blue-500/10 to-indigo-500/5 backdrop-blur-2xl p-12 rounded-3xl border border-blue-500/30 hover:border-blue-400/60 shadow-2xl hover:shadow-blue-500/50 transition-all duration-500 transform hover:scale-105">
            <div className="flex items-start space-x-6">
              <div className="relative flex-shrink-0">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative w-20 h-20 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center shadow-2xl group-hover:rotate-12 transition-transform duration-500">
                  <Shield className="w-10 h-10 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-4xl font-black text-white mb-4">Deeply Ethical</h3>
                <p className="text-gray-300 text-xl leading-relaxed">No medical diagnosis. No dark patterns. Your data stays yours. Privacy first, always.</p>
              </div>
            </div>
          </div>

          <div className="group relative bg-gradient-to-br from-violet-500/10 to-purple-500/5 backdrop-blur-2xl p-12 rounded-3xl border border-violet-500/30 hover:border-violet-400/60 shadow-2xl hover:shadow-violet-500/50 transition-all duration-500 transform hover:scale-105">
            <div className="flex items-start space-x-6">
              <div className="relative flex-shrink-0">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-400 to-purple-500 rounded-2xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative w-20 h-20 bg-gradient-to-br from-violet-400 to-purple-500 rounded-2xl flex items-center justify-center shadow-2xl group-hover:rotate-12 transition-transform duration-500">
                  <Target className="w-10 h-10 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-4xl font-black text-white mb-4">Truly Balanced</h3>
                <p className="text-gray-300 text-xl leading-relaxed">Mind, body, and community. Holistic wellness without the overwhelm or pressure.</p>
              </div>
            </div>
          </div>

          <div className="group relative bg-gradient-to-br from-fuchsia-500/10 to-pink-500/5 backdrop-blur-2xl p-12 rounded-3xl border border-fuchsia-500/30 hover:border-fuchsia-400/60 shadow-2xl hover:shadow-fuchsia-500/50 transition-all duration-500 transform hover:scale-105">
            <div className="flex items-start space-x-6">
              <div className="relative flex-shrink-0">
                <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-400 to-pink-500 rounded-2xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative w-20 h-20 bg-gradient-to-br from-fuchsia-400 to-pink-500 rounded-2xl flex items-center justify-center shadow-2xl group-hover:rotate-12 transition-transform duration-500">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-4xl font-black text-white mb-4">Human-First AI</h3>
                <p className="text-gray-300 text-xl leading-relaxed">AI empowers and suggests. You make decisions. Technology serves you, not controls you.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Mega CTA */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div className="relative bg-gradient-to-r from-cyan-600 via-blue-600 to-violet-600 rounded-3xl p-24 text-center overflow-hidden border-4 border-white/20 shadow-2xl">
          {/* Background Effects */}
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-10 right-10 w-48 h-48 bg-white/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
          </div>
          
          <div className="relative z-10">
            <div className="inline-flex items-center space-x-3 px-6 py-3 bg-white/20 backdrop-blur-xl rounded-full mb-10 shadow-xl">
              <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full animate-pulse">
                <Award className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-black text-xl">Join 15,000+ Happy Users</span>
            </div>
            
            <h2 className="text-7xl md:text-8xl font-black text-white mb-8 leading-tight">
              Ready to Transform
              <span className="block mt-2">Your Life?</span>
            </h2>
            
            <p className="text-3xl text-white/90 mb-14 max-w-4xl mx-auto font-medium leading-relaxed">
              Start tracking habits, nurturing mental wellness, and connecting with community.
              <span className="block mt-2 font-bold">Completely free. Forever.</span>
            </p>
            
            <Link href="/signup" className="group inline-flex items-center px-16 py-7 bg-white text-blue-600 font-black text-3xl rounded-2xl shadow-2xl hover:shadow-white/60 transform hover:scale-110 transition-all duration-300">
              <span>Start Your Journey</span>
              <Sparkles className="w-9 h-9 ml-4 group-hover:rotate-180 transition-transform duration-500" />
            </Link>
            
            <div className="mt-12 text-white/80 text-lg">
              No credit card required • Set up in 2 minutes • Cancel anytime
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-black/40 backdrop-blur-2xl border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-2xl shadow-xl">
                  <Sparkles className="w-6 h-6 text-white m-3" />
                </div>
                <span className="text-2xl font-black text-white">LifeSphere</span>
              </div>
              <p className="text-gray-400">Your smart living companion for balanced life.</p>
            </div>
            <div>
              <h4 className="text-xl font-black text-white mb-6">Product</h4>
              <ul className="space-y-3">
                <li><Link href="#" className="text-gray-400 hover:text-white transition">Features</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition">Pricing</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-black text-white mb-6">Company</h4>
              <ul className="space-y-3">
                <li><Link href="#" className="text-gray-400 hover:text-white transition">About</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition">Blog</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-black text-white mb-6">Legal</h4>
              <ul className="space-y-3">
                <li><Link href="#" className="text-gray-400 hover:text-white transition">Privacy</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition">Terms</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition">Ethics</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center">
            <p className="text-gray-400">
              &copy; 2026 LifeSphere. Transform your life, one day at a time. 🚀
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
