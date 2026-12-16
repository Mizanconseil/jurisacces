import { redirect, notFound } from 'next/navigation';
import { MATIERES } from '@/lib/legal-data';

export function generateStaticParams() {
  return MATIERES.map((m) => ({ matiere: m.id }));
}

export default async function MatierePage({ params }: { params: Promise<{ matiere: string }> }) {
  const { matiere } = await params;
  const mat = MATIERES.find((m) => m.id === matiere);
  if (!mat || mat.chapitres.length === 0) notFound();
  redirect(`/cours/${matiere}/${mat.chapitres[0].id}`);
}
