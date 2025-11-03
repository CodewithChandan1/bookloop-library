'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { AlertCircle, Mail, Lock } from 'lucide-react'

interface LoginDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function LoginDialog({ open, onOpenChange }: LoginDialogProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }

    if (!isValidEmail(email)) {
      setError('Please enter a valid email address')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      let user = null
      
      if (email === 'admin@gmail.com' && password === 'admin123') {
        user = { email, role: 'admin' as const, name: 'Admin User' }
      } else if (email === 'retailer@gmail.com' && password === 'retailer123') {
        user = { email, role: 'retailer' as const, name: 'Retailer User' }
      } else if (email === 'user@gmail.com' && password === 'user@123') {
        user = { email, role: 'customer' as const, name: 'Customer User' }
      } else {
        setError('Invalid email or password')
        return
      }

      // Save user to localStorage
      localStorage.setItem('user', JSON.stringify(user))
      
      // Close dialog and reset form
      onOpenChange(false)
      setEmail('')
      setPassword('')
      
      // Redirect based on role
      redirectToDashboard(user.role)
      
    } catch (err) {
      setError('Login failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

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

  const handleCancel = () => {
    onOpenChange(false)
    setEmail('')
    setPassword('')
    setError('')
  }

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleLogin()
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
            <Mail className="w-6 h-6 text-blue-600" />
          </div>
          <DialogTitle className="text-2xl font-bold text-center text-slate-900">
            Welcome Back
          </DialogTitle>
          <DialogDescription className="text-center text-slate-600">
            Sign in to your BookHaven account to continue
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600" />
              <span className="text-sm text-red-600">{error}</span>
            </div>
          )}
          
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium text-slate-700">
              Email Address
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <Input
                id="email"
                type="email"
                placeholder="your.email@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setError('')
                }}
                onKeyPress={handleKeyPress}
                className="w-full pl-10"
                disabled={isLoading}
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm font-medium text-slate-700">
              Password
            </Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setError('')
                }}
                onKeyPress={handleKeyPress}
                className="w-full pl-10"
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Test credentials helper */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm font-medium text-blue-700 mb-2">Demo Accounts:</p>
            <div className="text-xs text-blue-600 space-y-1">
              <div className="flex justify-between">
                <span>Customer:</span>
                <span>user@gmail.com / user@123</span>
              </div>
              <div className="flex justify-between">
                <span>Retailer:</span>
                <span>retailer@gmail.com / retailer123</span>
              </div>
              <div className="flex justify-between">
                <span>Admin:</span>
                <span>admin@gmail.com / admin123</span>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="flex flex-col space-y-2">
          <Button 
            onClick={handleLogin} 
            className="w-full bg-blue-600 hover:bg-blue-700"
            disabled={isLoading || !email || !password}
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Signing in...
              </div>
            ) : (
              'Sign In'
            )}
          </Button>
          <Button 
            variant="outline" 
            onClick={handleCancel}
            className="w-full"
            disabled={isLoading}
          >
            Cancel
          </Button>
        </DialogFooter>

        <div className="text-center pt-4 border-t border-slate-200">
          <p className="text-sm text-slate-500">
            Need an account?{' '}
            <button 
              className="text-blue-600 hover:underline font-medium"
              onClick={() => alert('Please contact our support team to create a new account.')}
              disabled={isLoading}
            >
              Contact Support
            </button>
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}