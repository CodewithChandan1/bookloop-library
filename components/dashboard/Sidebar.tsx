'use client'

import { Button } from '@/components/ui/button'
import { BookOpen, BarChart3, Book, Package, Users, LogOut, Home } from 'lucide-react'

interface SidebarProps {
  user: {
    email: string
    role: 'admin' | 'retailer' | 'customer'
    name: string
  }
  onLogout: () => void
  onNavigate?: (path: string) => void
}

export function Sidebar({ user, onLogout, onNavigate }: SidebarProps) {
  const isAdmin = user.role === 'admin'
  const isRetailer = user.role === 'retailer'

  const adminItems = [
    { icon: BarChart3, label: 'Dashboard', value: 'dashboard' },
    { icon: Book, label: 'Books', value: 'books' },
    { icon: Package, label: 'Orders', value: 'orders' },
    { icon: Users, label: 'Users', value: 'users' },
  ]

  const retailerItems = [
    { icon: BarChart3, label: 'Dashboard', value: 'dashboard' },
    { icon: Book, label: 'My Books', value: 'books' },
    { icon: Package, label: 'Orders', value: 'orders' },
  ]

  const customerItems = [
    { icon: Home, label: 'Browse Books', value: 'browse' },
    { icon: Package, label: 'My Orders', value: 'orders' },
  ]

  const items = isAdmin ? adminItems : isRetailer ? retailerItems : customerItems

  return (
    <aside className="w-64 bg-white border-r border-slate-200 fixed left-0 top-0 bottom-0 flex flex-col">
      <div className="flex items-center gap-2 text-xl font-bold text-slate-900 p-6 border-b border-slate-200">
        <BookOpen className="w-6 h-6 text-blue-600" />
        <span>{isAdmin ? 'Admin' : isRetailer ? 'Retailer' : 'Customer'} Panel</span>
      </div>
      <nav className="flex-1 p-6 space-y-2 overflow-y-auto">
        {items.map((item) => (
          <Button
            key={item.value}
            variant="ghost"
            className="w-full justify-start hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 hover:translate-x-1"
            onClick={() => onNavigate?.(item.value)}
          >
            <item.icon className="w-4 h-4 mr-2" />
            {item.label}
          </Button>
        ))}
      </nav>
      <div className="p-6 border-t border-slate-200">
        <Button variant="outline" className="w-full" onClick={onLogout}>
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>
    </aside>
  )
}