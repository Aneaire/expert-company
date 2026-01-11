"use client";

import Link from "next/link";
import { Clock, Calendar } from "lucide-react";

interface RelatedPost {
  slug: string;
  title: string;
  description?: string;
  readingTime?: number;
  featuredImage?: string;
}

interface BlogRelatedPostsProps {
  posts: RelatedPost[];
}

export function BlogRelatedPosts({ posts }: BlogRelatedPostsProps) {
  if (!posts || posts.length === 0) return null;

  const formatReadingTime = (minutes?: number) => {
    if (!minutes) return '';
    return `${minutes} min read`;
  };

  return (
    <section className="my-16 md:my-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-8 md:mb-10">
          Related Posts
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blogs/${post.slug}`}
              className="group bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden hover:border-purple-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20"
            >
              {post.featuredImage && (
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.featuredImage}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
              )}

              <div className="p-6">
                <h3 className="text-lg font-semibold text-white mb-3 line-clamp-2 group-hover:text-purple-300 transition-colors">
                  {post.title}
                </h3>

                {post.description && (
                  <p className="text-gray-400 text-sm line-clamp-2 mb-4">
                    {post.description}
                  </p>
                )}

                <div className="flex items-center gap-4 text-xs text-gray-500">
                  {post.readingTime && (
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatReadingTime(post.readingTime)}
                    </div>
                  )}
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    Read Post
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
