'use client';

import { notFound } from "next/navigation";
import { Header } from '@/components/header';
import { useEffect, useState } from 'react';
import { useUser } from '@clerk/nextjs';
import { Button } from "@/components/ui/button";
import { Edit, Eye, Save, X, Monitor, Tablet, Smartphone, Terminal, Copy, Loader2 } from "lucide-react";
import { BlogPreview } from "@/components/blog-preview";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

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
  const [previewSize, setPreviewSize] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [editedCode, setEditedCode] = useState('');
  const [extraPrompt, setExtraPrompt] = useState('');
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [slug, setSlug] = useState<string>('');

  const isAdmin = isLoaded && user?.publicMetadata?.role === 'admin';

  console.log('User loaded:', isLoaded, 'User:', user, 'User metadata:', user?.publicMetadata, 'Is admin:', isAdmin);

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
        setEditedCode(blogData.content);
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

  // Generate improvement prompt for external AI platforms
  const generateImprovementPrompt = () => {
    return `Please improve this React JSX blog component based on the following requirements:

ORIGINAL JSX CODE:
${editedCode}

CRITICAL OUTPUT REQUIREMENTS:
• DO NOT include any React imports (import statements)
• DO NOT create function components or export statements
• DO NOT wrap in React component syntax
• Start directly with the <article> tag
• Return ONLY the inner JSX content that replaces the original code
• Maintain identical HTML structure and className attributes

IMPROVEMENT REQUIREMENTS:
• Keep all className attributes and styling unchanged
• Preserve the article wrapper and all semantic structure
• Only modify text content, examples, and descriptions
• Ensure the component remains fully functional

EXTRA PROMPT: ${extraPrompt || '[Add your specific improvement instructions here]'}

Return ONLY the improved JSX content starting with <article> and ending with </article>. No imports, no functions, no exports.`;
  };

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

  const handleEnhance = async () => {
    if (!extraPrompt.trim()) {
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
        body: JSON.stringify({ jsx: blog.content, prompt: extraPrompt })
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
        setEditedCode(validatedJSX);
        setExtraPrompt("");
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

  const saveBlog = async () => {
    if (!blog || !editedCode.trim()) return;

    setIsSaving(true);
    try {
      const response = await fetch("/api/save-blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jsx: editedCode,
          title: blog.title,
          slug: slug,
          updateExisting: true
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Failed to save");

      setBlog({ ...blog, content: editedCode });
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

  // Edit Preview Modal
  if (editMode && blog) {
    return (
      <div key="edit-mode" className="fixed inset-0 bg-slate-950 z-50 flex flex-col animate-in fade-in duration-200">
        <div className="bg-slate-900 border-b border-white/10 px-6 py-3 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <h2 className="text-white font-semibold flex items-center gap-2">
              <Edit className="w-4 h-4 text-cyan-400" />
              Edit Mode - {blog.title}
            </h2>
            <div className="h-6 w-px bg-white/10" />
            <div className="flex bg-slate-800 rounded-lg p-1">
              {(["desktop", "tablet", "mobile"] as const).map((size) => (
                <button
                  key={size}
                  onClick={() => setPreviewSize(size)}
                  className={cn(
                    "p-2 rounded-md transition-all text-slate-400 hover:text-white",
                    previewSize === size && "bg-slate-700 text-white shadow-sm"
                  )}
                  title={`${size} view`}
                >
                  {size === "desktop" && <Monitor className="w-4 h-4" />}
                  {size === "tablet" && <Tablet className="w-4 h-4" />}
                  {size === "mobile" && <Smartphone className="w-4 h-4" />}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              onClick={() => {
                setEditedCode(blog.content);
                setShowCodeModal(true);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white border-blue-600"
            >
              <Terminal className="w-4 h-4 mr-2" /> View Code
            </Button>
            <Button
              onClick={saveBlog}
              disabled={isSaving}
              className="bg-emerald-600 hover:bg-emerald-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSaving ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Save className="w-4 h-4 mr-2" />
              )}
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
            <Button variant="ghost" onClick={() => setEditMode(false)} className="text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-slate-950/50 p-8 relative">
          {/* Device Frame */}
          <div
            className={cn(
              "mx-auto transition-all duration-300 bg-black shadow-2xl overflow-hidden origin-top",
              previewSize === "mobile" ? "max-w-[375px] rounded-[30px] border-[8px] border-slate-800 min-h-[667px]" :
              previewSize === "tablet" ? "max-w-[768px] rounded-[20px] border-[8px] border-slate-800 min-h-[1024px]" :
              "max-w-7xl rounded-lg border border-slate-800 min-h-screen"
            )}
          >
            <BlogPreview jsx={editedCode} />
          </div>
        </div>

        {/* Code Modal */}
        <AnimatePresence>
          {showCodeModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setShowCodeModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-slate-900 border border-white/10 rounded-xl shadow-2xl w-full max-w-6xl h-[95vh] flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Fixed Header */}
                <div className="flex items-center justify-between p-4 border-b border-white/10 flex-shrink-0">
                  <h3 className="text-white font-semibold flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-cyan-400" />
                    Edit JSX Source
                  </h3>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      onClick={() => {
                        setEditedCode(blog.content);
                        setShowCodeModal(false);
                        showToast("Code reset to original", "info");
                      }}
                      className="bg-orange-600 hover:bg-orange-700 text-white"
                    >
                      Reset
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => {
                        navigator.clipboard.writeText(editedCode);
                        showToast("Code copied to clipboard", "success");
                      }}
                      className="text-slate-400 hover:text-slate-600"
                    >
                      <Copy className="w-4 h-4 mr-2" />
                      Copy
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setShowCodeModal(false)}
                      className="text-slate-400 hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 flex flex-col min-h-0">
                  {/* Improvement Prompt Section - Fixed Height */}
                  <div className="flex-shrink-0 p-4 bg-slate-800/50 border-b border-slate-700/50">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-sm font-medium text-cyan-400">AI Improvement Prompt</h4>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          navigator.clipboard.writeText(generateImprovementPrompt());
                          showToast("Improvement prompt copied to clipboard", "success");
                        }}
                        className="text-slate-400 hover:text-slate-600 text-xs"
                      >
                        <Copy className="w-3 h-3 mr-1" />
                        Copy Prompt
                      </Button>
                    </div>

                    {/* Template Text */}
                    <div className="text-xs text-slate-400 bg-slate-900/50 p-3 rounded border border-slate-600/30 font-mono whitespace-pre-wrap mb-3 max-h-32 overflow-y-auto custom-scrollbar">
{`Please improve this React JSX blog component based on the following requirements:

ORIGINAL JSX CODE: [pasted below]

CRITICAL OUTPUT REQUIREMENTS:
• DO NOT include any React imports (import statements)
• DO NOT create function components or export statements
• DO NOT wrap in React component syntax
• Start directly with the <article> tag
• Return ONLY the inner JSX content that replaces the original code
• Maintain identical HTML structure and className attributes

IMPROVEMENT REQUIREMENTS:
• Keep all className attributes and styling unchanged
• Preserve the article wrapper and all semantic structure
• Only modify text content, examples, and descriptions
• Ensure the component remains fully functional`}
                    </div>

                    {/* Extra Prompt Input */}
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-slate-300">EXTRA PROMPT:</label>
                      <textarea
                        value={extraPrompt}
                        onChange={(e) => setExtraPrompt(e.target.value)}
                        placeholder="Add your specific improvement instructions here..."
                        className="w-full h-20 text-xs text-slate-300 bg-slate-900/50 border border-slate-600/30 rounded px-3 py-2 font-mono resize-none focus:outline-none focus:border-cyan-500/50 placeholder:text-slate-500"
                      />
                      <Button
                        size="sm"
                        onClick={handleEnhance}
                        disabled={isEnhancing}
                        className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700"
                      >
                        {isEnhancing ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                        {isEnhancing ? "Enhancing..." : "Enhance Content"}
                      </Button>
                    </div>
                  </div>

                  {/* Code Editor - Takes all remaining space */}
                  <div className="flex-1 min-h-0">
                    <textarea
                      value={editedCode}
                      onChange={(e) => setEditedCode(e.target.value)}
                      className="w-full h-full p-6 text-sm text-slate-300 font-mono bg-slate-950 border-0 resize-none focus:outline-none custom-scrollbar"
                      spellCheck={false}
                    />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black relative">
      <Header />
      {/* Edit Button for Admins */}
      {isAdmin && (
        <>
          <div className="fixed top-20 right-4 z-50 bg-red-500 text-white p-2 rounded">
            DEBUG: Admin button should be visible
          </div>
          <div className="fixed top-32 right-4 z-50">
            <Button
              onClick={() => setEditMode(true)}
              className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white shadow-lg shadow-purple-500/20"
            >
              <Edit className="w-4 h-4 mr-2" />
              Edit Blog
            </Button>
          </div>
        </>
      )}
      <div dangerouslySetInnerHTML={{ __html: blog.content }} />
    </div>
  );
}