'use client'

import { useState, useEffect } from 'react'
import { Users, MessageSquare, ThumbsUp, Shield, Send, AlertCircle, Heart, Star, TrendingUp, MessageCircle, Bookmark } from 'lucide-react'
import toast from 'react-hot-toast'

type Room = 'stress' | 'daily' | 'hobbies' | 'motivation'

type ReactionType = 'like' | 'love' | 'support' | 'insightful'

interface Comment {
  id: string
  author: string
  content: string
  timestamp: string
}

interface Post {
  id: string
  author: string
  content: string
  room: Room
  upvotes: number
  reactions: { [key in ReactionType]?: number }
  timestamp: string
  flagged?: boolean
  comments: Comment[]
  saved?: boolean
}

export default function CommunityPage() {
  const [selectedRoom, setSelectedRoom] = useState<Room>('daily')
  const [newPost, setNewPost] = useState('')
  const [isAnonymous, setIsAnonymous] = useState(true)
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(false)
  const [commentText, setCommentText] = useState<{ [key: string]: string }>({})
  const [showComments, setShowComments] = useState<{ [key: string]: boolean }>({})
  const [filter, setFilter] = useState<'all' | 'trending' | 'saved'>('all')

  const rooms = [
    { value: 'stress' as Room, label: 'Stress & Coping', icon: '😰', color: 'bg-red-50 border-red-300' },
    { value: 'daily' as Room, label: 'Daily Life', icon: '☀️', color: 'bg-blue-50 border-blue-300' },
    { value: 'hobbies' as Room, label: 'Hobbies & Interests', icon: '🎨', color: 'bg-purple-50 border-purple-300' },
    { value: 'motivation' as Room, label: 'Motivation', icon: '💪', color: 'bg-green-50 border-green-300' },
  ]

  useEffect(() => {
    loadPosts()
  }, [selectedRoom])

  const loadPosts = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/community/posts?room=${selectedRoom}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setPosts(data.posts || [])
      }
    } catch (error) {
      console.error('Failed to load posts:', error)
    }
  }

  const handlePost = async () => {
    if (!newPost.trim()) {
      toast.error('Please write something first')
      return
    }

    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        toast.error('Please login first')
        return
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/community/posts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          content: newPost,
          room: selectedRoom,
          is_anonymous: isAnonymous,
        }),
      })

      if (response.ok) {
        toast.success('Post shared!')
        setNewPost('')
        loadPosts()
      } else {
        const data = await response.json()
        toast.error(data.detail || 'Failed to post')
      }
    } catch (error) {
      toast.error('Network error. Please try again.')
      console.error('Post error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleUpvote = async (postId: string) => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return

      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/community/posts/${postId}/upvote`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      loadPosts()
    } catch (error) {
      console.error('Upvote error:', error)
    }
  }

  const handleReaction = (postId: string, reaction: ReactionType) => {
    setPosts(posts.map(p => {
      if (p.id === postId) {
        const reactions = { ...p.reactions }
        reactions[reaction] = (reactions[reaction] || 0) + 1
        return { ...p, reactions }
      }
      return p
    }))
    toast.success('Reaction added!')
  }

  const toggleComments = (postId: string) => {
    setShowComments({ ...showComments, [postId]: !showComments[postId] })
  }

  const addComment = (postId: string) => {
    const text = commentText[postId]
    if (!text?.trim()) {
      toast.error('Please write a comment')
      return
    }

    const newComment: Comment = {
      id: Date.now().toString(),
      author: isAnonymous ? 'Anonymous' : 'You',
      content: text,
      timestamp: new Date().toISOString(),
    }

    setPosts(posts.map(p => 
      p.id === postId ? { ...p, comments: [...(p.comments || []), newComment] } : p
    ))
    
    setCommentText({ ...commentText, [postId]: '' })
    toast.success('Comment added!')
  }

  const toggleSavePost = (postId: string) => {
    setPosts(posts.map(p => 
      p.id === postId ? { ...p, saved: !p.saved } : p
    ))
    const post = posts.find(p => p.id === postId)
    toast.success(post?.saved ? 'Post unsaved' : 'Post saved!')
  }

  const filteredPosts = posts.filter(post => post.room === selectedRoom)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Community</h1>
        <p className="text-gray-600 mt-1">Connect, share, and support each other safely</p>        <div className="mt-2 flex items-center space-x-2 text-sm text-purple-600">
          <span className="animate-pulse">💡</span>
          <span>Tip: All posts are AI-moderated to keep this space supportive and safe</span>
        </div>      </div>

      {/* Safety Notice */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-start space-x-3">
          <Shield className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-green-900">AI-Moderated Safe Space</h3>
            <p className="text-sm text-green-800">
              Our AI detects toxic language and harmful content. Be respectful, supportive, and kind. 
              Anonymous posting is available for privacy.
            </p>
          </div>
        </div>
      </div>

      {/* Room Selection */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Choose a Room</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {rooms.map((room) => (
            <button
              key={room.value}
              onClick={() => setSelectedRoom(room.value)}
              className={`p-4 border-2 rounded-xl transition ${
                selectedRoom === room.value
                  ? room.color + ' scale-105'
                  : 'bg-gray-50 border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="text-3xl mb-2">{room.icon}</div>
              <div className="text-sm font-medium text-gray-700">{room.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Create Post */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <MessageSquare className="w-5 h-5 text-blue-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900">Share with the Community</h2>
        </div>

        <textarea
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
          placeholder="Share your thoughts, ask for support, or encourage others..."
          className="w-full h-32 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none mb-3"
        />

        <div className="flex items-center justify-between">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isAnonymous}
              onChange={(e) => setIsAnonymous(e.target.checked)}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">Post anonymously</span>
          </label>

          <button
            onClick={handlePost}
            disabled={loading || !newPost.trim()}
            className="flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-blue-600 to-green-600 text-white font-semibold rounded-lg hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Posting...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Post</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Community Feed */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          {rooms.find(r => r.value === selectedRoom)?.label} Room
        </h2>

        {filteredPosts.length === 0 ? (
          <div className="text-center py-12">
            <Users className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500">No posts yet. Be the first to share!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredPosts.map((post) => (
              <div
                key={post.id}
                className="p-5 bg-gray-50 border border-gray-200 rounded-lg hover:shadow-md transition"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-green-400 rounded-full flex items-center justify-center">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{post.author}</div>
                      <div className="text-xs text-gray-500">{post.timestamp}</div>
                    </div>
                  </div>
                  {post.flagged && (
                    <div className="flex items-center space-x-1 text-red-600 text-xs">
                      <AlertCircle className="w-4 h-4" />
                      <span>Flagged</span>
                    </div>
                  )}
                </div>

                <p className="text-gray-700 mb-4">{post.content}</p>

                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleUpvote(post.id)}
                      className="flex items-center space-x-1 px-3 py-1.5 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition"
                    >
                      <ThumbsUp className="w-4 h-4" />
                      <span className="text-sm font-medium">{post.upvotes || 0}</span>
                    </button>

                    <button
                      onClick={() => handleReaction(post.id, 'love')}
                      className="flex items-center space-x-1 px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition"
                    >
                      <Heart className="w-4 h-4" />
                      <span className="text-sm">{post.reactions?.love || 0}</span>
                    </button>

                    <button
                      onClick={() => handleReaction(post.id, 'support')}
                      className="flex items-center space-x-1 px-3 py-1.5 bg-green-50 hover:bg-green-100 text-green-600 rounded-lg transition"
                    >
                      <Shield className="w-4 h-4" />
                      <span className="text-sm">{post.reactions?.support || 0}</span>
                    </button>

                    <button
                      onClick={() => handleReaction(post.id, 'insightful')}
                      className="flex items-center space-x-1 px-3 py-1.5 bg-yellow-50 hover:bg-yellow-100 text-yellow-600 rounded-lg transition"
                    >
                      <Star className="w-4 h-4" />
                      <span className="text-sm">{post.reactions?.insightful || 0}</span>
                    </button>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => toggleComments(post.id)}
                      className="flex items-center space-x-1 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span className="text-sm">{post.comments?.length || 0}</span>
                    </button>

                    <button
                      onClick={() => toggleSavePost(post.id)}
                      className={`px-3 py-1.5 rounded-lg transition ${
                        post.saved
                          ? 'bg-purple-100 text-purple-700'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                      }`}
                    >
                      <Bookmark className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Comments Section */}
                {showComments[post.id] && (
                  <div className="mt-4 pt-4 border-t border-gray-200 space-y-3">
                    {post.comments?.map((comment) => (
                      <div key={comment.id} className="flex space-x-3 p-3 bg-white rounded-lg">
                        <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-xs">👤</span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="font-medium text-sm text-gray-900">{comment.author}</span>
                            <span className="text-xs text-gray-500">
                              {new Date(comment.timestamp).toLocaleTimeString()}
                            </span>
                          </div>
                          <p className="text-sm text-gray-700">{comment.content}</p>
                        </div>
                      </div>
                    ))}

                    <div className="flex space-x-2 mt-3">
                      <input
                        type="text"
                        placeholder="Add a comment..."
                        value={commentText[post.id] || ''}
                        onChange={(e) => setCommentText({ ...commentText, [post.id]: e.target.value })}
                        onKeyPress={(e) => e.key === 'Enter' && addComment(post.id)}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-black focus:ring-2 focus:ring-blue-500"
                      />
                      <button
                        onClick={() => addComment(post.id)}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
