'use client'

import { useState, useEffect } from 'react'
import { X, ChevronRight, ChevronLeft, Check } from 'lucide-react'

interface TutorialStep {
  title: string
  description: string
  image?: string
}

const tutorialSteps: TutorialStep[] = [
  {
    title: "Welcome to LifeSphere! 🌟",
    description: "Your personal companion for holistic well-being. Track habits, manage wellness, and connect with a supportive community."
  },
  {
    title: "Track Your Habits 📊",
    description: "Log sleep, water intake, screen time, and physical activity. Create custom habits and watch your streaks grow!"
  },
  {
    title: "Check In With Yourself 🧘",
    description: "Log your mood, stress levels, and journal thoughts. Use our meditation timer and access mental health resources anytime."
  },
  {
    title: "Join the Community 💬",
    description: "Share experiences anonymously, support others, and celebrate wins together in a safe, AI-moderated space."
  },
  {
    title: "Get Smart Insights 🤖",
    description: "View your progress charts, receive AI-powered insights, and export your data whenever you need."
  },
  {
    title: "You're All Set! ✨",
    description: "Remember: There's no pressure, no judgment. This is YOUR journey at YOUR pace. Let's get started!"
  }
]

export default function Tutorial() {
  const [isOpen, setIsOpen] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)

  useEffect(() => {
    const hasSeenTutorial = localStorage.getItem('hasSeenTutorial')
    if (!hasSeenTutorial) {
      setIsOpen(true)
    }
  }, [])

  const handleClose = () => {
    localStorage.setItem('hasSeenTutorial', 'true')
    setIsOpen(false)
  }

  const handleNext = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      handleClose()
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSkip = () => {
    handleClose()
  }

  if (!isOpen) return null

  const step = tutorialSteps[currentStep]
  const isLastStep = currentStep === tutorialSteps.length - 1

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-green-600 p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">{step.title}</h2>
            <button
              onClick={handleSkip}
              className="p-2 hover:bg-white/20 rounded-lg transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex space-x-2">
            {tutorialSteps.map((_, index) => (
              <div
                key={index}
                className={`h-1.5 flex-1 rounded-full transition ${
                  index <= currentStep ? 'bg-white' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            {step.description}
          </p>

          {/* Visual indicators for each step */}
          <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-xl p-6 mb-6">
            {currentStep === 0 && (
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-4 bg-white rounded-lg">
                  <div className="text-3xl mb-2">📊</div>
                  <div className="text-sm font-medium text-gray-700">Habits</div>
                </div>
                <div className="p-4 bg-white rounded-lg">
                  <div className="text-3xl mb-2">🧘</div>
                  <div className="text-sm font-medium text-gray-700">Wellness</div>
                </div>
                <div className="p-4 bg-white rounded-lg">
                  <div className="text-3xl mb-2">💬</div>
                  <div className="text-sm font-medium text-gray-700">Community</div>
                </div>
              </div>
            )}
            {currentStep === 1 && (
              <div className="space-y-3">
                <div className="flex items-center space-x-3 bg-white p-3 rounded-lg">
                  <span className="text-2xl">😴</span>
                  <span className="text-sm text-gray-700">Track sleep hours</span>
                </div>
                <div className="flex items-center space-x-3 bg-white p-3 rounded-lg">
                  <span className="text-2xl">💧</span>
                  <span className="text-sm text-gray-700">Log water intake</span>
                </div>
                <div className="flex items-center space-x-3 bg-white p-3 rounded-lg">
                  <span className="text-2xl">🏃</span>
                  <span className="text-sm text-gray-700">Record activities</span>
                </div>
              </div>
            )}
            {currentStep === 2 && (
              <div className="text-center">
                <div className="text-6xl mb-4">😊 😐 😔</div>
                <p className="text-sm text-gray-600">Express how you feel without judgment</p>
              </div>
            )}
            {currentStep === 3 && (
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-green-600" />
                  <span>Anonymous posting available</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-green-600" />
                  <span>AI-powered content moderation</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-green-600" />
                  <span>Supportive community rooms</span>
                </div>
              </div>
            )}
            {currentStep === 4 && (
              <div className="text-center">
                <div className="text-6xl mb-4">📈 📊 💡</div>
                <p className="text-sm text-gray-600">Visualize patterns and get personalized insights</p>
              </div>
            )}
            {currentStep === 5 && (
              <div className="text-center">
                <div className="text-6xl mb-4">🎉</div>
                <p className="text-sm text-gray-600 font-medium">Your well-being journey starts now!</p>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <button
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition ${
                currentStep === 0
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Previous</span>
            </button>

            <span className="text-sm text-gray-500">
              {currentStep + 1} of {tutorialSteps.length}
            </span>

            <button
              onClick={handleNext}
              className="flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-blue-600 to-green-600 text-white font-medium rounded-lg hover:shadow-lg transition"
            >
              <span>{isLastStep ? "Get Started" : "Next"}</span>
              {!isLastStep && <ChevronRight className="w-5 h-5" />}
            </button>
          </div>

          {!isLastStep && (
            <div className="text-center mt-4">
              <button
                onClick={handleSkip}
                className="text-sm text-gray-500 hover:text-gray-700 transition"
              >
                Skip tutorial
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
