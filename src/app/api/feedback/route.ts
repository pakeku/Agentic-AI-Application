import { NextResponse } from 'next/server';
import { auth0 } from '@/lib/auth0';
import { createPost } from '@/services/posts.service';
import { db } from '@/database';
import { postsTable, usersTable } from '@/database/schema';
import { eq, sql } from 'drizzle-orm';

export async function POST(request: Request) {
  const session = await auth0.getSession();

  if (!session) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const body = await request.json();
  const title = String(body.title || '').trim();
  const content = String(body.content || '').trim();

  if (!title || !content) {
    return NextResponse.json({ error: 'Missing title or content' }, { status: 400 });
  }

  // Ensure user exists in users_table; create or reuse existing user record
  const email = session.user.email as string;
  const name = session.user.name || session.user.email || 'Anonymous';

  // Try to find user id
  const found = await db.select({ id: usersTable.id }).from(usersTable).where(eq(usersTable.email, email));

  let userId: number | undefined = undefined;

  if (found && found.length > 0) {
    userId = found[0].id as number;
  } else {
    // insert a minimal user record and return the inserted id
    const res = await db.insert(usersTable).values({ name: String(name), email: String(email), age: 0 }).returning({ id: usersTable.id });
    // The returning result may be an array of rows or a single row depending on the DB driver; normalize it.
    if (Array.isArray(res) && res.length > 0) {
      userId = Number(res[0].id);
    } else {
      const unknownRes = res as unknown;
      if (unknownRes && typeof unknownRes === 'object' && 'id' in (unknownRes as Record<string, unknown>)) {
        userId = Number((unknownRes as Record<string, unknown>)['id']);
      }
    }
  }

  if (!userId) {
    return NextResponse.json({ error: 'Could not resolve user' }, { status: 500 });
  }

  await createPost({ title, content, userId });

  return NextResponse.json({ ok: true });
}

export async function GET() {
  // Return all posts joined with user name and createdAt, ordered desc
  const rows = await db
    .select({
      id: postsTable.id,
      title: postsTable.title,
      content: postsTable.content,
      createdAt: postsTable.createdAt,
      userId: postsTable.userId,
      userName: usersTable.name,
      userEmail: usersTable.email,
    })
    .from(postsTable)
    .leftJoin(usersTable, eq(postsTable.userId, usersTable.id))
    .orderBy(sql`${postsTable.createdAt} desc`);

  return NextResponse.json(rows);
}
