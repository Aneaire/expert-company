"use client";

import { useMemo } from "react";

interface BlogPreviewProps {
  jsx: string;
}

export function BlogPreview({ jsx }: BlogPreviewProps) {
  const renderedContent = useMemo(() => {
    try {
      // Create a more sophisticated JSX to HTML converter
      let html = jsx;

      // Remove JSX comments {/* comment */} more robustly
      html = html.replace(/{\/\*[^}]*\*\/}/g, '');
      html = html.replace(/{\/\*[\s\S]*?\*\/}/g, '');
      html = html.replace(/\/\/.*$/gm, '');
      
      // Additional cleanup for any remaining comment patterns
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
      
      // Remove React-specific props and event handlers
      html = html.replace(/\s\w+={[^}]*}/g, '');
      
      // Handle style objects (basic conversion)
      html = html.replace(/style={{([^}]*)}}/g, (match, styleContent) => {
        try {
          // Simple style object to CSS string conversion
          const styles = styleContent
            .replace(/['"]/g, '')
            .split(',')
            .map((style: string) => {
              const [key, value] = style.split(':').map((s: string) => s.trim());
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

      // Clean up any remaining JSX syntax and comment artifacts
      html = html.replace(/\s{2,}/g, ' ');
      html = html.replace(/{\s*\/\*.*?\*\/\s*}/g, '');
      html = html.replace(/{\s*\/\*.*?$/gm, '');
      html = html.replace(/.*?\*\/\s*}/g, '');
      html = html.trim();

      // Debug: Log if img tags are found
      const imgMatches = html.match(/<img[^>]*>/g);
      if (imgMatches) {
        console.log('🖼️ Found img tags:', imgMatches);
      }

      return html;
    } catch (error) {
      console.error("Error rendering preview:", error);
      return '<div class="p-4 border border-red-200 rounded bg-red-50 text-red-700">Error rendering preview. Please check the JSX code.</div>';
    }
  }, [jsx]);

  // Test with correct image path
  const testJSX = `<div>
    <img src="/images/3ca3a068-20a6-4224-a554-b36712d2579e.png" alt="Test" className="w-full h-64 object-cover rounded-xl mb-8 border border-white/10" />
    <p className="text-white">Test content with image</p>
  </div>`;

  const testHTML = useMemo(() => {
    let html = testJSX;
    html = html.replace(/className=/g, 'class=');
    html = html.replace(/(\w+)([^>]*)\/>/g, (match, tagName, attrs) => {
      if (tagName.toLowerCase() === 'img') {
        return `<${tagName.toLowerCase()}${attrs}>`;
      }
      return `<${tagName.toLowerCase()}${attrs}></${tagName.toLowerCase()}>`;
    });
    return html;
  }, []);

  return (
    <div 
      className="max-w-none"
      dangerouslySetInnerHTML={{ __html: renderedContent }}
    />
  );
}