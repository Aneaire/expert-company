"use client";

import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useState, useEffect, useMemo } from "react";
import { Search, Calendar, User, Eye, Plus, CheckSquare, Square, Archive, Trash2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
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
  }>({ isOpen: false, action: null, title: '', message: '' });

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
      if (!isAdmin && blog.archived) return false;
      return blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
             blog.slug.toLowerCase().includes(searchTerm.toLowerCase());
    });
  }, [blogs, searchTerm, isAdmin]);

  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(dateString));
  };

  const handleSelectBlog = (slug: string) => {
    const newSelected = new Set(selectedBlogs);
    if (newSelected.has(slug)) newSelected.delete(slug);
    else newSelected.add(slug);
    setSelectedBlogs(newSelected);
  };

  const handleSelectAll = () => {
    if (selectedBlogs.size === filteredBlogs.length) setSelectedBlogs(new Set());
    else setSelectedBlogs(new Set(filteredBlogs.map(blog => blog.slug)));
  };

  const handleBulkAction = (action: 'archive' | 'unarchive' | 'delete') => {
    if (selectedBlogs.size === 0) return;
    const title = action === 'delete' ? 'Delete Blogs' : action === 'archive' ? 'Archive Blogs' : 'Unarchive Blogs';
    const message = action === 'delete'
      ? `Are you sure you want to delete ${selectedBlogs.size} blog(s)? This action cannot be undone.`
      : action === 'archive'
      ? `Are you sure you want to archive ${selectedBlogs.size} blog(s)? They will be hidden from public view.`
      : `Are you sure you want to unarchive ${selectedBlogs.size} blog(s)? They will become visible to the public.`;
    setConfirmDialog({ isOpen: true, action, title, message });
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
        body: JSON.stringify({ slugs: Array.from(selectedBlogs), action: action === 'delete' ? undefined : action }),
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || `Failed to ${action} blogs`);
      }
      const blogsResponse = await fetch('/api/blogs');
      const updatedBlogs = await blogsResponse.json();
      setBlogs(updatedBlogs);
      setSelectedBlogs(new Set());
      toast.success(`${selectedBlogs.size} blog(s) ${action}d successfully`);
    } catch (error) {
      console.error(`Error ${action}ing blogs:`, error);
      toast.error(`Failed to ${action} blogs. Please try again.`);
    } finally {
      setBulkActionLoading(false);
    }
  };

  const closeConfirmDialog = () => setConfirmDialog({ isOpen: false, action: null, title: '', message: '' });
  const exitSelectionMode = () => { setSelectionMode(false); setSelectedBlogs(new Set()); };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-brand border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground text-sm">Loading blogs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="pt-28 sm:pt-32 lg:pt-36 pb-16 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">Insights</p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                Expert Insights &amp; Business Growth
              </h1>
            </div>
            <p className="text-muted-foreground text-lg max-w-sm">
              Curated articles on digital marketing, business transformation, and growth strategy.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Search + Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col md:flex-row gap-4 mb-12 items-center justify-between"
          >
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                type="text"
                placeholder="Search blogs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-brand focus:ring-brand"
                disabled={selectionMode}
              />
            </div>
            <div className="flex gap-3 flex-wrap">
              {selectionMode ? (
                <>
                  <button
                    onClick={handleSelectAll}
                    className="inline-flex items-center gap-2 px-4 py-2 border border-border text-foreground hover:bg-surface text-sm font-medium transition-colors duration-[var(--duration-fast)]"
                  >
                    {selectedBlogs.size === filteredBlogs.length ? <CheckSquare className="w-4 h-4" /> : <Square className="w-4 h-4" />}
                    {selectedBlogs.size === filteredBlogs.length ? 'Deselect All' : 'Select All'}
                  </button>
                  <button
                    onClick={() => handleBulkAction('archive')}
                    disabled={selectedBlogs.size === 0 || bulkActionLoading}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-brand hover:bg-brand-hover text-primary-foreground text-sm font-medium transition-colors duration-[var(--duration-fast)] disabled:opacity-50"
                  >
                    <Archive className="w-4 h-4" />
                    Archive ({selectedBlogs.size})
                  </button>
                  {selectedBlogs.size > 0 && blogs.some(blog => selectedBlogs.has(blog.slug) && blog.archived) && (
                    <button
                      onClick={() => handleBulkAction('unarchive')}
                      disabled={bulkActionLoading}
                      className="inline-flex items-center gap-2 px-4 py-2 border border-border text-foreground hover:bg-surface text-sm font-medium transition-colors duration-[var(--duration-fast)] disabled:opacity-50"
                    >
                      <Archive className="w-4 h-4" />
                      Unarchive ({Array.from(selectedBlogs).filter(slug => blogs.find(b => b.slug === slug)?.archived).length})
                    </button>
                  )}
                  <button
                    onClick={() => handleBulkAction('delete')}
                    disabled={selectedBlogs.size === 0 || bulkActionLoading}
                    className="inline-flex items-center gap-2 px-4 py-2 border border-brand/40 text-brand hover:bg-brand/10 text-sm font-medium transition-colors duration-[var(--duration-fast)] disabled:opacity-50"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete ({selectedBlogs.size})
                  </button>
                  <button
                    onClick={exitSelectionMode}
                    className="inline-flex items-center gap-2 px-4 py-2 border border-border text-muted-foreground hover:text-foreground hover:bg-surface text-sm font-medium transition-colors duration-[var(--duration-fast)]"
                  >
                    <X className="w-4 h-4" />
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  {isAdmin && (
                    <button
                      onClick={() => setSelectionMode(true)}
                      className="inline-flex items-center gap-2 px-4 py-2 border border-border text-foreground hover:bg-surface text-sm font-medium transition-colors duration-[var(--duration-fast)]"
                    >
                      <CheckSquare className="w-4 h-4" />
                      Select Blogs
                    </button>
                  )}
                  {isAdmin && (
                    <Link
                      href="/admin/generate-blogs"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-brand hover:bg-brand-hover text-primary-foreground text-sm font-semibold transition-colors duration-[var(--duration-fast)]"
                    >
                      <Plus className="w-4 h-4" />
                      Create New Blog
                    </Link>
                  )}
                </>
              )}
            </div>
          </motion.div>

          {/* Blog Grid */}
          <AnimatePresence mode="wait">
            {filteredBlogs.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="border border-border p-16 text-center"
              >
                <h3 className="font-display text-2xl font-bold text-foreground mb-3">
                  {searchTerm ? "No blogs found" : "No blogs yet"}
                </h3>
                <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                  {searchTerm
                    ? "Try adjusting your search terms or clear the search to see all blogs."
                    : "Start creating amazing blog posts with our AI-powered generation tool."
                  }
                </p>
                <Link
                  href="/admin/generate-blogs"
                  className="inline-flex items-center gap-2 bg-brand hover:bg-brand-hover text-primary-foreground px-6 py-3 font-semibold transition-colors duration-[var(--duration-fast)]"
                >
                  {searchTerm ? "Browse All Blogs" : "Generate Your First Blog"}
                </Link>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border"
              >
                {filteredBlogs.map((blog, index) => (
                  <motion.div
                    key={blog.slug}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <div
                      className={`bg-background p-8 h-full flex flex-col ${
                        selectedBlogs.has(blog.slug) ? 'ring-2 ring-inset ring-brand' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        {selectionMode && (
                          <button
                            onClick={() => handleSelectBlog(blog.slug)}
                            className="flex items-center justify-center w-5 h-5 border border-border bg-background hover:bg-surface transition-colors mr-2 flex-shrink-0"
                          >
                            {selectedBlogs.has(blog.slug) && (
                              <CheckSquare className="w-4 h-4 text-brand" />
                            )}
                          </button>
                        )}
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Calendar className="w-3 h-3" />
                          {formatDate(blog.createdAt)}
                        </div>
                        <div className="flex gap-2">
                          {blog.archived && isAdmin && (
                            <span className="text-xs text-brand border border-brand/30 px-2 py-0.5">Archived</span>
                          )}
                          {blog.readingTime && (
                            <span className="text-xs text-muted-foreground border border-border px-2 py-0.5">
                              {blog.readingTime} min read
                            </span>
                          )}
                        </div>
                      </div>

                      <h2 className="font-display text-lg font-bold text-foreground mb-3 line-clamp-3 leading-tight flex-1">
                        {blog.title}
                      </h2>
                      <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-6">
                        {blog.description}
                      </p>

                      {blog.author && (
                        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-6">
                          <User className="w-3.5 h-3.5" />
                          {blog.author}
                        </div>
                      )}

                      {selectionMode ? (
                        <button
                          onClick={() => handleSelectBlog(blog.slug)}
                          className={`w-full py-3 text-sm font-semibold transition-colors duration-[var(--duration-fast)] ${
                            selectedBlogs.has(blog.slug)
                              ? 'bg-brand text-primary-foreground'
                              : 'border border-border text-foreground hover:bg-surface'
                          }`}
                        >
                          {selectedBlogs.has(blog.slug) ? (
                            <span className="flex items-center justify-center gap-2"><CheckSquare className="w-4 h-4" /> Selected</span>
                          ) : (
                            <span className="flex items-center justify-center gap-2"><Square className="w-4 h-4" /> Select</span>
                          )}
                        </button>
                      ) : (
                        <Link
                          href={`/blogs/${blog.slug}`}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-hover transition-colors duration-[var(--duration-fast)] group"
                        >
                          <Eye className="w-4 h-4" />
                          Read Full Article
                        </Link>
                      )}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer CTA — admin only */}
          {filteredBlogs.length > 0 && isAdmin && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-16 border border-border p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6"
            >
              <div>
                <h3 className="font-display text-xl font-bold text-foreground mb-1">Ready to Create More Content?</h3>
                <p className="text-muted-foreground text-sm">
                  Create engaging, professional content with our AI-powered generation tool.
                </p>
              </div>
              <Link
                href="/admin/generate-blogs"
                className="inline-flex items-center gap-2 bg-brand hover:bg-brand-hover text-primary-foreground px-6 py-3 font-semibold transition-colors duration-[var(--duration-fast)] flex-shrink-0"
              >
                <Plus className="w-4 h-4" />
                Generate New Blog
              </Link>
            </motion.div>
          )}
        </div>
      </section>

      <Footer />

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
