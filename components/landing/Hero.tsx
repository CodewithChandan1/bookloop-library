'use client'

import { Button } from '@/components/ui/button'
import { ChevronRight } from 'lucide-react'

interface HeroProps {
  onBrowseClick: () => void
  onGetStartedClick: () => void
}

export function Hero({ onBrowseClick, onGetStartedClick }: HeroProps) {
  return (
    <section id="home" className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
              Discover Your Next
              <span className="text-blue-600"> Great Read</span>
            </h1>
            <p className="text-xl text-slate-600">
              Explore thousands of books across all genres. From bestsellers to hidden gems, find your perfect book today.
            </p>
            <div className="flex gap-4">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700" onClick={onBrowseClick}>
                Browse Books
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
              <Button size="lg" variant="outline" onClick={onGetStartedClick}>
                Get Started
              </Button>
            </div>
          </div>
          <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl animate-slide-in-right">
            <img
              src="https://images.unsplash.com/photo-1518373714866-3f1478910cc0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwxfHxib29rc3RvcmV8ZW58MHx8fHwxNzYyMDg4MjA2fDA&ixlib=rb-4.1.0&q=85"
              alt="Bookstore"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}