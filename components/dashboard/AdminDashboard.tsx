'use client'

import { useState, useEffect } from 'react'
import { Sidebar } from './Sidebar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Trash2 } from 'lucide-react'
import { mockBooks, categories } from '@/lib/constants'
import { Book, User, Order, CartItem } from '@/lib/types'

export default function AdminDashboard() {
  const [user, setUser] = useState<User | null>(null)
  const [books, setBooks] = useState<Book[]>(mockBooks)
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    // Check if user is logged in and is admin
    const userData = localStorage.getItem('user')
    if (userData) {
      const userObj = JSON.parse(userData)
      if (userObj.role === 'admin') {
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

  const handleDeleteBook = (bookId: number) => {
    if (confirm('Are you sure you want to delete this book?')) {
      setBooks(books.filter(book => book.id !== bookId))
    }
  }

  // Statistics
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0)
  const totalOrders = orders.length
  const totalBooks = books.length
  const totalCustomers = orders.filter((order, index, self) => 
    index === self.findIndex(o => o.customerEmail === order.customerEmail)
  ).length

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
              <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
              <p className="text-sm text-slate-600">Welcome back, {user.name}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium text-slate-900">{user.email}</p>
                <p className="text-xs text-slate-500">Administrator</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
                {user.email[0].toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-8 overflow-y-auto mt-20">
          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-slate-600">Total Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">${totalRevenue.toFixed(2)}</div>
                <p className="text-sm text-slate-500 mt-1">+12.5% from last month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-slate-600">Total Orders</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-600">{totalOrders}</div>
                <p className="text-sm text-slate-500 mt-1">+8.2% from last month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-slate-600">Total Books</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-purple-600">{totalBooks}</div>
                <p className="text-sm text-slate-500 mt-1">Across {categories.length - 1} categories</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-slate-600">Total Customers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-orange-600">{totalCustomers}</div>
                <p className="text-sm text-slate-500 mt-1">Active users</p>
              </CardContent>
            </Card>
          </div>

          {/* Books Management */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>All Books</CardTitle>
              <CardDescription>Manage all books in the system</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {books.map(book => (
                  <div key={book.id} className="flex items-center gap-4 p-4 border border-slate-200 rounded-lg hover:bg-slate-50">
                    <img src={book.image} alt={book.title} className="w-16 h-16 object-cover rounded" />
                    <div className="flex-1">
                      <h4 className="font-semibold">{book.title}</h4>
                      <p className="text-sm text-slate-600">{book.author}</p>
                    </div>
                    <Badge>{book.category}</Badge>
                    <span className="font-semibold">${book.price}</span>
                    <span className="text-sm text-slate-600">Stock: {book.stock}</span>
                    <Button size="icon" variant="ghost" onClick={() => handleDeleteBook(book.id)}>
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Orders */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
              <CardDescription>Latest customer orders</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {orders.length === 0 ? (
                  <p className="text-slate-600 text-center py-8">No orders yet</p>
                ) : (
                  orders.map(order => (
                    <div key={order.id} className="p-4 border border-slate-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold">Order #{order.id}</span>
                        <Badge>{order.status}</Badge>
                      </div>
                      <p className="text-sm text-slate-600 mb-2">{order.customerEmail}</p>
                      <p className="text-sm text-slate-600 mb-2">{order.items.length} items</p>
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
    </div>
  )
}