'use client'

import { useState } from 'react'
import { Mic, Square, Play, Trash2, Download } from 'lucide-react'
import toast from 'react-hot-toast'

interface VoiceNote {
  id: string
  date: Date
  duration: number
  blob?: Blob
}

export default function VoiceJournal() {
  const [isRecording, setIsRecording] = useState(false)
  const [recordings, setRecordings] = useState<VoiceNote[]>([])
  const [recordingTime, setRecordingTime] = useState(0)

  const startRecording = () => {
    setIsRecording(true)
    toast.success('Recording started', { icon: '🎤' })
    // Here you would implement actual audio recording
  }

  const stopRecording = () => {
    setIsRecording(false)
    const newRecording: VoiceNote = {
      id: Date.now().toString(),
      date: new Date(),
      duration: recordingTime
    }
    setRecordings([newRecording, ...recordings])
    setRecordingTime(0)
    toast.success('Voice note saved!', { icon: '💾' })
  }

  return (
    <div className="bg-gradient-to-br from-violet-500/10 to-purple-500/10 backdrop-blur-xl rounded-2xl p-6 border border-violet-500/30">
      <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
        <Mic className="w-6 h-6 text-violet-400" />
        <span>Voice Journal</span>
      </h3>

      {/* Recording Button */}
      <div className="flex items-center justify-center mb-6">
        {!isRecording ? (
          <button
            onClick={startRecording}
            className="w-20 h-20 bg-gradient-to-br from-violet-500 to-purple-600 rounded-full shadow-2xl hover:shadow-violet-500/50 flex items-center justify-center transform hover:scale-110 transition-all duration-300"
          >
            <Mic className="w-10 h-10 text-white" />
          </button>
        ) : (
          <button
            onClick={stopRecording}
            className="w-20 h-20 bg-gradient-to-br from-red-500 to-pink-600 rounded-full shadow-2xl hover:shadow-red-500/50 flex items-center justify-center transform hover:scale-110 transition-all duration-300 animate-pulse"
          >
            <Square className="w-10 h-10 text-white" />
          </button>
        )}
      </div>

      {isRecording && (
        <div className="text-center text-white font-bold mb-4">
          Recording: {recordingTime}s
        </div>
      )}

      {/* Recordings List */}
      {recordings.length > 0 && (
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {recordings.map((recording) => (
            <div
              key={recording.id}
              className="bg-white/5 rounded-xl p-3 flex items-center justify-between"
            >
              <div className="flex items-center space-x-3">
                <Play className="w-5 h-5 text-violet-400" />
                <div>
                  <div className="text-white text-sm font-bold">
                    {recording.date.toLocaleDateString()}
                  </div>
                  <div className="text-gray-400 text-xs">
                    {recording.duration}s
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                  <Download className="w-4 h-4 text-gray-400" />
                </button>
                <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                  <Trash2 className="w-4 h-4 text-red-400" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
