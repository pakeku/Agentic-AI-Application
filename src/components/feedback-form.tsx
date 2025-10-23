'use client';
import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

export type Post = {
  id: number;
  title: string;
  content: string;
  createdAt: string;
  userName?: string | null;
  userEmail?: string | null;
};

export default function ClientPostForm() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!title.trim() || !content.trim()) {
      setError('Please fill title and content');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data?.error || 'Failed');
      }

      setTitle('');
      setContent('');
      // simple reload to show new post
      window.location.reload();
    } catch (err: unknown) {
      setError((err as Error)?.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <Textarea placeholder="What's on your mind?" value={content} onChange={(e) => setContent(e.target.value)} />
      {error && <div className="text-sm text-red-600">{error}</div>}
      <div className="flex gap-2">
        <Button type="submit" disabled={loading}>{loading ? 'Posting...' : 'Post'}</Button>
      </div>
    </form>
  );
}
