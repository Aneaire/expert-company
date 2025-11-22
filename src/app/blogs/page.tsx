"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useState, useEffect, useMemo } from "react";
import { Search, Calendar, User, Eye, Sparkles, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "@/components/header";
import { useUser } from '@clerk/nextjs';

interface BlogInfo {
  slug: string;
  title: string;
  description?: string;
  createdAt: string;
  author?: string;
  featuredImage?: string;
  readingTime?: number;
}

export default function BlogsPage() {
  const { user } = useUser();
  const [blogs, setBlogs] = useState<BlogInfo[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  const isAdmin = user?.publicMetadata?.role === 'admin';

  useEffect(() => {
    fetch('/api/blogs')
      .then(res => res.json())
      .then((blogFiles: BlogInfo[]) => {
        setBlogs(blogFiles);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error loading blogs:', error);
        setLoading(false);
      });
  }, []);

  const filteredBlogs = useMemo(() => {
    return blogs.filter(blog =>
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.slug.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [blogs, searchTerm]);

  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(new Date(dateString));
  };

  const formatReadingTime = (minutes?: number) => {
    if (!minutes) return '';
    return `${minutes} min read`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-slate-400">Loading blogs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden text-slate-200">
      <Header />
      {/* Background FX */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-cyan-500/5 rounded-full blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.6' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }} />
      </div>

      <div className="relative z-10 container mx-auto pt-24 md:pt-28 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center px-4 py-2 text-sm font-medium text-cyan-300 bg-cyan-500/10 rounded-full border border-cyan-500/20 mb-4"
            >
              <Sparkles className="w-4 h-4 mr-2 animate-pulse" />
              AI-Powered Content Library
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold tracking-tight text-white"
            >
              Blog <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Collection</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-slate-400 max-w-3xl mx-auto"
            >
              Discover our curated collection of AI-generated blog posts, each crafted with cutting-edge technology and creative design
            </motion.p>
          </div>

          {/* Search and Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col md:flex-row gap-4 mb-12 items-center justify-between"
          >
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <Input
                type="text"
                placeholder="Search blogs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-slate-900/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-purple-500/50 focus:ring-purple-500/20"
              />
            </div>
            <div className="flex gap-3">
              {isAdmin && (
                <Button asChild className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white shadow-lg shadow-purple-500/20">
                  <Link href="/admin/generate-blogs">
                    <Plus className="w-4 h-4 mr-2" />
                    Create New Blog
                  </Link>
                </Button>
              )}
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
          >
             <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-white/10 text-center">
               <div className="text-3xl font-bold text-white mb-2">{blogs.length}</div>
               <div className="text-slate-400">Total Blogs</div>
             </div>
             <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-white/10 text-center">
               <div className="text-3xl font-bold text-white mb-2">
                 {blogs.reduce((acc, blog) => acc + (blog.readingTime || 0), 0)}
               </div>
               <div className="text-slate-400">Total Reading Time</div>
             </div>
            <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-white/10 text-center">
              <div className="text-3xl font-bold text-white mb-2">AI</div>
              <div className="text-slate-400">Powered Content</div>
            </div>
          </motion.div>

          {/* Blog Grid */}
          <AnimatePresence mode="wait">
            {filteredBlogs.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="text-center py-20"
              >
                <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-12 border border-white/10 max-w-md mx-auto">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-4">
                    {searchTerm ? "No blogs found" : "No blogs yet"}
                  </h3>
                  <p className="text-slate-400 mb-8">
                    {searchTerm
                      ? "Try adjusting your search terms or clear the search to see all blogs."
                      : "Start creating amazing blog posts with our AI-powered generation tool."
                    }
                  </p>
                  <Button asChild className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700">
                    <Link href="/admin/generate-blogs">
                      {searchTerm ? "Browse All Blogs" : "Generate Your First Blog"}
                    </Link>
                  </Button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {filteredBlogs.map((blog, index) => (
                  <motion.div
                    key={blog.slug}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="bg-slate-900/50 backdrop-blur-sm border-white/10 hover:border-purple-500/30 transition-all duration-300 group h-full overflow-hidden">
                      <div className="h-1 w-full bg-gradient-to-r from-purple-500 via-cyan-500 to-purple-500 opacity-60" />
                      <CardHeader className="pb-4">
                        <div className="flex items-start justify-between mb-3">
                           <div className="flex items-center text-xs text-slate-500 bg-slate-800/50 px-2 py-1 rounded-full">
                             <Calendar className="w-3 h-3 mr-1" />
                             {formatDate(blog.createdAt)}
                           </div>
                           {blog.readingTime && (
                             <div className="flex items-center text-xs text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded-full">
                               <Eye className="w-3 h-3 mr-1" />
                               {formatReadingTime(blog.readingTime)}
                             </div>
                           )}
                          <div className="flex items-center text-xs text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded-full">
                            <Sparkles className="w-3 h-3 mr-1" />
                            AI Generated
                          </div>
                        </div>
                        <CardTitle className="text-xl text-white group-hover:text-purple-300 transition-colors line-clamp-2 leading-tight">
                          {blog.title}
                        </CardTitle>
                        <CardDescription className="text-slate-400 line-clamp-2">
                          {blog.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="pt-0">
                         <div className="flex items-center justify-between mb-4">
                           {blog.author && (
                             <div className="flex items-center text-sm text-slate-500">
                               <User className="w-4 h-4 mr-2" />
                               {blog.author}
                             </div>
                           )}
                           <div className="flex items-center text-sm text-slate-500">
                             <Eye className="w-4 h-4 mr-1" />
                             Read Article
                           </div>
                         </div>
                        <Button asChild className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white shadow-lg shadow-purple-500/20 group-hover:shadow-purple-500/30 transition-all">
                          <Link href={`/blogs/${blog.slug}`}>
                            <Eye className="w-4 h-4 mr-2" />
                            Read Full Article
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer CTA */}
          {filteredBlogs.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-center mt-16"
            >
              <div className="bg-gradient-to-r from-purple-500/10 via-cyan-500/10 to-purple-500/10 rounded-2xl p-8 border border-white/10 backdrop-blur-sm">
                <h3 className="text-2xl font-semibold text-white mb-4">Ready to Create More Content?</h3>
                <p className="text-slate-400 mb-6 max-w-2xl mx-auto">
                  Unleash your creativity with our AI-powered blog generation tool. Create engaging, professional content in minutes.
                </p>
                <Button asChild size="lg" className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white shadow-lg shadow-purple-500/20">
                  <Link href="/admin/generate-blogs">
                    <Plus className="w-5 h-5 mr-2" />
                    Generate New Blog
                  </Link>
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}