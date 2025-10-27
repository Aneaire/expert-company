"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Loader2, Wand2, Eye, Save, X, Monitor, Tablet, Smartphone, Users, RefreshCw, Sparkles, Image, Upload, Trash2 } from "lucide-react";
import { BlogPreview } from "@/components/blog-preview";
import { AuthorManager, Author } from "@/components/author-card";

// Cache management
const CACHE_KEY = 'blog-generator-cache';
const CACHE_EXPIRY = 5 * 60 * 60 * 1000; // 5 hours in milliseconds

interface CacheData {
  topic: string;
  jsx: string;
  timestamp: number;
}

const getCachedData = (): CacheData | null => {
  if (typeof window === 'undefined') return null;
  
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (!cached) return null;
    
    const data: CacheData = JSON.parse(cached);
    const now = Date.now();
    
    if (now - data.timestamp > CACHE_EXPIRY) {
      localStorage.removeItem(CACHE_KEY);
      return null;
    }
    
    return data;
  } catch {
    return null;
  }
};

const setCachedData = (topic: string, jsx: string) => {
  if (typeof window === 'undefined') return;
  
  try {
    const data: CacheData = {
      topic,
      jsx,
      timestamp: Date.now()
    };
    localStorage.setItem(CACHE_KEY, JSON.stringify(data));
  } catch {
    // Ignore cache errors
  }
};

export default function GenerateBlogsPage() {
  const [topic, setTopic] = useState("");
  const [generatedJSX, setGeneratedJSX] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const [previewSize, setPreviewSize] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [selectedAuthor, setSelectedAuthor] = useState<Author | undefined>();
  const [authors, setAuthors] = useState<Author[]>([]);
  const [activeTab, setActiveTab] = useState<"generate" | "authors" | "photos">("generate");
  const [showEnhanceInput, setShowEnhanceInput] = useState(false);
  const [enhancePrompt, setEnhancePrompt] = useState("");
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string>("");
  const [images, setImages] = useState<string[]>([]);

  // Load cached data and authors on mount
  useEffect(() => {
    const cached = getCachedData();
    if (cached) {
      setTopic(cached.topic);
      setGeneratedJSX(cached.jsx);
    }

    // Load authors for dropdown
    const loadAuthors = async () => {
      try {
        const response = await fetch('/api/authors');
        if (response.ok) {
          const authorsData = await response.json();
          setAuthors(authorsData);
        }
      } catch (error) {
        console.error('Error loading authors:', error);
    }
  };

    loadAuthors();
  }, []);

  // Load images on mount and when switching to photos tab
  useEffect(() => {
    if (activeTab === "photos") {
      loadImages();
    }
  }, [activeTab]);

  const loadImages = async () => {
    try {
      const response = await fetch('/api/images');
      if (response.ok) {
        const imageData = await response.json();
        setImages(imageData);
      }
    } catch (error) {
      console.error('Error loading images:', error);
    }
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await fetch('/api/upload-image', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const result = await response.json();
        setImages([...images, result.url]);
        alert('Image uploaded successfully!');
      } else {
        const error = await response.json();
        alert(`Error: ${error.error}`);
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload image');
    }

    // Reset file input
    event.target.value = '';
  };

  const handleDeleteImage = async (imageName: string) => {
    if (!confirm('Are you sure you want to delete this image?')) return;

    try {
      const response = await fetch(`/api/images/${imageName}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setImages(images.filter(img => img !== imageName));
        if (selectedImage === imageName) {
          setSelectedImage('');
        }
      } else {
        const error = await response.json();
        alert(`Error: ${error.error}`);
      }
    } catch (error) {
      console.error('Error deleting image:', error);
      alert('Failed to delete image');
    }
  };

  // Refresh authors when switching to generate tab
  useEffect(() => {
    if (activeTab === "generate") {
      const loadAuthors = async () => {
        try {
          const response = await fetch('/api/authors');
          if (response.ok) {
            const authorsData = await response.json();
            setAuthors(authorsData);
          }
        } catch (error) {
          console.error('Error loading authors:', error);
        }
      };
      loadAuthors();
    }
  }, [activeTab]);

  // Save to cache when JSX is generated
  useEffect(() => {
    if (generatedJSX && topic) {
      setCachedData(topic, generatedJSX);
    }
  }, [generatedJSX, topic]);

  const getPreviewWidth = () => {
    switch (previewSize) {
      case "mobile":
        return "max-w-sm mx-auto";
      case "tablet":
        return "max-w-2xl mx-auto";
      case "desktop":
      default:
        return "max-w-6xl mx-auto";
    }
  };

  const generateBlog = async () => {
    if (!topic.trim()) return;

    setIsGenerating(true);
    console.log('🔍 Sending to API:', { topic, author: selectedAuthor, image: selectedImage });
    try {
      const response = await fetch("/api/generate-blog", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ topic, author: selectedAuthor, image: selectedImage }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to generate blog");
      }

      const data = await response.json();
      console.log('🔍 Received from API:', data);
      if (data.error) {
        throw new Error(data.error);
      }
      
      console.log('🔍 Generated JSX preview:', data.jsx.substring(0, 500) + '...');
      setGeneratedJSX(data.jsx);
    } catch (error) {
      alert(`Error: ${error instanceof Error ? error.message : "Unknown error"}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const saveBlog = async () => {
    if (!generatedJSX.trim()) return;

    try {
      const response = await fetch("/api/save-blog", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ jsx: generatedJSX, topic, author: selectedAuthor, image: selectedImage }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to save blog");
      }

      const data = await response.json();
      alert(`Blog saved: ${data.filename}`);
    } catch (error) {
      console.error("Error saving blog:", error);
    }
  };

  const handleEnhance = async () => {
    if (!enhancePrompt.trim() || !generatedJSX) return;

    setIsEnhancing(true);
    try {
      const response = await fetch('/api/enhance-blog', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          jsx: generatedJSX,
          prompt: enhancePrompt,
          image: selectedImage
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to enhance content');
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      setGeneratedJSX(data.jsx);
      setEnhancePrompt("");
      setShowEnhanceInput(false);
    } catch (error) {
      alert(`Error enhancing content: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsEnhancing(false);
    }
  };

  // Preview mode JSX
  if (previewMode && generatedJSX) {
    return (
      <div className="fixed inset-0 bg-slate-900 z-50 flex flex-col relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
        
        {/* Noise overlay */}
        <div 
          className="hero-noise absolute inset-0 opacity-15 mix-blend-screen pointer-events-none overflow-hidden"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundSize: '300px 300px',
            backgroundPosition: 'center',
            animation: 'noise 3s ease-in-out infinite'
          }}
        />
        
        <div className="relative z-10 flex flex-col h-full">
        {/* Preview Controls */}
        <div className="bg-slate-900/80 backdrop-blur-xl border-b border-white/10 p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h2 className="text-white font-semibold">Blog Preview</h2>
            <div className="flex items-center gap-2 bg-white/10 rounded-lg p-1">
              <Button
                size="sm"
                variant={previewSize === "desktop" ? "default" : "ghost"}
                onClick={() => setPreviewSize("desktop")}
                className="text-white hover:bg-white/20 hover:text-white"
              >
                <Monitor className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                variant={previewSize === "tablet" ? "default" : "ghost"}
                onClick={() => setPreviewSize("tablet")}
                className="text-white hover:bg-white/20 hover:text-white"
              >
                <Tablet className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                variant={previewSize === "mobile" ? "default" : "ghost"}
                onClick={() => setPreviewSize("mobile")}
                className="text-white hover:bg-white/20 hover:text-white"
              >
                <Smartphone className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              onClick={saveBlog}
              className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Blog
            </Button>
            <Button
              variant="ghost"
              onClick={() => setPreviewMode(false)}
              className="text-white hover:bg-white/10"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Preview Content */}
        <div className="flex-1 overflow-auto bg-slate-900/50 backdrop-blur-sm">
          <div className="relative py-8 px-4">
            <div className={`bg-slate-900/80 backdrop-blur-sm rounded-lg border border-white/10 overflow-hidden transition-all duration-150 ${getPreviewWidth()}`}>
              <BlogPreview jsx={generatedJSX} />
            </div>
          </div>
        </div>
        
        {/* Enhance Button - Fixed to screen */}
        {!showEnhanceInput && (
          <div className="fixed bottom-6 right-6 z-[60]">
            <Button
              onClick={() => setShowEnhanceInput(true)}
              className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white shadow-lg hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105"
              size="lg"
            >
              <Sparkles className="h-5 w-5 mr-2" />
              Enhance
            </Button>
          </div>
        )}

        {/* Enhance Input - Fixed to screen */}
        {showEnhanceInput && (
          <div className="fixed bottom-6 right-6 z-[60] w-96 bg-slate-800/95 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl shadow-purple-500/20 p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-purple-400" />
                <h3 className="text-white font-semibold">Enhance Content</h3>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setShowEnhanceInput(false);
                  setEnhancePrompt("");
                }}
                className="text-gray-400 hover:text-white hover:bg-white/10 p-1 h-auto"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-3">
              <Input
                value={enhancePrompt}
                onChange={(e) => setEnhancePrompt(e.target.value)}
                placeholder="Describe what you want to enhance... e.g., 'Add more examples', 'Make it more professional', 'Add a conclusion'"
                className="bg-slate-900/50 border-white/10 text-white placeholder:text-gray-500 focus:border-purple-500"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleEnhance();
                  }
                }}
              />
              
              <div className="flex gap-2">
                <Button
                  onClick={handleEnhance}
                  disabled={!enhancePrompt.trim() || isEnhancing}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white"
                >
                  {isEnhancing ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Enhancing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Enhance
                    </>
                  )}
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => {
                    setShowEnhanceInput(false);
                    setEnhancePrompt("");
                  }}
                  className="text-gray-400 hover:text-white hover:bg-white/10"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}
        </div>
      </div>
    );
  }

  // Editor mode JSX
  return (
    <div className="min-h-screen bg-slate-900 relative overflow-hidden">
      {/* Background elements matching main page */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
      
      {/* Noise overlay matching main page */}
      <div 
        className="hero-noise absolute inset-0 opacity-15 mix-blend-screen pointer-events-none overflow-hidden"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundSize: '300px 300px',
          backgroundPosition: 'center',
          animation: 'noise 3s ease-in-out infinite'
        }}
      />
      
      <div className="relative z-10 container mx-auto py-8 px-4">
        <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 mb-6 text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
            <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
            Admin Dashboard
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent">
            Content <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Generation</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Create stunning blog posts with AI-powered generation and manage your author profiles for personalized content.
          </p>
        </div>
        
        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="relative inline-flex">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-cyan-600/20 rounded-xl blur-xl"></div>
            <div className="relative flex bg-slate-800/50 backdrop-blur-sm p-1 rounded-xl border border-white/10">
              <button
                onClick={() => setActiveTab("generate")}
                className={`px-8 py-4 rounded-lg font-semibold transition-all duration-300 flex items-center gap-3 ${
                  activeTab === "generate"
                    ? "bg-gradient-to-r from-purple-600 to-cyan-600 text-white shadow-lg transform scale-105"
                    : "text-gray-400 hover:text-white hover:bg-white/10"
                }`}
              >
                <Wand2 className="h-5 w-5" />
                <span>Generate Blog</span>
              </button>
              <button
                onClick={() => setActiveTab("authors")}
                className={`px-8 py-4 rounded-lg font-semibold transition-all duration-300 flex items-center gap-3 ${
                  activeTab === "authors"
                    ? "bg-gradient-to-r from-purple-600 to-cyan-600 text-white shadow-lg transform scale-105"
                    : "text-gray-400 hover:text-white hover:bg-white/10"
                }`}
              >
                <Users className="h-5 w-5" />
                <span>Manage Authors</span>
              </button>
              <button
                onClick={() => setActiveTab("photos")}
                className={`px-8 py-4 rounded-lg font-semibold transition-all duration-300 flex items-center gap-3 ${
                  activeTab === "photos"
                    ? "bg-gradient-to-r from-purple-600 to-cyan-600 text-white shadow-lg transform scale-105"
                    : "text-gray-400 hover:text-white hover:bg-white/10"
                }`}
              >
                <Image className="h-5 w-5" />
                <span>Manage Photos</span>
              </button>
            </div>
          </div>
        </div>

        {activeTab === "authors" ? (
          <AuthorManager 
            selectedAuthor={selectedAuthor}
            onAuthorSelect={setSelectedAuthor}
          />
        ) : activeTab === "photos" ? (
          <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-white/10 backdrop-blur-sm shadow-2xl shadow-purple-500/10">
            <CardHeader className="pb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                    <Image className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl font-bold text-white">
                      Photo Manager
                    </CardTitle>
                    <CardDescription className="text-gray-400 mt-1">
                      Upload and manage images for your blog posts
                    </CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-xs text-green-400 font-medium">Ready</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              {/* Upload Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                    <Upload className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-white">
                      Upload New Image
                    </label>
                    <p className="text-xs text-gray-400">Images will be stored in public directory</p>
                  </div>
                </div>
                
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload"
                  />
                  <label
                    htmlFor="image-upload"
                    className="flex items-center justify-center w-full p-8 border-2 border-dashed border-white/20 rounded-xl bg-slate-900/30 backdrop-blur-sm cursor-pointer hover:border-green-500/50 hover:bg-green-500/5 transition-all duration-200"
                  >
                    <div className="text-center">
                      <Upload className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-white font-medium mb-1">Click to upload image</p>
                      <p className="text-gray-400 text-sm">PNG, JPG, GIF up to 10MB</p>
                    </div>
                  </label>
                </div>
              </div>

              {/* Images Grid */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                      <Image className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">Uploaded Images</h3>
                      <p className="text-xs text-gray-400">Click to select for blog, delete to remove</p>
                    </div>
                  </div>
                  <span className="text-sm text-gray-400">{images.length} images</span>
                </div>

                {images.length === 0 ? (
                  <Card className="bg-slate-800/30 border-white/10">
                    <CardContent className="p-8 text-center">
                      <Image className="w-10 h-10 text-gray-500 mx-auto mb-3" />
                      <h3 className="text-base font-semibold text-white mb-2">No Images Yet</h3>
                      <p className="text-gray-400 text-sm mb-4">Upload your first image to get started</p>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {images.map((image) => (
                      <Card key={image} className="relative group bg-slate-800/50 border-white/10 overflow-hidden">
                        <CardContent className="p-4">
                          <div className="aspect-video mb-3 rounded-lg overflow-hidden bg-slate-900">
                            <img 
                              src={image} 
                              alt={image} 
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex-1 min-w-0">
                              <p className="text-white text-sm font-medium truncate">{image}</p>
                              <p className="text-gray-400 text-xs">Blog image</p>
                            </div>
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => {
                                  setSelectedImage(image);
                                  setActiveTab("generate");
                                }}
                                className="text-gray-400 hover:text-green-400 hover:bg-green-400/10"
                                title="Select for blog"
                              >
                                <Image className="h-4 w-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleDeleteImage(image)}
                                className="text-gray-400 hover:text-red-400 hover:bg-red-400/10"
                                title="Delete image"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-white/10 backdrop-blur-sm shadow-2xl shadow-purple-500/10">
            <CardHeader className="pb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                    <Wand2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl font-bold text-white">
                      AI Blog Generator
                    </CardTitle>
                    <CardDescription className="text-gray-400 mt-1">
                      Create stunning blog posts with AI-powered JSX layouts
                    </CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-xs text-green-400 font-medium">Ready</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              {/* Author Selection */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-lg flex items-center justify-center">
                    <Users className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-white">
                      Select Author
                    </label>
                    <p className="text-xs text-gray-400">Choose an author to personalize your blog content</p>
                  </div>
                </div>
                
                <div className="relative group">
                  <select
                    value={selectedAuthor?.id || ''}
                    onChange={(e) => {
                      const authorId = e.target.value;
                      if (authorId) {
                        const author = authors.find((a: Author) => a.id === authorId);
                        if (author) setSelectedAuthor(author);
                      } else {
                        setSelectedAuthor(undefined);
                      }
                    }}
                    className="w-full p-4 pr-24 border-2 border-white/10 rounded-xl bg-slate-900/50 backdrop-blur-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 appearance-none transition-all duration-200 hover:border-white/20"
                  >
                    <option value="" className="bg-slate-800">No Author Selected</option>
                    {authors.map((author) => (
                      <option key={author.id} value={author.id} className="bg-slate-800">
                        {author.name}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                    <Users className="h-5 w-5 text-gray-400 group-hover:text-white transition-colors" />
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        const response = await fetch('/api/authors');
                        if (response.ok) {
                          const authorsData = await response.json();
                          setAuthors(authorsData);
                        }
                      } catch (error) {
                        console.error('Error refreshing authors:', error);
                      }
                    }}
                    className="absolute inset-y-0 right-12 flex items-center pr-4 text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-200 rounded-r-xl"
                    title="Refresh authors"
                  >
                    <RefreshCw className="h-4 w-4" />
                  </button>
                </div>
                
                 {selectedAuthor && (
                  <div className="mt-4 p-4 bg-gradient-to-r from-purple-500/10 via-purple-500/5 to-cyan-500/10 border border-purple-500/30 rounded-xl backdrop-blur-sm">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                        <span className="text-white text-lg font-bold">
                          {selectedAuthor.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div className="flex-1">
                        <p className="text-white font-semibold text-lg">{selectedAuthor.name}</p>

                      </div>
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    </div>
                  </div>
                 )}
               </div>

               {/* Image Selection */}
               <div className="space-y-4">
                 <div className="flex items-center gap-2">
                   <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                     <Image className="w-4 h-4 text-white" />
                   </div>
                   <div>
                     <label className="text-sm font-semibold text-white">
                       Featured Image
                     </label>
                     <p className="text-xs text-gray-400">Choose an image to display at the top of your blog</p>
                   </div>
                 </div>
                 
                 <div className="relative group">
                   <select
                     value={selectedImage}
                     onChange={(e) => setSelectedImage(e.target.value)}
                     className="w-full p-4 pr-24 border-2 border-white/10 rounded-xl bg-slate-900/50 backdrop-blur-sm text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 appearance-none transition-all duration-200 hover:border-white/20"
                   >
                     <option value="" className="bg-slate-800">No Image Selected</option>
                     {images.map((image) => (
                       <option key={image} value={image} className="bg-slate-800">
                         {image}
                       </option>
                     ))}
                   </select>
                   <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                     <Image className="h-5 w-5 text-gray-400 group-hover:text-white transition-colors" />
                   </div>
                   <button
                     type="button"
                     onClick={() => setActiveTab("photos")}
                     className="absolute inset-y-0 right-12 flex items-center pr-4 text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-200 rounded-r-xl"
                     title="Manage photos"
                   >
                     <Upload className="h-4 w-4" />
                   </button>
                 </div>
                 
                  {selectedImage && (
                   <div className="mt-4 p-4 bg-gradient-to-r from-green-500/10 via-green-500/5 to-emerald-500/10 border border-green-500/30 rounded-xl backdrop-blur-sm">
                     <div className="flex items-center gap-4">
                       <img 
                         src={selectedImage} 
                         alt="Selected" 
                         className="w-16 h-16 object-cover rounded-lg border border-white/10"
                         onError={(e) => {
                           console.error('Image failed to load:', selectedImage);
                           e.currentTarget.src = '/placeholder.png';
                         }}
                       />
                       <div className="flex-1">
                         <p className="text-white font-semibold text-sm">Selected Image</p>
                         <p className="text-gray-400 text-xs">{selectedImage}</p>
                       </div>
                       <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                     </div>
                   </div>
                 )}
               </div>

               {/* Blog Topic Input */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center">
                    <Wand2 className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <label htmlFor="topic" className="text-sm font-semibold text-white">
                      Blog Topic
                    </label>
                    <p className="text-xs text-gray-400">Describe what you want to write about</p>
                  </div>
                </div>
                
                <div className="relative">
                  <textarea
                    id="topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Enter a topic for your blog post... e.g., 'React Best Practices', 'Web Development Trends', 'AI in Software Development'"
                    className="w-full min-h-[120px] p-4 border-2 border-white/10 rounded-xl bg-slate-900/50 backdrop-blur-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 resize-none transition-all duration-200 hover:border-white/20"
                  />
                  <div className="absolute bottom-4 right-4 text-xs text-gray-500">
                    {topic.length} characters
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                <div className="flex flex-wrap gap-3">
                  <Button
                    onClick={generateBlog}
                    disabled={!topic.trim() || isGenerating}
                    className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <span>Generating Magic...</span>
                      </>
                    ) : (
                      <>
                        <Wand2 className="h-5 w-5" />
                        <span>Generate Blog</span>
                      </>
                    )}
                  </Button>

                  {generatedJSX && (
                    <>
                      <Button
                        variant="outline"
                        onClick={() => setPreviewMode(true)}
                        className="flex items-center gap-2 border-2 border-purple-500/50 text-purple-400 hover:bg-purple-500/10 hover:text-purple-300 hover:border-purple-400 px-6 py-3 rounded-xl font-semibold transition-all duration-200"
                      >
                        <Eye className="h-5 w-5" />
                        <span>Preview</span>
                      </Button>
                      <Button
                        onClick={saveBlog}
                        className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-green-500/25 transition-all duration-300 transform hover:scale-105"
                      >
                        <Save className="h-5 w-5" />
                        <span>Save Blog</span>
                      </Button>
                      <Button
                        variant="ghost"
                        onClick={() => {
                          setGeneratedJSX("");
                          setTopic("");
                          if (typeof window !== 'undefined') {
                            localStorage.removeItem(CACHE_KEY);
                          }
                        }}
                        className="flex items-center gap-2 text-gray-400 hover:text-red-400 hover:bg-red-400/10 px-6 py-3 rounded-xl font-semibold transition-all duration-200"
                      >
                        <X className="h-5 w-5" />
                        <span>Clear</span>
                      </Button>
                    </>
                  )}
                </div>

                {/* Status Messages */}
                {isGenerating && (
                  <div className="flex items-center gap-3 p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                    <p className="text-blue-300 text-sm">AI is crafting your blog content... This may take a moment.</p>
                  </div>
                )}

                {generatedJSX && !isGenerating && (
                  <div className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/30 rounded-xl">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <p className="text-green-300 text-sm">Blog content generated successfully! Preview or save your content.</p>
                  </div>
                )}
              </div>

              {/* Generated Code Display */}
              {generatedJSX && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-orange-500 rounded-lg flex items-center justify-center">
                        <span className="text-white text-xs font-bold">{'< />'}</span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">Generated JSX Code</h3>
                        <p className="text-xs text-gray-400">Review and copy your generated blog component</p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      onClick={() => {
                        navigator.clipboard.writeText(generatedJSX);
                        alert('JSX code copied to clipboard!');
                      }}
                      className="text-gray-400 hover:text-white hover:bg-white/10 px-4 py-2 rounded-lg text-sm transition-all duration-200"
                    >
                      Copy Code
                    </Button>
                  </div>
                  
                  <Card className="bg-slate-800/50 border-white/10 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="relative">
                        <pre className="bg-slate-900/50 p-6 rounded-xl overflow-x-auto text-sm text-gray-300 border border-white/5">
                          <code className="font-mono">{generatedJSX}</code>
                        </pre>
                        <div className="absolute top-2 right-2">
                          <Button
                            variant="ghost"
                            onClick={() => {
                              navigator.clipboard.writeText(generatedJSX);
                              alert('JSX code copied to clipboard!');
                            }}
                            className="text-gray-400 hover:text-white hover:bg-white/10 p-2 rounded-lg transition-all duration-200"
                            title="Copy code"
                          >
                            <Save className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
    </div>
  );
}