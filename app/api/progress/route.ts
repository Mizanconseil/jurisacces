import { auth, clerkClient } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

export async function GET() {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ completed: [] });

  const client = await clerkClient();
  const user = await client.users.getUser(userId);
  const completed = (user.publicMetadata?.completedChapters as string[]) ?? [];
  return NextResponse.json({ completed });
}

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: 'Non authentifié' }, { status: 401 });

  const { chapterId, done } = await req.json() as { chapterId: string; done: boolean };

  const client = await clerkClient();
  const user = await client.users.getUser(userId);
  const current = (user.publicMetadata?.completedChapters as string[]) ?? [];

  const updated = done
    ? Array.from(new Set([...current, chapterId]))
    : current.filter((id) => id !== chapterId);

  await client.users.updateUserMetadata(userId, {
    publicMetadata: { completedChapters: updated },
  });

  return NextResponse.json({ completed: updated });
}
