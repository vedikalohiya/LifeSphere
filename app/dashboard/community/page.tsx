'use client'

import { useState, useEffect } from 'react'
import { 
  Users, MessageSquare, Heart, Sparkles, ThumbsUp, MessageCircle,
  Shield, Send, Target, TrendingUp, Star, Award, Calendar, X,
  Plus, Search, Bell, User, Eye, Flame, Trophy, Clock, Filter,
  CheckCircle2, AlertCircle, Bookmark, Share2, ChevronRight, Hash,
  Lightbulb, HelpCircle, Activity, Zap
} from 'lucide-react'

// ==============================
// TYPES & INTERFACES
// ==============================

type PostCategory = 'wins' | 'reflections' | 'questions' | 'challenges' | 'insights'
type PostIntent = 'share_win' | 'ask_help' | 'share_insight' | 'challenge_update'
type ReactionType = 'encouraged' | 'well_said' | 'insightful' | 'support'
type TopicType = 'wellness' | 'habits' | 'productivity' | 'learning' | 'motivation' | 'selfcare'

interface UserProfile {
  id: string
  displayName: string
  bio: string
  domains: string[]
  badges: string[]
  joinedChallenges: string[]
  postsCount: number
  encouragementsGiven: number
  memberSince: string
}

interface Post {
  id: string
  author: UserProfile
  content: string
  category: PostCategory
  intent: PostIntent
  topics: TopicType[]
  reactions: { [key in ReactionType]?: number }
  userReaction?: ReactionType
  commentsCount: number
  timestamp: string
  isHighlight?: boolean
  saved?: boolean
}

interface Comment {
  id: string
  postId: string
  author: UserProfile
  content: string
  guidedPrompt?: string
  reactions: number
  timestamp: string
}

interface Challenge {
  id: string
  title: string
  description: string
  duration: string
  participants: number
  category: string
  startDate: string
  endDate: string
  color: string
  icon: any
  status: 'upcoming' | 'active' | 'completed'
}

interface EncouragementNote {
  id: string
  fromUser: string
  toUser: string
  postId: string
  message: string
  timestamp: string
  read: boolean
}

interface WeeklyHighlight {
  id: string
  type: 'post' | 'quote' | 'stat'
  content: string
  author?: string
  category?: string
  value?: number
}

// ==============================
// CONSTANTS
// ==============================

const POST_CATEGORIES = [
  { value: 'wins', label: 'Daily Wins', icon: Trophy, color: 'from-amber-500 to-orange-500', emoji: '🏆' },
  { value: 'reflections', label: 'Reflections', icon: Lightbulb, color: 'from-purple-500 to-pink-500', emoji: '💭' },
  { value: 'questions', label: 'Questions', icon: HelpCircle, color: 'from-blue-500 to-cyan-500', emoji: '❓' },
  { value: 'challenges', label: 'Challenges', icon: Target, color: 'from-green-500 to-emerald-500', emoji: '🎯' },
  { value: 'insights', label: 'Insights & Tips', icon: Star, color: 'from-indigo-500 to-purple-500', emoji: '💡' }
]

const POST_INTENTS = [
  { value: 'share_win', label: 'Share Win', icon: Trophy, color: 'bg-amber-500' },
  { value: 'ask_help', label: 'Ask for Help', icon: HelpCircle, color: 'bg-blue-500' },
  { value: 'share_insight', label: 'Share Insight', icon: Lightbulb, color: 'bg-purple-500' },
  { value: 'challenge_update', label: 'Challenge Update', icon: Target, color: 'bg-green-500' }
]

const REACTIONS = [
  { type: 'encouraged', emoji: '❤️', label: 'Encouraged', color: 'text-red-400 bg-red-50' },
  { type: 'well_said', emoji: '👏', label: 'Well Said', color: 'text-blue-400 bg-blue-50' },
  { type: 'insightful', emoji: '✨', label: 'Insightful', color: 'text-purple-400 bg-purple-50' },
  { type: 'support', emoji: '💬', label: 'Support', color: 'text-green-400 bg-green-50' }
]

const TOPICS = [
  { value: 'wellness', label: 'Wellness', icon: Heart, color: 'from-pink-500 to-rose-500' },
  { value: 'habits', label: 'Habits', icon: CheckCircle2, color: 'from-green-500 to-emerald-500' },
  { value: 'productivity', label: 'Productivity', icon: Zap, color: 'from-yellow-500 to-orange-500' },
  { value: 'learning', label: 'Learning', icon: Lightbulb, color: 'from-blue-500 to-indigo-500' },
  { value: 'motivation', label: 'Motivation', icon: Flame, color: 'from-red-500 to-orange-500' },
  { value: 'selfcare', label: 'Self-Care', icon: Sparkles, color: 'from-purple-500 to-pink-500' }
]

const GUIDED_COMMENT_PROMPTS = [
  "Share what helped you most",
  "I faced this — here's my view",
  "Have you tried this approach?",
  "Here's what worked for me",
  "This resonates with me because..."
]

const SAMPLE_CHALLENGES: Challenge[] = [
  {
    id: '1',
    title: '7-Day Self-Care Challenge',
    description: 'Commit to one self-care activity each day',
    duration: '7 days',
    participants: 142,
    category: 'Self-Care',
    startDate: '2026-01-25',
    endDate: '2026-01-31',
    color: 'from-pink-500 to-purple-500',
    icon: Heart,
    status: 'upcoming'
  },
  {
    id: '2',
    title: 'Habit Consistency Week',
    description: 'Track 3 habits daily without breaking streak',
    duration: '7 days',
    participants: 89,
    category: 'Habits',
    startDate: '2026-01-24',
    endDate: '2026-01-30',
    color: 'from-green-500 to-emerald-500',
    icon: CheckCircle2,
    status: 'active'
  },
  {
    id: '3',
    title: 'Daily Reflection Practice',
    description: 'Log one reflection entry every day',
    duration: '14 days',
    participants: 201,
    category: 'Wellness',
    startDate: '2026-01-20',
    endDate: '2026-02-02',
    color: 'from-blue-500 to-cyan-500',
    icon: MessageSquare,
    status: 'active'
  }
]

// ==============================
// MOCK DATA
// ==============================

const CURRENT_USER: UserProfile = {
  id: 'user1',
  displayName: 'You',
  bio: 'Focusing on wellness and habit building',
  domains: ['Wellness', 'Habits', 'Learning'],
  badges: ['7-Day Streak', 'Helpful Member', 'Reflection Master'],
  joinedChallenges: ['1', '2'],
  postsCount: 12,
  encouragementsGiven: 45,
  memberSince: '2025-12-01'
}

const SAMPLE_POSTS: Post[] = [
  {
    id: '1',
    author: {
      id: '2',
      displayName: 'Sarah M.',
      bio: 'Wellness journey',
      domains: ['Wellness', 'Self-Care'],
      badges: ['Consistent Member'],
      joinedChallenges: ['1'],
      postsCount: 23,
      encouragementsGiven: 67,
      memberSince: '2025-11-15'
    },
    content: "Completed my first full week of morning meditation! Started with just 5 minutes and now doing 15. The key was not being hard on myself when I missed a day.",
    category: 'wins',
    intent: 'share_win',
    topics: ['wellness', 'habits'],
    reactions: { encouraged: 24, well_said: 12, insightful: 8 },
    commentsCount: 7,
    timestamp: '2 hours ago',
    isHighlight: true
  },
  {
    id: '2',
    author: {
      id: '3',
      displayName: 'Alex K.',
      bio: 'Productivity & growth',
      domains: ['Productivity', 'Learning'],
      badges: ['Quick Responder'],
      joinedChallenges: ['2'],
      postsCount: 18,
      encouragementsGiven: 34,
      memberSince: '2026-01-05'
    },
    content: "How do you all deal with habit streaks when life gets chaotic? I feel guilty breaking my 30-day streak but I'm genuinely overwhelmed right now.",
    category: 'questions',
    intent: 'ask_help',
    topics: ['habits', 'wellness'],
    reactions: { support: 31, encouraged: 15 },
    commentsCount: 12,
    timestamp: '5 hours ago'
  },
  {
    id: '3',
    author: {
      id: '4',
      displayName: 'Jamie L.',
      bio: 'Self-care advocate',
      domains: ['Self-Care', 'Wellness'],
      badges: ['Insight Provider', '30-Day Member'],
      joinedChallenges: ['1', '3'],
      postsCount: 41,
      encouragementsGiven: 102,
      memberSince: '2025-12-20'
    },
    content: "Reminder: Rest is not lazy. I used to push through exhaustion and call it 'discipline.' Now I see rest as strategic recovery. My productivity actually improved when I started honoring my energy levels.",
    category: 'insights',
    intent: 'share_insight',
    topics: ['selfcare', 'wellness'],
    reactions: { insightful: 45, well_said: 28, encouraged: 19 },
    commentsCount: 15,
    timestamp: '1 day ago',
    isHighlight: true
  },
  {
    id: '4',
    author: {
      id: '5',
      displayName: 'Chris T.',
      bio: 'Learning enthusiast',
      domains: ['Learning', 'Productivity'],
      badges: ['Consistency Champion'],
      joinedChallenges: ['2'],
      postsCount: 15,
      encouragementsGiven: 28,
      memberSince: '2026-01-10'
    },
    content: "Day 5 of the Habit Consistency Challenge! Tracked my reading, exercise, and journaling today. Feeling motivated by seeing everyone's progress!",
    category: 'challenges',
    intent: 'challenge_update',
    topics: ['habits', 'productivity'],
    reactions: { encouraged: 18, well_said: 9 },
    commentsCount: 5,
    timestamp: '3 hours ago'
  },
  {
    id: '5',
    author: {
      id: '6',
      displayName: 'Morgan P.',
      bio: 'Mindfulness practitioner',
      domains: ['Wellness', 'Self-Care'],
      badges: ['Supportive Friend'],
      joinedChallenges: ['1', '3'],
      postsCount: 31,
      encouragementsGiven: 89,
      memberSince: '2025-12-05'
    },
    content: "Sharing my morning routine that transformed my days: 10 min meditation, cold shower, healthy breakfast, and writing 3 things I'm grateful for. Small changes, huge impact.",
    category: 'insights',
    intent: 'share_insight',
    topics: ['wellness', 'selfcare', 'habits'],
    reactions: { insightful: 52, well_said: 31, encouraged: 24 },
    commentsCount: 19,
    timestamp: '6 hours ago',
    isHighlight: true
  }
]

export default function CommunityPage() {
  // ==============================
  // STATE
  // ==============================
  const [selectedCategory, setSelectedCategory] = useState<PostCategory | 'all'>('all')
  const [followedTopics, setFollowedTopics] = useState<TopicType[]>(['wellness', 'habits'])
  const [posts, setPosts] = useState<Post[]>(SAMPLE_POSTS)
  const [challenges, setChallenges] = useState<Challenge[]>(SAMPLE_CHALLENGES)
  const [notifications, setNotifications] = useState<number>(3)
  const [encouragementNotes, setEncouragementNotes] = useState<EncouragementNote[]>([])
  
  // UI State
  const [showCreatePost, setShowCreatePost] = useState(false)
  const [showUserProfile, setShowUserProfile] = useState(false)
  const [showChallenges, setShowChallenges] = useState(false)
  const [showEncouragementModal, setShowEncouragementModal] = useState(false)
  const [selectedPost, setSelectedPost] = useState<Post | null>(null)
  const [showComments, setShowComments] = useState<{ [key: string]: boolean }>({})
  const [searchQuery, setSearchQuery] = useState('')
  
  // Form State
  const [newPostForm, setNewPostForm] = useState({
    content: '',
    intent: 'share_win' as PostIntent,
    category: 'wins' as PostCategory,
    topics: [] as TopicType[]
  })
  
  const [encouragementMessage, setEncouragementMessage] = useState('')
  const [commentText, setCommentText] = useState<{ [key: string]: string }>({})
  const [selectedCommentPrompt, setSelectedCommentPrompt] = useState<{ [key: string]: string }>({})

  // ==============================
  // FUNCTIONS
  // ==============================
  
  const handleCreatePost = () => {
    if (!newPostForm.content.trim()) return
    
    const newPost: Post = {
      id: Date.now().toString(),
      author: CURRENT_USER,
      content: newPostForm.content,
      category: newPostForm.category,
      intent: newPostForm.intent,
      topics: newPostForm.topics,
      reactions: {},
      commentsCount: 0,
      timestamp: 'Just now'
    }
    
    setPosts([newPost, ...posts])
    setNewPostForm({ content: '', intent: 'share_win', category: 'wins', topics: [] })
    setShowCreatePost(false)
  }
  
  const handleReaction = (postId: string, reaction: ReactionType) => {
    setPosts(posts.map(p => {
      if (p.id === postId) {
        const reactions = { ...p.reactions }
        const currentValue = reactions[reaction] || 0
        
        // Toggle reaction
        if (p.userReaction === reaction) {
          reactions[reaction] = Math.max(0, currentValue - 1)
          return { ...p, reactions, userReaction: undefined }
        } else {
          // Remove old reaction if exists
          if (p.userReaction) {
            reactions[p.userReaction] = Math.max(0, (reactions[p.userReaction] || 0) - 1)
          }
          reactions[reaction] = currentValue + 1
          return { ...p, reactions, userReaction: reaction }
        }
      }
      return p
    }))
  }
  
  const handleSavePost = (postId: string) => {
    setPosts(posts.map(p => 
      p.id === postId ? { ...p, saved: !p.saved } : p
    ))
  }
  
  const handleFollowTopic = (topic: TopicType) => {
    if (followedTopics.includes(topic)) {
      setFollowedTopics(followedTopics.filter(t => t !== topic))
    } else {
      setFollowedTopics([...followedTopics, topic])
    }
  }
  
  const handleJoinChallenge = (challengeId: string) => {
    setChallenges(challenges.map(c => 
      c.id === challengeId 
        ? { ...c, participants: c.participants + 1 }
        : c
    ))
  }
  
  const sendEncouragementNote = () => {
    if (!encouragementMessage.trim() || !selectedPost) return
    
    const note: EncouragementNote = {
      id: Date.now().toString(),
      fromUser: CURRENT_USER.displayName,
      toUser: selectedPost.author.displayName,
      postId: selectedPost.id,
      message: encouragementMessage,
      timestamp: new Date().toISOString(),
      read: false
    }
    
    setEncouragementNotes([note, ...encouragementNotes])
    setEncouragementMessage('')
    setShowEncouragementModal(false)
    setSelectedPost(null)
  }
  
  const toggleComments = (postId: string) => {
    setShowComments({ ...showComments, [postId]: !showComments[postId] })
  }
  
  const addComment = (postId: string) => {
    const text = commentText[postId]
    if (!text?.trim()) return
    
    setPosts(posts.map(p => 
      p.id === postId ? { ...p, commentsCount: p.commentsCount + 1 } : p
    ))
    
    setCommentText({ ...commentText, [postId]: '' })
    setSelectedCommentPrompt({ ...selectedCommentPrompt, [postId]: '' })
  }

  // ==============================
  // COMPUTED DATA
  // ==============================
  
  const filteredPosts = posts.filter(post => {
    const categoryMatch = selectedCategory === 'all' || post.category === selectedCategory
    const topicMatch = followedTopics.length === 0 || post.topics.some(t => followedTopics.includes(t))
    const searchMatch = searchQuery === '' || 
      post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.author.displayName.toLowerCase().includes(searchQuery.toLowerCase())
    
    return categoryMatch && topicMatch && searchMatch
  })
  
  const weeklyHighlights: WeeklyHighlight[] = [
    {
      id: '1',
      type: 'post',
      content: "Completed my first full week of morning meditation!",
      author: 'Sarah M.',
      category: 'wins'
    },
    {
      id: '2',
      type: 'quote',
      content: "Rest is not lazy. It's strategic recovery.",
      author: 'Jamie L.'
    },
    {
      id: '3',
      type: 'stat',
      content: 'community members encouraged each other',
      value: 347
    }
  ]
  
  const activeChallenges = challenges.filter(c => c.status === 'active')
  const upcomingChallenges = challenges.filter(c => c.status === 'upcoming')

  // ==============================
  // RENDER
  // ==============================
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl mb-4">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
              Community
            </h1>
            <p className="text-gray-400 text-lg">Share your journey, support others, grow together</p>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowUserProfile(true)}
              className="relative p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all"
            >
              <Bell className="w-5 h-5 text-gray-300" />
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center">
                  {notifications}
                </span>
              )}
            </button>
            
            <button
              onClick={() => setShowUserProfile(true)}
              className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all"
            >
              <User className="w-5 h-5 text-gray-300" />
            </button>
          </div>
        </div>

        {/* Safety Notice */}
        <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 backdrop-blur-xl rounded-2xl p-4 border border-green-500/30">
          <div className="flex items-start space-x-3">
            <Shield className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-green-300 mb-1">Safe & Supportive Space</h3>
              <p className="text-sm text-gray-300">
                AI-moderated for kindness. Be respectful, supportive, and authentic. This is a judgment-free zone.
              </p>
            </div>
          </div>
        </div>

        {/* Search & Actions Bar */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl p-4 border border-white/10">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search posts, people, topics..."
                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-purple-400 focus:outline-none"
              />
            </div>
            
            <button
              onClick={() => setShowChallenges(true)}
              className="px-6 py-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl text-white font-bold hover:shadow-lg transition-all flex items-center justify-center"
            >
              <Target className="w-5 h-5 mr-2" />
              Challenges
            </button>
            
            <button
              onClick={() => setShowCreatePost(true)}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl text-white font-bold hover:shadow-lg transition-all flex items-center justify-center"
            >
              <Plus className="w-5 h-5 mr-2" />
              Create Post
            </button>
          </div>
        </div>

        {/* Weekly Highlights */}
        <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 backdrop-blur-xl rounded-2xl p-6 border border-amber-500/30">
          <h2 className="text-2xl font-black text-white mb-4 flex items-center">
            <Sparkles className="w-6 h-6 mr-2 text-amber-400" />
            This Week's Highlights
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {weeklyHighlights.map(highlight => (
              <div key={highlight.id} className="bg-white/5 rounded-xl p-4">
                {highlight.type === 'post' && (
                  <>
                    <Trophy className="w-8 h-8 text-amber-400 mb-2" />
                    <p className="text-white font-bold mb-1">{highlight.content}</p>
                    <p className="text-sm text-gray-400">— {highlight.author}</p>
                  </>
                )}
                
                {highlight.type === 'quote' && (
                  <>
                    <MessageSquare className="w-8 h-8 text-purple-400 mb-2" />
                    <p className="text-white italic mb-1">"{highlight.content}"</p>
                    <p className="text-sm text-gray-400">— {highlight.author}</p>
                  </>
                )}
                
                {highlight.type === 'stat' && (
                  <>
                    <Heart className="w-8 h-8 text-pink-400 mb-2" />
                    <p className="text-3xl font-black text-white mb-1">{highlight.value}</p>
                    <p className="text-sm text-gray-300">{highlight.content}</p>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Topics to Follow */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
          <h2 className="text-xl font-black text-white mb-4 flex items-center">
            <Hash className="w-5 h-5 mr-2 text-blue-400" />
            Topics You Follow
          </h2>
          
          <div className="flex flex-wrap gap-2">
            {TOPICS.map(topic => {
              const Icon = topic.icon
              const isFollowing = followedTopics.includes(topic.value as TopicType)
              return (
                <button
                  key={topic.value}
                  onClick={() => handleFollowTopic(topic.value as TopicType)}
                  className={`px-4 py-2 rounded-xl font-bold transition-all flex items-center space-x-2 ${
                    isFollowing
                      ? `bg-gradient-to-r ${topic.color} text-white`
                      : 'bg-white/5 text-gray-400 hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{topic.label}</span>
                  {isFollowing && <CheckCircle2 className="w-4 h-4" />}
                </button>
              )
            })}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl p-4 border border-white/10">
          <div className="flex items-center space-x-2 overflow-x-auto pb-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${
                selectedCategory === 'all'
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10'
              }`}
            >
              All Posts
            </button>
            
            {POST_CATEGORIES.map(category => {
              const Icon = category.icon
              return (
                <button
                  key={category.value}
                  onClick={() => setSelectedCategory(category.value as PostCategory)}
                  className={`px-4 py-2 rounded-xl font-bold transition-all flex items-center space-x-2 whitespace-nowrap ${
                    selectedCategory === category.value
                      ? `bg-gradient-to-r ${category.color} text-white`
                      : 'bg-white/5 text-gray-400 hover:bg-white/10'
                  }`}
                >
                  <span>{category.emoji}</span>
                  <span>{category.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Community Feed */}
        <div className="space-y-4">
          {filteredPosts.length === 0 ? (
            <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl p-12 border border-white/10 text-center">
              <Users className="w-12 h-12 text-gray-500 mx-auto mb-3" />
              <p className="text-gray-400">No posts found. Try adjusting your filters or be the first to post!</p>
            </div>
          ) : (
            filteredPosts.map(post => {
              const category = POST_CATEGORIES.find(c => c.value === post.category)
              const CategoryIcon = category?.icon || MessageSquare
              
              return (
                <div
                  key={post.id}
                  className={`bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl p-6 border transition-all hover:shadow-xl ${
                    post.isHighlight ? 'border-amber-500/50 shadow-amber-500/20 shadow-lg' : 'border-white/10'
                  }`}
                >
                  {/* Post Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="text-white font-bold">{post.author.displayName}</h3>
                          {post.author.badges.length > 0 && (
                            <span className="px-2 py-0.5 bg-amber-500/20 text-amber-300 text-xs rounded-full flex items-center">
                              <Award className="w-3 h-3 mr-1" />
                              {post.author.badges[0]}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center space-x-2 text-xs text-gray-400">
                          <span>{post.timestamp}</span>
                          <span>•</span>
                          <div className="flex items-center space-x-1">
                            <CategoryIcon className="w-3 h-3" />
                            <span>{category?.label}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {post.isHighlight && (
                      <div className="flex items-center space-x-1 text-amber-400 text-sm">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="text-xs">Highlight</span>
                      </div>
                    )}
                  </div>
                  
                  {/* Post Content */}
                  <p className="text-gray-200 mb-4 leading-relaxed">{post.content}</p>
                  
                  {/* Post Topics */}
                  {post.topics.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.topics.map(topicValue => {
                        const topic = TOPICS.find(t => t.value === topicValue)
                        return (
                          <span
                            key={topicValue}
                            className="px-2 py-1 bg-white/5 text-gray-300 text-xs rounded-lg flex items-center space-x-1"
                          >
                            <Hash className="w-3 h-3" />
                            <span>{topic?.label}</span>
                          </span>
                        )
                      })}
                    </div>
                  )}
                  
                  {/* Reactions */}
                  <div className="flex items-center justify-between flex-wrap gap-3 pt-4 border-t border-white/10">
                    <div className="flex items-center flex-wrap gap-2">
                      {REACTIONS.map(reaction => {
                        const count = post.reactions[reaction.type as ReactionType] || 0
                        const isActive = post.userReaction === reaction.type
                        
                        return (
                          <button
                            key={reaction.type}
                            onClick={() => handleReaction(post.id, reaction.type as ReactionType)}
                            className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg transition-all ${
                              isActive
                                ? reaction.color + ' font-bold border border-current'
                                : 'bg-white/5 text-gray-400 hover:bg-white/10'
                            }`}
                          >
                            <span>{reaction.emoji}</span>
                            {count > 0 && <span className="text-sm font-medium">{count}</span>}
                          </button>
                        )
                      })}
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => toggleComments(post.id)}
                        className="flex items-center space-x-1 px-3 py-1.5 bg-white/5 hover:bg-white/10 text-gray-300 rounded-lg transition-all"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span className="text-sm">{post.commentsCount}</span>
                      </button>
                      
                      <button
                        onClick={() => {
                          setSelectedPost(post)
                          setShowEncouragementModal(true)
                        }}
                        className="px-3 py-1.5 bg-white/5 hover:bg-pink-500/20 text-gray-300 hover:text-pink-400 rounded-lg transition-all"
                        title="Send private encouragement"
                      >
                        <Heart className="w-4 h-4" />
                      </button>
                      
                      <button
                        onClick={() => handleSavePost(post.id)}
                        className={`px-3 py-1.5 rounded-lg transition-all ${
                          post.saved
                            ? 'bg-purple-500/20 text-purple-300'
                            : 'bg-white/5 hover:bg-white/10 text-gray-300'
                        }`}
                      >
                        <Bookmark className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  
                  {/* Comments Section */}
                  {showComments[post.id] && (
                    <div className="mt-4 pt-4 border-t border-white/10 space-y-4">
                      {/* Guided Prompts */}
                      <div>
                        <p className="text-sm text-gray-400 mb-2">Choose a prompt to guide your comment:</p>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {GUIDED_COMMENT_PROMPTS.map((prompt, index) => (
                            <button
                              key={index}
                              onClick={() => setSelectedCommentPrompt({ 
                                ...selectedCommentPrompt, 
                                [post.id]: prompt 
                              })}
                              className={`px-3 py-1 rounded-lg text-sm transition-all ${
                                selectedCommentPrompt[post.id] === prompt
                                  ? 'bg-purple-500 text-white'
                                  : 'bg-white/5 text-gray-400 hover:bg-white/10'
                              }`}
                            >
                              {prompt}
                            </button>
                          ))}
                        </div>
                      </div>
                      
                      {/* Comment Input */}
                      <div className="flex space-x-2">
                        <input
                          type="text"
                          placeholder={selectedCommentPrompt[post.id] || "Add a supportive comment..."}
                          value={commentText[post.id] || ''}
                          onChange={(e) => setCommentText({ ...commentText, [post.id]: e.target.value })}
                          onKeyPress={(e) => e.key === 'Enter' && addComment(post.id)}
                          className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-purple-400 focus:outline-none"
                        />
                        <button
                          onClick={() => addComment(post.id)}
                          className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:shadow-lg transition-all"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )
            })
          )}
        </div>

      </div>

      {/* CREATE POST MODAL */}
      {showCreatePost && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-3xl p-6 md:p-8 max-w-2xl w-full border border-white/10 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white">Create Post</h3>
              <button onClick={() => setShowCreatePost(false)} className="text-gray-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              {/* Select Intent */}
              <div>
                <label className="text-sm text-gray-400 mb-2 block">What's your intent?</label>
                <div className="grid grid-cols-2 gap-2">
                  {POST_INTENTS.map(intent => {
                    const Icon = intent.icon
                    return (
                      <button
                        key={intent.value}
                        onClick={() => {
                          setNewPostForm({ 
                            ...newPostForm, 
                            intent: intent.value as PostIntent,
                            category: (intent.value === 'share_win' ? 'wins' :
                                     intent.value === 'ask_help' ? 'questions' :
                                     intent.value === 'share_insight' ? 'insights' :
                                     'challenges') as PostCategory
                          })
                        }}
                        className={`p-3 rounded-xl transition-all flex items-center space-x-2 ${
                          newPostForm.intent === intent.value
                            ? `${intent.color} text-white`
                            : 'bg-white/5 text-gray-400 hover:bg-white/10'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="font-bold text-sm">{intent.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
              
              {/* Select Topics */}
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Add topics (optional)</label>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map(topic => {
                    const Icon = topic.icon
                    const isSelected = newPostForm.topics.includes(topic.value as TopicType)
                    return (
                      <button
                        key={topic.value}
                        onClick={() => {
                          if (isSelected) {
                            setNewPostForm({
                              ...newPostForm,
                              topics: newPostForm.topics.filter(t => t !== topic.value)
                            })
                          } else {
                            setNewPostForm({
                              ...newPostForm,
                              topics: [...newPostForm.topics, topic.value as TopicType]
                            })
                          }
                        }}
                        className={`px-3 py-2 rounded-lg transition-all flex items-center space-x-2 ${
                          isSelected
                            ? `bg-gradient-to-r ${topic.color} text-white`
                            : 'bg-white/5 text-gray-400 hover:bg-white/10'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span className="text-sm">{topic.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
              
              {/* Content */}
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Your post</label>
                <textarea
                  value={newPostForm.content}
                  onChange={(e) => setNewPostForm({ ...newPostForm, content: e.target.value })}
                  placeholder="Share your story, insights, or questions..."
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-purple-400 focus:outline-none resize-none"
                  rows={6}
                />
              </div>
              
              <button
                onClick={handleCreatePost}
                disabled={!newPostForm.content.trim()}
                className="w-full px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-2xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Post to Community
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CHALLENGES MODAL */}
      {showChallenges && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-3xl p-6 md:p-8 max-w-4xl w-full border border-white/10 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white flex items-center">
                <Target className="w-6 h-6 mr-2 text-orange-400" />
                Community Challenges
              </h3>
              <button onClick={() => setShowChallenges(false)} className="text-gray-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            {/* Active Challenges */}
            <div className="mb-6">
              <h4 className="text-lg font-bold text-white mb-3 flex items-center">
                <Flame className="w-5 h-5 mr-2 text-orange-400" />
                Active Now
              </h4>
              <div className="space-y-3">
                {activeChallenges.map(challenge => {
                  const Icon = challenge.icon
                  return (
                    <div key={challenge.id} className={`bg-gradient-to-br ${challenge.color} bg-opacity-10 rounded-2xl p-4 border border-white/20`}>
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-start space-x-3">
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${challenge.color} flex items-center justify-center flex-shrink-0`}>
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h5 className="text-white font-bold mb-1">{challenge.title}</h5>
                            <p className="text-sm text-gray-300">{challenge.description}</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-300">
                          <div className="flex items-center space-x-1">
                            <Users className="w-4 h-4" />
                            <span>{challenge.participants} joined</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>{challenge.duration}</span>
                          </div>
                        </div>
                        
                        <button
                          onClick={() => handleJoinChallenge(challenge.id)}
                          className="px-4 py-2 bg-white text-slate-900 font-bold rounded-xl hover:shadow-lg transition-all"
                        >
                          Join Challenge
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
            
            {/* Upcoming Challenges */}
            <div>
              <h4 className="text-lg font-bold text-white mb-3 flex items-center">
                <Calendar className="w-5 h-5 mr-2 text-blue-400" />
                Coming Soon
              </h4>
              <div className="space-y-3">
                {upcomingChallenges.map(challenge => {
                  const Icon = challenge.icon
                  return (
                    <div key={challenge.id} className="bg-white/5 rounded-2xl p-4 border border-white/10">
                      <div className="flex items-start space-x-3">
                        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${challenge.color} flex items-center justify-center flex-shrink-0`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <h5 className="text-white font-bold mb-1">{challenge.title}</h5>
                          <p className="text-sm text-gray-400">{challenge.description}</p>
                          <p className="text-xs text-gray-500 mt-2">Starts {challenge.startDate}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ENCOURAGEMENT NOTE MODAL */}
      {showEncouragementModal && selectedPost && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-3xl p-6 md:p-8 max-w-lg w-full border border-pink-500/30">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white flex items-center">
                <Heart className="w-6 h-6 mr-2 text-pink-400" />
                Send Encouragement
              </h3>
              <button onClick={() => {
                setShowEncouragementModal(false)
                setSelectedPost(null)
              }} className="text-gray-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <p className="text-gray-300 mb-4">
              Send a private, supportive note to <span className="text-white font-bold">{selectedPost.author.displayName}</span>
            </p>
            
            <textarea
              value={encouragementMessage}
              onChange={(e) => setEncouragementMessage(e.target.value)}
              placeholder="Your reflection inspired me today..."
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-pink-400 focus:outline-none resize-none mb-4"
              rows={4}
            />
            
            <button
              onClick={sendEncouragementNote}
              disabled={!encouragementMessage.trim()}
              className="w-full px-6 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold rounded-2xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Send Private Note
            </button>
          </div>
        </div>
      )}

    </div>
  )
}
