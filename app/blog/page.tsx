import { BlogSection } from '@/components/landing/BlogSection'
import { mockBlogs } from '@/lib/constants'

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">BookHaven Blog</h1>
          <p className="text-slate-600 text-lg">Reading tips, author interviews, and book recommendations</p>
        </div>
        <BlogSection blogs={mockBlogs} />
      </div>
    </div>
  )
}