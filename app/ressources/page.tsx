'use client';

import { useState, useCallback } from 'react';
import { FileText, Loader2, RefreshCw, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';

// ─── Catalogue des mémos ─────────────────────────────────────────────────────

const CATEGORIES = [
  {
    id: 'acces-droit',
    label: 'Accès au droit',
    color: '#2563eb',
    colorLight: '#eff6ff',
    memos: [
      { id: 'aide-juridictionnelle', label: 'Aide juridictionnelle', desc: 'Conditions, barèmes 2024, procédure de demande' },
      { id: 'acces-mediateur', label: 'Médiation et modes amiables', desc: 'Médiation, conciliation, procédure participative' },
      { id: 'aide-aux-victimes', label: 'Aide aux victimes', desc: 'SARVI, FGTI, CIVI — indemnisation des victimes d\'infraction' },
    ],
  },
  {
    id: 'procedures',
    label: 'Procédures clés',
    color: '#7c3aed',
    colorLight: '#f5f3ff',
    memos: [
      { id: 'delais-procedure-civile', label: 'Délais de procédure civile', desc: 'Prescription, forclusion, délais d\'appel et de cassation' },
      { id: 'refere', label: 'Les référés', desc: 'Référé civil, administratif, pénal — conditions et effets' },
      { id: 'voies-execution', label: 'Voies d\'exécution', desc: 'Saisies, astreinte, titre exécutoire' },
      { id: 'injonction-payer', label: 'Injonction de payer', desc: 'Procédure, opposition, exécution forcée' },
    ],
  },
  {
    id: 'travail-social',
    label: 'Droit social pratique',
    color: '#ea580c',
    colorLight: '#fff7ed',
    memos: [
      { id: 'rupture-conventionnelle', label: 'Rupture conventionnelle', desc: 'Procédure, homologation, indemnité minimale' },
      { id: 'are-chomage', label: 'Allocation chômage (ARE)', desc: 'Conditions, durée, calcul, rechargement des droits' },
      { id: 'cpf', label: 'Compte personnel de formation (CPF)', desc: 'Alimentation, mobilisation, abondements' },
      { id: 'prud-hommes', label: 'Conseil de prud\'hommes', desc: 'Saisine, bureau de conciliation, barème Macron' },
    ],
  },
  {
    id: 'entreprises',
    label: 'Droit des entreprises',
    color: '#d97706',
    colorLight: '#fffbeb',
    memos: [
      { id: 'creation-societe', label: 'Création de société', desc: 'SARL, SAS, SA — formalités, délais, coûts' },
      { id: 'procedures-collectives', label: 'Procédures collectives', desc: 'Sauvegarde, redressement, liquidation — déclencheurs et effets' },
      { id: 'bail-commercial', label: 'Bail commercial', desc: 'Statut, loyer, renouvellement, indemnité d\'éviction' },
      { id: 'cession-fonds', label: 'Cession de fonds de commerce', desc: 'Formalités, droits des créanciers, nantissement' },
    ],
  },
  {
    id: 'famille-personnes',
    label: 'Famille et personnes',
    color: '#0891b2',
    colorLight: '#ecfeff',
    memos: [
      { id: 'divorce', label: 'Les formes de divorce', desc: 'Par consentement mutuel, pour altération du lien, pour faute' },
      { id: 'protection-majeurs', label: 'Protection des majeurs', desc: 'Sauvegarde, curatelle, tutelle — conditions et effets' },
      { id: 'succession-pratique', label: 'Successions pratiques', desc: 'Réserve héréditaire, rapport, réduction, délais fiscaux' },
      { id: 'pacs', label: 'PACS', desc: 'Formation, effets patrimoniaux, dissolution, comparaison mariage' },
    ],
  },
  {
    id: 'contentieux-public',
    label: 'Contentieux administratif',
    color: '#7c3aed',
    colorLight: '#f5f3ff',
    memos: [
      { id: 'recours-exces-pouvoir', label: 'Recours pour excès de pouvoir', desc: 'Conditions de recevabilité, cas d\'ouverture, effets' },
      { id: 'refere-administratif', label: 'Référé administratif', desc: 'Référé-suspension, référé-liberté, référé-provision' },
      { id: 'responsabilite-etat', label: 'Responsabilité de l\'État', desc: 'Faute de service, risque, sans faute, chefs de préjudice' },
      { id: 'marchés-publics-pratique', label: 'Marchés publics essentiels', desc: 'Seuils 2024, procédures, recours précontractuels' },
    ],
  },
  {
    id: 'numerique-donnees',
    label: 'Numérique & données personnelles',
    color: '#6366f1',
    colorLight: '#eef2ff',
    memos: [
      { id: 'rgpd-bases', label: 'RGPD — Bases pratiques', desc: 'Bases légales, droits des personnes, obligations du responsable de traitement' },
      { id: 'droit-oubli', label: 'Droit à l\'effacement', desc: 'Conditions, exceptions, procédure devant la CNIL' },
      { id: 'cnil-signalement', label: 'Signalement CNIL', desc: 'Violations de données, notification obligatoire, délais' },
      { id: 'contrats-numeriques', label: 'Contrats numériques', desc: 'CGU, formation du contrat en ligne, droit de rétractation e-commerce' },
    ],
  },
  {
    id: 'consommation',
    label: 'Droit de la consommation',
    color: '#db2777',
    colorLight: '#fdf2f8',
    memos: [
      { id: 'clauses-abusives', label: 'Clauses abusives', desc: 'Liste noire, liste grise, sanction — art. L212-1 Code conso.' },
      { id: 'garanties-legales', label: 'Garanties légales', desc: 'Conformité (2 ans), vices cachés, garantie commerciale — comparaison' },
      { id: 'credit-conso', label: 'Crédit à la consommation', desc: 'Offre préalable, TAEG, délai de rétractation 14 jours, déchéance du terme' },
      { id: 'demarchage', label: 'Démarchage & vente à distance', desc: 'Droit de rétractation 14 jours, information précontractuelle, pratiques commerciales trompeuses' },
    ],
  },
  {
    id: 'penal-pratique',
    label: 'Procédure pénale pratique',
    color: '#dc2626',
    colorLight: '#fef2f2',
    memos: [
      { id: 'garde-a-vue', label: 'Garde à vue', desc: 'Conditions, durée, droits du gardé à vue, intervention de l\'avocat' },
      { id: 'composition-penale', label: 'Alternatives aux poursuites', desc: 'Classement sans suite, médiation pénale, composition pénale, CRPC' },
      { id: 'cjip', label: 'Convention judiciaire d\'intérêt public', desc: 'Champ, procédure, contrôle judiciaire — outil du parquet national financier' },
      { id: 'victime-penale', label: 'Droits de la victime', desc: 'Constitution de partie civile, indemnisation FGTI/CIVI, aide aux victimes' },
    ],
  },
  {
    id: 'propriete-intellectuelle',
    label: 'Propriété intellectuelle',
    color: '#0891b2',
    colorLight: '#ecfeff',
    memos: [
      { id: 'droit-auteur', label: 'Droit d\'auteur', desc: 'Originalité, droits moraux et patrimoniaux, durée 70 ans post mortem' },
      { id: 'marques', label: 'Droit des marques', desc: 'Enregistrement INPI, signes distinctifs, contrefaçon, prescription 5 ans' },
      { id: 'brevets', label: 'Brevets d\'invention', desc: 'Conditions (nouveauté, activité inventive, application industrielle), durée 20 ans, opposabilité' },
      { id: 'noms-domaine', label: 'Noms de domaine', desc: 'Cybersquatting, procédure UDRP, lien avec les marques, .fr et AFNIC' },
    ],
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function parseBold(text: string): React.ReactNode[] {
  return text.split(/\*\*(.*?)\*\*/g).map((p, i) =>
    i % 2 === 1 ? <strong key={i}>{p}</strong> : p
  );
}

function renderMemo(text: string) {
  const lines = text.split('\n');
  const nodes: React.ReactNode[] = [];
  let ulBuf: React.ReactNode[] = [];

  function flush() {
    if (ulBuf.length) {
      nodes.push(<ul key={`ul-${nodes.length}`} className="list-disc ml-5 space-y-1 mb-3">{ulBuf}</ul>);
      ulBuf = [];
    }
  }

  lines.forEach((line, i) => {
    if (line.startsWith('## ')) {
      flush();
      nodes.push(<h2 key={i} className="text-lg font-bold mt-8 mb-3 pb-2 border-b border-slate-200" style={{ color: '#1e3a5f' }}>{parseBold(line.slice(3))}</h2>);
    } else if (line.startsWith('### ')) {
      flush();
      nodes.push(<h3 key={i} className="text-sm font-semibold mt-5 mb-2 uppercase tracking-wide" style={{ color: '#475569' }}>{parseBold(line.slice(4))}</h3>);
    } else if (/^[-•] /.test(line)) {
      ulBuf.push(<li key={i} className="text-sm leading-relaxed" style={{ color: '#334155' }}>{parseBold(line.replace(/^[-•] /, ''))}</li>);
    } else if (line.trim() === '') {
      flush();
      nodes.push(<div key={i} className="h-1" />);
    } else if (line.startsWith('*') && line.endsWith('*') && !line.startsWith('**')) {
      flush();
      nodes.push(<p key={i} className="text-xs italic mt-4" style={{ color: '#94a3b8' }}>{line.replace(/^\*|\*$/g, '')}</p>);
    } else if (line.startsWith('---')) {
      flush();
      nodes.push(<hr key={i} className="my-6 border-slate-200" />);
    } else {
      flush();
      nodes.push(<p key={i} className="text-sm leading-relaxed mb-2" style={{ color: '#334155' }}>{parseBold(line)}</p>);
    }
  });
  flush();
  return nodes;
}

// ─── Memo viewer ─────────────────────────────────────────────────────────────

function MemoViewer({ memoId, label, color }: { memoId: string; label: string; color: string }) {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setContent('');
    try {
      const res = await fetch('/api/memos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ theme: label }),
      });
      if (!res.body) return;
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let full = '';
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        full += decoder.decode(value, { stream: true });
        setContent(full);
      }
      setLoaded(true);
    } catch {
      setContent('Erreur de génération du mémo.');
    } finally {
      setLoading(false);
    }
  }, [label]);

  return (
    <div>
      {!loaded && !loading && (
        <button
          onClick={load}
          className="w-full py-3 rounded-xl border-2 border-dashed text-sm font-medium transition-colors hover:opacity-80"
          style={{ borderColor: color + '60', color }}
        >
          Générer le mémo
        </button>
      )}
      {loading && content === '' && (
        <div className="flex items-center gap-2 py-4 text-sm" style={{ color: '#94a3b8' }}>
          <Loader2 className="w-4 h-4 animate-spin" style={{ color }} />
          Rédaction du mémo en cours…
        </div>
      )}
      {content && (
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          {renderMemo(content)}
          {loading && <span className="inline-block w-2 h-4 ml-1 animate-pulse rounded-sm" style={{ backgroundColor: color }} />}
        </div>
      )}
      {loaded && (
        <div className="flex justify-end mt-3">
          <button onClick={load} className="flex items-center gap-1.5 text-xs border border-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-50" style={{ color: '#64748b' }}>
            <RefreshCw className="w-3 h-3" /> Régénérer
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Accordion item ───────────────────────────────────────────────────────────

function MemoAccordion({ memo, color }: {
  memo: { id: string; label: string; desc: string };
  color: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-slate-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-slate-50 transition-colors"
      >
        <div>
          <p className="text-sm font-semibold" style={{ color: '#1e293b' }}>{memo.label}</p>
          <p className="text-xs mt-0.5" style={{ color: '#64748b' }}>{memo.desc}</p>
        </div>
        {open ? <ChevronUp className="w-4 h-4 shrink-0" style={{ color: '#94a3b8' }} /> : <ChevronDown className="w-4 h-4 shrink-0" style={{ color: '#94a3b8' }} />}
      </button>
      {open && (
        <div className="px-5 pb-5 pt-2 border-t border-slate-100">
          <MemoViewer memoId={memo.id} label={memo.label} color={color} />
        </div>
      )}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function RessourcesPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <FileText className="w-5 h-5" style={{ color: '#2563eb' }} />
          <h1 className="text-2xl font-bold" style={{ color: '#1e3a5f' }}>Ressources & Mémos</h1>
        </div>
        <p className="text-sm" style={{ color: '#64748b' }}>
          Dispositifs pratiques, procédures et mécanismes synthétisés — ce que les manuels mentionnent mais n&apos;expliquent pas assez.
        </p>
      </div>

      <div className="mb-6 p-4 rounded-xl border flex items-start gap-3" style={{ backgroundColor: '#fffbeb', borderColor: '#fde68a' }}>
        <ExternalLink className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#d97706' }} />
        <p className="text-xs" style={{ color: '#92400e' }}>
          Les chiffres (barèmes, seuils, délais) sont vérifiés à la date d&apos;entraînement du modèle.
          Pour les valeurs réglementaires actualisées, consultez{' '}
          <a href="https://www.legifrance.gouv.fr/" target="_blank" rel="noreferrer" className="underline font-medium">Légifrance</a>
          {' '}et{' '}
          <a href="https://www.service-public.fr/" target="_blank" rel="noreferrer" className="underline font-medium">service-public.fr</a>.
        </p>
      </div>

      <div className="space-y-10">
        {CATEGORIES.map((cat) => (
          <section key={cat.id}>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: cat.color }} />
              <h2 className="text-base font-bold" style={{ color: cat.color }}>{cat.label}</h2>
            </div>
            <div className="space-y-2">
              {cat.memos.map((memo) => (
                <MemoAccordion key={memo.id} memo={memo} color={cat.color} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
