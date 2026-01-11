"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Loader2, Wand2, Eye, Save, X, Monitor, Tablet, Smartphone,
   Users, Sparkles, Image as ImageIcon, Upload, Trash2,
      Check, Copy, Terminal, Lightbulb, Search, Tag, Target, ChevronDown, Bot, Pencil
} from "lucide-react";
import { BlogPreview } from "@/components/blog-preview";
import { BlogEditorModal } from "@/components/blog-editor-modal";
import { AuthorManager, Author } from "@/components/author-card";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';

// Cache management
const CACHE_KEY = 'blog-generator-cache';
const CACHE_EXPIRY = 5 * 60 * 60 * 1000; // 5 hours

interface CacheData {
  topic: string;
  jsx: string;
  title?: string;
  description?: string;
  timestamp: number;
}

const getCachedData = (): CacheData | null => {
  if (typeof window === 'undefined') return null;
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (!cached) return null;
    const data: CacheData = JSON.parse(cached);
    if (Date.now() - data.timestamp > CACHE_EXPIRY) {
      localStorage.removeItem(CACHE_KEY);
      return null;
    }
    return data;
  } catch {
    return null;
  }
};

const setCachedData = (topic: string, jsx: string, title?: string, description?: string) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({
      topic,
      jsx,
      title,
      description,
      timestamp: Date.now()
    }));
  } catch {
    // Ignore cache errors
  }
};

// Quick ideas for topics
const QUICK_IDEAS = [
  "The Future of AI in Web Development",
  "React 19: What's New?",
  "Mastering Tailwind CSS v4",
  "SEO Strategies for 2025",
  "Building Scalable SaaS Applications",
  "The Rise of Edge Computing"
];



export default function GenerateBlogsPage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();

  // ALL hooks must be called at the top level, before any conditional returns
  const [topic, setTopic] = useState("");
  const [generatedJSX, setGeneratedJSX] = useState("");
  const [generatedTitle, setGeneratedTitle] = useState("");
  const [generatedDescription, setGeneratedDescription] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
   const [previewSize, setPreviewSize] = useState<"desktop" | "tablet" | "mobile">("desktop");
   const [selectedAuthor, setSelectedAuthor] = useState<Author | undefined>();
   const [authors, setAuthors] = useState<Author[]>([]);
   const [activeTab, setActiveTab] = useState<"generate" | "authors" | "photos">("generate");
   const [enhancePrompt, setEnhancePrompt] = useState("");
   const [isEnhancing, setIsEnhancing] = useState(false);
   const [selectedImage, setSelectedImage] = useState<string>("");
   const [images, setImages] = useState<string[]>([]);
   const [blogImages, setBlogImages] = useState<string[]>([]);
   const [imageDialogOpen, setImageDialogOpen] = useState(false);
   const [dialogTab, setDialogTab] = useState<'blog' | 'general'>('blog');
   const [extraPrompt, setExtraPrompt] = useState('');
   const [isSaved, setIsSaved] = useState(false);
   const [isSaving, setIsSaving] = useState(false);
   const [showCodeModal, setShowCodeModal] = useState(false);
   const [editedCode, setEditedCode] = useState('');
   const [showEnhanceInput, setShowEnhanceInput] = useState(false);
  // SEO Fields
    const [focusKeyword, setFocusKeyword] = useState("");
    const [secondaryKeywords, setSecondaryKeywords] = useState("");
    const [searchIntent, setSearchIntent] = useState<'informational' | 'transactional' | 'navigational' | 'commercial'>('informational');
    const [category, setCategory] = useState("");
    const [showSeoFields, setShowSeoFields] = useState(false);
    const [generatedSeoData, setGeneratedSeoData] = useState<{focusKeyword?: string; keywords?: string; category?: string} | null>(null);
    const [generationMode, setGenerationMode] = useState<'manual' | 'auto'>('manual');
    const [isGeneratingTopic, setIsGeneratingTopic] = useState(false);

  // Toast Helper using Sonner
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

  // Cache management for unsaved blogs
  const CACHE_KEY = 'unsaved-blog-draft';

  const saveToCache = (data: {
    topic: string;
    generatedJSX: string;
    generatedTitle: string;
    generatedDescription: string;
    selectedImage: string;
    selectedAuthor?: Author;
  }) => {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(data));
    } catch (error) {
      console.warn('Failed to save blog draft to cache:', error);
    }
  };

  const loadFromCache = () => {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      return cached ? JSON.parse(cached) : null;
    } catch (error) {
      console.warn('Failed to load blog draft from cache:', error);
      return null;
    }
  };

  const clearCache = () => {
    try {
      localStorage.removeItem(CACHE_KEY);
    } catch (error) {
      console.warn('Failed to clear blog draft cache:', error);
    }
  };



  const [previewKey, setPreviewKey] = useState(Date.now());

  // Load cached draft on component mount
  useEffect(() => {
    const cachedDraft = loadFromCache();
    if (cachedDraft) {
      setTopic(cachedDraft.topic || '');
      setGeneratedJSX(cachedDraft.generatedJSX || '');
      setGeneratedTitle(cachedDraft.generatedTitle || '');
      setGeneratedDescription(cachedDraft.generatedDescription || '');
      setSelectedImage(cachedDraft.selectedImage || '');
      if (cachedDraft.selectedAuthor) {
        setSelectedAuthor(cachedDraft.selectedAuthor);
      }
      // Show toast after a brief delay to ensure component is fully mounted
      const timer = setTimeout(() => {
        showToast("Restored unsaved blog draft", "info");
      }, 100);
      return () => clearTimeout(timer);
    }
  }, []);

  // Save to cache whenever blog content changes
  useEffect(() => {
    if (generatedJSX || generatedTitle || topic) {
      saveToCache({
        topic,
        generatedJSX,
        generatedTitle,
        generatedDescription,
        selectedImage,
        selectedAuthor
      });
    }
  }, [generatedJSX, generatedTitle, generatedDescription, topic, selectedImage, selectedAuthor]);

  // Simple JSX formatter for better readability
  const formatJSX = (jsx: string): string => {
    try {
      let formatted = jsx;
      let indentLevel = 0;
      const indentSize = 2;

      // Add line breaks before opening tags
      formatted = formatted.replace(/<([a-zA-Z][a-zA-Z0-9]*)/g, '\n$&');

      // Add line breaks before closing tags
      formatted = formatted.replace(/<\/([a-zA-Z][a-zA-Z0-9]*)>/g, '\n$&');

      // Add line breaks after self-closing tags
      formatted = formatted.replace(/\/>/g, '$&\n');

      // Split into lines and indent
      const lines = formatted.split('\n').filter(line => line.trim());

      const indentedLines = lines.map((line, index) => {
        const trimmed = line.trim();
        if (!trimmed) return '';

        // Decrease indent for closing tags
        if (trimmed.startsWith('</')) {
          indentLevel = Math.max(0, indentLevel - 1);
        }

        const indented = ' '.repeat(indentLevel * indentSize) + trimmed;

        // Increase indent for opening tags (but not self-closing)
        if (trimmed.startsWith('<') && !trimmed.endsWith('/>') && !trimmed.startsWith('</')) {
          indentLevel++;
        }

        return indented;
      });

      return indentedLines.join('\n');
    } catch (error) {
      console.warn('JSX formatting failed, returning original:', error);
      return jsx;
    }
  };

  // Data Fetching Functions - must be defined before useEffect calls
  const loadAuthors = async () => {
    try {
      const response = await fetch('/api/authors');
      if (response.ok) setAuthors(await response.json());
    } catch {
      showToast("Error loading authors", "error");
    }
  };

  const loadImages = async () => {
    try {
      const response = await fetch('/api/images');
      if (response.ok) {
        const allImages = await response.json();
        // Separate blog images from general images
        const blogImg = allImages.filter((img: string) => img.includes('/blog/'));
        const generalImg = allImages.filter((img: string) => !img.includes('/blog/'));
        setImages(generalImg);
        setBlogImages(blogImg);
      }
    } catch {
      showToast('Error loading images', 'error');
    }
  };

  // Check admin access - must be before conditional returns
  useEffect(() => {
    if (isLoaded && (!user || user.publicMetadata?.role !== 'admin')) {
      router.push('/auth');
    }
  }, [user, isLoaded, router]);

  // Initial Load
  useEffect(() => {
    const cached = getCachedData();
    if (cached) {
      setTopic(cached.topic);
      setGeneratedJSX(cached.jsx);
      if (cached.title) setGeneratedTitle(cached.title);
      if (cached.description) setGeneratedDescription(cached.description);
    }
    loadAuthors();
    loadImages(); // Also load images for featured image dropdown
  }, []);

  // Tab Switch Effects
  useEffect(() => {
    if (activeTab === "photos") loadImages();
    if (activeTab === "generate") {
      loadAuthors();
      loadImages(); // Also load images for featured image dropdown
    }
  }, [activeTab]);

  // Auto-cache
  useEffect(() => {
    if (generatedJSX && topic) {
      setCachedData(topic, generatedJSX, generatedTitle, generatedDescription);
    }
  }, [generatedJSX, topic, generatedTitle, generatedDescription]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'i') {
        e.preventDefault();
        setImageDialogOpen(true);
      }
      if (e.key === 'Escape' && imageDialogOpen) {
        setImageDialogOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [imageDialogOpen]);

  // Show loading while checking authentication
  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-slate-400">Checking permissions...</p>
        </div>
      </div>
    );
  }

  // Don't render anything if not admin
  if (!user || user.publicMetadata?.role !== 'admin') {
    return null;
  }







  // Image Handlers
  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>, folder: 'general' | 'blog' = 'general') => {
    const file = event.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);
    formData.append('folder', folder);

    try {
      const response = await fetch('/api/upload-image', { method: 'POST', body: formData });
      if (response.ok) {
        const result = await response.json();
        if (folder === 'blog') {
          setBlogImages(prev => [...prev, result.url]);
        } else {
          setImages(prev => [...prev, result.url]);
        }
        showToast('Image uploaded successfully!', 'success');
      } else {
        const error = await response.json();
        showToast(error.error || 'Upload failed', 'error');
      }
    } catch {
      showToast('Failed to upload image', 'error');
    }
    event.target.value = '';
  };

  const handleDeleteImage = async (imageName: string, folder: 'general' | 'blog' = 'general') => {
    if (!confirm('Are you sure you want to delete this image?')) return;
    try {
      const response = await fetch(`/api/images/${imageName}`, { method: 'DELETE' });
      if (response.ok) {
        if (folder === 'blog') {
          setBlogImages(prev => prev.filter(img => img !== imageName));
        } else {
          setImages(prev => prev.filter(img => img !== imageName));
        }
        if (selectedImage === imageName) setSelectedImage('');
        showToast('Image deleted', 'success');
      } else {
        showToast('Failed to delete image', 'error');
      }
    } catch {
      showToast('Error deleting image', 'error');
    }
  };

  // Generate Topic Handler (Auto Mode)
  const generateBlogTopic = async () => {
    setIsGeneratingTopic(true);
    try {
      const response = await fetch('/api/generate-blog-topic', { method: 'POST' });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to generate topic');

      setTopic(data.topic);
      setFocusKeyword(data.focusKeyword || '');
      setSecondaryKeywords(data.secondaryKeywords || '');
      setSearchIntent(data.searchIntent || 'informational');
      setCategory(data.category || '');

      const message = data.service
        ? `AI suggested: "${data.topic}" based on ${data.service} (${data.framework})`
        : `AI suggested topic: "${data.topic}"`;
      showToast(message, 'success');
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Unknown error', 'error');
    } finally {
      setIsGeneratingTopic(false);
    }
  };

  // Generation Handlers
  const generateBlog = async () => {
    setIsGenerating(true);
    try {
      const response = await fetch("/api/generate-blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          topic, 
          author: selectedAuthor, 
          image: selectedImage,
          focusKeyword: focusKeyword || undefined,
          secondaryKeywords: secondaryKeywords || undefined,
          searchIntent: searchIntent || 'informational',
          category: category || undefined,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Failed to generate");

      setGeneratedJSX(data.jsx);
      setGeneratedTitle(data.title || topic);
      setGeneratedDescription(data.description || `AI-generated blog post about ${topic}`);
      
      // Store SEO data from AI response
      if (data.seo) {
        setGeneratedSeoData(data.seo);
        // Update fields with AI-generated data if not already set
        if (!focusKeyword && data.seo.focusKeyword) setFocusKeyword(data.seo.focusKeyword);
        if (!secondaryKeywords && data.seo.keywords) setSecondaryKeywords(data.seo.keywords);
        if (!category && data.seo.category) setCategory(data.seo.category);
      }
      
      setIsSaved(false);
      showToast("Blog generated successfully!", "success");
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Unknown error", "error");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleEnhance = async () => {
    if (!enhancePrompt.trim()) {
      showToast("Please enter an enhancement prompt", "error");
      return;
    }

    if (!generatedJSX) {
      showToast("Please generate a blog first before enhancing", "error");
      return;
    }

    setIsEnhancing(true);
    try {
      const response = await fetch('/api/enhance-blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jsx: generatedJSX, prompt: enhancePrompt, image: selectedImage })
      });

      const data = await response.json();
      console.log("Enhance API response:", { hasJSX: !!data.jsx, jsxLength: data.jsx?.length, error: data.error });

      if (!response.ok) {
        throw new Error(data.error || "Failed to enhance content");
      }

      if (!data.jsx) {
        throw new Error("No enhanced content received");
      }

      console.log("Original JSX preview (first 200 chars):", generatedJSX.substring(0, 200));
      console.log("Enhanced JSX preview (first 200 chars):", data.jsx.substring(0, 200));

      // Validate the enhanced JSX before setting it
      const validatedJSX = validateEnhancedJSX(data.jsx);
      console.log("Validated JSX length:", validatedJSX.length, "Original response length:", data.jsx.length);

      // Check if the content actually changed
      if (validatedJSX === generatedJSX) {
        showToast("Content was not modified. Try a more specific enhancement request.", "info");
      } else {
        console.log("Updating JSX - Original length:", generatedJSX.length, "Enhanced length:", validatedJSX.length);
        console.log("First 300 chars of enhanced content:", validatedJSX.substring(0, 300));

        // Force preview modal to close and reopen if it's currently open
        const wasPreviewOpen = previewMode;
        if (wasPreviewOpen) {
          setPreviewMode(false);
          // Reopen after a brief delay to ensure clean re-render
          setTimeout(() => {
            setGeneratedJSX(validatedJSX);
            setPreviewKey(Date.now());
            setPreviewMode(true);
          }, 100);
        } else {
          setGeneratedJSX(validatedJSX);
          setPreviewKey(Date.now());
        }

        setEnhancePrompt("");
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
        return generatedJSX; // Return original
      }

      // Check for severely broken structure
      const openBraces = (validated.match(/\{/g) || []).length;
      const closeBraces = (validated.match(/\}/g) || []).length;

      if (Math.abs(openBraces - closeBraces) > 10) {
        console.warn('Enhanced JSX validation: Major JSX structure issues');
        return generatedJSX; // Return original
      }

      return validated;
    } catch (error) {
      console.error('JSX validation error:', error);
      return generatedJSX; // Return original on error
    }
  };

  const saveBlog = async () => {
    if (!generatedJSX.trim()) return;

    if (isSaved) {
      showToast("Blog already saved", "info");
      return;
    }

    setIsSaving(true);
    try {
      const response = await fetch("/api/save-blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jsx: generatedJSX,
          title: generatedTitle,
          description: generatedDescription,
          topic,
          author: selectedAuthor,
          image: selectedImage,
          // SEO fields
          focusKeyword: focusKeyword || generatedSeoData?.focusKeyword || undefined,
          keywords: secondaryKeywords || generatedSeoData?.keywords || undefined,
          category: category || generatedSeoData?.category || undefined,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Failed to save");

       setIsSaved(true);
       clearCache(); // Clear the cached draft since it's now saved
       showToast(`Blog saved: "${generatedTitle}"`, "success");
    } catch {
      showToast('Failed to save blog', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  // Generate improvement prompt for external AI platforms
  const generateImprovementPrompt = () => {
    return `Please improve this React JSX blog component based on the following requirements:

ORIGINAL JSX CODE:
${generatedJSX}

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

EXTRA PROMPT: ${extraPrompt}

Return ONLY the improved JSX code, no explanations or markdown formatting.`;
  };

  // Preview Modal Component
  <BlogEditorModal
    isOpen={false}
    onClose={() => setPreviewMode(false)}
    jsx={generatedJSX}
    title={generatedTitle || "Generated Blog"}
    description={generatedDescription}
    onSave={saveBlog}
    isSaving={isSaving}
    isSaved={isSaved}
    onEnhance={handleEnhance}
    isEnhancing={isEnhancing}
    mode="preview"
    generateImprovementPrompt={generateImprovementPrompt}
  />

// Custom Preview Mode
if (previewMode && generatedJSX) {
  return (
    <div key={previewKey} className="fixed inset-0 bg-slate-950 z-50 flex flex-col animate-in fade-in duration-200">
      <div className="bg-slate-900 border-b border-white/10 px-6 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <h2 className="text-white font-semibold flex items-center gap-2">
            <Eye className="w-4 h-4 text-cyan-400" />
            Preview Mode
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
              setEditedCode(formatJSX(generatedJSX));
              setShowCodeModal(true);
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white border-blue-600"
          >
            <Terminal className="w-4 h-4 mr-2" /> View Code
          </Button>
          <Button
            onClick={saveBlog}
            disabled={isSaving || isSaved}
            className="bg-emerald-600 hover:bg-emerald-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSaving ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Save className="w-4 h-4 mr-2" />
            )}
            {isSaving ? "Saving..." : isSaved ? "Saved" : "Save"}
          </Button>
          <Button variant="ghost" onClick={() => setPreviewMode(false)} className="text-slate-400 hover:text-white">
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
          {/* SEO Metadata Preview */}
          {(generatedTitle || generatedDescription) && (
            <div className="p-6">
              <div className="max-w-4xl mx-auto">
                <div className="bg-gradient-to-r from-slate-900/95 to-slate-800/95 backdrop-blur-sm rounded-xl border border-slate-700/50 shadow-2xl p-6 mb-6">
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-purple-400" />
                    Generated SEO Metadata
                  </h3>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {generatedTitle && (
                      <div className="bg-slate-800/60 backdrop-blur-sm rounded-lg p-4 border border-purple-500/30 shadow-lg">
                        <div className="text-sm font-medium text-purple-300 mb-2 flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                          Title ({generatedTitle.length} chars)
                        </div>
                        <div className="text-white font-medium leading-tight text-lg">{generatedTitle}</div>
                      </div>
                    )}
                    {generatedDescription && (
                      <div className="bg-slate-800/60 backdrop-blur-sm rounded-lg p-4 border border-cyan-500/30 shadow-lg">
                        <div className="text-sm font-medium text-cyan-300 mb-2 flex items-center gap-2">
                          <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                          Description ({generatedDescription.length} chars)
                        </div>
                        <div className="text-slate-200 leading-relaxed">{generatedDescription}</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
          <BlogPreview key={previewKey} jsx={generatedJSX} />
        </div>
      </div>

      {/* Floating Enhance Button */}
      <div className="absolute bottom-6 right-6">
        <AnimatePresence>
          {showEnhanceInput ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-slate-900/95 border border-white/10 p-4 rounded-2xl shadow-2xl w-96 backdrop-blur-xl"
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-sm font-medium text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  AI Enhancement
                </h3>
                <button onClick={() => setShowEnhanceInput(false)} className="text-slate-400 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <Input
                value={enhancePrompt}
                onChange={(e) => setEnhancePrompt(e.target.value)}
                placeholder="How should I improve this?"
                className="bg-slate-800 border-slate-700 text-white mb-3"
                onKeyDown={(e) => e.key === 'Enter' && handleEnhance()}
              />
              <Button
                onClick={handleEnhance}
                disabled={isEnhancing}
                className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700"
              >
                {isEnhancing ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Wand2 className="w-4 h-4 mr-2" />}
                Enhance
              </Button>
            </motion.div>
          ) : (
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => setShowEnhanceInput(true)}
              className="bg-gradient-to-r from-purple-600 to-cyan-600 p-4 rounded-full shadow-lg text-white shadow-purple-500/25"
            >
              <Sparkles className="w-6 h-6" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Code Modal */}
      <AnimatePresence>
        {showCodeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] flex items-center justify-center p-4"
            onClick={() => setShowCodeModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-slate-900 border border-white/10 rounded-xl shadow-2xl w-full max-w-6xl h-[95vh] flex flex-col relative z-[70]"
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
                      setGeneratedJSX(editedCode);
                      setPreviewKey(Date.now());
                      setShowCodeModal(false);
                      showToast("Code changes applied successfully", "success");
                    }}
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => {
                      setEditedCode(generatedJSX);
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
                    <h4 className="text-sm font-medium text-cyan-400 flex items-center gap-2">
                      <Lightbulb className="w-4 h-4" />
                      AI Improvement Prompt
                    </h4>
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
                  </div>
                </div>

                {/* JSX Editor - Takes all remaining space */}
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
    <div className="min-h-screen bg-slate-950 relative overflow-hidden text-slate-200 selection:bg-purple-500/30">
      {/* Background FX */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-cyan-500/5 rounded-full blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.6' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }} />
      </div>



      <div className="relative z-10 container mx-auto py-10 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 space-y-4">
            <motion.div 
              initial={{ opacity: 0, y: -20 }} 
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center px-3 py-1 text-xs font-medium text-cyan-300 bg-cyan-500/10 rounded-full border border-cyan-500/20 mb-2"
            >
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2 animate-pulse" />
              Admin Workspace
            </motion.div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
              Content <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Studio</span>
            </h1>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Orchestrate your blog content with AI-powered generation and management tools.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex justify-center mb-10">
            <div className="flex p-1 bg-slate-900/50 backdrop-blur-md rounded-2xl border border-white/5 relative">
              {(["generate", "authors", "photos"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "relative px-6 py-3 rounded-xl text-sm font-semibold transition-colors z-10 flex items-center gap-2",
                    activeTab === tab ? "text-white" : "text-slate-400 hover:text-slate-200"
                  )}
                >
                  {activeTab === tab && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-slate-800 rounded-xl border border-white/10 shadow-sm"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    {tab === "generate" && <Wand2 className="w-4 h-4" />}
                    {tab === "authors" && <Users className="w-4 h-4" />}
                    {tab === "photos" && <ImageIcon className="w-4 h-4" />}
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === "generate" && (
                <div className="grid gap-6">
                  <Card className="bg-slate-900/50 border-white/10 backdrop-blur-sm overflow-hidden">
                    <div className="h-1 w-full bg-gradient-to-r from-purple-500 via-cyan-500 to-purple-500 opacity-20" />
                     <CardHeader>
                       <CardTitle className="flex items-center gap-3 text-xl text-white">
                         <Wand2 className="w-5 h-5 text-purple-400" />
                         Blog Generator
                       </CardTitle>
                       <CardDescription>Configure your post details below</CardDescription>
                     </CardHeader>
                     <CardContent className="space-y-6">
                       {/* Mode Selector */}
                       <div className="flex flex-col sm:flex-row gap-3 p-4 bg-slate-800/30 rounded-xl border border-white/10">
                         <div className="flex-1 flex items-center justify-between gap-4">
                           <div className="flex items-center gap-3">
                             <div className="flex flex-col items-center gap-2">
                               <label className="flex items-center gap-2 cursor-pointer">
                                 <input
                                   type="radio"
                                   name="generationMode"
                                   value="manual"
                                   checked={generationMode === 'manual'}
                                   onChange={(e) => setGenerationMode(e.target.value as 'manual' | 'auto')}
                                   className="sr-only"
                                 />
                                 <div className={cn(
                                   "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all",
                                   generationMode === 'manual'
                                     ? "bg-purple-600 border-purple-600"
                                     : "border-slate-500 hover:border-purple-400"
                                 )}>
                                   {generationMode === 'manual' && <div className="w-2 h-2 bg-white rounded-full" />}
                                 </div>
                                 <span className="text-sm font-medium text-slate-300">Manual Mode</span>
                               </label>
                             </div>
                             <div className="flex flex-col items-center gap-2">
                               <label className="flex items-center gap-2 cursor-pointer">
                                 <input
                                   type="radio"
                                   name="generationMode"
                                   value="auto"
                                   checked={generationMode === 'auto'}
                                   onChange={(e) => setGenerationMode(e.target.value as 'manual' | 'auto')}
                                   className="sr-only"
                                 />
                                 <div className={cn(
                                   "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all",
                                   generationMode === 'auto'
                                     ? "bg-cyan-600 border-cyan-600"
                                     : "border-slate-500 hover:border-cyan-400"
                                 )}>
                                   {generationMode === 'auto' && <div className="w-2 h-2 bg-white rounded-full" />}
                                 </div>
                                 <span className="text-sm font-medium text-slate-300">Auto AI Mode</span>
                               </label>
                             </div>
                           </div>
                         </div>
                       </div>

                       {/* Auto Mode - AI Topic Generator */}
                       {generationMode === 'auto' && (
                         <motion.div
                           initial={{ opacity: 0, height: 0 }}
                           animate={{ opacity: 1, height: 'auto' }}
                           exit={{ opacity: 0, height: 0 }}
                           className="p-6 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-xl border border-purple-500/20"
                         >
                           <div className="flex items-start gap-4">
                             <div className="p-3 bg-purple-600/20 rounded-xl">
                               <Bot className="w-6 h-6 text-purple-400" />
                             </div>
                             <div className="flex-1">
                               <h3 className="text-lg font-semibold text-white mb-2">AI-Powered Topic Generation</h3>
                               <p className="text-sm text-slate-400 mb-4">
                                 Click below to let AI pick a topic based on our 6 service offerings (Digital Marketing, Global Staffing, Web Development, SEO, Business Transformation, E-commerce). The AI will also generate SEO keywords, search intent, and category automatically.
                               </p>
                               <Button
                                 onClick={generateBlogTopic}
                                 disabled={isGeneratingTopic}
                                 className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white"
                               >
                                 {isGeneratingTopic ? (
                                   <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                 ) : (
                                   <Sparkles className="w-4 h-4 mr-2" />
                                 )}
                                 {isGeneratingTopic ? 'AI Thinking...' : 'Generate AI Topic & SEO'}
                               </Button>
                             </div>
                           </div>
                         </motion.div>
                       )}
                      {/* Context Selectors */}
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                            <Users className="w-4 h-4 text-cyan-400" /> Author
                          </label>
                          <select
                            value={selectedAuthor?.id || selectedAuthor?._id || ''}
                            onChange={(e) => {
                              const author = authors.find(a => (a.id || a._id) === e.target.value);
                              setSelectedAuthor(author);
                            }}
                            className="w-full p-3 rounded-xl bg-slate-800/50 border border-white/10 text-white focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all"
                          >
                            <option value="">Select an author...</option>
                            {authors.map(a => (
                              <option key={a.id || a._id || a.name} value={a.id || a._id}>{a.name}</option>
                            ))}
                          </select>
                        </div>

                        <div className="space-y-3">
                          <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                            <ImageIcon className="w-4 h-4 text-cyan-400" /> Featured Image
                            <span className="text-xs text-gray-500">(Press Ctrl+I to browse)</span>
                          </label>
                          
                          {selectedImage && (
                            <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/10">
                              <img src={selectedImage} alt="Selected" className="w-16 h-16 object-cover rounded-lg" />
                              <div className="flex-1">
                                <p className="text-sm font-medium text-white">Current Selection:</p>
                                <p className="text-xs text-gray-400">{selectedImage.split('/').pop()}</p>
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setSelectedImage('')}
                                className="text-gray-400 hover:text-white"
                              >
                                <X className="w-4 h-4" />
                              </Button>
                            </div>
                          )}
                          
                          <div className="flex justify-start">
                            <Button
                              onClick={() => setImageDialogOpen(true)}
                              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white whitespace-nowrap"
                            >
                              <ImageIcon className="w-4 h-4 mr-2" />
                              {selectedImage ? 'Change Image' : 'Select Image'}
                            </Button>
                          </div>
                        </div>
                      </div>

                       {/* Topic Input */}
                       <div className="space-y-3">
                         <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                           <Lightbulb className="w-4 h-4 text-yellow-400" /> Topic
                           {generationMode === 'auto' && topic && <span className="text-xs text-cyan-400 ml-2">• AI-Generated</span>}
                         </label>
                         <div className="relative">
                            <textarea
                             value={topic}
                             onChange={(e) => setTopic(e.target.value)}
                             placeholder={generationMode === 'auto' ? 'Click "Generate AI Topic" above...' : 'Enter a topic or leave blank for random selection'}
                             disabled={generationMode === 'auto' && isGeneratingTopic}
                             className={cn(
                               "w-full min-h-[120px] p-4 rounded-xl border text-white placeholder:text-slate-500 focus:ring-2 outline-none resize-none transition-all",
                               generationMode === 'auto' && topic ? "bg-purple-900/20 border-purple-500/30" : "bg-slate-800/50 border-white/10 focus:border-purple-500/50 focus:ring-purple-500/20",
                               generationMode === 'auto' && "font-medium"
                             )}
                           />
                           <div className="absolute bottom-3 right-3 text-xs text-slate-500 font-mono bg-slate-900/80 px-2 py-1 rounded-md">
                             {topic.length} chars
                           </div>
                         </div>

                         {/* Quick Chips - Only show in Manual mode */}
                         {generationMode === 'manual' && (
                           <div className="flex flex-wrap gap-2 mt-2">
                             {QUICK_IDEAS.map((idea) => (
                               <button
                                 key={idea}
                                 onClick={() => setTopic(idea)}
                                 className="text-xs px-3 py-1.5 rounded-full bg-slate-800 border border-white/5 hover:bg-slate-700 hover:border-purple-500/30 hover:text-purple-300 transition-all text-slate-400"
                               >
                                 {idea}
                               </button>
                             ))}
                           </div>
                         )}
                       </div>

                       {/* SEO Settings (Collapsible) */}
                       <div className="space-y-4">
                         <button
                           onClick={() => setShowSeoFields(!showSeoFields)}
                           className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                         >
                           <Search className="w-4 h-4 text-green-400" />
                           SEO Optimization Settings
                           <ChevronDown className={cn("w-4 h-4 transition-transform", showSeoFields && "rotate-180")} />
                           <span className="text-xs text-slate-500 ml-2">
                             {generationMode === 'auto' ? '(Auto-filled by AI)' : '(Optional - AI will optimize if left blank)'}
                           </span>
                         </button>
                        
                        <AnimatePresence>
                          {showSeoFields && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="grid md:grid-cols-2 gap-4 p-4 bg-slate-800/30 rounded-xl border border-green-500/20">
                                {/* Focus Keyword */}
                                <div className="space-y-2">
                                  <label className="text-xs font-medium text-slate-400 flex items-center gap-2">
                                    <Target className="w-3 h-3 text-green-400" /> Focus Keyword
                                  </label>
                                  <Input
                                    value={focusKeyword}
                                    onChange={(e) => setFocusKeyword(e.target.value)}
                                    placeholder="e.g., digital marketing strategies"
                                    className="bg-slate-900/50 border-slate-700 text-white text-sm"
                                  />
                                  <p className="text-xs text-slate-500">Primary keyword to target for SEO ranking</p>
                                </div>

                                {/* Secondary Keywords */}
                                <div className="space-y-2">
                                  <label className="text-xs font-medium text-slate-400 flex items-center gap-2">
                                    <Tag className="w-3 h-3 text-cyan-400" /> Secondary Keywords
                                  </label>
                                  <Input
                                    value={secondaryKeywords}
                                    onChange={(e) => setSecondaryKeywords(e.target.value)}
                                    placeholder="e.g., SEO tips, content marketing, lead generation"
                                    className="bg-slate-900/50 border-slate-700 text-white text-sm"
                                  />
                                  <p className="text-xs text-slate-500">Comma-separated LSI keywords</p>
                                </div>

                                {/* Search Intent */}
                                <div className="space-y-2">
                                  <label className="text-xs font-medium text-slate-400 flex items-center gap-2">
                                    <Search className="w-3 h-3 text-purple-400" /> Search Intent
                                  </label>
                                  <select
                                    value={searchIntent}
                                    onChange={(e) => setSearchIntent(e.target.value as typeof searchIntent)}
                                    className="w-full p-2 rounded-lg bg-slate-900/50 border border-slate-700 text-white text-sm focus:border-purple-500/50 outline-none"
                                  >
                                    <option value="informational">Informational (How-to, guides, explanations)</option>
                                    <option value="commercial">Commercial (Reviews, comparisons)</option>
                                    <option value="transactional">Transactional (Buy, pricing, services)</option>
                                    <option value="navigational">Navigational (Brand-specific)</option>
                                  </select>
                                </div>

                                {/* Category */}
                                <div className="space-y-2">
                                  <label className="text-xs font-medium text-slate-400 flex items-center gap-2">
                                    <Tag className="w-3 h-3 text-yellow-400" /> Category
                                  </label>
                                  <select
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    className="w-full p-2 rounded-lg bg-slate-900/50 border border-slate-700 text-white text-sm focus:border-purple-500/50 outline-none"
                                  >
                                    <option value="">Auto-detect from topic</option>
                                    <option value="Digital Marketing">Digital Marketing</option>
                                    <option value="SEO">SEO</option>
                                    <option value="Web Development">Web Development</option>
                                    <option value="Business Transformation">Business Transformation</option>
                                    <option value="E-commerce">E-commerce</option>
                                    <option value="Global Staffing">Global Staffing</option>
                                  </select>
                                </div>

                                {/* AI-Generated SEO Data Display */}
                                {generatedSeoData && (
                                  <div className="md:col-span-2 p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                                    <h4 className="text-xs font-medium text-green-400 mb-2 flex items-center gap-2">
                                      <Sparkles className="w-3 h-3" /> AI-Generated SEO Data
                                    </h4>
                                    <div className="grid md:grid-cols-3 gap-2 text-xs text-slate-300">
                                      {generatedSeoData.focusKeyword && (
                                        <div><span className="text-slate-500">Keyword:</span> {generatedSeoData.focusKeyword}</div>
                                      )}
                                      {generatedSeoData.category && (
                                        <div><span className="text-slate-500">Category:</span> {generatedSeoData.category}</div>
                                      )}
                                      {generatedSeoData.keywords && (
                                        <div className="md:col-span-3"><span className="text-slate-500">Keywords:</span> {generatedSeoData.keywords}</div>
                                      )}
                                    </div>
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Actions */}
                       <div className="pt-4 flex flex-col md:flex-row gap-4">
                          <Button
                           onClick={generateBlog}
                           disabled={isGenerating}
                           className="flex-1 h-12 text-base bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white shadow-lg shadow-purple-500/20"
                         >
                           {isGenerating ? (
                             <>
                               <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                               Generating Magic...
                             </>
                           ) : (
                             <>
                               {generationMode === 'manual' ? <Pencil className="w-5 h-5 mr-2" /> : <Wand2 className="w-5 h-5 mr-2" />}
                               {generationMode === 'manual' ? 'Write Blog' : 'Generate Content'}
                             </>
                           )}
                         </Button>

                        {generatedJSX && (
                          <>
                            <Button
                              onClick={() => setPreviewMode(true)}
                              variant="secondary"
                              className="h-12 px-6 bg-slate-800 text-white hover:bg-slate-700"
                            >
                              <Eye className="w-5 h-5 mr-2" /> Preview
                            </Button>
                            <Button
                              onClick={saveBlog}
                              disabled={isSaving || isSaved}
                              className="h-12 px-6 bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              {isSaving ? (
                                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                              ) : (
                                <Save className="w-5 h-5 mr-2" />
                              )}
                              {isSaving ? "Saving..." : isSaved ? "Saved" : "Save"}
                            </Button>
                          </>
                        )}
                      </div>
                    </CardContent>
                  </Card>


                </div>
              )}

              {activeTab === "authors" && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }} 
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-slate-900/50 backdrop-blur rounded-xl border border-white/10 p-1"
                >
                  <AuthorManager selectedAuthor={selectedAuthor} onAuthorSelect={setSelectedAuthor} />
                </motion.div>
              )}

              {activeTab === "photos" && (
                <div className="space-y-8">
                  {/* Blog Images Section */}
                  <Card className="bg-slate-900/50 border-white/10">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center gap-2">
                        <ImageIcon className="w-5 h-5 text-purple-400" />
                        Blog Images
                      </CardTitle>
                      <CardDescription>Upload and manage blog header images</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-4 gap-6">
                        {/* Upload Card for Blog */}
                        <div className="md:col-span-1">
                          <label className="flex flex-col items-center justify-center h-48 rounded-xl border-2 border-dashed border-purple-500/30 hover:border-purple-500/50 hover:bg-purple-500/5 transition-all cursor-pointer group">
                            <Upload className="w-8 h-8 text-purple-400 group-hover:text-purple-300 mb-3" />
                            <span className="text-sm text-slate-400 group-hover:text-slate-200">Upload Blog Image</span>
                            <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'blog')} className="hidden" />
                          </label>
                        </div>

                        {/* Blog Images Grid */}
                        {blogImages.map((img) => (
                          <motion.div
                            key={img}
                            layoutId={img}
                            className="group relative aspect-square rounded-xl overflow-hidden border border-purple-500/20 bg-slate-950"
                          >
                            <img src={img} alt="blog image" className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                              <Button
                                size="icon"
                                variant="ghost"
                                onClick={() => {
                                  setSelectedImage(img);
                                  setActiveTab("generate");
                                  showToast("Blog image selected for featured image", "success");
                                }}
                                className="text-white hover:bg-white/20"
                              >
                                <Check className="w-4 h-4" />
                              </Button>
                              <Button
                                size="icon"
                                variant="ghost"
                                onClick={() => handleDeleteImage(img, 'blog')}
                                className="text-red-400 hover:bg-red-400/20"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                            {selectedImage === img && (
                              <div className="absolute top-2 right-2 bg-purple-500 rounded-full p-1 shadow-lg">
                                <Check className="w-3 h-3 text-white" />
                              </div>
                            )}
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* General Images Section */}
                  <Card className="bg-slate-900/50 border-white/10">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center gap-2">
                        <ImageIcon className="w-5 h-5 text-cyan-400" />
                        General Images
                      </CardTitle>
                      <CardDescription>Upload and manage general website assets</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-4 gap-6">
                        {/* Upload Card for General */}
                        <div className="md:col-span-1">
                          <label className="flex flex-col items-center justify-center h-48 rounded-xl border-2 border-dashed border-white/10 hover:border-cyan-500/50 hover:bg-cyan-500/5 transition-all cursor-pointer group">
                            <Upload className="w-8 h-8 text-slate-500 group-hover:text-cyan-400 mb-3" />
                            <span className="text-sm text-slate-400 group-hover:text-slate-200">Upload General Image</span>
                            <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'general')} className="hidden" />
                          </label>
                        </div>

                        {/* General Images Grid */}
                        {images.map((img) => (
                          <motion.div
                            key={img}
                            layoutId={img}
                            className="group relative aspect-square rounded-xl overflow-hidden border border-white/10 bg-slate-950"
                          >
                            <img src={img} alt="asset" className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                              <Button
                                size="icon"
                                variant="ghost"
                                onClick={() => {
                                  setSelectedImage(img);
                                  setActiveTab("generate");
                                  showToast("Image selected for blog", "success");
                                }}
                                className="text-white hover:bg-white/20"
                              >
                                <Check className="w-4 h-4" />
                              </Button>
                              <Button
                                size="icon"
                                variant="ghost"
                                onClick={() => handleDeleteImage(img, 'general')}
                                className="text-red-400 hover:bg-red-400/20"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                            {selectedImage === img && (
                              <div className="absolute top-2 right-2 bg-green-500 rounded-full p-1 shadow-lg">
                                <Check className="w-3 h-3 text-white" />
                              </div>
                            )}
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Full Screen Image Dialog */}
      {imageDialogOpen && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-2xl border border-white/10 max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            {/* Dialog Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <h2 className="text-xl font-semibold text-white">Select Image</h2>
              <Button
                variant="ghost"
                onClick={() => setImageDialogOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Dialog Tabs */}
            <div className="flex border-b border-white/10">
              <button
                onClick={() => setDialogTab('blog')}
                className={`flex-1 px-6 py-3 text-sm font-medium transition-colors ${
                  dialogTab === 'blog'
                    ? 'text-white border-b-2 border-purple-500'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                📝 Blog Images ({blogImages.length})
              </button>
              <button
                onClick={() => setDialogTab('general')}
                className={`flex-1 px-6 py-3 text-sm font-medium transition-colors ${
                  dialogTab === 'general'
                    ? 'text-white border-b-2 border-cyan-500'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                🖼️ General Images ({images.length})
              </button>
            </div>

            {/* Dialog Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {dialogTab === 'blog' && (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {blogImages.length === 0 ? (
                    <div className="col-span-full text-center py-12">
                      <ImageIcon className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                      <p className="text-gray-400">No blog images yet</p>
                      <p className="text-sm text-gray-500 mt-2">Upload some blog images to get started</p>
                    </div>
                  ) : (
                    blogImages.map((img) => (
                      <div
                        key={img}
                        onClick={() => {
                          setSelectedImage(img);
                          setImageDialogOpen(false);
                          setActiveTab("generate");
                          showToast("Blog image selected as featured image", "success");
                        }}
                        className="group relative aspect-square rounded-xl overflow-hidden border border-purple-500/20 bg-slate-950 cursor-pointer hover:border-purple-500/50 transition-all"
                      >
                        <img src={img} alt="blog image" className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Check className="w-8 h-8 text-white" />
                        </div>
                        {selectedImage === img && (
                          <div className="absolute top-2 right-2 bg-purple-500 rounded-full p-1 shadow-lg">
                            <Check className="w-3 h-3 text-white" />
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              )}

              {dialogTab === 'general' && (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {images.length === 0 ? (
                    <div className="col-span-full text-center py-12">
                      <ImageIcon className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                      <p className="text-gray-400">No general images yet</p>
                      <p className="text-sm text-gray-500 mt-2">Upload some general images to get started</p>
                    </div>
                  ) : (
                    images.map((img) => (
                      <div
                        key={img}
                        onClick={() => {
                          setSelectedImage(img);
                          setImageDialogOpen(false);
                          setActiveTab("generate");
                          showToast("General image selected as featured image", "success");
                        }}
                        className="group relative aspect-square rounded-xl overflow-hidden border border-cyan-500/20 bg-slate-950 cursor-pointer hover:border-cyan-500/50 transition-all"
                      >
                        <img src={img} alt="general image" className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Check className="w-8 h-8 text-white" />
                        </div>
                        {selectedImage === img && (
                          <div className="absolute top-2 right-2 bg-cyan-500 rounded-full p-1 shadow-lg">
                            <Check className="w-3 h-3 text-white" />
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>


          </div>
        </div>
      )}
    </div>
  );
}
