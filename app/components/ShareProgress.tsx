'use client'

import { useState } from 'react'
import { Share2, Download, FileText, Image, Mail, Twitter, Facebook, Link as LinkIcon, Check } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ShareProgress() {
  const [isOpen, setIsOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const shareUrl = 'https://lifesphere.app/my-progress'
  
  const exportData = () => {
    toast.success('Exporting your data...', { icon: '📊' })
    // Here you would generate and download CSV/JSON
  }

  const generateImage = () => {
    toast.success('Generating progress card...', { icon: '🎨' })
    // Here you would generate a shareable image
  }

  const copyLink = () => {
    navigator.clipboard.writeText(shareUrl)
    setCopied(true)
    toast.success('Link copied to clipboard!', { icon: '🔗' })
    setTimeout(() => setCopied(false), 2000)
  }

  const shareOptions = [
    { icon: Twitter, label: 'Twitter', action: () => window.open(`https://twitter.com/intent/tweet?url=${shareUrl}&text=Check out my wellness journey on LifeSphere!`), color: 'from-blue-400 to-blue-600' },
    { icon: Facebook, label: 'Facebook', action: () => window.open(`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`), color: 'from-blue-600 to-indigo-600' },
    { icon: Mail, label: 'Email', action: () => window.location.href = `mailto:?subject=My LifeSphere Progress&body=${shareUrl}`, color: 'from-gray-500 to-gray-700' },
    { icon: LinkIcon, label: 'Copy Link', action: copyLink, color: 'from-violet-500 to-purple-600' },
  ]

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-64 right-6 w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full shadow-2xl hover:shadow-emerald-500/50 flex items-center justify-center transform hover:scale-110 transition-all duration-300 z-40 group"
      >
        <Share2 className="w-8 h-8 text-white group-hover:rotate-12 transition-transform" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-3xl p-8 max-w-lg w-full border-2 border-white/10 shadow-2xl">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500">
                Share Progress
              </h2>
              <button
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Export Options */}
            <div className="space-y-4 mb-8">
              <button
                onClick={exportData}
                className="w-full flex items-center space-x-4 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 hover:from-blue-500/30 hover:to-indigo-500/30 border-2 border-blue-500/30 rounded-2xl p-6 transition-all duration-300 transform hover:scale-105"
              >
                <Download className="w-8 h-8 text-blue-400" />
                <div className="text-left flex-1">
                  <div className="text-white font-bold text-lg">Export Data</div>
                  <div className="text-gray-400 text-sm">Download as CSV or JSON</div>
                </div>
              </button>

              <button
                onClick={generateImage}
                className="w-full flex items-center space-x-4 bg-gradient-to-r from-fuchsia-500/20 to-pink-500/20 hover:from-fuchsia-500/30 hover:to-pink-500/30 border-2 border-fuchsia-500/30 rounded-2xl p-6 transition-all duration-300 transform hover:scale-105"
              >
                <Image className="w-8 h-8 text-fuchsia-400" />
                <div className="text-left flex-1">
                  <div className="text-white font-bold text-lg">Progress Card</div>
                  <div className="text-gray-400 text-sm">Generate shareable image</div>
                </div>
              </button>
            </div>

            {/* Share on Social */}
            <div className="mb-6">
              <h3 className="text-white font-bold mb-4">Share on Social Media</h3>
              <div className="grid grid-cols-2 gap-4">
                {shareOptions.map((option, index) => {
                  const Icon = option.icon
                  return (
                    <button
                      key={index}
                      onClick={option.action}
                      className={`flex items-center space-x-3 bg-gradient-to-r ${option.color} rounded-xl p-4 hover:shadow-lg transform hover:scale-105 transition-all duration-300`}
                    >
                      {option.label === 'Copy Link' && copied ? (
                        <Check className="w-6 h-6 text-white" />
                      ) : (
                        <Icon className="w-6 h-6 text-white" />
                      )}
                      <span className="text-white font-bold">{option.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
