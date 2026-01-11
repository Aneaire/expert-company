"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Edit2, Trash2, User, Check, X } from "lucide-react";

export interface Author {
  _id?: string;  // Convex ID
  id?: string;   // Legacy support
  name: string;
  age: number;
  bio?: string;
  avatar?: string;
}

interface AuthorCardProps {
  author: Author;
  isSelected?: boolean;
  onSelect?: (author: Author) => void;
  onEdit?: (author: Author) => void;
  onDelete?: (id: string) => void;
  showActions?: boolean;
}

export function AuthorCard({ 
  author, 
  isSelected, 
  onEdit, 
  onDelete, 
  showActions = true 
}: AuthorCardProps) {
  return (
    <Card className={`relative transition-all duration-300 backdrop-blur-sm ${
      isSelected 
        ? 'ring-2 ring-purple-500 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border-purple-500/30' 
        : 'bg-slate-800/40 border-white/5 hover:bg-slate-800/60 hover:shadow-lg hover:shadow-purple-500/5 hover:-translate-y-1'
    }`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-base text-white">Author: {author.name}</h3>
            </div>
          </div>
          
          {showActions && (
            <div className="flex gap-2">
              {onEdit && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onEdit(author)}
                  className="text-gray-400 hover:text-white hover:bg-white/10"
                >
                  <Edit2 className="w-4 h-4" />
                </Button>
              )}
              {onDelete && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onDelete(author._id || author.id || '')}
                  className="text-gray-400 hover:text-red-400 hover:bg-red-400/10"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              )}
            </div>
          )}
        </div>
        
        {isSelected && (
          <div className="absolute top-2 right-2">
            <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
              <Check className="w-4 h-4 text-white" />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

interface AuthorFormProps {
  author?: Author;
  onSave: (author: Omit<Author, 'id'>) => void;
  onCancel: () => void;
}

export function AuthorForm({ author, onSave, onCancel }: AuthorFormProps) {
  const [formData, setFormData] = useState({
    name: author?.name || '',
    age: author?.age || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name.trim() && formData.age) {
      onSave({
        name: formData.name.trim(),
        age: parseInt(formData.age.toString())
      });
    }
  };

  return (
    <Card className="bg-slate-800/50 border-white/10">
      <CardHeader className="pb-4">
        <CardTitle className="text-white">
          {author ? 'Edit Author' : 'Add New Author'}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <Label htmlFor="name" className="text-white">Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter author name"
              className="bg-slate-900 border-white/10 text-white placeholder:text-gray-500"
              required
            />
          </div>
          
          <div>
            <Label htmlFor="age" className="text-white">Age</Label>
            <Input
              id="age"
              type="number"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: e.target.value })}
              placeholder="Enter author age"
              className="bg-slate-900 border-white/10 text-white placeholder:text-gray-500"
              min="1"
              max="150"
              required
            />
          </div>
          
          <div className="flex gap-2 pt-3">
            <Button
              type="submit"
              className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white px-4 py-2"
            >
              {author ? 'Update' : 'Add'} Author
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={onCancel}
              className="text-gray-400 hover:text-white hover:bg-white/10 px-4 py-2"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

interface AuthorManagerProps {
  selectedAuthor?: Author;
  onAuthorSelect: (author: Author) => void;
}

export function AuthorManager({ 
  selectedAuthor, 
  onAuthorSelect 
}: AuthorManagerProps) {
  const [authors, setAuthors] = useState<Author[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddingAuthor, setIsAddingAuthor] = useState(false);
  const [editingAuthor, setEditingAuthor] = useState<Author | null>(null);

  // Fetch authors from API
  const fetchAuthors = async () => {
    try {
      const response = await fetch('/api/authors');
      if (response.ok) {
        const data = await response.json();
        setAuthors(data);
      }
    } catch (error) {
      console.error('Error fetching authors:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAuthors();
  }, []);

  const handleAddAuthor = async (authorData: Omit<Author, '_id' | 'id'>) => {
    try {
      const response = await fetch('/api/authors', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(authorData),
      });

      if (response.ok) {
        const newAuthor = await response.json();
        setAuthors([...authors, newAuthor]);
        setIsAddingAuthor(false);
      } else {
        const error = await response.json();
        alert(`Error: ${error.error}`);
      }
    } catch (error) {
      console.error('Error adding author:', error);
      alert('Failed to add author');
    }
  };

  const handleEditAuthor = async (authorData: Omit<Author, '_id' | 'id'>) => {
    if (!editingAuthor) return;
    const authorId = editingAuthor._id || editingAuthor.id;
    
    try {
      const response = await fetch(`/api/authors/${authorId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(authorData),
      });

      if (response.ok) {
        const updatedAuthor = await response.json();
        const updatedAuthors = authors.map(author =>
          (author._id || author.id) === authorId ? updatedAuthor : author
        );
        setAuthors(updatedAuthors);
        setEditingAuthor(null);
        
        // Update selected author if it was edited
        if ((selectedAuthor?._id || selectedAuthor?.id) === authorId) {
          onAuthorSelect(updatedAuthor);
        }
      } else {
        const error = await response.json();
        alert(`Error: ${error.error}`);
      }
    } catch (error) {
      console.error('Error updating author:', error);
      alert('Failed to update author');
    }
  };

  const handleDeleteAuthor = async (id: string) => {
    try {
      const response = await fetch(`/api/authors/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        const updatedAuthors = authors.filter(author => (author._id || author.id) !== id);
        setAuthors(updatedAuthors);
        
        if ((selectedAuthor?._id || selectedAuthor?.id) === id) {
          onAuthorSelect(updatedAuthors[0]);
        }
      } else {
        const error = await response.json();
        alert(`Error: ${error.error}`);
      }
    } catch (error) {
      console.error('Error deleting author:', error);
      alert('Failed to delete author');
    }
  };

  return (
    <div className="space-y-4">

      
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white">Author Profiles</h2>
            <p className="text-gray-400 text-sm">Manage author profiles and select for blog generation</p>
          </div>
          <Button
            onClick={() => setIsAddingAuthor(true)}
            className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white px-4 py-2"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Author
          </Button>
        </div>

      {isAddingAuthor && (
        <AuthorForm
          onSave={handleAddAuthor}
          onCancel={() => setIsAddingAuthor(false)}
        />
      )}

      {editingAuthor && (
        <AuthorForm
          author={editingAuthor}
          onSave={handleEditAuthor}
          onCancel={() => setEditingAuthor(null)}
        />
      )}

      {isLoading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
        </div>
      ) : authors.length === 0 && !isAddingAuthor ? (
        <Card className="bg-slate-800/30 border-white/10">
          <CardContent className="p-8 text-center">
            <User className="w-10 h-10 text-gray-500 mx-auto mb-3" />
            <h3 className="text-base font-semibold text-white mb-2">No Authors Yet</h3>
            <p className="text-gray-400 text-sm mb-4">Create your first author profile to get started</p>
            <Button
              onClick={() => setIsAddingAuthor(true)}
              variant="outline"
              className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10 px-4 py-2"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Author
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {authors.map((author) => (
            <div
              key={author._id || author.id}
              onClick={() => onAuthorSelect(author)}
              className="cursor-pointer"
            >
              <AuthorCard
                author={author}
                isSelected={(selectedAuthor?._id || selectedAuthor?.id) === (author._id || author.id)}
                onSelect={onAuthorSelect}
                onEdit={setEditingAuthor}
                onDelete={handleDeleteAuthor}
              />
            </div>
          ))}
        </div>
      )}

      {selectedAuthor && (
        <Card className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border-purple-500/30">
          <CardContent className="p-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-full flex items-center justify-center">
                <User className="w-3 h-3 text-white" />
              </div>
              <div>
                <p className="text-xs text-gray-400">Selected Author</p>
                        <p className="text-white font-medium text-sm">Author: {selectedAuthor.name}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}