export const dynamic = 'force-dynamic';
import { notFound } from 'next/navigation';
import { MATIERES } from '@/lib/legal-data';
import CoursClient from './CoursClient';

export async function generateMetadata({ params }: { params: Promise<{ matiere: string; chapitre: string }> }) {
  const { matiere, chapitre } = await params;
  const mat = MATIERES.find((m) => m.id === matiere);
  const ch = mat?.chapitres.find((c) => c.id === chapitre);
  return {
    title: ch ? `${ch.title} — JurisAccès` : 'Cours — JurisAccès',
  };
}

export default async function ChapitreePage({
  params,
}: {
  params: Promise<{ matiere: string; chapitre: string }>;
}) {
  const { matiere, chapitre } = await params;
  const mat = MATIERES.find((m) => m.id === matiere);
  if (!mat) notFound();
  const ch = mat.chapitres.find((c) => c.id === chapitre);
  if (!ch) notFound();

  return <CoursClient matiere={mat} chapitre={ch} />;
}
