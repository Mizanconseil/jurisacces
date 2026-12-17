import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ completed: [] });

  const { data } = await supabase
    .from('progress')
    .select('chapter_id')
    .eq('user_id', user.id);

  return NextResponse.json({ completed: (data ?? []).map((r) => r.chapter_id) });
}

export async function POST(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Non authentifié' }, { status: 401 });

  const { chapterId, done } = await req.json() as { chapterId: string; done: boolean };

  if (done) {
    await supabase.from('progress').upsert({ user_id: user.id, chapter_id: chapterId });
  } else {
    await supabase.from('progress').delete().eq('user_id', user.id).eq('chapter_id', chapterId);
  }

  const { data } = await supabase
    .from('progress')
    .select('chapter_id')
    .eq('user_id', user.id);

  return NextResponse.json({ completed: (data ?? []).map((r) => r.chapter_id) });
}
