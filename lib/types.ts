export interface Book {
  id: number;
  title: string;
  author: string;
  category: string;
  price: number;
  rating: number;
  image: string;
  description: string;
  stock: number;
  featured: boolean;
  retailerId: string;
}

export interface User {
  email: string;
  role: 'admin' | 'retailer' | 'customer';
  name: string;
}

export interface CartItem extends Book {
  quantity: number;
}

export interface Order {
  id: number;
  items: CartItem[];
  total: number;
  date: string;
  status: string;
  customerEmail: string;
  name: string;
  email: string;
  address: string;
  phone: string;
}

export interface Blog {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  author: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface BookFormData {
  title: string;
  author: string;
  category: string;
  price: string;
  description: string;
  stock: string;
  image: string;
}

export interface CheckoutFormData {
  name: string;
  email: string;
  address: string;
  phone: string;
}