'use client'

import { useState } from 'react'
import { FileText, Download, Calendar, TrendingUp, Award, Heart, Brain } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import toast from 'react-hot-toast'

export default function AdvancedReports() {
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'year'>('month')
  const [generating, setGenerating] = useState(false)

  const weeklyData = [
    { name: 'Mon', habits: 85, wellness: 90, community: 12 },
    { name: 'Tue', habits: 90, wellness: 85, community: 15 },
    { name: 'Wed', habits: 75, wellness: 80, community: 10 },
    { name: 'Thu', habits: 95, wellness: 95, community: 18 },
    { name: 'Fri', habits: 85, wellness: 85, community: 14 },
    { name: 'Sat', habits: 90, wellness: 92, community: 20 },
    { name: 'Sun', habits: 88, wellness: 88, community: 16 },
  ]

  const categoryData = [
    { name: 'Sleep', value: 35, color: '#3b82f6' },
    { name: 'Exercise', value: 25, color: '#10b981' },
    { name: 'Wellness', value: 20, color: '#8b5cf6' },
    { name: 'Social', value: 20, color: '#f59e0b' },
  ]

  const insights = [
    { icon: '📈', title: 'Improving Trend', description: 'Your habit completion rate increased by 12% this month' },
    { icon: '🔥', title: 'Best Streak', description: '15 consecutive days of habit logging' },
    { icon: '🎯', title: 'Top Category', description: 'Sleep habits showing 95% consistency' },
    { icon: '⏰', title: 'Peak Time', description: 'Most productive logging between 8-9 AM' },
  ]

  const generatePDFReport = async () => {
    setGenerating(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    toast.success('PDF report generated!', {
      icon: '📄',
      duration: 3000
    })
    setGenerating(false)
  }

  const generateExcelReport = async () => {
    setGenerating(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    toast.success('Excel report downloaded!', {
      icon: '📊',
      duration: 3000
    })
    setGenerating(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Advanced Analytics & Reports</h2>
          <p className="text-gray-600 mt-1">Comprehensive insights into your journey</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value as any)}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-900"
          >
            <option value="week">Last Week</option>
            <option value="month">Last Month</option>
            <option value="year">Last Year</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <Heart className="w-8 h-8 mb-3 opacity-80" />
          <div className="text-3xl font-bold mb-1">87%</div>
          <div className="text-sm opacity-90">Avg. Habit Score</div>
          <div className="mt-2 text-xs opacity-75">↑ 8% vs last month</div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
          <Brain className="w-8 h-8 mb-3 opacity-80" />
          <div className="text-3xl font-bold mb-1">89%</div>
          <div className="text-sm opacity-90">Wellness Score</div>
          <div className="mt-2 text-xs opacity-75">↑ 5% vs last month</div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <Award className="w-8 h-8 mb-3 opacity-80" />
          <div className="text-3xl font-bold mb-1">15</div>
          <div className="text-sm opacity-90">Day Streak</div>
          <div className="mt-2 text-xs opacity-75">Personal best!</div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
          <TrendingUp className="w-8 h-8 mb-3 opacity-80" />
          <div className="text-3xl font-bold mb-1">+12%</div>
          <div className="text-sm opacity-90">Overall Growth</div>
          <div className="mt-2 text-xs opacity-75">Keep it up!</div>
        </div>
      </div>

      {/* Trend Analysis */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Weekly Performance Trends</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="habits" stroke="#3b82f6" strokeWidth={2} name="Habits %" />
            <Line type="monotone" dataKey="wellness" stroke="#10b981" strokeWidth={2} name="Wellness %" />
            <Line type="monotone" dataKey="community" stroke="#8b5cf6" strokeWidth={2} name="Community Posts" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Category Distribution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Time Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">AI-Powered Insights</h3>
          <div className="space-y-3">
            {insights.map((insight, index) => (
              <div key={index} className="p-3 bg-blue-50 rounded-lg border border-blue-100">
                <div className="flex items-start space-x-3">
                  <span className="text-2xl">{insight.icon}</span>
                  <div>
                    <div className="font-medium text-gray-900">{insight.title}</div>
                    <div className="text-sm text-gray-600 mt-1">{insight.description}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Export Options */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Export Reports</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={generatePDFReport}
            disabled={generating}
            className="flex items-center justify-center space-x-3 px-6 py-4 bg-red-50 border-2 border-red-200 rounded-lg hover:bg-red-100 transition disabled:opacity-50"
          >
            <FileText className="w-5 h-5 text-red-600" />
            <span className="font-medium text-red-600">
              {generating ? 'Generating...' : 'PDF Report'}
            </span>
          </button>

          <button
            onClick={generateExcelReport}
            disabled={generating}
            className="flex items-center justify-center space-x-3 px-6 py-4 bg-green-50 border-2 border-green-200 rounded-lg hover:bg-green-100 transition disabled:opacity-50"
          >
            <Download className="w-5 h-5 text-green-600" />
            <span className="font-medium text-green-600">
              {generating ? 'Generating...' : 'Excel Export'}
            </span>
          </button>

          <button
            disabled={generating}
            className="flex items-center justify-center space-x-3 px-6 py-4 bg-purple-50 border-2 border-purple-200 rounded-lg hover:bg-purple-100 transition disabled:opacity-50"
          >
            <Calendar className="w-5 h-5 text-purple-600" />
            <span className="font-medium text-purple-600">Monthly Summary</span>
          </button>
        </div>
      </div>
    </div>
  )
}
