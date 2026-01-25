'use client'

import { useState, useEffect } from 'react'
import { 
  Users, Heart, Calendar, Plus, Trash2, Edit2, Save, X, 
  MessageCircle, Coffee, Phone, Mail, Gift, Star, TrendingUp,
  Clock, AlertCircle, Sparkles, User, Briefcase, Home as HomeIcon,
  CheckCircle2, Bell, Check, Flame, MessageSquare, Shuffle
} from 'lucide-react'
import { 
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts'

// ==============================
// INTERFACES
// ==============================
interface SocialInteraction {
  id: string
  contactName: string
  type: 'Family' | 'Friends' | 'Work'
  activity: 'Call' | 'Message' | 'Meet' | 'Email' | 'Gift'
  quality?: 'Deep' | 'Casual' | 'Work'
  moodAfter?: '😄' | '😐' | '😔'
  energyBefore?: number // 1-5
  energyAfter?: number // 1-5
  date: string
  note?: string
  duration?: number // in minutes
}

interface Contact {
  id: string
  name: string
  type: 'Family' | 'Friends' | 'Work'
  lastContact: string
  frequency: 'Daily' | 'Weekly' | 'Monthly' | 'Occasional'
  relationship: string
  connectionStrength?: number // 0-100
  birthday?: string
  importantDates?: { date: string, event: string }[]
}

interface GratitudeNote {
  id: string
  person: string
  note: string
  date: string
}

interface Reminder {
  id: string
  contactName: string
  reminderType: 'Birthday' | 'Anniversary' | 'Check-in' | 'Other'
  dueDate: string
  note: string
  completed: boolean
}

interface RelationshipGoal {
  id: string
  description: string
  type: 'Family' | 'Friends' | 'Work'
  targetFrequency: 'Daily' | 'Weekly' | 'Biweekly' | 'Monthly'
  currentProgress: number
  targetProgress: number
}

interface ConflictNote {
  id: string
  contactName: string
  date: string
  emotion: 'Angry' | 'Hurt' | 'Confused' | 'Sad' | 'Frustrated'
  note: string
  repairIntention?: 'Apologize' | 'Reconnect' | 'Let Go' | 'Discuss'
  resolved: boolean
}

interface WeeklyReflection {
  weekStart: string
  question: string
  answer: string
}

interface SocialChallenge {
  id: string
  title: string
  description: string
  completed: boolean
  weekStart: string
}

interface RelationshipMoment {
  id: string
  contactName: string
  title: string
  description: string
  date: string
  photo?: string
}

interface RelationshipRitual {
  id: string
  contactName: string
  title: string
  frequency: 'Daily' | 'Weekly' | 'Monthly'
  lastCompleted?: string
  streak: number
}

interface ConversationPrompt {
  id: string
  category: 'Deep' | 'Fun' | 'Check-in' | 'Gratitude'
  prompt: string
}

interface RelationshipJournalEntry {
  id: string
  contactName: string
  note: string
  emotion?: 'Happy' | 'Concerned' | 'Grateful' | 'Frustrated' | 'Hopeful'
  date: string
  isPrivate: boolean
}

// ==============================
// CONFIGURATION
// ==============================
const activityConfig = {
  Call: { icon: Phone, color: '#10b981', bgColor: 'bg-emerald-50' },
  Message: { icon: MessageCircle, color: '#3b82f6', bgColor: 'bg-blue-50' },
  Meet: { icon: Coffee, color: '#f59e0b', bgColor: 'bg-amber-50' },
  Email: { icon: Mail, color: '#8b5cf6', bgColor: 'bg-purple-50' },
  Gift: { icon: Gift, color: '#ec4899', bgColor: 'bg-pink-50' },
}

const typeConfig = {
  Family: { icon: HomeIcon, color: '#ef4444' },
  Friends: { icon: Users, color: '#3b82f6' },
  Work: { icon: Briefcase, color: '#8b5cf6' },
}

const conversationPrompts: ConversationPrompt[] = [
  { id: '1', category: 'Deep', prompt: "What's been on your mind lately?" },
  { id: '2', category: 'Deep', prompt: "What are you most excited about right now?" },
  { id: '3', category: 'Fun', prompt: "If you could travel anywhere next month, where would you go?" },
  { id: '4', category: 'Fun', prompt: "What made you smile this week?" },
  { id: '5', category: 'Check-in', prompt: "How are you really doing?" },
  { id: '6', category: 'Check-in', prompt: "What's challenging you right now?" },
  { id: '7', category: 'Gratitude', prompt: "I appreciate you because..." },
  { id: '8', category: 'Gratitude', prompt: "Thank you for..." },
  { id: '9', category: 'Deep', prompt: "What's something you're proud of recently?" },
  { id: '10', category: 'Fun', prompt: "What's the best thing you've watched/read lately?" },
]

export default function SocialPage() {
  // ==============================
  // STATE
  // ==============================
  const [interactions, setInteractions] = useState<SocialInteraction[]>([])
  const [contacts, setContacts] = useState<Contact[]>([])
  const [gratitudeNotes, setGratitudeNotes] = useState<GratitudeNote[]>([])
  const [reminders, setReminders] = useState<Reminder[]>([])
  const [relationshipGoals, setRelationshipGoals] = useState<RelationshipGoal[]>([])
  const [conflictNotes, setConflictNotes] = useState<ConflictNote[]>([])
  const [weeklyReflections, setWeeklyReflections] = useState<WeeklyReflection[]>([])
  const [socialChallenges, setSocialChallenges] = useState<SocialChallenge[]>([])
  const [moments, setMoments] = useState<RelationshipMoment[]>([])
  const [rituals, setRituals] = useState<RelationshipRitual[]>([])
  const [journalEntries, setJournalEntries] = useState<RelationshipJournalEntry[]>([])
  
  // Form states
  const [newInteraction, setNewInteraction] = useState({
    contactName: '',
    type: 'Friends' as SocialInteraction['type'],
    activity: 'Message' as SocialInteraction['activity'],
    quality: 'Casual' as SocialInteraction['quality'],
    moodAfter: '😐' as SocialInteraction['moodAfter'],
    energyBefore: 3,
    energyAfter: 3,
    date: '',
    note: '',
    duration: ''
  })
  const [newContact, setNewContact] = useState({
    name: '',
    type: 'Friends' as Contact['type'],
    relationship: '',
    frequency: 'Weekly' as Contact['frequency'],
    birthday: ''
  })
  const [newGratitude, setNewGratitude] = useState({ person: '', note: '' })
  const [newReminder, setNewReminder] = useState({
    contactName: '',
    reminderType: 'Check-in' as Reminder['reminderType'],
    dueDate: '',
    note: ''
  })
  const [newGoal, setNewGoal] = useState({
    description: '',
    type: 'Friends' as RelationshipGoal['type'],
    targetFrequency: 'Weekly' as RelationshipGoal['targetFrequency']
  })
  const [newConflict, setNewConflict] = useState({
    contactName: '',
    emotion: 'Confused' as ConflictNote['emotion'],
    note: '',
    repairIntention: 'Discuss' as ConflictNote['repairIntention']
  })
  const [weeklyReflectionAnswer, setWeeklyReflectionAnswer] = useState('')

  // ==============================
  // LOCALSTORAGE PERSISTENCE
  // ==============================
  useEffect(() => {
    const savedInteractions = localStorage.getItem('social_interactions')
    const savedContacts = localStorage.getItem('social_contacts')
    const savedGratitude = localStorage.getItem('social_gratitude')
    const savedReminders = localStorage.getItem('social_reminders')
    const savedGoals = localStorage.getItem('social_goals')
    const savedConflicts = localStorage.getItem('social_conflicts')
    const savedReflections = localStorage.getItem('social_reflections')
    const savedChallenges = localStorage.getItem('social_challenges')
    const savedMoments = localStorage.getItem('social_moments')
    const savedRituals = localStorage.getItem('social_rituals')
    const savedJournal = localStorage.getItem('social_journal')

    if (savedInteractions) setInteractions(JSON.parse(savedInteractions))
    if (savedContacts) setContacts(JSON.parse(savedContacts))
    if (savedGratitude) setGratitudeNotes(JSON.parse(savedGratitude))
    if (savedReminders) setReminders(JSON.parse(savedReminders))
    if (savedGoals) setRelationshipGoals(JSON.parse(savedGoals))
    if (savedConflicts) setConflictNotes(JSON.parse(savedConflicts))
    if (savedReflections) setWeeklyReflections(JSON.parse(savedReflections))
    if (savedChallenges) setSocialChallenges(JSON.parse(savedChallenges))
    if (savedMoments) setMoments(JSON.parse(savedMoments))
    if (savedRituals) setRituals(JSON.parse(savedRituals))
    if (savedJournal) setJournalEntries(JSON.parse(savedJournal))

    // Set default date
    const today = new Date().toISOString().split('T')[0]
    setNewInteraction(prev => ({ ...prev, date: today }))
    
    // Initialize weekly challenge if none exists for this week
    const weekStart = getWeekStart()
    const existingChallenge = JSON.parse(savedChallenges || '[]').find((c: SocialChallenge) => c.weekStart === weekStart)
    if (!existingChallenge) {
      generateWeeklyChallenge(weekStart)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('social_interactions', JSON.stringify(interactions))
  }, [interactions])

  useEffect(() => {
    localStorage.setItem('social_contacts', JSON.stringify(contacts))
  }, [contacts])

  useEffect(() => {
    localStorage.setItem('social_gratitude', JSON.stringify(gratitudeNotes))
  }, [gratitudeNotes])

  useEffect(() => {
    localStorage.setItem('social_reminders', JSON.stringify(reminders))
  }, [reminders])

  useEffect(() => {
    localStorage.setItem('social_goals', JSON.stringify(relationshipGoals))
  }, [relationshipGoals])

  useEffect(() => {
    localStorage.setItem('social_conflicts', JSON.stringify(conflictNotes))
  }, [conflictNotes])

  useEffect(() => {
    localStorage.setItem('social_reflections', JSON.stringify(weeklyReflections))
  }, [weeklyReflections])

  useEffect(() => {
    localStorage.setItem('social_challenges', JSON.stringify(socialChallenges))
  }, [socialChallenges])

  useEffect(() => {
    localStorage.setItem('social_moments', JSON.stringify(moments))
  }, [moments])

  useEffect(() => {
    localStorage.setItem('social_rituals', JSON.stringify(rituals))
  }, [rituals])

  useEffect(() => {
    localStorage.setItem('social_journal', JSON.stringify(journalEntries))
  }, [journalEntries])

  // ==============================
  // HELPER FUNCTIONS
  // ==============================
  const getWeekStart = () => {
    const today = new Date()
    const day = today.getDay()
    const diff = today.getDate() - day
    const weekStart = new Date(today.setDate(diff))
    return weekStart.toISOString().split('T')[0]
  }

  const generateWeeklyChallenge = (weekStart: string) => {
    const challenges = [
      { title: 'Reach Out', description: 'Connect with 1 old friend this week' },
      { title: 'Express Gratitude', description: 'Tell someone why you appreciate them' },
      { title: 'Offline Connection', description: 'Have one face-to-face conversation' },
      { title: 'Family First', description: 'Make time for a family member' },
      { title: 'Quality Time', description: 'Have a deep conversation with someone' },
    ]
    const randomChallenge = challenges[Math.floor(Math.random() * challenges.length)]
    const newChallenge: SocialChallenge = {
      id: Date.now().toString(),
      title: randomChallenge.title,
      description: randomChallenge.description,
      completed: false,
      weekStart
    }
    setSocialChallenges(prev => [newChallenge, ...prev])
  }

  const getWeeklyReflectionQuestion = () => {
    const questions = [
      "Who made you feel supported this week?",
      "Who do you want to reconnect with?",
      "What relationship brought you joy this week?",
      "Who could use your support right now?",
      "Which interaction energized you most?"
    ]
    const weekStart = getWeekStart()
    const existingReflection = weeklyReflections.find(r => r.weekStart === weekStart)
    if (existingReflection) return existingReflection.question
    return questions[Math.floor(Math.random() * questions.length)]
  }

  // ==============================
  // CALCULATIONS
  // ==============================
  
  // Social Balance Score (out of 10)
  const calculateSocialBalance = () => {
    let score = 5.0
    
    // Recent interactions (max +3.0)
    const last7Days = interactions.filter(i => {
      const interactionDate = new Date(i.date)
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)
      return interactionDate >= weekAgo
    })
    score += Math.min(last7Days.length / 5, 3.0)
    
    // Diversity of relationship types (max +2.0)
    const typesThisWeek = new Set(last7Days.map(i => i.type))
    score += typesThisWeek.size * 0.66
    
    // Gratitude practice (max +1.0)
    const gratitudeThisWeek = gratitudeNotes.filter(g => {
      const noteDate = new Date(g.date)
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)
      return noteDate >= weekAgo
    })
    score += Math.min(gratitudeThisWeek.length / 3, 1.0)
    
    return Math.max(0, Math.min(10, score))
  }

  const socialBalanceScore = calculateSocialBalance()

  // Weekly interaction pattern
  const getLast7DaysInteractions = () => {
    const days = []
    for (let i = 6; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().split('T')[0]
      const dayInteractions = interactions.filter(int => int.date === dateStr)
      days.push({
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        count: dayInteractions.length,
        date: dateStr,
        dayOfWeek: date.getDay()
      })
    }
    return days
  }

  // Type breakdown
  const getTypeBreakdown = () => {
    const breakdown = {
      Family: interactions.filter(i => i.type === 'Family').length,
      Friends: interactions.filter(i => i.type === 'Friends').length,
      Work: interactions.filter(i => i.type === 'Work').length,
    }
    return Object.entries(breakdown).map(([type, count]) => ({
      name: type,
      value: count,
      color: typeConfig[type as keyof typeof typeConfig].color
    })).filter(b => b.value > 0)
  }

  // Smart Insights
  const getSmartInsights = () => {
    const insights = []
    const last7Days = getLast7DaysInteractions()
    
    // Mid-week connection pattern
    const midWeekCount = last7Days.filter(d => d.dayOfWeek >= 2 && d.dayOfWeek <= 4).reduce((sum, d) => sum + d.count, 0)
    const weekendCount = last7Days.filter(d => d.dayOfWeek === 0 || d.dayOfWeek === 6).reduce((sum, d) => sum + d.count, 0)
    
    if (midWeekCount > weekendCount && midWeekCount > 0) {
      insights.push({
        icon: TrendingUp,
        text: '📅 You connect more mid-week',
        color: 'text-blue-600'
      })
    }
    
    // Low activity warning
    const totalThisWeek = last7Days.reduce((sum, d) => sum + d.count, 0)
    if (totalThisWeek < 5) {
      insights.push({
        icon: AlertCircle,
        text: '⚠️ Low social activity this week',
        color: 'text-yellow-600'
      })
    } else {
      insights.push({
        icon: CheckCircle2,
        text: `✅ ${totalThisWeek} meaningful connections this week`,
        color: 'text-green-600'
      })
    }
    
    // Family connection
    const familyThisWeek = interactions.filter(i => {
      const interactionDate = new Date(i.date)
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)
      return interactionDate >= weekAgo && i.type === 'Family'
    })
    
    if (familyThisWeek.length === 0) {
      insights.push({
        icon: Heart,
        text: '💗 Consider connecting with family',
        color: 'text-pink-600'
      })
    }
    
    // Upcoming reminders
    const upcomingReminders = reminders.filter(r => !r.completed && new Date(r.dueDate) <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000))
    if (upcomingReminders.length > 0) {
      insights.push({
        icon: Bell,
        text: `🔔 ${upcomingReminders.length} reminder${upcomingReminders.length > 1 ? 's' : ''} this week`,
        color: 'text-purple-600'
      })
    }
    
    return insights
  }

  // Neglected Connections
  const getNeglectedConnections = () => {
    const today = new Date()
    return contacts.filter(contact => {
      const lastContact = new Date(contact.lastContact)
      const daysSince = Math.floor((today.getTime() - lastContact.getTime()) / (1000 * 60 * 60 * 24))
      
      if (contact.frequency === 'Daily' && daysSince > 2) return true
      if (contact.frequency === 'Weekly' && daysSince > 10) return true
      if (contact.frequency === 'Monthly' && daysSince > 35) return true
      return false
    })
  }

  // Social Energy Patterns
  const getSocialEnergyPattern = () => {
    const energyInteractions = interactions.filter(i => i.energyBefore && i.energyAfter)
    if (energyInteractions.length === 0) return null
    
    const avgEnergyChange = energyInteractions.reduce((sum, i) => 
      sum + ((i.energyAfter || 0) - (i.energyBefore || 0)), 0
    ) / energyInteractions.length
    
    const byType = {
      Family: energyInteractions.filter(i => i.type === 'Family'),
      Friends: energyInteractions.filter(i => i.type === 'Friends'),
      Work: energyInteractions.filter(i => i.type === 'Work')
    }
    
    const bestType = Object.entries(byType).reduce((best, [type, ints]) => {
      if (ints.length === 0) return best
      const avgChange = ints.reduce((sum, i) => sum + ((i.energyAfter || 0) - (i.energyBefore || 0)), 0) / ints.length
      return avgChange > best.change ? { type, change: avgChange } : best
    }, { type: '', change: -10 })
    
    return {
      avgEnergyChange,
      bestType: bestType.type,
      isEnergizing: avgEnergyChange > 0.5
    }
  }

  // Social Diversity Score
  const getSocialDiversityScore = () => {
    const last30Days = interactions.filter(i => {
      const interactionDate = new Date(i.date)
      const monthAgo = new Date()
      monthAgo.setDate(monthAgo.getDate() - 30)
      return interactionDate >= monthAgo
    })
    
    const familyCount = last30Days.filter(i => i.type === 'Family').length
    const friendsCount = last30Days.filter(i => i.type === 'Friends').length
    const workCount = last30Days.filter(i => i.type === 'Work').length
    const total = last30Days.length || 1
    
    return {
      family: (familyCount / total) * 100,
      friends: (friendsCount / total) * 100,
      work: (workCount / total) * 100,
      dominant: familyCount > friendsCount && familyCount > workCount ? 'Family' :
                friendsCount > workCount ? 'Friends' : 'Work'
    }
  }

  // People Dashboard - Top 5 by connection strength
  const getPeopleDashboard = () => {
    const personStats = new Map<string, {
      name: string
      type: string
      interactionCount: number
      lastContact: string
      energyImpact: number
      size: number
      color: string
    }>()

    // Calculate stats for each person
    interactions.forEach(interaction => {
      const existing = personStats.get(interaction.contactName) || {
        name: interaction.contactName,
        type: interaction.type,
        interactionCount: 0,
        lastContact: interaction.date,
        energyImpact: 0,
        size: 0,
        color: ''
      }

      existing.interactionCount++
      if (interaction.date > existing.lastContact) existing.lastContact = interaction.date
      
      // Calculate energy impact
      if (interaction.energyBefore && interaction.energyAfter) {
        existing.energyImpact += (interaction.energyAfter - interaction.energyBefore)
      }

      personStats.set(interaction.contactName, existing)
    })

    // Calculate size and color for each person
    const people = Array.from(personStats.values()).map(person => {
      // Size based on interaction count (20-80)
      person.size = Math.min(80, 20 + person.interactionCount * 5)
      
      // Color based on energy impact
      const avgEnergyImpact = person.energyImpact / person.interactionCount
      person.color = avgEnergyImpact > 0.5 ? '#10b981' : // Green - energizing
                     avgEnergyImpact < -0.5 ? '#ef4444' : // Red - draining
                     '#f59e0b' // Orange - neutral
      
      return person
    })

    // Return top 5 by interaction count
    return people.sort((a, b) => b.interactionCount - a.interactionCount).slice(0, 5)
  }

  // Emotional Impact Ranking
  const getEmotionalImpact = () => {
    const personImpact = new Map<string, { name: string, totalImpact: number, count: number, avgImpact: number }>()

    interactions.forEach(interaction => {
      if (interaction.energyBefore && interaction.energyAfter) {
        const impact = interaction.energyAfter - interaction.energyBefore
        const existing = personImpact.get(interaction.contactName) || {
          name: interaction.contactName,
          totalImpact: 0,
          count: 0,
          avgImpact: 0
        }
        existing.totalImpact += impact
        existing.count++
        personImpact.set(interaction.contactName, existing)
      }
    })

    // Calculate averages and sort
    const people = Array.from(personImpact.values()).map(person => ({
      ...person,
      avgImpact: person.totalImpact / person.count
    }))

    const uplifting = people.filter(p => p.avgImpact > 0.3).sort((a, b) => b.avgImpact - a.avgImpact)
    const draining = people.filter(p => p.avgImpact < -0.3).sort((a, b) => a.avgImpact - b.avgImpact)

    return { uplifting, draining }
  }

  // Connection Streaks per person
  const getConnectionStreaks = () => {
    const streaks = new Map<string, { name: string, streak: number, lastContact: string }>()

    contacts.forEach(contact => {
      const personInteractions = interactions
        .filter(i => i.contactName === contact.name)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

      if (personInteractions.length === 0) {
        streaks.set(contact.name, { name: contact.name, streak: 0, lastContact: contact.lastContact })
        return
      }

      // Calculate streak based on frequency
      let streak = 0
      let expectedInterval = contact.frequency === 'Daily' ? 1 :
                           contact.frequency === 'Weekly' ? 7 :
                           contact.frequency === 'Monthly' ? 30 : 14

      for (let i = 0; i < personInteractions.length - 1; i++) {
        const current = new Date(personInteractions[i].date)
        const next = new Date(personInteractions[i + 1].date)
        const daysDiff = Math.floor((current.getTime() - next.getTime()) / (1000 * 60 * 60 * 24))
        
        if (daysDiff <= expectedInterval * 1.5) {
          streak++
        } else {
          break
        }
      }

      streaks.set(contact.name, {
        name: contact.name,
        streak: streak,
        lastContact: personInteractions[0].date
      })
    })

    return Array.from(streaks.values()).sort((a, b) => b.streak - a.streak)
  }

  // ==============================
  // CRUD OPERATIONS
  // ==============================
  const addInteraction = () => {
    if (!newInteraction.contactName || !newInteraction.date) return
    
    const interaction: SocialInteraction = {
      id: Date.now().toString(),
      contactName: newInteraction.contactName,
      type: newInteraction.type,
      activity: newInteraction.activity,
      quality: newInteraction.quality,
      moodAfter: newInteraction.moodAfter,
      energyBefore: newInteraction.energyBefore,
      energyAfter: newInteraction.energyAfter,
      date: newInteraction.date,
      note: newInteraction.note || undefined,
      duration: newInteraction.duration ? parseInt(newInteraction.duration) : undefined
    }
    
    setInteractions([interaction, ...interactions])
    setNewInteraction({
      contactName: '',
      type: 'Friends',
      activity: 'Message',
      quality: 'Casual',
      moodAfter: '😐',
      energyBefore: 3,
      energyAfter: 3,
      date: new Date().toISOString().split('T')[0],
      note: '',
      duration: ''
    })
    
    // Update contact last contact date
    const contactIndex = contacts.findIndex(c => c.name === interaction.contactName)
    if (contactIndex >= 0) {
      const updated = [...contacts]
      updated[contactIndex].lastContact = interaction.date
      setContacts(updated)
    }
  }

  const deleteInteraction = (id: string) => {
    setInteractions(interactions.filter(i => i.id !== id))
  }

  const addContact = () => {
    if (!newContact.name || !newContact.relationship) return
    
    const contact: Contact = {
      id: Date.now().toString(),
      name: newContact.name,
      type: newContact.type,
      relationship: newContact.relationship,
      frequency: newContact.frequency,
      lastContact: new Date().toISOString().split('T')[0]
    }
    
    setContacts([...contacts, contact])
    setNewContact({ name: '', type: 'Friends', relationship: '', frequency: 'Weekly', birthday: '' })
  }

  const deleteContact = (id: string) => {
    setContacts(contacts.filter(c => c.id !== id))
  }

  const addGratitudeNote = () => {
    if (!newGratitude.person || !newGratitude.note) return
    
    const note: GratitudeNote = {
      id: Date.now().toString(),
      person: newGratitude.person,
      note: newGratitude.note,
      date: new Date().toISOString().split('T')[0]
    }
    
    setGratitudeNotes([note, ...gratitudeNotes])
    setNewGratitude({ person: '', note: '' })
  }

  const deleteGratitudeNote = (id: string) => {
    setGratitudeNotes(gratitudeNotes.filter(g => g.id !== id))
  }

  const addReminder = () => {
    if (!newReminder.contactName || !newReminder.dueDate) return
    
    const reminder: Reminder = {
      id: Date.now().toString(),
      contactName: newReminder.contactName,
      reminderType: newReminder.reminderType,
      dueDate: newReminder.dueDate,
      note: newReminder.note,
      completed: false
    }
    
    setReminders([...reminders, reminder])
    setNewReminder({ contactName: '', reminderType: 'Check-in', dueDate: '', note: '' })
  }

  const toggleReminder = (id: string) => {
    setReminders(reminders.map(r => 
      r.id === id ? { ...r, completed: !r.completed } : r
    ))
  }

  const deleteReminder = (id: string) => {
    setReminders(reminders.filter(r => r.id !== id))
  }

  const addRelationshipGoal = () => {
    if (!newGoal.description) return
    
    const goal: RelationshipGoal = {
      id: Date.now().toString(),
      description: newGoal.description,
      type: newGoal.type,
      targetFrequency: newGoal.targetFrequency,
      currentProgress: 0,
      targetProgress: newGoal.targetFrequency === 'Daily' ? 7 : newGoal.targetFrequency === 'Weekly' ? 1 : 0.5
    }
    
    setRelationshipGoals([...relationshipGoals, goal])
    setNewGoal({ description: '', type: 'Friends', targetFrequency: 'Weekly' })
  }

  const deleteGoal = (id: string) => {
    setRelationshipGoals(relationshipGoals.filter(g => g.id !== id))
  }

  const addConflictNote = () => {
    if (!newConflict.contactName || !newConflict.note) return
    
    const conflict: ConflictNote = {
      id: Date.now().toString(),
      contactName: newConflict.contactName,
      date: new Date().toISOString().split('T')[0],
      emotion: newConflict.emotion,
      note: newConflict.note,
      repairIntention: newConflict.repairIntention,
      resolved: false
    }
    
    setConflictNotes([conflict, ...conflictNotes])
    setNewConflict({ contactName: '', emotion: 'Confused', note: '', repairIntention: 'Discuss' })
  }

  const toggleConflictResolved = (id: string) => {
    setConflictNotes(conflictNotes.map(c => 
      c.id === id ? { ...c, resolved: !c.resolved } : c
    ))
  }

  const deleteConflict = (id: string) => {
    setConflictNotes(conflictNotes.filter(c => c.id !== id))
  }

  const saveWeeklyReflection = () => {
    if (!weeklyReflectionAnswer) return
    
    const weekStart = getWeekStart()
    const reflection: WeeklyReflection = {
      weekStart,
      question: getWeeklyReflectionQuestion(),
      answer: weeklyReflectionAnswer
    }
    
    setWeeklyReflections([reflection, ...weeklyReflections.filter(r => r.weekStart !== weekStart)])
    setWeeklyReflectionAnswer('')
  }

  const toggleChallenge = (id: string) => {
    setSocialChallenges(socialChallenges.map(c =>
      c.id === id ? { ...c, completed: !c.completed } : c
    ))
  }

  // Moments CRUD
  const addMoment = (contactName: string, title: string, description: string, photo?: string) => {
    const moment: RelationshipMoment = {
      id: Date.now().toString(),
      contactName,
      title,
      description,
      date: new Date().toISOString().split('T')[0],
      photo
    }
    setMoments([moment, ...moments])
  }

  const deleteMoment = (id: string) => {
    setMoments(moments.filter(m => m.id !== id))
  }

  // Rituals CRUD
  const addRitual = (contactName: string, title: string, frequency: 'Daily' | 'Weekly' | 'Monthly') => {
    const ritual: RelationshipRitual = {
      id: Date.now().toString(),
      contactName,
      title,
      frequency,
      streak: 0
    }
    setRituals([...rituals, ritual])
  }

  const completeRitual = (id: string) => {
    setRituals(rituals.map(r => {
      if (r.id === id) {
        const today = new Date().toISOString().split('T')[0]
        return {
          ...r,
          lastCompleted: today,
          streak: r.streak + 1
        }
      }
      return r
    }))
  }

  const deleteRitual = (id: string) => {
    setRituals(rituals.filter(r => r.id !== id))
  }

  // Journal CRUD
  const addJournalEntry = (contactName: string, note: string, emotion?: 'Happy' | 'Concerned' | 'Grateful' | 'Frustrated' | 'Hopeful') => {
    const entry: RelationshipJournalEntry = {
      id: Date.now().toString(),
      contactName,
      note,
      emotion,
      date: new Date().toISOString().split('T')[0],
      isPrivate: true
    }
    setJournalEntries([entry, ...journalEntries])
  }

  const deleteJournalEntry = (id: string) => {
    setJournalEntries(journalEntries.filter(j => j.id !== id))
  }

  // ==============================
  // RENDER
  // ==============================
  const smartInsights = getSmartInsights()
  const last7Days = getLast7DaysInteractions()
  const typeBreakdown = getTypeBreakdown()
  const neglectedConnections = getNeglectedConnections()
  const energyPattern = getSocialEnergyPattern()
  const diversityScore = getSocialDiversityScore()
  const weeklyReflectionQuestion = getWeeklyReflectionQuestion()
  const thisWeeksChallenge = socialChallenges.find(c => c.weekStart === getWeekStart())
  const peopleDashboard = getPeopleDashboard()
  const emotionalImpact = getEmotionalImpact()
  const connectionStreaks = getConnectionStreaks()
  const [selectedPromptCategory, setSelectedPromptCategory] = useState<'All' | 'Deep' | 'Fun' | 'Check-in' | 'Gratitude'>('All')
  const [currentPrompt, setCurrentPrompt] = useState(conversationPrompts[0])

  const filteredPrompts = selectedPromptCategory === 'All' 
    ? conversationPrompts 
    : conversationPrompts.filter(p => p.category === selectedPromptCategory)

  const getRandomPrompt = () => {
    const randomIndex = Math.floor(Math.random() * filteredPrompts.length)
    setCurrentPrompt(filteredPrompts[randomIndex])
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 p-4 md:p-6 space-y-6 md:space-y-8">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-purple-500/20 to-transparent rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 left-1/4 w-[800px] h-[800px] bg-gradient-to-tl from-pink-500/20 to-transparent rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="relative z-10 space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-2xl border border-white/10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-2">Social & Relationships 💗</h1>
              <p className="text-purple-100 text-sm md:text-base lg:text-lg">Your personal relationship reflection tool</p>
              <p className="text-purple-200/80 text-xs md:text-sm mt-2">✨ Log interactions from WhatsApp, calls, meetings • Track patterns • Reflect on what matters • All data stays private on your device</p>
            </div>
          </div>
        </div>

        {/* Social Balance Score */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1">
              <h2 className="text-xl md:text-2xl font-black text-white mb-2 flex items-center">
                <Sparkles className="w-6 h-6 mr-2 text-yellow-400" />
                Social Balance Score
              </h2>
              <p className="text-gray-400 text-sm md:text-base mb-4">How intentional and balanced are your connections?</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                <div className="bg-white/5 rounded-lg p-3">
                  <div className="text-gray-400 text-xs mb-1">This Week</div>
                  <div className="font-bold text-blue-400">{last7Days.reduce((sum, d) => sum + d.count, 0)} connections</div>
                </div>
                <div className="bg-white/5 rounded-lg p-3">
                  <div className="text-gray-400 text-xs mb-1">Diversity</div>
                  <div className="font-bold text-purple-400">{new Set(interactions.slice(0, 20).map(i => i.type)).size} types</div>
                </div>
                <div className="bg-white/5 rounded-lg p-3">
                  <div className="text-gray-400 text-xs mb-1">Gratitude</div>
                  <div className="font-bold text-pink-400">{gratitudeNotes.length} notes</div>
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
                    stroke={socialBalanceScore >= 7 ? '#ec4899' : socialBalanceScore >= 5 ? '#a855f7' : '#6b7280'}
                    strokeWidth="12" 
                    fill="none"
                    strokeDasharray={`${(socialBalanceScore / 10) * 377} 377`}
                    strokeLinecap="round"
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className={`text-4xl md:text-5xl font-black ${socialBalanceScore >= 7 ? 'text-pink-400' : socialBalanceScore >= 5 ? 'text-purple-400' : 'text-gray-400'}`}>
                    {socialBalanceScore.toFixed(1)}
                  </div>
                  <div className="text-xs text-gray-400">/ 10</div>
                </div>
              </div>
              <div className={`mt-3 px-4 py-2 rounded-full text-sm font-bold ${
                socialBalanceScore >= 7 ? 'bg-pink-500/20 text-pink-400' : 
                socialBalanceScore >= 5 ? 'bg-purple-500/20 text-purple-400' : 
                'bg-gray-500/20 text-gray-400'
              }`}>
                {socialBalanceScore >= 7 ? '🌟 Thriving' : socialBalanceScore >= 5 ? '💫 Connected' : '🌱 Growing'}
              </div>
            </div>
          </div>
        </div>

        {/* How This Works - Privacy Notice */}
        <div className="bg-gradient-to-br from-blue-900/40 to-indigo-900/40 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-blue-500/30">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-6 h-6 text-blue-300" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white mb-3">How This Works (Privacy-First)</h3>
              <div className="space-y-2 text-blue-100 text-sm">
                <p>✅ <strong>Interactions happen outside</strong> — Call on WhatsApp, meet in person, text via your phone</p>
                <p>✅ <strong>Log them here</strong> — Record who you connected with, when, and how you felt</p>
                <p>✅ <strong>Get insights</strong> — See patterns, energy impact, neglected connections, streaks</p>
                <p>✅ <strong>Take intentional action</strong> — Use reminders and prompts to strengthen relationships externally</p>
                <p>🔒 <strong>100% Private</strong> — All data stored locally on YOUR device. Nothing is shared, synced, or sent to servers.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Smart Insights */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
          <h2 className="text-2xl md:text-3xl font-black text-white mb-6 flex items-center">
            <AlertCircle className="w-7 h-7 mr-3 text-yellow-400" />
            Smart Insights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {smartInsights.map((insight, idx) => (
              <div key={idx} className="bg-white/5 rounded-2xl p-6 flex items-start space-x-4 transform hover:scale-105 transition-all duration-300">
                <insight.icon className={`w-6 h-6 ${insight.color} flex-shrink-0`} />
                <p className={`text-sm md:text-base font-medium ${insight.color}`}>{insight.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Weekly Activity Pattern */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-6">Weekly Connection Pattern</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={last7Days}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="day" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#fff' }}
                />
                <Bar dataKey="count" fill="#a855f7" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Relationship Type Breakdown */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-6">Relationship Balance</h2>
            {typeBreakdown.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={typeBreakdown}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {typeBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-gray-400">
                No interactions yet. Start logging your connections!
              </div>
            )}
          </div>
        </div>

        {/* Log Interaction & Gratitude */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Log Social Interaction */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-2 flex items-center">
              <Plus className="w-6 h-6 mr-2 text-purple-400" />
              Log Interaction
            </h2>
            <p className="text-gray-400 text-sm mb-6">Record a call, text, meeting, or any connection that happened outside LifeSphere</p>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Contact Name</label>
                  <input
                    type="text"
                    placeholder="Who did you connect with?"
                    value={newInteraction.contactName}
                    onChange={(e) => setNewInteraction({...newInteraction, contactName: e.target.value})}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-purple-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Date</label>
                  <input
                    type="date"
                    value={newInteraction.date}
                    onChange={(e) => setNewInteraction({...newInteraction, date: e.target.value})}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-purple-400 focus:outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Type</label>
                  <select
                    value={newInteraction.type}
                    onChange={(e) => setNewInteraction({...newInteraction, type: e.target.value as SocialInteraction['type']})}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-purple-400 focus:outline-none"
                  >
                    <option value="Family">Family</option>
                    <option value="Friends">Friends</option>
                    <option value="Work">Work</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Activity</label>
                  <select
                    value={newInteraction.activity}
                    onChange={(e) => setNewInteraction({...newInteraction, activity: e.target.value as SocialInteraction['activity']})}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-purple-400 focus:outline-none"
                  >
                    <option value="Call">Call</option>
                    <option value="Message">Message</option>
                    <option value="Meet">Meet</option>
                    <option value="Email">Email</option>
                    <option value="Gift">Gift</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Note (optional)</label>
                <input
                  type="text"
                  placeholder="How was it?"
                  value={newInteraction.note}
                  onChange={(e) => setNewInteraction({...newInteraction, note: e.target.value})}
                  onKeyPress={(e) => e.key === 'Enter' && addInteraction()}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-purple-400 focus:outline-none"
                />
              </div>
              <button
                onClick={addInteraction}
                className="w-full px-6 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Log Interaction</span>
              </button>
            </div>
          </div>

          {/* Gratitude Notes */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
            <h2 className="text-2xl font-black text-white mb-2 flex items-center">
              <Heart className="w-6 h-6 mr-2 text-pink-400" />
              Gratitude Note
            </h2>
            <p className="text-gray-400 text-sm mb-6">Private notes of appreciation (you can share them externally if you want)</p>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Person</label>
                <input
                  type="text"
                  placeholder="Who are you grateful for?"
                  value={newGratitude.person}
                  onChange={(e) => setNewGratitude({...newGratitude, person: e.target.value})}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-pink-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-sm text-gray-400 mb-2 block">What are you grateful for?</label>
                <textarea
                  placeholder="Express your appreciation..."
                  value={newGratitude.note}
                  onChange={(e) => setNewGratitude({...newGratitude, note: e.target.value})}
                  rows={4}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-pink-400 focus:outline-none resize-none"
                />
              </div>
              <button
                onClick={addGratitudeNote}
                className="w-full px-6 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Heart className="w-5 h-5" />
                <span>Save Gratitude</span>
              </button>
            </div>

            {/* Recent Gratitude Notes */}
            {gratitudeNotes.length > 0 && (
              <div className="mt-6 space-y-3">
                <h3 className="text-sm font-bold text-gray-400">Recent Notes</h3>
                {gratitudeNotes.slice(0, 3).map(note => (
                  <div key={note.id} className="bg-pink-500/10 rounded-xl p-4 border border-pink-500/30">
                    <div className="flex items-start justify-between mb-2">
                      <div className="font-bold text-white">{note.person}</div>
                      <button onClick={() => deleteGratitudeNote(note.id)} className="text-pink-400 hover:text-pink-300">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-sm text-gray-300 italic">&ldquo;{note.note}&rdquo;</p>
                    <div className="text-xs text-gray-400 mt-2">{new Date(note.date).toLocaleDateString()}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Relationship Reminders */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
          <h2 className="text-2xl md:text-3xl font-black text-white mb-2 flex items-center">
            <Bell className="w-7 h-7 mr-3 text-blue-400" />
            Relationship Reminders
          </h2>
          <p className="text-gray-400 text-sm mb-6">Set reminders to reach out (you'll contact them via phone, WhatsApp, etc.)</p>

          {/* Add Reminder Form */}
          <div className="bg-white/5 rounded-2xl p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <input
                type="text"
                placeholder="Contact name"
                value={newReminder.contactName}
                onChange={(e) => setNewReminder({...newReminder, contactName: e.target.value})}
                className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-blue-400 focus:outline-none"
              />
              <select
                value={newReminder.reminderType}
                onChange={(e) => setNewReminder({...newReminder, reminderType: e.target.value as Reminder['reminderType']})}
                className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-blue-400 focus:outline-none"
              >
                <option value="Check-in">Check-in</option>
                <option value="Birthday">Birthday</option>
                <option value="Anniversary">Anniversary</option>
                <option value="Other">Other</option>
              </select>
              <input
                type="date"
                value={newReminder.dueDate}
                onChange={(e) => setNewReminder({...newReminder, dueDate: e.target.value})}
                className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-blue-400 focus:outline-none"
              />
              <button
                onClick={addReminder}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-bold rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                <Plus className="w-5 h-5 mx-auto" />
              </button>
            </div>
          </div>

          {/* Reminders List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reminders.map(reminder => {
              const daysUntil = Math.ceil((new Date(reminder.dueDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
              const isOverdue = daysUntil < 0
              const isUpcoming = daysUntil <= 7 && daysUntil >= 0
              
              return (
                <div key={reminder.id} className={`rounded-2xl p-6 border ${
                  reminder.completed ? 'bg-gray-500/10 border-gray-500/30' :
                  isOverdue ? 'bg-red-500/10 border-red-500/30' :
                  isUpcoming ? 'bg-yellow-500/10 border-yellow-500/30' :
                  'bg-blue-500/10 border-blue-500/30'
                }`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <button 
                          onClick={() => toggleReminder(reminder.id)}
                          className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                            reminder.completed ? 'bg-green-500 border-green-500' : 'border-gray-400'
                          }`}
                        >
                          {reminder.completed && <Check className="w-4 h-4 text-white" />}
                        </button>
                        <h3 className={`text-lg font-bold ${reminder.completed ? 'text-gray-400 line-through' : 'text-white'}`}>
                          {reminder.contactName}
                        </h3>
                      </div>
                      <div className="text-sm text-gray-400 mb-2">{reminder.reminderType}</div>
                      <div className={`text-xs font-medium ${
                        isOverdue ? 'text-red-400' : isUpcoming ? 'text-yellow-400' : 'text-blue-400'
                      }`}>
                        {isOverdue ? `${Math.abs(daysUntil)} days overdue` :
                         daysUntil === 0 ? 'Today!' :
                         daysUntil === 1 ? 'Tomorrow' :
                         `In ${daysUntil} days`}
                      </div>
                    </div>
                    <button onClick={() => deleteReminder(reminder.id)} className="text-red-400 hover:text-red-300">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="text-sm text-gray-400">{new Date(reminder.dueDate).toLocaleDateString()}</div>
                </div>
              )
            })}
          </div>

          {reminders.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <Calendar className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg">No reminders yet. Add your first reminder above!</p>
            </div>
          )}
        </div>

        {/* ======================================= */}
        {/* ATTRACTION FEATURES - People Dashboard */}
        {/* ======================================= */}
        <div className="bg-gradient-to-br from-pink-900/90 to-rose-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-pink-500/20">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <Sparkles className="w-8 h-8 text-pink-400" />
              <div>
                <h2 className="text-2xl md:text-3xl font-black text-white">Your People Universe</h2>
                <p className="text-pink-200 text-sm mt-1">Visual map of your top 5 connections • Size = frequency • Color = emotional impact</p>
              </div>
            </div>
          </div>
          
          <div className="bg-pink-500/10 rounded-xl p-4 mb-6 text-pink-200 text-sm">
            👉 This shows YOUR patterns based on interactions YOU log. Circle size = how often you connect, color = how it affects your energy.
          </div>
          
          {peopleDashboard.length > 0 ? (
            <div className="relative h-96 bg-black/20 rounded-2xl p-8 flex items-center justify-center">
              {/* SVG Visualization */}
              <svg width="100%" height="100%" viewBox="0 0 600 350">
                {peopleDashboard.map((person, idx) => {
                  // Position in a circle pattern
                  const angle = (idx / peopleDashboard.length) * 2 * Math.PI
                  const radius = 120
                  const cx = 300 + radius * Math.cos(angle)
                  const cy = 175 + radius * Math.sin(angle)
                  
                  return (
                    <g key={person.name}>
                      {/* Circle */}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={person.size / 2}
                        fill={person.color}
                        opacity="0.8"
                        className="cursor-pointer hover:opacity-100 transition-opacity duration-300"
                      />
                      {/* Name */}
                      <text
                        x={cx}
                        y={cy - person.size / 2 - 10}
                        textAnchor="middle"
                        fill="white"
                        fontSize="14"
                        fontWeight="bold"
                      >
                        {person.name}
                      </text>
                      {/* Count */}
                      <text
                        x={cx}
                        y={cy}
                        textAnchor="middle"
                        fill="white"
                        fontSize="18"
                        fontWeight="bold"
                      >
                        {person.interactionCount}
                      </text>
                    </g>
                  )
                })}
              </svg>
            </div>
          ) : (
            <div className="text-center py-12 text-pink-300">
              <Users className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg">Start logging interactions to see your people universe!</p>
            </div>
          )}
          
          {/* Legend */}
          <div className="mt-6 flex items-center justify-center space-x-6 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded-full bg-green-500"></div>
              <span className="text-white">Energizing</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded-full bg-orange-500"></div>
              <span className="text-white">Neutral</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded-full bg-red-500"></div>
              <span className="text-white">Draining</span>
            </div>
          </div>
        </div>

        {/* ======================================= */}
        {/* Emotional Impact Ranking */}
        {/* ======================================= */}
        <div className="bg-gradient-to-br from-emerald-900/90 to-teal-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-emerald-500/20">
          <div className="flex items-center space-x-3 mb-6">
            <TrendingUp className="w-8 h-8 text-emerald-400" />
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-white">Emotional Impact</h2>
              <p className="text-emerald-200 text-sm mt-1">Based on your energy levels before vs after interactions</p>
            </div>
          </div>
          
          <div className="bg-emerald-500/10 rounded-xl p-4 mb-6 text-emerald-200 text-sm">
            👉 Private insights to help you understand relationship patterns. Use this to be more intentional about who you spend time with.
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Uplifting People */}
            <div>
              <h3 className="text-xl font-bold text-emerald-300 mb-4">People Who Uplift You 💚</h3>
              {emotionalImpact.uplifting.length > 0 ? (
                <div className="space-y-3">
                  {emotionalImpact.uplifting.slice(0, 5).map(person => (
                    <div key={person.name} className="bg-emerald-500/10 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-white font-semibold">{person.name}</span>
                        <span className="text-emerald-300 font-bold">+{person.avgImpact.toFixed(1)}</span>
                      </div>
                      <div className="h-2 bg-black/20 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-emerald-400 rounded-full" 
                          style={{ width: `${Math.min(person.avgImpact * 20, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400 text-sm">Track energy levels to see who uplifts you</p>
              )}
            </div>

            {/* Draining People */}
            <div>
              <h3 className="text-xl font-bold text-red-300 mb-4">People Who Drain You 🔴</h3>
              {emotionalImpact.draining.length > 0 ? (
                <div className="space-y-3">
                  {emotionalImpact.draining.slice(0, 5).map(person => (
                    <div key={person.name} className="bg-red-500/10 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-white font-semibold">{person.name}</span>
                        <span className="text-red-300 font-bold">{person.avgImpact.toFixed(1)}</span>
                      </div>
                      <div className="h-2 bg-black/20 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-red-400 rounded-full" 
                          style={{ width: `${Math.abs(person.avgImpact) * 20}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400 text-sm">Track energy levels to see patterns</p>
              )}
            </div>
          </div>
        </div>

        {/* ======================================= */}
        {/* Connection Streaks */}
        {/* ======================================= */}
        <div className="bg-gradient-to-br from-orange-900/90 to-amber-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-orange-500/20">
          <div className="flex items-center space-x-3 mb-6">
            <Flame className="w-8 h-8 text-orange-400" />
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-white">Connection Streaks</h2>
              <p className="text-orange-200 text-sm mt-1">Consistent check-ins based on your set frequency for each person</p>
            </div>
          </div>
          
          <div className="bg-orange-500/10 rounded-xl p-4 mb-6 text-orange-200 text-sm">
            👉 Personal accountability tracker. When you see someone's streak breaking, that's your nudge to reach out!
          </div>
          
          {connectionStreaks.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {connectionStreaks.slice(0, 6).map(streak => (
                <div key={streak.name} className="bg-orange-500/10 rounded-xl p-4 text-center">
                  <div className="text-4xl mb-2">
                    {streak.streak > 0 ? '🔥' : '💤'}
                  </div>
                  <h3 className="text-white font-bold text-lg mb-1">{streak.name}</h3>
                  <p className="text-orange-300 text-2xl font-black mb-1">
                    {streak.streak} {streak.streak === 1 ? 'check-in' : 'check-ins'}
                  </p>
                  <p className="text-gray-400 text-xs">
                    Last: {new Date(streak.lastContact).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-orange-300">
              <Flame className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg">Start tracking interactions to build streaks!</p>
            </div>
          )}
        </div>

        {/* ======================================= */}
        {/* Conversation Prompts */}
        {/* ======================================= */}
        <div className="bg-gradient-to-br from-purple-900/90 to-indigo-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-purple-500/20">
          <div className="flex items-center space-x-3 mb-6">
            <MessageSquare className="w-8 h-8 text-purple-400" />
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-white">What to Talk About?</h2>
              <p className="text-purple-200 text-sm mt-1">Conversation starters for your next call, text, or meeting</p>
            </div>
          </div>
          
          <div className="bg-purple-500/10 rounded-xl p-4 mb-6 text-purple-200 text-sm">
            👉 Copy a prompt and use it in your actual conversations on WhatsApp, calls, or in-person. No chatting happens here!
          </div>
          
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-6">
            {['All', 'Deep', 'Fun', 'Check-in', 'Gratitude'].map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedPromptCategory(cat as typeof selectedPromptCategory)}
                className={`px-4 py-2 rounded-full font-semibold transition-all ${
                  selectedPromptCategory === cat
                    ? 'bg-purple-500 text-white'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          {/* Current Prompt */}
          <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl p-8 text-center mb-4">
            <p className="text-2xl md:text-3xl font-bold text-white mb-4">{currentPrompt.prompt}</p>
            <span className="inline-block px-4 py-1 rounded-full bg-white/10 text-purple-300 text-sm font-semibold">
              {currentPrompt.category}
            </span>
          </div>
          
          {/* Random Button */}
          <button
            onClick={getRandomPrompt}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-4 px-6 rounded-2xl hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
          >
            <Shuffle className="w-5 h-5" />
            <span>Get Another Prompt</span>
          </button>
        </div>

        {/* Recent Interactions */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10">
          <h2 className="text-2xl md:text-3xl font-black text-white mb-6">Recent Interactions</h2>
          {interactions.length > 0 ? (
            <div className="space-y-3">
              {interactions.slice(0, 10).map(interaction => {
                const ActivityIcon = activityConfig[interaction.activity].icon
                const TypeIcon = typeConfig[interaction.type].icon
                
                return (
                  <div key={interaction.id} className="bg-white/5 rounded-2xl p-4 md:p-6 flex items-center justify-between transform hover:scale-105 transition-all duration-300">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-xl ${activityConfig[interaction.activity].bgColor} flex items-center justify-center`}>
                        <ActivityIcon className="w-6 h-6" style={{ color: activityConfig[interaction.activity].color }} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                          <span>{interaction.contactName}</span>
                          <TypeIcon className="w-4 h-4" style={{ color: typeConfig[interaction.type].color }} />
                        </h3>
                        <p className="text-sm text-gray-400">
                          {interaction.activity} • {new Date(interaction.date).toLocaleDateString()}
                          {interaction.note && ` • "${interaction.note}"`}
                        </p>
                      </div>
                    </div>
                    <button onClick={() => deleteInteraction(interaction.id)} className="text-red-400 hover:text-red-300">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-400">
              <Users className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg">No interactions yet. Log your first connection above!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
