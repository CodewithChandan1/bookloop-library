'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Search, Heart, ShoppingCart, Star, Trash2, Package, LogOut, BookOpen } from 'lucide-react'
import { mockBooks, categories } from '@/lib/constants'
import { Book, User, Order, CartItem } from '@/lib/types'
import { BookDialog } from '@/components/shared/BookDialog'
import { CheckoutDialog } from '@/components/shared/CheckoutDialog'

export default function CustomerDashboard() {
  const [user, setUser] = useState<User | null>(null)
  const [books, setBooks] = useState<Book[]>(mockBooks)
  const [cart, setCart] = useState<CartItem[]>([])
  const [wishlist, setWishlist] = useState<Book[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedBook, setSelectedBook] = useState<Book | null>(null)
  const [showBookDialog, setShowBookDialog] = useState(false)
  const [showCheckout, setShowCheckout] = useState(false)
const navigateToTab = (tabValue: string) => {
  const tabElement = document.querySelector(`[value="${tabValue}"]`) as HTMLButtonElement
  if (tabElement) {
    tabElement.click()
  }
}
  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      const userObj = JSON.parse(userData)
      if (userObj.role === 'customer') {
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
    localStorage.removeItem('cart')
    localStorage.removeItem('wishlist')
    localStorage.removeItem('orders')
    window.location.href = '/'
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

  const removeFromCart = (bookId: number) => {
    setCart(cart.filter(item => item.id !== bookId))
  }

  const updateCartQuantity = (bookId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(bookId)
    } else {
      setCart(cart.map(item => 
        item.id === bookId ? { ...item, quantity } : item
      ))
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

  const handleCheckout = () => {
    setShowCheckout(true)
  }

  const completeCheckout = (orderDetails: any) => {
    const newOrder: Order = {
      id: Date.now(),
      items: [...cart],
      total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
      date: new Date().toISOString(),
      status: 'Processing',
      customerEmail: user?.email || '',
      ...orderDetails
    }
    setOrders([...orders, newOrder])
    setCart([])
    setShowCheckout(false)
  }

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         book.author.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  if (!user) {
    return <div>Loading...</div>
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-2xl font-bold text-slate-900">
              <BookOpen className="w-8 h-8 text-blue-600" />
              <span>BookHaven</span>
            </div>
            
            <nav className="hidden md:flex items-center gap-6">
              <a href="#" className="text-slate-700 hover:text-blue-600 transition-colors">Home</a>
              <a href="#books" className="text-slate-700 hover:text-blue-600 transition-colors">Books</a>
              <a href="#orders" className="text-slate-700 hover:text-blue-600 transition-colors">My Orders</a>
            </nav>

            <div className="flex items-center gap-4">
              <div className="relative hidden lg:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <Input
                  placeholder="Search books..."
                  className="pl-10 w-64"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="relative"
              >
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="relative"
              >
                <ShoppingCart className="w-5 h-5" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {cart.length}
                  </span>
                )}
              </Button>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-600">{user.email}</span>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="browse" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="browse">Browse Books</TabsTrigger>
            <TabsTrigger value="cart">Cart ({cart.length})</TabsTrigger>
            <TabsTrigger value="wishlist">Wishlist ({wishlist.length})</TabsTrigger>
            <TabsTrigger value="orders">Orders ({orders.length})</TabsTrigger>
          </TabsList>

          {/* Browse Books */}
          <TabsContent value="browse">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Browse Books</h2>
              <Tabs defaultValue="All" value={selectedCategory} onValueChange={setSelectedCategory}>
                <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8">
                  {categories.map(category => (
                    <TabsTrigger key={category} value={category}>
                      {category}
                    </TabsTrigger>
                  ))}
                </TabsList>
                {categories.map(category => (
                  <TabsContent key={category} value={category}>
                    <div className="grid md:grid-cols-4 gap-6 mt-6">
                      {filteredBooks.map(book => (
                        <Card key={book.id} className="hover:shadow-xl transition-shadow cursor-pointer group" onClick={() => { setSelectedBook(book); setShowBookDialog(true); }}>
                          <div className="relative h-64 overflow-hidden">
                            <img src={book.image} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                            <Button
                              size="icon"
                              variant="secondary"
                              className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                              onClick={(e) => { e.stopPropagation(); toggleWishlist(book); }}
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
                            <Button className="w-full" onClick={(e) => { e.stopPropagation(); addToCart(book); }}>
                              <ShoppingCart className="w-4 h-4 mr-2" />
                              Add to Cart
                            </Button>
                          </CardFooter>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </div>
          </TabsContent>

          {/* Cart */}
          <TabsContent value="cart">
            <Card>
              <CardHeader>
                <CardTitle>Shopping Cart</CardTitle>
                <CardDescription>{cart.length} items in your cart</CardDescription>
              </CardHeader>
              <CardContent>
                {cart.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingCart className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-600 mb-4">Your cart is empty</p>
                    <Button onClick={() => navigateToTab('browse')}>Browse Books</Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map(item => (
                      <div key={item.id} className="flex items-center gap-4 p-4 border border-slate-200 rounded-lg">
                        <img src={item.image} alt={item.title} className="w-20 h-20 object-cover rounded" />
                        <div className="flex-1">
                          <h4 className="font-semibold">{item.title}</h4>
                          <p className="text-sm text-slate-600">{item.author}</p>
                          <p className="text-lg font-bold text-blue-600">${item.price}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button size="icon" variant="outline" onClick={() => updateCartQuantity(item.id, item.quantity - 1)}>
                            -
                          </Button>
                          <span className="w-8 text-center">{item.quantity}</span>
                          <Button size="icon" variant="outline" onClick={() => updateCartQuantity(item.id, item.quantity + 1)}>
                            +
                          </Button>
                        </div>
                        <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                        <Button size="icon" variant="ghost" onClick={() => removeFromCart(item.id)}>
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </Button>
                      </div>
                    ))}
                    <div className="border-t pt-4 mt-4">
                      <div className="flex items-center justify-between text-xl font-bold mb-4">
                        <span>Total:</span>
                        <span className="text-green-600">${cartTotal.toFixed(2)}</span>
                      </div>
                      <Button className="w-full" size="lg" onClick={handleCheckout}>
                        Proceed to Checkout
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Wishlist */}
          <TabsContent value="wishlist">
            <Card>
              <CardHeader>
                <CardTitle>Wishlist</CardTitle>
                <CardDescription>{wishlist.length} items in your wishlist</CardDescription>
              </CardHeader>
              <CardContent>
                {wishlist.length === 0 ? (
                  <div className="text-center py-12">
                    <Heart className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-600 mb-4">Your wishlist is empty</p>
                    <Button onClick={() => navigateToTab('browse')}>Browse Books</Button>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-3 gap-6">
                    {wishlist.map(book => (
                      <Card key={book.id} className="hover:shadow-xl transition-shadow">
                        <div className="relative h-64 overflow-hidden">
                          <img src={book.image} alt={book.title} className="w-full h-full object-cover" />
                          <Button
                            size="icon"
                            variant="secondary"
                            className="absolute top-2 right-2"
                            onClick={() => toggleWishlist(book)}
                          >
                            <Heart className={`w-4 h-4 ${isInWishlist(book.id) ? 'fill-red-500 text-red-500' : ''}`} />
                          </Button>
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-semibold text-lg mb-1 truncate">{book.title}</h3>
                          <p className="text-sm text-slate-600 mb-2">{book.author}</p>
                          <div className="flex items-center justify-between mb-4">
                            <span className="text-xl font-bold text-blue-600">${book.price}</span>
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm">{book.rating}</span>
                            </div>
                          </div>
                          <Button className="w-full" onClick={() => addToCart(book)}>
                            <ShoppingCart className="w-4 h-4 mr-2" />
                            Add to Cart
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Orders */}
          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <CardTitle>My Orders</CardTitle>
                <CardDescription>View your order history</CardDescription>
              </CardHeader>
              <CardContent>
                {orders.length === 0 ? (
                  <div className="text-center py-12">
                    <Package className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-600 mb-4">No orders yet</p>
                    <Button onClick={() => navigateToTab('browse')}>Start Shopping</Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map(order => (
                      <Card key={order.id}>
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-lg">Order #{order.id}</CardTitle>
                            <Badge>{order.status}</Badge>
                          </div>
                          <CardDescription>{new Date(order.date).toLocaleDateString()}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            {order.items.map(item => (
                              <div key={item.id} className="flex items-center justify-between text-sm">
                                <span>{item.title} x {item.quantity}</span>
                                <span>${(item.price * item.quantity).toFixed(2)}</span>
                              </div>
                            ))}
                            <div className="border-t pt-2 mt-2">
                              <div className="flex items-center justify-between font-semibold">
                                <span>Total:</span>
                                <span className="text-green-600">${order.total.toFixed(2)}</span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <BookDialog
        book={selectedBook}
        open={showBookDialog}
        onOpenChange={setShowBookDialog}
        onAddToCart={addToCart}
        onToggleWishlist={toggleWishlist}
        isInWishlist={isInWishlist}
      />

      <CheckoutDialog
        open={showCheckout}
        onOpenChange={setShowCheckout}
        cart={cart}
        onCompleteCheckout={completeCheckout}
      />
    </div>
  )
}