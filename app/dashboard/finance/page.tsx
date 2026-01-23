'use client'

import { useState, useEffect } from 'react'
import { 
  DollarSign, TrendingUp, TrendingDown, Wallet, CreditCard, PiggyBank, 
  Target, Calendar, Plus, ShoppingCart, Plane, Smile, Home, Car, Heart, 
  BookOpen, MoreHorizontal, Trash2, Edit2, Save, X, Check, AlertCircle,
  Coffee, Film, ShoppingBag, Utensils, TrendingDown as TrendDown, Sparkles,
  Bell, Clock, RefreshCw
} from 'lucide-react'
import { 
  PieChart, Pie, Cell, LineChart, Line, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend 
} from 'recharts'

// ==============================
// INTERFACES
// ==============================
interface Expense {
  id: string
  amount: number
  category: 'Food' | 'Travel' | 'Fun' | 'Housing' | 'Transport' | 'Health' | 'Education' | 'Other'
  description: string
  date: string
  isRecurring?: boolean
}

interface SavingsGoal {
  id: string
  title: string
  target: number
  current: number
  deadline: string
  icon?: string
}

interface FinancialStress {
  level: number // 1-5
  note: string
  date: string
}

interface NoSpendDay {
  date: string
  achieved: boolean
}

interface Bill {
  id: string
  name: string
  amount: number
  dueDate: string
  isPaid: boolean
  isRecurring: boolean
}

interface Subscription {
  id: string
  name: string
  amount: number
  renewalDate: string
  category: string
}

interface SavingsHabit {
  date: string
  amount: number
}

interface WeeklyReflection {
  weekStart: string
  reflection: string
  worthIt: boolean | null
}

// ==============================
// CATEGORY CONFIGURATION
// ==============================
const categoryConfig = {
  Food: { icon: Utensils, color: '#10b981', bgColor: 'bg-emerald-50', type: 'need' },
  Travel: { icon: Plane, color: '#3b82f6', bgColor: 'bg-blue-50', type: 'want' },
  Fun: { icon: Smile, color: '#ec4899', bgColor: 'bg-pink-50', type: 'want' },
  Housing: { icon: Home, color: '#8b5cf6', bgColor: 'bg-purple-50', type: 'need' },
  Transport: { icon: Car, color: '#f59e0b', bgColor: 'bg-amber-50', type: 'need' },
  Health: { icon: Heart, color: '#ef4444', bgColor: 'bg-red-50', type: 'need' },
  Education: { icon: BookOpen, color: '#06b6d4', bgColor: 'bg-cyan-50', type: 'need' },
  Other: { icon: MoreHorizontal, color: '#6b7280', bgColor: 'bg-gray-50', type: 'want' },
}

export default function FinancePage() {
  // ==============================
  // STATE
  // ==============================
  const [monthlyBudget, setMonthlyBudget] = useState(3000)
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>([])
  const [noSpendDays, setNoSpendDays] = useState<NoSpendDay[]>([])
  const [stressHistory, setStressHistory] = useState<FinancialStress[]>([])
  const [bills, setBills] = useState<Bill[]>([])
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([])
  const [savingsHabits, setSavingsHabits] = useState<SavingsHabit[]>([])
  const [weeklyReflections, setWeeklyReflections] = useState<WeeklyReflection[]>([])
  const [noSpendStreak, setNoSpendStreak] = useState(0)
  const [savingsStreak, setSavingsStreak] = useState(0)
  
  // Form states
  const [newExpense, setNewExpense] = useState({ amount: '', category: 'Food' as Expense['category'], description: '', date: '' })
  const [newGoal, setNewGoal] = useState({ title: '', target: '', deadline: '' })
  const [currentStress, setCurrentStress] = useState(3)
  const [stressNote, setStressNote] = useState('')
  const [editingGoal, setEditingGoal] = useState<string | null>(null)
  const [editGoalData, setEditGoalData] = useState({ title: '', target: 0, current: 0, deadline: '' })
  const [isTodayNoSpendDay, setIsTodayNoSpendDay] = useState(false)
  const [editingBudget, setEditingBudget] = useState(false)
  const [budgetInput, setBudgetInput] = useState('')

  // ==============================
  // LOCALSTORAGE PERSISTENCE
  // ==============================
  useEffect(() => {
    const savedBudget = localStorage.getItem('finance_budget')
    const savedExpenses = localStorage.getItem('finance_expenses')
    const savedGoals = localStorage.getItem('finance_goals')
    const savedNoSpend = localStorage.getItem('finance_nospend')
    const savedStress = localStorage.getItem('finance_stress')
    const savedBills = localStorage.getItem('finance_bills')
    const savedSubscriptions = localStorage.getItem('finance_subscriptions')
    const savedSavingsHabits = localStorage.getItem('finance_savings_habits')
    const savedReflections = localStorage.getItem('finance_reflections')
    const savedNoSpendStreak = localStorage.getItem('finance_nospend_streak')
    const savedSavingsStreak = localStorage.getItem('finance_savings_streak')

    if (savedBudget) setMonthlyBudget(parseFloat(savedBudget))
    if (savedExpenses) setExpenses(JSON.parse(savedExpenses))
    if (savedGoals) setSavingsGoals(JSON.parse(savedGoals))
    if (savedNoSpend) setNoSpendDays(JSON.parse(savedNoSpend))
    if (savedStress) setStressHistory(JSON.parse(savedStress))
    if (savedBills) setBills(JSON.parse(savedBills))
    if (savedSubscriptions) setSubscriptions(JSON.parse(savedSubscriptions))
    if (savedSavingsHabits) setSavingsHabits(JSON.parse(savedSavingsHabits))
    if (savedReflections) setWeeklyReflections(JSON.parse(savedReflections))
    if (savedNoSpendStreak) setNoSpendStreak(parseInt(savedNoSpendStreak))
    if (savedSavingsStreak) setSavingsStreak(parseInt(savedSavingsStreak))

    // Check if today is a no-spend day
    const today = new Date().toISOString().split('T')[0]
    const todayRecord = JSON.parse(savedNoSpend || '[]').find((d: NoSpendDay) => d.date === today)
    setIsTodayNoSpendDay(todayRecord?.achieved || false)

    // Set default date for new expense
    setNewExpense(prev => ({ ...prev, date: today }))
  }, [])

  useEffect(() => {
    localStorage.setItem('finance_budget', monthlyBudget.toString())
  }, [monthlyBudget])

  useEffect(() => {
    localStorage.setItem('finance_expenses', JSON.stringify(expenses))
  }, [expenses])

  useEffect(() => {
    localStorage.setItem('finance_goals', JSON.stringify(savingsGoals))
  }, [savingsGoals])

  useEffect(() => {
    localStorage.setItem('finance_nospend', JSON.stringify(noSpendDays))
  }, [noSpendDays])

  useEffect(() => {
    localStorage.setItem('finance_stress', JSON.stringify(stressHistory))
  }, [stressHistory])

  useEffect(() => {
    localStorage.setItem('finance_bills', JSON.stringify(bills))
  }, [bills])

  useEffect(() => {
    localStorage.setItem('finance_subscriptions', JSON.stringify(subscriptions))
  }, [subscriptions])

  useEffect(() => {
    localStorage.setItem('finance_savings_habits', JSON.stringify(savingsHabits))
  }, [savingsHabits])

  useEffect(() => {
    localStorage.setItem('finance_reflections', JSON.stringify(weeklyReflections))
  }, [weeklyReflections])

  useEffect(() => {
    localStorage.setItem('finance_nospend_streak', noSpendStreak.toString())
  }, [noSpendStreak])

  useEffect(() => {
    localStorage.setItem('finance_savings_streak', savingsStreak.toString())
  }, [savingsStreak])

  // ==============================
  // CALCULATIONS
  // ==============================
  const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0)
  const budgetLeft = monthlyBudget - totalSpent
  const totalSaved = savingsGoals.reduce((sum, goal) => sum + goal.current, 0)

  // Needs vs Wants calculation
  const needsTotal = expenses.filter(e => categoryConfig[e.category].type === 'need').reduce((sum, e) => sum + e.amount, 0)
  const wantsTotal = expenses.filter(e => categoryConfig[e.category].type === 'want').reduce((sum, e) => sum + e.amount, 0)
  const needsPercent = totalSpent > 0 ? (needsTotal / totalSpent) * 100 : 50
  const wantsPercent = totalSpent > 0 ? (wantsTotal / totalSpent) * 100 : 50

  // Financial Health Score (out of 10)
  const calculateFinancialHealth = () => {
    let score = 5.0 // Base score
    
    // Spending control (max +2.5)
    const budgetUsed = monthlyBudget > 0 ? (totalSpent / monthlyBudget) : 0
    if (budgetUsed < 0.7) score += 2.5
    else if (budgetUsed < 0.85) score += 1.5
    else if (budgetUsed < 1.0) score += 0.5
    else score -= 1.0
    
    // Savings consistency (max +1.5)
    const last7DaysSavings = savingsHabits.filter(h => {
      const habitDate = new Date(h.date)
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)
      return habitDate >= weekAgo
    })
    score += (last7DaysSavings.length / 7) * 1.5
    
    // Budget adherence (max +1.0)
    if (budgetLeft >= 0) score += 1.0
    else score -= 0.5
    
    // Stress level (max +1.0)
    if (stressHistory.length > 0) {
      const avgStress = stressHistory.slice(0, 7).reduce((sum, s) => sum + s.level, 0) / Math.min(stressHistory.length, 7)
      score += (5 - avgStress) / 5 // Lower stress = higher score
    }
    
    return Math.max(0, Math.min(10, score))
  }

  const financialHealthScore = calculateFinancialHealth()

  // Category breakdown for pie chart
  const categoryBreakdown = Object.keys(categoryConfig).map(cat => {
    const categoryExpenses = expenses.filter(e => e.category === cat)
    const total = categoryExpenses.reduce((sum, e) => sum + e.amount, 0)
    return {
      name: cat,
      value: total,
      color: categoryConfig[cat as keyof typeof categoryConfig].color
    }
  }).filter(c => c.value > 0)

  // Weekly spending pattern
  const getLast7Days = () => {
    const days = []
    for (let i = 6; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().split('T')[0]
      const dayExpenses = expenses.filter(e => e.date === dateStr)
      const total = dayExpenses.reduce((sum, e) => sum + e.amount, 0)
      days.push({
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        amount: total,
        date: dateStr
      })
    }
    return days
  }

  // ==============================
  // SMART INSIGHTS
  // ==============================
  const getSmartInsights = () => {
    const insights = []
    const last7Days = getLast7Days()
    
    // Weekend vs Weekday spending
    const weekendSpending = last7Days.filter((d, i) => i === 0 || i === 6).reduce((sum, d) => sum + d.amount, 0)
    const weekdaySpending = last7Days.filter((d, i) => i > 0 && i < 6).reduce((sum, d) => sum + d.amount, 0)
    if (weekendSpending > weekdaySpending && weekendSpending > 0) {
      insights.push({
        icon: TrendingUp,
        text: '💸 You spend more on weekends',
        color: 'text-orange-600'
      })
    }

    // No-spend days consistency
    const last7NoSpend = noSpendDays.filter(d => {
      const dayDate = new Date(d.date)
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)
      return dayDate >= weekAgo && d.achieved
    })
    insights.push({
      icon: Check,
      text: `✅ Savings consistency: ${last7NoSpend.length}/7 days`,
      color: last7NoSpend.length >= 4 ? 'text-green-600' : 'text-gray-600'
    })

    // Budget warning
    const budgetUsedPercent = (totalSpent / monthlyBudget) * 100
    if (budgetUsedPercent > 80) {
      insights.push({
        icon: AlertCircle,
        text: `⚠️ ${budgetUsedPercent.toFixed(0)}% of budget used`,
        color: 'text-red-600'
      })
    }

    // Top category
    if (categoryBreakdown.length > 0) {
      const topCategory = categoryBreakdown.reduce((max, cat) => cat.value > max.value ? cat : max)
      insights.push({
        icon: TrendDown,
        text: `🎯 Top expense: ${topCategory.name} ($${topCategory.value.toFixed(0)})`,
        color: 'text-blue-600'
      })
    }

    return insights
  }

  // ==============================
  // CRUD OPERATIONS
  // ==============================
  const addExpense = () => {
    if (!newExpense.amount || !newExpense.description || !newExpense.date) return
    
    const expense: Expense = {
      id: Date.now().toString(),
      amount: parseFloat(newExpense.amount),
      category: newExpense.category,
      description: newExpense.description,
      date: newExpense.date
    }
    
    setExpenses([expense, ...expenses])
    setNewExpense({ amount: '', category: 'Food', description: '', date: new Date().toISOString().split('T')[0] })
    
    // Update no-spend day if expense added today
    const today = new Date().toISOString().split('T')[0]
    if (expense.date === today && isTodayNoSpendDay) {
      setIsTodayNoSpendDay(false)
      const updated = noSpendDays.filter(d => d.date !== today)
      setNoSpendDays(updated)
    }
  }

  const deleteExpense = (id: string) => {
    setExpenses(expenses.filter(e => e.id !== id))
  }

  const addSavingsGoal = () => {
    if (!newGoal.title || !newGoal.target || !newGoal.deadline) return
    
    const goal: SavingsGoal = {
      id: Date.now().toString(),
      title: newGoal.title,
      target: parseFloat(newGoal.target),
      current: 0,
      deadline: newGoal.deadline
    }
    
    setSavingsGoals([...savingsGoals, goal])
    setNewGoal({ title: '', target: '', deadline: '' })
  }

  const deleteGoal = (id: string) => {
    setSavingsGoals(savingsGoals.filter(g => g.id !== id))
  }

  const startEditGoal = (goal: SavingsGoal) => {
    setEditingGoal(goal.id)
    setEditGoalData({
      title: goal.title,
      target: goal.target,
      current: goal.current,
      deadline: goal.deadline
    })
  }

  const saveEditGoal = (id: string) => {
    setSavingsGoals(savingsGoals.map(g =>
      g.id === id ? { ...g, ...editGoalData } : g
    ))
    setEditingGoal(null)
  }

  const updateGoalCurrent = (id: string, value: number) => {
    setSavingsGoals(savingsGoals.map(g =>
      g.id === id ? { ...g, current: Math.max(0, Math.min(value, g.target)) } : g
    ))
  }

  const addStressCheckIn = () => {
    const checkIn: FinancialStress = {
      level: currentStress,
      note: stressNote,
      date: new Date().toISOString().split('T')[0]
    }
    setStressHistory([checkIn, ...stressHistory])
    setStressNote('')
  }

  const toggleNoSpendDay = () => {
    const today = new Date().toISOString().split('T')[0]
    const hasExpensesToday = expenses.some(e => e.date === today)
    
    if (hasExpensesToday && !isTodayNoSpendDay) {
      alert('You have expenses today! Remove them to mark as no-spend day.')
      return
    }
    
    const newValue = !isTodayNoSpendDay
    setIsTodayNoSpendDay(newValue)
    
    const updated = noSpendDays.filter(d => d.date !== today)
    if (newValue) {
      updated.push({ date: today, achieved: true })
    }
    setNoSpendDays(updated)
  }

  const saveBudget = () => {
    const value = parseFloat(budgetInput)
    if (!isNaN(value) && value > 0) {
      setMonthlyBudget(value)
      setEditingBudget(false)
    }
  }

  // ==============================
  // RENDER
  // ==============================
  const smartInsights = getSmartInsights()
  const last7Days = getLast7Days()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-950 p-4 md:p-6 space-y-6 md:space-y-8">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-emerald-500/20 to-transparent rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 left-1/4 w-[800px] h-[800px] bg-gradient-to-tl from-cyan-500/20 to-transparent rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="relative z-10 space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-2xl border border-white/10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-2">Financial Wellness 💰</h1>
              <p className="text-emerald-100 text-sm md:text-base lg:text-lg">Track spending, save smart, achieve goals</p>
            </div>
          </div>
        </div>

        {/* Financial Health Score */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1">
              <h2 className="text-xl md:text-2xl font-black text-white mb-2 flex items-center">
                <Sparkles className="w-6 h-6 mr-2 text-yellow-400" />
                Financial Health Score
              </h2>
              <p className="text-gray-400 text-sm md:text-base mb-4">Your overall financial wellness indicator</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                <div className="bg-white/5 rounded-lg p-3">
                  <div className="text-gray-400 text-xs mb-1">Spending Control</div>
                  <div className={`font-bold ${(totalSpent/monthlyBudget) < 0.85 ? 'text-green-400' : 'text-yellow-400'}`}>
                    {monthlyBudget > 0 ? ((totalSpent/monthlyBudget)*100).toFixed(0) : 0}%
                  </div>
                </div>
                <div className="bg-white/5 rounded-lg p-3">
                  <div className="text-gray-400 text-xs mb-1">Savings Days</div>
                  <div className="font-bold text-blue-400">{savingsStreak} day streak</div>
                </div>
                <div className="bg-white/5 rounded-lg p-3">
                  <div className="text-gray-400 text-xs mb-1">Budget Status</div>
                  <div className={`font-bold ${budgetLeft >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {budgetLeft >= 0 ? 'On Track' : 'Over'}
                  </div>
                </div>
                <div className="bg-white/5 rounded-lg p-3">
                  <div className="text-gray-400 text-xs mb-1">Stress Level</div>
                  <div className="font-bold text-purple-400">
                    {stressHistory.length > 0 ? stressHistory[0].level : 3}/5
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-center">
              <div className="relative w-32 h-32 md:w-40 md:h-40">
                <svg className="transform -rotate-90 w-full h-full">
                  <circle cx="50%" cy="50%" r="60" stroke="#1e293b" strokeWidth="12" fill="none" />
                  <circle 
                    cx="50%" 
                    cy="50%" 
                    r="60" 
                    stroke={financialHealthScore >= 7 ? '#10b981' : financialHealthScore >= 5 ? '#f59e0b' : '#ef4444'}
                    strokeWidth="12" 
                    fill="none"
                    strokeDasharray={`${(financialHealthScore / 10) * 377} 377`}
                    strokeLinecap="round"
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className={`text-4xl md:text-5xl font-black ${financialHealthScore >= 7 ? 'text-green-400' : financialHealthScore >= 5 ? 'text-yellow-400' : 'text-red-400'}`}>
                    {financialHealthScore.toFixed(1)}
                  </div>
                  <div className="text-xs text-gray-400">/ 10</div>
                </div>
              </div>
              <div className={`mt-3 px-4 py-2 rounded-full text-sm font-bold ${
                financialHealthScore >= 7 ? 'bg-green-500/20 text-green-400' : 
                financialHealthScore >= 5 ? 'bg-yellow-500/20 text-yellow-400' : 
                'bg-red-500/20 text-red-400'
              }`}>
                {financialHealthScore >= 7 ? '🎯 Excellent' : financialHealthScore >= 5 ? '⚡ Good' : '⚠️ Needs Work'}
              </div>
            </div>
          </div>
        </div>

        {/* Monthly Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6">
          {/* Monthly Budget */}
          <div className="bg-gradient-to-br from-blue-500/10 to-indigo-500/10 backdrop-blur-xl rounded-2xl p-6 border border-blue-500/30">
            <div className="flex items-center justify-between mb-4">
              <Wallet className="w-10 h-10 text-blue-400" />
              {editingBudget ? (
                <button onClick={saveBudget} className="text-green-400 hover:text-green-300">
                  <Save className="w-5 h-5" />
                </button>
              ) : (
                <button onClick={() => { setEditingBudget(true); setBudgetInput(monthlyBudget.toString()) }} className="text-gray-400 hover:text-white">
                  <Edit2 className="w-5 h-5" />
                </button>
              )}
            </div>
            <div className="text-sm text-gray-400 mb-2">Monthly Budget</div>
            {editingBudget ? (
              <input 
                type="number" 
                value={budgetInput}
                onChange={(e) => setBudgetInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && saveBudget()}
                className="w-full text-3xl font-black text-white bg-white/10 rounded-lg px-3 py-2 mb-2"
                autoFocus
              />
            ) : (
              <div className="text-3xl md:text-4xl font-black text-white mb-2">${monthlyBudget.toFixed(0)}</div>
            )}
            <div className="text-blue-400 font-bold">Total budget</div>
          </div>

          {/* Total Spent */}
          <div className="bg-gradient-to-br from-red-500/10 to-pink-500/10 backdrop-blur-xl rounded-2xl p-6 border border-red-500/30">
            <CreditCard className="w-10 h-10 text-red-400 mb-4" />
            <div className="text-sm text-gray-400 mb-2">Spent</div>
            <div className="text-3xl md:text-4xl font-black text-white mb-2">${totalSpent.toFixed(0)}</div>
            <div className="text-red-400 font-bold">{monthlyBudget > 0 ? ((totalSpent/monthlyBudget)*100).toFixed(1) : 0}% of budget</div>
          </div>

          {/* Total Saved */}
          <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 backdrop-blur-xl rounded-2xl p-6 border border-emerald-500/30">
            <PiggyBank className="w-10 h-10 text-emerald-400 mb-4" />
            <div className="text-sm text-gray-400 mb-2">Saved</div>
            <div className="text-3xl md:text-4xl font-black text-white mb-2">${totalSaved.toFixed(0)}</div>
            <div className="text-emerald-400 font-bold">In {savingsGoals.length} goals</div>
          </div>

          {/* Budget Left */}
          <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 backdrop-blur-xl rounded-2xl p-6 border border-amber-500/30">
            <DollarSign className="w-10 h-10 text-amber-400 mb-4" />
            <div className="text-sm text-gray-400 mb-2">Budget Left</div>
            <div className="text-3xl md:text-4xl font-black text-white mb-2">${budgetLeft.toFixed(0)}</div>
            <div className={`font-bold ${budgetLeft > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
              {budgetLeft > 0 ? 'Under budget' : 'Over budget'}
            </div>
          </div>
        </div>

        {/* Quick Add Expense & No-Spend Day */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Quick Add Expense */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center">
              <Plus className="w-6 h-6 mr-2 text-emerald-400" />
              Quick Add Expense
            </h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Amount</label>
                  <input
                    type="number"
                    placeholder="0.00"
                    value={newExpense.amount}
                    onChange={(e) => setNewExpense({...newExpense, amount: e.target.value})}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-emerald-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Date</label>
                  <input
                    type="date"
                    value={newExpense.date}
                    onChange={(e) => setNewExpense({...newExpense, date: e.target.value})}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-emerald-400 focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Category</label>
                <select
                  value={newExpense.category}
                  onChange={(e) => setNewExpense({...newExpense, category: e.target.value as Expense['category']})}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-emerald-400 focus:outline-none"
                >
                  {Object.keys(categoryConfig).map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Description</label>
                <input
                  type="text"
                  placeholder="What did you buy?"
                  value={newExpense.description}
                  onChange={(e) => setNewExpense({...newExpense, description: e.target.value})}
                  onKeyPress={(e) => e.key === 'Enter' && addExpense()}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-emerald-400 focus:outline-none"
                />
              </div>
              <button
                onClick={addExpense}
                className="w-full px-6 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Add Expense</span>
              </button>
            </div>
          </div>

          {/* No-Spend Day & Financial Stress */}
          <div className="space-y-6">
            {/* No-Spend Day */}
            <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
              <h2 className="text-2xl font-black text-white mb-4 flex items-center">
                <PiggyBank className="w-6 h-6 mr-2 text-purple-400" />
                No-Spend Challenge
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Today</div>
                    <div className="text-lg font-bold text-white">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</div>
                  </div>
                  <button
                    onClick={toggleNoSpendDay}
                    className={`px-8 py-4 font-bold rounded-2xl transform hover:scale-105 transition-all duration-300 ${
                      isTodayNoSpendDay 
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white' 
                        : 'bg-white/10 text-gray-400 hover:bg-white/20'
                    }`}
                  >
                    {isTodayNoSpendDay ? '✅ No-Spend Day!' : 'Mark as No-Spend'}
                  </button>
                </div>
                {noSpendStreak > 0 && (
                  <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl p-4 border border-purple-500/30">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="text-3xl">🔥</div>
                        <div>
                          <div className="text-2xl font-black text-white">{noSpendStreak} Day Streak!</div>
                          <div className="text-sm text-purple-300">Keep it going!</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Savings Habit Streak */}
            <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
              <h2 className="text-2xl font-black text-white mb-4 flex items-center">
                <PiggyBank className="w-6 h-6 mr-2 text-emerald-400" />
                Savings Habit
              </h2>
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-xl p-4 border border-emerald-500/30">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="text-3xl">💰</div>
                      <div>
                        <div className="text-2xl font-black text-white">{savingsStreak} Day Streak!</div>
                        <div className="text-sm text-emerald-300">Saved something {savingsStreak} days in a row</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-sm text-gray-400 text-center">
                  Add money to any savings goal to continue your streak!
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Needs vs Wants & Budget Progress */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Needs vs Wants Balance */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center">
              <Target className="w-6 h-6 mr-2 text-blue-400" />
              Spending Balance
            </h2>
            <div className="space-y-6">
              <div className="relative">
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-400">Needs</span>
                  <span className="text-sm text-gray-400">Wants</span>
                </div>
                <div className="h-8 bg-slate-800 rounded-full overflow-hidden flex">
                  <div 
                    className="bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold text-sm"
                    style={{width: `${needsPercent}%`}}
                  >
                    {needsPercent > 15 && `${needsPercent.toFixed(0)}%`}
                  </div>
                  <div 
                    className="bg-gradient-to-r from-pink-500 to-rose-500 flex items-center justify-center text-white font-bold text-sm"
                    style={{width: `${wantsPercent}%`}}
                  >
                    {wantsPercent > 15 && `${wantsPercent.toFixed(0)}%`}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-emerald-500/10 rounded-xl p-4 border border-emerald-500/30">
                  <div className="text-sm text-gray-400 mb-1">Needs</div>
                  <div className="text-2xl font-black text-emerald-400">${needsTotal.toFixed(0)}</div>
                  <div className="text-xs text-emerald-300 mt-1">{needsPercent.toFixed(1)}% of spending</div>
                </div>
                <div className="bg-pink-500/10 rounded-xl p-4 border border-pink-500/30">
                  <div className="text-sm text-gray-400 mb-1">Wants</div>
                  <div className="text-2xl font-black text-pink-400">${wantsTotal.toFixed(0)}</div>
                  <div className="text-xs text-pink-300 mt-1">{wantsPercent.toFixed(1)}% of spending</div>
                </div>
              </div>
              <div className={`p-4 rounded-xl ${
                needsPercent >= 60 ? 'bg-green-500/10 border border-green-500/30' : 'bg-yellow-500/10 border border-yellow-500/30'
              }`}>
                <div className={`text-sm font-medium ${needsPercent >= 60 ? 'text-green-400' : 'text-yellow-400'}`}>
                  {needsPercent >= 60 
                    ? '✅ Healthy balance - prioritizing needs!' 
                    : '⚡ Consider balancing needs vs wants'}
                </div>
              </div>
            </div>
          </div>

          {/* Budget Progress by Category */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center">
              <TrendingUp className="w-6 h-6 mr-2 text-purple-400" />
              Budget vs Reality
            </h2>
            <div className="space-y-4">
              {Object.keys(categoryConfig).map(cat => {
                const catExpenses = expenses.filter(e => e.category === cat).reduce((sum, e) => sum + e.amount, 0)
                const catBudget = monthlyBudget / 8 // Simple equal distribution
                const catPercent = (catExpenses / catBudget) * 100
                const CategoryIcon = categoryConfig[cat as keyof typeof categoryConfig].icon
                
                if (catExpenses === 0) return null
                
                return (
                  <div key={cat} className="bg-white/5 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <CategoryIcon className="w-5 h-5" style={{ color: categoryConfig[cat as keyof typeof categoryConfig].color }} />
                        <span className="font-bold text-white">{cat}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-bold text-white">${catExpenses.toFixed(0)}</span>
                        <span className="text-xs text-gray-400">/ ${catBudget.toFixed(0)}</span>
                      </div>
                    </div>
                    <div className="relative h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${
                          catPercent < 80 ? 'bg-green-500' : catPercent < 100 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${Math.min(catPercent, 100)}%` }}
                      />
                    </div>
                    <div className="flex justify-between mt-1">
                      <span className={`text-xs font-medium ${
                        catPercent < 80 ? 'text-green-400' : catPercent < 100 ? 'text-yellow-400' : 'text-red-400'
                      }`}>
                        {catPercent < 80 ? '🟢 Safe' : catPercent < 100 ? '🟡 Near Limit' : '🔴 Over Budget'}
                      </span>
                      <span className="text-xs text-gray-400">{catPercent.toFixed(0)}%</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Quick Add Expense */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Quick Add Expense (moved from above) */}

            {/* Financial Stress Check-In */}
            <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
              <h2 className="text-2xl font-black text-white mb-4 flex items-center">
                <Heart className="w-6 h-6 mr-2 text-pink-400" />
                Financial Stress Check-In
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">How stressed are you about finances? (1-5)</label>
                  <div className="flex space-x-2">
                    {[1, 2, 3, 4, 5].map(level => (
                      <button
                        key={level}
                        onClick={() => setCurrentStress(level)}
                        className={`flex-1 py-3 rounded-xl font-bold transition-all duration-300 ${
                          currentStress === level
                            ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white scale-110'
                            : 'bg-white/5 text-gray-400 hover:bg-white/10'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  type="text"
                  placeholder="Optional note..."
                  value={stressNote}
                  onChange={(e) => setStressNote(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addStressCheckIn()}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-pink-400 focus:outline-none"
                />
                <button
                  onClick={addStressCheckIn}
                  className="w-full px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                >
                  Save Check-In
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Expense Breakdown Pie Chart */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-6">Expense Breakdown</h2>
            {categoryBreakdown.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryBreakdown}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#fff' }}
                    formatter={(value: number) => `$${value.toFixed(2)}`}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-gray-400">
                No expenses yet. Add your first expense to see breakdown!
              </div>
            )}
          </div>

          {/* Weekly Spending Pattern */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-6">Weekly Spending Pattern</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={last7Days}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="day" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#fff' }}
                  formatter={(value: number) => `$${value.toFixed(2)}`}
                />
                <Bar dataKey="amount" fill="#10b981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Smart Tips */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
          <h2 className="text-2xl md:text-3xl font-black text-white mb-6 flex items-center">
            <AlertCircle className="w-7 h-7 mr-3 text-yellow-400" />
            Smart Insights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {smartInsights.map((insight, idx) => (
              <div key={idx} className="bg-white/5 rounded-2xl p-6 flex items-start space-x-4 transform hover:scale-105 transition-all duration-300">
                <insight.icon className={`w-6 h-6 ${insight.color} flex-shrink-0`} />
                <p className={`text-sm md:text-base font-medium ${insight.color}`}>{insight.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Savings Goals */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl md:text-3xl font-black text-white flex items-center">
              <Target className="w-7 h-7 mr-3 text-blue-400" />
              Savings Goals
            </h2>
          </div>

          {/* Add New Goal Form */}
          <div className="bg-white/5 rounded-2xl p-6 mb-6">
            <h3 className="text-lg font-bold text-white mb-4">Add New Goal</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Goal title"
                value={newGoal.title}
                onChange={(e) => setNewGoal({...newGoal, title: e.target.value})}
                className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-blue-400 focus:outline-none"
              />
              <input
                type="number"
                placeholder="Target amount"
                value={newGoal.target}
                onChange={(e) => setNewGoal({...newGoal, target: e.target.value})}
                className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-blue-400 focus:outline-none"
              />
              <div className="flex space-x-2">
                <input
                  type="date"
                  value={newGoal.deadline}
                  onChange={(e) => setNewGoal({...newGoal, deadline: e.target.value})}
                  className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-blue-400 focus:outline-none"
                />
                <button
                  onClick={addSavingsGoal}
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-bold rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Goals List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savingsGoals.map(goal => {
              const progress = (goal.current / goal.target) * 100
              const isEditing = editingGoal === goal.id
              
              return (
                <div key={goal.id} className="bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-2xl p-6 border border-blue-500/30">
                  <div className="flex items-center justify-between mb-4">
                    <PiggyBank className="w-10 h-10 text-blue-400" />
                    <div className="flex space-x-2">
                      {isEditing ? (
                        <>
                          <button onClick={() => saveEditGoal(goal.id)} className="text-green-400 hover:text-green-300">
                            <Save className="w-5 h-5" />
                          </button>
                          <button onClick={() => setEditingGoal(null)} className="text-gray-400 hover:text-white">
                            <X className="w-5 h-5" />
                          </button>
                        </>
                      ) : (
                        <>
                          <button onClick={() => startEditGoal(goal)} className="text-gray-400 hover:text-white">
                            <Edit2 className="w-5 h-5" />
                          </button>
                          <button onClick={() => deleteGoal(goal.id)} className="text-red-400 hover:text-red-300">
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                  
                  {isEditing ? (
                    <div className="space-y-3">
                      <input
                        type="text"
                        value={editGoalData.title}
                        onChange={(e) => setEditGoalData({...editGoalData, title: e.target.value})}
                        className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="number"
                          value={editGoalData.current}
                          onChange={(e) => setEditGoalData({...editGoalData, current: parseFloat(e.target.value) || 0})}
                          className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                        />
                        <input
                          type="number"
                          value={editGoalData.target}
                          onChange={(e) => setEditGoalData({...editGoalData, target: parseFloat(e.target.value) || 0})}
                          className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                        />
                      </div>
                      <input
                        type="date"
                        value={editGoalData.deadline}
                        onChange={(e) => setEditGoalData({...editGoalData, deadline: e.target.value})}
                        className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                      />
                    </div>
                  ) : (
                    <>
                      <h3 className="text-xl font-bold text-white mb-2">{goal.title}</h3>
                      <div className="flex items-baseline space-x-2 mb-1">
                        <div className="text-3xl font-black text-white">${goal.current.toFixed(0)}</div>
                        <div className="text-sm text-gray-400">/ ${goal.target.toFixed(0)}</div>
                      </div>
                      <div className="text-sm text-gray-400 mb-3">Due: {new Date(goal.deadline).toLocaleDateString()}</div>
                      <div className="w-full bg-slate-800 rounded-full h-3 mb-3">
                        <div 
                          className="h-full bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full transition-all duration-500" 
                          style={{width: `${Math.min(progress, 100)}%`}}
                        ></div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-blue-400">{progress.toFixed(1)}% Complete</span>
                        <input
                          type="number"
                          value={goal.current}
                          onChange={(e) => updateGoalCurrent(goal.id, parseFloat(e.target.value) || 0)}
                          className="w-20 px-2 py-1 bg-white/10 border border-white/20 rounded text-white text-sm"
                        />
                      </div>
                    </>
                  )}
                </div>
              )
            })}
          </div>

          {savingsGoals.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <Target className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg">No savings goals yet. Create your first goal above!</p>
            </div>
          )}
        </div>

        {/* Upcoming Bills & Subscriptions */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
          <h2 className="text-2xl md:text-3xl font-black text-white mb-6 flex items-center">
            <Bell className="w-7 h-7 mr-3 text-yellow-400" />
            Upcoming Bills & Subscriptions
          </h2>
          
          {/* Sample bills and subscriptions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Netflix Example */}
            <div className="bg-red-500/10 rounded-2xl p-6 border border-red-500/30">
              <div className="flex items-center justify-between mb-4">
                <Film className="w-10 h-10 text-red-400" />
                <div className="px-3 py-1 bg-red-500/20 rounded-full text-xs font-bold text-red-400">
                  Renews in 5 days
                </div>
              </div>
              <h3 className="text-lg font-bold text-white mb-1">Netflix</h3>
              <div className="text-2xl font-black text-white mb-2">$15.99</div>
              <div className="text-sm text-gray-400">Monthly subscription</div>
            </div>

            {/* Rent Example */}
            <div className="bg-purple-500/10 rounded-2xl p-6 border border-purple-500/30">
              <div className="flex items-center justify-between mb-4">
                <Home className="w-10 h-10 text-purple-400" />
                <div className="px-3 py-1 bg-purple-500/20 rounded-full text-xs font-bold text-purple-400">
                  Due in 8 days
                </div>
              </div>
              <h3 className="text-lg font-bold text-white mb-1">Rent</h3>
              <div className="text-2xl font-black text-white mb-2">$1,200</div>
              <div className="text-sm text-gray-400">Monthly payment</div>
            </div>

            {/* Gym Example */}
            <div className="bg-emerald-500/10 rounded-2xl p-6 border border-emerald-500/30">
              <div className="flex items-center justify-between mb-4">
                <Heart className="w-10 h-10 text-emerald-400" />
                <div className="px-3 py-1 bg-emerald-500/20 rounded-full text-xs font-bold text-emerald-400">
                  Renews in 12 days
                </div>
              </div>
              <h3 className="text-lg font-bold text-white mb-1">Gym Membership</h3>
              <div className="text-2xl font-black text-white mb-2">$45.00</div>
              <div className="text-sm text-gray-400">Monthly subscription</div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-yellow-500/10 rounded-xl border border-yellow-500/30">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-bold text-yellow-400 mb-1">Total upcoming: $1,260.99</div>
                <div className="text-xs text-gray-400">Make sure you have enough in your budget!</div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Expenses */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
          <h2 className="text-2xl md:text-3xl font-black text-white mb-6">Recent Expenses</h2>
          {expenses.length > 0 ? (
            <div className="space-y-3">
              {expenses.slice(0, 10).map(expense => {
                const CategoryIcon = categoryConfig[expense.category].icon
                return (
                  <div key={expense.id} className="bg-white/5 rounded-2xl p-4 md:p-6 flex items-center justify-between transform hover:scale-105 transition-all duration-300">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-xl ${categoryConfig[expense.category].bgColor} flex items-center justify-center`}>
                        <CategoryIcon className="w-6 h-6" style={{ color: categoryConfig[expense.category].color }} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white">{expense.description}</h3>
                        <p className="text-sm text-gray-400">{expense.category} • {new Date(expense.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-2xl font-black text-red-400">-${expense.amount.toFixed(2)}</div>
                      <button onClick={() => deleteExpense(expense.id)} className="text-red-400 hover:text-red-300">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-400">
              <ShoppingCart className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg">No expenses yet. Add your first expense above!</p>
            </div>
          )}
        </div>

        {/* Stress History */}
        {stressHistory.length > 0 && (
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-6 flex items-center">
              <Heart className="w-7 h-7 mr-3 text-pink-400" />
              Stress Check-In History
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {stressHistory.slice(0, 6).map((entry, idx) => (
                <div key={idx} className="bg-white/5 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-sm text-gray-400">{new Date(entry.date).toLocaleDateString()}</div>
                    <div className="text-2xl font-black text-pink-400">Level {entry.level}</div>
                  </div>
                  {entry.note && <p className="text-sm text-gray-300 italic">&ldquo;{entry.note}&rdquo;</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
