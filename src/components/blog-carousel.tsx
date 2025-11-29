"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Calendar, User, Eye, ArrowRight } from "lucide-react"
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
          // Filter out archived blogs and limit to specified number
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

  const formatReadingTime = (minutes?: number) => {
    if (!minutes) return ''
    return `${minutes} min read`
  }

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % blogs.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + blogs.length) % blogs.length)
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  if (loading) {
    return (
      <section className="py-16 bg-slate-900/95">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto"></div>
            <p className="text-slate-400 mt-4">Loading latest insights...</p>
          </div>
        </div>
      </section>
    )
  }

  if (blogs.length === 0) {
    return null
  }

  return (
    <section className="py-16 bg-slate-900/95 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-cyan-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center px-4 py-2 text-sm font-medium text-cyan-300 bg-cyan-500/10 rounded-full border border-cyan-500/20 mb-4">
            <span className="w-2 h-2 bg-cyan-400 rounded-full mr-2 animate-pulse"></span>
            Blog & Insights
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
              {title}
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative max-w-6xl mx-auto">
          <div className="overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {blogs.map((blog, index) => (
                  <motion.div
                    key={`${blog.slug}-${currentIndex}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className={`${index === 0 ? 'md:col-span-2 lg:col-span-1' : ''}`}
                  >
                    <Card className="bg-slate-800/50 backdrop-blur-sm border-white/10 hover:border-purple-500/30 transition-all duration-300 group h-full overflow-hidden flex flex-col">
                      <CardHeader className="pb-4 flex-1">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center text-xs text-slate-500 bg-slate-900/50 px-2 py-1 rounded-full">
                            <Calendar className="w-3 h-3 mr-1" />
                            {formatDate(blog.createdAt)}
                          </div>
                          {blog.readingTime && (
                            <div className="flex items-center text-xs text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded-full">
                              <Eye className="w-3 h-3 mr-1" />
                              {formatReadingTime(blog.readingTime)}
                            </div>
                          )}
                        </div>
                        <CardTitle className="text-xl text-white group-hover:text-purple-300 transition-colors line-clamp-3 leading-tight mb-3">
                          {blog.title}
                        </CardTitle>
                        <CardDescription className="text-slate-400 line-clamp-3 leading-relaxed">
                          {blog.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="pt-0 mt-auto">
                        <div className="flex items-center justify-between mb-4">
                          {blog.author && (
                            <div className="flex items-center text-sm text-slate-500">
                              <User className="w-4 h-4 mr-2" />
                              {blog.author}
                            </div>
                          )}
                        </div>
                        <Button asChild className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white shadow-lg shadow-purple-500/20 group-hover:shadow-purple-500/30 transition-all">
                          <Link href={`/blogs/${blog.slug}`}>
                            Read More
                            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          {blogs.length > 1 && (
            <>
              {/* Previous Button */}
              <Button
                onClick={prevSlide}
                variant="outline"
                size="icon"
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-slate-800/80 border-white/20 text-white hover:bg-slate-700/80 hover:border-purple-500/50 z-20"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>

              {/* Next Button */}
              <Button
                onClick={nextSlide}
                variant="outline"
                size="icon"
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-slate-800/80 border-white/20 text-white hover:bg-slate-700/80 hover:border-purple-500/50 z-20"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </>
          )}

          {/* Dots Indicator */}
          {blogs.length > 1 && (
            <div className="flex justify-center mt-8 space-x-2">
              {blogs.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-gradient-to-r from-purple-500 to-cyan-500 w-8'
                      : 'bg-slate-600 hover:bg-slate-500'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* View All Blogs CTA */}
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <Button 
            variant="outline" 
            size="lg"
            className="border-purple-500/30 text-purple-300 hover:bg-purple-500/10 hover:border-purple-500/50"
            asChild
          >
            <Link href="/blogs">
              View All Articles
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}