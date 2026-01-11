"use client";

import { useMemo } from "react";
import { List } from "lucide-react";

interface TOCItem {
  id: string;
  text: string;
  level: number;
}

interface BlogTOCProps {
  content: string;
}

export function BlogTOC({ content }: BlogTOCProps) {
  const tocItems = useMemo(() => {
    const parseTOC = (html: string): TOCItem[] => {
      const items: TOCItem[] = [];

      // Match h2 and h3 tags and capture the text content (group 3)
      const headingRegex = /<(h[23])([^>]*)>([^<]+)<\/\1>/gi;
      let match;
      let index = 0;
      while ((match = headingRegex.exec(html)) !== null) {
        const tag = match[1];
        const level = parseInt(tag[1]);
        const text = match[3].trim();
        const id = `toc-${index}-${text
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, '')
          .replace(/\s+/g, '-')
          .substring(0, 50)}`;

        items.push({ id, text, level });
        index++;
      }

      return items;
    };

    return parseTOC(content);
  }, [content]);

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  if (tocItems.length === 0) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8" suppressHydrationWarning>
      <div className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <List className="w-5 h-5 text-purple-400" />
          Table of Contents
        </h2>
        <ul className="space-y-2 columns-1 sm:columns-2">
          {tocItems.map((item) => (
            <li key={item.id} className="break-inside-avoid">
              <button
                onClick={() => scrollToHeading(item.id)}
                className={`
                  text-left text-gray-400 hover:text-purple-400 transition-colors
                  ${item.level === 3 ? 'ml-4 text-sm' : 'text-base'}
                `}
              >
                {item.level === 2 ? '- ' : '  - '}
                {item.text}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
