import Link from 'next/link';
import {
  MessageSquare,
  BookOpen,
  Layers,
  Users,
  Library,
  Wifi,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';

const FEATURES = [
  {
    icon: MessageSquare,
    title: 'Chat IA juridique',
    description:
      "Posez vos questions en droit. Chaque réponse cite ses sources (Légifrance, Judilibre). Zéro invention : si la source n'existe pas, l'IA le dit.",
    href: '/chat',
    color: '#2563eb',
  },
  {
    icon: BookOpen,
    title: 'Exercices corrigés',
    description:
      "Cas pratique, commentaire d'arrêt, dissertation, QCM, note de synthèse, oral. Grille d'évaluation explicite pour chaque format.",
    href: '/exercices',
    color: '#7c3aed',
  },
  {
    icon: Layers,
    title: 'Flashcards FSRS',
    description:
      'Cartes générées depuis les référentiels officiels. Répétition espacée pour une mémorisation durable. Export Anki (.apkg).',
    href: '/flashcards',
    color: '#0891b2',
  },
  {
    icon: Users,
    title: 'Réseau & Stages',
    description:
      "Stages filtrés par rémunération, mentors bénévoles, simulateur de coût. Accès au réseau sans capital social de départ.",
    href: '/stages',
    color: '#16a34a',
  },
  {
    icon: Library,
    title: 'Bibliothèque des codes',
    description:
      "Codes consolidés via Légifrance. Alertes sur les éditions autorisées en examen. Place de marché de l'occasion entre étudiants.",
    href: '/bibliotheque',
    color: '#ea580c',
  },
  {
    icon: Wifi,
    title: 'Accessible partout',
    description:
      'Mode hors ligne, version légère pour connexions lentes, interface tablette. Conçu pour les DOM-COM et les territoires ruraux.',
    href: '#',
    color: '#64748b',
  },
];

const INEQUALITIES = [
  {
    title: "Prix des ouvrages",
    text: "En Nouvelle-Calédonie, un code coûte environ 100 € — le double du prix métropolitain. JurisAccès intègre les textes consolidés gratuitement via Légifrance et crée un marché de l'occasion entre étudiants.",
  },
  {
    title: 'Prix des stages',
    text: "Les stages non rémunérés sont un luxe que les étudiants modestes ne peuvent s'offrir. Notre base recense les stages rémunérés avec indication du coût de la vie et des aides mobilisables.",
  },
  {
    title: 'Prix du réseau',
    text: "L'accès aux cabinets et aux événements de networking est souvent conditionné à des codes sociaux implicites. Notre module Réseau explicite ces codes et construit un réseau de mentors bénévoles accessibles à tous.",
  },
];

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium mb-6"
          style={{ backgroundColor: '#eff6ff', color: '#1d4ed8' }}
        >
          <span className="w-2 h-2 rounded-full bg-blue-500 inline-block" />
          Accès 100 % gratuit pour les étudiants boursiers
        </div>
        <h1
          className="text-4xl sm:text-5xl font-bold mb-6 leading-tight"
          style={{ color: '#1e3a5f' }}
        >
          La plateforme de préparation juridique
          <br />
          <span style={{ color: '#2563eb' }}>qui ne laisse personne derrière</span>
        </h1>
        <p className="text-xl mb-10 max-w-2xl mx-auto" style={{ color: '#64748b' }}>
          Préparez votre Licence, votre Master et le CRFPA avec une IA ancrée sur les référentiels
          officiels — sans biais, sans invention, sans barrière financière.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/chat"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-white font-semibold text-base transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#2563eb' }}
          >
            Commencer gratuitement
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="#fonctionnalites"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-base border border-slate-300 hover:bg-slate-50 transition-colors"
            style={{ color: '#1e3a5f' }}
          >
            Voir les fonctionnalités
          </Link>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-slate-100 py-8" style={{ backgroundColor: '#f8fafc' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            {[
              { value: '9', label: 'Matières couvertes', sub: 'L1 → CRFPA' },
              { value: '35+', label: 'Chapitres de cours', sub: 'Plan · Fiche · Jurisprudences' },
              { value: '25+', label: 'Flashcards', sub: 'Sources officielles citées' },
              { value: '100 %', label: 'Gratuit', sub: 'Pour les étudiants boursiers' },
            ].map(({ value, label, sub }) => (
              <div key={label} className="flex flex-col items-center">
                <dt className="text-3xl font-bold" style={{ color: '#1e3a5f' }}>{value}</dt>
                <dd className="text-sm font-medium mt-1" style={{ color: '#1e293b' }}>{label}</dd>
                <dd className="text-xs mt-0.5" style={{ color: '#94a3b8' }}>{sub}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Features */}
      <section id="fonctionnalites" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center mb-4" style={{ color: '#1e3a5f' }}>
          Tout ce dont vous avez besoin pour réussir
        </h2>
        <p className="text-center mb-12 max-w-xl mx-auto" style={{ color: '#64748b' }}>
          Des fonctionnalités pensées pour les étudiants qui n'ont pas accès aux prépas privées.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map(({ icon: Icon, title, description, href, color }) => (
            <Link
              key={title}
              href={href}
              className={`group p-6 rounded-xl border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all bg-white`}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                style={{ backgroundColor: `${color}18` }}
              >
                <Icon className="w-5 h-5" style={{ color }} />
              </div>
              <h3 className="font-semibold text-base mb-2" style={{ color: '#1e3a5f' }}>
                {title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: '#64748b' }}>
                {description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Why JurisAccès */}
      <section className="border-t border-slate-100 py-16" style={{ backgroundColor: '#f8fafc' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-4" style={{ color: '#1e3a5f' }}>
            Pourquoi JurisAccès ?
          </h2>
          <p className="text-center mb-12 max-w-xl mx-auto" style={{ color: '#64748b' }}>
            Trois inégalités structurelles freinent les étudiants en droit issus de milieux populaires.
            JurisAccès les adresse directement.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {INEQUALITIES.map(({ title, text }) => (
              <div key={title} className="bg-white rounded-xl p-6 border border-slate-200">
                <div className="flex items-start gap-3 mb-3">
                  <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: '#16a34a' }} />
                  <h3 className="font-semibold" style={{ color: '#1e3a5f' }}>
                    {title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed pl-8" style={{ color: '#64748b' }}>
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-3xl font-bold mb-4" style={{ color: '#1e3a5f' }}>
          Prêt à commencer ?
        </h2>
        <p className="text-lg mb-8 max-w-lg mx-auto" style={{ color: '#64748b' }}>
          Accès gratuit pour les étudiants boursiers. Les mêmes outils pour tous — la qualité ne
          doit pas dépendre de votre portefeuille.
        </p>
        <Link
          href="/chat"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-lg text-white font-semibold text-lg transition-opacity hover:opacity-90"
          style={{ backgroundColor: '#1e3a5f' }}
        >
          Ouvrir le Chat IA
          <ArrowRight className="w-5 h-5" />
        </Link>
      </section>
    </div>
  );
}
