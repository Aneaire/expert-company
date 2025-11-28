"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { BlogPreview } from "@/components/blog-preview";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  Eye, Save, X, Monitor, Tablet, Smartphone, Terminal, Copy, Loader2, Edit, Sparkles, Wand2
} from "lucide-react";

interface BlogEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  jsx: string;
  title: string;
  description?: string;
  onSave: (editedJsx?: string) => Promise<void>;
  isSaving: boolean;
  isSaved: boolean;
  onEnhance?: (prompt: string) => Promise<void>;
  isEnhancing?: boolean;
  generateImprovementPrompt?: () => string;
  mode?: 'preview' | 'edit';
}

export function BlogEditorModal({
  isOpen,
  onClose,
  jsx,
  title,
  description,
  onSave,
  isSaving,
  isSaved,
  onEnhance,
  isEnhancing = false,
  generateImprovementPrompt,
  mode = 'preview'
}: BlogEditorModalProps) {
  const [previewSize, setPreviewSize] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [editedCode, setEditedCode] = useState(jsx);
  const [extraPrompt, setExtraPrompt] = useState('');
  const [showEnhanceInput, setShowEnhanceInput] = useState(false);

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

    if (!onEnhance) {
      showToast("Enhancement not available", "error");
      return;
    }

    await onEnhance(extraPrompt);
    setExtraPrompt("");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-950 z-50 flex flex-col animate-in fade-in duration-200">
      <div className="bg-slate-900 border-b border-white/10 px-6 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <h2 className="text-white font-semibold flex items-center gap-2">
            {mode === 'edit' ? (
              <Edit className="w-4 h-4 text-cyan-400" />
            ) : (
              <Eye className="w-4 h-4 text-cyan-400" />
            )}
            {mode === 'edit' ? 'Edit Mode' : 'Preview Mode'} - {title}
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
                setEditedCode(jsx);
                setShowCodeModal(true);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white border-blue-600"
            >
              <Terminal className="w-4 h-4 mr-2" /> View Code
            </Button>
            <Button
              onClick={() => onSave(mode === 'edit' ? editedCode : undefined)}
              disabled={isSaving || isSaved}
              className="bg-emerald-600 hover:bg-emerald-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSaving ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Save className="w-4 h-4 mr-2" />
              )}
              {isSaving ? "Saving..." : isSaved ? "Saved" : mode === 'edit' ? "Save Changes" : "Save"}
            </Button>
          <Button variant="ghost" onClick={onClose} className="text-slate-400 hover:text-white">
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
          {/* SEO Metadata Preview - only in preview mode */}
          {mode === 'preview' && (title || description) && (
            <div className="p-6">
              <div className="max-w-4xl mx-auto">
                <div className="bg-gradient-to-r from-slate-900/95 to-slate-800/95 backdrop-blur-sm rounded-xl border border-slate-700/50 shadow-2xl p-6 mb-6">
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-purple-400" />
                    Generated SEO Metadata
                  </h3>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {title && (
                      <div className="bg-slate-800/60 backdrop-blur-sm rounded-lg p-4 border border-purple-500/30 shadow-lg">
                        <div className="text-sm font-medium text-purple-300 mb-2 flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                          Title ({title.length} chars)
                        </div>
                        <div className="text-white font-medium leading-tight text-lg">{title}</div>
                      </div>
                    )}
                    {description && (
                      <div className="bg-slate-800/60 backdrop-blur-sm rounded-lg p-4 border border-cyan-500/30 shadow-lg">
                        <div className="text-sm font-medium text-cyan-300 mb-2 flex items-center gap-2">
                          <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                          Description ({description.length} chars)
                        </div>
                        <div className="text-slate-200 leading-relaxed">{description}</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
          <BlogPreview jsx={editedCode} />
        </div>
      </div>

      {/* Floating Enhance Button - only in preview mode */}
      {mode === 'preview' && onEnhance && (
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
                <textarea
                  value={extraPrompt}
                  onChange={(e) => setExtraPrompt(e.target.value)}
                  placeholder="How should I improve this?"
                  className="w-full h-20 text-sm text-slate-300 bg-slate-800/50 border border-slate-600/30 rounded px-3 py-2 resize-none focus:outline-none focus:border-purple-500/50 placeholder:text-slate-500"
                  onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleEnhance()}
                />
                <Button
                  onClick={handleEnhance}
                  disabled={isEnhancing}
                  className="w-full mt-3 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700"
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
      )}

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
                      setEditedCode(jsx);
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
                {onEnhance && generateImprovementPrompt && (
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
{generateImprovementPrompt ? (() => {
  const fullPrompt = generateImprovementPrompt();
  // Show first 300 chars of the prompt with JSX code included
  return fullPrompt.length > 300 ? fullPrompt.substring(0, 300) + '...' : fullPrompt;
})() : `Please improve this React JSX blog component based on the following requirements:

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
                )}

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