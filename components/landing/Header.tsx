'use client'

import { BookOpen, Search, Heart, ShoppingCart, User, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface HeaderProps {
  onLoginClick?: () => void
  searchQuery?: string
  onSearchChange?: (query: string) => void
  wishlistCount?: number
  cartCount?: number
  user?: { email: string; role: string; name: string } | null
  onLogout?: () => void
}

export function Header({ 
  onLoginClick, 
  searchQuery = '', 
  onSearchChange, 
  wishlistCount = 0, 
  cartCount = 0,
  user,
  onLogout
}: HeaderProps) {
  const pathname = usePathname()

  const isActive = (path: string) => {
    return pathname === path
  }

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-slate-900">
            <BookOpen className="w-8 h-8 text-blue-600" />
            <span>BookHaven</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6">
            <Link 
              href="/" 
              className={`transition-colors ${
                isActive('/') ? 'text-blue-600 font-semibold' : 'text-slate-700 hover:text-blue-600'
              }`}
            >
              Home
            </Link>
            <Link 
              href="/books" 
              className={`transition-colors ${
                isActive('/books') ? 'text-blue-600 font-semibold' : 'text-slate-700 hover:text-blue-600'
              }`}
            >
              Books
            </Link>
            <Link 
              href="/about" 
              className={`transition-colors ${
                isActive('/about') ? 'text-blue-600 font-semibold' : 'text-slate-700 hover:text-blue-600'
              }`}
            >
              About
            </Link>
            <Link 
              href="/blog" 
              className={`transition-colors ${
                isActive('/blog') ? 'text-blue-600 font-semibold' : 'text-slate-700 hover:text-blue-600'
              }`}
            >
              Blog
            </Link>
            <Link 
              href="/contact" 
              className={`transition-colors ${
                isActive('/contact') ? 'text-blue-600 font-semibold' : 'text-slate-700 hover:text-blue-600'
              }`}
            >
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <div className="relative hidden lg:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <Input
                placeholder="Search books..."
                className="pl-10 w-64"
                value={searchQuery}
                onChange={(e) => onSearchChange?.(e.target.value)}
              />
            </div>
            
            {user ? (
              // User is logged in - show user info and logout
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-sm font-medium text-slate-900">{user.name}</p>
                  <p className="text-xs text-slate-500">{user.email}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-medium">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={onLogout}
                  className="flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              </div>
            ) : (
              // User is not logged in - show login button
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative"
                  onClick={() => alert('Please login to view wishlist')}
                >
                  <Heart className="w-5 h-5" />
                  {wishlistCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                      {wishlistCount}
                    </span>
                  )}
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative"
                  onClick={() => alert('Please login to view cart')}
                >
                  <ShoppingCart className="w-5 h-5" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </Button>
                <Button onClick={onLoginClick}>
                  <User className="w-4 h-4 mr-2" />
                  Login
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}