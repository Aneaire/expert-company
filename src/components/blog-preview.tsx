"use client";

import { useMemo } from "react";

interface BlogPreviewProps {
  jsx: string;
}

export function BlogPreview({ jsx }: BlogPreviewProps) {
  console.log("BlogPreview received JSX length:", jsx.length, "hash:", jsx.substring(0, 50));
  console.log("BlogPreview key changed, re-rendering with new content");

  const renderedContent = useMemo(() => {
    try {
      console.log("Processing JSX in BlogPreview, length:", jsx.length);
      // Create a more sophisticated JSX to HTML converter
      let html = jsx;

      // Remove any leading artifacts before the first HTML tag
      html = html.trim();
      // More specific: remove everything before <article (case-insensitive)
      html = html.replace(/^.*?(<article)/i, '$1');
      // Fallback: if no article found, remove everything before any HTML tag
      if (!html.startsWith('<article') && !html.startsWith('<div')) {
        html = html.replace(/^.*?(<)/, '$1');
      }

      // Decode HTML entities that might be in the JSX
      html = html.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"');

      // Enhanced JSX comment removal
      html = html.replace(/{\/\*[\s\S]*?\*\/}/g, '');
      html = html.replace(/{\/\*[^}]*\*\/}/g, '');
      html = html.replace(/\/\/.*$/gm, '');

      // Clean up comment artifacts
      html = html.replace(/{\s*\/\*/g, '');
      html = html.replace(/\*\/\s*}/g, '');

      // Handle className to class conversion
      html = html.replace(/className=/g, 'class=');

      // Handle React fragments
      html = html.replace(/<>/g, '<div>').replace(/<\/>/g, '</div>');

      // Handle self-closing tags (preserve img tags as self-closing)
      html = html.replace(/(\w+)([^>]*)\/>/g, (match, tagName, attrs) => {
        if (tagName.toLowerCase() === 'img') {
          return `<${tagName.toLowerCase()}${attrs}>`;
        }
        return `<${tagName.toLowerCase()}${attrs}></${tagName.toLowerCase()}>`;
      });

      // Remove React-specific props and event handlers more comprehensively
      html = html.replace(/\s(?:on\w+|key|ref)={[^}]*}/g, '');
      html = html.replace(/\s\w+={[^}]*}/g, (match) => {
        // Keep style and src attributes
        if (match.includes('style=') || match.includes('src=')) {
          return match;
        }
        return '';
      });

      // Handle style objects (improved conversion)
      html = html.replace(/style={{([^}]*)}}/g, (match, styleContent) => {
        try {
          // More robust style object to CSS string conversion
          const styles = styleContent
            .replace(/['"]/g, '')
            .replace(/`/g, '') // remove backticks
            .split(',')
            .map((style: string) => style.trim())
            .map((style: string) => {
              const colonIndex = style.indexOf(':');
              if (colonIndex === -1) return '';
              const key = style.substring(0, colonIndex).trim();
              const value = style.substring(colonIndex + 1).trim();
              if (key && value) {
                const cssKey = key.replace(/([A-Z])/g, '-$1').toLowerCase();
                return `${cssKey}: ${value}`;
              }
              return '';
            })
            .filter(Boolean)
            .join('; ');
          return `style="${styles}"`;
        } catch {
          return '';
        }
      });

      // Clean up any remaining JSX syntax and artifacts
      html = html.replace(/\s{2,}/g, ' ');
      html = html.replace(/{\s*\/\*.*?\*\/\s*}/g, '');
      html = html.replace(/{\s*\/\*.*?$/gm, '');
      html = html.replace(/.*?\*\/\s*}/g, '');
      html = html.trim();

      // Validate basic HTML structure
      if (!html.includes('<') || !html.includes('>')) {
        throw new Error('Invalid JSX structure - no HTML tags found');
      }

      // Additional validation for expected structure
      const hasValidStructure = html.includes('<article') || html.includes('<div');
      if (!hasValidStructure) {
        console.warn('BlogPreview: Invalid JSX structure detected, content may not render correctly');
        return '<div class="p-4 border border-red-500/30 rounded-lg bg-red-500/10 text-red-400"><div class="font-semibold mb-2">Content Structure Warning</div><div class="text-sm">The generated content may have formatting issues. If you see extra symbols, please regenerate the blog.</div></div>';
      }

      // Debug: Log if img tags are found
      const imgMatches = html.match(/<img[^>]*>/g);
      if (imgMatches) {
        console.log('🖼️ Found img tags:', imgMatches);
      }

      console.log("Successfully processed JSX, output length:", html.length);
      return html;
    } catch (error) {
      console.error("Error rendering preview:", error);
      return '<div class="p-4 border border-red-500/30 rounded-lg bg-red-500/10 text-red-400"><div class="font-semibold mb-2">Preview Error</div><div class="text-sm">Unable to render the enhanced content. The JSX may have formatting issues.</div><div class="text-xs mt-2 opacity-75">Try regenerating the blog or using a simpler enhancement prompt.</div></div>';
    }
  }, [jsx]);

  return (
    <div className="max-w-none">
      <div dangerouslySetInnerHTML={{ __html: renderedContent }} />
      {/* Debug info */}
      <div className="mt-4 p-2 bg-gray-800 text-xs text-gray-400 border-t border-gray-700">
        Debug: JSX length: {jsx.length} | Rendered length: {renderedContent.length}
      </div>
    </div>
  );
}