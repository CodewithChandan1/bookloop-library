'use client'

import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Book } from '@/lib/types'
import { categories } from '@/lib/constants'

interface BookFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  editingBook: Book | null
  onSubmit: (bookData: {
    title: string
    author: string
    category: string
    price: string
    description: string
    stock: string
    image: string
  }) => void
  onCancel: () => void
}

export function BookForm({ open, onOpenChange, editingBook, onSubmit, onCancel }: BookFormProps) {
  const [form, setForm] = useState({
    title: '',
    author: '',
    category: 'Fiction',
    price: '',
    description: '',
    stock: '',
    image: ''
  })

  useEffect(() => {
    if (editingBook) {
      setForm({
        title: editingBook.title,
        author: editingBook.author,
        category: editingBook.category,
        price: editingBook.price.toString(),
        description: editingBook.description,
        stock: editingBook.stock.toString(),
        image: editingBook.image
      })
    } else {
      setForm({
        title: '',
        author: '',
        category: 'Fiction',
        price: '',
        description: '',
        stock: '',
        image: ''
      })
    }
  }, [editingBook, open])

  const handleSubmit = () => {
    onSubmit(form)
  }

  const handleCancel = () => {
    onCancel()
    setForm({
      title: '',
      author: '',
      category: 'Fiction',
      price: '',
      description: '',
      stock: '',
      image: ''
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{editingBook ? 'Edit Book' : 'Add New Book'}</DialogTitle>
          <DialogDescription>
            {editingBook ? 'Update book information' : 'Add a new book to your inventory'}
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Title</Label>
            <Input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Book title"
            />
          </div>
          <div>
            <Label>Author</Label>
            <Input
              value={form.author}
              onChange={(e) => setForm({ ...form, author: e.target.value })}
              placeholder="Author name"
            />
          </div>
          <div>
            <Label>Category</Label>
            <Select value={form.category} onValueChange={(value) => setForm({ ...form, category: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.filter(c => c !== 'All').map(cat => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Price ($)</Label>
            <Input
              type="number"
              step="0.01"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              placeholder="19.99"
            />
          </div>
          <div>
            <Label>Stock</Label>
            <Input
              type="number"
              value={form.stock}
              onChange={(e) => setForm({ ...form, stock: e.target.value })}
              placeholder="50"
            />
          </div>
          <div>
            <Label>Image URL</Label>
            <Input
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              placeholder="https://..."
            />
          </div>
          <div className="col-span-2">
            <Label>Description</Label>
            <Textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Book description"
              rows={4}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={handleCancel}>Cancel</Button>
          <Button onClick={handleSubmit}>
            {editingBook ? 'Update Book' : 'Add Book'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}