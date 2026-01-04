'use client'

import { useState } from 'react'
import { DollarSign, TrendingUp, TrendingDown, Wallet, CreditCard, PiggyBank, Target, Calendar, Plus } from 'lucide-react'
import { PieChart, Pie, Cell, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface Transaction {
  id: string
  name: string
  amount: number
  category: string
  type: 'income' | 'expense'
  date: string
}

export default function FinancePage() {
  const [transactions] = useState<Transaction[]>([
    { id: '1', name: 'Salary', amount: 5000, category: 'Income', type: 'income', date: '2026-01-01' },
    { id: '2', name: 'Rent', amount: -1500, category: 'Housing', type: 'expense', date: '2026-01-02' },
    { id: '3', name: 'Groceries', amount: -350, category: 'Food', type: 'expense', date: '2026-01-03' },
    { id: '4', name: 'Gym Membership', amount: -50, category: 'Health', type: 'expense', date: '2026-01-03' },
    { id: '5', name: 'Freelance Project', amount: 800, category: 'Income', type: 'income', date: '2026-01-04' },
  ])

  const monthlyBudget = {
    total: 5800,
    spent: 1900,
    remaining: 3900,
    savings: 1000,
  }

  const expenseCategories = [
    { name: 'Housing', value: 1500, color: '#3b82f6' },
    { name: 'Food', value: 350, color: '#10b981' },
    { name: 'Transport', value: 200, color: '#f59e0b' },
    { name: 'Health', value: 150, color: '#8b5cf6' },
    { name: 'Entertainment', value: 100, color: '#ec4899' },
  ]

  const monthlyTrend = [
    { month: 'Jul', income: 5200, expenses: 3800, savings: 1400 },
    { month: 'Aug', income: 5500, expenses: 4100, savings: 1400 },
    { month: 'Sep', income: 5300, expenses: 3900, savings: 1400 },
    { month: 'Oct', income: 5800, expenses: 4200, savings: 1600 },
    { month: 'Nov', income: 6000, expenses: 4500, savings: 1500 },
    { month: 'Dec', income: 5800, expenses: 4300, savings: 1500 },
    { month: 'Jan', income: 5800, expenses: 1900, savings: 1000 },
  ]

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
              <p className="text-emerald-100 text-sm md:text-base lg:text-lg">Track spending, build wealth, achieve goals</p>
            </div>
            <button className="px-8 py-4 bg-white text-emerald-600 font-bold rounded-2xl hover:shadow-lg transform hover:scale-110 transition-all duration-300 flex items-center space-x-2">
              <Plus className="w-5 h-5" />
              <span>Add Transaction</span>
            </button>
          </div>
        </div>

        {/* Financial Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 backdrop-blur-xl rounded-2xl p-6 border border-emerald-500/30">
            <Wallet className="w-10 h-10 text-emerald-400 mb-4" />
            <div className="text-sm text-gray-400 mb-2">Total Income</div>
            <div className="text-4xl font-black text-white mb-2">${monthlyBudget.total}</div>
            <div className="text-emerald-400 font-bold">This month</div>
          </div>

          <div className="bg-gradient-to-br from-red-500/10 to-pink-500/10 backdrop-blur-xl rounded-2xl p-6 border border-red-500/30">
            <CreditCard className="w-10 h-10 text-red-400 mb-4" />
            <div className="text-sm text-gray-400 mb-2">Total Expenses</div>
            <div className="text-4xl font-black text-white mb-2">${monthlyBudget.spent}</div>
            <div className="text-red-400 font-bold">This month</div>
          </div>

          <div className="bg-gradient-to-br from-blue-500/10 to-indigo-500/10 backdrop-blur-xl rounded-2xl p-6 border border-blue-500/30">
            <DollarSign className="w-10 h-10 text-blue-400 mb-4" />
            <div className="text-sm text-gray-400 mb-2">Remaining</div>
            <div className="text-4xl font-black text-white mb-2">${monthlyBudget.remaining}</div>
            <div className="text-blue-400 font-bold">Available to spend</div>
          </div>

          <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 backdrop-blur-xl rounded-2xl p-6 border border-amber-500/30">
            <PiggyBank className="w-10 h-10 text-amber-400 mb-4" />
            <div className="text-sm text-gray-400 mb-2">Savings</div>
            <div className="text-4xl font-black text-white mb-2">${monthlyBudget.savings}</div>
            <div className="text-amber-400 font-bold">{((monthlyBudget.savings/monthlyBudget.total)*100).toFixed(1)}% saved</div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Expense Breakdown */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-6">Expense Breakdown</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={expenseCategories}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {expenseCategories.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Monthly Trend */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-6">Income vs Expenses</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px' }} />
                <Line type="monotone" dataKey="income" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981', r: 5 }} />
                <Line type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={3} dot={{ fill: '#ef4444', r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
          <h2 className="text-3xl font-black text-white mb-6">Recent Transactions</h2>
          <div className="space-y-4">
            {transactions.map((transaction) => (
              <div key={transaction.id} className="bg-white/5 rounded-2xl p-6 flex items-center justify-between transform hover:scale-105 transition-all duration-300">
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${transaction.type === 'income' ? 'bg-emerald-500/20' : 'bg-red-500/20'}`}>
                    {transaction.type === 'income' ? (
                      <TrendingUp className="w-6 h-6 text-emerald-400" />
                    ) : (
                      <TrendingDown className="w-6 h-6 text-red-400" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{transaction.name}</h3>
                    <p className="text-gray-400">{transaction.category} • {transaction.date}</p>
                  </div>
                </div>
                <div className={`text-3xl font-black ${transaction.type === 'income' ? 'text-emerald-400' : 'text-red-400'}`}>
                  {transaction.type === 'income' ? '+' : ''}{transaction.amount < 0 ? transaction.amount : `+${transaction.amount}`}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Financial Goals */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
          <h2 className="text-3xl font-black text-white mb-6">Financial Goals</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-2xl p-6 border border-blue-500/30">
              <Target className="w-10 h-10 text-blue-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Emergency Fund</h3>
              <div className="text-3xl font-black text-white mb-2">$7,500</div>
              <div className="text-sm text-gray-400 mb-3">of $10,000 goal</div>
              <div className="w-full bg-slate-800 rounded-full h-3">
                <div className="h-full bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full" style={{width: '75%'}}></div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-500/10 to-fuchsia-500/10 rounded-2xl p-6 border border-purple-500/30">
              <Target className="w-10 h-10 text-purple-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Vacation Fund</h3>
              <div className="text-3xl font-black text-white mb-2">$3,200</div>
              <div className="text-sm text-gray-400 mb-3">of $5,000 goal</div>
              <div className="w-full bg-slate-800 rounded-full h-3">
                <div className="h-full bg-gradient-to-r from-purple-400 to-fuchsia-500 rounded-full" style={{width: '64%'}}></div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 rounded-2xl p-6 border border-amber-500/30">
              <Target className="w-10 h-10 text-amber-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Investment</h3>
              <div className="text-3xl font-black text-white mb-2">$12,000</div>
              <div className="text-sm text-gray-400 mb-3">of $20,000 goal</div>
              <div className="w-full bg-slate-800 rounded-full h-3">
                <div className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full" style={{width: '60%'}}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
