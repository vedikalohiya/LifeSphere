'use client'

import { useState, useEffect } from 'react'
import { 
  TrendingUp, Brain, Heart, Activity, Sparkles, Target, 
  CheckCircle2, AlertCircle, Zap, Moon, Coffee, Book,
  Calendar, ArrowRight, Plus, Eye, TrendingDown, Award,
  Users, MessageSquare, Flame, Clock, ChevronRight, X,
  Lightbulb, Shield, Bookmark, ThumbsUp, ThumbsDown, Mail,
  Download, Star, Bell, BellOff, Search, Filter, History,
  TrendingUp as TrendUp, Cloud, Sun, CloudRain, Wind,
  Trophy, Repeat, BarChart2, Share2, Settings, List,
  PlayCircle, PauseCircle, Edit3, Trash2, Send
} from 'lucide-react'

// ==============================
// TYPES & INTERFACES
// ==============================

interface Insight {
  id: string
  title: string
  pattern: string
  impact: string
  suggestion: string
  type: 'daily' | 'weekly' | 'correlation' | 'strength' | 'weakness' | 'cross-domain'
  priority: 'high' | 'medium' | 'low'
  domain: string
  actionable: boolean
  actionLabel?: string
  actionPath?: string
  timestamp?: Date
  rating?: number
  bookmarked?: boolean
  seenCount?: number
}

interface StrengthWeakness {
  type: 'strength' | 'weakness'
  title: string
  description: string
  icon: any
  color: string
}

interface GoalProgress {
  domain: string
  goal: string
  current: number
  target: number
  percentage: number
  status: 'on-track' | 'needs-attention' | 'excellent'
}

interface BehavioralTrigger {
  trigger: string
  effect: string
  confidence: 'high' | 'medium' | 'low'
  suggestion: string
}

interface InsightHistory {
  insight: Insight
  viewedAt: Date
  progressMade?: string
  improvementPercentage?: number
}

interface ComparisonPeriod {
  metric: string
  thisWeek: number
  lastWeek: number
  change: number
  trend: 'up' | 'down' | 'stable'
  isImprovement: boolean
}

interface PredictiveInsight {
  id: string
  prediction: string
  confidence: 'high' | 'medium' | 'low'
  basedOn: string
  suggestion: string
  timeframe: string
}

interface Question {
  id: string
  question: string
  answer: string
  relatedInsights: string[]
  askedAt?: Date
}

interface ActionPlan {
  id: string
  title: string
  goal: string
  steps: ActionStep[]
  createdAt: Date
  completionRate: number
  domain: string
}

interface ActionStep {
  id: string
  description: string
  weekNumber: number
  completed: boolean
  impact?: string
}

interface InsightRating {
  insightId: string
  rating: 'helpful' | 'not-helpful'
  feedback?: string
  timestamp: Date
}

interface BookmarkedInsight {
  insight: Insight
  tags: string[]
  bookmarkedAt: Date
  notes?: string
}

interface WeeklyDigest {
  weekStarting: Date
  topInsights: Insight[]
  improvements: string[]
  challenges: string[]
  nextWeekGoals: string[]
}

interface TimePattern {
  timeOfDay: 'morning' | 'afternoon' | 'evening' | 'night'
  metric: string
  averageValue: number
  bestTime: string
  worstTime: string
}

interface HabitRecommendation {
  id: string
  habit: string
  reason: string
  basedOnWeakness: string
  expectedImpact: string
  difficulty: 'easy' | 'medium' | 'hard'
  similarUserSuccess: number
}

interface SocialImpact {
  socialTimeHours: number
  aloneTimeHours: number
  qualityScore: number
  impactOnWellness: string
  recommendation: string
}

interface NotificationPreference {
  type: 'insight' | 'streak' | 'milestone' | 'weekly-digest'
  enabled: boolean
  frequency: 'daily' | 'weekly' | 'monthly'
}

interface CustomMetric {
  id: string
  name: string
  unit: string
  values: { date: Date; value: number }[]
  correlateWith: string[]
}

interface EnvironmentalData {
  date: Date
  weather: 'sunny' | 'cloudy' | 'rainy' | 'stormy'
  temperature: number
  moodScore: number
  energyLevel: number
}

interface Milestone {
  id: string
  title: string
  description: string
  achievedAt: Date
  badge: string
  category: string
}

// ==============================
// MOCK DATA GENERATION
// ==============================

const generateTopDailyInsight = (): Insight => {
  const insights = [
    {
      title: "Your mood is higher on days you exercised",
      pattern: "You logged walk or fitness on 4 out of 5 good mood days.",
      impact: "Physical activity correlates with 25% better mood scores.",
      suggestion: "Try scheduling a short walk today.",
      domain: "Wellness & Fitness",
      actionLabel: "Schedule Walk",
      actionPath: "/dashboard/fitness"
    },
    {
      title: "Meditation reduces your stress spikes",
      pattern: "On days you meditated, stress was 30% lower on average.",
      impact: "Mindfulness practice creates measurable calm.",
      suggestion: "Add a 5-minute meditation before lunch.",
      domain: "Self-Care",
      actionLabel: "Start Session",
      actionPath: "/dashboard/selfcare"
    },
    {
      title: "Sleep quality impacts productivity",
      pattern: "Days with 7+ hours of sleep showed 40% better task completion.",
      impact: "Rest directly affects your ability to focus.",
      suggestion: "Set a bedtime reminder for 10 PM tonight.",
      domain: "Wellness",
      actionLabel: "Set Reminder",
      actionPath: "/dashboard/wellness"
    }
  ]
  
  const selected = insights[Math.floor(Math.random() * insights.length)]
  return {
    id: '1',
    type: 'daily',
    priority: 'high',
    actionable: true,
    ...selected
  }
}

const generateWeeklySummary = (): Insight => {
  return {
    id: '2',
    title: "This week, you rested 20% less than last week",
    pattern: "Sleep and relaxation were lower, which could affect wellness.",
    impact: "Reduced rest may lead to increased stress and lower energy.",
    suggestion: "Try allocating time for a rest break each day.",
    type: 'weekly',
    priority: 'high',
    domain: "Wellness",
    actionable: true,
    actionLabel: "Plan Rest Time",
    actionPath: "/dashboard/selfcare"
  }
}

const generateTrendInsights = (): Insight[] => {
  return [
    {
      id: '3',
      title: "Sleep vs Mood",
      pattern: "Higher sleep correlates with better mood days",
      impact: "Every extra hour of sleep improves mood by 15%",
      suggestion: "Maintain 7-8 hours consistently",
      type: 'correlation',
      priority: 'medium',
      domain: "Wellness",
      actionable: false
    },
    {
      id: '4',
      title: "Wellness & Morning Activity",
      pattern: "Active mornings lead to better wellness scores",
      impact: "Morning movement sets positive tone for entire day",
      suggestion: "Try a 10-minute morning stretch routine",
      type: 'correlation',
      priority: 'medium',
      domain: "Fitness",
      actionable: true,
      actionLabel: "Add Morning Routine",
      actionPath: "/dashboard/habits"
    },
    {
      id: '5',
      title: "Productivity & Stress Correlation",
      pattern: "Days with productive tasks had lower stress",
      impact: "Completing tasks reduces mental load",
      suggestion: "Break large tasks into smaller wins",
      type: 'correlation',
      priority: 'medium',
      domain: "Productivity",
      actionable: false
    }
  ]
}

const generateHabitEffectiveness = (): Insight[] => {
  return [
    {
      id: '6',
      title: "Meditation slows stress spikes",
      pattern: "On days you meditated, average stress was 15% lower",
      impact: "Consistent practice builds resilience",
      suggestion: "Keep up daily meditation habit",
      type: 'correlation',
      priority: 'high',
      domain: "Self-Care",
      actionable: false
    },
    {
      id: '7',
      title: "Hydration improves energy levels",
      pattern: "Days with 8+ glasses of water showed better energy",
      impact: "Proper hydration directly affects vitality",
      suggestion: "Set hourly water reminders",
      type: 'correlation',
      priority: 'medium',
      domain: "Wellness",
      actionable: true,
      actionLabel: "Track Water",
      actionPath: "/dashboard/nutrition"
    }
  ]
}

const generateStrengthsWeaknesses = (): StrengthWeakness[] => {
  return [
    {
      type: 'strength',
      title: 'Consistent Walking',
      description: 'You walked 6 out of 7 days this week',
      icon: Activity,
      color: 'from-green-500 to-emerald-500'
    },
    {
      type: 'strength',
      title: 'Hydration',
      description: 'Hit water goal every day',
      icon: Coffee,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      type: 'weakness',
      title: 'Inconsistent Relaxation',
      description: 'Only 2 dedicated rest sessions this week',
      icon: Moon,
      color: 'from-orange-500 to-red-500'
    },
    {
      type: 'weakness',
      title: 'Late Screen Time',
      description: 'Phone usage after 10 PM on 5 nights',
      icon: Eye,
      color: 'from-yellow-500 to-orange-500'
    }
  ]
}

const generateGoalProgress = (): GoalProgress[] => {
  return [
    {
      domain: 'Hydration',
      goal: 'Drink 8 glasses daily',
      current: 5,
      target: 7,
      percentage: 71,
      status: 'on-track'
    },
    {
      domain: 'Learning',
      goal: 'Study 10 hours weekly',
      current: 6,
      target: 10,
      percentage: 60,
      status: 'needs-attention'
    },
    {
      domain: 'Fitness',
      goal: 'Exercise 5 days/week',
      current: 6,
      target: 5,
      percentage: 120,
      status: 'excellent'
    }
  ]
}

const generateCrossDomainPatterns = (): Insight[] => {
  return [
    {
      id: '8',
      title: "When you socialized more, stress was lower",
      pattern: "Social interactions on 3+ days reduced weekly stress by 20%",
      impact: "Connection is a powerful stress buffer",
      suggestion: "Schedule a coffee chat or call this week",
      type: 'cross-domain',
      priority: 'high',
      domain: "Social & Wellness",
      actionable: true,
      actionLabel: "Plan Social Time",
      actionPath: "/dashboard/community"
    },
    {
      id: '9',
      title: "Learning sessions improve mood",
      pattern: "Days with study time showed 18% higher mood scores",
      impact: "Growth activities create fulfillment",
      suggestion: "Keep learning as part of daily routine",
      type: 'cross-domain',
      priority: 'medium',
      domain: "Learning & Wellness",
      actionable: false
    }
  ]
}

const generateBehavioralTriggers = (): BehavioralTrigger[] => {
  return [
    {
      trigger: "Screen time after 9 PM",
      effect: "Tends to lower sleep quality by 25%",
      confidence: 'high',
      suggestion: "Set device bedtime mode for 9 PM"
    },
    {
      trigger: "Skipping breakfast",
      effect: "Correlates with lower energy throughout day",
      confidence: 'medium',
      suggestion: "Prep overnight oats or quick breakfast"
    }
  ]
}

// New Feature Generators
const generateInsightHistory = (): InsightHistory[] => {
  return [
    {
      insight: {
        id: 'h1',
        title: "Sleep affects your mood significantly",
        pattern: "Tracked 2 weeks ago",
        impact: "Recognized sleep-mood connection",
        suggestion: "Maintain sleep schedule",
        type: 'correlation',
        priority: 'high',
        domain: "Wellness",
        actionable: false
      },
      viewedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
      progressMade: "Your sleep improved by 1.5 hours/night",
      improvementPercentage: 30
    },
    {
      insight: {
        id: 'h2',
        title: "Morning exercise boosts energy",
        pattern: "Tracked 1 week ago",
        impact: "Started morning routine",
        suggestion: "Continue morning movement",
        type: 'daily',
        priority: 'medium',
        domain: "Fitness",
        actionable: false
      },
      viewedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      progressMade: "Exercised 5 out of 7 mornings",
      improvementPercentage: 71
    }
  ]
}

const generateComparisonData = (): ComparisonPeriod[] => {
  return [
    {
      metric: "Sleep Quality",
      thisWeek: 7.5,
      lastWeek: 6.2,
      change: 1.3,
      trend: 'up',
      isImprovement: true
    },
    {
      metric: "Stress Level",
      thisWeek: 4.2,
      lastWeek: 6.1,
      change: -1.9,
      trend: 'down',
      isImprovement: true
    },
    {
      metric: "Exercise Days",
      thisWeek: 5,
      lastWeek: 3,
      change: 2,
      trend: 'up',
      isImprovement: true
    },
    {
      metric: "Screen Time (hrs)",
      thisWeek: 6.5,
      lastWeek: 5.0,
      change: 1.5,
      trend: 'up',
      isImprovement: false
    }
  ]
}

const generatePredictiveInsights = (): PredictiveInsight[] => {
  return [
    {
      id: 'p1',
      prediction: "Tomorrow's energy will likely be HIGH",
      confidence: 'high',
      basedOn: "You slept 8 hours tonight and exercised today",
      suggestion: "Great time to tackle challenging tasks",
      timeframe: "Tomorrow"
    },
    {
      id: 'p2',
      prediction: "Stress may spike on Monday",
      confidence: 'medium',
      basedOn: "You usually feel stressed on Mondays (70% of past Mondays)",
      suggestion: "Schedule meditation or walk Monday morning",
      timeframe: "Next Monday"
    },
    {
      id: 'p3',
      prediction: "Mood will improve if you socialize this weekend",
      confidence: 'medium',
      basedOn: "Social time correlates with 25% better mood",
      suggestion: "Plan a meetup or call with friends",
      timeframe: "This Weekend"
    }
  ]
}

const generatePopularQuestions = (): Question[] => {
  return [
    {
      id: 'q1',
      question: "Why am I tired on Thursdays?",
      answer: "Your data shows you sleep 1.2 hours less on Wednesday nights (average 6.1 hours vs 7.3 other nights). This creates accumulated sleep debt by Thursday.",
      relatedInsights: ['1', '3']
    },
    {
      id: 'q2',
      question: "What helps my stress the most?",
      answer: "Three things correlate strongest with lower stress: 1) Meditation (30% reduction), 2) Social time (20% reduction), 3) Morning exercise (18% reduction).",
      relatedInsights: ['6', '8']
    },
    {
      id: 'q3',
      question: "When do I have the most energy?",
      answer: "Your peak energy is 10 AM - 12 PM on days when you: exercised in the morning (85% higher), had 7+ hours sleep (70% higher), and ate breakfast (60% higher).",
      relatedInsights: ['4', '7']
    }
  ]
}

const generateActionPlans = (): ActionPlan[] => {
  return [
    {
      id: 'ap1',
      title: "Improve Sleep Quality",
      goal: "Increase average sleep from 6.2 to 7.5 hours",
      steps: [
        { id: 's1', description: "Set bedtime reminder for 10 PM", weekNumber: 1, completed: true, impact: "Helped go to bed 30 min earlier" },
        { id: 's2', description: "No screens after 9 PM", weekNumber: 1, completed: true },
        { id: 's3', description: "Create bedtime routine (tea + reading)", weekNumber: 2, completed: false },
        { id: 's4', description: "Track sleep with wearable", weekNumber: 2, completed: false }
      ],
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      completionRate: 50,
      domain: "Wellness"
    },
    {
      id: 'ap2',
      title: "Build Morning Exercise Habit",
      goal: "Exercise 5 mornings per week",
      steps: [
        { id: 's5', description: "Lay out workout clothes night before", weekNumber: 1, completed: true },
        { id: 's6', description: "Start with 10-min walks", weekNumber: 1, completed: true, impact: "Completed 4 days, felt energized" },
        { id: 's7', description: "Add light stretching routine", weekNumber: 2, completed: false },
        { id: 's8', description: "Join accountability group", weekNumber: 3, completed: false }
      ],
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      completionRate: 50,
      domain: "Fitness"
    }
  ]
}

const generateTimePatterns = (): TimePattern[] => {
  return [
    {
      timeOfDay: 'morning',
      metric: "Energy Level",
      averageValue: 8.2,
      bestTime: "10:00 AM (9.1/10)",
      worstTime: "6:00 AM (5.2/10)"
    },
    {
      timeOfDay: 'afternoon',
      metric: "Productivity",
      averageValue: 7.5,
      bestTime: "2:00 PM (8.3/10)",
      worstTime: "4:00 PM (6.1/10)"
    },
    {
      timeOfDay: 'evening',
      metric: "Stress Level",
      averageValue: 5.8,
      bestTime: "9:00 PM (3.2/10)",
      worstTime: "6:00 PM (7.4/10)"
    }
  ]
}

const generateHabitRecommendations = (): HabitRecommendation[] => {
  return [
    {
      id: 'hr1',
      habit: "Evening Wind-Down Routine",
      reason: "You struggle with screen time after 10 PM",
      basedOnWeakness: "Late Screen Time",
      expectedImpact: "Improve sleep quality by 20-30%",
      difficulty: 'easy',
      similarUserSuccess: 78
    },
    {
      id: 'hr2',
      habit: "Midday Relaxation Break",
      reason: "You lack consistent relaxation time",
      basedOnWeakness: "Inconsistent Relaxation",
      expectedImpact: "Reduce afternoon stress by 25%",
      difficulty: 'medium',
      similarUserSuccess: 65
    },
    {
      id: 'hr3',
      habit: "Gratitude Journaling",
      reason: "Mood dips noticed on non-social days",
      basedOnWeakness: "Social Connection",
      expectedImpact: "Boost mood by 15%, increase positivity",
      difficulty: 'easy',
      similarUserSuccess: 82
    }
  ]
}

const generateSocialImpact = (): SocialImpact => {
  return {
    socialTimeHours: 12,
    aloneTimeHours: 44,
    qualityScore: 7.8,
    impactOnWellness: "Social time correlates with 22% better wellness scores",
    recommendation: "Balance is good, but consider 1-2 more quality social interactions per week"
  }
}

const generateEnvironmentalData = (): EnvironmentalData[] => {
  return [
    { date: new Date(), weather: 'sunny', temperature: 72, moodScore: 8.5, energyLevel: 8.2 },
    { date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), weather: 'cloudy', temperature: 65, moodScore: 7.0, energyLevel: 6.8 },
    { date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), weather: 'rainy', temperature: 58, moodScore: 5.5, energyLevel: 5.2 },
    { date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), weather: 'sunny', temperature: 75, moodScore: 8.8, energyLevel: 8.5 },
    { date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), weather: 'cloudy', temperature: 68, moodScore: 7.2, energyLevel: 7.0 }
  ]
}

const generateMilestones = (): Milestone[] => {
  return [
    {
      id: 'm1',
      title: "7-Day Streak",
      description: "Logged activities for 7 consecutive days",
      achievedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      badge: "🔥",
      category: "Consistency"
    },
    {
      id: 'm2',
      title: "Sleep Champion",
      description: "Achieved 7+ hours sleep for 5 consecutive nights",
      achievedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      badge: "😴",
      category: "Wellness"
    },
    {
      id: 'm3',
      title: "Habit Builder",
      description: "Completed 3 habits daily for 2 weeks",
      achievedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      badge: "⭐",
      category: "Habits"
    }
  ]
}

export default function InsightsPage() {
  // ==============================
  // STATE - Original Features
  // ==============================
  const [topDailyInsight, setTopDailyInsight] = useState<Insight>(generateTopDailyInsight())
  const [weeklySummary, setWeeklySummary] = useState<Insight>(generateWeeklySummary())
  const [trendInsights, setTrendInsights] = useState<Insight[]>(generateTrendInsights())
  const [habitEffectiveness, setHabitEffectiveness] = useState<Insight[]>(generateHabitEffectiveness())
  const [strengthsWeaknesses, setStrengthsWeaknesses] = useState<StrengthWeakness[]>(generateStrengthsWeaknesses())
  const [goalProgress, setGoalProgress] = useState<GoalProgress[]>(generateGoalProgress())
  const [crossDomainPatterns, setCrossDomainPatterns] = useState<Insight[]>(generateCrossDomainPatterns())
  const [behavioralTriggers, setBehavioralTriggers] = useState<BehavioralTrigger[]>(generateBehavioralTriggers())
  
  // ==============================
  // STATE - New Features
  // ==============================
  const [insightHistory, setInsightHistory] = useState<InsightHistory[]>(generateInsightHistory())
  const [comparisonData, setComparisonData] = useState<ComparisonPeriod[]>(generateComparisonData())
  const [predictiveInsights, setPredictiveInsights] = useState<PredictiveInsight[]>(generatePredictiveInsights())
  const [popularQuestions, setPopularQuestions] = useState<Question[]>(generatePopularQuestions())
  const [actionPlans, setActionPlans] = useState<ActionPlan[]>(generateActionPlans())
  const [timePatterns, setTimePatterns] = useState<TimePattern[]>(generateTimePatterns())
  const [habitRecommendations, setHabitRecommendations] = useState<HabitRecommendation[]>(generateHabitRecommendations())
  const [socialImpact, setSocialImpact] = useState<SocialImpact>(generateSocialImpact())
  const [environmentalData, setEnvironmentalData] = useState<EnvironmentalData[]>(generateEnvironmentalData())
  const [milestones, setMilestones] = useState<Milestone[]>(generateMilestones())
  const [bookmarkedInsights, setBookmarkedInsights] = useState<BookmarkedInsight[]>([])
  const [customMetrics, setCustomMetrics] = useState<CustomMetric[]>([])
  
  // Modals & UI State
  const [showInsightHistory, setShowInsightHistory] = useState(false)
  const [showComparison, setShowComparison] = useState(false)
  const [showPredictions, setShowPredictions] = useState(false)
  const [showQuestions, setShowQuestions] = useState(false)
  const [showActionPlans, setShowActionPlans] = useState(false)
  const [showBookmarks, setShowBookmarks] = useState(false)
  const [showWeeklyDigest, setShowWeeklyDigest] = useState(false)
  const [showNotificationSettings, setShowNotificationSettings] = useState(false)
  const [showCustomTracking, setShowCustomTracking] = useState(false)
  const [showMilestones, setShowMilestones] = useState(false)
  const [showTimePatterns, setShowTimePatterns] = useState(false)
  const [showHabitRecs, setShowHabitRecs] = useState(false)
  const [showSocialAnalysis, setShowSocialAnalysis] = useState(false)
  const [showEnvironmental, setShowEnvironmental] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState('')
  const [questionAnswer, setQuestionAnswer] = useState<Question | null>(null)
  const [notificationPrefs, setNotificationPrefs] = useState([
    { type: 'insight', enabled: true, frequency: 'daily' },
    { type: 'streak', enabled: true, frequency: 'daily' },
    { type: 'milestone', enabled: true, frequency: 'immediate' },
    { type: 'weekly-digest', enabled: false, frequency: 'weekly' }
  ])

  // ==============================
  // FUNCTIONS
  // ==============================
  
  const handleInsightAction = (path?: string) => {
    if (path) {
      window.location.href = path
    }
  }
  
  const handleBookmarkInsight = (insight: Insight) => {
    const exists = bookmarkedInsights.find(b => b.insight.id === insight.id)
    if (exists) {
      setBookmarkedInsights(bookmarkedInsights.filter(b => b.insight.id !== insight.id))
    } else {
      setBookmarkedInsights([...bookmarkedInsights, {
        insight,
        tags: [],
        bookmarkedAt: new Date()
      }])
    }
  }
  
  const handleAskQuestion = () => {
    const found = popularQuestions.find(q => 
      q.question.toLowerCase().includes(currentQuestion.toLowerCase())
    )
    setQuestionAnswer(found || null)
  }
  
  const toggleStepCompletion = (planId: string, stepId: string) => {
    setActionPlans(actionPlans.map(plan => {
      if (plan.id === planId) {
        const updatedSteps = plan.steps.map(step =>
          step.id === stepId ? { ...step, completed: !step.completed } : step
        )
        const completionRate = (updatedSteps.filter(s => s.completed).length / updatedSteps.length) * 100
        return { ...plan, steps: updatedSteps, completionRate }
      }
      return plan
    }))
  }

  // ==============================
  // RENDER
  // ==============================
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl mb-4">
            <Brain className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent mb-2">
            Insights
          </h1>
          <p className="text-gray-400 text-lg">Understand patterns, get actionable guidance</p>
        </div>

        {/* TOP DAILY INSIGHT */}
        <div className="bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-indigo-500/20 backdrop-blur-xl rounded-3xl p-8 border border-purple-500/50 shadow-lg shadow-purple-500/20">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-black text-white">Today's Top Insight</h2>
                <p className="text-sm text-purple-200">Most important pattern for you</p>
              </div>
            </div>
            <span className="px-3 py-1 bg-purple-500/30 text-purple-200 text-xs rounded-full font-bold">
              {topDailyInsight.domain}
            </span>
          </div>
          
          <div className="space-y-4">
            <div>
              <h3 className="text-3xl font-black text-white mb-3">{topDailyInsight.title}</h3>
              <div className="space-y-2">
                <div className="flex items-start space-x-2">
                  <TrendingUp className="w-5 h-5 text-purple-300 mt-0.5 flex-shrink-0" />
                  <p className="text-purple-100">{topDailyInsight.pattern}</p>
                </div>
                <div className="flex items-start space-x-2">
                  <AlertCircle className="w-5 h-5 text-pink-300 mt-0.5 flex-shrink-0" />
                  <p className="text-pink-100">{topDailyInsight.impact}</p>
                </div>
                <div className="flex items-start space-x-2">
                  <Lightbulb className="w-5 h-5 text-yellow-300 mt-0.5 flex-shrink-0" />
                  <p className="text-yellow-100 font-bold">{topDailyInsight.suggestion}</p>
                </div>
              </div>
            </div>
            
            {topDailyInsight.actionable && (
              <button
                onClick={() => handleInsightAction(topDailyInsight.actionPath)}
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-xl hover:shadow-lg transition-all flex items-center space-x-2"
              >
                <span>{topDailyInsight.actionLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            
            <div className="flex items-center space-x-2 mt-4 pt-4 border-t border-white/10">
              <p className="text-sm text-gray-400">Was this helpful?</p>
              <button className="p-2 bg-white/5 hover:bg-green-500/20 rounded-lg transition-all">
                <ThumbsUp className="w-4 h-4 text-green-400" />
              </button>
              <button className="p-2 bg-white/5 hover:bg-red-500/20 rounded-lg transition-all">
                <ThumbsDown className="w-4 h-4 text-red-400" />
              </button>
              <button
                onClick={() => handleBookmarkInsight(topDailyInsight)}
                className="p-2 bg-white/5 hover:bg-yellow-500/20 rounded-lg transition-all ml-auto"
              >
                <Bookmark className={`w-4 h-4 ${bookmarkedInsights.find(b => b.insight.id === topDailyInsight.id) ? 'text-yellow-400 fill-current' : 'text-gray-400'}`} />
              </button>
            </div>
          </div>
        </div>

        {/* WEEKLY SUMMARY INSIGHT */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-xl font-black text-white">Weekly Summary</h2>
          </div>
          
          <div className="space-y-3">
            <h3 className="text-2xl font-bold text-white">{weeklySummary.title}</h3>
            <p className="text-gray-300">{weeklySummary.pattern}</p>
            <p className="text-yellow-300 font-bold flex items-center space-x-2">
              <Target className="w-4 h-4" />
              <span>{weeklySummary.suggestion}</span>
            </p>
            
            {weeklySummary.actionable && (
              <button
                onClick={() => handleInsightAction(weeklySummary.actionPath)}
                className="mt-2 px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 font-bold rounded-lg transition-all flex items-center space-x-2"
              >
                <span>{weeklySummary.actionLabel}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* TRENDS & PATTERNS */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-xl font-black text-white">Trends & Patterns</h2>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {trendInsights.map(insight => (
              <div key={insight.id} className="bg-white/5 rounded-xl p-4 hover:bg-white/10 transition-all">
                <h3 className="text-lg font-bold text-white mb-2">{insight.title}</h3>
                <p className="text-sm text-gray-300 mb-2">{insight.pattern}</p>
                <p className="text-xs text-gray-400 mb-3">{insight.impact}</p>
                <div className="flex items-start space-x-2">
                  <ArrowRight className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-green-300 font-bold">{insight.suggestion}</p>
                </div>
                
                {insight.actionable && (
                  <button
                    onClick={() => handleInsightAction(insight.actionPath)}
                    className="mt-3 w-full px-3 py-2 bg-green-500/20 hover:bg-green-500/30 text-green-300 text-sm font-bold rounded-lg transition-all"
                  >
                    {insight.actionLabel}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* HABIT EFFECTIVENESS */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-500 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-xl font-black text-white">Habit Effectiveness</h2>
          </div>
          
          <div className="space-y-3">
            {habitEffectiveness.map(insight => (
              <div key={insight.id} className="bg-white/5 rounded-xl p-4">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-bold text-white">{insight.title}</h3>
                  <span className="px-2 py-1 bg-amber-500/20 text-amber-300 text-xs rounded-full">
                    {insight.domain}
                  </span>
                </div>
                <p className="text-gray-300 mb-2">{insight.pattern}</p>
                <p className="text-amber-300 font-bold">{insight.suggestion}</p>
              </div>
            ))}
          </div>
        </div>

        {/* STRENGTHS & WEAKNESSES */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Strengths */}
          <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 backdrop-blur-xl rounded-2xl p-6 border border-green-500/30">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-xl font-black text-white">Your Strengths</h2>
            </div>
            
            <div className="space-y-3">
              {strengthsWeaknesses.filter(sw => sw.type === 'strength').map((item, index) => {
                const Icon = item.icon
                return (
                  <div key={index} className="flex items-start space-x-3 bg-white/5 rounded-xl p-3">
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold">{item.title}</h3>
                      <p className="text-sm text-green-200">{item.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
          
          {/* Weaknesses */}
          <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 backdrop-blur-xl rounded-2xl p-6 border border-orange-500/30">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-xl font-black text-white">Areas to Improve</h2>
            </div>
            
            <div className="space-y-3">
              {strengthsWeaknesses.filter(sw => sw.type === 'weakness').map((item, index) => {
                const Icon = item.icon
                return (
                  <div key={index} className="flex items-start space-x-3 bg-white/5 rounded-xl p-3">
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold">{item.title}</h3>
                      <p className="text-sm text-orange-200">{item.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* GOAL ALIGNMENT FEEDBACK */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center">
              <Target className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-xl font-black text-white">Goal Alignment</h2>
          </div>
          
          <div className="space-y-4">
            {goalProgress.map((goal, index) => (
              <div key={index} className="bg-white/5 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-white font-bold">{goal.domain}</h3>
                    <p className="text-sm text-gray-400">{goal.goal}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    goal.status === 'excellent' ? 'bg-green-500/20 text-green-300' :
                    goal.status === 'on-track' ? 'bg-blue-500/20 text-blue-300' :
                    'bg-orange-500/20 text-orange-300'
                  }`}>
                    {goal.status === 'excellent' ? '🎉 Exceeding' :
                     goal.status === 'on-track' ? '✓ On Track' :
                     '⚠ Needs Attention'}
                  </span>
                </div>
                
                <div className="mb-2">
                  <div className="flex items-center justify-between text-sm text-gray-300 mb-1">
                    <span>{goal.current} of {goal.target}</span>
                    <span className="font-bold">{goal.percentage}%</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all ${
                        goal.status === 'excellent' ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                        goal.status === 'on-track' ? 'bg-gradient-to-r from-blue-500 to-cyan-500' :
                        'bg-gradient-to-r from-orange-500 to-red-500'
                      }`}
                      style={{ width: `${Math.min(goal.percentage, 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CROSS-DOMAIN PATTERNS */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-500 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-xl font-black text-white">Cross-Domain Connections</h2>
          </div>
          
          <div className="space-y-4">
            {crossDomainPatterns.map(insight => (
              <div key={insight.id} className="bg-gradient-to-br from-pink-500/10 to-purple-500/10 rounded-xl p-4 border border-pink-500/30">
                <h3 className="text-xl font-bold text-white mb-2">{insight.title}</h3>
                <p className="text-gray-300 mb-2">{insight.pattern}</p>
                <p className="text-sm text-gray-400 mb-3">{insight.impact}</p>
                <div className="flex items-start space-x-2">
                  <Sparkles className="w-4 h-4 text-pink-400 mt-0.5 flex-shrink-0" />
                  <p className="text-pink-300 font-bold">{insight.suggestion}</p>
                </div>
                
                {insight.actionable && (
                  <button
                    onClick={() => handleInsightAction(insight.actionPath)}
                    className="mt-3 px-4 py-2 bg-pink-500/20 hover:bg-pink-500/30 text-pink-300 font-bold rounded-lg transition-all flex items-center space-x-2"
                  >
                    <span>{insight.actionLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* BEHAVIORAL TRIGGERS */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
              <Flame className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-xl font-black text-white">Behavioral Triggers</h2>
            <span className="text-xs text-gray-400">Cause & Effect Patterns</span>
          </div>
          
          <div className="space-y-3">
            {behavioralTriggers.map((trigger, index) => (
              <div key={index} className="bg-white/5 rounded-xl p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-start space-x-2">
                    <AlertCircle className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="text-white font-bold">{trigger.trigger}</h3>
                      <p className="text-sm text-gray-300">{trigger.effect}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    trigger.confidence === 'high' ? 'bg-green-500/20 text-green-300' :
                    trigger.confidence === 'medium' ? 'bg-yellow-500/20 text-yellow-300' :
                    'bg-gray-500/20 text-gray-300'
                  }`}>
                    {trigger.confidence} confidence
                  </span>
                </div>
                <div className="flex items-start space-x-2 mt-3">
                  <Lightbulb className="w-4 h-4 text-yellow-300 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-yellow-300 font-bold">{trigger.suggestion}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ACTIONABLE SUMMARY */}
        <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 backdrop-blur-xl rounded-2xl p-6 border border-indigo-500/30">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center">
              <Target className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-xl font-black text-white">Quick Actions</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[topDailyInsight, weeklySummary, ...trendInsights]
              .filter(i => i.actionable)
              .slice(0, 3)
              .map((insight, index) => (
                <button
                  key={index}
                  onClick={() => handleInsightAction(insight.actionPath)}
                  className="p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-all text-left group"
                >
                  <h3 className="text-white font-bold mb-1 group-hover:text-indigo-300 transition-colors">
                    {insight.actionLabel}
                  </h3>
                  <p className="text-xs text-gray-400">{insight.domain}</p>
                </button>
              ))}
          </div>
        </div>

        {/* FEATURE NAVIGATION */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
          <button
            onClick={() => setShowComparison(!showComparison)}
            className="p-4 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 hover:from-blue-500/20 hover:to-cyan-500/20 rounded-xl border border-blue-500/30 transition-all flex flex-col items-center text-center"
          >
            <BarChart2 className="w-6 h-6 text-blue-400 mb-2" />
            <span className="text-sm font-bold text-white">Compare</span>
          </button>
          
          <button
            onClick={() => setShowPredictions(!showPredictions)}
            className="p-4 bg-gradient-to-br from-purple-500/10 to-pink-500/10 hover:from-purple-500/20 hover:to-pink-500/20 rounded-xl border border-purple-500/30 transition-all flex flex-col items-center text-center"
          >
            <Sparkles className="w-6 h-6 text-purple-400 mb-2" />
            <span className="text-sm font-bold text-white">Predictions</span>
          </button>
          
          <button
            onClick={() => setShowQuestions(!showQuestions)}
            className="p-4 bg-gradient-to-br from-green-500/10 to-emerald-500/10 hover:from-green-500/20 hover:to-emerald-500/20 rounded-xl border border-green-500/30 transition-all flex flex-col items-center text-center"
          >
            <MessageSquare className="w-6 h-6 text-green-400 mb-2" />
            <span className="text-sm font-bold text-white">Ask</span>
          </button>
          
          <button
            onClick={() => setShowActionPlans(!showActionPlans)}
            className="p-4 bg-gradient-to-br from-orange-500/10 to-red-500/10 hover:from-orange-500/20 hover:to-red-500/20 rounded-xl border border-orange-500/30 transition-all flex flex-col items-center text-center"
          >
            <List className="w-6 h-6 text-orange-400 mb-2" />
            <span className="text-sm font-bold text-white">Plans</span>
          </button>
          
          <button
            onClick={() => setShowInsightHistory(!showInsightHistory)}
            className="p-4 bg-gradient-to-br from-indigo-500/10 to-violet-500/10 hover:from-indigo-500/20 hover:to-violet-500/20 rounded-xl border border-indigo-500/30 transition-all flex flex-col items-center text-center"
          >
            <History className="w-6 h-6 text-indigo-400 mb-2" />
            <span className="text-sm font-bold text-white">History</span>
          </button>
          
          <button
            onClick={() => setShowBookmarks(!showBookmarks)}
            className="p-4 bg-gradient-to-br from-yellow-500/10 to-amber-500/10 hover:from-yellow-500/20 hover:to-amber-500/20 rounded-xl border border-yellow-500/30 transition-all flex flex-col items-center text-center"
          >
            <Bookmark className="w-6 h-6 text-yellow-400 mb-2" />
            <span className="text-sm font-bold text-white">Saved</span>
          </button>
          
          <button
            onClick={() => setShowTimePatterns(!showTimePatterns)}
            className="p-4 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 hover:from-cyan-500/20 hover:to-blue-500/20 rounded-xl border border-cyan-500/30 transition-all flex flex-col items-center text-center"
          >
            <Clock className="w-6 h-6 text-cyan-400 mb-2" />
            <span className="text-sm font-bold text-white">Time</span>
          </button>
          
          <button
            onClick={() => setShowHabitRecs(!showHabitRecs)}
            className="p-4 bg-gradient-to-br from-pink-500/10 to-rose-500/10 hover:from-pink-500/20 hover:to-rose-500/20 rounded-xl border border-pink-500/30 transition-all flex flex-col items-center text-center"
          >
            <Repeat className="w-6 h-6 text-pink-400 mb-2" />
            <span className="text-sm font-bold text-white">Habits</span>
          </button>
          
          <button
            onClick={() => setShowMilestones(!showMilestones)}
            className="p-4 bg-gradient-to-br from-amber-500/10 to-orange-500/10 hover:from-amber-500/20 hover:to-orange-500/20 rounded-xl border border-amber-500/30 transition-all flex flex-col items-center text-center"
          >
            <Trophy className="w-6 h-6 text-amber-400 mb-2" />
            <span className="text-sm font-bold text-white">Wins</span>
          </button>
          
          <button
            onClick={() => setShowWeeklyDigest(!showWeeklyDigest)}
            className="p-4 bg-gradient-to-br from-teal-500/10 to-green-500/10 hover:from-teal-500/20 hover:to-green-500/20 rounded-xl border border-teal-500/30 transition-all flex flex-col items-center text-center"
          >
            <Mail className="w-6 h-6 text-teal-400 mb-2" />
            <span className="text-sm font-bold text-white">Digest</span>
          </button>
        </div>

        {/* COMPARISON PERIOD */}
        {showComparison && (
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                  <BarChart2 className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-black text-white">This Week vs Last Week</h2>
              </div>
              <button onClick={() => setShowComparison(false)}>
                <X className="w-5 h-5 text-gray-400 hover:text-white" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {comparisonData.map((item, index) => (
                <div key={index} className="bg-white/5 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-white font-bold">{item.metric}</h3>
                    <div className={`flex items-center space-x-1 ${item.isImprovement ? 'text-green-400' : 'text-red-400'}`}>
                      {item.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                      <span className="text-sm font-bold">{Math.abs(item.change).toFixed(1)}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-xs text-gray-400">Last Week</p>
                      <p className="text-2xl font-black text-gray-300">{item.lastWeek}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">This Week</p>
                      <p className="text-2xl font-black text-white">{item.thisWeek}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PREDICTIVE INSIGHTS */}
        {showPredictions && (
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-black text-white">Predictions</h2>
              </div>
              <button onClick={() => setShowPredictions(false)}>
                <X className="w-5 h-5 text-gray-400 hover:text-white" />
              </button>
            </div>
            
            <div className="space-y-4">
              {predictiveInsights.map(pred => (
                <div key={pred.id} className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl p-4 border border-purple-500/30">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{pred.prediction}</h3>
                      <p className="text-sm text-gray-400">{pred.timeframe}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      pred.confidence === 'high' ? 'bg-green-500/20 text-green-300' :
                      pred.confidence === 'medium' ? 'bg-yellow-500/20 text-yellow-300' :
                      'bg-gray-500/20 text-gray-300'
                    }`}>
                      {pred.confidence} confidence
                    </span>
                  </div>
                  <p className="text-gray-300 mb-2 text-sm">{pred.basedOn}</p>
                  <div className="flex items-start space-x-2">
                    <Lightbulb className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                    <p className="text-yellow-300 font-bold text-sm">{pred.suggestion}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ASK QUESTIONS */}
        {showQuestions && (
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-black text-white">Ask Your Data</h2>
              </div>
              <button onClick={() => setShowQuestions(false)}>
                <X className="w-5 h-5 text-gray-400 hover:text-white" />
              </button>
            </div>
            
            <div className="mb-6">
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={currentQuestion}
                  onChange={(e) => setCurrentQuestion(e.target.value)}
                  placeholder="Ask anything about your patterns..."
                  className="flex-1 px-4 py-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-green-500/50"
                />
                <button
                  onClick={handleAskQuestion}
                  className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold rounded-xl hover:shadow-lg transition-all"
                >
                  <Search className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            {questionAnswer && (
              <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-xl p-4 border border-green-500/30 mb-4">
                <h3 className="text-white font-bold mb-2">{questionAnswer.question}</h3>
                <p className="text-gray-300 text-sm">{questionAnswer.answer}</p>
              </div>
            )}
            
            <div className="space-y-2">
              <p className="text-sm text-gray-400 font-bold mb-3">Popular Questions:</p>
              {popularQuestions.map(q => (
                <button
                  key={q.id}
                  onClick={() => {
                    setCurrentQuestion(q.question)
                    setQuestionAnswer(q)
                  }}
                  className="w-full p-3 bg-white/5 hover:bg-white/10 rounded-xl text-left transition-all"
                >
                  <p className="text-white text-sm font-medium">{q.question}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ACTION PLANS */}
        {showActionPlans && (
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                  <List className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-black text-white">Action Plans</h2>
              </div>
              <button onClick={() => setShowActionPlans(false)}>
                <X className="w-5 h-5 text-gray-400 hover:text-white" />
              </button>
            </div>
            
            <div className="space-y-4">
              {actionPlans.map(plan => (
                <div key={plan.id} className="bg-white/5 rounded-xl p-4">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-white font-black text-lg">{plan.title}</h3>
                      <p className="text-sm text-gray-400">{plan.goal}</p>
                      <span className="text-xs text-gray-500">{plan.domain}</span>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-black text-orange-400">{plan.completionRate}%</div>
                      <div className="text-xs text-gray-400">Complete</div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    {plan.steps.map(step => (
                      <div
                        key={step.id}
                        className={`p-3 rounded-lg transition-all ${
                          step.completed ? 'bg-green-500/10 border border-green-500/30' : 'bg-white/5'
                        }`}
                      >
                        <div className="flex items-start space-x-3">
                          <button
                            onClick={() => toggleStepCompletion(plan.id, step.id)}
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                              step.completed ? 'bg-green-500 border-green-500' : 'border-gray-500'
                            }`}
                          >
                            {step.completed && <CheckCircle2 className="w-4 h-4 text-white" />}
                          </button>
                          <div className="flex-1">
                            <p className={`text-sm font-medium ${step.completed ? 'text-green-300 line-through' : 'text-white'}`}>
                              Week {step.weekNumber}: {step.description}
                            </p>
                            {step.impact && (
                              <p className="text-xs text-gray-400 mt-1">Impact: {step.impact}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* INSIGHT HISTORY */}
        {showInsightHistory && (
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-lg flex items-center justify-center">
                  <History className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-black text-white">Insight History & Progress</h2>
              </div>
              <button onClick={() => setShowInsightHistory(false)}>
                <X className="w-5 h-5 text-gray-400 hover:text-white" />
              </button>
            </div>
            
            <div className="space-y-4">
              {insightHistory.map((item, index) => (
                <div key={index} className="bg-gradient-to-r from-indigo-500/10 to-violet-500/10 rounded-xl p-4 border border-indigo-500/30">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-white font-bold">{item.insight.title}</h3>
                      <p className="text-xs text-gray-400">
                        {new Date(item.viewedAt).toLocaleDateString()}
                      </p>
                    </div>
                    {item.improvementPercentage && (
                      <div className="text-right">
                        <div className="text-2xl font-black text-green-400">+{item.improvementPercentage}%</div>
                        <div className="text-xs text-gray-400">Improved</div>
                      </div>
                    )}
                  </div>
                  {item.progressMade && (
                    <div className="bg-green-500/10 rounded-lg p-3 border border-green-500/30">
                      <div className="flex items-start space-x-2">
                        <Trophy className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-green-300 font-bold">{item.progressMade}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TIME PATTERNS */}
        {showTimePatterns && (
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-black text-white">Time-of-Day Patterns</h2>
              </div>
              <button onClick={() => setShowTimePatterns(false)}>
                <X className="w-5 h-5 text-gray-400 hover:text-white" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {timePatterns.map((pattern, index) => (
                <div key={index} className="bg-white/5 rounded-xl p-4">
                  <div className="text-center mb-4">
                    <h3 className="text-white font-bold capitalize mb-1">{pattern.timeOfDay}</h3>
                    <p className="text-sm text-gray-400">{pattern.metric}</p>
                    <div className="text-3xl font-black text-cyan-400 my-2">{pattern.averageValue}</div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-green-400">Best:</span>
                      <span className="text-white font-bold">{pattern.bestTime}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-red-400">Worst:</span>
                      <span className="text-white font-bold">{pattern.worstTime}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* HABIT RECOMMENDATIONS */}
        {showHabitRecs && (
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-500 rounded-lg flex items-center justify-center">
                  <Repeat className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-black text-white">Recommended Habits</h2>
              </div>
              <button onClick={() => setShowHabitRecs(false)}>
                <X className="w-5 h-5 text-gray-400 hover:text-white" />
              </button>
            </div>
            
            <div className="space-y-4">
              {habitRecommendations.map(rec => (
                <div key={rec.id} className="bg-gradient-to-r from-pink-500/10 to-rose-500/10 rounded-xl p-4 border border-pink-500/30">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-white font-black text-lg">{rec.habit}</h3>
                      <p className="text-sm text-gray-400">Based on: {rec.basedOnWeakness}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      rec.difficulty === 'easy' ? 'bg-green-500/20 text-green-300' :
                      rec.difficulty === 'medium' ? 'bg-yellow-500/20 text-yellow-300' :
                      'bg-red-500/20 text-red-300'
                    }`}>
                      {rec.difficulty}
                    </span>
                  </div>
                  <p className="text-gray-300 mb-2 text-sm">{rec.reason}</p>
                  <div className="bg-white/5 rounded-lg p-3 mb-3">
                    <p className="text-pink-300 font-bold text-sm">{rec.expectedImpact}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span className="text-xs text-gray-400">{rec.similarUserSuccess}% of similar users found this helpful</span>
                  </div>
                  <button
                    onClick={() => handleInsightAction('/dashboard/habits')}
                    className="mt-3 w-full px-4 py-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold rounded-lg hover:shadow-lg transition-all"
                  >
                    Add to Habits
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MILESTONES */}
        {showMilestones && (
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-500 rounded-lg flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-black text-white">Milestones & Achievements</h2>
              </div>
              <button onClick={() => setShowMilestones(false)}>
                <X className="w-5 h-5 text-gray-400 hover:text-white" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {milestones.map(milestone => (
                <div key={milestone.id} className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 rounded-xl p-4 border border-amber-500/30 text-center">
                  <div className="text-5xl mb-3">{milestone.badge}</div>
                  <h3 className="text-white font-black mb-1">{milestone.title}</h3>
                  <p className="text-sm text-gray-300 mb-2">{milestone.description}</p>
                  <p className="text-xs text-gray-500">{new Date(milestone.achievedAt).toLocaleDateString()}</p>
                  <span className="inline-block mt-2 px-3 py-1 bg-amber-500/20 text-amber-300 text-xs rounded-full font-bold">
                    {milestone.category}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BOOKMARKS */}
        {showBookmarks && (
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-amber-500 rounded-lg flex items-center justify-center">
                  <Bookmark className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-black text-white">Bookmarked Insights</h2>
              </div>
              <button onClick={() => setShowBookmarks(false)}>
                <X className="w-5 h-5 text-gray-400 hover:text-white" />
              </button>
            </div>
            
            {bookmarkedInsights.length === 0 ? (
              <div className="text-center py-12">
                <Bookmark className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400">No bookmarked insights yet</p>
                <p className="text-sm text-gray-500">Bookmark insights to save them for later</p>
              </div>
            ) : (
              <div className="space-y-3">
                {bookmarkedInsights.map((item, index) => (
                  <div key={index} className="bg-white/5 rounded-xl p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-white font-bold mb-1">{item.insight.title}</h3>
                        <p className="text-sm text-gray-400">{item.insight.suggestion}</p>
                      </div>
                      <button
                        onClick={() => handleBookmarkInsight(item.insight)}
                        className="text-yellow-400 hover:text-yellow-300"
                      >
                        <Bookmark className="w-5 h-5 fill-current" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* WEEKLY DIGEST PREVIEW */}
        {showWeeklyDigest && (
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-green-500 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-black text-white">Weekly Digest</h2>
              </div>
              <button onClick={() => setShowWeeklyDigest(false)}>
                <X className="w-5 h-5 text-gray-400 hover:text-white" />
              </button>
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-white font-bold mb-3">This Week's Highlights</h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                    <p className="text-gray-300 text-sm">Sleep improved by 1.3 hours/night</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                    <p className="text-gray-300 text-sm">Exercised 5 out of 7 days</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                    <p className="text-gray-300 text-sm">Stress reduced by 31%</p>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-white font-bold mb-3">Areas to Focus</h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <AlertCircle className="w-5 h-5 text-orange-400" />
                    <p className="text-gray-300 text-sm">Screen time increased by 1.5 hours</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <AlertCircle className="w-5 h-5 text-orange-400" />
                    <p className="text-gray-300 text-sm">Only 2 relaxation sessions</p>
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-3">
                <button className="flex-1 px-4 py-3 bg-gradient-to-r from-teal-500 to-green-500 text-white font-bold rounded-xl hover:shadow-lg transition-all flex items-center justify-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>Email Digest</span>
                </button>
                <button className="flex-1 px-4 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-all flex items-center justify-center space-x-2">
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SOCIAL IMPACT ANALYSIS */}
        {showSocialAnalysis && (
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-black text-white">Social Impact Analysis</h2>
              </div>
              <button onClick={() => setShowSocialAnalysis(false)}>
                <X className="w-5 h-5 text-gray-400 hover:text-white" />
              </button>
            </div>
            
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-xl p-4 border border-blue-500/30 text-center">
                  <Users className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                  <div className="text-3xl font-black text-white">{socialImpact.socialTimeHours}h</div>
                  <p className="text-sm text-gray-400">Social Time</p>
                </div>
                <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-xl p-4 border border-indigo-500/30 text-center">
                  <Moon className="w-8 h-8 text-indigo-400 mx-auto mb-2" />
                  <div className="text-3xl font-black text-white">{socialImpact.aloneTimeHours}h</div>
                  <p className="text-sm text-gray-400">Alone Time</p>
                </div>
              </div>
              
              <div className="bg-white/5 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-white font-bold">Connection Quality</h3>
                  <div className="text-2xl font-black text-blue-400">{socialImpact.qualityScore}/10</div>
                </div>
                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
                    style={{ width: `${socialImpact.qualityScore * 10}%` }}
                  />
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-blue-500/10 to-indigo-500/10 rounded-xl p-4 border border-blue-500/30">
                <h3 className="text-white font-bold mb-2">Impact on Wellness</h3>
                <p className="text-gray-300 text-sm mb-3">{socialImpact.impactOnWellness}</p>
                <div className="flex items-start space-x-2">
                  <Lightbulb className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                  <p className="text-yellow-300 font-bold text-sm">{socialImpact.recommendation}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ENVIRONMENTAL CORRELATIONS */}
        {showEnvironmental && (
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-500 rounded-lg flex items-center justify-center">
                  <Cloud className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-black text-white">Weather & Environment Impact</h2>
              </div>
              <button onClick={() => setShowEnvironmental(false)}>
                <X className="w-5 h-5 text-gray-400 hover:text-white" />
              </button>
            </div>
            
            <div className="space-y-4">
              {environmentalData.map((day, index) => {
                const weatherIcon = {
                  sunny: <Sun className="w-6 h-6 text-yellow-400" />,
                  cloudy: <Cloud className="w-6 h-6 text-gray-400" />,
                  rainy: <CloudRain className="w-6 h-6 text-blue-400" />,
                  stormy: <Wind className="w-6 h-6 text-slate-400" />
                }
                
                return (
                  <div key={index} className="bg-white/5 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        {weatherIcon[day.weather]}
                        <div>
                          <h3 className="text-white font-bold capitalize">{day.weather}</h3>
                          <p className="text-sm text-gray-400">{day.temperature}°F</p>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500">{day.date.toLocaleDateString()}</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-xs text-gray-400">Mood</p>
                        <div className="flex items-center space-x-2">
                          <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                              style={{ width: `${day.moodScore * 10}%` }}
                            />
                          </div>
                          <span className="text-sm font-bold text-white">{day.moodScore}</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Energy</p>
                        <div className="flex items-center space-x-2">
                          <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                              style={{ width: `${day.energyLevel * 10}%` }}
                            />
                          </div>
                          <span className="text-sm font-bold text-white">{day.energyLevel}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
              
              <div className="bg-gradient-to-r from-sky-500/10 to-blue-500/10 rounded-xl p-4 border border-sky-500/30 mt-4">
                <h3 className="text-white font-bold mb-2">Pattern Detected</h3>
                <p className="text-gray-300 text-sm mb-2">Sunny days correlate with 18% better mood and energy levels</p>
                <div className="flex items-start space-x-2">
                  <Lightbulb className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                  <p className="text-yellow-300 font-bold text-sm">Plan outdoor activities on sunny days for optimal wellness</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* NOTIFICATION SETTINGS */}
        {showNotificationSettings && (
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <Bell className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-black text-white">Notification Preferences</h2>
              </div>
              <button onClick={() => setShowNotificationSettings(false)}>
                <X className="w-5 h-5 text-gray-400 hover:text-white" />
              </button>
            </div>
            
            <div className="space-y-3">
              {[
                { type: 'insight', label: 'New Daily Insights', icon: Sparkles },
                { type: 'streak', label: 'Streak Reminders', icon: Flame },
                { type: 'milestone', label: 'Milestone Achievements', icon: Trophy },
                { type: 'weekly-digest', label: 'Weekly Digest', icon: Mail }
              ].map((item) => {
                const pref = notificationPrefs.find(p => p.type === item.type)
                const Icon = item.icon
                
                return (
                  <div key={item.type} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div className="flex items-center space-x-3">
                      <Icon className="w-5 h-5 text-indigo-400" />
                      <div>
                        <h3 className="text-white font-bold">{item.label}</h3>
                        <p className="text-xs text-gray-400 capitalize">{pref?.frequency}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        // Toggle notification
                        const newPrefs = notificationPrefs.map(p =>
                          p.type === item.type ? { ...p, enabled: !p.enabled } : p
                        )
                        setNotificationPrefs(newPrefs)
                      }}
                      className={`w-12 h-6 rounded-full transition-all ${
                        pref?.enabled ? 'bg-gradient-to-r from-indigo-500 to-purple-500' : 'bg-gray-600'
                      }`}
                    >
                      <div className={`w-5 h-5 bg-white rounded-full transition-all ${
                        pref?.enabled ? 'translate-x-6' : 'translate-x-0.5'
                      }`} />
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* CUSTOM TRACKING */}
        {showCustomTracking && (
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <Settings className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-black text-white">Custom Metrics</h2>
              </div>
              <button onClick={() => setShowCustomTracking(false)}>
                <X className="w-5 h-5 text-gray-400 hover:text-white" />
              </button>
            </div>
            
            {customMetrics.length === 0 ? (
              <div className="text-center py-12">
                <Plus className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 mb-4">No custom metrics yet</p>
                <button className="px-6 py-3 bg-gradient-to-r from-violet-500 to-purple-500 text-white font-bold rounded-xl hover:shadow-lg transition-all">
                  Create Custom Metric
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {customMetrics.map(metric => (
                  <div key={metric.id} className="bg-white/5 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="text-white font-bold">{metric.name}</h3>
                        <p className="text-xs text-gray-400">{metric.unit}</p>
                      </div>
                      <button className="text-gray-400 hover:text-white">
                        <Edit3 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-sm text-gray-400">Tracked {metric.values.length} times</p>
                  </div>
                ))}
                <button className="w-full px-4 py-3 bg-gradient-to-r from-violet-500 to-purple-500 text-white font-bold rounded-xl hover:shadow-lg transition-all flex items-center justify-center space-x-2">
                  <Plus className="w-4 h-4" />
                  <span>Add Custom Metric</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* FLOATING ACTION BUTTON FOR MORE FEATURES */}
        <div className="fixed bottom-6 right-6 flex flex-col space-y-3">
          <button
            onClick={() => setShowSocialAnalysis(!showSocialAnalysis)}
            className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full shadow-lg shadow-blue-500/50 hover:scale-110 transition-all flex items-center justify-center"
            title="Social Analysis"
          >
            <Users className="w-6 h-6 text-white" />
          </button>
          
          <button
            onClick={() => setShowEnvironmental(!showEnvironmental)}
            className="w-14 h-14 bg-gradient-to-br from-sky-500 to-blue-500 rounded-full shadow-lg shadow-sky-500/50 hover:scale-110 transition-all flex items-center justify-center"
            title="Weather Impact"
          >
            <Cloud className="w-6 h-6 text-white" />
          </button>
          
          <button
            onClick={() => setShowNotificationSettings(!showNotificationSettings)}
            className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full shadow-lg shadow-indigo-500/50 hover:scale-110 transition-all flex items-center justify-center"
            title="Notifications"
          >
            <Bell className="w-6 h-6 text-white" />
          </button>
          
          <button
            onClick={() => setShowCustomTracking(!showCustomTracking)}
            className="w-14 h-14 bg-gradient-to-br from-violet-500 to-purple-500 rounded-full shadow-lg shadow-violet-500/50 hover:scale-110 transition-all flex items-center justify-center"
            title="Custom Tracking"
          >
            <Settings className="w-6 h-6 text-white" />
          </button>
        </div>

      </div>
    </div>
  )
}
