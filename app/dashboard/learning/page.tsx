'use client'

import { useState } from 'react'
import { BookOpen, Award, Target, TrendingUp, Clock, CheckCircle, BookMarked, GraduationCap, Lightbulb, Star } from 'lucide-react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface Course {
  id: string
  title: string
  platform: string
  progress: number
  totalHours: number
  completedHours: number
  category: string
  deadline?: string
}

interface Skill {
  name: string
  level: number
  maxLevel: number
  hoursSpent: number
}

export default function LearningPage() {
  const [courses] = useState<Course[]>([
    { id: '1', title: 'Advanced React & TypeScript', platform: 'Udemy', progress: 68, totalHours: 40, completedHours: 27, category: 'Development', deadline: '2026-02-15' },
    { id: '2', title: 'Data Science Fundamentals', platform: 'Coursera', progress: 45, totalHours: 30, completedHours: 13.5, category: 'Data Science' },
    { id: '3', title: 'UI/UX Design Masterclass', platform: 'Skillshare', progress: 82, totalHours: 20, completedHours: 16.4, category: 'Design' },
    { id: '4', title: 'Machine Learning A-Z', platform: 'Udemy', progress: 23, totalHours: 50, completedHours: 11.5, category: 'AI/ML', deadline: '2026-03-01' },
  ])

  const [skills] = useState<Skill[]>([
    { name: 'JavaScript', level: 85, maxLevel: 100, hoursSpent: 520 },
    { name: 'Python', level: 72, maxLevel: 100, hoursSpent: 380 },
    { name: 'UI/UX Design', level: 68, maxLevel: 100, hoursSpent: 290 },
    { name: 'Data Analysis', level: 55, maxLevel: 100, hoursSpent: 180 },
    { name: 'Machine Learning', level: 40, maxLevel: 100, hoursSpent: 120 },
  ])

  const weeklyProgress = [
    { week: 'Week 1', hours: 12, courses: 3 },
    { week: 'Week 2', hours: 15, courses: 4 },
    { week: 'Week 3', hours: 9, courses: 2 },
    { week: 'Week 4', hours: 18, courses: 5 },
  ]

  const learningStats = {
    totalCourses: 12,
    completedCourses: 4,
    inProgressCourses: 4,
    totalHoursLearned: 1490,
    certificatesEarned: 8,
    currentStreak: 15,
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 p-4 md:p-6 space-y-6 md:space-y-8">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-indigo-500/20 to-transparent rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 right-1/4 w-[800px] h-[800px] bg-gradient-to-tl from-purple-500/20 to-transparent rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="relative z-10 space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600 rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-2xl border border-white/10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-2">Learning & Skills 🎓</h1>
              <p className="text-indigo-100 text-sm md:text-base lg:text-lg">Expand knowledge, master skills, earn certifications</p>
            </div>
            <div className="text-right">
              <div className="text-5xl font-black text-white">{learningStats.currentStreak}</div>
              <div className="text-indigo-200 font-bold">Day Streak 🔥</div>
            </div>
          </div>
        </div>

        {/* Learning Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 backdrop-blur-xl rounded-2xl p-6 border border-blue-500/30">
            <BookOpen className="w-10 h-10 text-blue-400 mb-4" />
            <div className="text-sm text-gray-400 mb-2">Active Courses</div>
            <div className="text-4xl font-black text-white mb-2">{learningStats.inProgressCourses}</div>
            <div className="text-blue-400 font-bold">of {learningStats.totalCourses} total</div>
          </div>

          <div className="bg-gradient-to-br from-purple-500/10 to-fuchsia-500/10 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/30">
            <Clock className="w-10 h-10 text-purple-400 mb-4" />
            <div className="text-sm text-gray-400 mb-2">Learning Hours</div>
            <div className="text-4xl font-black text-white mb-2">{learningStats.totalHoursLearned}</div>
            <div className="text-purple-400 font-bold">Total hours invested</div>
          </div>

          <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 backdrop-blur-xl rounded-2xl p-6 border border-amber-500/30">
            <Award className="w-10 h-10 text-amber-400 mb-4" />
            <div className="text-sm text-gray-400 mb-2">Certificates</div>
            <div className="text-4xl font-black text-white mb-2">{learningStats.certificatesEarned}</div>
            <div className="text-amber-400 font-bold">Achievements earned</div>
          </div>
        </div>

        {/* Active Courses */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
          <h2 className="text-3xl font-black text-white mb-6">Active Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {courses.map((course) => (
              <div key={course.id} className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-2xl p-6 border border-indigo-500/20 transform hover:scale-105 transition-all duration-300">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <BookMarked className="w-8 h-8 text-indigo-400" />
                    <div>
                      <h3 className="text-xl font-bold text-white">{course.title}</h3>
                      <p className="text-gray-400">{course.platform} • {course.category}</p>
                    </div>
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">Progress</span>
                    <span className="text-indigo-400 font-bold">{course.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-3">
                    <div 
                      className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
                      style={{width: `${course.progress}%`}}
                    ></div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="text-gray-400">
                    {course.completedHours}h of {course.totalHours}h
                  </div>
                  {course.deadline && (
                    <div className="text-amber-400 font-bold">
                      Due: {course.deadline}
                    </div>
                  )}
                </div>

                <button className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                  Continue Learning
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Progress */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
          <h2 className="text-3xl font-black text-white mb-6">Skills Mastery</h2>
          <div className="space-y-6">
            {skills.map((skill, index) => (
              <div key={index} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Lightbulb className="w-6 h-6 text-amber-400" />
                    <h3 className="text-xl font-bold text-white">{skill.name}</h3>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-black text-indigo-400">{skill.level}%</div>
                    <div className="text-sm text-gray-400">{skill.hoursSpent}h practiced</div>
                  </div>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-4">
                  <div 
                    className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-fuchsia-500 rounded-full transition-all duration-500 flex items-center justify-end pr-3"
                    style={{width: `${skill.level}%`}}
                  >
                    {skill.level >= 70 && <Star className="w-4 h-4 text-white" />}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Weekly Hours */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-6">Weekly Learning Hours</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={weeklyProgress}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="week" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px' }} />
                <Bar dataKey="hours" fill="url(#colorHours)" radius={[8, 8, 0, 0]} />
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity={1} />
                    <stop offset="100%" stopColor="#a855f7" stopOpacity={1} />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Certifications */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-6">Recent Certifications</h2>
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-xl p-4 border border-amber-500/30 flex items-center space-x-4">
                <GraduationCap className="w-10 h-10 text-amber-400" />
                <div>
                  <h3 className="text-lg font-bold text-white">React Developer</h3>
                  <p className="text-gray-400 text-sm">Udemy • Dec 2025</p>
                </div>
              </div>
              <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-xl p-4 border border-blue-500/30 flex items-center space-x-4">
                <GraduationCap className="w-10 h-10 text-blue-400" />
                <div>
                  <h3 className="text-lg font-bold text-white">Python for Data Science</h3>
                  <p className="text-gray-400 text-sm">Coursera • Nov 2025</p>
                </div>
              </div>
              <div className="bg-gradient-to-r from-purple-500/20 to-fuchsia-500/20 rounded-xl p-4 border border-purple-500/30 flex items-center space-x-4">
                <GraduationCap className="w-10 h-10 text-purple-400" />
                <div>
                  <h3 className="text-lg font-bold text-white">UX Design Principles</h3>
                  <p className="text-gray-400 text-sm">Skillshare • Oct 2025</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
