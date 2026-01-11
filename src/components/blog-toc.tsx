"use client";

import { useEffect, useState, useMemo } from "react";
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
  const [activeId, setActiveId] = useState<string>("");

  const tocItems = useMemo(() => {
    const parseTOC = (html: string): TOCItem[] => {
      const items: TOCItem[] = [];

      // Match h2 and h3 tags and capture the text content (group 3)
      const headingRegex = /<(h[23])([^>]*)>([^<]+)<\/\1>/gi;
      let match;
      let index = 0;
      while ((match = headingRegex.exec(html)) !== null) {
        const tag = match[1];
        const level = parseInt(tag[1]); // Get the number from h2 or h3
        const text = match[3].trim(); // Text content is in group 3
        const id = `toc-${index}-${text
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, '')
          .replace(/\s+/g, '-')
          .substring(0, 50)}`; // Ensure unique ID with index prefix

        items.push({ id, text, level });
        index++;
      }

      return items;
    };

    return parseTOC(content);
  }, [content]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -80% 0px', threshold: 0 }
    );

    tocItems.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [tocItems]);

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
    <aside className="sticky top-24 max-w-xs w-full hidden lg:block order-2">
      <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <List className="w-5 h-5 text-purple-400 flex-shrink-0" />
          Table of Contents
        </h3>
        <nav className="space-y-2">
          <ul className="space-y-3">
            {tocItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollToHeading(item.id)}
                  className={`
                    text-left transition-all duration-200
                    ${item.level === 3 ? 'pl-4' : ''}
                    ${activeId === item.id
                      ? 'text-purple-400 font-medium'
                      : 'text-gray-400 hover:text-gray-200'
                    }
                  `}
                >
                  {item.text}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  );
}
