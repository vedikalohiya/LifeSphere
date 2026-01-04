'use client'

import { useState, useEffect } from 'react'
import { Bell, BellOff, Clock, X, Plus, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'

interface Reminder {
  id: string
  type: 'habit' | 'wellness' | 'custom'
  title: string
  time: string
  enabled: boolean
  days: string[]
}

export default function NotificationSettings() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(false)
  const [permission, setPermission] = useState<NotificationPermission>('default')
  const [reminders, setReminders] = useState<Reminder[]>([
    { id: '1', type: 'habit', title: 'Morning Habit Check', time: '08:00', enabled: true, days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
    { id: '2', type: 'wellness', title: 'Evening Mood Log', time: '20:00', enabled: true, days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
    { id: '3', type: 'habit', title: 'Water Reminder', time: '12:00', enabled: true, days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] },
  ])
  const [showAddReminder, setShowAddReminder] = useState(false)
  const [newReminderTitle, setNewReminderTitle] = useState('')
  const [newReminderTime, setNewReminderTime] = useState('09:00')

  useEffect(() => {
    if ('Notification' in window) {
      setPermission(Notification.permission)
      setNotificationsEnabled(Notification.permission === 'granted')
    }
  }, [])

  const requestPermission = async () => {
    if ('Notification' in window) {
      const result = await Notification.requestPermission()
      setPermission(result)
      setNotificationsEnabled(result === 'granted')
      
      if (result === 'granted') {
        toast.success('Notifications enabled!')
        // Show a test notification
        new Notification('LifeSphere', {
          body: 'You will now receive helpful reminders!',
          icon: '/icon-192.png'
        })
      } else {
        toast.error('Notification permission denied')
      }
    }
  }

  const toggleReminder = (id: string) => {
    setReminders(reminders.map(r => 
      r.id === id ? { ...r, enabled: !r.enabled } : r
    ))
    toast.success('Reminder updated')
  }

  const deleteReminder = (id: string) => {
    setReminders(reminders.filter(r => r.id !== id))
    toast.success('Reminder deleted')
  }

  const addReminder = () => {
    if (!newReminderTitle.trim()) {
      toast.error('Please enter a title')
      return
    }

    const newReminder: Reminder = {
      id: Date.now().toString(),
      type: 'custom',
      title: newReminderTitle,
      time: newReminderTime,
      enabled: true,
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    }

    setReminders([...reminders, newReminder])
    setNewReminderTitle('')
    setNewReminderTime('09:00')
    setShowAddReminder(false)
    toast.success('Reminder added!')
  }

  const getTypeIcon = (type: string) => {
    switch(type) {
      case 'habit': return '🎯'
      case 'wellness': return '🧘'
      default: return '⏰'
    }
  }

  return (
    <div className="space-y-6">
      {/* Enable Notifications */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
              notificationsEnabled ? 'bg-green-100' : 'bg-gray-100'
            }`}>
              {notificationsEnabled ? (
                <Bell className="w-6 h-6 text-green-600" />
              ) : (
                <BellOff className="w-6 h-6 text-gray-600" />
              )}
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Push Notifications</h3>
              <p className="text-sm text-gray-500">Get timely reminders for your goals</p>
            </div>
          </div>
          
          {permission === 'granted' ? (
            <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
              Enabled
            </div>
          ) : (
            <button
              onClick={requestPermission}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition text-sm font-medium"
            >
              Enable
            </button>
          )}
        </div>

        {permission === 'denied' && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
            Notifications are blocked. Please enable them in your browser settings.
          </div>
        )}
      </div>

      {/* Reminders List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-semibold text-gray-900">Scheduled Reminders</h3>
            <p className="text-sm text-gray-500 mt-1">Customize when you want to be reminded</p>
          </div>
          <button
            onClick={() => setShowAddReminder(!showAddReminder)}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
          >
            <Plus className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>

        {showAddReminder && (
          <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                placeholder="Reminder title"
                value={newReminderTitle}
                onChange={(e) => setNewReminderTitle(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-black"
              />
              <input
                type="time"
                value={newReminderTime}
                onChange={(e) => setNewReminderTime(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-black"
              />
            </div>
            <div className="flex space-x-3">
              <button
                onClick={addReminder}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
              >
                Create Reminder
              </button>
              <button
                onClick={() => setShowAddReminder(false)}
                className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg transition"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <div className="space-y-3">
          {reminders.map((reminder) => (
            <div
              key={reminder.id}
              className={`p-4 rounded-lg border-2 transition ${
                reminder.enabled ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3 flex-1">
                  <span className="text-2xl">{getTypeIcon(reminder.type)}</span>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{reminder.title}</h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{reminder.time}</span>
                      <span className="text-sm text-gray-400">•</span>
                      <span className="text-sm text-gray-600">{reminder.days.join(', ')}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => toggleReminder(reminder.id)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                      reminder.enabled ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                        reminder.enabled ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                  
                  {reminder.type === 'custom' && (
                    <button
                      onClick={() => deleteReminder(reminder.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
