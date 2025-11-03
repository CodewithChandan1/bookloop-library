'use client'

import { useState } from 'react'
import { BookGrid } from '@/components/landing/BookGrid'
import { BookDialog } from '@/components/shared/BookDialog'
import { mockBooks, categories } from '@/lib/constants'
import { Book, CartItem } from '@/lib/types'

export default function BooksPage() {
  const [books] = useState(mockBooks)
  const [cart, setCart] = useState<CartItem[]>([])
  const [wishlist, setWishlist] = useState<Book[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedBook, setSelectedBook] = useState<Book | null>(null)
  const [showBookDialog, setShowBookDialog] = useState(false)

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

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         book.author.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">All Books</h1>
          <p className="text-slate-600 text-lg">Discover our complete collection of books</p>
        </div>

        <BookGrid
          title=""
          description=""
          books={filteredBooks}
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          onBookClick={(book) => { setSelectedBook(book); setShowBookDialog(true); }}
          onAddToCart={addToCart}
          onToggleWishlist={toggleWishlist}
          isInWishlist={isInWishlist}
          showTabs={true}
        />
      </div>

      <BookDialog
        book={selectedBook}
        open={showBookDialog}
        onOpenChange={setShowBookDialog}
        onAddToCart={addToCart}
        onToggleWishlist={toggleWishlist}
        isInWishlist={isInWishlist}
      />
    </div>
  )
}