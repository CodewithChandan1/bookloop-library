'use client'

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Star, ShoppingCart, Heart } from 'lucide-react'
import { Book, CartItem } from '@/lib/types'

interface BookDialogProps {
  book: Book | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onAddToCart: (book: Book) => void
  onToggleWishlist: (book: Book) => void
  isInWishlist: (bookId: number) => boolean
}

export function BookDialog({ 
  book, 
  open, 
  onOpenChange, 
  onAddToCart, 
  onToggleWishlist, 
  isInWishlist 
}: BookDialogProps) {
  if (!book) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="h-96">
            <img src={book.image} alt={book.title} className="w-full h-full object-cover rounded-lg" />
          </div>
          <div>
            <DialogHeader>
              <DialogTitle className="text-2xl">{book.title}</DialogTitle>
              <DialogDescription className="text-lg">{book.author}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="flex items-center gap-4">
                <Badge>{book.category}</Badge>
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{book.rating}</span>
                </div>
              </div>
              <p className="text-slate-600">{book.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold text-blue-600">${book.price}</span>
                <span className="text-sm text-slate-600">{book.stock} in stock</span>
              </div>
              <div className="flex gap-2">
                <Button className="flex-1" onClick={() => { onAddToCart(book); onOpenChange(false); }}>
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Add to Cart
                </Button>
                <Button variant="outline" size="icon" onClick={() => onToggleWishlist(book)}>
                  <Heart className={`w-5 h-5 ${isInWishlist(book.id) ? 'fill-red-500 text-red-500' : ''}`} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}