'use client'

import { useState } from 'react'
import { Heart, ShoppingCart, Star } from 'lucide-react'
import { Book } from '../../lib/types'
import { Card, CardContent, CardFooter } from '../ui/card'
import { Button } from '../ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'


interface BookGridProps {
  title: string
  description: string
  books: Book[]
  categories?: string[]
  selectedCategory?: string
  onCategoryChange?: (category: string) => void
  onBookClick: (book: Book) => void
  onAddToCart: (book: Book) => void
  onToggleWishlist: (book: Book) => void
  isInWishlist: (bookId: number) => boolean
  showTabs?: boolean
}

export function BookGrid({
  title,
  description,
  books,
  categories = [],
  selectedCategory = 'All',
  onCategoryChange,
  onBookClick,
  onAddToCart,
  onToggleWishlist,
  isInWishlist,
  showTabs = false
}: BookGridProps) {
  const [localSelectedCategory, setLocalSelectedCategory] = useState('All')

  const handleCategoryChange = (category: string) => {
    setLocalSelectedCategory(category)
    onCategoryChange?.(category)
  }

  const currentCategory = onCategoryChange ? selectedCategory : localSelectedCategory
  const filteredBooks = currentCategory === 'All' ? books : books.filter(book => book.category === currentCategory)

  const content = (
    <div className="grid md:grid-cols-4 gap-6 ">
      {filteredBooks.map(book => (
        <Card key={book.id} className="hover:shadow-xl transition-shadow cursor-pointer group" onClick={() => onBookClick(book)}>
          <div className="relative h-64 overflow-hidden">
            <img src={book.image} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
            <Button
              size="icon"
              variant="secondary"
              className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={(e) => { e.stopPropagation(); onToggleWishlist(book); }}
            >
              <Heart className={`w-4 h-4 ${isInWishlist(book.id) ? 'fill-red-500 text-red-500' : ''}`} />
            </Button>
          </div>
          <CardContent className="p-4">
            <h3 className="font-semibold text-lg mb-1 truncate">{book.title}</h3>
            <p className="text-sm text-slate-600 mb-2">{book.author}</p>
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold text-blue-600">${book.price}</span>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm">{book.rating}</span>
              </div>
            </div>
          </CardContent>
          <CardFooter className="p-4 pt-0">
            <Button className="w-full" onClick={(e) => { e.stopPropagation(); onAddToCart(book); }}>
              <ShoppingCart className="w-4 h-4 mr-2" />
              Add to Cart
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  )

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">{title}</h2>
          <p className="text-slate-600">{description}</p>
        </div>

        {showTabs && categories.length > 0 ? (
          <Tabs defaultValue="All" value={currentCategory} onValueChange={handleCategoryChange}>
            <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8 mb-8">
              {categories.map(category => (
                <TabsTrigger key={category} value={category}>
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>
            {categories.map(category => (
              <TabsContent key={category} value={category}>
                {content}
              </TabsContent>
            ))}
          </Tabs>
        ) : (
          content
        )}
      </div>
    </section>
  )
}