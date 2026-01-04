'use client'

import { useState } from 'react'
import { Apple, Coffee, Utensils, Pizza, TrendingUp, Plus, Search, Calendar, Target, Award, Flame } from 'lucide-react'
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import toast from 'react-hot-toast'

interface Meal {
  id: string
  name: string
  calories: number
  protein: number
  carbs: number
  fats: number
  time: string
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack'
}

export default function NutritionPage() {
  const [meals, setMeals] = useState<Meal[]>([
    { id: '1', name: 'Oatmeal with Berries', calories: 320, protein: 12, carbs: 58, fats: 6, time: '08:00', type: 'breakfast' },
    { id: '2', name: 'Grilled Chicken Salad', calories: 450, protein: 38, carbs: 22, fats: 24, time: '13:00', type: 'lunch' },
    { id: '3', name: 'Salmon with Veggies', calories: 520, protein: 42, carbs: 28, fats: 26, time: '19:00', type: 'dinner' },
  ])

  const totalCalories = meals.reduce((sum, meal) => sum + meal.calories, 0)
  const totalProtein = meals.reduce((sum, meal) => sum + meal.protein, 0)
  const totalCarbs = meals.reduce((sum, meal) => sum + meal.carbs, 0)
  const totalFats = meals.reduce((sum, meal) => sum + meal.fats, 0)

  const calorieGoal = 2000
  const proteinGoal = 150
  const carbsGoal = 225
  const fatsGoal = 65

  const macroData = [
    { name: 'Protein', value: totalProtein, color: '#3b82f6' },
    { name: 'Carbs', value: totalCarbs, color: '#10b981' },
    { name: 'Fats', value: totalFats, color: '#f59e0b' },
  ]

  const weeklyData = [
    { day: 'Mon', calories: 1950, protein: 145, carbs: 220, fats: 62 },
    { day: 'Tue', calories: 2100, protein: 155, carbs: 240, fats: 68 },
    { day: 'Wed', calories: 1880, protein: 140, carbs: 210, fats: 60 },
    { day: 'Thu', calories: 2050, protein: 150, carbs: 230, fats: 65 },
    { day: 'Fri', calories: 2200, protein: 160, carbs: 250, fats: 70 },
    { day: 'Sat', calories: totalCalories, protein: totalProtein, carbs: totalCarbs, fats: totalFats },
    { day: 'Sun', calories: 1900, protein: 142, carbs: 215, fats: 61 },
  ]

  const mealTypes = [
    { type: 'breakfast', icon: Coffee, label: 'Breakfast', color: 'from-amber-500 to-orange-600' },
    { type: 'lunch', icon: Utensils, label: 'Lunch', color: 'from-emerald-500 to-teal-600' },
    { type: 'dinner', icon: Pizza, label: 'Dinner', color: 'from-violet-500 to-purple-600' },
    { type: 'snack', icon: Apple, label: 'Snack', color: 'from-pink-500 to-rose-600' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 p-6 space-y-8">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-emerald-500/20 to-transparent rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 left-1/4 w-[800px] h-[800px] bg-gradient-to-tl from-amber-500/20 to-transparent rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="relative z-10 space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 rounded-3xl p-8 shadow-2xl border border-white/10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-black text-white mb-2">Nutrition Tracker 🍎</h1>
              <p className="text-emerald-100 text-lg">Fuel your body right</p>
            </div>
            <button className="px-8 py-4 bg-white text-emerald-600 font-bold rounded-2xl hover:shadow-lg transform hover:scale-110 transition-all duration-300 flex items-center space-x-2">
              <Plus className="w-5 h-5" />
              <span>Log Meal</span>
            </button>
          </div>
        </div>

        {/* Daily Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 backdrop-blur-xl rounded-2xl p-6 border border-amber-500/30">
            <div className="flex items-center justify-between mb-4">
              <Flame className="w-10 h-10 text-amber-400" />
              <span className="text-sm text-gray-400">Daily Goal</span>
            </div>
            <div className="text-4xl font-black text-white mb-2">{totalCalories}</div>
            <div className="text-amber-400 font-bold">/ {calorieGoal} kcal</div>
            <div className="w-full bg-slate-800 rounded-full h-2 mt-3">
              <div className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full" style={{width: `${(totalCalories/calorieGoal)*100}%`}}></div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-500/10 to-indigo-500/10 backdrop-blur-xl rounded-xl md:rounded-2xl p-4 md:p-6 border border-blue-500/30">
            <div className="flex items-center justify-between mb-3 md:mb-4">
              <Target className="w-8 h-8 md:w-10 md:h-10 text-blue-400" />
              <span className="text-xs md:text-sm text-gray-400">Protein</span>
            </div>
            <div className="text-2xl md:text-4xl font-black text-white mb-1 md:mb-2">{totalProtein}g</div>
            <div className="text-blue-400 text-sm md:text-base font-bold">/ {proteinGoal}g</div>
            <div className="w-full bg-slate-800 rounded-full h-1.5 md:h-2 mt-2 md:mt-3">
              <div className="h-full bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full" style={{width: `${(totalProtein/proteinGoal)*100}%`}}></div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 backdrop-blur-xl rounded-2xl p-6 border border-emerald-500/30">
            <div className="flex items-center justify-between mb-4">
              <Apple className="w-10 h-10 text-emerald-400" />
              <span className="text-sm text-gray-400">Carbs</span>
            </div>
            <div className="text-4xl font-black text-white mb-2">{totalCarbs}g</div>
            <div className="text-emerald-400 font-bold">/ {carbsGoal}g</div>
            <div className="w-full bg-slate-800 rounded-full h-2 mt-3">
              <div className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full" style={{width: `${(totalCarbs/carbsGoal)*100}%`}}></div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-500/10 to-yellow-500/10 backdrop-blur-xl rounded-2xl p-6 border border-amber-500/30">
            <div className="flex items-center justify-between mb-4">
              <Award className="w-10 h-10 text-amber-400" />
              <span className="text-sm text-gray-400">Fats</span>
            </div>
            <div className="text-4xl font-black text-white mb-2">{totalFats}g</div>
            <div className="text-amber-400 font-bold">/ {fatsGoal}g</div>
            <div className="w-full bg-slate-800 rounded-full h-2 mt-3">
              <div className="h-full bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full" style={{width: `${(totalFats/fatsGoal)*100}%`}}></div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Macro Distribution */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-6">Macro Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={macroData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {macroData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Weekly Trends */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-6">Weekly Calorie Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="day" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px' }} />
                <Bar dataKey="calories" fill="url(#calorieGradient)" radius={[8, 8, 0, 0]} />
                <defs>
                  <linearGradient id="calorieGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#059669" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Today's Meals */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
          <h2 className="text-3xl font-black text-white mb-6">Today's Meals</h2>
          <div className="space-y-4">
            {meals.map((meal) => {
              const mealType = mealTypes.find(m => m.type === meal.type)!
              const Icon = mealType.icon
              return (
                <div key={meal.id} className={`bg-gradient-to-r ${mealType.color} bg-opacity-10 border-2 border-opacity-30 rounded-2xl p-6 transform hover:scale-105 transition-all duration-300`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`w-14 h-14 bg-gradient-to-br ${mealType.color} rounded-xl flex items-center justify-center`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">{meal.name}</h3>
                        <p className="text-gray-400">{mealType.label} • {meal.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="text-center">
                        <div className="text-2xl font-black text-white">{meal.calories}</div>
                        <div className="text-xs text-gray-400">calories</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-blue-400">{meal.protein}g</div>
                        <div className="text-xs text-gray-400">protein</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-emerald-400">{meal.carbs}g</div>
                        <div className="text-xs text-gray-400">carbs</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-amber-400">{meal.fats}g</div>
                        <div className="text-xs text-gray-400">fats</div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
