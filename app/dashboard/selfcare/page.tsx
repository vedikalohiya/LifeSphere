'use client'

import { useState, useEffect } from 'react'
import { 
  Heart, Wind, Timer, Activity, TrendingDown, TrendingUp,
  Moon, Coffee, Book, Music, Footprints, Users, Smile,
  Plus, Play, Pause, Check, AlertCircle, Sparkles, Calendar,
  BarChart3, PieChart as PieChartIcon, MessageSquare, Edit3,
  X, Save, ChevronRight, Flame, Target, Award, Clock, Sun,
  Zap, Brain, User, Droplet, Shield, LifeBuoy, Phone, Battery, Apple
} from 'lucide-react'
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart
} from 'recharts'

// ==============================
// INTERFACES
// ==============================
interface CheckIn {
  id: string
  timestamp: string
  stressLevel: number // 1-5 (1=calm, 5=overwhelmed)
  restLevel: number // 1-3 (1=well rested, 3=exhausted)
  note?: string
}

interface QuickActivity {
  id: string
  type: 'breathing' | 'grounding' | 'stretch' | 'nothing'
  duration: number // seconds
  timestamp: string
  completed: boolean
}

interface SelfCareActivity {
  id: string
  type: 'rest' | 'walk' | 'music' | 'reading' | 'stretch' | 'social' | 'custom'
  customName?: string
  duration?: number // minutes
  timestamp: string
  effect: 'better' | 'same' | 'worse' | null
  note?: string
}

interface Habit {
  id: string
  name: string
  description: string
  frequency: 'daily' | 'weekly'
  lastCompleted?: string
  streak: number
  totalCompletions: number
  active: boolean
}

interface Reflection {
  id: string
  date: string
  drainedBy?: string
  helpedBy?: string
}

interface BurnoutMetrics {
  risk: 'low' | 'medium' | 'high'
  highStressDays: number
  lowRestDays: number
  relaxationMinutes: number
  suggestion: string
}

interface SelfCompassionEntry {
  id: string
  timestamp: string
  situation: string
  harshThought: string
  kindReframe: string
  rating: number // 1-5 how much it helped
}

interface BodyCheckEntry {
  id: string
  timestamp: string
  areas: {
    head: number // 0=none, 1=mild, 2=moderate, 3=severe
    neck: number
    shoulders: number
    back: number
    chest: number
    stomach: number
    legs: number
  }
  hydrationGlasses: number
  postureChecks: number
  note?: string
}

interface SocialBatteryEntry {
  id: string
  timestamp: string
  batteryLevel: number // 0-100
  interactionType: 'energizing' | 'neutral' | 'draining'
  people?: string
  note?: string
}

// ==============================
// CONSTANTS
// ==============================
const STRESS_LABELS = ['Very Calm', 'Calm', 'Neutral', 'Stressed', 'Overwhelmed']
const REST_LABELS = ['Well Rested', 'Somewhat Tired', 'Exhausted']

const ACTIVITY_CONFIG = {
  rest: { icon: Moon, label: 'Rest/Nap', color: '#8b5cf6' },
  walk: { icon: Footprints, label: 'Walk', color: '#10b981' },
  music: { icon: Music, label: 'Music', color: '#ec4899' },
  reading: { icon: Book, label: 'Reading', color: '#3b82f6' },
  stretch: { icon: Activity, label: 'Stretching', color: '#f59e0b' },
  social: { icon: Users, label: 'Social Rest', color: '#06b6d4' },
  custom: { icon: Sparkles, label: 'Custom', color: '#6366f1' },
}

const QUICK_RELIEF_ACTIVITIES = [
  {
    id: 'breathing',
    name: '1-Min Breathing',
    description: 'Box breathing: 4-4-4-4',
    duration: 60,
    icon: Wind,
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'grounding',
    name: '3-Min Grounding',
    description: '5-4-3-2-1 technique',
    duration: 180,
    icon: Target,
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: 'stretch',
    name: '5-Min Stretch',
    description: 'Gentle body movement',
    duration: 300,
    icon: Activity,
    color: 'from-orange-500 to-amber-500'
  },
  {
    id: 'nothing',
    name: 'Do Nothing',
    description: 'Just rest, no pressure',
    duration: 120,
    icon: Coffee,
    color: 'from-purple-500 to-pink-500'
  },
]

const SELFCARE_TIPS = [
  {
    id: 1,
    category: 'stress',
    title: 'Box Breathing for Instant Calm',
    description: 'When stressed, try box breathing: Inhale for 4 counts, hold for 4, exhale for 4, hold for 4. Repeat 4 times.',
    howTo: '1. Find a quiet spot\n2. Close your eyes\n3. Breathe in through nose (4 counts)\n4. Hold breath (4 counts)\n5. Exhale through mouth (4 counts)\n6. Hold empty (4 counts)\n7. Repeat 4-5 times',
    icon: Wind,
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 2,
    category: 'energy',
    title: '5-4-3-2-1 Grounding Technique',
    description: 'Feeling overwhelmed? Ground yourself by engaging your senses to bring yourself to the present moment.',
    howTo: '1. Look: Name 5 things you can see\n2. Touch: Name 4 things you can feel\n3. Listen: Name 3 things you can hear\n4. Smell: Name 2 things you can smell\n5. Taste: Name 1 thing you can taste',
    icon: Target,
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: 3,
    category: 'rest',
    title: 'The 20-Minute Power Nap',
    description: 'A strategic nap can restore alertness and improve performance without entering deep sleep.',
    howTo: '1. Set alarm for 20 minutes (no more!)\n2. Find quiet, dark space\n3. Lie down or recline comfortably\n4. Close your eyes, focus on breathing\n5. Don\'t worry if you don\'t sleep\n6. Get up immediately when alarm sounds\n7. Splash face with cold water to wake up',
    icon: Moon,
    color: 'from-purple-500 to-indigo-500'
  },
  {
    id: 4,
    category: 'boundaries',
    title: 'The Art of Saying No',
    description: 'Protect your energy by learning to decline requests that drain you without guilt.',
    howTo: '1. Pause before responding\n2. Check in with your energy level\n3. Use clear, kind language: "I can\'t commit to this"\n4. No need to over-explain or justify\n5. Offer alternative if you want: "I can help next week"\n6. Thank them for understanding\n7. Remember: No is a complete sentence',
    icon: Shield,
    color: 'from-red-500 to-orange-500'
  },
  {
    id: 5,
    category: 'physical',
    title: 'Desk Stretches for Body Relief',
    description: 'Release tension from sitting with these quick stretches you can do anywhere.',
    howTo: '1. Neck rolls: Slowly roll head in circles (30 sec each way)\n2. Shoulder shrugs: Lift shoulders to ears, hold 5 sec, release\n3. Wrist circles: Rotate wrists 10 times each direction\n4. Seated twist: Turn torso left/right, hold 15 sec each\n5. Cat-cow stretch: Arch and round your back\n6. Stand and reach: Stretch arms overhead, reach for ceiling',
    icon: Activity,
    color: 'from-orange-500 to-amber-500'
  },
  {
    id: 6,
    category: 'emotional',
    title: 'Self-Compassion Break',
    description: 'Treat yourself with the same kindness you would offer a good friend who is struggling.',
    howTo: '1. Acknowledge: "This is a moment of suffering"\n2. Normalize: "Struggling is part of being human"\n3. Place hand on heart, feel warmth\n4. Speak kindly: "May I be kind to myself"\n5. Ask: "What do I need right now?"\n6. Offer yourself that kindness\n7. Release harsh judgment',
    icon: Heart,
    color: 'from-pink-500 to-rose-500'
  },
  {
    id: 7,
    category: 'sleep',
    title: 'Wind-Down Routine for Better Sleep',
    description: 'Create a 30-minute pre-sleep ritual to signal your body it\'s time to rest.',
    howTo: '1. Set consistent bedtime (even weekends)\n2. Dim lights 30 min before bed\n3. Turn off screens (blue light disrupts sleep)\n4. Take warm shower/bath\n5. Do gentle stretches or yoga\n6. Read fiction or journal\n7. Practice 4-7-8 breathing\n8. Keep bedroom cool (65-68°F)',
    icon: Moon,
    color: 'from-indigo-500 to-purple-500'
  },
  {
    id: 8,
    category: 'social',
    title: 'Quality Over Quantity in Connections',
    description: 'Protect your social battery by prioritizing meaningful interactions over obligatory ones.',
    howTo: '1. Identify energy-giving vs energy-draining people\n2. Schedule alone time to recharge\n3. It\'s okay to cancel when depleted\n4. Limit small talk, seek deeper conversations\n5. Say no to events that don\'t serve you\n6. Quality time > lots of surface interactions\n7. Honor your need for solitude',
    icon: Battery,
    color: 'from-green-500 to-teal-500'
  },
  {
    id: 9,
    category: 'hydration',
    title: 'Hydration = Energy',
    description: 'Even mild dehydration causes fatigue, headaches, and poor focus. Water is self-care.',
    howTo: '1. Start day with full glass of water\n2. Keep water bottle visible at desk\n3. Drink before you feel thirsty\n4. Aim for 8 glasses (64oz) daily\n5. Set hourly reminders if needed\n6. Add lemon/fruit for flavor\n7. Limit caffeine (dehydrating)\n8. Check urine color (pale yellow = good)',
    icon: Droplet,
    color: 'from-cyan-500 to-blue-500'
  },
  {
    id: 10,
    category: 'burnout',
    title: 'Recognizing Burnout Warning Signs',
    description: 'Catch burnout early by noticing these red flags and taking immediate action.',
    howTo: 'Warning signs:\n• Constant exhaustion despite rest\n• Cynicism, detachment from work/life\n• Reduced performance, making mistakes\n• Physical symptoms (headaches, stomach issues)\n• Insomnia or oversleeping\n• Irritability, mood swings\n• Feeling trapped, helpless\n\nAction steps:\n1. Take immediate time off if possible\n2. Reduce commitments drastically\n3. Seek professional help\n4. Prioritize rest over productivity',
    icon: AlertCircle,
    color: 'from-red-500 to-pink-500'
  },
  {
    id: 11,
    category: 'routine',
    title: 'Energizing Morning Routine',
    description: 'Start your day with intention and energy by creating a consistent morning ritual.',
    howTo: '1. Wake at same time daily (even weekends)\n2. Don\'t check phone for first 30 min\n3. Drink full glass of water immediately\n4. 5-10 min stretching or light movement\n5. Eat protein-rich breakfast\n6. 5 min meditation or deep breathing\n7. Set 1-3 intentions for the day\n8. Review your schedule\n9. Do one small thing that brings joy',
    icon: Sun,
    color: 'from-yellow-500 to-orange-500'
  },
  {
    id: 12,
    category: 'routine',
    title: 'Evening Shutdown Ritual',
    description: 'Close your day mindfully to transition from work mode to rest mode.',
    howTo: '1. Set specific work end time\n2. Write down tomorrow\'s top 3 tasks\n3. Close all work apps/tabs\n4. Tidy workspace (5 min max)\n5. Change clothes to signal "off duty"\n6. Do brief review: What went well?\n7. Set phone to Do Not Disturb\n8. Begin wind-down activities\n9. No work thoughts after this point',
    icon: Moon,
    color: 'from-indigo-500 to-purple-500'
  },
  {
    id: 13,
    category: 'energy',
    title: 'Micro-Breaks for Sustained Energy',
    description: 'Take strategic 2-5 minute breaks every hour to prevent mental fatigue and maintain focus.',
    howTo: 'Every 60 minutes, do ONE of these:\n• Stand up, walk around (2 min)\n• Look away from screen, focus on distant object (20 sec)\n• Drink water, stretch arms overhead\n• Close eyes, take 5 deep breaths\n• Step outside for fresh air\n• Do 10 jumping jacks or squats\n• Chat briefly with someone\n• Stare out window, let mind wander\n\nSet hourly alarm as reminder',
    icon: Zap,
    color: 'from-yellow-500 to-amber-500'
  },
  {
    id: 14,
    category: 'digital',
    title: 'Digital Detox for Mental Clarity',
    description: 'Reduce screen time to reclaim attention, reduce anxiety, and reconnect with the present.',
    howTo: 'Start small:\n1. No phones during meals\n2. No screens 1 hour before bed\n3. Turn off non-essential notifications\n4. Delete social media apps from phone\n5. Use browser for intentional checking only\n6. Set app time limits (30 min/day max)\n7. Keep phone in another room when working\n8. Try one full day screen-free per week\n9. Replace scrolling with reading, walking',
    icon: Phone,
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 15,
    category: 'nature',
    title: 'Nature Time for Stress Relief',
    description: 'Spending time in nature reduces cortisol, improves mood, and restores mental energy.',
    howTo: '20 minutes daily outdoors:\n1. Morning: Walk barefoot on grass\n2. Lunch: Eat outside, notice surroundings\n3. Afternoon: Sit under a tree, just breathe\n4. Evening: Watch sunset for 5 minutes\n5. Weekend: 2-hour nature immersion\n6. Leave phone behind or on airplane mode\n7. Focus on senses: sounds, smells, textures\n8. Practice "forest bathing" (slow, mindful walking)',
    icon: Footprints,
    color: 'from-green-500 to-teal-500'
  },
  {
    id: 16,
    category: 'creative',
    title: 'Creative Expression for Emotional Release',
    description: 'Engage in creative activities to process emotions, reduce stress, and tap into flow state.',
    howTo: 'No skill needed, just express:\n1. Journaling: Free write for 10 min\n2. Drawing/doodling: Abstract art, no judgment\n3. Coloring: Adult coloring books\n4. Music: Play instrument, sing, dance\n5. Crafts: Knitting, origami, pottery\n6. Cooking: Try new recipe\n7. Photography: Capture beauty around you\n8. Write poetry, even bad poetry\n9. Focus on process, not product',
    icon: Sparkles,
    color: 'from-pink-500 to-purple-500'
  },
  {
    id: 17,
    category: 'movement',
    title: 'Joyful Movement (Not Exercise)',
    description: 'Move your body in ways that feel good, not punishment. Exercise can be fun.',
    howTo: 'Find what YOU enjoy:\n1. Dance to favorite songs (10 min)\n2. Gentle yoga or tai chi\n3. Walk while listening to audiobook/music\n4. Play with kids/pets\n5. Swim, bike, hike in nature\n6. Try: roller skating, trampoline, hula hoop\n7. Gardening, cleaning (counts!)\n8. Focus on how movement FEELS\n9. No calorie counting, just joy',
    icon: Activity,
    color: 'from-orange-500 to-red-500'
  },
  {
    id: 18,
    category: 'nutrition',
    title: 'Gentle Nutrition Basics',
    description: 'Nourish your body without restriction, rules, or guilt. Food is not the enemy.',
    howTo: 'Intuitive eating principles:\n1. Eat when hungry, stop when satisfied\n2. No foods are "bad" or forbidden\n3. Include protein + fiber at meals\n4. Eat colorful fruits/vegetables daily\n5. Stay hydrated throughout day\n6. Enjoy treats without guilt\n7. Notice how foods make you FEEL\n8. Eat slowly, minimize distractions\n9. Listen to your body, not diet culture',
    icon: Apple,
    color: 'from-green-500 to-lime-500'
  },
  {
    id: 19,
    category: 'gratitude',
    title: 'Daily Gratitude Practice',
    description: 'Cultivate appreciation to rewire your brain for positivity and increase life satisfaction.',
    howTo: 'Morning or evening:\n1. Write 3 specific things you\'re grateful for\n2. Not just "family" - be specific: "My partner made me coffee"\n3. Include small things: warm shower, sunshine, comfy socks\n4. Notice what\'s going RIGHT\n5. Say thank you out loud to people\n6. Take photo of something beautiful daily\n7. Keep gratitude jar, add daily notes\n8. Review journal when feeling down',
    icon: Heart,
    color: 'from-pink-500 to-rose-500'
  },
  {
    id: 20,
    category: 'relaxation',
    title: 'Progressive Muscle Relaxation',
    description: 'Release physical tension you didn\'t know you were holding through systematic muscle relaxation.',
    howTo: '10-15 minutes:\n1. Lie down or sit comfortably\n2. Take 3 deep breaths\n3. Tense each muscle group 5 sec, then release:\n   • Fists - squeeze, release\n   • Arms - flex biceps, release\n   • Shoulders - lift to ears, drop\n   • Face - scrunch up, relax\n   • Jaw - clench teeth, release\n   • Stomach - tighten abs, soften\n   • Legs - point toes, relax\n   • Feet - curl toes, release\n4. Notice the difference\n5. Breathe deeply throughout',
    icon: Wind,
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 21,
    category: 'reflection',
    title: 'Weekly Reflection & Planning',
    description: 'Take time each week to review, learn, and set intentions for the week ahead.',
    howTo: 'Sunday evening or Monday morning:\n1. Review past week: What went well?\n2. What drained you? How can you reduce it?\n3. What energized you? How can you add more?\n4. Did you honor your needs?\n5. What did you learn about yourself?\n6. Set 1-3 intentions for next week\n7. Schedule self-care time first\n8. Identify potential stress points\n9. Plan how you\'ll handle them',
    icon: Calendar,
    color: 'from-purple-500 to-indigo-500'
  },
  {
    id: 22,
    category: 'time',
    title: 'Energy-Based Time Blocking',
    description: 'Schedule tasks based on your natural energy rhythms, not arbitrary time slots.',
    howTo: 'Know your rhythms:\n1. Track energy levels for 1 week\n2. Note when you feel most alert\n3. Schedule deep work during high energy\n4. Do admin tasks during low energy\n5. Protect your peak hours (no meetings!)\n6. Build in transition time between tasks\n7. Match task difficulty to energy level\n8. Honor your ultradian rhythms (90 min cycles)\n9. Rest is part of productivity',
    icon: Clock,
    color: 'from-blue-500 to-purple-500'
  },
  {
    id: 23,
    category: 'intention',
    title: 'Setting Daily Intentions',
    description: 'Start each day with clear intentions to stay aligned with your values and priorities.',
    howTo: 'Each morning:\n1. Take 3 deep breaths, center yourself\n2. Ask: "How do I want to FEEL today?"\n3. Ask: "What matters most today?"\n4. Set 1-3 intentions (not goals):\n   • "I will be patient with myself"\n   • "I will take breaks when needed"\n   • "I will speak kindly to others"\n5. Write intentions down\n6. Check in at lunch: Still aligned?\n7. Adjust if needed\n8. Review at end of day',
    icon: Target,
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: 24,
    category: 'emotional',
    title: '5-Minute Emotional Check-In',
    description: 'Pause regularly to acknowledge and process your emotions instead of suppressing them.',
    howTo: 'Several times daily:\n1. Pause what you\'re doing\n2. Close eyes, take 3 breaths\n3. Ask: "What am I feeling right now?"\n4. Name the emotion specifically\n5. Where do you feel it in your body?\n6. Don\'t judge it, just notice\n7. Ask: "What does this emotion need?"\n8. Offer yourself that (rest, movement, connection)\n9. Thank yourself for checking in',
    icon: Heart,
    color: 'from-rose-500 to-pink-500'
  },
  {
    id: 25,
    category: 'rest',
    title: 'Active vs Passive Rest',
    description: 'Understand the difference and use both types strategically for complete restoration.',
    howTo: 'PASSIVE rest (body recovery):\n• Sleep, naps\n• Lying down\n• Sitting still\n• Deep relaxation\n\nACTIVE rest (mental/emotional recovery):\n• Gentle walk in nature\n• Creative hobbies\n• Light stretching, yoga\n• Reading for pleasure\n• Listening to music\n\nYou need BOTH:\n1. Assess what\'s depleted (body? mind? emotions?)\n2. Match rest type to need\n3. Schedule both daily',
    icon: Coffee,
    color: 'from-amber-500 to-orange-500'
  }
]

export default function SelfCarePage() {
  // ==============================
  // STATE
  // ==============================
  const [checkIns, setCheckIns] = useState<CheckIn[]>([])
  const [quickActivities, setQuickActivities] = useState<QuickActivity[]>([])
  const [selfCareActivities, setSelfCareActivities] = useState<SelfCareActivity[]>([])
  const [habits, setHabits] = useState<Habit[]>([])
  const [reflections, setReflections] = useState<Reflection[]>([])
  
  // UI State
  const [activeQuickActivity, setActiveQuickActivity] = useState<string | null>(null)
  const [timerSeconds, setTimerSeconds] = useState(0)
  const [isTimerRunning, setIsTimerRunning] = useState(false)
  const [showCheckIn, setShowCheckIn] = useState(false)
  const [showActivityLog, setShowActivityLog] = useState(false)
  const [showReflection, setShowReflection] = useState(false)
  const [showHabitForm, setShowHabitForm] = useState(false)
  
  // Form State
  const [checkInForm, setCheckInForm] = useState({
    stressLevel: 3,
    restLevel: 2,
    note: ''
  })
  
  const [activityForm, setActivityForm] = useState({
    type: 'rest' as SelfCareActivity['type'],
    customName: '',
    duration: 10,
    effect: null as SelfCareActivity['effect'],
    note: ''
  })
  
  const [reflectionForm, setReflectionForm] = useState({
    drainedBy: '',
    helpedBy: ''
  })
  
  const [habitForm, setHabitForm] = useState({
    name: '',
    description: '',
    frequency: 'daily' as Habit['frequency']
  })
  
  const [relaxationGoal, setRelaxationGoal] = useState(20) // minutes per day
  
  // New feature states
  const [compassionEntries, setCompassionEntries] = useState<SelfCompassionEntry[]>([])
  const [bodyChecks, setBodyChecks] = useState<BodyCheckEntry[]>([])
  const [socialBatteryLogs, setSocialBatteryLogs] = useState<SocialBatteryEntry[]>([])
  
  // New UI states
  const [showCompassion, setShowCompassion] = useState(false)
  const [showBodyCheck, setShowBodyCheck] = useState(false)
  const [showSocialBattery, setShowSocialBattery] = useState(false)
  const [currentTipIndex, setCurrentTipIndex] = useState(0)
  const [showTipDetails, setShowTipDetails] = useState(false)
  
  // New form states
  const [compassionForm, setCompassionForm] = useState({
    situation: '',
    harshThought: '',
    kindReframe: '',
    rating: 3
  })
  
  const [bodyCheckForm, setBodyCheckForm] = useState({
    areas: {
      head: 0,
      neck: 0,
      shoulders: 0,
      back: 0,
      chest: 0,
      stomach: 0,
      legs: 0
    },
    hydrationGlasses: 0,
    postureChecks: 0,
    note: ''
  })
  
  const [socialBatteryForm, setSocialBatteryForm] = useState({
    batteryLevel: 50,
    interactionType: 'neutral' as SocialBatteryEntry['interactionType'],
    people: '',
    note: ''
  })

  // ==============================
  // LOCALSTORAGE PERSISTENCE
  // ==============================
  useEffect(() => {
    const saved = {
      checkIns: localStorage.getItem('selfcare_checkins'),
      quickActivities: localStorage.getItem('selfcare_quick_activities'),
      selfCareActivities: localStorage.getItem('selfcare_activities'),
      habits: localStorage.getItem('selfcare_habits'),
      reflections: localStorage.getItem('selfcare_reflections'),
      goal: localStorage.getItem('selfcare_relaxation_goal'),
      compassion: localStorage.getItem('selfcare_compassion'),
      bodyChecks: localStorage.getItem('selfcare_body_checks'),
      socialBattery: localStorage.getItem('selfcare_social_battery')
    }

    if (saved.checkIns) setCheckIns(JSON.parse(saved.checkIns))
    if (saved.quickActivities) setQuickActivities(JSON.parse(saved.quickActivities))
    if (saved.selfCareActivities) setSelfCareActivities(JSON.parse(saved.selfCareActivities))
    if (saved.habits) setHabits(JSON.parse(saved.habits))
    if (saved.reflections) setReflections(JSON.parse(saved.reflections))
    if (saved.goal) setRelaxationGoal(parseInt(saved.goal))
    if (saved.compassion) setCompassionEntries(JSON.parse(saved.compassion))
    if (saved.bodyChecks) setBodyChecks(JSON.parse(saved.bodyChecks))
    if (saved.socialBattery) setSocialBatteryLogs(JSON.parse(saved.socialBattery))
  }, [])

  useEffect(() => {
    localStorage.setItem('selfcare_checkins', JSON.stringify(checkIns))
  }, [checkIns])

  useEffect(() => {
    localStorage.setItem('selfcare_quick_activities', JSON.stringify(quickActivities))
  }, [quickActivities])

  useEffect(() => {
    localStorage.setItem('selfcare_activities', JSON.stringify(selfCareActivities))
  }, [selfCareActivities])

  useEffect(() => {
    localStorage.setItem('selfcare_habits', JSON.stringify(habits))
  }, [habits])

  useEffect(() => {
    localStorage.setItem('selfcare_reflections', JSON.stringify(reflections))
  }, [reflections])

  useEffect(() => {
    localStorage.setItem('selfcare_relaxation_goal', relaxationGoal.toString())
  }, [relaxationGoal])
  
  useEffect(() => {
    localStorage.setItem('selfcare_compassion', JSON.stringify(compassionEntries))
  }, [compassionEntries])
  
  useEffect(() => {
    localStorage.setItem('selfcare_body_checks', JSON.stringify(bodyChecks))
  }, [bodyChecks])
  
  useEffect(() => {
    localStorage.setItem('selfcare_social_battery', JSON.stringify(socialBatteryLogs))
  }, [socialBatteryLogs])

  // Timer Effect
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null
    
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds(prev => {
          if (prev <= 1) {
            setIsTimerRunning(false)
            completeQuickActivity()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isTimerRunning, timerSeconds])

  // ==============================
  // CORE FUNCTIONS
  // ==============================
  const submitCheckIn = () => {
    const checkIn: CheckIn = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      stressLevel: checkInForm.stressLevel,
      restLevel: checkInForm.restLevel,
      note: checkInForm.note || undefined
    }
    
    setCheckIns([checkIn, ...checkIns])
    setCheckInForm({ stressLevel: 3, restLevel: 2, note: '' })
    setShowCheckIn(false)
  }

  const startQuickActivity = (activityId: string, duration: number) => {
    setActiveQuickActivity(activityId)
    setTimerSeconds(duration)
    setIsTimerRunning(true)
  }

  const completeQuickActivity = () => {
    if (!activeQuickActivity) return
    
    const activity: QuickActivity = {
      id: Date.now().toString(),
      type: activeQuickActivity as QuickActivity['type'],
      duration: timerSeconds,
      timestamp: new Date().toISOString(),
      completed: true
    }
    
    setQuickActivities([activity, ...quickActivities])
    setActiveQuickActivity(null)
    setTimerSeconds(0)
  }

  const stopQuickActivity = () => {
    setIsTimerRunning(false)
    setActiveQuickActivity(null)
    setTimerSeconds(0)
  }

  const logActivity = () => {
    const activity: SelfCareActivity = {
      id: Date.now().toString(),
      type: activityForm.type,
      customName: activityForm.type === 'custom' ? activityForm.customName : undefined,
      duration: activityForm.duration || undefined,
      timestamp: new Date().toISOString(),
      effect: activityForm.effect,
      note: activityForm.note || undefined
    }
    
    setSelfCareActivities([activity, ...selfCareActivities])
    setActivityForm({
      type: 'rest',
      customName: '',
      duration: 10,
      effect: null,
      note: ''
    })
    setShowActivityLog(false)
  }

  const updateActivityEffect = (id: string, effect: SelfCareActivity['effect']) => {
    setSelfCareActivities(selfCareActivities.map(a => 
      a.id === id ? { ...a, effect } : a
    ))
  }

  const addHabit = () => {
    if (!habitForm.name) return
    
    const habit: Habit = {
      id: Date.now().toString(),
      name: habitForm.name,
      description: habitForm.description,
      frequency: habitForm.frequency,
      streak: 0,
      totalCompletions: 0,
      active: true
    }
    
    setHabits([...habits, habit])
    setHabitForm({ name: '', description: '', frequency: 'daily' })
    setShowHabitForm(false)
  }

  const completeHabit = (id: string) => {
    const today = new Date().toISOString().split('T')[0]
    
    setHabits(habits.map(h => {
      if (h.id === id) {
        const lastDate = h.lastCompleted ? new Date(h.lastCompleted).toISOString().split('T')[0] : null
        const isToday = lastDate === today
        
        if (isToday) return h // Already completed today
        
        const yesterday = new Date()
        yesterday.setDate(yesterday.getDate() - 1)
        const wasYesterday = lastDate === yesterday.toISOString().split('T')[0]
        
        return {
          ...h,
          lastCompleted: today,
          streak: wasYesterday ? h.streak + 1 : 1,
          totalCompletions: h.totalCompletions + 1
        }
      }
      return h
    }))
  }

  const deleteHabit = (id: string) => {
    setHabits(habits.filter(h => h.id !== id))
  }

  const saveReflection = () => {
    const today = new Date().toISOString().split('T')[0]
    const existing = reflections.find(r => r.date === today)
    
    if (existing) {
      setReflections(reflections.map(r => 
        r.date === today 
          ? { ...r, drainedBy: reflectionForm.drainedBy, helpedBy: reflectionForm.helpedBy }
          : r
      ))
    } else {
      const reflection: Reflection = {
        id: Date.now().toString(),
        date: today,
        drainedBy: reflectionForm.drainedBy || undefined,
        helpedBy: reflectionForm.helpedBy || undefined
      }
      setReflections([reflection, ...reflections])
    }
    
    setReflectionForm({ drainedBy: '', helpedBy: '' })
    setShowReflection(false)
  }
  
  const saveCompassionEntry = () => {
    const entry: SelfCompassionEntry = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      situation: compassionForm.situation,
      harshThought: compassionForm.harshThought,
      kindReframe: compassionForm.kindReframe,
      rating: compassionForm.rating
    }
    
    setCompassionEntries([entry, ...compassionEntries])
    setCompassionForm({ situation: '', harshThought: '', kindReframe: '', rating: 3 })
    setShowCompassion(false)
  }
  
  const saveBodyCheck = () => {
    const entry: BodyCheckEntry = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      areas: { ...bodyCheckForm.areas },
      hydrationGlasses: bodyCheckForm.hydrationGlasses,
      postureChecks: bodyCheckForm.postureChecks,
      note: bodyCheckForm.note || undefined
    }
    
    setBodyChecks([entry, ...bodyChecks])
    setBodyCheckForm({
      areas: { head: 0, neck: 0, shoulders: 0, back: 0, chest: 0, stomach: 0, legs: 0 },
      hydrationGlasses: 0,
      postureChecks: 0,
      note: ''
    })
    setShowBodyCheck(false)
  }
  
  const saveSocialBattery = () => {
    const entry: SocialBatteryEntry = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      batteryLevel: socialBatteryForm.batteryLevel,
      interactionType: socialBatteryForm.interactionType,
      people: socialBatteryForm.people || undefined,
      note: socialBatteryForm.note || undefined
    }
    
    setSocialBatteryLogs([entry, ...socialBatteryLogs])
    setSocialBatteryForm({ batteryLevel: 50, interactionType: 'neutral', people: '', note: '' })
    setShowSocialBattery(false)
  }

  // ==============================
  // ANALYTICS & INSIGHTS
  // ==============================
  const getTodayRelaxationMinutes = () => {
    const today = new Date().toISOString().split('T')[0]
    
    const quickMins = quickActivities
      .filter(a => a.timestamp.startsWith(today))
      .reduce((sum, a) => sum + (a.duration / 60), 0)
    
    const activityMins = selfCareActivities
      .filter(a => a.timestamp.startsWith(today) && a.duration)
      .reduce((sum, a) => sum + (a.duration || 0), 0)
    
    return Math.round(quickMins + activityMins)
  }

  const getWeeklyAverageRelaxation = () => {
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    
    const weekActivities = [...quickActivities, ...selfCareActivities].filter(a => 
      new Date(a.timestamp) >= weekAgo
    )
    
    const totalMinutes = weekActivities.reduce((sum, a) => {
      if ('duration' in a) {
        return sum + (typeof a.duration === 'number' ? a.duration : 0)
      }
      return sum
    }, 0)
    
    return Math.round(totalMinutes / 7)
  }

  const getBurnoutMetrics = (): BurnoutMetrics => {
    const last7Days = new Date()
    last7Days.setDate(last7Days.getDate() - 7)
    
    const recentCheckIns = checkIns.filter(c => new Date(c.timestamp) >= last7Days)
    
    const highStressDays = recentCheckIns.filter(c => c.stressLevel >= 4).length
    const lowRestDays = recentCheckIns.filter(c => c.restLevel >= 3).length
    const relaxationMinutes = getTodayRelaxationMinutes()
    
    let risk: BurnoutMetrics['risk'] = 'low'
    let suggestion = 'You\'re doing great! Keep it up.'
    
    if (highStressDays >= 3 && lowRestDays >= 3) {
      risk = 'high'
      suggestion = 'High stress + low rest for 3+ days. Consider a lighter evening today.'
    } else if (highStressDays >= 2 || lowRestDays >= 2) {
      risk = 'medium'
      suggestion = 'Notice some tension building. Try a quick relief activity.'
    }
    
    if (relaxationMinutes < 10 && risk === 'low') {
      risk = 'medium'
      suggestion = 'Low relaxation today. Even 5 minutes helps.'
    }
    
    return { risk, highStressDays, lowRestDays, relaxationMinutes, suggestion }
  }

  const getRestBalanceData = () => {
    const last14Days = Array.from({ length: 14 }, (_, i) => {
      const date = new Date()
      date.setDate(date.getDate() - (13 - i))
      return date.toISOString().split('T')[0]
    })
    
    return last14Days.map(date => {
      const dayCheckIns = checkIns.filter(c => c.timestamp.startsWith(date))
      const avgStress = dayCheckIns.length > 0
        ? dayCheckIns.reduce((sum, c) => sum + c.stressLevel, 0) / dayCheckIns.length
        : 0
      
      const dayActivities = [...quickActivities, ...selfCareActivities].filter(a => 
        a.timestamp.startsWith(date)
      )
      const restMinutes = dayActivities.reduce((sum, a) => {
        if ('duration' in a && typeof a.duration === 'number') {
          return sum + a.duration
        }
        return sum
      }, 0)
      
      return {
        date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        stress: Math.round(avgStress * 20), // Scale to 0-100
        rest: Math.min(restMinutes, 100)
      }
    })
  }

  const getMostHelpfulActivities = () => {
    const withEffect = selfCareActivities.filter(a => a.effect === 'better')
    const counts: { [key: string]: number } = {}
    
    withEffect.forEach(a => {
      const key = a.type === 'custom' ? a.customName || 'Custom' : ACTIVITY_CONFIG[a.type].label
      counts[key] = (counts[key] || 0) + 1
    })
    
    return Object.entries(counts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([name, count]) => ({ name, count }))
  }

  const getStressOverTime = () => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date()
      date.setDate(date.getDate() - (6 - i))
      return date.toISOString().split('T')[0]
    })
    
    return last7Days.map(date => {
      const dayCheckIns = checkIns.filter(c => c.timestamp.startsWith(date))
      const avgStress = dayCheckIns.length > 0
        ? dayCheckIns.reduce((sum, c) => sum + c.stressLevel, 0) / dayCheckIns.length
        : 0
      
      return {
        date: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
        level: avgStress
      }
    })
  }
  
  const getEmergencyKit = () => {
    // Get the most effective activities based on "better" ratings
    const effectiveActivities = selfCareActivities
      .filter(a => a.effect === 'better')
      .reduce((acc, activity) => {
        const key = activity.type === 'custom' ? (activity.customName || 'custom') : activity.type
        acc[key] = (acc[key] || 0) + 1
        return acc
      }, {} as Record<string, number>)
    
    return Object.entries(effectiveActivities)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 4)
      .map(([name, count]) => ({ name, count, config: ACTIVITY_CONFIG[name as keyof typeof ACTIVITY_CONFIG] }))
  }
  
  const getAverageCompassionRating = () => {
    if (compassionEntries.length === 0) return 0
    return compassionEntries.reduce((sum, e) => sum + e.rating, 0) / compassionEntries.length
  }
  
  const getTodayBodyPain = () => {
    const today = new Date().toISOString().split('T')[0]
    const todayChecks = bodyChecks.filter(c => c.timestamp.startsWith(today))
    if (todayChecks.length === 0) return null
    
    const latest = todayChecks[0]
    const totalPain = Object.values(latest.areas).reduce((sum, val) => sum + val, 0)
    return { totalPain, areas: latest.areas, hydration: latest.hydrationGlasses }
  }
  
  const getAverageSocialBattery = () => {
    const last7Days = new Date()
    last7Days.setDate(last7Days.getDate() - 7)
    
    const recentLogs = socialBatteryLogs.filter(l => new Date(l.timestamp) >= last7Days)
    if (recentLogs.length === 0) return 50
    
    return Math.round(recentLogs.reduce((sum, l) => sum + l.batteryLevel, 0) / recentLogs.length)
  }
  
  const getSocialBatteryTrend = () => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date()
      date.setDate(date.getDate() - (6 - i))
      return date.toISOString().split('T')[0]
    })
    
    return last7Days.map(date => {
      const dayLogs = socialBatteryLogs.filter(l => l.timestamp.startsWith(date))
      const avgBattery = dayLogs.length > 0
        ? dayLogs.reduce((sum, l) => sum + l.batteryLevel, 0) / dayLogs.length
        : null
      
      return {
        date: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
        level: avgBattery
      }
    })
  }

  // Get today's check-in and metrics first (needed for contextual tips)
  const todayCheckIn = checkIns.find(c => 
    c.timestamp.startsWith(new Date().toISOString().split('T')[0])
  )

  const todayRelaxation = getTodayRelaxationMinutes()
  const weeklyAverage = getWeeklyAverageRelaxation()
  const burnoutMetrics = getBurnoutMetrics()
  const restBalanceData = getRestBalanceData()
  const helpfulActivities = getMostHelpfulActivities()
  const stressData = getStressOverTime()
  
  const getContextualTips = () => {
    // Return tips based on user's current state
    const tips = [...SELFCARE_TIPS]
    
    if (todayCheckIn) {
      if (todayCheckIn.stressLevel >= 4) {
        // High stress - prioritize stress relief tips
        return tips.filter(t => ['stress', 'emotional', 'physical'].includes(t.category))
      } else if (todayCheckIn.restLevel >= 3) {
        // Exhausted - prioritize rest tips
        return tips.filter(t => ['rest', 'sleep', 'energy'].includes(t.category))
      }
    }
    
    if (burnoutMetrics.risk === 'high') {
      return tips.filter(t => ['burnout', 'boundaries', 'rest'].includes(t.category))
    }
    
    return tips // All tips if no specific condition
  }
  
  const currentTip = getContextualTips()[currentTipIndex] || SELFCARE_TIPS[0]
  
  const nextTip = () => {
    const tips = getContextualTips()
    setCurrentTipIndex((currentTipIndex + 1) % tips.length)
  }
  
  const previousTip = () => {
    const tips = getContextualTips()
    setCurrentTipIndex((currentTipIndex - 1 + tips.length) % tips.length)
  }

  // ==============================
  // RENDER
  // ==============================
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-500 rounded-2xl mb-4">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent mb-2">
            Self-Care & Restoration
          </h1>
          <p className="text-gray-400 text-lg">Rest is not laziness — it's balance</p>
        </div>

        {/* SELF-CARE TIP OF THE DAY */}
        <div className="bg-gradient-to-br from-amber-500/10 via-orange-500/10 to-pink-500/10 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-amber-500/30">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${currentTip.color} flex items-center justify-center mr-3`}>
                <currentTip.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                    {currentTip.category} tip
                  </span>
                </div>
                <h2 className="text-xl md:text-2xl font-black text-white">{currentTip.title}</h2>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={previousTip}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-all"
                title="Previous tip"
              >
                <ChevronRight className="w-5 h-5 text-white rotate-180" />
              </button>
              <button
                onClick={nextTip}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-all"
                title="Next tip"
              >
                <ChevronRight className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
          
          <p className="text-gray-300 mb-4 text-lg">{currentTip.description}</p>
          
          <button
            onClick={() => setShowTipDetails(!showTipDetails)}
            className="flex items-center text-amber-400 font-bold hover:text-amber-300 transition-all"
          >
            {showTipDetails ? 'Hide' : 'Show'} how to do this
            <ChevronRight className={`w-5 h-5 ml-1 transition-transform ${showTipDetails ? 'rotate-90' : ''}`} />
          </button>
          
          {showTipDetails && (
            <div className="mt-4 bg-black/20 rounded-2xl p-6 border border-white/10">
              <h3 className="text-white font-bold mb-3 flex items-center">
                <Target className="w-5 h-5 mr-2 text-amber-400" />
                Step-by-Step Guide
              </h3>
              <pre className="text-gray-300 whitespace-pre-wrap font-sans leading-relaxed">
                {currentTip.howTo}
              </pre>
            </div>
          )}
          
          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs text-gray-500">
              Tip {currentTipIndex + 1} of {getContextualTips().length}
            </span>
            {todayCheckIn && (todayCheckIn.stressLevel >= 4 || todayCheckIn.restLevel >= 3 || burnoutMetrics.risk === 'high') && (
              <span className="text-xs bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full font-bold">
                Personalized for you
              </span>
            )}
          </div>
        </div>

        {/* 1. SELF-CARE TODAY (CHECK-IN) */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
          <h2 className="text-2xl font-black text-white mb-4 flex items-center">
            <Smile className="w-6 h-6 mr-2 text-yellow-400" />
            How Are You Today?
          </h2>
          
          {todayCheckIn ? (
            <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-2xl p-6 border border-green-500/30">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-400 mb-2">Your stress level</p>
                  <p className="text-2xl font-bold text-white">{STRESS_LABELS[todayCheckIn.stressLevel - 1]}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-2">How rested you feel</p>
                  <p className="text-2xl font-bold text-white">{REST_LABELS[todayCheckIn.restLevel - 1]}</p>
                </div>
              </div>
              {todayCheckIn.note && (
                <p className="text-gray-300 italic">"{todayCheckIn.note}"</p>
              )}
              <button
                onClick={() => setShowCheckIn(true)}
                className="mt-4 text-sm text-blue-400 hover:text-blue-300 flex items-center"
              >
                <Edit3 className="w-4 h-4 mr-1" />
                Update check-in
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowCheckIn(true)}
              className="w-full px-6 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold rounded-2xl hover:shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              Check In Now
            </button>
          )}
        </div>

        {/* Check-In Modal */}
        {showCheckIn && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 rounded-3xl p-6 md:p-8 max-w-lg w-full border border-white/10">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-white">Daily Check-In</h3>
                <button onClick={() => setShowCheckIn(false)} className="text-gray-400 hover:text-white">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="text-sm text-gray-400 mb-3 block">How do you feel right now?</label>
                  <div className="flex flex-col space-y-2">
                    {STRESS_LABELS.map((label, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCheckInForm({ ...checkInForm, stressLevel: idx + 1 })}
                        className={`px-4 py-3 rounded-xl text-left transition-all ${
                          checkInForm.stressLevel === idx + 1
                            ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white'
                            : 'bg-white/5 text-gray-300 hover:bg-white/10'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="text-sm text-gray-400 mb-3 block">Do you feel rested?</label>
                  <div className="flex flex-col space-y-2">
                    {REST_LABELS.map((label, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCheckInForm({ ...checkInForm, restLevel: idx + 1 })}
                        className={`px-4 py-3 rounded-xl text-left transition-all ${
                          checkInForm.restLevel === idx + 1
                            ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white'
                            : 'bg-white/5 text-gray-300 hover:bg-white/10'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Anything you want to note? (optional)</label>
                  <textarea
                    value={checkInForm.note}
                    onChange={(e) => setCheckInForm({ ...checkInForm, note: e.target.value })}
                    placeholder="How you're feeling..."
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-purple-400 focus:outline-none resize-none"
                    rows={3}
                  />
                </div>
                
                <button
                  onClick={submitCheckIn}
                  className="w-full px-6 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold rounded-2xl hover:shadow-lg transition-all"
                >
                  Save Check-In
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 2. DO SOMETHING NOW (QUICK RELIEF) */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
          <h2 className="text-2xl font-black text-white mb-2 flex items-center">
            <Sparkles className="w-6 h-6 mr-2 text-blue-400" />
            Do Something Now
          </h2>
          <p className="text-gray-400 text-sm mb-6">Feel better in under 5 minutes</p>
          
          {activeQuickActivity ? (
            <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl p-8 border border-blue-500/30 text-center">
              <div className="mb-6">
                <div className="text-6xl font-black text-white mb-2">
                  {Math.floor(timerSeconds / 60)}:{(timerSeconds % 60).toString().padStart(2, '0')}
                </div>
                <p className="text-gray-300">
                  {QUICK_RELIEF_ACTIVITIES.find(a => a.id === activeQuickActivity)?.name}
                </p>
              </div>
              
              <div className="flex items-center justify-center space-x-4">
                <button
                  onClick={() => setIsTimerRunning(!isTimerRunning)}
                  className="px-6 py-3 bg-white/10 rounded-xl text-white hover:bg-white/20 transition-all flex items-center space-x-2"
                >
                  {isTimerRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  <span>{isTimerRunning ? 'Pause' : 'Resume'}</span>
                </button>
                <button
                  onClick={stopQuickActivity}
                  className="px-6 py-3 bg-red-500/20 rounded-xl text-red-400 hover:bg-red-500/30 transition-all"
                >
                  Stop
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {QUICK_RELIEF_ACTIVITIES.map(activity => {
                const Icon = activity.icon
                return (
                  <button
                    key={activity.id}
                    onClick={() => startQuickActivity(activity.id, activity.duration)}
                    className={`bg-gradient-to-br ${activity.color} p-6 rounded-2xl hover:shadow-lg transform hover:scale-105 transition-all duration-300 text-left`}
                  >
                    <Icon className="w-8 h-8 text-white mb-3" />
                    <h3 className="text-lg font-bold text-white mb-1">{activity.name}</h3>
                    <p className="text-sm text-white/80">{activity.description}</p>
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* 3. RELAXATION MINUTES TRACKER */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center">
              <Timer className="w-6 h-6 mr-2 text-purple-400" />
              Relaxation Today
            </h2>
            
            <div className="flex items-center justify-center mb-6">
              <div className="relative">
                <svg className="w-48 h-48 transform -rotate-90">
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="none"
                    className="text-white/10"
                  />
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="url(#gradient)"
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 88}`}
                    strokeDashoffset={`${2 * Math.PI * 88 * (1 - Math.min(todayRelaxation / relaxationGoal, 1))}`}
                    className="transition-all duration-500"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#a855f7" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <div className="text-4xl font-black text-white">{todayRelaxation}</div>
                  <div className="text-sm text-gray-400">minutes</div>
                </div>
              </div>
            </div>
            
            <div className="text-center space-y-2">
              <p className="text-gray-400">
                Goal: {relaxationGoal} min/day
              </p>
              <p className="text-sm text-gray-500">
                Weekly average: {weeklyAverage} min
              </p>
              <button
                onClick={() => {
                  const newGoal = prompt('Enter your daily relaxation goal (minutes):', relaxationGoal.toString())
                  if (newGoal && !isNaN(parseInt(newGoal))) {
                    setRelaxationGoal(parseInt(newGoal))
                  }
                }}
                className="text-sm text-blue-400 hover:text-blue-300"
              >
                Change goal
              </button>
            </div>
          </div>

          {/* 5. BURNOUT & RECOVERY INSIGHTS */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center">
              <AlertCircle className="w-6 h-6 mr-2 text-orange-400" />
              Burnout Check
            </h2>
            
            <div className={`rounded-2xl p-6 mb-4 ${
              burnoutMetrics.risk === 'high' ? 'bg-red-500/10 border border-red-500/30' :
              burnoutMetrics.risk === 'medium' ? 'bg-yellow-500/10 border border-yellow-500/30' :
              'bg-green-500/10 border border-green-500/30'
            }`}>
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-400">Current Risk</span>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  burnoutMetrics.risk === 'high' ? 'bg-red-500 text-white' :
                  burnoutMetrics.risk === 'medium' ? 'bg-yellow-500 text-black' :
                  'bg-green-500 text-white'
                }`}>
                  {burnoutMetrics.risk.toUpperCase()}
                </span>
              </div>
              
              <p className="text-white mb-4">{burnoutMetrics.suggestion}</p>
              
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-white/5 rounded-lg p-3">
                  <p className="text-gray-400 mb-1">High stress days</p>
                  <p className="text-xl font-bold text-white">{burnoutMetrics.highStressDays}/7</p>
                </div>
                <div className="bg-white/5 rounded-lg p-3">
                  <p className="text-gray-400 mb-1">Low rest days</p>
                  <p className="text-xl font-bold text-white">{burnoutMetrics.lowRestDays}/7</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4. SELF-CARE ACTIVITY LOG */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-black text-white flex items-center">
              <Activity className="w-6 h-6 mr-2 text-green-400" />
              Self-Care Activities
            </h2>
            <button
              onClick={() => setShowActivityLog(true)}
              className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-xl hover:shadow-lg transition-all flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Log Activity</span>
            </button>
          </div>
          
          {selfCareActivities.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {selfCareActivities.slice(0, 6).map(activity => {
                const config = ACTIVITY_CONFIG[activity.type]
                const Icon = config.icon
                const displayName = activity.type === 'custom' ? activity.customName : config.label
                
                return (
                  <div key={activity.id} className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: config.color + '20' }}>
                          <Icon className="w-5 h-5" style={{ color: config.color }} />
                        </div>
                        <div>
                          <h3 className="text-white font-semibold">{displayName}</h3>
                          <p className="text-xs text-gray-400">
                            {new Date(activity.timestamp).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                      {activity.duration && (
                        <span className="text-sm text-gray-400">{activity.duration}m</span>
                      )}
                    </div>
                    
                    {activity.note && (
                      <p className="text-sm text-gray-400 mb-3">{activity.note}</p>
                    )}
                    
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-gray-400">Did this help?</span>
                      <div className="flex space-x-1">
                        {(['better', 'same', 'worse'] as const).map(effect => (
                          <button
                            key={effect}
                            onClick={() => updateActivityEffect(activity.id, effect)}
                            className={`px-2 py-1 rounded text-xs transition-all ${
                              activity.effect === effect
                                ? effect === 'better' ? 'bg-green-500 text-white' :
                                  effect === 'same' ? 'bg-yellow-500 text-black' :
                                  'bg-red-500 text-white'
                                : 'bg-white/5 text-gray-400 hover:bg-white/10'
                            }`}
                          >
                            {effect === 'better' ? '😊' : effect === 'same' ? '😐' : '😔'}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-400">
              <Activity className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p>No activities logged yet. Start taking care of yourself!</p>
            </div>
          )}
        </div>

        {/* Activity Log Modal */}
        {showActivityLog && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 rounded-3xl p-6 md:p-8 max-w-lg w-full border border-white/10">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-white">Log Self-Care Activity</h3>
                <button onClick={() => setShowActivityLog(false)} className="text-gray-400 hover:text-white">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Activity Type</label>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(ACTIVITY_CONFIG).map(([key, config]) => {
                      const Icon = config.icon
                      return (
                        <button
                          key={key}
                          onClick={() => setActivityForm({ ...activityForm, type: key as SelfCareActivity['type'] })}
                          className={`p-3 rounded-xl flex items-center space-x-2 transition-all ${
                            activityForm.type === key
                              ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
                              : 'bg-white/5 text-gray-300 hover:bg-white/10'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span className="text-sm">{config.label}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
                
                {activityForm.type === 'custom' && (
                  <div>
                    <label className="text-sm text-gray-400 mb-2 block">Custom Activity Name</label>
                    <input
                      type="text"
                      value={activityForm.customName}
                      onChange={(e) => setActivityForm({ ...activityForm, customName: e.target.value })}
                      placeholder="e.g., Gardening, Painting..."
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-green-400 focus:outline-none"
                    />
                  </div>
                )}
                
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Duration (minutes, optional)</label>
                  <input
                    type="number"
                    value={activityForm.duration}
                    onChange={(e) => setActivityForm({ ...activityForm, duration: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-green-400 focus:outline-none"
                  />
                </div>
                
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Note (optional)</label>
                  <textarea
                    value={activityForm.note}
                    onChange={(e) => setActivityForm({ ...activityForm, note: e.target.value })}
                    placeholder="How it went..."
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-green-400 focus:outline-none resize-none"
                    rows={2}
                  />
                </div>
                
                <button
                  onClick={logActivity}
                  className="w-full px-6 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold rounded-2xl hover:shadow-lg transition-all"
                >
                  Log Activity
                </button>
              </div>
            </div>
          </div>
        )}

        {/* REST BALANCE & INSIGHTS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Stress vs Rest Over Time */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center">
              <BarChart3 className="w-6 h-6 mr-2 text-cyan-400" />
              Rest Balance
            </h2>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={restBalanceData}>
                <defs>
                  <linearGradient id="stressGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="restGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="date" stroke="#94a3b8" tick={{ fontSize: 12 }} />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px' }} />
                <Area type="monotone" dataKey="stress" stroke="#ef4444" fillOpacity={1} fill="url(#stressGradient)" name="Stress" />
                <Area type="monotone" dataKey="rest" stroke="#10b981" fillOpacity={1} fill="url(#restGradient)" name="Rest (min)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Stress Over Time */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center">
              <TrendingUp className="w-6 h-6 mr-2 text-orange-400" />
              Stress Trend
            </h2>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={stressData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="date" stroke="#94a3b8" />
                <YAxis domain={[0, 5]} stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px' }} />
                <Line type="monotone" dataKey="level" stroke="#f97316" strokeWidth={3} dot={{ fill: '#f97316', r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-4 flex items-center justify-between text-sm text-gray-400">
              <span>1 = Very Calm</span>
              <span>5 = Overwhelmed</span>
            </div>
          </div>
        </div>

        {/* HELPFUL ACTIVITIES & HABITS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Most Helpful Activities */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center">
              <Award className="w-6 h-6 mr-2 text-yellow-400" />
              What Helps You Most
            </h2>
            {helpfulActivities.length > 0 ? (
              <div className="space-y-3">
                {helpfulActivities.map((activity, idx) => (
                  <div key={idx} className="bg-white/5 rounded-xl p-4 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                        {idx + 1}
                      </div>
                      <span className="text-white font-semibold">{activity.name}</span>
                    </div>
                    <span className="text-gray-400">{activity.count}x</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-400 text-center py-8">
                Log activities and mark them as helpful to see insights here
              </p>
            )}
          </div>

          {/* 6. SELF-CARE HABITS */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-black text-white flex items-center">
                <Calendar className="w-6 h-6 mr-2 text-indigo-400" />
                Self-Care Rituals
              </h2>
              <button
                onClick={() => setShowHabitForm(true)}
                className="px-3 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-all flex items-center space-x-1 text-sm"
              >
                <Plus className="w-4 h-4" />
                <span>Add</span>
              </button>
            </div>
            
            {habits.length > 0 ? (
              <div className="space-y-3">
                {habits.filter(h => h.active).map(habit => {
                  const today = new Date().toISOString().split('T')[0]
                  const completedToday = habit.lastCompleted === today
                  
                  return (
                    <div key={habit.id} className="bg-white/5 rounded-xl p-4 border border-white/10">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h3 className="text-white font-semibold">{habit.name}</h3>
                          <p className="text-sm text-gray-400">{habit.description}</p>
                        </div>
                        <button
                          onClick={() => deleteHabit(habit.id)}
                          className="text-red-400 hover:text-red-300 ml-2"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm">
                          <div className="flex items-center space-x-1 text-orange-400">
                            <Flame className="w-4 h-4" />
                            <span>{habit.streak} day streak</span>
                          </div>
                          <span className="text-gray-400">{habit.totalCompletions} total</span>
                        </div>
                        <button
                          onClick={() => completeHabit(habit.id)}
                          disabled={completedToday}
                          className={`px-3 py-1 rounded-lg text-sm transition-all ${
                            completedToday
                              ? 'bg-green-500/20 text-green-400 cursor-not-allowed'
                              : 'bg-indigo-500 text-white hover:bg-indigo-600'
                          }`}
                        >
                          {completedToday ? 'Done Today' : 'Complete'}
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <p className="text-gray-400 text-center py-8">
                No rituals yet. Create gentle routines for self-care
              </p>
            )}
          </div>
        </div>

        {/* Habit Form Modal */}
        {showHabitForm && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 rounded-3xl p-6 md:p-8 max-w-lg w-full border border-white/10">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-white">New Self-Care Ritual</h3>
                <button onClick={() => setShowHabitForm(false)} className="text-gray-400 hover:text-white">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Ritual Name</label>
                  <input
                    type="text"
                    value={habitForm.name}
                    onChange={(e) => setHabitForm({ ...habitForm, name: e.target.value })}
                    placeholder="e.g., Evening wind-down"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-indigo-400 focus:outline-none"
                  />
                </div>
                
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Description</label>
                  <input
                    type="text"
                    value={habitForm.description}
                    onChange={(e) => setHabitForm({ ...habitForm, description: e.target.value })}
                    placeholder="What does this involve?"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-indigo-400 focus:outline-none"
                  />
                </div>
                
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Frequency</label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['daily', 'weekly'] as const).map(freq => (
                      <button
                        key={freq}
                        onClick={() => setHabitForm({ ...habitForm, frequency: freq })}
                        className={`px-4 py-3 rounded-xl transition-all ${
                          habitForm.frequency === freq
                            ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white'
                            : 'bg-white/5 text-gray-300 hover:bg-white/10'
                        }`}
                      >
                        {freq.charAt(0).toUpperCase() + freq.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
                
                <button
                  onClick={addHabit}
                  className="w-full px-6 py-4 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold rounded-2xl hover:shadow-lg transition-all"
                >
                  Create Ritual
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 7. REFLECTION */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-black text-white flex items-center">
              <MessageSquare className="w-6 h-6 mr-2 text-pink-400" />
              Daily Reflection
            </h2>
            <button
              onClick={() => {
                const today = new Date().toISOString().split('T')[0]
                const todayReflection = reflections.find(r => r.date === today)
                if (todayReflection) {
                  setReflectionForm({
                    drainedBy: todayReflection.drainedBy || '',
                    helpedBy: todayReflection.helpedBy || ''
                  })
                }
                setShowReflection(true)
              }}
              className="px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold rounded-xl hover:shadow-lg transition-all flex items-center space-x-2"
            >
              <Edit3 className="w-4 h-4" />
              <span>Reflect</span>
            </button>
          </div>
          
          {reflections.length > 0 ? (
            <div className="space-y-4">
              {reflections.slice(0, 3).map(reflection => (
                <div key={reflection.id} className="bg-white/5 rounded-xl p-4 border border-white/10">
                  <p className="text-sm text-gray-400 mb-3">
                    {new Date(reflection.date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                  </p>
                  {reflection.drainedBy && (
                    <div className="mb-2">
                      <p className="text-xs text-red-400 mb-1">What drained you:</p>
                      <p className="text-white">{reflection.drainedBy}</p>
                    </div>
                  )}
                  {reflection.helpedBy && (
                    <div>
                      <p className="text-xs text-green-400 mb-1">What helped you:</p>
                      <p className="text-white">{reflection.helpedBy}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-center py-8">
              No reflections yet. Take a moment to process your day
            </p>
          )}
        </div>

        {/* Reflection Modal */}
        {showReflection && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 rounded-3xl p-6 md:p-8 max-w-lg w-full border border-white/10">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-white">Daily Reflection</h3>
                <button onClick={() => setShowReflection(false)} className="text-gray-400 hover:text-white">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">What drained you today?</label>
                  <textarea
                    value={reflectionForm.drainedBy}
                    onChange={(e) => setReflectionForm({ ...reflectionForm, drainedBy: e.target.value })}
                    placeholder="Tasks, interactions, situations..."
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-pink-400 focus:outline-none resize-none"
                    rows={3}
                  />
                </div>
                
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">What helped you feel better?</label>
                  <textarea
                    value={reflectionForm.helpedBy}
                    onChange={(e) => setReflectionForm({ ...reflectionForm, helpedBy: e.target.value })}
                    placeholder="Activities, people, moments..."
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-pink-400 focus:outline-none resize-none"
                    rows={3}
                  />
                </div>
                
                <button
                  onClick={saveReflection}
                  className="w-full px-6 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold rounded-2xl hover:shadow-lg transition-all"
                >
                  Save Reflection
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Self-Compassion Modal */}
        {showCompassion && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 rounded-3xl p-6 md:p-8 max-w-2xl w-full border border-white/10">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-white flex items-center">
                  <Heart className="w-6 h-6 mr-2 text-pink-400" />
                  Reframe Your Thoughts
                </h3>
                <button onClick={() => setShowCompassion(false)} className="text-gray-400 hover:text-white">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">What happened?</label>
                  <input
                    type="text"
                    value={compassionForm.situation}
                    onChange={(e) => setCompassionForm({ ...compassionForm, situation: e.target.value })}
                    placeholder="e.g., Made a mistake at work"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-pink-400 focus:outline-none"
                  />
                </div>
                
                <div>
                  <label className="text-sm text-red-400 mb-2 block flex items-center">
                    <X className="w-4 h-4 mr-1" />
                    What did you tell yourself? (harsh thoughts)
                  </label>
                  <textarea
                    value={compassionForm.harshThought}
                    onChange={(e) => setCompassionForm({ ...compassionForm, harshThought: e.target.value })}
                    placeholder="e.g., I'm so stupid, I always mess things up"
                    className="w-full px-4 py-3 bg-red-500/5 border border-red-500/30 rounded-xl text-white placeholder-gray-500 focus:border-red-400 focus:outline-none resize-none"
                    rows={3}
                  />
                </div>
                
                <div>
                  <label className="text-sm text-green-400 mb-2 block flex items-center">
                    <Check className="w-4 h-4 mr-1" />
                    How would you talk to a friend? (kind reframe)
                  </label>
                  <textarea
                    value={compassionForm.kindReframe}
                    onChange={(e) => setCompassionForm({ ...compassionForm, kindReframe: e.target.value })}
                    placeholder="e.g., Everyone makes mistakes. I'm learning and growing."
                    className="w-full px-4 py-3 bg-green-500/5 border border-green-500/30 rounded-xl text-white placeholder-gray-500 focus:border-green-400 focus:outline-none resize-none"
                    rows={3}
                  />
                </div>
                
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">How much did this help?</label>
                  <div className="flex items-center space-x-2">
                    {[1, 2, 3, 4, 5].map(rating => (
                      <button
                        key={rating}
                        onClick={() => setCompassionForm({ ...compassionForm, rating })}
                        className={`p-2 rounded-xl transition-all ${
                          rating <= compassionForm.rating
                            ? 'bg-pink-500 text-white'
                            : 'bg-white/5 text-gray-500 hover:bg-white/10'
                        }`}
                      >
                        <Heart className={`w-5 h-5 ${rating <= compassionForm.rating ? 'fill-white' : ''}`} />
                      </button>
                    ))}
                  </div>
                </div>
                
                <button
                  onClick={saveCompassionEntry}
                  disabled={!compassionForm.situation || !compassionForm.harshThought || !compassionForm.kindReframe}
                  className="w-full px-6 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold rounded-2xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Save Reframe
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Body Check Modal */}
        {showBodyCheck && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 rounded-3xl p-6 md:p-8 max-w-2xl w-full border border-white/10 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-white flex items-center">
                  <User className="w-6 h-6 mr-2 text-blue-400" />
                  Body Comfort Check
                </h3>
                <button onClick={() => setShowBodyCheck(false)} className="text-gray-400 hover:text-white">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="text-sm text-gray-400 mb-3 block">How do these areas feel? (0=No pain, 3=Severe)</label>
                  <div className="grid grid-cols-2 gap-3">
                    {Object.entries(bodyCheckForm.areas).map(([area, level]) => (
                      <div key={area} className="bg-white/5 rounded-xl p-4 border border-white/10">
                        <p className="text-white font-bold capitalize mb-2">{area}</p>
                        <div className="flex space-x-2">
                          {[0, 1, 2, 3].map(val => (
                            <button
                              key={val}
                              onClick={() => setBodyCheckForm({
                                ...bodyCheckForm,
                                areas: { ...bodyCheckForm.areas, [area]: val }
                              })}
                              className={`flex-1 py-2 rounded-lg font-bold text-sm transition-all ${
                                level === val
                                  ? val === 3 ? 'bg-red-500 text-white' :
                                    val === 2 ? 'bg-orange-500 text-white' :
                                    val === 1 ? 'bg-yellow-500 text-white' :
                                    'bg-green-500 text-white'
                                  : 'bg-white/5 text-gray-500 hover:bg-white/10'
                              }`}
                            >
                              {val}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-cyan-400 mb-2 block flex items-center">
                      <Droplet className="w-4 h-4 mr-1" />
                      Water (glasses)
                    </label>
                    <input
                      type="number"
                      value={bodyCheckForm.hydrationGlasses}
                      onChange={(e) => setBodyCheckForm({ ...bodyCheckForm, hydrationGlasses: parseInt(e.target.value) || 0 })}
                      min="0"
                      className="w-full px-4 py-3 bg-cyan-500/5 border border-cyan-500/30 rounded-xl text-white focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm text-blue-400 mb-2 block flex items-center">
                      <Shield className="w-4 h-4 mr-1" />
                      Posture Checks
                    </label>
                    <input
                      type="number"
                      value={bodyCheckForm.postureChecks}
                      onChange={(e) => setBodyCheckForm({ ...bodyCheckForm, postureChecks: parseInt(e.target.value) || 0 })}
                      min="0"
                      className="w-full px-4 py-3 bg-blue-500/5 border border-blue-500/30 rounded-xl text-white focus:border-blue-400 focus:outline-none"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Notes (optional)</label>
                  <textarea
                    value={bodyCheckForm.note}
                    onChange={(e) => setBodyCheckForm({ ...bodyCheckForm, note: e.target.value })}
                    placeholder="How are you feeling physically?"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-blue-400 focus:outline-none resize-none"
                    rows={2}
                  />
                </div>
                
                <button
                  onClick={saveBodyCheck}
                  className="w-full px-6 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold rounded-2xl hover:shadow-lg transition-all"
                >
                  Save Body Check
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Social Battery Modal */}
        {showSocialBattery && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 rounded-3xl p-6 md:p-8 max-w-lg w-full border border-white/10">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-white flex items-center">
                  <Battery className="w-6 h-6 mr-2 text-green-400" />
                  Social Battery Check
                </h3>
                <button onClick={() => setShowSocialBattery(false)} className="text-gray-400 hover:text-white">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-400 mb-3 block">Current Battery Level</label>
                  <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                    <div className="flex items-center justify-between mb-3">
                      <Battery className={`w-8 h-8 ${
                        socialBatteryForm.batteryLevel > 70 ? 'text-green-400' :
                        socialBatteryForm.batteryLevel > 40 ? 'text-yellow-400' :
                        'text-red-400'
                      }`} />
                      <span className="text-4xl font-black text-white">{socialBatteryForm.batteryLevel}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="5"
                      value={socialBatteryForm.batteryLevel}
                      onChange={(e) => setSocialBatteryForm({ ...socialBatteryForm, batteryLevel: parseInt(e.target.value) })}
                      className="w-full accent-green-500"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">This interaction was:</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['energizing', 'neutral', 'draining'] as const).map(type => (
                      <button
                        key={type}
                        onClick={() => setSocialBatteryForm({ ...socialBatteryForm, interactionType: type })}
                        className={`py-3 rounded-xl font-bold capitalize transition-all ${
                          socialBatteryForm.interactionType === type
                            ? type === 'energizing' ? 'bg-green-500 text-white' :
                              type === 'neutral' ? 'bg-gray-500 text-white' :
                              'bg-red-500 text-white'
                            : 'bg-white/5 text-gray-400 hover:bg-white/10'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">With whom? (optional)</label>
                  <input
                    type="text"
                    value={socialBatteryForm.people}
                    onChange={(e) => setSocialBatteryForm({ ...socialBatteryForm, people: e.target.value })}
                    placeholder="Friends, family, coworkers..."
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-green-400 focus:outline-none"
                  />
                </div>
                
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Notes (optional)</label>
                  <textarea
                    value={socialBatteryForm.note}
                    onChange={(e) => setSocialBatteryForm({ ...socialBatteryForm, note: e.target.value })}
                    placeholder="How did this interaction affect you?"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-green-400 focus:outline-none resize-none"
                    rows={2}
                  />
                </div>
                
                <button
                  onClick={saveSocialBattery}
                  className="w-full px-6 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold rounded-2xl hover:shadow-lg transition-all"
                >
                  Log Interaction
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 9. SELF-COMPASSION TRACKER */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-black text-white flex items-center">
              <Heart className="w-6 h-6 mr-2 text-pink-400" />
              Self-Compassion Practice
            </h2>
            <button
              onClick={() => setShowCompassion(true)}
              className="px-4 py-2 bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl text-white font-bold hover:shadow-lg transition-all flex items-center"
            >
              <Plus className="w-4 h-4 mr-2" />
              Reframe Thought
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-gradient-to-br from-pink-500/10 to-rose-500/10 rounded-2xl p-6 border border-pink-500/30">
              <p className="text-sm text-pink-300 mb-1">Total Reframes</p>
              <p className="text-3xl font-black text-white">{compassionEntries.length}</p>
            </div>
            <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-2xl p-6 border border-purple-500/30">
              <p className="text-sm text-purple-300 mb-1">Avg Helpfulness</p>
              <p className="text-3xl font-black text-white">{getAverageCompassionRating().toFixed(1)}/5</p>
            </div>
            <div className="bg-gradient-to-br from-rose-500/10 to-orange-500/10 rounded-2xl p-6 border border-rose-500/30">
              <p className="text-sm text-rose-300 mb-1">This Week</p>
              <p className="text-3xl font-black text-white">
                {compassionEntries.filter(e => {
                  const weekAgo = new Date()
                  weekAgo.setDate(weekAgo.getDate() - 7)
                  return new Date(e.timestamp) >= weekAgo
                }).length}
              </p>
            </div>
          </div>
          
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-white mb-3">Recent Reframes</h3>
            {compassionEntries.slice(0, 3).map(entry => (
              <div key={entry.id} className="bg-white/5 rounded-2xl p-4 border border-white/10">
                <div className="mb-3">
                  <p className="text-xs text-gray-400 mb-2">Situation</p>
                  <p className="text-sm text-gray-300">{entry.situation}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                  <div>
                    <p className="text-xs text-red-400 mb-2">Harsh Self-Talk</p>
                    <p className="text-sm text-gray-300 italic">&ldquo;{entry.harshThought}&rdquo;</p>
                  </div>
                  <div>
                    <p className="text-xs text-green-400 mb-2">Kind Reframe</p>
                    <p className="text-sm text-gray-300 italic">&ldquo;{entry.kindReframe}&rdquo;</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">
                    {new Date(entry.timestamp).toLocaleDateString()}
                  </span>
                  <div className="flex items-center">
                    <span className="text-xs text-gray-400 mr-2">Helped:</span>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Heart
                        key={i}
                        className={`w-3 h-3 ${i < entry.rating ? 'text-pink-400 fill-pink-400' : 'text-gray-600'}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
            {compassionEntries.length === 0 && (
              <p className="text-gray-500 text-center py-8">No reframes yet. Start being kind to yourself.</p>
            )}
          </div>
        </div>

        {/* 10. EMERGENCY RELIEF KIT */}
        <div className="bg-gradient-to-br from-red-900/20 to-orange-900/20 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-red-500/30">
          <h2 className="text-2xl font-black text-white mb-4 flex items-center">
            <LifeBuoy className="w-6 h-6 mr-2 text-red-400" />
            Emergency Relief Kit
          </h2>
          <p className="text-gray-400 mb-6">Quick access to what works best for YOU</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {getEmergencyKit().map((item, index) => {
              const IconComponent = item.config?.icon || Sparkles
              return (
                <button
                  key={index}
                  onClick={() => {
                    setActivityForm({ ...activityForm, type: item.name as any })
                    setShowActivityLog(true)
                  }}
                  className="bg-gradient-to-br from-red-500/20 to-orange-500/20 hover:from-red-500/30 hover:to-orange-500/30 rounded-2xl p-6 border border-red-500/30 transition-all text-left"
                >
                  <div className="flex items-center justify-between mb-2">
                    <IconComponent className="w-8 h-8 text-red-400" />
                    <span className="text-2xl font-black text-white">{item.count}x</span>
                  </div>
                  <p className="text-white font-bold">{item.config?.label || item.name}</p>
                  <p className="text-sm text-gray-400">Helped you {item.count} times</p>
                </button>
              )
            })}
          </div>
          
          <div className="bg-red-500/10 rounded-2xl p-6 border border-red-500/30">
            <h3 className="text-lg font-bold text-white mb-3 flex items-center">
              <Phone className="w-5 h-5 mr-2 text-red-400" />
              Crisis Resources
            </h3>
            <div className="space-y-2 text-sm">
              <p className="text-gray-300">National Suicide Prevention: <span className="text-white font-bold">988</span></p>
              <p className="text-gray-300">Crisis Text Line: Text <span className="text-white font-bold">HELLO</span> to <span className="text-white font-bold">741741</span></p>
              <p className="text-gray-300">SAMHSA Helpline: <span className="text-white font-bold">1-800-662-4357</span></p>
            </div>
          </div>
          
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
            {QUICK_RELIEF_ACTIVITIES.map(activity => {
              const IconComponent = activity.icon
              return (
                <button
                  key={activity.id}
                  onClick={() => startQuickActivity(activity.id, activity.duration)}
                  className={`bg-gradient-to-br ${activity.color} hover:opacity-90 rounded-xl p-4 transition-all`}
                >
                  <IconComponent className="w-6 h-6 text-white mb-2" />
                  <p className="text-white font-bold text-sm">{activity.name.split('-')[1]?.trim() || activity.name}</p>
                </button>
              )
            })}
          </div>
        </div>

        {/* 11. BODY COMFORT CHECK */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-black text-white flex items-center">
              <User className="w-6 h-6 mr-2 text-blue-400" />
              Body Comfort Check
            </h2>
            <button
              onClick={() => setShowBodyCheck(true)}
              className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl text-white font-bold hover:shadow-lg transition-all flex items-center"
            >
              <Plus className="w-4 h-4 mr-2" />
              Log Check
            </button>
          </div>
          
          {getTodayBodyPain() && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-2xl p-6 border border-blue-500/30">
                <p className="text-sm text-blue-300 mb-1">Total Discomfort</p>
                <p className="text-3xl font-black text-white">{getTodayBodyPain()?.totalPain}/21</p>
              </div>
              <div className="bg-gradient-to-br from-cyan-500/10 to-teal-500/10 rounded-2xl p-6 border border-cyan-500/30">
                <p className="text-sm text-cyan-300 mb-1">Hydration</p>
                <div className="flex items-center">
                  <Droplet className="w-6 h-6 text-cyan-400 mr-2" />
                  <p className="text-3xl font-black text-white">{getTodayBodyPain()?.hydration}</p>
                  <span className="text-gray-400 ml-1">glasses</span>
                </div>
              </div>
              <div className="bg-gradient-to-br from-teal-500/10 to-green-500/10 rounded-2xl p-6 border border-teal-500/30">
                <p className="text-sm text-teal-300 mb-1">Most Tense</p>
                <p className="text-xl font-black text-white capitalize">
                  {Object.entries(getTodayBodyPain()?.areas || {})
                    .sort(([, a], [, b]) => b - a)[0]?.[0] || 'None'}
                </p>
              </div>
            </div>
          )}
          
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-white mb-3">Recent Body Checks</h3>
            {bodyChecks.slice(0, 3).map(check => {
              const painAreas = Object.entries(check.areas).filter(([, level]) => level > 0)
              return (
                <div key={check.id} className="bg-white/5 rounded-2xl p-4 border border-white/10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-gray-400">
                      {new Date(check.timestamp).toLocaleDateString()} at {new Date(check.timestamp).toLocaleTimeString()}
                    </span>
                    <div className="flex items-center space-x-3">
                      <span className="text-xs text-cyan-400 flex items-center">
                        <Droplet className="w-3 h-3 mr-1" />
                        {check.hydrationGlasses} glasses
                      </span>
                      <span className="text-xs text-gray-400">
                        {check.postureChecks} posture checks
                      </span>
                    </div>
                  </div>
                  {painAreas.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {painAreas.map(([area, level]) => (
                        <span
                          key={area}
                          className={`px-3 py-1 rounded-full text-xs font-bold ${
                            level === 3 ? 'bg-red-500/20 text-red-300' :
                            level === 2 ? 'bg-orange-500/20 text-orange-300' :
                            'bg-yellow-500/20 text-yellow-300'
                          }`}
                        >
                          {area}: {level === 3 ? 'Severe' : level === 2 ? 'Moderate' : 'Mild'}
                        </span>
                      ))}
                    </div>
                  )}
                  {check.note && (
                    <p className="text-sm text-gray-400 mt-2 italic">{check.note}</p>
                  )}
                </div>
              )
            })}
            {bodyChecks.length === 0 && (
              <p className="text-gray-500 text-center py-8">No body checks yet. How is your body feeling?</p>
            )}
          </div>
        </div>

        {/* 12. SOCIAL BATTERY GAUGE */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-black text-white flex items-center">
              <Battery className="w-6 h-6 mr-2 text-green-400" />
              Social Battery
            </h2>
            <button
              onClick={() => setShowSocialBattery(true)}
              className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl text-white font-bold hover:shadow-lg transition-all flex items-center"
            >
              <Plus className="w-4 h-4 mr-2" />
              Log Interaction
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-2xl p-6 border border-green-500/30">
              <p className="text-sm text-green-300 mb-1">7-Day Average</p>
              <div className="flex items-center">
                <Battery className={`w-8 h-8 mr-2 ${
                  getAverageSocialBattery() > 70 ? 'text-green-400' :
                  getAverageSocialBattery() > 40 ? 'text-yellow-400' :
                  'text-red-400'
                }`} />
                <p className="text-3xl font-black text-white">{getAverageSocialBattery()}%</p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-2xl p-6 border border-blue-500/30">
              <p className="text-sm text-blue-300 mb-1">Energizing</p>
              <p className="text-3xl font-black text-white">
                {socialBatteryLogs.filter(l => l.interactionType === 'energizing').length}
              </p>
            </div>
            <div className="bg-gradient-to-br from-red-500/10 to-orange-500/10 rounded-2xl p-6 border border-red-500/30">
              <p className="text-sm text-red-300 mb-1">Draining</p>
              <p className="text-3xl font-black text-white">
                {socialBatteryLogs.filter(l => l.interactionType === 'draining').length}
              </p>
            </div>
          </div>
          
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10 mb-6">
            <h3 className="text-lg font-bold text-white mb-4">Social Energy Trend (7 Days)</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={getSocialBatteryTrend()}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="date" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                />
                <Line type="monotone" dataKey="level" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-white mb-3">Recent Interactions</h3>
            {socialBatteryLogs.slice(0, 5).map(log => (
              <div key={log.id} className="bg-white/5 rounded-2xl p-4 border border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <Battery className={`w-5 h-5 ${
                      log.batteryLevel > 70 ? 'text-green-400' :
                      log.batteryLevel > 40 ? 'text-yellow-400' :
                      'text-red-400'
                    }`} />
                    <span className="text-white font-bold">{log.batteryLevel}%</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      log.interactionType === 'energizing' ? 'bg-green-500/20 text-green-300' :
                      log.interactionType === 'neutral' ? 'bg-gray-500/20 text-gray-300' :
                      'bg-red-500/20 text-red-300'
                    }`}>
                      {log.interactionType}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">
                    {new Date(log.timestamp).toLocaleDateString()}
                  </span>
                </div>
                {log.people && (
                  <p className="text-sm text-gray-400">With: {log.people}</p>
                )}
                {log.note && (
                  <p className="text-sm text-gray-400 mt-1 italic">{log.note}</p>
                )}
              </div>
            ))}
            {socialBatteryLogs.length === 0 && (
              <p className="text-gray-500 text-center py-8">No interactions logged yet.</p>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}
