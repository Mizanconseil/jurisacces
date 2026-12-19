import Link from 'next/link';
import { FileText, HelpCircle, Scale, GraduationCap, FileSearch, Mic } from 'lucide-react';

const EXERCISE_TYPES = [
  {
    slug: 'cas-pratique',
    icon: FileText,
    title: 'Cas pratique',
    description:
      "Qualification juridique des faits, identification des règles applicables, syllogisme juridique et conclusion opérationnelle. L'exercice central de la pratique et des examens de droit.",
    levels: ['L2', 'L3', 'M1', 'M2', 'CRFPA'],
    color: '#2563eb',
    criteria: ['Maîtrise des faits et qualification', 'Identification des règles applicables', 'Syllogisme juridique rigoureux', 'Conclusion opérationnelle motivée'],
  },
  {
    slug: 'qcm',
    icon: HelpCircle,
    title: 'QCM',
    description:
      "Questions sur le droit positif avec justification détaillée de chaque réponse, sources citées. Idéal pour les révisions rapides, les TD et les partiels de Licence.",
    levels: ['L1', 'L2', 'L3', 'CRFPA'],
    color: '#7c3aed',
    criteria: ['Exactitude du droit positif', 'Explication de chaque option', 'Sources législatives ou jurisprudentielles', 'Niveau adapté (L1 à CRFPA)'],
  },
  {
    slug: 'commentaire-arret',
    icon: Scale,
    title: "Commentaire d'arrêt",
    description:
      "Fiche d'arrêt structurée, problème de droit précis, analyse de la solution et de son apport, portée et critiques doctrinales. L'exercice phare du droit privé.",
    levels: ['L2', 'L3', 'M1', 'M2'],
    color: '#0891b2',
    criteria: ["Fiche d'arrêt complète", 'Problème de droit précis', 'Analyse de la solution et de son apport', 'Portée, critiques, arrêts connexes'],
  },
  {
    slug: 'dissertation',
    icon: GraduationCap,
    title: 'Dissertation juridique',
    description:
      "Introduction accrochée, problématique dégagée, plan dialectique en deux parties, développement argumenté avec jurisprudence et doctrine. L'exercice des concours.",
    levels: ['L3', 'M1', 'M2', 'CRFPA'],
    color: '#16a34a',
    criteria: ['Introduction et accroche', 'Problématique et annonce du plan', 'Plan dialectique II × II', 'Transitions, développement avec sources'],
  },
  {
    slug: 'note-synthese',
    icon: FileSearch,
    title: 'Note de synthèse',
    description:
      "Synthèse neutre, exhaustive et structurée à partir d'un dossier documentaire multi-sources. Exercice clé des concours de la fonction publique (ENM, IRA, agrégation).",
    levels: ['L3', 'M1', 'M2', 'ENM', 'Concours FP'],
    color: '#ea580c',
    criteria: ['Neutralité absolue', 'Exhaustivité du dossier', 'Structure thématique et non chronologique', 'Fidélité aux documents, sans opinion personnelle'],
  },
  {
    slug: 'oral',
    icon: Mic,
    title: 'Oral — Simulation',
    description:
      "Plaidoirie, jury de soutenance, entretien professionnel. L'IA joue le rôle du jury ou de la partie adverse.",
    levels: ['M1', 'M2', 'CRFPA', 'ENM'],
    color: '#dc2626',
    criteria: ['Expression', 'Argumentation', 'Déontologie', 'Réactivité'],
    comingSoon: true,
  },
];

export default function ExercicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: '#1e3a5f' }}>
          Exercices juridiques
        </h1>
        <p className="mt-2 text-sm max-w-2xl" style={{ color: '#64748b' }}>
          Chaque exercice est généré par l'IA à partir des référentiels officiels. La correction applique
          les grilles d'évaluation en vigueur dans les facultés de droit françaises.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {EXERCISE_TYPES.map(
          ({ slug, icon: Icon, title, description, levels, color, criteria, comingSoon }) => (
            <div
              key={slug}
              className={`relative bg-white rounded-xl border border-slate-200 p-6 ${
                comingSoon ? 'opacity-60' : 'hover:border-slate-300 hover:shadow-md transition-all'
              }`}
            >
              {comingSoon && (
                <span
                  className="absolute top-3 right-3 text-xs font-medium px-2 py-0.5 rounded-full text-white"
                  style={{ backgroundColor: '#94a3b8' }}
                >
                  Bientôt
                </span>
              )}
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                style={{ backgroundColor: `${color}18` }}
              >
                <Icon className="w-5 h-5" style={{ color }} />
              </div>

              <h2 className="font-semibold text-base mb-2" style={{ color: '#1e3a5f' }}>
                {title}
              </h2>
              <p className="text-sm mb-4 leading-relaxed" style={{ color: '#64748b' }}>
                {description}
              </p>

              <div className="mb-4">
                <p className="text-xs font-medium mb-2" style={{ color: '#94a3b8' }}>
                  CRITÈRES D'ÉVALUATION
                </p>
                <ul className="space-y-1">
                  {criteria.map((c) => (
                    <li key={c} className="text-xs flex items-center gap-1.5" style={{ color: '#64748b' }}>
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1 mb-5">
                {levels.map((l) => (
                  <span
                    key={l}
                    className="text-xs px-2 py-0.5 rounded-full border"
                    style={{ borderColor: `${color}40`, color, backgroundColor: `${color}0d` }}
                  >
                    {l}
                  </span>
                ))}
              </div>

              {!comingSoon && (
                <Link
                  href={`/exercices/${slug}`}
                  className="block w-full text-center py-2 rounded-lg text-sm font-medium text-white transition-opacity hover:opacity-90"
                  style={{ backgroundColor: color }}
                >
                  Commencer
                </Link>
              )}
            </div>
          )
        )}
      </div>
    </div>
  );
}
