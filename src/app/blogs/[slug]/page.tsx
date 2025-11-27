'use client';

import { notFound } from "next/navigation";
import { Header } from '@/components/header';
import { useEffect, useState } from 'react';
import { useUser } from '@clerk/nextjs';
import { Button } from "@/components/ui/button";
import { Edit } from "lucide-react";
import { BlogEditorModal } from "@/components/blog-editor-modal";
import { toast } from "sonner";

interface PageProps {
  params: Promise<{ slug: string }>;
}



// Note: Metadata is handled client-side for dynamic content

export default function BlogPage({ params }: PageProps) {
  const { user, isLoaded } = useUser();
  const [blog, setBlog] = useState<{ content: string; title: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [slug, setSlug] = useState<string>('');

  const isAdmin = isLoaded && user?.publicMetadata?.role === 'admin';

  useEffect(() => {
    async function loadBlog() {
      try {
        const resolvedParams = await params;
        const { slug } = resolvedParams;
        setSlug(slug);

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



  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    switch (type) {
      case 'success':
        toast.success(message);
        break;
      case 'error':
        toast.error(message);
        break;
      case 'info':
      default:
        toast.info(message);
        break;
    }
  };

  const handleEnhance = async (prompt: string) => {
    if (!prompt.trim()) {
      showToast("Please enter an enhancement prompt", "error");
      return;
    }

    if (!blog) {
      showToast("No blog content to enhance", "error");
      return;
    }

    setIsEnhancing(true);
    try {
      const response = await fetch('/api/enhance-blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jsx: blog.content, prompt })
      });

      const data = await response.json();
      console.log("Enhance API response:", { hasJSX: !!data.jsx, jsxLength: data.jsx?.length, error: data.error });

      if (!response.ok) {
        throw new Error(data.error || "Failed to enhance content");
      }

      if (!data.jsx) {
        throw new Error("No enhanced content received");
      }

      console.log("Original JSX preview (first 200 chars):", blog.content.substring(0, 200));
      console.log("Enhanced JSX preview (first 200 chars):", data.jsx.substring(0, 200));

      // Validate the enhanced JSX before setting it
      const validatedJSX = validateEnhancedJSX(data.jsx);
      console.log("Validated JSX length:", validatedJSX.length, "Original response length:", data.jsx.length);

      // Check if the content actually changed
      if (validatedJSX === blog.content) {
        showToast("Content was not modified. Try a more specific enhancement request.", "info");
      } else {
        console.log("Updating blog content - Original length:", blog.content.length, "Enhanced length:", validatedJSX.length);
        console.log("First 300 chars of enhanced content:", validatedJSX.substring(0, 300));

        setBlog({ ...blog, content: validatedJSX });
        showToast("Content enhanced successfully!", "success");
      }
    } catch (error) {
      console.error("Enhancement error:", error);
      showToast(error instanceof Error ? error.message : "Enhancement failed. Please try again.", "error");
    } finally {
      setIsEnhancing(false);
    }
  };

  // JSX validation function for enhanced content
  const validateEnhancedJSX = (enhancedJSX: string): string => {
    try {
      // Basic validation - check for common issues
      let validated = enhancedJSX.trim();

      // Remove any dangerous content
      validated = validated.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');
      validated = validated.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '');

      // Clean up extra whitespace but preserve JSX structure
      validated = validated.replace(/[ \t]+/g, ' '); // Replace multiple spaces/tabs with single space
      validated = validated.replace(/\n\s+/g, '\n'); // Clean up indentation

      // Basic structure check - ensure we have reasonable content
      if (validated.length < 100) {
        console.warn('Enhanced JSX validation: Content too short');
        return blog?.content || validated; // Return original
      }

      // Check for severely broken structure
      const openBraces = (validated.match(/\{/g) || []).length;
      const closeBraces = (validated.match(/\}/g) || []).length;

      if (Math.abs(openBraces - closeBraces) > 10) {
        console.warn('Enhanced JSX validation: Major JSX structure issues');
        return blog?.content || validated; // Return original
      }

      return validated;
    } catch (error) {
      console.error('JSX validation error:', error);
      return blog?.content || enhancedJSX; // Return original on error
    }
  };

  const saveBlog = async (editedJsx?: string) => {
    const contentToSave = editedJsx || blog?.content || '';
    if (!blog || !contentToSave.trim()) return;

    setIsSaving(true);
    try {
      const response = await fetch("/api/save-blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jsx: contentToSave,
          title: blog.title,
          slug: slug,
          updateExisting: true
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Failed to save");

      setBlog({ ...blog, content: contentToSave });
      showToast(`Blog updated: "${blog.title}"`, "success");
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Failed to save blog", "error");
    } finally {
      setIsSaving(false);
    }
  };

  if (error || !blog) {
    notFound();
  }

  // Edit Modal Component
  <BlogEditorModal
    isOpen={editMode && !!blog}
    onClose={() => setEditMode(false)}
    jsx={blog?.content || ''}
    title={blog?.title || 'Blog'}
    onSave={saveBlog}
    isSaving={isSaving}
    isSaved={false}
    onEnhance={handleEnhance}
    isEnhancing={isEnhancing}
    mode="edit"
  />

  return (
    <div className="min-h-screen bg-black relative">
      <Header />
      {/* Edit Button for Admins */}
      {isAdmin && (
        <div className="fixed top-20 right-4 z-50">
          <Button
            onClick={() => setEditMode(true)}
            className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white shadow-lg shadow-purple-500/20"
          >
            <Edit className="w-4 h-4 mr-2" />
            Edit Blog
          </Button>
        </div>
      )}
      <div dangerouslySetInnerHTML={{ __html: blog.content }} />

      {/* Edit Modal Component */}
      <BlogEditorModal
        isOpen={editMode && !!blog}
        onClose={() => setEditMode(false)}
        jsx={blog?.content || ''}
        title={blog?.title || 'Blog'}
        onSave={saveBlog}
        isSaving={isSaving}
        isSaved={false}
        onEnhance={handleEnhance}
        isEnhancing={isEnhancing}
        mode="edit"
      />
    </div>
  );
}