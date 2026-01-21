'use client'

import { useState } from 'react'
import { Apple, Coffee, Utensils, Pizza, TrendingUp, Plus, Search, Calendar, Target, Award, Flame, Droplet, Zap, Trophy, Star, CheckCircle2, AlertCircle, Lightbulb, ThumbsUp, ChevronRight, X, Trash2 } from 'lucide-react'
import { PieChart, Pie, Cell, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadialBarChart, RadialBar } from 'recharts'
import toast from 'react-hot-toast'

interface Meal {
  id: string
  name: string
  calories: number
  protein: number
  carbs: number
  fats: number
  fiber?: number
  sugar?: number
  time: string
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack'
  quality: 'balanced' | 'high-protein' | 'high-carb' | 'high-fat'
  mood?: 'happy' | 'stressed' | 'tired' | 'energetic' | 'neutral'
}

export default function NutritionPage() {
  const [meals, setMeals] = useState<Meal[]>([
    { id: '1', name: 'Oatmeal with Berries', calories: 320, protein: 12, carbs: 58, fats: 6, fiber: 8, sugar: 12, time: '08:00', type: 'breakfast', quality: 'balanced', mood: 'energetic' },
    { id: '2', name: 'Grilled Chicken Salad', calories: 450, protein: 38, carbs: 22, fats: 24, fiber: 6, sugar: 4, time: '13:00', type: 'lunch', quality: 'high-protein', mood: 'happy' },
    { id: '3', name: 'Salmon with Veggies', calories: 520, protein: 42, carbs: 28, fats: 26, fiber: 7, sugar: 5, time: '19:00', type: 'dinner', quality: 'balanced', mood: 'neutral' },
  ])

  const [yesterdayMeal, setYesterdayMeal] = useState({ name: 'Grilled Chicken Salad', calories: 450, protein: 38, carbs: 22, fats: 24 })

  const [waterIntake, setWaterIntake] = useState(6) // glasses
  const waterGoal = 8
  const [searchQuery, setSearchQuery] = useState('')
  const [nutritionGoal, setNutritionGoal] = useState<'weight-loss' | 'maintain' | 'muscle-gain'>('maintain')
  const [streak, setStreak] = useState(12) // days logged
  const [showAddMealModal, setShowAddMealModal] = useState(false)
  const [showSearchModal, setShowSearchModal] = useState(false)
  const [newMeal, setNewMeal] = useState({
    name: '',
    calories: 0,
    protein: 0,
    carbs: 0,
    fats: 0,
    fiber: 0,
    sugar: 0,
    type: 'breakfast' as 'breakfast' | 'lunch' | 'dinner' | 'snack',
    mood: 'neutral' as 'happy' | 'stressed' | 'tired' | 'energetic' | 'neutral'
  })

  // Functions
  const addMeal = () => {
    if (!newMeal.name) return
    
    // Determine quality based on macros
    let quality: 'balanced' | 'high-protein' | 'high-carb' | 'high-fat' = 'balanced'
    if (newMeal.protein > newMeal.carbs && newMeal.protein > newMeal.fats) quality = 'high-protein'
    else if (newMeal.carbs > newMeal.protein && newMeal.carbs > newMeal.fats) quality = 'high-carb'
    else if (newMeal.fats > newMeal.protein && newMeal.fats > newMeal.carbs) quality = 'high-fat'

    const meal: Meal = {
      id: Date.now().toString(),
      ...newMeal,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
      quality
    }
    
    setMeals([...meals, meal])
    toast.success(`Added ${newMeal.name}!`)
    setShowAddMealModal(false)
    setNewMeal({
      name: '',
      calories: 0,
      protein: 0,
      carbs: 0,
      fats: 0,
      fiber: 0,
      sugar: 0,
      type: 'breakfast',
      mood: 'neutral'
    })
  }

  const addSuggestedMeal = (meal: typeof suggestedMeals[0]) => {
    const newMealData: Meal = {
      id: Date.now().toString(),
      name: meal.name,
      calories: meal.calories,
      protein: meal.protein,
      carbs: meal.carbs,
      fats: meal.fats,
      fiber: 5,
      sugar: 3,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
      type: 'snack',
      quality: meal.protein > 25 ? 'high-protein' : 'balanced'
    }
    setMeals([...meals, newMealData])
    toast.success(`Added ${meal.name}!`)
  }

  const deleteMeal = (id: string) => {
    setMeals(meals.filter(m => m.id !== id))
    toast.success('Meal deleted')
  }

  const addYesterdayMeal = () => {
    const meal: Meal = {
      id: Date.now().toString(),
      name: yesterdayMeal.name,
      calories: yesterdayMeal.calories,
      protein: yesterdayMeal.protein,
      carbs: yesterdayMeal.carbs,
      fats: yesterdayMeal.fats,
      fiber: 5,
      sugar: 3,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
      type: 'snack',
      quality: 'balanced',
      mood: 'neutral'
    }
    setMeals([...meals, meal])
    toast.success(`Added ${yesterdayMeal.name} from yesterday!`)
  }

  const addCommonFood = (name: string, cals: number, p: number, c: number, f: number) => {
    const meal: Meal = {
      id: Date.now().toString(),
      name,
      calories: cals,
      protein: p,
      carbs: c,
      fats: f,
      fiber: 4,
      sugar: 2,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
      type: 'snack',
      quality: p > c ? 'high-protein' : 'balanced',
      mood: 'neutral'
    }
    setMeals([...meals, meal])
    toast.success(`Quickly added ${name}!`)
  }

  const totalCalories = meals.reduce((sum, meal) => sum + meal.calories, 0)
  const totalProtein = meals.reduce((sum, meal) => sum + meal.protein, 0)
  const totalCarbs = meals.reduce((sum, meal) => sum + meal.carbs, 0)
  const totalFats = meals.reduce((sum, meal) => sum + meal.fats, 0)
  const totalFiber = meals.reduce((sum, meal) => sum + (meal.fiber || 0), 0)
  const totalSugar = meals.reduce((sum, meal) => sum + (meal.sugar || 0), 0)

  const calorieGoal = nutritionGoal === 'weight-loss' ? 1800 : nutritionGoal === 'muscle-gain' ? 2400 : 2000
  const proteinGoal = nutritionGoal === 'muscle-gain' ? 180 : 150
  const carbsGoal = nutritionGoal === 'weight-loss' ? 180 : 225
  const fatsGoal = 65
  const fiberGoal = 30
  const sugarLimit = 50

  // Smart Insights
  const proteinProgress = (totalProtein / proteinGoal) * 100
  const carbsProgress = (totalCarbs / carbsGoal) * 100
  const fatsProgress = (totalFats / fatsGoal) * 100
  const calorieProgress = (totalCalories / calorieGoal) * 100

  const insights: Array<{ type: 'success' | 'warning' | 'tip' | 'alert', text: string }> = []
  
  if (proteinProgress >= 100) {
    insights.push({ type: 'success', text: "Great protein intake! You've hit your target." })
  } else if (proteinProgress < 70) {
    insights.push({ type: 'warning', text: 'Try adding more protein. Consider lean meats, eggs, or legumes.' })
  }
  
  if (totalFiber < fiberGoal * 0.7) {
    insights.push({ type: 'tip', text: 'Low fiber intake. Add more vegetables, fruits, or whole grains.' })
  }
  
  if (totalSugar > sugarLimit) {
    insights.push({ type: 'alert', text: 'High sugar intake. Try reducing sweetened foods.' })
  }
  
  if (calorieProgress > 110) {
    insights.push({ type: 'alert', text: "You've exceeded your calorie goal. Consider lighter meals." })
  } else if (calorieProgress >= 90 && calorieProgress <= 110) {
    insights.push({ type: 'success', text: 'Perfect calorie balance! Keep it up.' })
  }

  // Meal Timing Analysis
  const mealTimes = meals.map(m => {
    const [hours, minutes] = m.time.split(':')
    return parseInt(hours) * 60 + parseInt(minutes)
  }).sort((a, b) => a - b)
  
  const eatingWindow = mealTimes.length > 0 ? (mealTimes[mealTimes.length - 1] - mealTimes[0]) / 60 : 0
  const lastMealTime = mealTimes.length > 0 ? mealTimes[mealTimes.length - 1] / 60 : 0
  const lateNightEating = lastMealTime > 21 // after 9 PM

  // What's Missing Today?
  const missingNutrients: string[] = []
  if (totalProtein < proteinGoal * 0.7) missingNutrients.push('Protein')
  if (totalFiber < fiberGoal * 0.6) missingNutrients.push('Fiber')
  if (totalCarbs < carbsGoal * 0.6) missingNutrients.push('Carbs')
  if (waterIntake < 6) missingNutrients.push('Hydration')
  
  const suggestedFoods: string[] = []
  if (missingNutrients.includes('Protein')) suggestedFoods.push('chicken', 'eggs', 'tofu')
  if (missingNutrients.includes('Fiber')) suggestedFoods.push('oats', 'spinach', 'beans')
  if (missingNutrients.includes('Carbs')) suggestedFoods.push('rice', 'quinoa', 'sweet potato')
  if (missingNutrients.includes('Hydration')) suggestedFoods.push('water', 'herbal tea')

  // Weekly Nutrition Score (0-10)
  let nutritionScore = 10
  if (proteinProgress < 80) nutritionScore -= 1.5
  if (carbsProgress < 70 || carbsProgress > 130) nutritionScore -= 1
  if (totalFiber < fiberGoal * 0.7) nutritionScore -= 1.5
  if (totalSugar > sugarLimit) nutritionScore -= 2
  if (calorieProgress < 80 || calorieProgress > 120) nutritionScore -= 1
  if (waterIntake < 6) nutritionScore -= 1
  if (lateNightEating) nutritionScore -= 0.5
  nutritionScore = Math.max(0, Math.min(10, nutritionScore))

  // Smart Coach Messages
  const coachMessages: string[] = []
  if (totalProtein < proteinGoal * 0.7 && meals.filter(m => m.type === 'dinner').length > 0) {
    coachMessages.push('Protein intake is consistently low at dinner. Try adding lean protein.')
  }
  if (nutritionScore >= 8.5) {
    coachMessages.push('Outstanding nutrition today! Keep this consistency up! 🌟')
  }
  if (eatingWindow > 14) {
    coachMessages.push('Your eating window is quite long. Consider eating within 12 hours for better digestion.')
  }
  if (meals.filter(m => m.quality === 'balanced').length >= 2) {
    coachMessages.push('Great balance in your meals today — excellent choices!')
  }
  if (totalFiber >= fiberGoal * 0.8) {
    coachMessages.push('Fantastic fiber intake! Your gut health will thank you.')
  }

  // Emotional Eating Detection
  const stressedMeals = meals.filter(m => m.mood === 'stressed').length
  if (stressedMeals >= 2) {
    insights.push({ type: 'tip', text: 'Multiple meals logged while stressed. Consider mindful eating or stress management techniques.' })
  }

  // Meal Quality Badges
  const qualityIcons = {
    'balanced': { icon: CheckCircle2, label: 'Balanced Meal', color: 'from-green-500 to-emerald-500' },
    'high-protein': { icon: Zap, label: 'High Protein', color: 'from-blue-500 to-indigo-500' },
    'high-carb': { icon: Flame, label: 'High Carb', color: 'from-orange-500 to-red-500' },
    'high-fat': { icon: AlertCircle, label: 'High Fat', color: 'from-amber-500 to-yellow-500' },
  }

  // Suggested Meals (based on remaining macros)
  const remainingCalories = calorieGoal - totalCalories
  const remainingProtein = proteinGoal - totalProtein
  const remainingCarbs = carbsGoal - totalCarbs

  const suggestedMeals = [
    { name: 'Greek Yogurt with Nuts', calories: 280, protein: 20, carbs: 18, fats: 12, reason: 'High protein snack' },
    { name: 'Quinoa Bowl with Chicken', calories: 420, protein: 35, carbs: 45, fats: 12, reason: 'Balanced macros' },
    { name: 'Protein Shake', calories: 200, protein: 25, carbs: 15, fats: 5, reason: 'Quick protein boost' },
  ].filter(meal => meal.calories <= remainingCalories + 100)

  // Achievements
  const achievements = [
    { id: 1, name: 'Week Warrior', desc: '7 days logged', unlocked: streak >= 7, icon: Trophy },
    { id: 2, name: 'Hydration Hero', desc: '8 glasses daily', unlocked: waterIntake >= 8, icon: Droplet },
    { id: 3, name: 'Protein Pro', desc: 'Hit protein goal', unlocked: proteinProgress >= 100, icon: Zap },
    { id: 4, name: 'Balanced Master', desc: '5 balanced meals', unlocked: meals.filter(m => m.quality === 'balanced').length >= 3, icon: Star },
  ]

  const macroData = [
    { name: 'Protein', value: totalProtein, color: '#3b82f6' },
    { name: 'Carbs', value: totalCarbs, color: '#10b981' },
    { name: 'Fats', value: totalFats, color: '#f59e0b' },
  ]

  // Progress Rings Data
  const progressRings = [
    { name: 'Calories', value: Math.min(calorieProgress, 100), fill: '#10b981' },
    { name: 'Protein', value: Math.min(proteinProgress, 100), fill: '#3b82f6' },
    { name: 'Carbs', value: Math.min(carbsProgress, 100), fill: '#10b981' },
    { name: 'Fats', value: Math.min(fatsProgress, 100), fill: '#f59e0b' },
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
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 p-4 md:p-6 pb-24 md:pb-6 space-y-6 md:space-y-8">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-emerald-500/20 to-transparent rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 left-1/4 w-[800px] h-[800px] bg-gradient-to-tl from-amber-500/20 to-transparent rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="relative z-10 space-y-6">
        {/* Header with Streak & Goal Selector */}
        <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-2xl border border-white/10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-black text-white mb-2">Nutrition Tracker 🍎</h1>
              <p className="text-emerald-100 text-base md:text-lg">Fuel your body right</p>
              <div className="flex items-center space-x-2 mt-2">
                <Flame className="w-5 h-5 text-orange-300" />
                <span className="text-white font-bold">{streak} Day Streak</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <select 
                value={nutritionGoal}
                onChange={(e) => setNutritionGoal(e.target.value as any)}
                className="px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white font-semibold backdrop-blur-sm"
              >
                <option value="weight-loss">Weight Loss</option>
                <option value="maintain">Maintain</option>
                <option value="muscle-gain">Muscle Gain</option>
              </select>
              <button 
                onClick={() => setShowAddMealModal(true)}
                className="px-6 md:px-8 py-3 md:py-4 bg-white text-emerald-600 font-bold rounded-xl md:rounded-2xl hover:shadow-lg transform hover:scale-110 transition-all duration-300 flex items-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Log Meal</span>
              </button>
            </div>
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

        {/* Smart Insights & Recommendations */}
        {insights.length > 0 && (
          <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 backdrop-blur-xl rounded-2xl md:rounded-3xl p-6 md:p-8 border border-indigo-500/30">
            <div className="flex items-center space-x-2 mb-4">
              <Lightbulb className="w-7 h-7 text-indigo-400" />
              <h2 className="text-2xl md:text-3xl font-black text-white">Smart Insights</h2>
            </div>
            <div className="space-y-3">
              {insights.map((insight, idx) => {
                const icons = {
                  success: { icon: ThumbsUp, color: 'from-green-500 to-emerald-500' },
                  warning: { icon: AlertCircle, color: 'from-yellow-500 to-amber-500' },
                  tip: { icon: Lightbulb, color: 'from-blue-500 to-indigo-500' },
                  alert: { icon: AlertCircle, color: 'from-red-500 to-orange-500' },
                }
                const InsightIcon = icons[insight.type].icon
                return (
                  <div key={idx} className={`bg-gradient-to-r ${icons[insight.type].color} bg-opacity-10 border border-opacity-30 rounded-xl p-4 flex items-center space-x-3`}>
                    <InsightIcon className="w-6 h-6 text-white flex-shrink-0" />
                    <p className="text-white font-medium text-sm md:text-base">{insight.text}</p>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Weekly Nutrition Score & Coach Messages */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Nutrition Score */}
          <div className="bg-gradient-to-br from-purple-500/20 via-fuchsia-500/20 to-pink-500/20 backdrop-blur-xl rounded-2xl md:rounded-3xl p-6 md:p-8 border-2 border-fuchsia-400/40">
            <div className="text-center">
              <h3 className="text-xl font-black text-white mb-4 flex items-center justify-center space-x-2">
                <Trophy className="w-6 h-6 text-yellow-400" />
                <span>Nutrition Score</span>
              </h3>
              <div className="relative inline-flex items-center justify-center">
                <svg className="w-40 h-40">
                  <circle cx="80" cy="80" r="70" stroke="#374151" strokeWidth="10" fill="none" />
                  <circle 
                    cx="80" 
                    cy="80" 
                    r="70" 
                    stroke="url(#scoreGradient)" 
                    strokeWidth="10" 
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${(nutritionScore / 10) * 439.6} 439.6`}
                    transform="rotate(-90 80 80)"
                  />
                  <defs>
                    <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#a78bfa" />
                      <stop offset="50%" stopColor="#ec4899" />
                      <stop offset="100%" stopColor="#f59e0b" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute">
                  <div className="text-5xl font-black bg-gradient-to-r from-purple-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent">
                    {nutritionScore.toFixed(1)}
                  </div>
                  <div className="text-sm text-gray-400 font-bold">/ 10</div>
                </div>
              </div>
              <div className="mt-4 space-y-2 text-sm text-gray-300">
                <div className="flex items-center justify-between px-4">
                  <span>Balance</span>
                  <span className="text-fuchsia-300 font-bold">{nutritionScore >= 8 ? '✓ Good' : nutritionScore >= 6 ? '△ Fair' : '✗ Needs Work'}</span>
                </div>
                <div className="flex items-center justify-between px-4">
                  <span>Consistency</span>
                  <span className="text-fuchsia-300 font-bold">{streak >= 7 ? '✓ Excellent' : streak >= 3 ? '△ Good' : '✗ Build It'}</span>
                </div>
                <div className="flex items-center justify-between px-4">
                  <span>Variety</span>
                  <span className="text-fuchsia-300 font-bold">{meals.length >= 3 ? '✓ Great' : '△ Add More'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* AI Coach Messages */}
          <div className="bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-indigo-500/10 backdrop-blur-xl rounded-2xl md:rounded-3xl p-6 md:p-8 border border-cyan-500/30">
            <div className="flex items-center space-x-2 mb-4">
              <Zap className="w-6 h-6 text-cyan-400" />
              <h3 className="text-xl font-black text-white">AI Coach</h3>
            </div>
            <div className="space-y-3">
              {coachMessages.length > 0 ? coachMessages.map((msg, idx) => (
                <div key={idx} className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
                  <p className="text-gray-200 text-sm leading-relaxed">{msg}</p>
                </div>
              )) : (
                <div className="text-center py-8">
                  <Zap className="w-12 h-12 mx-auto text-gray-600 mb-3" />
                  <p className="text-gray-400 text-sm">Keep logging meals to get personalized insights!</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* What's Missing Today? */}
        {missingNutrients.length > 0 && (
          <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 backdrop-blur-xl rounded-2xl md:rounded-3xl p-6 md:p-8 border border-orange-500/30">
            <div className="flex items-center space-x-2 mb-4">
              <AlertCircle className="w-7 h-7 text-orange-400" />
              <h2 className="text-2xl md:text-3xl font-black text-white">What's Missing Today?</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-orange-300 font-bold mb-3">You are low on:</p>
                <ul className="space-y-2">
                  {missingNutrients.map((nutrient, idx) => (
                    <li key={idx} className="flex items-center space-x-2 text-white">
                      <span className="w-2 h-2 bg-orange-400 rounded-full"></span>
                      <span>{nutrient}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-emerald-300 font-bold mb-3 flex items-center space-x-2">
                  <ChevronRight className="w-5 h-5" />
                  <span>Suggested foods:</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {suggestedFoods.map((food, idx) => (
                    <span key={idx} className="px-3 py-1 bg-emerald-500/20 border border-emerald-500/40 rounded-full text-emerald-300 text-sm font-medium">
                      {food}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Meal Timing & Eating Window */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl md:rounded-3xl p-6 md:p-8 border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl md:text-3xl font-black text-white flex items-center space-x-2">
              <Calendar className="w-7 h-7 text-violet-400" />
              <span>Meal Timing</span>
            </h2>
            <div className="text-right">
              <div className="text-3xl font-black bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-transparent">
                {eatingWindow.toFixed(1)}h
              </div>
              <div className="text-xs text-gray-400 font-bold">Eating Window</div>
            </div>
          </div>
          
          <div className="relative h-24 bg-slate-800/50 rounded-xl mb-4 overflow-hidden">
            {/* Timeline markers */}
            <div className="absolute inset-0 flex items-center justify-between px-2 text-xs text-gray-500">
              {['6am', '9am', '12pm', '3pm', '6pm', '9pm', '12am'].map((time, idx) => (
                <span key={idx}>{time}</span>
              ))}
            </div>
            
            {/* Meal dots */}
            <div className="absolute inset-0 flex items-center">
              {meals.map((meal, idx) => {
                const [hours, minutes] = meal.time.split(':')
                const position = ((parseInt(hours) - 6 + (parseInt(minutes) / 60)) / 18) * 100
                return (
                  <div
                    key={idx}
                    className="absolute w-3 h-3 bg-gradient-to-r from-violet-400 to-fuchsia-400 rounded-full"
                    style={{ left: `${Math.max(0, Math.min(100, position))}%` }}
                    title={`${meal.name} at ${meal.time}`}
                  />
                )
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
            <div className="bg-slate-800/50 rounded-xl p-3">
              <div className="text-gray-400 mb-1">First Meal</div>
              <div className="text-white font-bold">{meals.length > 0 ? meals[0].time : '--:--'}</div>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-3">
              <div className="text-gray-400 mb-1">Last Meal</div>
              <div className="text-white font-bold">{meals.length > 0 ? meals[meals.length - 1].time : '--:--'}</div>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-3">
              <div className="text-gray-400 mb-1">Status</div>
              <div className={`font-bold ${lateNightEating ? 'text-orange-400' : eatingWindow <= 12 ? 'text-green-400' : 'text-yellow-400'}`}>
                {lateNightEating ? '⚠️ Late eating' : eatingWindow <= 12 ? '✓ Good window' : '△ Long window'}
              </div>
            </div>
          </div>
        </div>

        {/* Remaining Calories Planner */}
        <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 backdrop-blur-xl rounded-2xl md:rounded-3xl p-6 md:p-8 border border-emerald-500/30">
          <h2 className="text-2xl md:text-3xl font-black text-white mb-6 flex items-center space-x-2">
            <Target className="w-7 h-7 text-emerald-400" />
            <span>Remaining Today</span>
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
              <div className="text-gray-400 text-sm mb-1">Calories</div>
              <div className="text-2xl font-black text-emerald-300">{Math.max(0, remainingCalories)}</div>
              <div className="text-xs text-gray-500">kcal left</div>
            </div>
            <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
              <div className="text-gray-400 text-sm mb-1">Protein</div>
              <div className="text-2xl font-black text-blue-300">{Math.max(0, remainingProtein)}g</div>
              <div className="text-xs text-gray-500">left</div>
            </div>
            <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
              <div className="text-gray-400 text-sm mb-1">Carbs</div>
              <div className="text-2xl font-black text-green-300">{Math.max(0, remainingCarbs)}g</div>
              <div className="text-xs text-gray-500">left</div>
            </div>
            <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
              <div className="text-gray-400 text-sm mb-1">Fats</div>
              <div className="text-2xl font-black text-amber-300">{Math.max(0, fatsGoal - totalFats)}g</div>
              <div className="text-xs text-gray-500">left</div>
            </div>
          </div>

          {remainingCalories > 100 && (
            <div className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-xl p-4 border border-emerald-500/30">
              <p className="text-emerald-300 font-bold mb-2">💡 Best option for next meal:</p>
              <p className="text-white">
                {remainingProtein > 30 ? 'High-protein meal' : remainingCarbs > 40 ? 'Carb-focused meal' : 'Balanced light meal'} 
                {' '}- You have {Math.max(0, remainingCalories)} kcal to work with
              </p>
            </div>
          )}
        </div>

        {/* Quick Add Shortcuts */}
        <div className="bg-gradient-to-br from-violet-500/10 to-purple-500/10 backdrop-blur-xl rounded-2xl md:rounded-3xl p-6 md:p-8 border border-violet-500/30">
          <h2 className="text-2xl md:text-3xl font-black text-white mb-6 flex items-center space-x-2">
            <Zap className="w-7 h-7 text-violet-400" />
            <span>Quick Add</span>
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <button
              onClick={addYesterdayMeal}
              className="group relative bg-gradient-to-r from-blue-500/20 to-indigo-500/20 hover:from-blue-500/30 hover:to-indigo-500/30 border border-blue-500/30 rounded-xl p-4 transition-all transform hover:scale-105"
            >
              <Calendar className="w-8 h-8 text-blue-400 mb-2 mx-auto" />
              <div className="text-white font-bold text-sm">Yesterday's Meal</div>
              <div className="text-xs text-gray-400 mt-1">{yesterdayMeal.name}</div>
            </button>

            <button
              onClick={() => addCommonFood('Banana', 105, 1, 27, 0)}
              className="group relative bg-gradient-to-r from-yellow-500/20 to-amber-500/20 hover:from-yellow-500/30 hover:to-amber-500/30 border border-yellow-500/30 rounded-xl p-4 transition-all transform hover:scale-105"
            >
              <Apple className="w-8 h-8 text-yellow-400 mb-2 mx-auto" />
              <div className="text-white font-bold text-sm">Banana</div>
              <div className="text-xs text-gray-400 mt-1">105 kcal snack</div>
            </button>

            <button
              onClick={() => addCommonFood('Almonds (1oz)', 160, 6, 6, 14)}
              className="group relative bg-gradient-to-r from-orange-500/20 to-red-500/20 hover:from-orange-500/30 hover:to-red-500/30 border border-orange-500/30 rounded-xl p-4 transition-all transform hover:scale-105"
            >
              <Coffee className="w-8 h-8 text-orange-400 mb-2 mx-auto" />
              <div className="text-white font-bold text-sm">Almonds</div>
              <div className="text-xs text-gray-400 mt-1">160 kcal snack</div>
            </button>

            <button
              onClick={() => addCommonFood('Protein Shake', 200, 25, 15, 5)}
              className="group relative bg-gradient-to-r from-cyan-500/20 to-blue-500/20 hover:from-cyan-500/30 hover:to-blue-500/30 border border-cyan-500/30 rounded-xl p-4 transition-all transform hover:scale-105"
            >
              <Droplet className="w-8 h-8 text-cyan-400 mb-2 mx-auto" />
              <div className="text-white font-bold text-sm">Protein Shake</div>
              <div className="text-xs text-gray-400 mt-1">200 kcal drink</div>
            </button>
          </div>
        </div>

        {/* Micronutrients & Hydration */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Micronutrients */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl md:rounded-3xl p-6 md:p-8 border border-white/10">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-6">Micronutrients</h2>
            <div className="space-y-4">
              {/* Fiber */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-300 font-semibold">Fiber</span>
                  <span className="text-emerald-400 font-bold">{totalFiber}g / {fiberGoal}g</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-3">
                  <div className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full transition-all" style={{width: `${Math.min((totalFiber/fiberGoal)*100, 100)}%`}}></div>
                </div>
              </div>
              {/* Sugar */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-300 font-semibold">Sugar</span>
                  <span className={`font-bold ${totalSugar > sugarLimit ? 'text-red-400' : 'text-amber-400'}`}>{totalSugar}g / {sugarLimit}g</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-3">
                  <div className={`h-full bg-gradient-to-r ${totalSugar > sugarLimit ? 'from-red-400 to-orange-500' : 'from-amber-400 to-yellow-500'} rounded-full transition-all`} style={{width: `${Math.min((totalSugar/sugarLimit)*100, 100)}%`}}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Hydration Tracker */}
          <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-xl rounded-2xl md:rounded-3xl p-6 md:p-8 border border-cyan-500/30">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                <Droplet className="w-7 h-7 text-cyan-400" />
                <h2 className="text-2xl md:text-3xl font-black text-white">Hydration</h2>
              </div>
              <span className="text-2xl font-bold text-cyan-400">{waterIntake} / {waterGoal}</span>
            </div>
            <div className="grid grid-cols-4 gap-2 mb-4">
              {[...Array(waterGoal)].map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setWaterIntake(idx + 1)}
                  className={`aspect-square rounded-xl flex items-center justify-center transition-all ${
                    idx < waterIntake 
                      ? 'bg-gradient-to-br from-cyan-400 to-blue-500 scale-110' 
                      : 'bg-slate-800/50 hover:bg-slate-700'
                  }`}
                >
                  <Droplet className={`w-6 h-6 ${idx < waterIntake ? 'text-white' : 'text-gray-600'}`} />
                </button>
              ))}
            </div>
            <p className="text-gray-400 text-sm text-center">
              {waterIntake >= waterGoal ? '🎉 Daily goal achieved!' : `${waterGoal - waterIntake} more glass${waterGoal - waterIntake !== 1 ? 'es' : ''} to go`}
            </p>
          </div>
        </div>

        {/* Achievements & Gamification */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl md:rounded-3xl p-6 md:p-8 border border-white/10">
          <div className="flex items-center space-x-2 mb-6">
            <Trophy className="w-7 h-7 text-amber-400" />
            <h2 className="text-2xl md:text-3xl font-black text-white">Achievements</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {achievements.map((achievement) => {
              const Icon = achievement.icon
              return (
                <div 
                  key={achievement.id}
                  className={`rounded-xl p-4 text-center transition-all ${
                    achievement.unlocked 
                      ? 'bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/30' 
                      : 'bg-slate-800/30 border border-slate-700 opacity-50'
                  }`}
                >
                  <Icon className={`w-10 h-10 mx-auto mb-2 ${achievement.unlocked ? 'text-amber-400' : 'text-gray-600'}`} />
                  <h3 className="text-white font-bold text-sm mb-1">{achievement.name}</h3>
                  <p className="text-gray-400 text-xs">{achievement.desc}</p>
                  {achievement.unlocked && <Star className="w-4 h-4 text-amber-400 mx-auto mt-2" />}
                </div>
              )
            })}
          </div>
        </div>

        {/* Meal Planning & Suggestions */}
        {suggestedMeals.length > 0 && (
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl md:rounded-3xl p-6 md:p-8 border border-white/10">
            <div className="flex items-center space-x-2 mb-6">
              <Target className="w-7 h-7 text-purple-400" />
              <h2 className="text-2xl md:text-3xl font-black text-white">Suggested Meals</h2>
            </div>
            <p className="text-gray-400 mb-4">Based on your remaining macros ({remainingCalories} kcal, {remainingProtein}g protein)</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {suggestedMeals.map((meal, idx) => (
                <div key={idx} className="bg-gradient-to-br from-purple-500/10 to-indigo-500/10 border border-purple-500/20 rounded-xl p-4 hover:scale-105 transition-all cursor-pointer">
                  <h3 className="text-lg font-bold text-white mb-2">{meal.name}</h3>
                  <p className="text-sm text-purple-400 mb-3">{meal.reason}</p>
                  <div className="flex items-center justify-between text-xs text-gray-300">
                    <span>{meal.calories} cal</span>
                    <span>{meal.protein}g protein</span>
                  </div>
                  <button 
                    onClick={() => addSuggestedMeal(meal)}
                    className="w-full mt-3 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-lg hover:shadow-lg transition-all flex items-center justify-center space-x-1 text-sm active:scale-95"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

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
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl md:rounded-3xl p-6 md:p-8 border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl md:text-3xl font-black text-white">Today's Meals</h2>
            <button 
              onClick={() => setShowAddMealModal(true)}
              className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold rounded-lg hover:shadow-lg transition-all flex items-center space-x-2 text-sm"
            >
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline">Search Food</span>
            </button>
          </div>
          <div className="space-y-4">
            {meals.map((meal) => {
              const mealType = mealTypes.find(m => m.type === meal.type)!
              const Icon = mealType.icon
              const qualityBadge = qualityIcons[meal.quality]
              const QualityIcon = qualityBadge.icon
              return (
                <div key={meal.id} className={`bg-gradient-to-r ${mealType.color} bg-opacity-10 border-2 border-opacity-30 rounded-2xl p-4 md:p-6 transform hover:scale-105 transition-all duration-300 relative`}>
                  {/* Quality Badge */}
                  <div className={`absolute top-3 right-3 bg-gradient-to-r ${qualityBadge.color} rounded-lg px-3 py-1 flex items-center space-x-1`}>
                    <QualityIcon className="w-4 h-4 text-white" />
                    <span className="text-white text-xs font-bold hidden md:inline">{qualityBadge.label}</span>
                  </div>

                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex items-center space-x-4 flex-1">
                      <div className={`w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br ${mealType.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                        <Icon className="w-6 h-6 md:w-8 md:h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg md:text-xl font-bold text-white">{meal.name}</h3>
                        <p className="text-gray-400 text-sm flex items-center space-x-2">
                          <span>{mealType.label} • {meal.time}</span>
                          {meal.mood && (
                            <span className="ml-2">
                              {meal.mood === 'happy' && '😊'}
                              {meal.mood === 'stressed' && '😰'}
                              {meal.mood === 'tired' && '😴'}
                              {meal.mood === 'energetic' && '⚡'}
                              {meal.mood === 'neutral' && '😐'}
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-3 md:flex md:items-center md:space-x-6">
                      <div className="text-center">
                        <div className="text-xl md:text-2xl font-black text-white">{meal.calories}</div>
                        <div className="text-xs text-gray-400">cal</div>
                      </div>
                      <div className="text-center">
                        <div className="text-base md:text-lg font-bold text-blue-400">{meal.protein}g</div>
                        <div className="text-xs text-gray-400">protein</div>
                      </div>
                      <div className="text-center">
                        <div className="text-base md:text-lg font-bold text-emerald-400">{meal.carbs}g</div>
                        <div className="text-xs text-gray-400">carbs</div>
                      </div>
                      <div className="text-center">
                        <div className="text-base md:text-lg font-bold text-amber-400">{meal.fats}g</div>
                        <div className="text-xs text-gray-400">fats</div>
                      </div>
                    </div>
                    <button
                      onClick={() => deleteMeal(meal.id)}
                      className="ml-auto md:ml-4 px-3 py-2 bg-red-500/20 border border-red-500/30 text-red-400 rounded-lg hover:bg-red-500/30 transition-all flex items-center space-x-1 text-sm"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span className="hidden sm:inline">Delete</span>
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Add Meal Modal */}
      {showAddMealModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={() => setShowAddMealModal(false)}>
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-3xl p-6 md:p-8 border border-white/10 max-w-md w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl md:text-3xl font-black text-white">Add Meal</h2>
              <button onClick={() => setShowAddMealModal(false)} className="p-2 hover:bg-white/10 rounded-lg transition-all">
                <X className="w-6 h-6 text-gray-400" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-gray-300 text-sm font-semibold mb-2 block">Meal Name</label>
                <input
                  type="text"
                  value={newMeal.name}
                  onChange={(e) => setNewMeal({...newMeal, name: e.target.value})}
                  placeholder="e.g., Chicken Salad"
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition-all"
                />
              </div>

              <div>
                <label className="text-gray-300 text-sm font-semibold mb-2 block">Meal Type</label>
                <select
                  value={newMeal.type}
                  onChange={(e) => setNewMeal({...newMeal, type: e.target.value as any})}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-emerald-500 transition-all"
                >
                  <option value="breakfast">Breakfast</option>
                  <option value="lunch">Lunch</option>
                  <option value="dinner">Dinner</option>
                  <option value="snack">Snack</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-300 text-sm font-semibold mb-2 block">Calories</label>
                  <input
                    type="number"
                    value={newMeal.calories || ''}
                    onChange={(e) => setNewMeal({...newMeal, calories: Number(e.target.value)})}
                    placeholder="0"
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition-all"
                  />
                </div>
                <div>
                  <label className="text-gray-300 text-sm font-semibold mb-2 block">Protein (g)</label>
                  <input
                    type="number"
                    value={newMeal.protein || ''}
                    onChange={(e) => setNewMeal({...newMeal, protein: Number(e.target.value)})}
                    placeholder="0"
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-300 text-sm font-semibold mb-2 block">Carbs (g)</label>
                  <input
                    type="number"
                    value={newMeal.carbs || ''}
                    onChange={(e) => setNewMeal({...newMeal, carbs: Number(e.target.value)})}
                    placeholder="0"
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition-all"
                  />
                </div>
                <div>
                  <label className="text-gray-300 text-sm font-semibold mb-2 block">Fats (g)</label>
                  <input
                    type="number"
                    value={newMeal.fats || ''}
                    onChange={(e) => setNewMeal({...newMeal, fats: Number(e.target.value)})}
                    placeholder="0"
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-300 text-sm font-semibold mb-2 block">Fiber (g)</label>
                  <input
                    type="number"
                    value={newMeal.fiber || ''}
                    onChange={(e) => setNewMeal({...newMeal, fiber: Number(e.target.value)})}
                    placeholder="0"
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition-all"
                  />
                </div>
                <div>
                  <label className="text-gray-300 text-sm font-semibold mb-2 block">Sugar (g)</label>
                  <input
                    type="number"
                    value={newMeal.sugar || ''}
                    onChange={(e) => setNewMeal({...newMeal, sugar: Number(e.target.value)})}
                    placeholder="0"
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="text-gray-300 text-sm font-semibold mb-2 block">How are you feeling?</label>
                <div className="grid grid-cols-5 gap-2">
                  {[
                    { value: 'happy', emoji: '😊', label: 'Happy' },
                    { value: 'stressed', emoji: '😰', label: 'Stressed' },
                    { value: 'tired', emoji: '😴', label: 'Tired' },
                    { value: 'energetic', emoji: '⚡', label: 'Energetic' },
                    { value: 'neutral', emoji: '😐', label: 'Neutral' }
                  ].map((mood) => (
                    <button
                      key={mood.value}
                      type="button"
                      onClick={() => setNewMeal({...newMeal, mood: mood.value as any})}
                      className={`p-3 rounded-xl border-2 transition-all ${
                        newMeal.mood === mood.value 
                          ? 'border-emerald-500 bg-emerald-500/20' 
                          : 'border-slate-700 bg-slate-800 hover:border-slate-600'
                      }`}
                    >
                      <div className="text-2xl mb-1">{mood.emoji}</div>
                      <div className="text-xs text-gray-400">{mood.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowAddMealModal(false)}
                  className="flex-1 px-6 py-3 bg-slate-800 border border-slate-700 text-white font-bold rounded-xl hover:bg-slate-700 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={addMeal}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold rounded-xl hover:shadow-lg transition-all"
                >
                  Add Meal
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
