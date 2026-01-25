'use client'

import { useState, useEffect } from 'react'
import { 
  BookOpen, Plus, Trash2, TrendingUp, Clock, Sparkles, 
  Link as LinkIcon, Star, Flame, Award, CheckCircle2, Calendar,
  Code, Palette, Music, Globe, Briefcase, Target, Zap,
  Play, Pause, X, Save, FileText, Youtube, ExternalLink,
  AlertCircle, Lightbulb, ArrowLeft, Maximize2, Minimize2,
  GraduationCap, ChevronRight, Edit3, MessageSquare, Users
} from 'lucide-react'
import { 
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts'

// ==============================
// INTERFACES
// ==============================
interface Course {
  id: string
  title: string
  category: 'Tech & Coding' | 'Academics' | 'Career Skills' | 'Life Skills'
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  duration: string // e.g., "4 weeks"
  description: string
  instructor: string
  skillTags: string[]
  learningOutcomes: string[]
  progress: number // 0-100
  enrolled: boolean
  lastAccessed?: string
}

interface Lesson {
  id: string
  courseId: string
  weekNumber: number
  title: string
  type: 'Video' | 'Reading' | 'Practice' | 'Assessment'
  contentUrl?: string
  content?: string
  duration: number // minutes
  completed: boolean
  notes?: string
  confidence?: number // 1-5
}

interface CourseNote {
  id: string
  courseId: string
  lessonId: string
  content: string
  timestamp: string
  highlighted: boolean
}

interface Practice {
  id: string
  lessonId: string
  question: string
  answer?: string
  completed: boolean
}

interface StudyPlan {
  id: string
  courseId: string
  dailyGoal: number // lessons per day
  studyDays: string[] // ['Mon', 'Tue', 'Wed']
  reminderTime?: string
}

interface Skill {
  id: string
  name: string
  category: 'Coding' | 'Design' | 'Music' | 'Language' | 'Business' | 'Other'
  level: number // 1-10
  targetLevel: number
  description?: string
  totalHours?: number
  streak?: number
  lastPracticed?: string
  milestones?: SkillMilestone[]
  badges?: string[]
}

interface SkillMilestone {
  id: string
  level: number
  title: string
  description: string
  achieved: boolean
  achievedDate?: string
}

interface Badge {
  id: string
  name: string
  description: string
  icon: string
  color: string
  earned: boolean
  earnedDate?: string
  category: 'streak' | 'hours' | 'skills' | 'completion' | 'special'
}

interface LearningSession {
  id: string
  skillName: string
  duration: number // minutes
  date: string
  quality: 'Low' | 'Medium' | 'High' // focus quality
  energyBefore: number // 1-5
  energyAfter: number // 1-5
  note?: string
  completed: boolean
}

interface Resource {
  id: string
  skillName: string
  title: string
  url?: string
  type: 'Video' | 'Article' | 'Course' | 'Book' | 'Practice'
  completed: boolean
  notes?: string
}

interface LearningGoal {
  id: string
  skillName: string
  description: string
  targetDate: string
  completed: boolean
}

interface WorkSession {
  id: string
  skillName?: string
  taskName?: string
  sessionGoal: string
  startTime: string
  endTime?: string
  totalMinutes: number
  notes: string
  resourceUrl?: string
  resourceType?: 'PDF' | 'YouTube' | 'Article' | 'Doc'
  focusQuality: 'Low' | 'Medium' | 'High'
  distractions: { time: string, reason: string }[]
  completed: boolean
  confidence?: number // 1-5
  nextStep?: string
  applied: boolean
}

interface Note {
  id: string
  skillName?: string
  sessionId?: string
  content: string
  createdAt: string
  updatedAt: string
}

// ==============================
// CONFIGURATION
// ==============================
const categoryConfig = {
  Coding: { icon: Code, color: '#3b82f6', bgColor: 'bg-blue-500/20' },
  Design: { icon: Palette, color: '#ec4899', bgColor: 'bg-pink-500/20' },
  Music: { icon: Music, color: '#8b5cf6', bgColor: 'bg-purple-500/20' },
  Language: { icon: Globe, color: '#10b981', bgColor: 'bg-green-500/20' },
  Business: { icon: Briefcase, color: '#f59e0b', bgColor: 'bg-orange-500/20' },
  Other: { icon: Star, color: '#6b7280', bgColor: 'bg-gray-500/20' },
}

const courseCategoryConfig = {
  'Tech & Coding': { icon: Code, color: '#3b82f6', gradient: 'from-blue-500 to-cyan-500' },
  'Academics': { icon: BookOpen, color: '#10b981', gradient: 'from-green-500 to-emerald-500' },
  'Career Skills': { icon: Briefcase, color: '#f59e0b', gradient: 'from-orange-500 to-amber-500' },
  'Life Skills': { icon: Lightbulb, color: '#8b5cf6', gradient: 'from-purple-500 to-pink-500' },
}

// Default Course Library
const DEFAULT_COURSES: Course[] = [
  {
    id: '1',
    title: 'Web Development Fundamentals',
    category: 'Tech & Coding',
    level: 'Beginner',
    duration: '6 weeks',
    description: 'Master HTML, CSS, JavaScript, and build real projects',
    instructor: 'LifeSphere Academy',
    skillTags: ['HTML', 'CSS', 'JavaScript', 'React'],
    learningOutcomes: ['Build responsive websites', 'Understand JS fundamentals', 'Create interactive UIs'],
    progress: 0,
    enrolled: false
  },
  {
    id: '2',
    title: 'Data Structures & Algorithms',
    category: 'Tech & Coding',
    level: 'Intermediate',
    duration: '8 weeks',
    description: 'Master DSA for coding interviews and problem-solving',
    instructor: 'LifeSphere Academy',
    skillTags: ['DSA', 'Problem Solving', 'Coding'],
    learningOutcomes: ['Solve 100+ problems', 'Master common patterns', 'Ace coding interviews'],
    progress: 0,
    enrolled: false
  },
  {
    id: '3',
    title: 'Productivity for Students',
    category: 'Life Skills',
    level: 'Beginner',
    duration: '3 weeks',
    description: 'Study smarter, not harder. Master time management and focus',
    instructor: 'LifeSphere Academy',
    skillTags: ['Productivity', 'Focus', 'Time Management'],
    learningOutcomes: ['Build study habits', 'Eliminate distractions', 'Increase retention'],
    progress: 0,
    enrolled: false
  },
  {
    id: '4',
    title: 'Interview Preparation Bootcamp',
    category: 'Career Skills',
    level: 'Intermediate',
    duration: '4 weeks',
    description: 'Behavioral + technical interview mastery',
    instructor: 'LifeSphere Academy',
    skillTags: ['Interviews', 'Communication', 'Confidence'],
    learningOutcomes: ['Answer any question', 'Build confidence', 'Land job offers'],
    progress: 0,
    enrolled: false
  },
  {
    id: '5',
    title: 'Learning How to Learn',
    category: 'Life Skills',
    level: 'Beginner',
    duration: '2 weeks',
    description: 'Science-backed techniques for effective learning',
    instructor: 'LifeSphere Academy',
    skillTags: ['Learning', 'Memory', 'Retention'],
    learningOutcomes: ['Learn faster', 'Remember longer', 'Master any skill'],
    progress: 0,
    enrolled: false
  },
  {
    id: '6',
    title: 'Python Programming Complete',
    category: 'Tech & Coding',
    level: 'Beginner',
    duration: '8 weeks',
    description: 'From zero to building real Python projects',
    instructor: 'LifeSphere Academy',
    skillTags: ['Python', 'Programming', 'Backend'],
    learningOutcomes: ['Write clean Python code', 'Build automation scripts', 'Understand OOP'],
    progress: 0,
    enrolled: false
  },
  {
    id: '7',
    title: 'Mobile App Development',
    category: 'Tech & Coding',
    level: 'Intermediate',
    duration: '10 weeks',
    description: 'Build iOS and Android apps with React Native',
    instructor: 'LifeSphere Academy',
    skillTags: ['React Native', 'Mobile', 'Apps'],
    learningOutcomes: ['Build mobile apps', 'Publish to stores', 'Master mobile UX'],
    progress: 0,
    enrolled: false
  },
  {
    id: '8',
    title: 'AI & Machine Learning Basics',
    category: 'Tech & Coding',
    level: 'Advanced',
    duration: '12 weeks',
    description: 'Dive into AI, neural networks, and ML algorithms',
    instructor: 'LifeSphere Academy',
    skillTags: ['AI', 'Machine Learning', 'Python'],
    learningOutcomes: ['Build ML models', 'Understand neural networks', 'Work with datasets'],
    progress: 0,
    enrolled: false
  },
  {
    id: '9',
    title: 'Cybersecurity Fundamentals',
    category: 'Tech & Coding',
    level: 'Intermediate',
    duration: '6 weeks',
    description: 'Learn ethical hacking and security best practices',
    instructor: 'LifeSphere Academy',
    skillTags: ['Security', 'Networking', 'Ethical Hacking'],
    learningOutcomes: ['Secure applications', 'Understand vulnerabilities', 'Protect systems'],
    progress: 0,
    enrolled: false
  },
  {
    id: '10',
    title: 'Public Speaking Mastery',
    category: 'Career Skills',
    level: 'Beginner',
    duration: '4 weeks',
    description: 'Speak confidently in front of any audience',
    instructor: 'LifeSphere Academy',
    skillTags: ['Speaking', 'Communication', 'Confidence'],
    learningOutcomes: ['Deliver powerful presentations', 'Overcome stage fright', 'Engage audiences'],
    progress: 0,
    enrolled: false
  },
  {
    id: '11',
    title: 'Resume & LinkedIn Optimization',
    category: 'Career Skills',
    level: 'Beginner',
    duration: '2 weeks',
    description: 'Stand out to recruiters and land interviews',
    instructor: 'LifeSphere Academy',
    skillTags: ['Resume', 'LinkedIn', 'Job Search'],
    learningOutcomes: ['Build ATS-friendly resume', 'Optimize LinkedIn profile', 'Get recruiter attention'],
    progress: 0,
    enrolled: false
  },
  {
    id: '12',
    title: 'Leadership & Team Management',
    category: 'Career Skills',
    level: 'Intermediate',
    duration: '5 weeks',
    description: 'Lead teams effectively and drive results',
    instructor: 'LifeSphere Academy',
    skillTags: ['Leadership', 'Management', 'Teams'],
    learningOutcomes: ['Motivate teams', 'Resolve conflicts', 'Drive performance'],
    progress: 0,
    enrolled: false
  },
  {
    id: '13',
    title: 'Personal Finance 101',
    category: 'Life Skills',
    level: 'Beginner',
    duration: '3 weeks',
    description: 'Budget, save, invest, and build wealth',
    instructor: 'LifeSphere Academy',
    skillTags: ['Finance', 'Investing', 'Budgeting'],
    learningOutcomes: ['Create budgets', 'Start investing', 'Build emergency fund'],
    progress: 0,
    enrolled: false
  },
  {
    id: '14',
    title: 'Effective Communication Skills',
    category: 'Life Skills',
    level: 'Beginner',
    duration: '3 weeks',
    description: 'Communicate clearly in any situation',
    instructor: 'LifeSphere Academy',
    skillTags: ['Communication', 'Relationships', 'Clarity'],
    learningOutcomes: ['Express yourself clearly', 'Active listening', 'Handle difficult conversations'],
    progress: 0,
    enrolled: false
  },
  {
    id: '15',
    title: 'Mental Wellness & Stress Management',
    category: 'Life Skills',
    level: 'Beginner',
    duration: '4 weeks',
    description: 'Build resilience and manage stress effectively',
    instructor: 'LifeSphere Academy',
    skillTags: ['Mental Health', 'Stress', 'Mindfulness'],
    learningOutcomes: ['Reduce anxiety', 'Build healthy habits', 'Practice mindfulness'],
    progress: 0,
    enrolled: false
  },
  {
    id: '16',
    title: 'Critical Thinking & Problem Solving',
    category: 'Academics',
    level: 'Intermediate',
    duration: '4 weeks',
    description: 'Think logically and solve complex problems',
    instructor: 'LifeSphere Academy',
    skillTags: ['Logic', 'Analysis', 'Problem Solving'],
    learningOutcomes: ['Analyze problems', 'Think systematically', 'Make better decisions'],
    progress: 0,
    enrolled: false
  },
  {
    id: '17',
    title: 'Academic Writing Excellence',
    category: 'Academics',
    level: 'Beginner',
    duration: '5 weeks',
    description: 'Write research papers and essays like a pro',
    instructor: 'LifeSphere Academy',
    skillTags: ['Writing', 'Research', 'Essays'],
    learningOutcomes: ['Write clear essays', 'Cite sources properly', 'Structure arguments'],
    progress: 0,
    enrolled: false
  },
  {
    id: '18',
    title: 'Mathematics Fundamentals',
    category: 'Academics',
    level: 'Beginner',
    duration: '8 weeks',
    description: 'Master algebra, calculus, and statistics',
    instructor: 'LifeSphere Academy',
    skillTags: ['Math', 'Algebra', 'Calculus'],
    learningOutcomes: ['Solve equations', 'Understand calculus', 'Apply statistics'],
    progress: 0,
    enrolled: false
  },
  {
    id: '19',
    title: 'Digital Marketing Essentials',
    category: 'Career Skills',
    level: 'Beginner',
    duration: '6 weeks',
    description: 'Master SEO, social media, and content marketing',
    instructor: 'LifeSphere Academy',
    skillTags: ['Marketing', 'SEO', 'Social Media'],
    learningOutcomes: ['Run ad campaigns', 'Grow social presence', 'Optimize for search'],
    progress: 0,
    enrolled: false
  },
  {
    id: '20',
    title: 'UI/UX Design Principles',
    category: 'Tech & Coding',
    level: 'Beginner',
    duration: '6 weeks',
    description: 'Design beautiful and user-friendly interfaces',
    instructor: 'LifeSphere Academy',
    skillTags: ['Design', 'UI', 'UX', 'Figma'],
    learningOutcomes: ['Create wireframes', 'Design mockups', 'Understand user psychology'],
    progress: 0,
    enrolled: false
  },
]

export default function LearningPage() {
  // ==============================
  // STATE
  // ==============================
  // Course System
  const [courses, setCourses] = useState<Course[]>(DEFAULT_COURSES)
  const [lessons, setLessons] = useState<Lesson[]>([])
  const [courseNotes, setCourseNotes] = useState<CourseNote[]>([])
  const [practices, setPractices] = useState<Practice[]>([])
  const [studyPlans, setStudyPlans] = useState<StudyPlan[]>([])
  const [currentView, setCurrentView] = useState<'dashboard' | 'courses' | 'course-detail' | 'lesson'>('dashboard')
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null)
  const [lessonNote, setLessonNote] = useState('')
  
  // Original features
  const [skills, setSkills] = useState<Skill[]>([])
  const [sessions, setSessions] = useState<LearningSession[]>([])
  const [resources, setResources] = useState<Resource[]>([])
  const [goals, setGoals] = useState<LearningGoal[]>([])
  const [workSessions, setWorkSessions] = useState<WorkSession[]>([])
  const [notes, setNotes] = useState<Note[]>([])
  const [badges, setBadges] = useState<Badge[]>([])
  const [viewMode, setViewMode] = useState<'grid' | 'detailed'>('grid')
  
  // Workspace state
  const [isWorkspaceActive, setIsWorkspaceActive] = useState(false)
  const [currentWorkSession, setCurrentWorkSession] = useState<WorkSession | null>(null)
  const [timerSeconds, setTimerSeconds] = useState(0)
  const [isTimerRunning, setIsTimerRunning] = useState(false)
  const [currentNote, setCurrentNote] = useState('')
  const [showResourceViewer, setShowResourceViewer] = useState(false)
  const [showReflection, setShowReflection] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  
  // Form states
  const [newSkill, setNewSkill] = useState({
    name: '',
    category: 'Coding' as Skill['category'],
    level: 1,
    targetLevel: 5,
    description: ''
  })
  const [newSession, setNewSession] = useState({
    skillName: '',
    duration: 30,
    date: '',
    quality: 'Medium' as LearningSession['quality'],
    energyBefore: 3,
    energyAfter: 3,
    note: '',
    completed: true
  })
  const [newResource, setNewResource] = useState({
    skillName: '',
    title: '',
    url: '',
    type: 'Article' as Resource['type'],
    notes: ''
  })
  const [newGoal, setNewGoal] = useState({
    skillName: '',
    description: '',
    targetDate: ''
  })

  // ==============================
  // LOCALSTORAGE PERSISTENCE
  // ==============================
  useEffect(() => {
    const savedCourses = localStorage.getItem('learning_courses')
    const savedLessons = localStorage.getItem('learning_lessons')
    const savedCourseNotes = localStorage.getItem('learning_course_notes')
    const savedPractices = localStorage.getItem('learning_practices')
    const savedStudyPlans = localStorage.getItem('learning_study_plans')
    const savedSkills = localStorage.getItem('learning_skills')
    const savedSessions = localStorage.getItem('learning_sessions')
    const savedResources = localStorage.getItem('learning_resources')
    const savedGoals = localStorage.getItem('learning_goals')
    const savedWorkSessions = localStorage.getItem('learning_work_sessions')
    const savedNotes = localStorage.getItem('learning_notes')
    const savedCurrentSession = localStorage.getItem('learning_current_session')

    if (savedCourses) setCourses(JSON.parse(savedCourses))
    if (savedLessons) setLessons(JSON.parse(savedLessons))
    if (savedCourseNotes) setCourseNotes(JSON.parse(savedCourseNotes))
    if (savedPractices) setPractices(JSON.parse(savedPractices))
    if (savedStudyPlans) setStudyPlans(JSON.parse(savedStudyPlans))
    if (savedSkills) setSkills(JSON.parse(savedSkills))
    if (savedSessions) setSessions(JSON.parse(savedSessions))
    if (savedResources) setResources(JSON.parse(savedResources))
    if (savedGoals) setGoals(JSON.parse(savedGoals))
    if (savedWorkSessions) setWorkSessions(JSON.parse(savedWorkSessions))
    if (savedNotes) setNotes(JSON.parse(savedNotes))
    if (savedCurrentSession) setCurrentWorkSession(JSON.parse(savedCurrentSession))

    // Set default date
    const today = new Date().toISOString().split('T')[0]
    setNewSession(prev => ({ ...prev, date: today }))
  }, [])

  useEffect(() => {
    localStorage.setItem('learning_courses', JSON.stringify(courses))
  }, [courses])

  useEffect(() => {
    localStorage.setItem('learning_lessons', JSON.stringify(lessons))
  }, [lessons])

  useEffect(() => {
    localStorage.setItem('learning_course_notes', JSON.stringify(courseNotes))
  }, [courseNotes])

  useEffect(() => {
    localStorage.setItem('learning_practices', JSON.stringify(practices))
  }, [practices])

  useEffect(() => {
    localStorage.setItem('learning_study_plans', JSON.stringify(studyPlans))
  }, [studyPlans])

  useEffect(() => {
    localStorage.setItem('learning_skills', JSON.stringify(skills))
  }, [skills])

  useEffect(() => {
    localStorage.setItem('learning_sessions', JSON.stringify(sessions))
  }, [sessions])

  useEffect(() => {
    localStorage.setItem('learning_resources', JSON.stringify(resources))
  }, [resources])

  useEffect(() => {
    localStorage.setItem('learning_goals', JSON.stringify(goals))
  }, [goals])

  useEffect(() => {
    localStorage.setItem('learning_work_sessions', JSON.stringify(workSessions))
  }, [workSessions])

  useEffect(() => {
    localStorage.setItem('learning_notes', JSON.stringify(notes))
  }, [notes])

  // Auto-create lessons if viewing a course detail and lessons don't exist
  useEffect(() => {
    if (currentView === 'course-detail' && selectedCourse && selectedCourse.enrolled) {
      const courseLessons = lessons.filter(l => l.courseId === selectedCourse.id)
      if (courseLessons.length === 0) {
        console.log('Auto-creating lessons for course:', selectedCourse.id)
        enrollCourse(selectedCourse.id) // This will create lessons
      }
    }
  }, [currentView, selectedCourse])

  useEffect(() => {
    if (currentWorkSession) {
      localStorage.setItem('learning_current_session', JSON.stringify(currentWorkSession))
    } else {
      localStorage.removeItem('learning_current_session')
    }
  }, [currentWorkSession])

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isTimerRunning && currentWorkSession) {
      interval = setInterval(() => {
        setTimerSeconds(prev => prev + 1)
        setCurrentWorkSession(prev => prev ? {
          ...prev,
          totalMinutes: Math.floor((timerSeconds + 1) / 60)
        } : null)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isTimerRunning, timerSeconds, currentWorkSession])

  // Auto-save notes
  useEffect(() => {
    if (currentWorkSession && currentNote !== currentWorkSession.notes) {
      const timeoutId = setTimeout(() => {
        setCurrentWorkSession(prev => prev ? { ...prev, notes: currentNote } : null)
      }, 1000)
      return () => clearTimeout(timeoutId)
    }
  }, [currentNote, currentWorkSession])

  // ==============================
  // CALCULATIONS
  // ==============================
  
  // Learning Time This Week
  const getLearningTimeThisWeek = () => {
    const days = []
    for (let i = 6; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().split('T')[0]
      const dayName = date.toLocaleDateString('en-US', { weekday: 'short' })
      
      const minutesToday = sessions
        .filter(s => s.date === dateStr && s.completed)
        .reduce((sum, s) => sum + s.duration, 0)
      
      days.push({
        day: dayName,
        minutes: minutesToday,
        hours: (minutesToday / 60).toFixed(1)
      })
    }
    return days
  }

  // Learning Streak
  const getLearningStreak = () => {
    if (sessions.length === 0) return 0
    
    const sortedSessions = [...sessions]
      .filter(s => s.completed)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    
    let streak = 0
    let currentDate = new Date()
    
    for (let i = 0; i < 365; i++) {
      const checkDate = new Date(currentDate)
      checkDate.setDate(checkDate.getDate() - i)
      const dateStr = checkDate.toISOString().split('T')[0]
      
      if (sortedSessions.some(s => s.date === dateStr)) {
        streak++
      } else if (i > 0) {
        break
      }
    }
    
    return streak
  }

  // Best Learning Time
  const getBestLearningTime = () => {
    const hourStats = new Map<number, { count: number, totalQuality: number }>()
    
    sessions.forEach(session => {
      const hour = new Date(session.date).getHours()
      const existing = hourStats.get(hour) || { count: 0, totalQuality: 0 }
      const qualityScore = session.quality === 'High' ? 3 : session.quality === 'Medium' ? 2 : 1
      existing.count++
      existing.totalQuality += qualityScore
      hourStats.set(hour, existing)
    })
    
    let bestTime = { hour: 9, avgQuality: 0 }
    hourStats.forEach((stats, hour) => {
      const avgQuality = stats.totalQuality / stats.count
      if (avgQuality > bestTime.avgQuality) {
        bestTime = { hour, avgQuality }
      }
    })
    
    return bestTime.hour
  }

  // Skill Growth This Week
  const getSkillGrowthThisWeek = () => {
    const thisWeek = sessions.filter(s => {
      const sessionDate = new Date(s.date)
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)
      return sessionDate >= weekAgo && s.completed
    })
    
    const lastWeek = sessions.filter(s => {
      const sessionDate = new Date(s.date)
      const twoWeeksAgo = new Date()
      twoWeeksAgo.setDate(twoWeeksAgo.getDate() - 14)
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)
      return sessionDate >= twoWeeksAgo && sessionDate < weekAgo && s.completed
    })
    
    const thisWeekMinutes = thisWeek.reduce((sum, s) => sum + s.duration, 0)
    const lastWeekMinutes = lastWeek.reduce((sum, s) => sum + s.duration, 0)
    
    if (lastWeekMinutes === 0) return thisWeekMinutes > 0 ? 100 : 0
    return ((thisWeekMinutes - lastWeekMinutes) / lastWeekMinutes) * 100
  }

  // Smart Insights
  const getSmartInsights = () => {
    const insights = []
    const bestTime = getBestLearningTime()
    const timeLabel = bestTime < 12 ? 'mornings' : bestTime < 17 ? 'afternoons' : 'evenings'
    
    insights.push({
      icon: Clock,
      text: `You learn best in ${timeLabel}`,
      color: 'text-blue-400'
    })
    
    const skillGrowth = getSkillGrowthThisWeek()
    if (skillGrowth < -20) {
      insights.push({
        icon: TrendingUp,
        text: `Skill growth slowed this week (${skillGrowth.toFixed(0)}% less time)`,
        color: 'text-orange-400'
      })
    } else if (skillGrowth > 20) {
      insights.push({
        icon: Sparkles,
        text: `Amazing! ${skillGrowth.toFixed(0)}% more learning time this week`,
        color: 'text-green-400'
      })
    }
    
    const thisWeekTotal = sessions
      .filter(s => {
        const sessionDate = new Date(s.date)
        const weekAgo = new Date()
        weekAgo.setDate(weekAgo.getDate() - 7)
        return sessionDate >= weekAgo && s.completed
      })
      .reduce((sum, s) => sum + s.duration, 0)
    
    insights.push({
      icon: Award,
      text: `${(thisWeekTotal / 60).toFixed(1)} hours invested this week`,
      color: 'text-purple-400'
    })
    
    const unfinishedGoals = goals.filter(g => !g.completed && new Date(g.targetDate) < new Date())
    if (unfinishedGoals.length > 0) {
      insights.push({
        icon: Target,
        text: `${unfinishedGoals.length} goal${unfinishedGoals.length > 1 ? 's' : ''} need attention`,
        color: 'text-red-400'
      })
    }
    
    return insights
  }

  // Skill Radar Chart Data
  const getSkillRadarData = () => {
    return skills.slice(0, 6).map(skill => ({
      skill: skill.name.length > 10 ? skill.name.substring(0, 10) + '...' : skill.name,
      current: skill.level,
      target: skill.targetLevel,
      fullMark: 10
    }))
  }

  // ==============================
  // ACHIEVEMENTS & BADGES SYSTEM
  // ==============================
  const checkAndAwardBadges = () => {
    const newBadges: Badge[] = []
    const totalHours = sessions.reduce((sum, s) => sum + s.duration, 0) / 60
    const longestStreak = calculateLongestStreak()
    
    // Hours-based badges
    if (totalHours >= 10 && !badges.find(b => b.id === 'hours_10')) {
      newBadges.push({
        id: 'hours_10',
        name: '10 Hour Learner',
        description: 'Completed 10 hours of learning',
        icon: '⏱️',
        color: '#3b82f6',
        earned: true,
        earnedDate: new Date().toISOString(),
        category: 'hours'
      })
    }
    if (totalHours >= 50 && !badges.find(b => b.id === 'hours_50')) {
      newBadges.push({
        id: 'hours_50',
        name: 'Dedicated Student',
        description: 'Completed 50 hours of learning',
        icon: '📚',
        color: '#8b5cf6',
        earned: true,
        earnedDate: new Date().toISOString(),
        category: 'hours'
      })
    }
    if (totalHours >= 100 && !badges.find(b => b.id === 'hours_100')) {
      newBadges.push({
        id: 'hours_100',
        name: 'Century Club',
        description: 'Reached 100 hours of learning',
        icon: '💯',
        color: '#f59e0b',
        earned: true,
        earnedDate: new Date().toISOString(),
        category: 'hours'
      })
    }
    
    // Streak-based badges
    if (longestStreak >= 7 && !badges.find(b => b.id === 'streak_7')) {
      newBadges.push({
        id: 'streak_7',
        name: 'Week Warrior',
        description: '7-day learning streak',
        icon: '🔥',
        color: '#ef4444',
        earned: true,
        earnedDate: new Date().toISOString(),
        category: 'streak'
      })
    }
    if (longestStreak >= 30 && !badges.find(b => b.id === 'streak_30')) {
      newBadges.push({
        id: 'streak_30',
        name: 'Monthly Master',
        description: '30-day learning streak',
        icon: '🏆',
        color: '#eab308',
        earned: true,
        earnedDate: new Date().toISOString(),
        category: 'streak'
      })
    }
    
    // Skill-based badges
    if (skills.length >= 5 && !badges.find(b => b.id === 'skills_5')) {
      newBadges.push({
        id: 'skills_5',
        name: 'Multi-Talented',
        description: 'Tracking 5 different skills',
        icon: '🌟',
        color: '#06b6d4',
        earned: true,
        earnedDate: new Date().toISOString(),
        category: 'skills'
      })
    }
    
    const masteredSkills = skills.filter(s => s.level >= s.targetLevel).length
    if (masteredSkills >= 1 && !badges.find(b => b.id === 'master_1')) {
      newBadges.push({
        id: 'master_1',
        name: 'First Mastery',
        description: 'Reached target level in one skill',
        icon: '👑',
        color: '#10b981',
        earned: true,
        earnedDate: new Date().toISOString(),
        category: 'completion'
      })
    }
    if (masteredSkills >= 3 && !badges.find(b => b.id === 'master_3')) {
      newBadges.push({
        id: 'master_3',
        name: 'Triple Threat',
        description: 'Mastered 3 skills',
        icon: '⭐',
        color: '#f97316',
        earned: true,
        earnedDate: new Date().toISOString(),
        category: 'completion'
      })
    }
    
    // Special badges
    if (sessions.filter(s => s.quality === 'High').length >= 10 && !badges.find(b => b.id === 'focus_master')) {
      newBadges.push({
        id: 'focus_master',
        name: 'Focus Master',
        description: '10 high-quality learning sessions',
        icon: '🎯',
        color: '#ec4899',
        earned: true,
        earnedDate: new Date().toISOString(),
        category: 'special'
      })
    }
    
    if (newBadges.length > 0) {
      setBadges(prev => [...prev, ...newBadges])
      return newBadges
    }
    return []
  }

  const calculateLongestStreak = () => {
    if (sessions.length === 0) return 0
    
    const dates = [...new Set(sessions.map(s => s.date))].sort()
    let currentStreak = 1
    let maxStreak = 1
    
    for (let i = 1; i < dates.length; i++) {
      const prevDate = new Date(dates[i - 1])
      const currDate = new Date(dates[i])
      const diffDays = Math.floor((currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24))
      
      if (diffDays === 1) {
        currentStreak++
        maxStreak = Math.max(maxStreak, currentStreak)
      } else {
        currentStreak = 1
      }
    }
    
    return maxStreak
  }

  const getCurrentStreak = () => {
    if (sessions.length === 0) return 0
    
    const today = new Date().toISOString().split('T')[0]
    const sortedDates = [...new Set(sessions.map(s => s.date))].sort().reverse()
    
    if (sortedDates[0] !== today) {
      const yesterday = new Date()
      yesterday.setDate(yesterday.getDate() - 1)
      if (sortedDates[0] !== yesterday.toISOString().split('T')[0]) {
        return 0
      }
    }
    
    let streak = 0
    let checkDate = new Date()
    
    while (streak < sortedDates.length) {
      const checkDateStr = checkDate.toISOString().split('T')[0]
      if (sortedDates.includes(checkDateStr)) {
        streak++
        checkDate.setDate(checkDate.getDate() - 1)
      } else {
        break
      }
    }
    
    return streak
  }

  const getMilestones = (skill: Skill): SkillMilestone[] => {
    return [
      { id: '1', level: 2, title: 'Getting Started', description: 'Learned the basics', achieved: skill.level >= 2, achievedDate: skill.level >= 2 ? new Date().toISOString() : undefined },
      { id: '2', level: 4, title: 'Building Foundation', description: 'Core concepts mastered', achieved: skill.level >= 4, achievedDate: skill.level >= 4 ? new Date().toISOString() : undefined },
      { id: '3', level: 6, title: 'Intermediate Level', description: 'Can work independently', achieved: skill.level >= 6, achievedDate: skill.level >= 6 ? new Date().toISOString() : undefined },
      { id: '4', level: 8, title: 'Advanced Practitioner', description: 'Near expert level', achieved: skill.level >= 8, achievedDate: skill.level >= 8 ? new Date().toISOString() : undefined },
      { id: '5', level: 10, title: 'Master', description: 'Achieved mastery', achieved: skill.level >= 10, achievedDate: skill.level >= 10 ? new Date().toISOString() : undefined },
    ]
  }

  // Calculate total hours for a skill
  const getSkillTotalHours = (skillName: string) => {
    return sessions
      .filter(s => s.skillName === skillName)
      .reduce((sum, s) => sum + s.duration, 0) / 60
  }

  // Update skill streak
  const updateSkillStreak = (skillName: string) => {
    const today = new Date().toISOString().split('T')[0]
    const skillSessions = sessions.filter(s => s.skillName === skillName).map(s => s.date).sort()
    
    if (skillSessions.length === 0) return 0
    if (skillSessions[skillSessions.length - 1] !== today) return 0
    
    let streak = 0
    let checkDate = new Date()
    
    while (true) {
      const checkDateStr = checkDate.toISOString().split('T')[0]
      if (skillSessions.includes(checkDateStr)) {
        streak++
        checkDate.setDate(checkDate.getDate() - 1)
      } else {
        break
      }
    }
    
    return streak
  }

  // ==============================
  // CRUD OPERATIONS
  // ==============================
  
  // Course Operations
  const enrollCourse = (courseId: string) => {
    setCourses(courses.map(c => 
      c.id === courseId ? { ...c, enrolled: true, lastAccessed: new Date().toISOString() } : c
    ))
    
    // Create default lessons for the course if they don't exist
    const existingLessons = lessons.filter(l => l.courseId === courseId)
    console.log('Enrolling course:', courseId, 'Existing lessons:', existingLessons.length)
    
    if (existingLessons.length === 0) {
      const newLessons: Lesson[] = []
      const course = courses.find(c => c.id === courseId)
      
      // Sample video URLs for different courses (from curated playlists)
      const videoUrls: { [key: string]: string[] } = {
        '1': [ // Web Development (Week 1: HTML/CSS, Week 2: JavaScript, Week 3: DOM, Week 4: React)
          'https://www.youtube.com/embed/kUMe1FH4CHE', // HTML Tutorial
          'https://www.youtube.com/embed/OXGznpKZ_sA', // CSS Full Course
          'https://www.youtube.com/embed/G3e-cpL7ofc', // HTML & CSS
          'https://www.youtube.com/embed/phWxA89Dy94', // Flexbox Tutorial
          'https://www.youtube.com/embed/1Rs2ND1ryYc', // CSS Grid
          'https://www.youtube.com/embed/W6NZfCO5SIk', // JavaScript Tutorial
          'https://www.youtube.com/embed/PkZNo7MFNFg', // Learn JavaScript
          'https://www.youtube.com/embed/hdI2bqOjy3c', // JavaScript Basics
          'https://www.youtube.com/embed/jS4aFq5-91M', // JavaScript Fundamentals
          'https://www.youtube.com/embed/3PHXvlpOkf4', // JavaScript ES6
          'https://www.youtube.com/embed/5fb2aPlgoys', // DOM Manipulation
          'https://www.youtube.com/embed/y17RuWkWdn8', // JavaScript DOM
          'https://www.youtube.com/embed/0ik6X4DJKCc', // Async JavaScript
          'https://www.youtube.com/embed/PoRJizFvM7s', // API Tutorial
          'https://www.youtube.com/embed/Tn6-PIqc4UM', // Fetch API
          'https://www.youtube.com/embed/SqcY0GlETPk', // React Tutorial
          'https://www.youtube.com/embed/w7ejDZ8SWv8', // React Crash Course
          'https://www.youtube.com/embed/Ke90Tje7VS0', // React Full Course
          'https://www.youtube.com/embed/b9eMGE7QtTk', // React Hooks
          'https://www.youtube.com/embed/dGcsHMXbSOA', // React Project
        ],
        '2': [ // DSA (Week 1: Arrays/Strings, Week 2: LinkedList/Stacks, Week 3: Trees/Graphs, Week 4: DP/Recursion)
          'https://www.youtube.com/embed/RBSGKlAvoiM', // DSA Full Course
          'https://www.youtube.com/embed/at5lfVKKMqE', // Arrays DSA
          'https://www.youtube.com/embed/8hly31xKli0', // Array Problems
          'https://www.youtube.com/embed/coqQwcDwPQI', // String Algorithms
          'https://www.youtube.com/embed/Qmt0QwzEmh0', // Two Pointers
          'https://www.youtube.com/embed/njTh_OwMljA', // Linked List
          'https://www.youtube.com/embed/RBSGKlAvoiM?start=3600', // Stack & Queue
          'https://www.youtube.com/embed/HtSuA80QTyo', // Big O Notation
          'https://www.youtube.com/embed/BBpAmxU_NQo', // Sorting Algorithms
          'https://www.youtube.com/embed/kPRA0W1kECg', // Binary Search
          'https://www.youtube.com/embed/fAAZixBzIAI', // Binary Trees
          'https://www.youtube.com/embed/JfSdGQdAzq8', // Tree Traversal
          'https://www.youtube.com/embed/09_LlHjoEiY', // Graph Algorithms
          'https://www.youtube.com/embed/tWVWeAqZ0WU', // DFS & BFS
          'https://www.youtube.com/embed/pV2kpPD66nE', // Dijkstra Algorithm
          'https://www.youtube.com/embed/oBt53YbR9Kk', // Dynamic Programming
          'https://www.youtube.com/embed/nqowUJzG-iM', // DP Patterns
          'https://www.youtube.com/embed/zg9ih6SVACc', // Recursion
          'https://www.youtube.com/embed/ngCos392W4w', // Backtracking
          'https://www.youtube.com/embed/KEEKn7Me-ms', // Interview Problems
        ],
        '3': [ // Productivity (Week 1: Time Management, Week 2: Focus, Week 3: Study Techniques, Week 4: Habits)
          'https://www.youtube.com/embed/Uo0KjdDJr1c', // Productivity System
          'https://www.youtube.com/embed/75d_29QWELk', // Study Effectively
          'https://www.youtube.com/embed/VJJv9zGGKwI', // Time Management
          'https://www.youtube.com/embed/8bAEuX2w2Ow', // Getting Things Done
          'https://www.youtube.com/embed/5HINgMMTzPE', // Time Blocking
          'https://www.youtube.com/embed/yQiTD8nVcmw', // Deep Focus
          'https://www.youtube.com/embed/ddq8JIMhz7c', // Focus Techniques
          'https://www.youtube.com/embed/IlU-zDU6aQ0', // Study Tips
          'https://www.youtube.com/embed/ukLnPbIffxE', // Pomodoro Technique
          'https://www.youtube.com/embed/Z-zNHHpXoMM', // Eliminate Distractions
          'https://www.youtube.com/embed/VcT8puLpNKA', // Spaced Repetition
          'https://www.youtube.com/embed/O96fE1E-rf8', // Active Recall
          'https://www.youtube.com/embed/IlU-zDU6aQ0', // Note Taking
          'https://www.youtube.com/embed/--Hu2w0s72Y', // Study Smart
          'https://www.youtube.com/embed/fIJG7gdSUcI', // Memory Techniques
          'https://www.youtube.com/embed/3h4C5YM5lzs', // Atomic Habits
          'https://www.youtube.com/embed/mNeXuCYiE0U', // Morning Routine
          'https://www.youtube.com/embed/TQMbvJNRpLE', // Habit Formation
          'https://www.youtube.com/embed/lHVKYfm9Jqg', // Build Discipline
          'https://www.youtube.com/embed/u4MkWIMjK8M', // Consistency
        ],
        '4': [ // Interview Prep (Week 1: Resume, Week 2: Behavioral, Week 3: Technical, Week 4: System Design)
          'https://www.youtube.com/embed/Tt08KmFfIYQ', // Resume Writing
          'https://www.youtube.com/embed/y8YH0Qbu5h4', // LinkedIn Profile
          'https://www.youtube.com/embed/BYUy1yvjHxE', // Job Search Strategy
          'https://www.youtube.com/embed/aKjsy-b00QM', // Cover Letter
          'https://www.youtube.com/embed/PJKYqLP6MRE', // Interview Tips
          'https://www.youtube.com/embed/ji5_MqicxSo', // Behavioral Questions
          'https://www.youtube.com/embed/naIRwGz11JE', // STAR Method
          'https://www.youtube.com/embed/TopCDKcv5BE', // Tell Me About Yourself
          'https://www.youtube.com/embed/HG68Ymazo18', // Common Questions
          'https://www.youtube.com/embed/8to6cOdLnJo', // Asking Questions
          'https://www.youtube.com/embed/XKu_SEDAykw', // Coding Interview
          'https://www.youtube.com/embed/1qw5ITr3k9E', // System Design Intro
          'https://www.youtube.com/embed/UzLMhqg3_Wc', // Design Patterns
          'https://www.youtube.com/embed/bUHFg8CZFws', // Scalability
          'https://www.youtube.com/embed/quLrc3PbuIw', // Database Design
          'https://www.youtube.com/embed/dkkRi3c5KUc', // System Design Examples
          'https://www.youtube.com/embed/gNQ9-kgyHIsA', // Design Instagram
          'https://www.youtube.com/embed/CtmBGH8MkX4', // Design Twitter
          'https://www.youtube.com/embed/jPKTo1iGQiE', // Mock Interview
          'https://www.youtube.com/embed/KuNQgln6WP4', // Final Tips
        ],
        '5': [ // Learning How to Learn (Week 1: Science of Learning, Week 2: Memory, Week 3: Focus, Week 4: Application)
          'https://www.youtube.com/embed/O96fE1E-rf8', // Learning Science
          'https://www.youtube.com/embed/IlU-zDU6aQ0', // How to Learn
          'https://www.youtube.com/embed/ukLnPbIffxE', // Brain Science
          'https://www.youtube.com/embed/--Hu2w0s72Y', // Learning Modes
          'https://www.youtube.com/embed/E9GrOxhYZdQ', // Neuroplasticity
          'https://www.youtube.com/embed/VcT8puLpNKA', // Spaced Repetition
          'https://www.youtube.com/embed/Z-zNHHpXoMM', // Active Recall
          'https://www.youtube.com/embed/eVlTXN-Ie9E', // Memory Palace
          'https://www.youtube.com/embed/9O7y7XEC66M', // Mnemonics
          'https://www.youtube.com/embed/TjPFZaMe55I', // Memory Techniques
          'https://www.youtube.com/embed/ddq8JIMhz7c', // Deep Focus
          'https://www.youtube.com/embed/yQiTD8nVcmw', // Concentration
          'https://www.youtube.com/embed/haRJVF_byHY', // Avoid Procrastination
          'https://www.youtube.com/embed/Hu4Yvq-g7_Y', // Diffuse Thinking
          'https://www.youtube.com/embed/5HINgMMTzPE', // Chunking
          'https://www.youtube.com/embed/IlU-zDU6aQ0', // Practice Techniques
          'https://www.youtube.com/embed/VJJv9zGGKwI', // Transfer Learning
          'https://www.youtube.com/embed/75d_29QWELk', // Master Any Skill
          'https://www.youtube.com/embed/Uo0KjdDJr1c', // Deliberate Practice
          'https://www.youtube.com/embed/8bAEuX2w2Ow', // Lifelong Learning
        ],
        '6': [ // Python Programming
          'https://www.youtube.com/embed/_uQrJ0TkZlc', // Python Full Course
          'https://www.youtube.com/embed/rfscVS0vtbw', // Python Basics
          'https://www.youtube.com/embed/8DvywoWv6yI', // Variables & Data Types
          'https://www.youtube.com/embed/pdy3nh1tn6I', // Control Flow
          'https://www.youtube.com/embed/HBxCHonP6Ro', // Functions
          'https://www.youtube.com/embed/ZDa-Z5JzLYM', // Lists & Tuples
          'https://www.youtube.com/embed/daefaLgNkw0', // Dictionaries
          'https://www.youtube.com/embed/q5uM4VKywbA', // File Handling
          'https://www.youtube.com/embed/HTLu2DFOdTg', // Exception Handling
          'https://www.youtube.com/embed/p-PmOCYbPDE', // Modules
          'https://www.youtube.com/embed/f79MRyMsjrQ', // OOP Basics
          'https://www.youtube.com/embed/ZDa-Z5JzLYM', // Classes & Objects
          'https://www.youtube.com/embed/RSl87lqOXDE', // Inheritance
          'https://www.youtube.com/embed/pTB0EiLXUC8', // Polymorphism
          'https://www.youtube.com/embed/jCzT9XFZ5bw', // Encapsulation
          'https://www.youtube.com/embed/YYXdXT2l-Gg', // Python Projects
          'https://www.youtube.com/embed/8ext9G7xspg', // Web Scraping
          'https://www.youtube.com/embed/DLn3jOsNRVE', // APIs in Python
          'https://www.youtube.com/embed/s8XjEuplx_U', // Flask Tutorial
          'https://www.youtube.com/embed/Z1RJmh_OqeA', // Build Projects
        ],
        '7': [ // Mobile App Development
          'https://www.youtube.com/embed/0-S5a0eXPoc', // React Native Course
          'https://www.youtube.com/embed/ur6I5m2nTvk', // Mobile Development
          'https://www.youtube.com/embed/obH0Po_RdWk', // React Native Setup
          'https://www.youtube.com/embed/frvXANSaSec', // Components
          'https://www.youtube.com/embed/cgg1HidN4kA', // Styling
          'https://www.youtube.com/embed/AkEnidfZnCU', // Navigation
          'https://www.youtube.com/embed/0kL6nhutjQ8', // State Management
          'https://www.youtube.com/embed/ANdSdIlgsEw', // Forms & Input
          'https://www.youtube.com/embed/cChlFQeGPOk', // Lists & FlatList
          'https://www.youtube.com/embed/qSRrxpdMpVc', // AsyncStorage
          'https://www.youtube.com/embed/mrU2JvI5Jxo', // API Calls
          'https://www.youtube.com/embed/VozPNrt-LfE', // Authentication
          'https://www.youtube.com/embed/ZTmHvIyKNRU', // Camera & Media
          'https://www.youtube.com/embed/lGVCOLkVzpo', // Push Notifications
          'https://www.youtube.com/embed/vw5yuOVSeVo', // Maps Integration
          'https://www.youtube.com/embed/iMLpUVZseEg', // Testing
          'https://www.youtube.com/embed/1hPgQWbWmEk', // Performance
          'https://www.youtube.com/embed/DZXC2Nn2KOc', // Build APK
          'https://www.youtube.com/embed/B1kC2EKltho', // Publish to Stores
          'https://www.youtube.com/embed/ANdSdIlgsEw', // Final Project
        ],
        '8': [ // AI & Machine Learning
          'https://www.youtube.com/embed/ukzFI9rgwfU', // ML Full Course
          'https://www.youtube.com/embed/7eh4d6sabA0', // Python for ML
          'https://www.youtube.com/embed/i_LwzRVP7bg', // NumPy & Pandas
          'https://www.youtube.com/embed/GPVsHOlRBBI', // Data Preprocessing
          'https://www.youtube.com/embed/0Lt9w-BxKFQ', // Visualization
          'https://www.youtube.com/embed/7y3lboJ6pR0', // Linear Regression
          'https://www.youtube.com/embed/zM4VZR0px8E', // Logistic Regression
          'https://www.youtube.com/embed/ok2s1vV9XW0', // Decision Trees
          'https://www.youtube.com/embed/1dKRdX9bfIo', // Random Forest
          'https://www.youtube.com/embed/8ndsDXohLMQ', // SVM
          'https://www.youtube.com/embed/aircAruvnKk', // Neural Networks
          'https://www.youtube.com/embed/IHZwWFHWa-w', // Deep Learning Basics
          'https://www.youtube.com/embed/GwIo3gDZCVQ', // CNN
          'https://www.youtube.com/embed/WCUNPb-5EYI', // RNN & LSTM
          'https://www.youtube.com/embed/vT1JzLTH4G4', // NLP Basics
          'https://www.youtube.com/embed/fNk_zzaMoSs', // TensorFlow
          'https://www.youtube.com/embed/WFr2WgN9_xE', // Keras Tutorial
          'https://www.youtube.com/embed/aBIGJeHRZLQ', // Model Training
          'https://www.youtube.com/embed/VE6bkEtJDCk', // Deployment
          'https://www.youtube.com/embed/i_LwzRVP7bg', // ML Projects
        ],
        '9': [ // Cybersecurity
          'https://www.youtube.com/embed/U_P23SqJaDc', // Cybersecurity Basics
          'https://www.youtube.com/embed/inWWhr5tnEA', // Network Security
          'https://www.youtube.com/embed/2_lswM1S264', // Security Fundamentals
          'https://www.youtube.com/embed/3FNYvj2U0HM', // Encryption
          'https://www.youtube.com/embed/hXSFdwIOfnE', // Cryptography
          'https://www.youtube.com/embed/GSIDS_lvRv4', // Ethical Hacking
          'https://www.youtube.com/embed/3Kq1MIfTWCE', // Penetration Testing
          'https://www.youtube.com/embed/WnN6dbos5u8', // Kali Linux
          'https://www.youtube.com/embed/1hvVcEhcbLM', // Web Vulnerabilities
          'https://www.youtube.com/embed/4JIjGz_yBr4', // SQL Injection
          'https://www.youtube.com/embed/ZaH7_Zv8kbM', // XSS Attacks
          'https://www.youtube.com/embed/FufgSiQ_9IQ', // CSRF
          'https://www.youtube.com/embed/zaRliO-Ll9I', // Malware Analysis
          'https://www.youtube.com/embed/leLMXwWOe-c', // Firewalls
          'https://www.youtube.com/embed/Dk5XuHwKr2k', // VPN & Proxy
          'https://www.youtube.com/embed/m8jlnZuV1i4', // Security Tools
          'https://www.youtube.com/embed/tELHc0Ivw-U', // Incident Response
          'https://www.youtube.com/embed/WdDSk1Xjcvs', // Forensics
          'https://www.youtube.com/embed/0uvWRwLs5Zo', // Bug Bounty
          'https://www.youtube.com/embed/thLyvnUCIm0', // Career Path
        ],
        '10': [ // Public Speaking
          'https://www.youtube.com/embed/Unzc731iCUY', // Public Speaking Course
          'https://www.youtube.com/embed/AykYRO5d_lI', // Communication Skills
          'https://www.youtube.com/embed/HAnw168huqA', // TED Talk Secrets
          'https://www.youtube.com/embed/K0pxo-dS9Hc', // Body Language
          'https://www.youtube.com/embed/bbz2boNSeL0', // Voice & Tone
          'https://www.youtube.com/embed/Iwpi1Lm6dFo', // Overcome Stage Fright
          'https://www.youtube.com/embed/cef35Fk7YD8', // Presentation Design
          'https://www.youtube.com/embed/8jPQjjsBbIc', // PowerPoint Tips
          'https://www.youtube.com/embed/r4BjJoOS3B0', // Storytelling
          'https://www.youtube.com/embed/Yo20kwNmIUA', // Engage Audience
          'https://www.youtube.com/embed/8S0FDjFBj8o', // Persuasion
          'https://www.youtube.com/embed/WDnV8WW0TJQ', // Handling Q&A
          'https://www.youtube.com/embed/SsjBMQjt0Y8', // Improvisation
          'https://www.youtube.com/embed/yoD8RMq2OkU', // Debate Skills
          'https://www.youtube.com/embed/VzZA6yspmDM', // Speech Writing
          'https://www.youtube.com/embed/YAIlpnwxUYA', // Confidence Building
          'https://www.youtube.com/embed/iCvmsMzlF7o', // Breathing Techniques
          'https://www.youtube.com/embed/eIho2S0ZahI', // Practice Methods
          'https://www.youtube.com/embed/Zx5J1veiLyg', // Professional Speaking
          'https://www.youtube.com/embed/XX8GiqcF_3w', // Final Speech
        ],
        '11': [ // Resume & LinkedIn
          'https://www.youtube.com/embed/Tt08KmFfIYQ', // Resume Writing
          'https://www.youtube.com/embed/y8YH0Qbu5h4', // LinkedIn Optimization
          'https://www.youtube.com/embed/u75JXgg3BPY', // ATS Resume
          'https://www.youtube.com/embed/BYUy1yvjHxE', // Resume Keywords
          'https://www.youtube.com/embed/aKjsy-b00QM', // Cover Letter
          'https://www.youtube.com/embed/ciKfSGSJs_g', // LinkedIn Profile
          'https://www.youtube.com/embed/H3dEfdQyMyQ', // LinkedIn Headline
          'https://www.youtube.com/embed/Jdg6KwpZAo4', // LinkedIn Summary
          'https://www.youtube.com/embed/z7SrJtQTTmE', // Networking on LinkedIn
          'https://www.youtube.com/embed/MPczQpMmuXk', // Job Search Strategy
          'https://www.youtube.com/embed/6bjN8BqKSdY', // Personal Brand
          'https://www.youtube.com/embed/iZ4bT10WyC4', // Portfolio Website
          'https://www.youtube.com/embed/CvL-69l3xxQ', // GitHub Profile
          'https://www.youtube.com/embed/TYoaOBNMiCo', // Online Presence
          'https://www.youtube.com/embed/BvDAJorQJRo', // Recruiter Tips
          'https://www.youtube.com/embed/iOSAAiXBuNc', // Applicant Tracking
          'https://www.youtube.com/embed/dGhAgOR0nHg', // Follow Up
          'https://www.youtube.com/embed/KMcgK5TpACA', // Salary Negotiation
          'https://www.youtube.com/embed/Y95eI-ek6TY', // Job Offers
          'https://www.youtube.com/embed/7sJxW5jhaIE', // Career Growth
        ],
        '12': [ // Leadership & Team Management
          'https://www.youtube.com/embed/lmyZMtPVodo', // Simon Sinek Leadership
          'https://www.youtube.com/embed/ReRcHdeUG9Y', // Management Skills
          'https://www.youtube.com/embed/fW8amMCVAJQ', // Team Building
          'https://www.youtube.com/embed/eIho2S0ZahI', // Communication
          'https://www.youtube.com/embed/u6XAPnuFjJc', // Motivation
          'https://www.youtube.com/embed/VZt7J5oqAgs', // Delegation
          'https://www.youtube.com/embed/wtl5UrrgU8c', // Feedback
          'https://www.youtube.com/embed/h-IvoNLcq0M', // Conflict Resolution
          'https://www.youtube.com/embed/ZkbWRFdmv68', // Decision Making
          'https://www.youtube.com/embed/O8K-E0k1SdU', // Problem Solving
          'https://www.youtube.com/embed/UF8uR6Z6KLc', // Performance Management
          'https://www.youtube.com/embed/l5nRb1s_zb8', // Coaching
          'https://www.youtube.com/embed/Y7m9eNoB3NU', // Emotional Intelligence
          'https://www.youtube.com/embed/qXJbg0K2L6Q', // Change Management
          'https://www.youtube.com/embed/d4qTCdgYkSs', // Strategy
          'https://www.youtube.com/embed/BKorP55Aqvg', // Vision
          'https://www.youtube.com/embed/azOmzumh0vQ', // Culture
          'https://www.youtube.com/embed/VZXALhwzJEc', // Remote Teams
          'https://www.youtube.com/embed/SYJWKcr6PqM', // Accountability
          'https://www.youtube.com/embed/0qYjVaT-tRA', // Project Management
        ],
        '13': [ // Personal Finance
          'https://www.youtube.com/embed/7WD6HbKUE38', // Personal Finance Basics
          'https://www.youtube.com/embed/sVKQn2S3cpM', // Budgeting 101
          'https://www.youtube.com/embed/MWO72cKOpLE', // How to Save Money
          'https://www.youtube.com/embed/3DlFT4saLJc', // Emergency Fund
          'https://www.youtube.com/embed/Vn8xYuS8Jwk', // Get Out of Debt
          'https://www.youtube.com/embed/aIhk8ZSF8fM', // Credit Score
          'https://www.youtube.com/embed/pMeVBJvvg74', // Credit Cards
          'https://www.youtube.com/embed/SJygfJDgH3A', // Student Loans
          'https://www.youtube.com/embed/4qPRZKmaxS0', // Debt Payoff
          'https://www.youtube.com/embed/fwe-PjrX23o', // Investing for Beginners
          'https://www.youtube.com/embed/p7HKvqRI_Bo', // Stock Market
          'https://www.youtube.com/embed/fvGLnthJDsg', // Index Funds
          'https://www.youtube.com/embed/1bMKayNTa5w', // Retirement Planning
          'https://www.youtube.com/embed/YL10H_EcB-E', // Real Estate Investing
          'https://www.youtube.com/embed/qfYq-VTSwjg', // Passive Income
          'https://www.youtube.com/embed/VZXALhwzJEc', // Side Hustles
          'https://www.youtube.com/embed/qYKrQJk_KQY', // Tax Basics
          'https://www.youtube.com/embed/6B2x2e3rF3w', // 401k Explained
          'https://www.youtube.com/embed/TudRnWM9t9g', // Roth IRA
          'https://www.youtube.com/embed/OI5kT57e2jI', // Financial Freedom
        ],
        '14': [ // Communication Skills
          'https://www.youtube.com/embed/AykYRO5d_lI', // Communication Course
          'https://www.youtube.com/embed/Skdj5ty_5R8', // Effective Communication
          'https://www.youtube.com/embed/HAnw168huqA', // Speaking Clearly
          'https://www.youtube.com/embed/xN5lJBXyq4s', // Active Listening
          'https://www.youtube.com/embed/bOJk2xTSOq4', // Body Language
          'https://www.youtube.com/embed/g-TKv_xOyJc', // Assertiveness
          'https://www.youtube.com/embed/dpOv5c3LM-0', // Difficult Conversations
          'https://www.youtube.com/embed/Ie-Mm47iN1U', // Conflict Resolution
          'https://www.youtube.com/embed/sTJ7geqKx0E', // Empathy
          'https://www.youtube.com/embed/SATEXoFBqWA', // Nonviolent Communication
          'https://www.youtube.com/embed/FpG_oCgxR-A', // Email Writing
          'https://www.youtube.com/embed/JqFzj4xQy6w', // Professional Writing
          'https://www.youtube.com/embed/C6bFMdHY4tA', // Presentation Skills
          'https://www.youtube.com/embed/XNVucblSr1g', // Storytelling
          'https://www.youtube.com/embed/BPRkIt6cYKk', // Persuasion
          'https://www.youtube.com/embed/Lc_kbNFIbWQ', // Networking
          'https://www.youtube.com/embed/uBWrpVrazzA', // Small Talk
          'https://www.youtube.com/embed/o-Ju2wIbXEY', // Interview Skills
          'https://www.youtube.com/embed/OgNEvpkQ7Dw', // Charisma
          'https://www.youtube.com/embed/R1vskiVDwl4', // Relationship Building
        ],
        '15': [ // Mental Wellness & Stress Management
          'https://www.youtube.com/embed/3nwwKbM_vJc', // Mental Health 101
          'https://www.youtube.com/embed/hnpQrMqDoqE', // Stress Management
          'https://www.youtube.com/embed/6p_yaNFSYao', // Mindfulness
          'https://www.youtube.com/embed/inpok4MKVLM', // Meditation Guide
          'https://www.youtube.com/embed/tybOi4hjZFQ', // Breathing Exercises
          'https://www.youtube.com/embed/WWloIAQpMcQ', // Anxiety Relief
          'https://www.youtube.com/embed/z-IR48Mb3W0', // Depression Help
          'https://www.youtube.com/embed/0ViaCs0k2jM', // CBT Techniques
          'https://www.youtube.com/embed/GXy__kBVq1M', // Positive Thinking
          'https://www.youtube.com/embed/WPPPFqsECz0', // Gratitude Practice
          'https://www.youtube.com/embed/nm1TxQj9IsQ', // Sleep Hygiene
          'https://www.youtube.com/embed/DsVzKCk066g', // Exercise Mental Health
          'https://www.youtube.com/embed/TlfRgn_o0QA', // Nutrition Mental Health
          'https://www.youtube.com/embed/aXItOY0sLRY', // Work-Life Balance
          'https://www.youtube.com/embed/rGLZa3kS4hI', // Burnout Prevention
          'https://www.youtube.com/embed/w6T02g5hnT4', // Self-Care Routine
          'https://www.youtube.com/embed/hULKrlzTnLU', // Journaling
          'https://www.youtube.com/embed/eyiEWB5pH1U', // Therapy Benefits
          'https://www.youtube.com/embed/NWH8N-BvhAw', // Build Resilience
          'https://www.youtube.com/embed/esPRsR-lmw0', // Mental Fitness
        ],
        '16': [ // Critical Thinking & Problem Solving
          'https://www.youtube.com/embed/Cum3k-Wglfw', // Critical Thinking Intro
          'https://www.youtube.com/embed/UFGj3mqKc5s', // Problem Solving Steps
          'https://www.youtube.com/embed/NKEhdsnKKHs', // Logic Basics
          'https://www.youtube.com/embed/Y5fBdpreJiU', // Analytical Thinking
          'https://www.youtube.com/embed/sN6ZgBKOtIc', // Better Decisions
          'https://www.youtube.com/embed/wEwGBIr_RIw', // Cognitive Biases
          'https://www.youtube.com/embed/Qe6SUUduVzI', // Logical Fallacies
          'https://www.youtube.com/embed/W_I7KvDfH0A', // Building Arguments
          'https://www.youtube.com/embed/r5Cjg44xRqo', // Evaluating Evidence
          'https://www.youtube.com/embed/URTpWcyHkGw', // Systems Thinking
          'https://www.youtube.com/embed/gyM6rx69iqg', // Creative Solutions
          'https://www.youtube.com/embed/_r0VX-aU_T8', // Design Thinking
          'https://www.youtube.com/embed/Pb5oIIPO62g', // Root Cause Analysis
          'https://www.youtube.com/embed/c89M-84AUFI', // Scientific Method
          'https://www.youtube.com/embed/jYofLWlF2wQ', // Data Analysis
          'https://www.youtube.com/embed/piJuIFoFbIA', // Research Methods
          'https://www.youtube.com/embed/H6vyOCl_ils', // Asking Questions
          'https://www.youtube.com/embed/Lsh1IH-VQmQ', // Metacognition
          'https://www.youtube.com/embed/T4KSRRDSI6E', // Complex Problems
          'https://www.youtube.com/embed/VJJv9zGGKwI', // Applied Thinking
        ],
        '17': [ // Academic Writing Excellence
          'https://www.youtube.com/embed/vkfXKQHKJG8', // Academic Writing Basics
          'https://www.youtube.com/embed/2m8v-CV0YjU', // Essay Structure
          'https://www.youtube.com/embed/g3mDv7t_bNE', // Research Papers
          'https://www.youtube.com/embed/TxHa7_dpKmY', // Essay Writing
          'https://www.youtube.com/embed/BdrzCZ_A7Zg', // Citations 101
          'https://www.youtube.com/embed/S0uwu6WrP7w', // Thesis Statements
          'https://www.youtube.com/embed/yVj4NcYynME', // Strong Introductions
          'https://www.youtube.com/embed/COMfjt-nB0s', // Body Paragraphs
          'https://www.youtube.com/embed/0JI4RlJZcLg', // Argument Building
          'https://www.youtube.com/embed/XddJySazvto', // Critical Analysis
          'https://www.youtube.com/embed/Ic_qIcbebPQ', // Literature Reviews
          'https://www.youtube.com/embed/JfFNRW27lGo', // Research Methods
          'https://www.youtube.com/embed/X5_B__N8J04', // APA Style
          'https://www.youtube.com/embed/fvGLnthJDsg', // MLA Format
          'https://www.youtube.com/embed/KGO_KRw6fzw', // Avoiding Plagiarism
          'https://www.youtube.com/embed/WqL2iHQYUWI', // Paraphrasing
          'https://www.youtube.com/embed/VnFrSK6N2mo', // Grammar Tips
          'https://www.youtube.com/embed/bQVT47Yy5mA', // Academic Tone
          'https://www.youtube.com/embed/7WD6HbKUE38', // Editing Process
          'https://www.youtube.com/embed/VZXALhwzJEc', // Final Paper
        ],
        '18': [ // Mathematics Fundamentals
          'https://www.youtube.com/embed/WUvTyaaNkzM', // Math Basics
          'https://www.youtube.com/embed/NybHckSEQBI', // Algebra 1
          'https://www.youtube.com/embed/gM95HHI4gLk', // Equations
          'https://www.youtube.com/embed/6j4aHLRcWVw', // Functions
          'https://www.youtube.com/embed/TrQ6fAcdzLk', // Graphs
          'https://www.youtube.com/embed/S0_qX4VJhMQ', // Trigonometry
          'https://www.youtube.com/embed/02vMvGnf5KA', // Precalculus
          'https://www.youtube.com/embed/WsQQvHm4lSw', // Limits
          'https://www.youtube.com/embed/3d6DsjIBzJ4', // Calculus 1
          'https://www.youtube.com/embed/WUvTyaaNkzM', // Derivatives
          'https://www.youtube.com/embed/rfG8ce4nNh0', // Integrals
          'https://www.youtube.com/embed/SrJMDKTebDg', // Calculus Applications
          'https://www.youtube.com/embed/V0xjK_6ZJnE', // Linear Algebra
          'https://www.youtube.com/embed/kjBOesZCoqc', // Matrices
          'https://www.youtube.com/embed/fNk_zzaMoSs', // Vectors
          'https://www.youtube.com/embed/xxpc-HPKN28', // Statistics
          'https://www.youtube.com/embed/I_dhPETvll8', // Probability
          'https://www.youtube.com/embed/SzZ6GpcfoQY', // Data Analysis
          'https://www.youtube.com/embed/LnEKDwwt8rQ', // Applied Math
          'https://www.youtube.com/embed/aircAruvnKk', // Math for ML
        ],
        '19': [ // Digital Marketing Essentials
          'https://www.youtube.com/embed/nU-IIXBWlS4', // Digital Marketing 101
          'https://www.youtube.com/embed/hF515-0Tduk', // SEO Tutorial
          'https://www.youtube.com/embed/jRBvHG4cOVY', // Social Media Marketing
          'https://www.youtube.com/embed/MEBp0jZ86p4', // Marketing Strategy
          'https://www.youtube.com/embed/n7BRzAARl7E', // Content Marketing
          'https://www.youtube.com/embed/xsVTqzratPs', // Google Ads
          'https://www.youtube.com/embed/M4xoHjjalTo', // Facebook Ads
          'https://www.youtube.com/embed/bk2V8Hoodj4', // Instagram Marketing
          'https://www.youtube.com/embed/OJyZ4F-yLaU', // LinkedIn Marketing
          'https://www.youtube.com/embed/YBPLg-GTlIg', // Email Marketing
          'https://www.youtube.com/embed/CEQOpJKm7LY', // Copywriting
          'https://www.youtube.com/embed/oThwP2aVp4k', // Google Analytics
          'https://www.youtube.com/embed/xsVTqzratPs', // SEO Advanced
          'https://www.youtube.com/embed/F5Plz8JOgOo', // Keyword Research
          'https://www.youtube.com/embed/XIh9DzL9QTI', // Brand Building
          'https://www.youtube.com/embed/aX0vvSWxLYo', // Target Audience
          'https://www.youtube.com/embed/K5hYqJM1lJ4', // Conversion Rate
          'https://www.youtube.com/embed/8LrQVUDq3wE', // Marketing Metrics
          'https://www.youtube.com/embed/V9AeSmMSlrI', // Ad Campaigns
          'https://www.youtube.com/embed/OI5kT57e2jI', // Growth Marketing
        ],
        '20': [ // UI/UX Design Principles
          'https://www.youtube.com/embed/c9Wg6Cb_YlU', // UI/UX Course
          'https://www.youtube.com/embed/YiLUYf4HDh4', // Design Basics
          'https://www.youtube.com/embed/t7eBB4PJCaw', // Design Principles
          'https://www.youtube.com/embed/wIuVvCuiJhU', // Color Theory
          'https://www.youtube.com/embed/sByzHoiYFX0', // Typography
          'https://www.youtube.com/embed/RFv7cYwg_Yc', // User Experience
          'https://www.youtube.com/embed/_lyzy-vChh4', // User Research
          'https://www.youtube.com/embed/Ovj4hFxko7c', // User Personas
          'https://www.youtube.com/embed/Q9ebg6GsjJI', // User Journey
          'https://www.youtube.com/embed/fL5qPgGJh_Q', // Wireframing
          'https://www.youtube.com/embed/0JCUH5daCCE', // Figma Tutorial
          'https://www.youtube.com/embed/FTFaQWZBqQ8', // Prototyping
          'https://www.youtube.com/embed/K3QWp4DLfmo', // Mobile Design
          'https://www.youtube.com/embed/YV2v_SDTXN0', // Web Design
          'https://www.youtube.com/embed/eBhBe_f0uWc', // Responsive Design
          'https://www.youtube.com/embed/6t_dYhXyYjI', // Accessibility
          'https://www.youtube.com/embed/zHAa-m16NGk', // Usability Testing
          'https://www.youtube.com/embed/TgqeRTwZvIo', // Design Systems
          'https://www.youtube.com/embed/O94kYyzqvTc', // UI Animations
          'https://www.youtube.com/embed/GyxQBTh3M5I', // Portfolio Project
        ],
      }
      
      const urls = videoUrls[courseId] || ['https://www.youtube.com/embed/dQw4w9WgXcQ']
      console.log('Creating lessons for course', courseId, 'with', urls.length, 'videos')
      
      // Create 4 weeks with 5 lessons each
      for (let week = 1; week <= 4; week++) {
        for (let lesson = 1; lesson <= 5; lesson++) {
          const lessonIndex = (week - 1) * 5 + lesson - 1
          newLessons.push({
            id: `${courseId}-w${week}-l${lesson}`,
            courseId,
            weekNumber: week,
            title: `Week ${week}, Lesson ${lesson}: ${course?.title || 'Course'} Fundamentals`,
            type: 'Video', // All lessons are videos now
            contentUrl: urls[lessonIndex % urls.length],
            content: 'This lesson covers important concepts. Watch the video and take notes!',
            duration: 30,
            completed: false
          })
        }
      }
      
      console.log('Created', newLessons.length, 'lessons for course', courseId)
      setLessons([...lessons, ...newLessons])
    }
  }

  const updateCourseProgress = (courseId: string, progress: number) => {
    setCourses(courses.map(c => 
      c.id === courseId ? { ...c, progress, lastAccessed: new Date().toISOString() } : c
    ))
  }

  const completeLesson = (lessonId: string, confidence: number, note: string) => {
    setLessons(lessons.map(l => 
      l.id === lessonId ? { ...l, completed: true, notes: note, confidence } : l
    ))
    
    // Update course progress
    const lesson = lessons.find(l => l.id === lessonId)
    if (lesson) {
      const courseLessons = lessons.filter(l => l.courseId === lesson.courseId)
      const completed = courseLessons.filter(l => l.completed || l.id === lessonId).length
      const progress = (completed / courseLessons.length) * 100
      updateCourseProgress(lesson.courseId, progress)
    }
  }

  const addCourseNote = (courseId: string, lessonId: string, content: string, highlighted: boolean = false) => {
    const note: CourseNote = {
      id: Date.now().toString(),
      courseId,
      lessonId,
      content,
      timestamp: new Date().toISOString(),
      highlighted
    }
    setCourseNotes([...courseNotes, note])
  }

  const deleteCourseNote = (id: string) => {
    setCourseNotes(courseNotes.filter(n => n.id !== id))
  }

  const addPractice = (lessonId: string, question: string) => {
    const practice: Practice = {
      id: Date.now().toString(),
      lessonId,
      question,
      completed: false
    }
    setPractices([...practices, practice])
  }

  const submitPracticeAnswer = (id: string, answer: string) => {
    setPractices(practices.map(p => 
      p.id === id ? { ...p, answer, completed: true } : p
    ))
  }

  const createStudyPlan = (courseId: string, dailyGoal: number, studyDays: string[]) => {
    const plan: StudyPlan = {
      id: Date.now().toString(),
      courseId,
      dailyGoal,
      studyDays
    }
    setStudyPlans([...studyPlans, plan])
  }

  // Original Skill Operations
  const addSkill = () => {
    if (!newSkill.name) return
    
    const skill: Skill = {
      id: Date.now().toString(),
      name: newSkill.name,
      category: newSkill.category,
      level: newSkill.level,
      targetLevel: newSkill.targetLevel,
      description: newSkill.description || undefined,
      totalHours: 0,
      streak: 0,
      lastPracticed: undefined,
      milestones: [],
      badges: []
    }
    
    setSkills([...skills, skill])
    setNewSkill({ name: '', category: 'Coding', level: 1, targetLevel: 5, description: '' })
    
    // Check for badges
    setTimeout(() => checkAndAwardBadges(), 500)
  }

  const updateSkillLevel = (id: string, newLevel: number) => {
    setSkills(skills.map(s => {
      if (s.id === id) {
        const updatedSkill = { ...s, level: newLevel }
        updatedSkill.milestones = getMilestones(updatedSkill)
        return updatedSkill
      }
      return s
    }))
    
    // Check for badges
    setTimeout(() => checkAndAwardBadges(), 500)
  }

  const deleteSkill = (id: string) => {
    setSkills(skills.filter(s => s.id !== id))
  }

  const addSession = () => {
    if (!newSession.skillName || !newSession.date) return
    
    const session: LearningSession = {
      id: Date.now().toString(),
      skillName: newSession.skillName,
      duration: newSession.duration,
      date: newSession.date,
      quality: newSession.quality,
      energyBefore: newSession.energyBefore,
      energyAfter: newSession.energyAfter,
      note: newSession.note || undefined,
      completed: newSession.completed
    }
    
    setSessions([session, ...sessions])
    
    // Update skill stats
    setSkills(skills.map(s => {
      if (s.name === newSession.skillName) {
        return {
          ...s,
          totalHours: (s.totalHours || 0) + (newSession.duration / 60),
          lastPracticed: newSession.date,
          streak: updateSkillStreak(s.name)
        }
      }
      return s
    }))
    
    setNewSession({
      skillName: '',
      duration: 30,
      date: new Date().toISOString().split('T')[0],
      quality: 'Medium',
      energyBefore: 3,
      energyAfter: 3,
      note: '',
      completed: true
    })
    
    // Check for new badges
    setTimeout(() => {
      const newBadges = checkAndAwardBadges()
      if (newBadges.length > 0) {
        // Show notification for new badges (you could add a toast notification here)
        console.log('New badges earned:', newBadges)
      }
    }, 500)
  }

  const deleteSession = (id: string) => {
    setSessions(sessions.filter(s => s.id !== id))
  }

  const addResource = () => {
    if (!newResource.skillName || !newResource.title) return
    
    const resource: Resource = {
      id: Date.now().toString(),
      skillName: newResource.skillName,
      title: newResource.title,
      url: newResource.url || undefined,
      type: newResource.type,
      completed: false,
      notes: newResource.notes || undefined
    }
    
    setResources([...resources, resource])
    setNewResource({ skillName: '', title: '', url: '', type: 'Article', notes: '' })
  }

  const toggleResource = (id: string) => {
    setResources(resources.map(r => r.id === id ? { ...r, completed: !r.completed } : r))
  }

  const deleteResource = (id: string) => {
    setResources(resources.filter(r => r.id !== id))
  }

  const addGoal = () => {
    if (!newGoal.skillName || !newGoal.description || !newGoal.targetDate) return
    
    const goal: LearningGoal = {
      id: Date.now().toString(),
      skillName: newGoal.skillName,
      description: newGoal.description,
      targetDate: newGoal.targetDate,
      completed: false
    }
    
    setGoals([...goals, goal])
    setNewGoal({ skillName: '', description: '', targetDate: '' })
  }

  const toggleGoal = (id: string) => {
    setGoals(goals.map(g => g.id === id ? { ...g, completed: !g.completed } : g))
  }

  const deleteGoal = (id: string) => {
    setGoals(goals.filter(g => g.id !== id))
  }

  // ==============================
  // WORKSPACE FUNCTIONS
  // ==============================
  
  // Start Work Session
  const startWorkSession = (skillName?: string, resourceUrl?: string) => {
    const newSession: WorkSession = {
      id: Date.now().toString(),
      skillName,
      taskName: undefined,
      sessionGoal: '',
      startTime: new Date().toISOString(),
      totalMinutes: 0,
      notes: '',
      resourceUrl,
      resourceType: resourceUrl?.includes('youtube') ? 'YouTube' : resourceUrl?.includes('.pdf') ? 'PDF' : 'Article',
      focusQuality: 'Medium',
      distractions: [],
      completed: false,
      applied: false
    }
    
    setCurrentWorkSession(newSession)
    setCurrentNote('')
    setTimerSeconds(0)
    setIsTimerRunning(true)
    setIsWorkspaceActive(true)
    if (resourceUrl) setShowResourceViewer(true)
  }

  // Resume Last Session
  const resumeLastSession = () => {
    const lastSession = workSessions[0]
    if (lastSession && !lastSession.completed) {
      setCurrentWorkSession(lastSession)
      setCurrentNote(lastSession.notes)
      setTimerSeconds(lastSession.totalMinutes * 60)
      setIsTimerRunning(false)
      setIsWorkspaceActive(true)
      if (lastSession.resourceUrl) setShowResourceViewer(true)
    }
  }

  // Toggle Timer
  const toggleTimer = () => {
    setIsTimerRunning(!isTimerRunning)
  }

  // Add Distraction
  const addDistraction = (reason: string) => {
    if (!currentWorkSession) return
    const distraction = {
      time: new Date().toISOString(),
      reason
    }
    setCurrentWorkSession({
      ...currentWorkSession,
      distractions: [...currentWorkSession.distractions, distraction]
    })
  }

  // Complete Session with Reflection
  const completeSession = (confidence: number, nextStep: string) => {
    if (!currentWorkSession) return
    
    const completedSession: WorkSession = {
      ...currentWorkSession,
      endTime: new Date().toISOString(),
      completed: true,
      confidence,
      nextStep,
      notes: currentNote
    }
    
    setWorkSessions([completedSession, ...workSessions])
    
    // Save as LearningSession too
    if (currentWorkSession.skillName) {
      const learningSession: LearningSession = {
        id: Date.now().toString(),
        skillName: currentWorkSession.skillName,
        duration: completedSession.totalMinutes,
        date: new Date().toISOString().split('T')[0],
        quality: completedSession.focusQuality,
        energyBefore: 3,
        energyAfter: confidence,
        note: currentNote,
        completed: true
      }
      setSessions([learningSession, ...sessions])
    }
    
    setCurrentWorkSession(null)
    setIsWorkspaceActive(false)
    setIsTimerRunning(false)
    setShowReflection(false)
  }

  // Exit Workspace
  const exitWorkspace = () => {
    if (currentWorkSession && !currentWorkSession.completed) {
      // Save as draft
      setWorkSessions([currentWorkSession, ...workSessions])
    }
    setCurrentWorkSession(null)
    setIsWorkspaceActive(false)
    setIsTimerRunning(false)
    setShowReflection(false)
  }

  // Save Note
  const saveNote = () => {
    if (!currentNote.trim()) return
    
    const note: Note = {
      id: Date.now().toString(),
      skillName: currentWorkSession?.skillName,
      sessionId: currentWorkSession?.id,
      content: currentNote,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    
    setNotes([note, ...notes])
  }

  // Format Timer Display
  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  // ==============================
  // RENDER
  // ==============================
  const learningTimeWeek = getLearningTimeThisWeek()
  const learningStreak = getLearningStreak()
  const smartInsights = getSmartInsights()
  const radarData = getSkillRadarData()
  const totalHoursAllTime = (sessions.reduce((sum, s) => sum + s.duration, 0) / 60).toFixed(1)

  // Show Workspace if active
  if (isWorkspaceActive && currentWorkSession) {
    return (
      <div className={`${isFullscreen ? 'fixed inset-0 z-50' : 'min-h-screen'} bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950`}>
        {/* Workspace Header */}
        <div className="bg-gradient-to-r from-indigo-900/50 to-blue-900/50 border-b border-white/10 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={exitWorkspace}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
              <div>
                <h2 className="text-xl font-bold text-white">{currentWorkSession.skillName || 'Study Session'}</h2>
                <p className="text-sm text-gray-400">{currentWorkSession.sessionGoal || 'Focus mode active'}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Timer */}
              <div className="bg-black/30 rounded-xl px-6 py-3">
                <div className="text-3xl font-mono font-bold text-cyan-400">{formatTime(timerSeconds)}</div>
              </div>
              
              {/* Timer Controls */}
              <button
                onClick={toggleTimer}
                className={`w-12 h-12 rounded-xl ${isTimerRunning ? 'bg-orange-500' : 'bg-green-500'} flex items-center justify-center hover:scale-105 transition-transform`}
              >
                {isTimerRunning ? <Pause className="w-6 h-6 text-white" /> : <Play className="w-6 h-6 text-white" />}
              </button>
              
              <button
                onClick={() => setIsFullscreen(!isFullscreen)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Main Workspace Area */}
        <div className="flex h-[calc(100vh-80px)]">
          {/* Resource Viewer (Left) */}
          {showResourceViewer && currentWorkSession.resourceUrl && (
            <div className="w-1/2 border-r border-white/10 p-6 overflow-auto">
              <div className="bg-white/5 rounded-2xl p-6 h-full">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-white flex items-center">
                    <ExternalLink className="w-5 h-5 mr-2 text-blue-400" />
                    Resource Viewer
                  </h3>
                  <button
                    onClick={() => setShowResourceViewer(false)}
                    className="text-gray-400 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                {currentWorkSession.resourceType === 'YouTube' && (
                  <iframe
                    src={currentWorkSession.resourceUrl.replace('watch?v=', 'embed/')}
                    className="w-full h-[500px] rounded-xl"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                )}
                
                {currentWorkSession.resourceType !== 'YouTube' && (
                  <div className="text-center py-12">
                    <ExternalLink className="w-16 h-16 mx-auto mb-4 text-gray-600" />
                    <p className="text-gray-400 mb-4">Open resource in new tab:</p>
                    <a
                      href={currentWorkSession.resourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 inline-flex items-center space-x-2"
                    >
                      <span>Open Link</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}
          
          {/* Notes & Practice Editor (Right) */}
          <div className={`${showResourceViewer ? 'w-1/2' : 'w-full'} p-6 flex flex-col`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white flex items-center">
                <FileText className="w-5 h-5 mr-2 text-green-400" />
                Session Notes
              </h3>
              <button
                onClick={saveNote}
                className="px-4 py-2 bg-green-500 text-white rounded-xl hover:bg-green-600 flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>Save</span>
              </button>
            </div>
            
            <textarea
              value={currentNote}
              onChange={(e) => setCurrentNote(e.target.value)}
              placeholder="Take notes, write code, solve problems...

Tips:
- Document what you're learning
- Write down key concepts
- Solve practice problems
- Plan next steps

Auto-saves every second!"
              className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-6 text-white placeholder-gray-500 focus:border-blue-400 focus:outline-none resize-none font-mono text-sm"
            />
            
            {/* Bottom Actions */}
            <div className="mt-4 grid grid-cols-3 gap-3">
              <button
                onClick={() => addDistraction('Phone')}
                className="px-4 py-3 bg-red-500/20 text-red-400 rounded-xl hover:bg-red-500/30 text-sm"
              >
                📱 Phone
              </button>
              <button
                onClick={() => addDistraction('Thoughts')}
                className="px-4 py-3 bg-orange-500/20 text-orange-400 rounded-xl hover:bg-orange-500/30 text-sm"
              >
                💭 Thoughts
              </button>
              <button
                onClick={() => addDistraction('Fatigue')}
                className="px-4 py-3 bg-yellow-500/20 text-yellow-400 rounded-xl hover:bg-yellow-500/30 text-sm"
              >
                😴 Fatigue
              </button>
            </div>
            
            <div className="mt-4 text-sm text-gray-400">
              Distractions logged: {currentWorkSession.distractions.length}
            </div>
            
            {/* Complete Session Button */}
            <button
              onClick={() => setShowReflection(true)}
              className="mt-6 w-full py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold rounded-2xl hover:shadow-lg transform hover:scale-105 transition-all"
            >
              Complete Session & Reflect
            </button>
          </div>
        </div>

        {/* Reflection Modal */}
        {showReflection && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-3xl p-8 max-w-2xl w-full border border-white/10">
              <h2 className="text-2xl font-black text-white mb-6 flex items-center">
                <Lightbulb className="w-7 h-7 mr-3 text-yellow-400" />
                Session Reflection
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="text-sm text-gray-400 mb-3 block">What did you complete?</label>
                  <textarea
                    value={currentWorkSession.sessionGoal}
                    onChange={(e) => setCurrentWorkSession({ ...currentWorkSession, sessionGoal: e.target.value })}
                    placeholder="Describe what you accomplished..."
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-green-400 focus:outline-none resize-none"
                    rows={3}
                  />
                </div>
                
                <div>
                  <label className="text-sm text-gray-400 mb-3 block">Confidence Level (1-5)</label>
                  <div className="flex space-x-2">
                    {[1, 2, 3, 4, 5].map(level => (
                      <button
                        key={level}
                        onClick={() => setCurrentWorkSession({ ...currentWorkSession, confidence: level })}
                        className={`flex-1 py-3 rounded-xl font-bold transition-all ${
                          currentWorkSession.confidence === level
                            ? 'bg-blue-500 text-white'
                            : 'bg-white/5 text-gray-400 hover:bg-white/10'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="text-sm text-gray-400 mb-3 block">Next Step</label>
                  <input
                    type="text"
                    value={currentWorkSession.nextStep || ''}
                    onChange={(e) => setCurrentWorkSession({ ...currentWorkSession, nextStep: e.target.value })}
                    placeholder="What will you do next time?"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-green-400 focus:outline-none"
                  />
                </div>
                
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="applied"
                    checked={currentWorkSession.applied}
                    onChange={(e) => setCurrentWorkSession({ ...currentWorkSession, applied: e.target.checked })}
                    className="w-5 h-5 rounded"
                  />
                  <label htmlFor="applied" className="text-white">I applied this knowledge to a real project</label>
                </div>
                
                <div className="flex space-x-3">
                  <button
                    onClick={() => setShowReflection(false)}
                    className="flex-1 py-3 bg-gray-700 text-white rounded-xl hover:bg-gray-600"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => completeSession(currentWorkSession.confidence || 3, currentWorkSession.nextStep || '')}
                    className="flex-1 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold rounded-xl hover:shadow-lg"
                  >
                    Save & Finish
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 p-4 md:p-6 space-y-6 md:space-y-8">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-indigo-500/20 to-transparent rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 left-1/4 w-[800px] h-[800px] bg-gradient-to-tl from-blue-500/20 to-transparent rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="relative z-10 space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-2xl border border-white/10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-2">Learning & Skill Growth 📚</h1>
              <p className="text-indigo-100 text-sm md:text-base lg:text-lg">Master skills, track progress, never stop growing</p>
              <p className="text-indigo-200/80 text-xs md:text-sm mt-2">✨ Track study time • Build learning streaks • Level up skills • All data private on your device</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-center bg-white/10 rounded-2xl p-4">
                <div className="text-3xl font-black text-white">{courses.filter(c => c.enrolled).length}</div>
                <div className="text-xs text-indigo-200">My Courses</div>
              </div>
              <div className="text-center bg-white/10 rounded-2xl p-4">
                <div className="text-3xl font-black text-white">{totalHoursAllTime}</div>
                <div className="text-xs text-indigo-200">Hours Total</div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-2 bg-slate-900/50 rounded-2xl p-2 border border-white/10">
          <button
            onClick={() => setCurrentView('courses')}
            className={`flex-1 py-3 px-6 rounded-xl font-bold transition-all ${
              currentView === 'courses' || currentView === 'course-detail' || currentView === 'lesson'
                ? 'bg-gradient-to-r from-indigo-500 to-blue-500 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <GraduationCap className="w-5 h-5 inline mr-2" />
            My Courses
          </button>
          <button
            onClick={() => setCurrentView('dashboard')}
            className={`flex-1 py-3 px-6 rounded-xl font-bold transition-all ${
              currentView === 'dashboard'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Target className="w-5 h-5 inline mr-2" />
            Skills & Progress
          </button>
        </div>

        {/* COURSE LIBRARY VIEW */}
        {currentView === 'courses' && (
          <>
            <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
              <h2 className="text-2xl md:text-3xl font-black text-white mb-6">Course Library</h2>
              
              {/* Category Filter */}
              <div className="flex flex-wrap gap-3 mb-6">
                <button className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-blue-500 text-white font-semibold rounded-xl">
                  All Courses
                </button>
                {Object.keys(courseCategoryConfig).map(cat => {
                  const config = courseCategoryConfig[cat as keyof typeof courseCategoryConfig]
                  const Icon = config.icon
                  return (
                    <button key={cat} className="px-4 py-2 bg-white/5 text-gray-300 font-semibold rounded-xl hover:bg-white/10 transition-all">
                      <Icon className="w-4 h-4 inline mr-2" style={{ color: config.color }} />
                      {cat}
                    </button>
                  )
                })}
              </div>

              {/* Course Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map(course => {
                  const CategoryIcon = courseCategoryConfig[course.category].icon
                  return (
                    <div 
                      key={course.id}
                      className="bg-gradient-to-br from-white/5 to-white/10 rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all cursor-pointer group"
                      onClick={() => {
                        setSelectedCourse(course)
                        setCurrentView('course-detail')
                      }}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-12 h-12 bg-gradient-to-br ${courseCategoryConfig[course.category].gradient} rounded-xl flex items-center justify-center`}>
                          <CategoryIcon className="w-6 h-6 text-white" />
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          course.level === 'Beginner' ? 'bg-green-500/20 text-green-400' :
                          course.level === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-red-500/20 text-red-400'
                        }`}>
                          {course.level}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                        {course.title}
                      </h3>
                      <p className="text-sm text-gray-400 mb-4">{course.description}</p>

                      <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                        <span>⏱ {course.duration}</span>
                        <span>👤 {course.instructor}</span>
                      </div>

                      {course.enrolled && (
                        <div className="mb-4">
                          <div className="flex items-center justify-between text-sm mb-2">
                            <span className="text-gray-400">Progress</span>
                            <span className="text-blue-400 font-bold">{Math.round(course.progress)}%</span>
                          </div>
                          <div className="h-2 bg-black/20 rounded-full overflow-hidden">
                            <div 
                              className={`h-full bg-gradient-to-r ${courseCategoryConfig[course.category].gradient} rounded-full transition-all duration-500`}
                              style={{ width: `${course.progress}%` }}
                            ></div>
                          </div>
                        </div>
                      )}

                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          if (!course.enrolled) {
                            enrollCourse(course.id)
                            // Wait a moment for state to update before navigating
                            setTimeout(() => {
                              setSelectedCourse(courses.find(c => c.id === course.id) || course)
                              setCurrentView('course-detail')
                            }, 100)
                          } else {
                            setSelectedCourse(course)
                            setCurrentView('course-detail')
                          }
                        }}
                        className={`w-full py-3 rounded-xl font-bold transition-all ${
                          course.enrolled
                            ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:shadow-lg'
                            : 'bg-gradient-to-r from-indigo-500 to-blue-500 text-white hover:shadow-lg'
                        }`}
                      >
                        {course.enrolled ? 'Continue Learning' : 'Enroll Now'}
                      </button>
                    </div>
                  )
                })}
              </div>
            </div>
          </>
        )}

        {/* COURSE DETAIL VIEW */}
        {currentView === 'course-detail' && selectedCourse && (
          <>
            <button
              onClick={() => setCurrentView('courses')}
              className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Courses</span>
            </button>

            <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <h1 className="text-3xl font-black text-white mb-3">{selectedCourse.title}</h1>
                  <p className="text-gray-300 mb-4">{selectedCourse.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {selectedCourse.skillTags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center space-x-6 text-sm text-gray-400 mb-4">
                    <span>📅 {selectedCourse.duration}</span>
                    <span>👤 {selectedCourse.instructor}</span>
                    <span className={`px-3 py-1 rounded-full font-bold ${
                      selectedCourse.level === 'Beginner' ? 'bg-green-500/20 text-green-400' :
                      selectedCourse.level === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {selectedCourse.level}
                    </span>
                  </div>

                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-white mb-2">Learning Outcomes</h3>
                    <ul className="space-y-2">
                      {selectedCourse.learningOutcomes.map((outcome, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-gray-300">
                          <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="w-48 text-center">
                  <div className="relative w-32 h-32 mx-auto mb-4">
                    <svg className="transform -rotate-90 w-32 h-32">
                      <circle cx="64" cy="64" r="56" stroke="#1e293b" strokeWidth="8" fill="none" />
                      <circle 
                        cx="64" 
                        cy="64" 
                        r="56" 
                        stroke="#3b82f6"
                        strokeWidth="8" 
                        fill="none"
                        strokeDasharray={`${(selectedCourse.progress / 100) * 352} 352`}
                        strokeLinecap="round"
                        className="transition-all duration-1000"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="text-3xl font-black text-blue-400">{Math.round(selectedCourse.progress)}%</div>
                      <div className="text-xs text-gray-400">Complete</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Week Structure (Mock - in real app this would come from lessons data) */}
              <div className="space-y-4">
                <h2 className="text-2xl font-black text-white mb-4">Course Content</h2>
                
                {[1, 2, 3, 4].map(week => (
                  <div key={week} className="bg-white/5 rounded-2xl p-6 border border-white/10">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold text-white">Week {week}</h3>
                      <span className="text-sm text-gray-400">0/5 lessons</span>
                    </div>
                    
                    <div className="space-y-2">
                      {[1, 2, 3, 4, 5].map(lessonNum => {
                        const lessonId = `${selectedCourse?.id}-w${week}-l${lessonNum}`
                        const lesson = lessons.find(l => l.id === lessonId)
                        
                        return (
                          <div 
                            key={lessonNum}
                            className={`flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all ${lesson ? 'cursor-pointer' : 'cursor-not-allowed opacity-50'}`}
                            onClick={() => {
                              if (lesson) {
                                setSelectedLesson(lesson)
                                setCurrentView('lesson')
                              } else {
                                console.log('Lesson not found. Try refreshing the course page.')
                              }
                            }}
                          >
                            <div className="flex items-center space-x-3">
                              <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                                lesson?.completed ? 'bg-green-500 border-green-500' : 'border-gray-600'
                              }`}>
                                {lesson?.completed ? (
                                  <CheckCircle2 className="w-4 h-4 text-white" />
                                ) : (
                                  <span className="text-xs text-gray-400">{lessonNum}</span>
                                )}
                              </div>
                              <div>
                                <h4 className="text-white font-semibold">
                                  {lesson?.title || `Lesson ${lessonNum}: Introduction to Topic`}
                                </h4>
                                <p className="text-sm text-gray-400">
                                  {lesson?.type || 'Video'} • {lesson?.duration || 15} mins
                                </p>
                              </div>
                            </div>
                            <ChevronRight className="w-5 h-5 text-gray-400" />
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* LESSON VIEW */}
        {currentView === 'lesson' && (
          <>
            <button
              onClick={() => setCurrentView('course-detail')}
              className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Course</span>
            </button>

            <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
              <h1 className="text-2xl font-black text-white mb-6">{selectedLesson?.title || 'Lesson'}</h1>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Video/Content Area */}
                <div className="space-y-4">
                  {selectedLesson?.type === 'Video' && (
                    <div className="aspect-video bg-black rounded-2xl overflow-hidden">
                      <iframe
                        className="w-full h-full"
                        src={selectedLesson?.contentUrl || "https://www.youtube.com/embed/dQw4w9WgXcQ"}
                        title={selectedLesson?.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  )}
                  
                  {selectedLesson?.type === 'Reading' && (
                    <div className="aspect-video bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-2xl p-6 overflow-auto">
                      <div className="prose prose-invert max-w-none">
                        <p className="text-gray-300 leading-relaxed">
                          {selectedLesson?.content || 'Reading content will appear here...'}
                        </p>
                      </div>
                    </div>
                  )}

                  {selectedLesson?.type === 'Practice' && (
                    <div className="aspect-video bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-2xl p-6 flex items-center justify-center">
                      <div className="text-center">
                        <Code className="w-16 h-16 text-green-400 mx-auto mb-4" />
                        <p className="text-white font-semibold">Practice Exercise</p>
                        <p className="text-gray-400 text-sm">Interactive coding challenge coming soon</p>
                      </div>
                    </div>
                  )}

                  <div className="bg-white/5 rounded-2xl p-6">
                    <h3 className="text-lg font-bold text-white mb-3">Lesson Content</h3>
                    <p className="text-gray-300 leading-relaxed mb-4">
                      {selectedLesson?.content || 'This lesson covers fundamental concepts that will help you build a strong foundation in this topic.'}
                    </p>

                    <h4 className="text-white font-semibold mb-2">Key Points:</h4>
                    <ul className="space-y-2 text-gray-300">
                      <li>• Understanding the core concepts</li>
                      <li>• Practical applications and examples</li>
                      <li>• Best practices and common patterns</li>
                    </ul>
                  </div>

                  {/* Complete Lesson */}
                  <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-2xl p-6 border border-green-500/30">
                    <h3 className="text-white font-bold mb-3">How confident do you feel?</h3>
                    <div className="flex gap-2 mb-4">
                      {[1, 2, 3, 4, 5].map(level => (
                        <button key={level} className="flex-1 py-2 bg-white/10 hover:bg-green-500 rounded-lg text-white transition-all">
                          {level}
                        </button>
                      ))}
                    </div>
                    <button className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold rounded-xl hover:shadow-lg">
                      Mark as Complete
                    </button>
                  </div>
                </div>

                {/* Notes Panel */}
                <div className="bg-white/5 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                    <Edit3 className="w-5 h-5 mr-2 text-blue-400" />
                    Lesson Notes
                  </h3>
                  
                  <textarea
                    value={lessonNote}
                    onChange={(e) => setLessonNote(e.target.value)}
                    placeholder="Take notes while learning..."
                    className="w-full h-64 px-4 py-3 bg-black/20 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-blue-400 focus:outline-none resize-none mb-4"
                  />
                  
                  <button
                    onClick={() => {
                      if (selectedCourse && lessonNote) {
                        addCourseNote(selectedCourse.id, 'lesson-1', lessonNote)
                        setLessonNote('')
                      }
                    }}
                    className="w-full py-3 bg-blue-500 text-white font-semibold rounded-xl hover:bg-blue-600 transition-all flex items-center justify-center space-x-2"
                  >
                    <Save className="w-5 h-5" />
                    <span>Save Note</span>
                  </button>

                  {/* Saved Notes */}
                  <div className="mt-6 space-y-3">
                    <h4 className="text-white font-semibold text-sm">Your Notes</h4>
                    {courseNotes
                      .filter(n => n.courseId === selectedCourse?.id)
                      .map(note => (
                        <div key={note.id} className="bg-black/20 rounded-xl p-4">
                          <p className="text-gray-300 text-sm mb-2">{note.content}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-500">{new Date(note.timestamp).toLocaleString()}</span>
                            <button onClick={() => deleteCourseNote(note.id)} className="text-red-400 hover:text-red-300">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* SKILLS & PROGRESS DASHBOARD (Original View) */}
        {currentView === 'dashboard' && (
          <>
        {/* Learning Streak & Smart Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Learning Streak */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-black text-white mb-2 flex items-center">
                  <Flame className="w-7 h-7 mr-3 text-orange-400" />
                  Learning Streak
                </h2>
                <p className="text-gray-400 text-sm">Consecutive days of learning</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-black text-orange-400">{learningStreak}</div>
                <div className="text-xs text-gray-400">days</div>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-2 text-4xl">
              {Array.from({ length: Math.min(learningStreak, 7) }, (_, i) => (
                <span key={i}>🔥</span>
              ))}
              {learningStreak === 0 && <span className="text-gray-600">💤</span>}
            </div>
          </div>

          {/* Smart Insights */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center">
              <Sparkles className="w-7 h-7 mr-3 text-yellow-400" />
              Smart Insights
            </h2>
            <div className="space-y-3">
              {smartInsights.map((insight, idx) => (
                <div key={idx} className="bg-white/5 rounded-xl p-4 flex items-start space-x-3">
                  <insight.icon className={`w-5 h-5 ${insight.color} flex-shrink-0 mt-0.5`} />
                  <p className={`text-sm font-medium ${insight.color}`}>{insight.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Learning Time This Week */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
          <h2 className="text-2xl font-black text-white mb-6">Learning Time This Week</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={learningTimeWeek}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="day" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" label={{ value: 'Minutes', angle: -90, position: 'insideLeft', fill: '#94a3b8' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#fff' }}
                formatter={(value: any) => [`${value} min`, 'Study Time']}
              />
              <Bar dataKey="minutes" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Skill Cards */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl md:text-3xl font-black text-white">Your Skills</h2>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-blue-500 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
              >
                Grid
              </button>
              <button
                onClick={() => setViewMode('detailed')}
                className={`px-3 py-2 rounded-lg transition-all ${viewMode === 'detailed' ? 'bg-blue-500 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
              >
                Detailed
              </button>
            </div>
          </div>
          
          {/* Achievements Banner */}
          <div className="mb-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-xl p-4 border border-orange-500/30">
              <div className="flex items-center space-x-2 mb-1">
                <Flame className="w-5 h-5 text-orange-400" />
                <span className="text-sm text-gray-300">Current Streak</span>
              </div>
              <p className="text-2xl font-bold text-white">{getCurrentStreak()} days</p>
            </div>
            <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl p-4 border border-purple-500/30">
              <div className="flex items-center space-x-2 mb-1">
                <Award className="w-5 h-5 text-purple-400" />
                <span className="text-sm text-gray-300">Badges Earned</span>
              </div>
              <p className="text-2xl font-bold text-white">{badges.filter(b => b.earned).length}</p>
            </div>
            <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl p-4 border border-blue-500/30">
              <div className="flex items-center space-x-2 mb-1">
                <Clock className="w-5 h-5 text-blue-400" />
                <span className="text-sm text-gray-300">Total Hours</span>
              </div>
              <p className="text-2xl font-bold text-white">{(sessions.reduce((sum, s) => sum + s.duration, 0) / 60).toFixed(1)}</p>
            </div>
            <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl p-4 border border-green-500/30">
              <div className="flex items-center space-x-2 mb-1">
                <Target className="w-5 h-5 text-green-400" />
                <span className="text-sm text-gray-300">Skills Mastered</span>
              </div>
              <p className="text-2xl font-bold text-white">{skills.filter(s => s.level >= s.targetLevel).length}</p>
            </div>
          </div>

          {/* Recent Badges */}
          {badges.filter(b => b.earned).length > 0 && (
            <div className="mb-6 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-2xl p-4 border border-yellow-500/30">
              <h3 className="text-lg font-bold text-white mb-3 flex items-center">
                <Award className="w-5 h-5 mr-2 text-yellow-400" />
                Recent Achievements
              </h3>
              <div className="flex flex-wrap gap-2">
                {badges.filter(b => b.earned).slice(0, 6).map(badge => (
                  <div
                    key={badge.id}
                    className="px-4 py-2 bg-white/5 rounded-xl border border-white/10 hover:border-white/30 transition-all cursor-pointer group"
                    title={badge.description}
                  >
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl">{badge.icon}</span>
                      <div>
                        <p className="text-sm font-semibold text-white group-hover:text-yellow-400 transition-colors">{badge.name}</p>
                        <p className="text-xs text-gray-400">{badge.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {skills.length > 0 ? (
            viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {skills.map(skill => {
                  const CategoryIcon = categoryConfig[skill.category].icon
                  const progress = (skill.level / skill.targetLevel) * 100
                  const milestones = getMilestones(skill)
                  const totalHours = getSkillTotalHours(skill.name)
                  
                  return (
                    <div key={skill.id} className="bg-gradient-to-br from-white/5 to-white/10 rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all group">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className={`w-10 h-10 ${categoryConfig[skill.category].bgColor} rounded-xl flex items-center justify-center`}>
                            <CategoryIcon className="w-5 h-5" style={{ color: categoryConfig[skill.category].color }} />
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">{skill.name}</h3>
                            <p className="text-xs text-gray-400">{skill.category}</p>
                          </div>
                        </div>
                        <button onClick={() => deleteSkill(skill.id)} className="text-red-400 hover:text-red-300 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      
                      {/* Stats Row */}
                      <div className="flex items-center space-x-4 mb-3 text-xs">
                        {skill.streak && skill.streak > 0 && (
                          <div className="flex items-center space-x-1 text-orange-400">
                            <Flame className="w-3 h-3" />
                            <span>{skill.streak}d</span>
                          </div>
                        )}
                        {totalHours > 0 && (
                          <div className="flex items-center space-x-1 text-blue-400">
                            <Clock className="w-3 h-3" />
                            <span>{totalHours.toFixed(1)}h</span>
                          </div>
                        )}
                        <div className="flex items-center space-x-1 text-green-400">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>{milestones.filter(m => m.achieved).length}/5</span>
                        </div>
                      </div>
                      
                      {skill.description && (
                        <p className="text-sm text-gray-400 mb-3 line-clamp-2">{skill.description}</p>
                      )}
                      
                      <div className="mb-3">
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-gray-400">Level {skill.level}</span>
                          <span className="text-gray-400">Target: {skill.targetLevel}</span>
                        </div>
                        <div className="h-2 bg-black/20 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-500"
                            style={{ width: `${Math.min(progress, 100)}%` }}
                          ></div>
                        </div>
                        {progress >= 100 && (
                          <div className="mt-2 flex items-center space-x-1 text-xs text-green-400">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Target Achieved!</span>
                          </div>
                        )}
                      </div>
                      
                      {/* Milestones Progress */}
                      <div className="mb-3">
                        <div className="flex items-center justify-between space-x-1">
                          {milestones.map((milestone, idx) => (
                            <div
                              key={milestone.id}
                              className={`h-1.5 flex-1 rounded-full transition-all ${
                                milestone.achieved ? 'bg-gradient-to-r from-green-400 to-emerald-500' : 'bg-white/10'
                              }`}
                              title={`${milestone.title} (Level ${milestone.level})`}
                            />
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateSkillLevel(skill.id, Math.max(1, skill.level - 1))}
                          className="px-3 py-1 bg-white/5 rounded-lg text-white hover:bg-white/10 transition-all text-sm"
                        >
                          -
                        </button>
                        <button
                          onClick={() => updateSkillLevel(skill.id, Math.min(10, skill.level + 1))}
                          className="flex-1 px-3 py-1 bg-blue-500 rounded-lg text-white hover:bg-blue-600 transition-all text-sm font-semibold"
                        >
                          Level Up
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="space-y-4">
                {skills.map(skill => {
                  const CategoryIcon = categoryConfig[skill.category].icon
                  const progress = (skill.level / skill.targetLevel) * 100
                  const milestones = getMilestones(skill)
                  const totalHours = getSkillTotalHours(skill.name)
                  const skillSessions = sessions.filter(s => s.skillName === skill.name).slice(0, 5)
                  
                  return (
                    <div key={skill.id} className="bg-gradient-to-br from-white/5 to-white/10 rounded-2xl p-6 border border-white/10">
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Left: Skill Info */}
                        <div>
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center space-x-3">
                              <div className={`w-12 h-12 ${categoryConfig[skill.category].bgColor} rounded-xl flex items-center justify-center`}>
                                <CategoryIcon className="w-6 h-6" style={{ color: categoryConfig[skill.category].color }} />
                              </div>
                              <div>
                                <h3 className="text-xl font-bold text-white">{skill.name}</h3>
                                <p className="text-sm text-gray-400">{skill.category}</p>
                              </div>
                            </div>
                          </div>
                          
                          {skill.description && (
                            <p className="text-sm text-gray-400 mb-4">{skill.description}</p>
                          )}
                          
                          <div className="grid grid-cols-2 gap-3 mb-4">
                            <div className="bg-white/5 rounded-lg p-3">
                              <p className="text-xs text-gray-400 mb-1">Total Hours</p>
                              <p className="text-lg font-bold text-white">{totalHours.toFixed(1)}h</p>
                            </div>
                            <div className="bg-white/5 rounded-lg p-3">
                              <p className="text-xs text-gray-400 mb-1">Current Streak</p>
                              <p className="text-lg font-bold text-orange-400 flex items-center">
                                <Flame className="w-4 h-4 mr-1" />
                                {skill.streak || 0}d
                              </p>
                            </div>
                            <div className="bg-white/5 rounded-lg p-3">
                              <p className="text-xs text-gray-400 mb-1">Current Level</p>
                              <p className="text-lg font-bold text-blue-400">{skill.level}/10</p>
                            </div>
                            <div className="bg-white/5 rounded-lg p-3">
                              <p className="text-xs text-gray-400 mb-1">Target Level</p>
                              <p className="text-lg font-bold text-green-400">{skill.targetLevel}/10</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => updateSkillLevel(skill.id, Math.max(1, skill.level - 1))}
                              className="px-4 py-2 bg-white/5 rounded-lg text-white hover:bg-white/10 transition-all"
                            >
                              -
                            </button>
                            <button
                              onClick={() => updateSkillLevel(skill.id, Math.min(10, skill.level + 1))}
                              className="flex-1 px-4 py-2 bg-blue-500 rounded-lg text-white hover:bg-blue-600 transition-all font-semibold"
                            >
                              Level Up
                            </button>
                            <button
                              onClick={() => deleteSkill(skill.id)}
                              className="px-4 py-2 bg-red-500/20 rounded-lg text-red-400 hover:bg-red-500/30 transition-all"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        
                        {/* Middle: Progress & Milestones */}
                        <div>
                          <h4 className="text-sm font-semibold text-gray-300 mb-3">Progress to Target</h4>
                          <div className="mb-4">
                            <div className="h-3 bg-black/20 rounded-full overflow-hidden mb-2">
                              <div 
                                className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-500"
                                style={{ width: `${Math.min(progress, 100)}%` }}
                              ></div>
                            </div>
                            <p className="text-xs text-gray-400 text-center">{progress.toFixed(0)}% Complete</p>
                          </div>
                          
                          <h4 className="text-sm font-semibold text-gray-300 mb-3 flex items-center">
                            <Target className="w-4 h-4 mr-2" />
                            Milestones
                          </h4>
                          <div className="space-y-2">
                            {milestones.map(milestone => (
                              <div
                                key={milestone.id}
                                className={`flex items-center space-x-3 p-2 rounded-lg transition-all ${
                                  milestone.achieved ? 'bg-green-500/10 border border-green-500/30' : 'bg-white/5 border border-white/10'
                                }`}
                              >
                                {milestone.achieved ? (
                                  <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                                ) : (
                                  <div className="w-5 h-5 rounded-full border-2 border-gray-600 flex-shrink-0" />
                                )}
                                <div className="flex-1 min-w-0">
                                  <p className={`text-sm font-semibold ${milestone.achieved ? 'text-green-400' : 'text-gray-300'}`}>
                                    {milestone.title}
                                  </p>
                                  <p className="text-xs text-gray-500">Level {milestone.level} • {milestone.description}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        {/* Right: Recent Sessions */}
                        <div>
                          <h4 className="text-sm font-semibold text-gray-300 mb-3">Recent Sessions</h4>
                          {skillSessions.length > 0 ? (
                            <div className="space-y-2">
                              {skillSessions.map(session => (
                                <div key={session.id} className="bg-white/5 rounded-lg p-3 border border-white/10">
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="text-xs text-gray-400">{new Date(session.date).toLocaleDateString()}</span>
                                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                                      session.quality === 'High' ? 'bg-green-500/20 text-green-400' :
                                      session.quality === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                                      'bg-red-500/20 text-red-400'
                                    }`}>
                                      {session.quality}
                                    </span>
                                  </div>
                                  <div className="flex items-center space-x-2 text-sm">
                                    <Clock className="w-3 h-3 text-blue-400" />
                                    <span className="text-white">{session.duration} min</span>
                                  </div>
                                  {session.note && (
                                    <p className="text-xs text-gray-400 mt-1 line-clamp-2">{session.note}</p>
                                  )}
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-sm text-gray-500 text-center py-8">No sessions yet</p>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )
          ) : (
            <div className="text-center py-12 text-gray-400">
              <BookOpen className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg">No skills yet. Add your first skill below!</p>
            </div>
          )}
        </div>

        {/* Skill Radar Chart */}
        {skills.length > 0 && (
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-6">Skill Progress Overview</h2>
            <ResponsiveContainer width="100%" height={400}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="skill" stroke="#94a3b8" />
                <PolarRadiusAxis angle={90} domain={[0, 10]} stroke="#94a3b8" />
                <Radar name="Current Level" dataKey="current" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                <Radar name="Target Level" dataKey="target" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.3} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#fff' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Add Learning Session */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
          <h2 className="text-2xl font-black text-white mb-2 flex items-center">
            <Plus className="w-6 h-6 mr-2 text-blue-400" />
            Add Learning Session
          </h2>
          <p className="text-gray-400 text-sm mb-6">Log study time, practice, or any learning activity</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Skill</label>
              <select
                value={newSession.skillName}
                onChange={(e) => setNewSession({...newSession, skillName: e.target.value})}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-blue-400 focus:outline-none"
              >
                <option value="">Select skill...</option>
                {skills.map(skill => (
                  <option key={skill.id} value={skill.name}>{skill.name}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Duration (minutes)</label>
              <input
                type="number"
                value={newSession.duration}
                onChange={(e) => setNewSession({...newSession, duration: parseInt(e.target.value) || 0})}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-blue-400 focus:outline-none"
              />
            </div>
            
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Date</label>
              <input
                type="date"
                value={newSession.date}
                onChange={(e) => setNewSession({...newSession, date: e.target.value})}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-blue-400 focus:outline-none"
              />
            </div>
            
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Focus Quality</label>
              <select
                value={newSession.quality}
                onChange={(e) => setNewSession({...newSession, quality: e.target.value as LearningSession['quality']})}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-blue-400 focus:outline-none"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
            
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Energy Before (1-5)</label>
              <input
                type="number"
                min="1"
                max="5"
                value={newSession.energyBefore}
                onChange={(e) => setNewSession({...newSession, energyBefore: parseInt(e.target.value) || 3})}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-blue-400 focus:outline-none"
              />
            </div>
            
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Energy After (1-5)</label>
              <input
                type="number"
                min="1"
                max="5"
                value={newSession.energyAfter}
                onChange={(e) => setNewSession({...newSession, energyAfter: parseInt(e.target.value) || 3})}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-blue-400 focus:outline-none"
              />
            </div>
          </div>
          
          <div className="mb-4">
            <label className="text-sm text-gray-400 mb-2 block">Notes (optional)</label>
            <textarea
              value={newSession.note}
              onChange={(e) => setNewSession({...newSession, note: e.target.value})}
              placeholder="What did you learn today?"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-blue-400 focus:outline-none resize-none"
              rows={2}
            />
          </div>
          
          <button
            onClick={addSession}
            className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold rounded-2xl hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Log Session</span>
          </button>
        </div>

        {/* Add Skill */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
          <h2 className="text-2xl font-black text-white mb-6 flex items-center">
            <Star className="w-6 h-6 mr-2 text-yellow-400" />
            Add New Skill
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Skill Name</label>
              <input
                type="text"
                value={newSkill.name}
                onChange={(e) => setNewSkill({...newSkill, name: e.target.value})}
                placeholder="e.g., React, Guitar, Spanish"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-yellow-400 focus:outline-none"
              />
            </div>
            
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Category</label>
              <select
                value={newSkill.category}
                onChange={(e) => setNewSkill({...newSkill, category: e.target.value as Skill['category']})}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-yellow-400 focus:outline-none"
              >
                <option value="Coding">Coding</option>
                <option value="Design">Design</option>
                <option value="Music">Music</option>
                <option value="Language">Language</option>
                <option value="Business">Business</option>
                <option value="Other">Other</option>
              </select>
            </div>
            
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Current Level (1-10)</label>
              <input
                type="number"
                min="1"
                max="10"
                value={newSkill.level}
                onChange={(e) => setNewSkill({...newSkill, level: parseInt(e.target.value) || 1})}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-yellow-400 focus:outline-none"
              />
            </div>
            
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Target Level (1-10)</label>
              <input
                type="number"
                min="1"
                max="10"
                value={newSkill.targetLevel}
                onChange={(e) => setNewSkill({...newSkill, targetLevel: parseInt(e.target.value) || 5})}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-yellow-400 focus:outline-none"
              />
            </div>
            
            <div className="md:col-span-2">
              <label className="text-sm text-gray-400 mb-2 block">Description (optional)</label>
              <input
                type="text"
                value={newSkill.description}
                onChange={(e) => setNewSkill({...newSkill, description: e.target.value})}
                placeholder="Why are you learning this?"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-yellow-400 focus:outline-none"
              />
            </div>
          </div>
          
          <button
            onClick={addSkill}
            className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold rounded-2xl hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Add Skill</span>
          </button>
        </div>

        {/* Resources & Goals */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Resources */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center">
              <LinkIcon className="w-6 h-6 mr-2 text-green-400" />
              Resources & Notes
            </h2>
            
            {/* Add Resource Form */}
            <div className="bg-white/5 rounded-2xl p-4 mb-6 space-y-3">
              <input
                type="text"
                placeholder="Skill name"
                value={newResource.skillName}
                onChange={(e) => setNewResource({...newResource, skillName: e.target.value})}
                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:border-green-400 focus:outline-none"
              />
              <input
                type="text"
                placeholder="Resource title"
                value={newResource.title}
                onChange={(e) => setNewResource({...newResource, title: e.target.value})}
                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:border-green-400 focus:outline-none"
              />
              <input
                type="url"
                placeholder="URL (optional)"
                value={newResource.url}
                onChange={(e) => setNewResource({...newResource, url: e.target.value})}
                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:border-green-400 focus:outline-none"
              />
              <select
                value={newResource.type}
                onChange={(e) => setNewResource({...newResource, type: e.target.value as Resource['type']})}
                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:border-green-400 focus:outline-none"
              >
                <option value="Article">Article</option>
                <option value="Video">Video</option>
                <option value="Course">Course</option>
                <option value="Book">Book</option>
                <option value="Practice">Practice</option>
              </select>
              <button
                onClick={addResource}
                className="w-full px-4 py-2 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 transition-all"
              >
                Add Resource
              </button>
            </div>
            
            {/* Resources List */}
            <div className="space-y-3">
              {resources.length > 0 ? (
                resources.map(resource => (
                  <div key={resource.id} className="bg-white/5 rounded-xl p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-start space-x-3 flex-1">
                        <button
                          onClick={() => toggleResource(resource.id)}
                          className="mt-1"
                        >
                          {resource.completed ? (
                            <CheckCircle2 className="w-5 h-5 text-green-400" />
                          ) : (
                            <div className="w-5 h-5 rounded-full border-2 border-gray-600"></div>
                          )}
                        </button>
                        <div className="flex-1">
                          <h3 className={`text-white font-semibold ${resource.completed ? 'line-through opacity-50' : ''}`}>
                            {resource.title}
                          </h3>
                          <p className="text-xs text-gray-400">{resource.skillName} • {resource.type}</p>
                          {resource.url && (
                            <a href={resource.url} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-400 hover:underline">
                              Open Link
                            </a>
                          )}
                        </div>
                      </div>
                      <button onClick={() => deleteResource(resource.id)} className="text-red-400 hover:text-red-300">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-400 text-sm text-center py-8">No resources yet</p>
              )}
            </div>
          </div>

          {/* Learning Goals */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center">
              <Target className="w-6 h-6 mr-2 text-purple-400" />
              Learning Goals
            </h2>
            
            {/* Add Goal Form */}
            <div className="bg-white/5 rounded-2xl p-4 mb-6 space-y-3">
              <input
                type="text"
                placeholder="Skill name"
                value={newGoal.skillName}
                onChange={(e) => setNewGoal({...newGoal, skillName: e.target.value})}
                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:border-purple-400 focus:outline-none"
              />
              <input
                type="text"
                placeholder="Goal description"
                value={newGoal.description}
                onChange={(e) => setNewGoal({...newGoal, description: e.target.value})}
                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:border-purple-400 focus:outline-none"
              />
              <input
                type="date"
                value={newGoal.targetDate}
                onChange={(e) => setNewGoal({...newGoal, targetDate: e.target.value})}
                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:border-purple-400 focus:outline-none"
              />
              <button
                onClick={addGoal}
                className="w-full px-4 py-2 bg-purple-500 text-white font-semibold rounded-xl hover:bg-purple-600 transition-all"
              >
                Add Goal
              </button>
            </div>
            
            {/* Goals List */}
            <div className="space-y-3">
              {goals.length > 0 ? (
                goals.map(goal => (
                  <div key={goal.id} className="bg-white/5 rounded-xl p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-start space-x-3 flex-1">
                        <button
                          onClick={() => toggleGoal(goal.id)}
                          className="mt-1"
                        >
                          {goal.completed ? (
                            <CheckCircle2 className="w-5 h-5 text-purple-400" />
                          ) : (
                            <div className="w-5 h-5 rounded-full border-2 border-gray-600"></div>
                          )}
                        </button>
                        <div className="flex-1">
                          <h3 className={`text-white font-semibold ${goal.completed ? 'line-through opacity-50' : ''}`}>
                            {goal.description}
                          </h3>
                          <p className="text-xs text-gray-400">
                            {goal.skillName} • By {new Date(goal.targetDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <button onClick={() => deleteGoal(goal.id)} className="text-red-400 hover:text-red-300">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-400 text-sm text-center py-8">No goals yet</p>
              )}
            </div>
          </div>
        </div>

        {/* Work Sessions History & Timeline */}
        {workSessions.length > 0 && (
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-6 flex items-center">
              <Calendar className="w-7 h-7 mr-3 text-purple-400" />
              Work Sessions Timeline
            </h2>
            
            <div className="space-y-4">
              {workSessions.slice(0, 10).map(session => {
                const duration = session.totalMinutes
                const hours = Math.floor(duration / 60)
                const mins = duration % 60
                
                return (
                  <div key={session.id} className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-2xl p-6 border border-purple-500/20">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-xl font-bold text-white">
                            {session.skillName || session.taskName || 'Study Session'}
                          </h3>
                          {session.completed && (
                            <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-semibold">
                              ✓ Completed
                            </span>
                          )}
                          {session.applied && (
                            <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-semibold">
                              💡 Applied
                            </span>
                          )}
                        </div>
                        <p className="text-gray-400 text-sm mb-2">{session.sessionGoal}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span>🕐 {hours > 0 ? `${hours}h ${mins}m` : `${mins}m`}</span>
                          <span>📅 {new Date(session.startTime).toLocaleDateString()}</span>
                          {session.confidence && <span>⭐ Confidence: {session.confidence}/5</span>}
                          {session.focusQuality && <span>🎯 {session.focusQuality} focus</span>}
                          {session.distractions.length > 0 && (
                            <span>⚠️ {session.distractions.length} distraction{session.distractions.length > 1 ? 's' : ''}</span>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    {session.notes && (
                      <div className="bg-black/20 rounded-xl p-4 mb-3">
                        <p className="text-sm text-gray-300 whitespace-pre-wrap font-mono">{session.notes.slice(0, 200)}{session.notes.length > 200 ? '...' : ''}</p>
                      </div>
                    )}
                    
                    {session.nextStep && (
                      <div className="flex items-start space-x-2 text-sm">
                        <Lightbulb className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                        <p className="text-yellow-200">Next: {session.nextStep}</p>
                      </div>
                    )}
                    
                    {session.resourceUrl && (
                      <div className="mt-3">
                        <a
                          href={session.resourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-2 text-sm text-blue-400 hover:text-blue-300"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>View Resource</span>
                        </a>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
            
            {/* Focus Insights */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white/5 rounded-xl p-4">
                <div className="text-gray-400 text-sm mb-1">Total Focus Time</div>
                <div className="text-2xl font-bold text-white">
                  {Math.floor(workSessions.reduce((sum, s) => sum + s.totalMinutes, 0) / 60)}h {workSessions.reduce((sum, s) => sum + s.totalMinutes, 0) % 60}m
                </div>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <div className="text-gray-400 text-sm mb-1">Avg Session Length</div>
                <div className="text-2xl font-bold text-white">
                  {Math.floor(workSessions.reduce((sum, s) => sum + s.totalMinutes, 0) / workSessions.length)} min
                </div>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <div className="text-gray-400 text-sm mb-1">Applied Knowledge</div>
                <div className="text-2xl font-bold text-white">
                  {workSessions.filter(s => s.applied).length}/{workSessions.length}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Recent Sessions */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
          <h2 className="text-2xl md:text-3xl font-black text-white mb-6">Recent Learning Sessions</h2>
          {sessions.length > 0 ? (
            <div className="space-y-3">
              {sessions.slice(0, 10).map(session => (
                <div key={session.id} className="bg-white/5 rounded-2xl p-4 md:p-6 flex items-center justify-between">
                  <div className="flex items-center space-x-4 flex-1">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                      <Clock className="w-6 h-6 text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-white">{session.skillName}</h3>
                      <p className="text-sm text-gray-400">
                        {session.duration} min • {session.quality} focus • {new Date(session.date).toLocaleDateString()}
                      </p>
                      {session.note && (
                        <p className="text-sm text-gray-300 italic mt-1">"{session.note}"</p>
                      )}
                    </div>
                  </div>
                  <button onClick={() => deleteSession(session.id)} className="text-red-400 hover:text-red-300">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-400">
              <BookOpen className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg">No learning sessions yet. Log your first session above!</p>
            </div>
          )}
        </div>
        </>
        )}
      </div>
    </div>
  )
}
