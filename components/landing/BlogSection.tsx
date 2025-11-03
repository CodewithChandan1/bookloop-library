'use client'



import { ChevronRight } from 'lucide-react'

import { Button } from '../ui/button'
import { Blog } from '../../lib/types'
import { Card, CardContent } from '../ui/card'

interface BlogSectionProps {
  blogs: Blog[]
}

export function BlogSection({ blogs }: BlogSectionProps) {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Latest from Our Blog</h2>
          <p className="text-slate-600">Tips, reviews, and reading recommendations</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {blogs.map(blog => (
            <Card key={blog.id} className="hover:shadow-xl transition-shadow cursor-pointer group">
              <div className="relative h-48 overflow-hidden">
                <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-4 text-sm text-slate-600 mb-3">
                  <span>{blog.date}</span>
                  <span>•</span>
                  <span>{blog.author}</span>
                </div>
                <h3 className="font-semibold text-xl mb-3">{blog.title}</h3>
                <p className="text-slate-600 mb-4">{blog.excerpt}</p>
                <Button variant="link" className="p-0">
                  Read More <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}