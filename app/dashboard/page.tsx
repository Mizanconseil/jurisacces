'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  MessageSquare,
  BookOpen,
  Layers,
  Users,
  Library,
  TrendingUp,
  ChevronRight,
  Loader2,
  UserCircle,
} from 'lucide-react';

const MATIERES_CONFIG = [
  { id: 'droit-civil', title: 'Droit civil', color: '#2563eb', total: 6 },
  { id: 'droit-penal', title: 'Droit pénal', color: '#dc2626', total: 4 },
  { id: 'droit-administratif', title: 'Droit administratif', color: '#7c3aed', total: 5 },
  { id: 'droit-constitutionnel', title: 'Droit constitutionnel', color: '#0891b2', total: 4 },
  { id: 'droit-commercial', title: 'Droit commercial', color: '#d97706', total: 4 },
  { id: 'procedure-civile', title: 'Procédure civile', color: '#16a34a', total: 3 },
  { id: 'droit-du-travail', title: 'Droit du travail', color: '#ea580c', total: 3 },
  { id: 'droit-ue', title: "Droit de l'UE", color: '#4f46e5', total: 3 },
  { id: 'culture-generale', title: 'Culture générale', color: '#0f766e', total: 6 },
];

const TOTAL_CHAPITRES = MATIERES_CONFIG.reduce((s, m) => s + m.total, 0);

const CHAPTER_TO_MATIERE: Record<string, string> = {
  'obligations-contractuelles': 'droit-civil',
  'responsabilite-civile': 'droit-civil',
  'droit-des-biens': 'droit-civil',
  'personnes-et-famille': 'droit-civil',
  'successions': 'droit-civil',
  'suretes': 'droit-civil',
  'general': 'droit-penal',
  'atteintes-aux-personnes': 'droit-penal',
  'atteintes-aux-biens': 'droit-penal',
  'penal-des-affaires': 'droit-penal',
  'sources-et-principes': 'droit-administratif',
  'actes-administratifs': 'droit-administratif',
  'contrats-administratifs': 'droit-administratif',
  'responsabilite-administrative': 'droit-administratif',
  'contentieux-administratif': 'droit-administratif',
  'theorie-constitution': 'droit-constitutionnel',
  've-republique': 'droit-constitutionnel',
  'droits-fondamentaux': 'droit-constitutionnel',
  'qpc': 'droit-constitutionnel',
  'actes-et-commercants': 'droit-commercial',
  'societes-commerciales': 'droit-commercial',
  'procedures-collectives': 'droit-commercial',
  'instruments-paiement': 'droit-commercial',
  'instance': 'procedure-civile',
  'jugements': 'procedure-civile',
  'voies-de-recours': 'procedure-civile',
  'contrat-de-travail': 'droit-du-travail',
  'rupture-du-contrat': 'droit-du-travail',
  'relations-collectives': 'droit-du-travail',
  'institutions-ue': 'droit-ue',
  'sources-droit-ue': 'droit-ue',
  'libertes-fondamentales': 'droit-ue',
  'histoire-institutions': 'culture-generale',
  'philosophie-droit': 'culture-generale',
  'grands-systemes-juridiques': 'culture-generale',
  'questions-sociales': 'culture-generale',
  'europe-et-monde': 'culture-generale',
  'numerique-et-droit': 'culture-generale',
};

const MODULES = [
  { icon: MessageSquare, label: 'Chat IA', href: '/chat', color: '#2563eb' },
  { icon: BookOpen, label: 'Exercices', href: '/exercices', color: '#7c3aed' },
  { icon: Layers, label: 'Flashcards', href: '/flashcards', color: '#0891b2' },
  { icon: Users, label: 'Stages', href: '/stages', color: '#16a34a' },
  { icon: Library, label: 'Bibliothèque', href: '/bibliotheque', color: '#ea580c' },
];

const RECOMMENDED = [
  { type: 'Cas pratique', subject: 'Responsabilité délictuelle', level: 'M1', slug: 'cas-pratique' },
  { type: 'QCM', subject: 'Droit pénal général', level: 'L3', slug: 'qcm' },
  { type: "Commentaire d'arrêt", subject: 'Contrat de vente', level: 'L2', slug: 'commentaire-arret' },
];

export default function DashboardPage() {
  const [completed, setCompleted] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [notLoggedIn, setNotLoggedIn] = useState(false);
  const [today, setToday] = useState('');

  useEffect(() => {
    setToday(new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));
    fetch('/api/progress')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.completed)) {
          setCompleted(d.completed);
          if (d.completed.length === 0) {
            // Could be not logged in or simply no progress yet — check via a secondary flag if API sets one
            // We show the dashboard either way, just with 0% progress
          }
        } else {
          setNotLoggedIn(true);
        }
      })
      .catch(() => setNotLoggedIn(true))
      .finally(() => setLoading(false));
  }, []);

  function countForMatiere(matiereId: string): number {
    return completed.filter((chId) => {
      // Support both "chapter-id" and "matiere-id/chapter-id" formats
      if (chId.includes('/')) {
        return chId.startsWith(matiereId + '/');
      }
      return CHAPTER_TO_MATIERE[chId] === matiereId;
    }).length;
  }

  const totalCompleted = completed.length;

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex justify-center">
        <Loader2 className="w-6 h-6 animate-spin" style={{ color: '#2563eb' }} />
      </div>
    );
  }

  if (notLoggedIn) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <UserCircle className="w-14 h-14 mx-auto mb-4" style={{ color: '#94a3b8' }} />
        <h2 className="text-xl font-bold mb-2" style={{ color: '#1e3a5f' }}>Connectez-vous pour accéder à votre tableau de bord</h2>
        <p className="text-sm mb-6" style={{ color: '#64748b' }}>Votre progression est sauvegardée automatiquement dès que vous avez un compte.</p>
        <Link href="/" className="inline-block px-6 py-2.5 rounded-lg text-white font-medium text-sm" style={{ backgroundColor: '#1e3a5f' }}>
          Créer un compte gratuit
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: '#1e3a5f' }}>
          Tableau de bord
        </h1>
        <p className="text-sm mt-1 capitalize" style={{ color: '#64748b' }}>
          {today}
        </p>
      </div>

      {/* Stat globale */}
      <div className="mb-8 p-5 rounded-xl border border-blue-100 flex items-center gap-4" style={{ backgroundColor: '#eff6ff' }}>
        <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: '#2563eb' }}>
          <BookOpen className="w-6 h-6 text-white" />
        </div>
        <div>
          <p className="text-2xl font-bold" style={{ color: '#1e3a5f' }}>
            {totalCompleted} <span className="text-base font-normal" style={{ color: '#64748b' }}>/ {TOTAL_CHAPITRES} chapitres terminés</span>
          </p>
          <div className="mt-2 h-2 rounded-full bg-blue-100 overflow-hidden w-64">
            <div
              className="h-full rounded-full"
              style={{ width: `${Math.round(totalCompleted / TOTAL_CHAPITRES * 100)}%`, backgroundColor: '#2563eb' }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Progression */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center gap-2 mb-5">
              <TrendingUp className="w-5 h-5" style={{ color: '#2563eb' }} />
              <h2 className="font-semibold" style={{ color: '#1e3a5f' }}>
                Progression par matière
              </h2>
            </div>
            <div className="space-y-4">
              {MATIERES_CONFIG.map(({ id, title, color, total }) => {
                const done = countForMatiere(id);
                const percent = total > 0 ? Math.round((done / total) * 100) : 0;
                return (
                  <div key={id}>
                    <div className="flex justify-between text-sm mb-1">
                      <span style={{ color: '#1e293b' }}>{title}</span>
                      <span style={{ color: '#64748b' }}>{done}/{total} · {percent} %</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${percent}%`, backgroundColor: color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-8">
          {/* Accès rapide */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="font-semibold mb-4" style={{ color: '#1e3a5f' }}>
              Accès rapide
            </h2>
            <div className="space-y-2">
              {MODULES.map(({ icon: Icon, label, href, color }) => (
                <Link
                  key={href}
                  href={href}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${color}18` }}
                  >
                    <Icon className="w-4 h-4" style={{ color }} />
                  </div>
                  <span className="text-sm font-medium" style={{ color: '#1e293b' }}>
                    {label}
                  </span>
                  <ChevronRight className="w-4 h-4 ml-auto" style={{ color: '#94a3b8' }} />
                </Link>
              ))}
            </div>
          </div>

          {/* Exercices recommandés */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="font-semibold mb-4" style={{ color: '#1e3a5f' }}>
              Exercices recommandés
            </h2>
            <div className="space-y-3">
              {RECOMMENDED.map(({ type, subject, level, slug }, i) => (
                <Link
                  key={i}
                  href={`/exercices/${slug}`}
                  className="block p-3 rounded-lg border border-slate-200 hover:border-blue-300 hover:bg-blue-50 transition-colors"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-blue-700">{type}</span>
                    <span
                      className="text-xs px-1.5 py-0.5 rounded"
                      style={{ backgroundColor: '#f1f5f9', color: '#64748b' }}
                    >
                      {level}
                    </span>
                  </div>
                  <p className="text-sm font-medium" style={{ color: '#1e293b' }}>
                    {subject}
                  </p>
                </Link>
              ))}
              <Link
                href="/exercices"
                className="block text-center text-sm font-medium mt-2 py-2 rounded-lg hover:bg-slate-50 transition-colors"
                style={{ color: '#2563eb' }}
              >
                Voir tous les exercices →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
