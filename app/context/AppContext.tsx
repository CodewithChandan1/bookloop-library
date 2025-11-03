'use client'

import { createContext, useContext, useState } from 'react'
import { User, CartItem, Book } from '@/lib/types'

interface AppContextType {
  user: User | null
  cart: CartItem[]
  wishlist: Book[]
  searchQuery: string
  setUser: (user: User | null) => void
  setCart: (cart: CartItem[]) => void
  setWishlist: (wishlist: Book[]) => void
  setSearchQuery: (query: string) => void
  addToCart: (book: Book) => void
  toggleWishlist: (book: Book) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [cart, setCart] = useState<CartItem[]>([])
  const [wishlist, setWishlist] = useState<Book[]>([])
  const [searchQuery, setSearchQuery] = useState('')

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

  return (
    <AppContext.Provider value={{
      user,
      cart,
      wishlist,
      searchQuery,
      setUser,
      setCart,
      setWishlist,
      setSearchQuery,
      addToCart,
      toggleWishlist
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}