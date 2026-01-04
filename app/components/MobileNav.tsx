'use client'

import { usePathname, useRouter } from 'next/navigation'
import { Home, Activity, Brain, Users, BarChart3, Sparkles } from 'lucide-react'

export default function MobileNav() {
  const pathname = usePathname()
  const router = useRouter()

  const navItems = [
    { icon: Home, label: 'Home', path: '/dashboard' },
    { icon: Sparkles, label: 'Domains', path: '/dashboard/domains' },
    { icon: Activity, label: 'Habits', path: '/dashboard/habits' },
    { icon: Brain, label: 'Wellness', path: '/dashboard/wellness' },
    { icon: Users, label: 'Community', path: '/dashboard/community' },
    { icon: BarChart3, label: 'Insights', path: '/dashboard/insights' },
  ]

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40 safe-bottom overflow-x-auto">
      <div className="flex items-center px-2 py-2 min-w-max">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.path
          
          return (
            <button
              key={item.path}
              onClick={() => router.push(item.path)}
              className={`flex flex-col items-center justify-center px-4 py-2 rounded-lg transition ${
                isActive
                  ? 'text-blue-600'
                  : 'text-gray-600 active:bg-gray-100'
              }`}
            >
              <Icon className={`w-6 h-6 mb-1 ${isActive ? 'stroke-2' : ''}`} />
              <span className={`text-xs ${isActive ? 'font-semibold' : 'font-medium'}`}>
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
