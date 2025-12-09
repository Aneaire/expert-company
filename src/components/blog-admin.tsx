'use client';

import { useUser } from '@clerk/nextjs';
import { BlogEditor } from '@/components/blog-editor';
import { Button } from '@/components/ui/button';
import { Terminal } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface BlogAdminProps {
  blogSlug: string;
  blogTitle: string;
  blogContent: string;
}

export function BlogAdmin({ blogSlug, blogTitle, blogContent }: BlogAdminProps) {
  const { user, isLoaded: isUserLoaded } = useUser();
  const [showEditor, setShowEditor] = useState(false);

  // Check if user is admin
  const isAdmin = isUserLoaded && user && user.publicMetadata?.role === 'admin';

  const handleContentUpdated = (newContent: string) => {
    // Force a page reload to show updated content
    window.location.reload();
  };

  if (!isAdmin) {
    return null;
  }

  return (
    <>
      {/* Admin Edit Button */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="fixed top-24 right-6 z-50"
      >
        <Button
          onClick={() => setShowEditor(true)}
          className="bg-green-700 hover:bg-green-800 text-white shadow-lg shadow-green-500/25 p-4 rounded-full border-2 border-white/30 hover:scale-110 transition-transform"
          size="icon"
          title="Edit Blog Content (Admin Only)"
        >
          <Terminal className="w-6 h-6" />
        </Button>
      </motion.div>

      {/* Blog Editor Modal */}
      <BlogEditor
        isOpen={showEditor}
        onClose={() => setShowEditor(false)}
        htmlContent={blogContent}
        blogSlug={blogSlug}
        blogTitle={blogTitle}
        onContentUpdated={handleContentUpdated}
      />
    </>
  );
}