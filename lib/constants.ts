import { Book, Blog, Testimonial } from './types';

export const mockBooks: Book[] = [
  // Fiction
  { id: 1, title: 'The Midnight Library', author: 'Matt Haig', category: 'Fiction', price: 24.99, rating: 4.5, image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwzfHxib29rc3xlbnwwfHx8fDE3NjIwODgyMTB8MA&ixlib=rb-4.1.0&q=85', description: 'A dazzling novel about all the choices that go into a life well lived.', stock: 45, featured: true, retailerId: 'retailer@gmail.com' },
  { id: 2, title: 'Where the Crawdads Sing', author: 'Delia Owens', category: 'Fiction', price: 22.99, rating: 4.8, image: 'https://images.unsplash.com/photo-1550399105-c4db5fb85c18?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHw0fHxib29rc3xlbnwwfHx8fDE3NjIwODgyMTB8MA&ixlib=rb-4.1.0&q=85', description: 'A powerful tale of isolation and survival in the marshlands.', stock: 32, featured: true, retailerId: 'retailer@gmail.com' },
  // ... rest of your books data
];

export const mockBlogs: Blog[] = [
  {
    id: 1,
    title: '10 Must-Read Books of 2025',
    excerpt: 'Discover the most anticipated and critically acclaimed books of this year...',
    image: 'https://images.unsplash.com/photo-1578511161102-485cc0775c6b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHw0fHxib29rc3RvcmV8ZW58MHx8fHwxNzYyMDg4MjA2fDA&ixlib=rb-4.1.0&q=85',
    date: 'May 15, 2025',
    author: 'Sarah Johnson'
  },
  // ... rest of your blogs data
];

export const mockTestimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Jessica Martinez',
    role: 'Book Enthusiast',
    content: 'The best online bookstore I\'ve ever used! Fast delivery, amazing selection, and the prices are unbeatable.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHxyZWFkaW5nfGVufDB8fHx8MTc2MjA4ODIxNHww&ixlib=rb-4.1.0&q=85'
  },
  // ... rest of your testimonials data
];

export const categories: string[] = ['All', 'Fiction', 'Non-Fiction', 'Science & Technology', 'Business & Finance', 'Self-Help', 'Mystery & Thriller', 'Romance', "Children's Books"];