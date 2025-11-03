'use client'

import { useState, useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { Header } from '@/components/landing/Header'
import { Footer } from '@/components/landing/Footer'
import { LoginDialog } from '@/components/shared/LoginDialog'
import { User } from '@/lib/types'

interface AppLayoutProps {
  children: React.ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  const [user, setUser] = useState<User | null>(null)
  const [showLoginDialog, setShowLoginDialog] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const router = useRouter()
  const pathname = usePathname()

  // Check for existing user session on mount
  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      const userObj = JSON.parse(userData)
      setUser(userObj)
    }
  }, [])

  // Redirect if user is logged in and trying to access landing page
  useEffect(() => {
    if (user && pathname === '/') {
      redirectToDashboard(user.role)
    }
  }, [user, pathname])

  const redirectToDashboard = (role: string) => {
    switch (role) {
      case 'admin':
        router.push('/admin')
        break
      case 'retailer':
        router.push('/retailer')
        break
      case 'customer':
        router.push('/customer')
        break
      default:
        router.push('/')
    }
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('user')
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Header
        onLoginClick={() => setShowLoginDialog(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        wishlistCount={0}
        cartCount={0}
        user={user}
        onLogout={handleLogout}
      />
      
      <main>
        {children}
      </main>

      <Footer />

      <LoginDialog
        open={showLoginDialog}
        onOpenChange={setShowLoginDialog}
      />
    </div>
  )
}