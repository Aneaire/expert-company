'use client';

import { notFound } from "next/navigation";
import { Header } from '@/components/header';
import { useEffect, useState } from 'react';
import { useUser } from '@clerk/nextjs';
import { BlogEditor } from '@/components/blog-editor';
import { Button } from '@/components/ui/button';
import { Terminal } from 'lucide-react';
import { motion } from 'framer-motion';

interface PageProps {
  params: Promise<{ slug: string }>;
}



// Note: Metadata is handled client-side for dynamic content

export default function BlogPage({ params }: PageProps) {
  const { user, isLoaded: isUserLoaded } = useUser();
  const [blog, setBlog] = useState<{ content: string; title: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [showEditor, setShowEditor] = useState(false);
  const [currentSlug, setCurrentSlug] = useState<string>('');

  useEffect(() => {
    async function loadBlog() {
      try {
        const resolvedParams = await params;
        const { slug } = resolvedParams;
        setCurrentSlug(slug);

        console.log('Loading blog with slug:', slug);

        const response = await fetch(`/api/blogs/${slug}`);
        if (!response.ok) {
          if (response.status === 404) {
            setError(true);
            return;
          }
          throw new Error('Failed to load blog');
        }

        const blogData = await response.json();
        setBlog(blogData);
      } catch (err) {
        console.error("Error loading blog:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    loadBlog();
  }, [params]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-slate-400">Loading blog...</p>
        </div>
      </div>
    );
  }

  if (error || !blog) {
    notFound();
  }

  // Check if user is admin
  const isAdmin = isUserLoaded && user && user.publicMetadata?.role === 'admin';

  const handleContentUpdated = (newContent: string) => {
    setBlog(prev => prev ? { ...prev, content: newContent } : null);
  };

  return (
    <div className="min-h-screen bg-black">
      <Header />
      <div dangerouslySetInnerHTML={{ __html: blog.content }} />

      {/* Admin Edit Button */}
      {isAdmin && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="fixed top-24 right-6 z-50"
        >
          <Button
            onClick={() => setShowEditor(true)}
            className="bg-green-700 hover:bg-green-800 text-white shadow-lg shadow-green-500/25 p-4 rounded-full border-2 border-white/30 hover:scale-110 transition-transform"
            size="icon"
            title="Edit Blog Content (Admin Only)"
          >
            <Terminal className="w-6 h-6" />
          </Button>
        </motion.div>
      )}

      {/* Blog Editor Modal */}
      {isAdmin && blog && (
        <BlogEditor
          isOpen={showEditor}
          onClose={() => setShowEditor(false)}
          htmlContent={blog.content}
          blogSlug={currentSlug}
          blogTitle={blog.title}
          onContentUpdated={handleContentUpdated}
        />
      )}
    </div>
  );
}