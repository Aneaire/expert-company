"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useState, useEffect, useMemo } from "react";
import { Search, Calendar, User, Eye, Sparkles, Plus, CheckSquare, Square, Archive, Trash2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "@/components/header";
import { useUser } from '@clerk/nextjs';
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/confirm-dialog";

interface BlogInfo {
  slug: string;
  title: string;
  description?: string;
  createdAt: string;
  archived?: boolean;
  author?: string;
  featuredImage?: string;
  readingTime?: number;
}

export default function BlogsPage() {
  const { user } = useUser();
  const [blogs, setBlogs] = useState<BlogInfo[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedBlogs, setSelectedBlogs] = useState<Set<string>>(new Set());
  const [bulkActionLoading, setBulkActionLoading] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    action: 'archive' | 'unarchive' | 'delete' | null;
    title: string;
    message: string;
  }>({
    isOpen: false,
    action: null,
    title: '',
    message: ''
  });

  const isAdmin = user?.publicMetadata?.role === 'admin';

  useEffect(() => {
    const url = isAdmin ? '/api/blogs?includeArchived=true' : '/api/blogs';
    fetch(url)
      .then(res => res.json())
      .then((blogFiles: BlogInfo[]) => {
        setBlogs(Array.isArray(blogFiles) ? blogFiles : []);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error loading blogs:', error);
        setBlogs([]);
        setLoading(false);
      });
  }, [isAdmin]);

  const filteredBlogs = useMemo(() => {
    if (!Array.isArray(blogs)) return [];

    return blogs.filter(blog => {
      // Filter out archived blogs for non-admin users
      if (!isAdmin && blog.archived) return false;

      // Apply search filter
      return blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
             blog.slug.toLowerCase().includes(searchTerm.toLowerCase());
    });
  }, [blogs, searchTerm, isAdmin]);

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

  const handleSelectBlog = (slug: string) => {
    const newSelected = new Set(selectedBlogs);
    if (newSelected.has(slug)) {
      newSelected.delete(slug);
    } else {
      newSelected.add(slug);
    }
    setSelectedBlogs(newSelected);
  };

  const handleSelectAll = () => {
    if (selectedBlogs.size === filteredBlogs.length) {
      setSelectedBlogs(new Set());
    } else {
      setSelectedBlogs(new Set(filteredBlogs.map(blog => blog.slug)));
    }
  };

  const handleBulkAction = (action: 'archive' | 'unarchive' | 'delete') => {
    if (selectedBlogs.size === 0) return;

    const title = action === 'delete' ? 'Delete Blogs' : action === 'archive' ? 'Archive Blogs' : 'Unarchive Blogs';
    const message = action === 'delete'
      ? `Are you sure you want to delete ${selectedBlogs.size} blog(s)? This action cannot be undone.`
      : action === 'archive'
      ? `Are you sure you want to archive ${selectedBlogs.size} blog(s)? They will be hidden from public view.`
      : `Are you sure you want to unarchive ${selectedBlogs.size} blog(s)? They will become visible to the public.`;

    setConfirmDialog({
      isOpen: true,
      action,
      title,
      message
    });
  };

  const executeBulkAction = async () => {
    const { action } = confirmDialog;
    if (!action) return;

    setBulkActionLoading(true);
    setConfirmDialog(prev => ({ ...prev, isOpen: false }));

    try {
      const response = await fetch('/api/blogs', {
        method: action === 'delete' ? 'DELETE' : 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slugs: Array.from(selectedBlogs),
          action: action === 'delete' ? undefined : action
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || `Failed to ${action} blogs`);
      }

      // Refresh the blogs list
      const blogsResponse = await fetch('/api/blogs');
      const updatedBlogs = await blogsResponse.json();
      setBlogs(updatedBlogs);

      // Clear selection
      setSelectedBlogs(new Set());

      // Show success message
      toast.success(`${selectedBlogs.size} blog(s) ${action}d successfully`);
    } catch (error) {
      console.error(`Error ${action}ing blogs:`, error);
      toast.error(`Failed to ${action} blogs. Please try again.`);
    } finally {
      setBulkActionLoading(false);
    }
  };

  const closeConfirmDialog = () => {
    setConfirmDialog({
      isOpen: false,
      action: null,
      title: '',
      message: ''
    });
  };

  const exitSelectionMode = () => {
    setSelectionMode(false);
    setSelectedBlogs(new Set());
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
              Expert Insights & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Business Growth Blog</span>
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
                 disabled={selectionMode}
               />
             </div>
             <div className="flex gap-3">
               {selectionMode ? (
                 <>
                   <Button
                     onClick={handleSelectAll}
                     variant="outline"
                     className="border-slate-600 text-slate-300 hover:bg-slate-800"
                   >
                     {selectedBlogs.size === filteredBlogs.length ? (
                       <CheckSquare className="w-4 h-4 mr-2" />
                     ) : (
                       <Square className="w-4 h-4 mr-2" />
                     )}
                     {selectedBlogs.size === filteredBlogs.length ? 'Deselect All' : 'Select All'}
                   </Button>
                    <Button
                      onClick={() => handleBulkAction('archive')}
                      disabled={selectedBlogs.size === 0 || bulkActionLoading}
                      className="bg-orange-600 hover:bg-orange-700 text-white"
                    >
                      <Archive className="w-4 h-4 mr-2" />
                      Archive ({selectedBlogs.size})
                    </Button>
                    {selectedBlogs.size > 0 && blogs.some(blog => selectedBlogs.has(blog.slug) && blog.archived) && (
                      <Button
                        onClick={() => handleBulkAction('unarchive')}
                        disabled={bulkActionLoading}
                        className="bg-green-600 hover:bg-green-700 text-white"
                      >
                        <Archive className="w-4 h-4 mr-2" />
                        Unarchive ({Array.from(selectedBlogs).filter(slug =>
                          blogs.find(blog => blog.slug === slug)?.archived
                        ).length})
                      </Button>
                    )}
                    <Button
                      onClick={() => handleBulkAction('delete')}
                     disabled={selectedBlogs.size === 0 || bulkActionLoading}
                     className="bg-red-600 hover:bg-red-700 text-white"
                   >
                     <Trash2 className="w-4 h-4 mr-2" />
                     Delete ({selectedBlogs.size})
                   </Button>
                   <Button
                     onClick={exitSelectionMode}
                     variant="outline"
                     className="border-slate-600 text-slate-300 hover:bg-slate-800"
                   >
                     <X className="w-4 h-4 mr-2" />
                     Cancel
                   </Button>
                 </>
               ) : (
                 <>
                   {isAdmin && (
                     <Button
                       onClick={() => setSelectionMode(true)}
                       variant="outline"
                       className="border-slate-600 text-slate-300 hover:bg-slate-800"
                     >
                       <CheckSquare className="w-4 h-4 mr-2" />
                       Select Blogs
                     </Button>
                   )}
                   {isAdmin && (
                     <Button asChild className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white shadow-lg shadow-purple-500/20">
                       <Link href="/admin/generate-blogs">
                         <Plus className="w-4 h-4 mr-2" />
                         Create New Blog
                       </Link>
                     </Button>
                   )}
                 </>
               )}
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
                      <Card className={`bg-slate-900/50 backdrop-blur-sm border-white/10 hover:border-purple-500/30 transition-all duration-300 group h-full overflow-hidden flex flex-col ${selectedBlogs.has(blog.slug) ? 'ring-2 ring-purple-500/50 border-purple-500/50' : ''}`}>
                        <CardHeader className="pb-4 flex-1">
                         <div className="flex items-start justify-between mb-3">
                            {selectionMode && (
                              <button
                                onClick={(e) => {
                                  e.preventDefault();
                                  handleSelectBlog(blog.slug);
                                }}
                                className="flex items-center justify-center w-6 h-6 rounded border-2 border-slate-600 bg-slate-800 hover:bg-slate-700 transition-colors"
                              >
                                {selectedBlogs.has(blog.slug) && (
                                  <CheckSquare className="w-4 h-4 text-purple-400" />
                                )}
                              </button>
                            )}
                            <div className="flex items-center text-xs text-slate-500 bg-slate-800/50 px-2 py-1 rounded-full">
                              <Calendar className="w-3 h-3 mr-1" />
                              {formatDate(blog.createdAt)}
                            </div>
                            <div className="flex gap-2">
                              {blog.archived && isAdmin && (
                                <div className="flex items-center text-xs text-orange-400 bg-orange-500/10 px-2 py-1 rounded-full">
                                  <Archive className="w-3 h-3 mr-1" />
                                  Archived
                                </div>
                              )}
                              {blog.readingTime && (
                                <div className="flex items-center text-xs text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded-full">
                                  <Eye className="w-3 h-3 mr-1" />
                                  {formatReadingTime(blog.readingTime)}
                                </div>
                              )}
                            </div>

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
                         {selectionMode ? (
                           <Button
                             onClick={() => handleSelectBlog(blog.slug)}
                             className={`w-full ${
                               selectedBlogs.has(blog.slug)
                                 ? 'bg-purple-600 hover:bg-purple-700'
                                 : 'bg-slate-700 hover:bg-slate-600'
                             } text-white shadow-lg transition-all`}
                           >
                             {selectedBlogs.has(blog.slug) ? (
                               <>
                                 <CheckSquare className="w-4 h-4 mr-2" />
                                 Selected
                               </>
                             ) : (
                               <>
                                 <Square className="w-4 h-4 mr-2" />
                                 Select
                               </>
                             )}
                           </Button>
                         ) : (
                           <Button asChild className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white shadow-lg shadow-purple-500/20 group-hover:shadow-purple-500/30 transition-all">
                             <Link href={`/blogs/${blog.slug}`}>
                               <Eye className="w-4 h-4 mr-2" />
                               Read Full Article
                             </Link>
                           </Button>
                         )}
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

      {/* Confirmation Dialog */}
      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        onClose={closeConfirmDialog}
        onConfirm={executeBulkAction}
        title={confirmDialog.title}
        message={confirmDialog.message}
        confirmText={confirmDialog.action === 'delete' ? 'Delete' : 'Confirm'}
        isLoading={bulkActionLoading}
      />
    </div>
  );
}