"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Calendar, User, ArrowRight } from "lucide-react"
import Link from "next/link"

interface BlogInfo {
  slug: string
  title: string
  description?: string
  createdAt: string
  archived?: boolean
  author?: string
  featuredImage?: string
  readingTime?: number
}

interface BlogCarouselProps {
  limit?: number
  title?: string
  subtitle?: string
}

export function BlogCarousel({ limit = 5, title = "Latest Insights", subtitle = "Discover our latest blog posts and industry insights" }: BlogCarouselProps) {
  const [blogs, setBlogs] = useState<BlogInfo[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await fetch('/api/blogs')
        const blogData = await response.json()
        if (Array.isArray(blogData)) {
          const activeBlogs = blogData
            .filter((blog: BlogInfo) => !blog.archived)
            .slice(0, limit)
          setBlogs(activeBlogs)
        }
      } catch (error) {
        console.error('Error fetching blogs:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchBlogs()
  }, [limit])

  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(new Date(dateString))
  }

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % blogs.length)
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + blogs.length) % blogs.length)

  if (loading) {
    return (
      <section className="py-20 bg-background border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-2 border-brand border-t-transparent rounded-full animate-spin"></div>
          </div>
        </div>
      </section>
    )
  }

  if (blogs.length === 0) return null

  return (
    <section className="py-20 sm:py-28 lg:py-32 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">Blog & Insights</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              {title}
            </h2>
            <p className="text-muted-foreground mt-3 text-lg max-w-xl">{subtitle}</p>
          </div>
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-hover transition-colors duration-[var(--duration-fast)] flex-shrink-0"
          >
            View all articles
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Cards grid */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] as [number, number, number, number] }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border"
            >
              {blogs.map((blog, index) => (
                <Link
                  key={`${blog.slug}-${currentIndex}`}
                  href={`/blogs/${blog.slug}`}
                  className="group bg-background p-6 lg:p-8 flex flex-col hover:bg-surface transition-colors duration-[var(--duration-fast)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
                >
                  <div className="flex items-center justify-between mb-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {formatDate(blog.createdAt)}
                    </div>
                    {blog.readingTime && (
                      <span>{blog.readingTime} min read</span>
                    )}
                  </div>

                  <h3 className="font-display font-bold text-foreground text-lg leading-snug mb-3 line-clamp-3 group-hover:text-brand transition-colors duration-[var(--duration-fast)] flex-1">
                    {blog.title}
                  </h3>

                  {blog.description && (
                    <p className="text-muted-foreground text-sm line-clamp-2 mb-4 leading-relaxed">
                      {blog.description}
                    </p>
                  )}

                  {blog.author && (
                    <div className="flex items-center gap-2 mt-auto pt-4 border-t border-border text-sm text-muted-foreground">
                      <User className="w-3.5 h-3.5" />
                      {blog.author}
                    </div>
                  )}
                </Link>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          {blogs.length > 1 && (
            <div className="flex items-center justify-between mt-8">
              <div className="flex gap-2">
                {blogs.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-1 transition-all duration-[var(--duration-normal)] ${
                      index === currentIndex ? 'bg-brand w-8' : 'bg-border w-4 hover:bg-muted-foreground'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={prevSlide}
                  className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-colors duration-[var(--duration-fast)] min-h-[44px] min-w-[44px]"
                  aria-label="Previous"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={nextSlide}
                  className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-colors duration-[var(--duration-fast)] min-h-[44px] min-w-[44px]"
                  aria-label="Next"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
