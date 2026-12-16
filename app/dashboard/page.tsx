import Link from 'next/link';
import {
  MessageSquare,
  BookOpen,
  Layers,
  Users,
  Library,
  TrendingUp,
  AlertCircle,
  ChevronRight,
} from 'lucide-react';

const PROGRESS = [
  { subject: 'Droit civil', percent: 68, color: '#2563eb' },
  { subject: 'Droit pénal', percent: 45, color: '#7c3aed' },
  { subject: 'Droit administratif', percent: 32, color: '#0891b2' },
  { subject: 'Droit commercial', percent: 55, color: '#16a34a' },
  { subject: 'Procédure civile', percent: 20, color: '#ea580c' },
];

const MODULES = [
  { icon: MessageSquare, label: 'Chat IA', href: '/chat', color: '#2563eb' },
  { icon: BookOpen, label: 'Exercices', href: '/exercices', color: '#7c3aed' },
  { icon: Layers, label: 'Flashcards', href: '/flashcards', color: '#0891b2' },
  { icon: Users, label: 'Stages', href: '/stages', color: '#16a34a' },
  { icon: Library, label: 'Bibliothèque', href: '/bibliotheque', color: '#ea580c' },
];

const ERRORS = [
  { subject: 'Droit civil', note: 'Confusion entre nullité relative et nullité absolue [Art. 1179 C. civ.]', date: '14 déc. 2026' },
  { subject: 'Procédure civile', note: "Délai d'appel : 1 mois (non 2 mois) pour les décisions contradictoires [Art. 538 CPC]", date: '12 déc. 2026' },
  { subject: 'Droit pénal', note: "Éléments constitutifs de l'abus de bien social oubliés [Art. L. 241-3 C. com.]", date: '10 déc. 2026' },
];

const RECOMMENDED = [
  { type: 'Cas pratique', subject: 'Responsabilité délictuelle', level: 'M1' },
  { type: 'QCM', subject: 'Droit pénal général', level: 'L3' },
  { type: "Commentaire d'arrêt", subject: 'Contrat de vente', level: 'L2' },
];

export default function DashboardPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: '#1e3a5f' }}>
          Tableau de bord
        </h1>
        <p className="text-sm mt-1" style={{ color: '#64748b' }}>
          Semaine du 16 décembre 2026
        </p>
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
              {PROGRESS.map(({ subject, percent, color }) => (
                <div key={subject}>
                  <div className="flex justify-between text-sm mb-1">
                    <span style={{ color: '#1e293b' }}>{subject}</span>
                    <span style={{ color: '#64748b' }}>{percent} %</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${percent}%`, backgroundColor: color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Carnet d'erreurs */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center gap-2 mb-5">
              <AlertCircle className="w-5 h-5" style={{ color: '#dc2626' }} />
              <h2 className="font-semibold" style={{ color: '#1e3a5f' }}>
                Carnet d'erreurs récentes
              </h2>
            </div>
            <div className="space-y-3">
              {ERRORS.map(({ subject, note, date }, i) => (
                <div
                  key={i}
                  className="flex gap-3 p-3 rounded-lg"
                  style={{ backgroundColor: '#fef2f2' }}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold" style={{ color: '#dc2626' }}>
                        {subject}
                      </span>
                      <span className="text-xs" style={{ color: '#94a3b8' }}>
                        · {date}
                      </span>
                    </div>
                    <p className="text-sm" style={{ color: '#1e293b' }}>
                      {note}
                    </p>
                  </div>
                </div>
              ))}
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
              {RECOMMENDED.map(({ type, subject, level }, i) => (
                <Link
                  key={i}
                  href={`/exercices/${type.toLowerCase().replace(/\s+/g, '-').replace(/'/g, '')}`}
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
