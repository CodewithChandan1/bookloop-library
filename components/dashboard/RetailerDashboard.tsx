'use client'

import { useState, useEffect } from 'react'
import { Sidebar } from './Sidebar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, Edit, Trash2 } from 'lucide-react'
import { mockBooks } from '@/lib/constants'
import { Book, User, Order } from '@/lib/types'
import { BookForm } from '@/components/shared/BookForm'

export default function RetailerDashboard() {
  const [user, setUser] = useState<User | null>(null)
  const [books, setBooks] = useState<Book[]>(mockBooks)
  const [orders, setOrders] = useState<Order[]>([])
  const [showBookForm, setShowBookForm] = useState(false)
  const [editingBook, setEditingBook] = useState<Book | null>(null)

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      const userObj = JSON.parse(userData)
      if (userObj.role === 'retailer') {
        setUser(userObj)
      } else {
        window.location.href = '/'
      }
    } else {
      window.location.href = '/'
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('user')
    window.location.href = '/'
  }

  const handleAddBook = (bookData: any) => {
    const newBook: Book = {
      id: Date.now(),
      ...bookData,
      price: parseFloat(bookData.price),
      stock: parseInt(bookData.stock),
      rating: 4.5,
      featured: false,
      retailerId: user?.email || '',
      image: bookData.image || 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwzfHxib29rc3xlbnwwfHx8fDE3NjIwODgyMTB8MA&ixlib=rb-4.1.0&q=85'
    }
    setBooks([...books, newBook])
    setShowBookForm(false)
  }

  const handleUpdateBook = (bookData: any) => {
    if (!editingBook) return
    
    setBooks(books.map(book => 
      book.id === editingBook.id ? { 
        ...book, 
        ...bookData,
        price: parseFloat(bookData.price),
        stock: parseInt(bookData.stock)
      } : book
    ))
    setShowBookForm(false)
    setEditingBook(null)
  }

  const handleDeleteBook = (bookId: number) => {
    if (confirm('Are you sure you want to delete this book?')) {
      setBooks(books.filter(book => book.id !== bookId))
    }
  }

  const openEditBook = (book: Book) => {
    setEditingBook(book)
    setShowBookForm(true)
  }

  const handleBookSubmit = (bookData: any) => {
    if (editingBook) {
      handleUpdateBook(bookData)
    } else {
      handleAddBook(bookData)
    }
  }

  const handleBookFormCancel = () => {
    setShowBookForm(false)
    setEditingBook(null)
  }

  // Retailer-specific data
  const retailerBooks = books.filter(book => book.retailerId === user?.email)
  const retailerOrders = orders.filter(order => 
    order.items.some(item => 
      books.find(book => book.id === item.id && book.retailerId === user?.email)
    )
  )

  const retailerRevenue = retailerOrders.reduce((sum, order) => sum + order.total, 0)

  if (!user) {
    return <div>Loading...</div>
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar user={user} onLogout={handleLogout} />
      
      <div className="flex-1 ml-64 flex flex-col">
        <header className="bg-white border-b border-slate-200 px-8 py-4 fixed top-0 right-0 left-64 z-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Retailer Dashboard</h1>
              <p className="text-sm text-slate-600">Welcome back, {user.name}</p>
            </div>
            <div className="flex items-center gap-4">
              <Button onClick={() => { setEditingBook(null); setShowBookForm(true); }}>
                <Plus className="w-4 h-4 mr-2" />
                Add New Book
              </Button>
              <div className="text-right">
                <p className="text-sm font-medium text-slate-900">{user.email}</p>
                <p className="text-xs text-slate-500">Retailer</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
                {user.email[0].toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-8 overflow-y-auto mt-20">
          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-slate-600">Total Books</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-600">{retailerBooks.length}</div>
                <p className="text-sm text-slate-500 mt-1">In your inventory</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-slate-600">Total Orders</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-purple-600">{retailerOrders.length}</div>
                <p className="text-sm text-slate-500 mt-1">From your books</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-slate-600">Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">
                  ${retailerRevenue.toFixed(2)}
                </div>
                <p className="text-sm text-slate-500 mt-1">Total earnings</p>
              </CardContent>
            </Card>
          </div>

          {/* My Books */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>My Books</CardTitle>
              <CardDescription>Manage your book inventory</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {retailerBooks.length === 0 ? (
                  <p className="text-slate-600 text-center py-8">No books added yet. Click "Add New Book" to get started.</p>
                ) : (
                  retailerBooks.map(book => (
                    <div key={book.id} className="flex items-center gap-4 p-4 border border-slate-200 rounded-lg hover:bg-slate-50">
                      <img src={book.image} alt={book.title} className="w-16 h-16 object-cover rounded" />
                      <div className="flex-1">
                        <h4 className="font-semibold">{book.title}</h4>
                        <p className="text-sm text-slate-600">{book.author}</p>
                      </div>
                      <Badge>{book.category}</Badge>
                      <span className="font-semibold">${book.price}</span>
                      <span className="text-sm text-slate-600">Stock: {book.stock}</span>
                      <Button size="icon" variant="ghost" onClick={() => openEditBook(book)}>
                        <Edit className="w-4 h-4 text-blue-600" />
                      </Button>
                      <Button size="icon" variant="ghost" onClick={() => handleDeleteBook(book.id)}>
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </Button>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          {/* Orders */}
          <Card>
            <CardHeader>
              <CardTitle>Orders</CardTitle>
              <CardDescription>Orders containing your books</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {retailerOrders.length === 0 ? (
                  <p className="text-slate-600 text-center py-8">No orders yet</p>
                ) : (
                  retailerOrders.map(order => (
                    <div key={order.id} className="p-4 border border-slate-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold">Order #{order.id}</span>
                        <Badge>{order.status}</Badge>
                      </div>
                      <p className="text-sm text-slate-600 mb-2">{order.customerEmail}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-600">{new Date(order.date).toLocaleDateString()}</span>
                        <span className="font-semibold text-green-600">${order.total.toFixed(2)}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>

      <BookForm
        open={showBookForm}
        onOpenChange={setShowBookForm}
        editingBook={editingBook}
        onSubmit={handleBookSubmit}
        onCancel={handleBookFormCancel}
      />
    </div>
  )
}