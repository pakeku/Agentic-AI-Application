import { auth0 } from '@/lib/auth0';
import React from 'react';
import { headers } from 'next/headers';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import ClientPostForm, { Post } from '@/components/feedback-form';

async function getPosts(): Promise<Post[]> {
  // server-side fetch requires an absolute URL; construct one from incoming headers
  const hdrs = await headers();
  const host = (hdrs.get && hdrs.get('x-forwarded-host')) || (hdrs.get && hdrs.get('host')) || 'localhost:3000';
  const proto = (hdrs.get && hdrs.get('x-forwarded-proto')) || (hdrs.get && hdrs.get('x-forwarded-protocol')) || 'http';
  const base = `${proto}://${host}`;
  const url = new URL('/api/feedback', base).toString();

  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) return [];
  return res.json();
}

export default async function FeedbackPage() {
  const session = await auth0.getSession();
  const posts = (await getPosts()) || [];

  return (
    <div className="max-w-3xl mx-auto py-8">
      <h1 className="text-2xl font-semibold mb-4">Feedback / Suggestions</h1>

      {session ? (
        <div className="mb-6">
          <ClientPostForm />
        </div>
      ) : (
        <Card className="p-4 mb-6">Please log in to post feedback.</Card>
      )}

      <Card className="p-4">
        <h2 className="text-lg font-medium mb-2">All posts</h2>
        <ScrollArea className="h-96">
          <div className="space-y-4 p-2">
            {posts.length === 0 && <div className="text-sm text-zinc-600">No posts yet.</div>}
            {posts.map((p) => (
              <article key={p.id} className="border rounded p-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-semibold">{p.userName || p.userEmail || 'Unknown'}</div>
                  <time className="text-xs text-zinc-500">{new Date(p.createdAt).toLocaleString()}</time>
                </div>
                <h3 className="font-medium">{p.title}</h3>
                <p className="text-sm mt-1 whitespace-pre-wrap">{p.content}</p>
              </article>
            ))}
          </div>
        </ScrollArea>
      </Card>
    </div>
  );
}
