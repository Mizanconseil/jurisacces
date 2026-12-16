import Link from 'next/link';
import { MATIERES } from '@/lib/legal-data';
import { BookOpen, ChevronRight } from 'lucide-react';

export const metadata = {
  title: 'Cours — JurisAccès',
  description: 'Cours de droit complets niveau L1-CRFPA, rédigés par IA au niveau des meilleurs manuels universitaires.',
};

export default function CoursPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-2">
          <BookOpen className="w-5 h-5" style={{ color: '#2563eb' }} />
          <h1 className="text-2xl font-bold" style={{ color: '#1e3a5f' }}>Cours de droit</h1>
        </div>
        <p className="text-sm max-w-2xl" style={{ color: '#64748b' }}>
          Cours complets rédigés par IA au niveau des manuels Dalloz Précis et LGDJ Traités.
          Chaque chapitre couvre la doctrine, la jurisprudence de référence et la méthode d&apos;examen.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MATIERES.map((matiere) => (
          <div
            key={matiere.id}
            className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-md transition-shadow"
          >
            {/* Header */}
            <div className="px-5 pt-5 pb-4" style={{ borderLeft: `4px solid ${matiere.color}` }}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-bold text-base mb-1" style={{ color: '#1e3a5f' }}>
                    {matiere.title}
                  </h2>
                  <p className="text-xs" style={{ color: '#64748b' }}>{matiere.description}</p>
                </div>
                <span
                  className="text-xs font-medium px-2 py-0.5 rounded-full whitespace-nowrap"
                  style={{ backgroundColor: matiere.colorLight, color: matiere.color }}
                >
                  {matiere.chapitres.length} chapitres
                </span>
              </div>
            </div>

            {/* Chapters */}
            <div className="border-t border-slate-100 divide-y divide-slate-100">
              {matiere.chapitres.map((ch) => (
                <Link
                  key={ch.id}
                  href={`/cours/${matiere.id}/${ch.id}`}
                  className="flex items-center justify-between px-5 py-3 hover:bg-slate-50 transition-colors group"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate" style={{ color: '#1e293b' }}>{ch.title}</p>
                    <p className="text-xs truncate" style={{ color: '#94a3b8' }}>{ch.desc}</p>
                  </div>
                  <div className="flex items-center gap-2 ml-3 shrink-0">
                    <span
                      className="text-xs px-1.5 py-0.5 rounded"
                      style={{ backgroundColor: matiere.colorLight, color: matiere.color }}
                    >
                      {ch.niveau}
                    </span>
                    <ChevronRight
                      className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ color: '#94a3b8' }}
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
