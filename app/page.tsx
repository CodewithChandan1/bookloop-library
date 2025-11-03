'use client'

import { useState, useEffect } from 'react'

import { Hero } from '@/components/landing/Hero'
import { Features } from '@/components/landing/Features'
import { BookGrid } from '@/components/landing/BookGrid'
import { BlogSection } from '@/components/landing/BlogSection'
import { Newsletter } from '@/components/landing/Newsletter'
import { Footer } from '@/components/landing/Footer'
import { LoginDialog } from '@/components/shared/LoginDialog'
import { BookDialog } from '@/components/shared/BookDialog'
import { mockBooks, mockBlogs, mockTestimonials, categories } from '@/lib/constants'
import { Book, User, CartItem } from '@/lib/types'
import { Header } from '@/components/landing/Header'
import TestimonialSection from '@/components/landing/Testimonials'

export default function LandingPage() {
  const [user, setUser] = useState<User | null>(null)
  const [showLoginDialog, setShowLoginDialog] = useState(false)
  const [cart, setCart] = useState<CartItem[]>([])
  const [wishlist, setWishlist] = useState<Book[]>([])
  const [books] = useState(mockBooks)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedBook, setSelectedBook] = useState<Book | null>(null)
  const [showBookDialog, setShowBookDialog] = useState(false)

  const handleLogin = (email: string, password: string) => {
    if (email === 'admin@gmail.com' && password === 'admin123') {
      setUser({ email, role: 'admin', name: 'Admin User' })
      setShowLoginDialog(false)
    } else if (email === 'retailer@gmail.com' && password === 'retailer123') {
      setUser({ email, role: 'retailer', name: 'Retailer User' })
      setShowLoginDialog(false)
    } else if (email === 'user@gmail.com' && password === 'user@123') {
      setUser({ email, role: 'customer', name: 'Customer User' })
      setShowLoginDialog(false)
    } else {
      alert('Invalid credentials')
    }
  }

  const addToCart = (book: Book) => {
    const existing = cart.find(item => item.id === book.id)
    if (existing) {
      setCart(cart.map(item => 
        item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item
      ))
    } else {
      setCart([...cart, { ...book, quantity: 1 }])
    }
  }

  const toggleWishlist = (book: Book) => {
    if (wishlist.find(item => item.id === book.id)) {
      setWishlist(wishlist.filter(item => item.id !== book.id))
    } else {
      setWishlist([...wishlist, book])
    }
  }

  const isInWishlist = (bookId: number) => {
    return wishlist.some(item => item.id === bookId)
  }

  const featuredBooks = books.filter(book => book.featured)
  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         book.author.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory
    return matchesSearch && matchesCategory
  })

 
  useEffect(() => {
    if (user) {
      if (user.role === 'admin') {
        window.location.href = '/admin'
      } else if (user.role === 'retailer') {
        window.location.href = '/retailer'
      } else {
        window.location.href = '/customer'
      }
    }
  }, [user])

  return (
     <>
    <Hero
        onBrowseClick={() => document.getElementById('books')?.scrollIntoView({ behavior: 'smooth' })}
        onGetStartedClick={() => setShowLoginDialog(true)}
      />

      <Features />
      
      <BookGrid
        title="Featured Books"
        description="Handpicked selections from our collection"
        books={featuredBooks.slice(0, 4)}
        onBookClick={(book) => { setSelectedBook(book); setShowBookDialog(true); }}
        onAddToCart={addToCart}
        onToggleWishlist={toggleWishlist}
        isInWishlist={isInWishlist}
      />
      <TestimonialSection />
      <BlogSection blogs={mockBlogs} />
      <Newsletter />


      <BookDialog
        book={selectedBook}
        open={showBookDialog}
        onOpenChange={setShowBookDialog}
        onAddToCart={addToCart}
        onToggleWishlist={toggleWishlist}
        isInWishlist={isInWishlist}
      />
    </>
  )
}