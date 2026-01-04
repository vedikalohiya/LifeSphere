'use client'

import { ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  LayoutDashboard, 
  Heart, 
  Brain, 
  Users, 
  TrendingUp, 
  Settings, 
  LogOut,
  Sparkles
} from 'lucide-react'
import MobileNav from '../components/MobileNav'
import MobileHeader from '../components/MobileHeader'
import FloatingActionButton from '../components/FloatingActionButton'
import AchievementSystem from '../components/AchievementSystem'
import ThemeCustomizer from '../components/ThemeCustomizer'
import ShareProgress from '../components/ShareProgress'

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname()

  const navItems = [
    { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/dashboard/domains', icon: Sparkles, label: 'Explore Domains' },
    { href: '/dashboard/habits', icon: Heart, label: 'Lifestyle' },
    { href: '/dashboard/wellness', icon: Brain, label: 'Wellness' },
    { href: '/dashboard/community', icon: Users, label: 'Community' },
    { href: '/dashboard/insights', icon: TrendingUp, label: 'Insights' },
    { href: '/dashboard/settings', icon: Settings, label: 'Settings' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <MobileHeader />

      {/* Sidebar - Desktop only */}
      <aside className="hidden md:block fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-gray-200">
          <Link href="/dashboard" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              LifeSphere
            </span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-500 to-green-500 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            )
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-gray-200">
          <Link
            href="/"
            className="flex items-center space-x-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </Link>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <MobileNav />

      {/* Main Content */}
      <main className="md:ml-64 min-h-screen pb-20 md:pb-0">
        <div className="p-4 md:p-8">
          {children}
        </div>
      </main>

      {/* Floating Action Buttons */}
      <FloatingActionButton />
      <AchievementSystem />
      <ThemeCustomizer />
      <ShareProgress />
    </div>
  )
}
