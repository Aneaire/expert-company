"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Terminal, Save, X, Copy, Lightbulb, Loader2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

interface BlogEditorProps {
  isOpen: boolean;
  onClose: () => void;
  htmlContent: string;
  blogSlug: string;
  blogTitle: string;
  onContentUpdated: (newContent: string) => void;
}

// HTML formatter for better readability
const formatHTML = (html: string): string => {
  try {
    let formatted = html;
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

    const indentedLines = lines.map((line) => {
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
    console.warn('HTML formatting failed, returning original:', error);
    return html;
  }
};

// Generate improvement prompt for external AI platforms
const generateImprovementPrompt = (htmlContent: string, extraPrompt: string, blogTitle: string) => {
  return `Please improve this HTML blog post content based on the following requirements:

ORIGINAL HTML CONTENT:
${htmlContent}

CRITICAL OUTPUT REQUIREMENTS:
• Return ONLY the improved HTML content
• Maintain identical HTML structure and className attributes
• Start directly with the opening tag (usually <article> or similar)
• Return ONLY the inner HTML content that replaces the original

IMPROVEMENT REQUIREMENTS:
• Keep all class attributes and styling unchanged
• Preserve the semantic structure (article, sections, headings, etc.)
• Only modify text content, examples, and descriptions
• Ensure the HTML remains valid and accessible
• Improve readability, grammar, and content quality

BLOG TITLE: ${blogTitle}

EXTRA PROMPT: ${extraPrompt || '[Add your specific improvement instructions here]'}

Return ONLY the improved HTML content starting with the opening tag and ending with the closing tag. No additional text or explanations.`;
};

export function BlogEditor({
  isOpen,
  onClose,
  htmlContent,
  blogSlug,
  blogTitle,
  onContentUpdated
}: BlogEditorProps) {
  const [editedContent, setEditedContent] = useState('');
  const [extraPrompt, setExtraPrompt] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  // Initialize edited content when modal opens
  useEffect(() => {
    if (isOpen && htmlContent) {
      setEditedContent(formatHTML(htmlContent));
    }
  }, [isOpen, htmlContent]);

  const handleSave = async () => {
    if (!editedContent.trim()) {
      toast.error("Content cannot be empty");
      return;
    }

    setIsSaving(true);
    try {
      const response = await fetch(`/api/blogs/${blogSlug}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: editedContent }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to update blog');
      }

      onContentUpdated(editedContent);
      toast.success(`Blog "${blogTitle}" updated successfully!`);
      onClose();
    } catch (error) {
      console.error('Save error:', error);
      toast.error(error instanceof Error ? error.message : 'Failed to save changes');
    } finally {
      setIsSaving(false);
    }
  };

  const copyImprovementPrompt = () => {
    navigator.clipboard.writeText(generateImprovementPrompt(editedContent, extraPrompt, blogTitle));
    toast.success("Improvement prompt copied to clipboard");
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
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
               Edit Blog HTML
             </h3>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                onClick={handleSave}
                disabled={isSaving}
                className="bg-green-600 hover:bg-green-700 text-white disabled:opacity-50"
              >
                {isSaving ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Save className="w-4 h-4 mr-2" />
                )}
                {isSaving ? "Saving..." : "Save Changes"}
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  navigator.clipboard.writeText(editedContent);
                  toast.success("HTML copied to clipboard");
                }}
                className="text-slate-400 hover:text-slate-600"
              >
                <Copy className="w-4 h-4 mr-2" />
                Copy HTML
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={onClose}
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
                  onClick={copyImprovementPrompt}
                  className="text-slate-400 hover:text-slate-600 text-xs"
                >
                  <Copy className="w-3 h-3 mr-1" />
                  Copy Prompt
                </Button>
              </div>

              {/* Template Text */}
              <div className="text-xs text-slate-400 bg-slate-900/50 p-3 rounded border border-slate-600/30 font-mono whitespace-pre-wrap mb-3 max-h-32 overflow-y-auto custom-scrollbar">
{`Please improve this HTML blog post content based on the following requirements:

ORIGINAL HTML: [pasted below]

CRITICAL REQUIREMENTS:
• Return ONLY the improved HTML content
• Maintain identical HTML structure and class attributes
• Start directly with the opening tag
• Only modify text content and descriptions

IMPROVEMENT FOCUS:
• Improve readability, grammar, and content quality
• Keep all styling and structure unchanged`}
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

            {/* HTML Editor - Takes all remaining space */}
            <div className="flex-1 min-h-0">
              <textarea
                value={editedContent}
                onChange={(e) => setEditedContent(e.target.value)}
                className="w-full h-full p-6 text-sm text-slate-300 font-mono bg-slate-950 border-0 resize-none focus:outline-none custom-scrollbar"
                spellCheck={false}
                placeholder="Edit your blog HTML here..."
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}