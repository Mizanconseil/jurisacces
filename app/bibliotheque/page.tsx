import { ExternalLink, CheckCircle, XCircle, AlertCircle, BookMarked } from 'lucide-react';
import { CODES } from '@/lib/legal-data';

const EXAM_ALERTS = [
  { exam: 'CRFPA', note: "Le Code civil, le Code pénal, le Code de procédure civile et le Code de procédure pénale sont autorisés. L'édition doit être vierge de toute annotation manuscrite." },
  { exam: 'L1 / L2 Droit civil', note: "Vérifiez auprès de votre UFR si l'édition annotée est admise ou non — les règles varient selon les universités." },
  { exam: 'Concours ENM', note: "Les codes autorisés varient selon les épreuves. Consultez le programme officiel de l'ENM pour l'année en cours." },
  { exam: 'Concours ENM — Auditeur de justice', note: "Codes autorisés selon les épreuves (note de synthèse, cas pratique). Vérifier impérativement la liste officielle publiée par l'ENM avant chaque session. Les codes doivent être vierges de toute annotation." },
  { exam: 'Attaché territorial / Administrateur de l\'État', note: "La note administrative et le cas pratique se font généralement sans documentation. La composition de droit public peut autoriser certains textes constitutionnels — vérifier le règlement de l'épreuve." },
];

const OCCASION_MOCK = [
  { title: 'Code civil 2025 (Dalloz)', price: 12, edition: '2025', condition: 'Bon état', city: 'Paris', note: 'Quelques surlignages discrets' },
  { title: "Code pénal 2024 (LexisNexis)", price: 8, edition: '2024', condition: 'Très bon état', city: 'Lyon', note: 'Vierge' },
  { title: 'Code du travail 2025 (Dalloz)', price: 15, edition: '2025', condition: 'Bon état', city: 'Toulouse', note: 'Post-its retirés' },
  { title: 'Code de procédure civile 2025 (Dalloz)', price: 11, edition: '2025', condition: 'Très bon état', city: 'Bordeaux', note: 'Aucune annotation' },
  { title: 'Code de commerce 2024 (LexisNexis)', price: 10, edition: '2024', condition: 'Bon état', city: 'Nantes', note: "Quelques signets, pas d'écriture" },
  { title: 'Code du travail 2024 (Dalloz)', price: 13, edition: '2024', condition: 'Bon état', city: 'Strasbourg', note: 'Surlignages légers' },
  { title: 'Code administratif 2025 (Dalloz)', price: 14, edition: '2025', condition: 'Comme neuf', city: 'Rennes', note: 'Non utilisé' },
];

const CATEGORY_COLORS: Record<string, string> = {
  'Droit privé': '#2563eb',
  'Droit pénal': '#7c3aed',
  Procédure: '#0891b2',
  'Droit social': '#16a34a',
  'Droit commercial': '#ea580c',
  'Droit public': '#dc2626',
  'Droit fiscal': '#d97706',
};

export default function BibliothequePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <BookMarked className="w-5 h-5" style={{ color: '#ea580c' }} />
          <h1 className="text-2xl font-bold" style={{ color: '#1e3a5f' }}>
            Bibliothèque des codes
          </h1>
        </div>
        <p className="text-sm max-w-2xl" style={{ color: '#64748b' }}>
          Accès direct aux textes consolidés via Légifrance. Alertes sur les éditions autorisées en examen.
          Gratuit, officiel, à jour.
        </p>
      </div>

      {/* Alertes examens */}
      <div className="mb-8 space-y-3">
        <h2 className="font-semibold text-sm uppercase tracking-wide mb-3" style={{ color: '#94a3b8' }}>
          Alertes — Éditions autorisées en examen
        </h2>
        {EXAM_ALERTS.map(({ exam, note }) => (
          <div
            key={exam}
            className="flex gap-3 p-4 rounded-xl border"
            style={{ backgroundColor: '#fffbeb', borderColor: '#fde68a' }}
          >
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#d97706' }} />
            <div>
              <p className="text-sm font-semibold mb-0.5" style={{ color: '#92400e' }}>{exam}</p>
              <p className="text-sm" style={{ color: '#78350f' }}>{note}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Codes grid */}
      <div className="mb-10">
        <h2 className="font-semibold text-sm uppercase tracking-wide mb-5" style={{ color: '#94a3b8' }}>
          Codes principaux
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {CODES.map((code) => {
            const catColor = CATEGORY_COLORS[code.category] ?? '#64748b';
            return (
              <div
                key={code.id}
                className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col"
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <span
                      className="text-xs font-medium px-2 py-0.5 rounded-full mb-2 inline-block"
                      style={{ backgroundColor: `${catColor}18`, color: catColor }}
                    >
                      {code.category}
                    </span>
                    <h3 className="font-semibold text-sm" style={{ color: '#1e3a5f' }}>
                      {code.name}
                    </h3>
                  </div>
                  {code.examAllowed ? (
                    <CheckCircle className="w-4 h-4 flex-shrink-0 mt-1" style={{ color: '#16a34a' }} />
                  ) : (
                    <XCircle className="w-4 h-4 flex-shrink-0 mt-1" style={{ color: '#94a3b8' }} />
                  )}
                </div>

                <p className="text-xs leading-relaxed mb-3 flex-1" style={{ color: '#64748b' }}>
                  {code.description}
                </p>

                {code.examNote && (
                  <p className="text-xs mb-3 p-2 rounded-lg" style={{ backgroundColor: '#f8fafc', color: '#64748b' }}>
                    {code.examNote}
                  </p>
                )}

                <a
                  href={code.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium border border-slate-200 hover:bg-slate-50 transition-colors"
                  style={{ color: '#1e3a5f' }}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Ouvrir sur Légifrance
                </a>
              </div>
            );
          })}
        </div>
      </div>

      {/* Manuels de référence */}
      <div className="mb-10">
        <h2 className="font-semibold text-sm uppercase tracking-wide mb-5" style={{ color: '#94a3b8' }}>
          Manuels de référence — Par matière
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { matiere: 'Droit civil', ouvrages: ['Terré, Simler, Lequette — Droit civil : Les obligations (Dalloz Précis)', 'Malaurie, Aynès — Droit des personnes (LGDJ)', 'Flour, Aubert — Les obligations (Sirey)'] },
            { matiere: 'Droit pénal', ouvrages: ['Rassat — Droit pénal général (PUF)', 'Desportes, Le Gunehec — Droit pénal général (Economica)', 'Mayaud — Droit pénal général (PUF)'] },
            { matiere: 'Droit administratif', ouvrages: ['Chapus — Droit administratif général (Montchrestien)', 'Long, Weil, Braibant — Les grands arrêts de la jurisprudence administrative (Dalloz)', 'Vedel, Delvolvé — Droit administratif (PUF)'] },
            { matiere: 'Droit constitutionnel', ouvrages: ['Favoreu et al. — Droit constitutionnel (Dalloz Précis)', 'Rousseau — Droit du contentieux constitutionnel (LGDJ)', 'Turpin — Droit constitutionnel (PUF)'] },
            { matiere: 'Droit du travail', ouvrages: ['Waquet, Patin — Droit du travail (LGDJ)', 'Pelissier, Supiot, Jeammaud — Droit du travail (Dalloz Précis)', 'Favennec-Héry, Verkindt — Droit du travail (LGDJ)'] },
            { matiere: 'Procédure civile', ouvrages: ['Cadiet, Jeuland — Droit judiciaire privé (LexisNexis)', 'Guinchard et al. — Droit processuel (Dalloz Précis)', 'Vincent, Guinchard — Procédure civile (Dalloz)'] },
          ].map(({ matiere, ouvrages }) => (
            <div key={matiere} className="bg-white rounded-xl border border-slate-200 p-5">
              <h3 className="text-sm font-bold mb-3" style={{ color: '#1e3a5f' }}>{matiere}</h3>
              <ul className="space-y-2">
                {ouvrages.map((o, i) => (
                  <li key={i} className="text-xs leading-relaxed flex items-start gap-2" style={{ color: '#475569' }}>
                    <span className="shrink-0 mt-0.5" style={{ color: '#94a3b8' }}>·</span>
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Place de marché occasion */}
      <div>
        <h2 className="font-semibold text-sm uppercase tracking-wide mb-5" style={{ color: '#94a3b8' }}>
          Place de marché — Codes d'occasion
        </h2>
        <p className="text-sm mb-4" style={{ color: '#64748b' }}>
          Acheter et vendre vos codes entre étudiants. Les annonces ci-dessous sont mockées pour la démo.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {OCCASION_MOCK.map((item, i) => (
            <div key={i} className="bg-white rounded-xl border border-slate-200 p-5">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-sm" style={{ color: '#1e3a5f' }}>
                  {item.title}
                </h3>
                <span
                  className="text-base font-bold flex-shrink-0 ml-2"
                  style={{ color: '#16a34a' }}
                >
                  {item.price} €
                </span>
              </div>
              <div className="text-xs space-y-1 mb-4" style={{ color: '#64748b' }}>
                <p>Édition : {item.edition}</p>
                <p>État : {item.condition}</p>
                <p>Ville : {item.city}</p>
                {item.note && <p>Note : {item.note}</p>}
              </div>
              <button
                className="w-full py-1.5 rounded-lg text-sm font-medium border border-slate-200 hover:bg-slate-50 transition-colors"
                style={{ color: '#1e3a5f' }}
              >
                Contacter le vendeur
              </button>
            </div>
          ))}
        </div>
        <p className="text-xs mt-4" style={{ color: '#94a3b8' }}>
          Fonctionnalité complète en cours de développement. La vérification des éditions et la notation des vendeurs seront disponibles en V1.
        </p>
      </div>
    </div>
  );
}
