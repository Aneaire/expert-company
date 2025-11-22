'use client';

import { notFound } from "next/navigation";
import { Header } from '@/components/header';
import { useEffect, useState } from 'react';

interface PageProps {
  params: Promise<{ slug: string }>;
}



// Note: Metadata is handled client-side for dynamic content

export default function BlogPage({ params }: PageProps) {
  const [blog, setBlog] = useState<{ content: string; title: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadBlog() {
      try {
        const resolvedParams = await params;
        const { slug } = resolvedParams;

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

  return (
    <div className="min-h-screen bg-black">
      <Header />
      <div dangerouslySetInnerHTML={{ __html: blog.content }} />
    </div>
  );
}