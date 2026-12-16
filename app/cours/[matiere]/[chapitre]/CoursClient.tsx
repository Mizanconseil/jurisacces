'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import {
  ChevronRight, Loader2, RefreshCw, BookOpen, Scale, Brain,
  Radio, AlertCircle, ChevronDown, ChevronUp, Check, FileText,
  ExternalLink, List, LayoutGrid, Bookmark,
} from 'lucide-react';
import type { Matiere, Chapitre } from '@/lib/legal-data';

// ─── Tab types ────────────────────────────────────────────────────────────────

type TabId = 'cours' | 'fiche' | 'jurisprudences' | 'revision' | 'veille' | 'documents';

const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: 'cours', label: 'Cours', icon: <BookOpen className="w-3.5 h-3.5" /> },
  { id: 'fiche', label: 'Fiche synthèse', icon: <Bookmark className="w-3.5 h-3.5" /> },
  { id: 'jurisprudences', label: 'Jurisprudences', icon: <Scale className="w-3.5 h-3.5" /> },
  { id: 'revision', label: 'Révision active', icon: <Brain className="w-3.5 h-3.5" /> },
  { id: 'veille', label: 'Veille législative', icon: <Radio className="w-3.5 h-3.5" /> },
  { id: 'documents', label: 'Documents', icon: <FileText className="w-3.5 h-3.5" /> },
];

// ─── Shared helpers ───────────────────────────────────────────────────────────

function parseBold(text: string): React.ReactNode[] {
  return text.split(/\*\*(.*?)\*\*/g).map((p, i) =>
    i % 2 === 1 ? <strong key={i}>{p}</strong> : p
  );
}

function renderMarkdown(text: string) {
  const lines = text.split('\n');
  const nodes: React.ReactNode[] = [];
  let ulBuf: React.ReactNode[] = [];
  let olBuf: React.ReactNode[] = [];

  function flush() {
    if (ulBuf.length) { nodes.push(<ul key={`ul-${nodes.length}`} className="list-disc ml-5 space-y-1 mb-3">{ulBuf}</ul>); ulBuf = []; }
    if (olBuf.length) { nodes.push(<ol key={`ol-${nodes.length}`} className="list-decimal ml-5 space-y-1 mb-3">{olBuf}</ol>); olBuf = []; }
  }

  lines.forEach((line, i) => {
    if (line.startsWith('## ')) { flush(); nodes.push(<h2 key={i} className="text-lg font-bold mt-8 mb-3 pb-2 border-b border-slate-200" style={{ color: '#1e3a5f' }}>{parseBold(line.slice(3))}</h2>); }
    else if (line.startsWith('### ')) { flush(); nodes.push(<h3 key={i} className="text-base font-semibold mt-5 mb-2" style={{ color: '#1e3a5f' }}>{parseBold(line.slice(4))}</h3>); }
    else if (line.startsWith('#### ')) { flush(); nodes.push(<h4 key={i} className="text-sm font-semibold mt-3 mb-1" style={{ color: '#475569' }}>{parseBold(line.slice(5))}</h4>); }
    else if (/^[-•] /.test(line)) { olBuf.length && flush(); ulBuf.push(<li key={i} className="text-sm leading-relaxed" style={{ color: '#334155' }}>{parseBold(line.replace(/^[-•] /, ''))}</li>); }
    else if (/^\d+\. /.test(line)) { ulBuf.length && flush(); olBuf.push(<li key={i} className="text-sm leading-relaxed" style={{ color: '#334155' }}>{parseBold(line.replace(/^\d+\. /, ''))}</li>); }
    else if (line.trim() === '') { flush(); nodes.push(<div key={i} className="h-1" />); }
    else if (line.startsWith('*') && line.endsWith('*') && !line.startsWith('**')) { flush(); nodes.push(<p key={i} className="text-xs italic mt-4" style={{ color: '#94a3b8' }}>{line.replace(/\*/g, '')}</p>); }
    else { flush(); nodes.push(<p key={i} className="text-sm leading-relaxed mb-2" style={{ color: '#334155' }}>{parseBold(line)}</p>); }
  });
  flush();
  return nodes;
}

function LoadingState({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex flex-col items-center py-20 gap-3" style={{ color: '#94a3b8' }}>
      <Loader2 className="w-8 h-8 animate-spin" style={{ color }} />
      <p className="text-sm">{label}</p>
    </div>
  );
}

function ErrorState({ msg }: { msg: string }) {
  return <div className="p-4 rounded-lg text-sm flex items-center gap-2" style={{ backgroundColor: '#fef2f2', color: '#dc2626' }}><AlertCircle className="w-4 h-4 shrink-0" />{msg}</div>;
}

function RegenBtn({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return (
    <button onClick={onClick} disabled={disabled} className="flex items-center gap-1.5 text-xs border border-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-50 disabled:opacity-50" style={{ color: '#64748b' }}>
      <RefreshCw className="w-3 h-3" /> Régénérer
    </button>
  );
}

// ─── Plan interactif (dans onglet Cours) ─────────────────────────────────────

interface PlanSP { lettre: string; titre: string; idees: string[]; textes_cles: string[]; }
interface PlanPartie { num: string; titre: string; chapeau?: string; sous_parties: PlanSP[]; transition?: string; }
interface PlanData {
  introduction?: { accroche?: string; enjeux?: string; problematique?: string; annonce?: string };
  parties?: PlanPartie[];
  conclusion?: string;
}

function PlanInteractif({ plan, color, colorLight }: { plan: PlanData; color: string; colorLight: string }) {
  const [openParties, setOpenParties] = useState<Record<string, boolean>>({ I: true, II: false });
  const [openSP, setOpenSP] = useState<Record<string, boolean>>({});

  const togglePartie = (num: string) => setOpenParties(p => ({ ...p, [num]: !p[num] }));
  const toggleSP = (key: string) => setOpenSP(p => ({ ...p, [key]: !p[key] }));

  return (
    <div className="mb-6 rounded-xl border border-slate-200 overflow-hidden">
      <div className="px-5 py-3 flex items-center gap-2" style={{ backgroundColor: colorLight }}>
        <List className="w-4 h-4" style={{ color }} />
        <span className="text-sm font-semibold" style={{ color }}>Plan du cours</span>
      </div>

      {plan.introduction?.problematique && (
        <div className="px-5 py-3 border-b border-slate-100 bg-white">
          <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: '#94a3b8' }}>Problématique</p>
          <p className="text-sm italic leading-relaxed" style={{ color: '#475569' }}>« {plan.introduction.problematique} »</p>
        </div>
      )}

      {plan.parties?.map((partie) => (
        <div key={partie.num} className="border-b border-slate-100 last:border-0">
          <button
            onClick={() => togglePartie(partie.num)}
            className="w-full px-5 py-3 flex items-center gap-3 text-left hover:bg-slate-50 transition-colors"
          >
            <span className="w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 text-white" style={{ backgroundColor: color }}>
              {partie.num}
            </span>
            <span className="text-sm font-semibold flex-1" style={{ color: '#1e293b' }}>{partie.titre}</span>
            {openParties[partie.num] ? <ChevronUp className="w-4 h-4 shrink-0" style={{ color: '#94a3b8' }} /> : <ChevronDown className="w-4 h-4 shrink-0" style={{ color: '#94a3b8' }} />}
          </button>

          {openParties[partie.num] && (
            <div className="pb-2">
              {partie.chapeau && (
                <p className="px-14 pb-2 text-xs italic" style={{ color: '#94a3b8' }}>{partie.chapeau}</p>
              )}
              {partie.sous_parties.map((sp) => {
                const spKey = `${partie.num}-${sp.lettre}`;
                return (
                  <div key={sp.lettre} className="mx-5 mb-2 rounded-lg border border-slate-100 overflow-hidden">
                    <button
                      onClick={() => toggleSP(spKey)}
                      className="w-full px-4 py-2.5 flex items-center gap-2.5 text-left hover:bg-slate-50"
                    >
                      <span className="text-xs font-bold w-5 shrink-0" style={{ color }}>{sp.lettre}.</span>
                      <span className="text-sm font-medium flex-1" style={{ color: '#334155' }}>{sp.titre}</span>
                      {openSP[spKey] ? <ChevronUp className="w-3 h-3 shrink-0" style={{ color: '#94a3b8' }} /> : <ChevronDown className="w-3 h-3 shrink-0" style={{ color: '#94a3b8' }} />}
                    </button>
                    {openSP[spKey] && (
                      <div className="px-4 pb-3 pt-1 border-t border-slate-100 bg-white">
                        {sp.idees?.map((idee, j) => (
                          <div key={j} className="flex items-start gap-2 mb-1.5">
                            <span className="text-xs font-bold mt-0.5 shrink-0" style={{ color }}>→</span>
                            <p className="text-xs leading-relaxed" style={{ color: '#475569' }}>{idee}</p>
                          </div>
                        ))}
                        {sp.textes_cles?.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {sp.textes_cles.map((t, j) => (
                              <span key={j} className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: colorLight, color }}>{t}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
              {partie.transition && (
                <p className="px-14 pt-1 pb-2 text-xs italic" style={{ color: '#94a3b8' }}>Transition → {partie.transition}</p>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Fiche synthèse tab ───────────────────────────────────────────────────────

interface FicheData {
  definition?: string;
  fondements_textuels?: { ref: string; objet: string }[];
  conditions?: { nom: string; detail: string }[];
  effets_et_sanctions?: { type: string; detail: string }[];
  jurisprudences_fondatrices?: { ref: string; intitule?: string; principe: string }[];
  distinctions_essentielles?: { notion_a: string; notion_b: string; critere: string; exemple?: string }[];
  schema_qualification?: { titre: string; etapes: { num: number; question: string; reponse_oui: string; reponse_non: string }[] };
  points_vigilance_examen?: string[];
  a_retenir?: string[];
}

function FicheTab({ matiere, chapitre }: { matiere: Matiere; chapitre: Chapitre }) {
  const [data, setData] = useState<FicheData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const res = await fetch('/api/fiche', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ matiere: matiere.title, chapitre: chapitre.title, niveau: chapitre.niveau }),
      });
      const d = await res.json();
      if (d.error) throw new Error(d.error);
      setData(d);
    } catch { setError('Erreur de génération de la fiche.'); }
    finally { setLoading(false); }
  }, [matiere.title, chapitre.title, chapitre.niveau]);

  useEffect(() => { load(); }, [load]);

  if (loading) return <LoadingState color={matiere.color} label="Rédaction de la fiche Dalloz…" />;
  if (error) return <ErrorState msg={error} />;
  if (!data) return null;

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <section className="mb-8">
      <h2 className="text-xs font-bold uppercase tracking-widest mb-3 pb-1 border-b" style={{ color: matiere.color, borderColor: matiere.color + '30' }}>{title}</h2>
      {children}
    </section>
  );

  return (
    <div>
      <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-0">

        {/* Définition */}
        {data.definition && (
          <Section title="Définition">
            <p className="text-sm leading-relaxed p-4 rounded-lg" style={{ backgroundColor: matiere.colorLight, color: '#1e293b' }}>
              {data.definition}
            </p>
          </Section>
        )}

        {/* Fondements textuels */}
        {data.fondements_textuels && data.fondements_textuels.length > 0 && (
          <Section title="Fondements textuels">
            <div className="space-y-2">
              {data.fondements_textuels.map((f, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded shrink-0 mt-0.5" style={{ backgroundColor: matiere.colorLight, color: matiere.color }}>{f.ref}</span>
                  <p className="text-sm" style={{ color: '#475569' }}>{f.objet}</p>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* Conditions */}
        {data.conditions && data.conditions.length > 0 && (
          <Section title="Conditions">
            <div className="space-y-3">
              {data.conditions.map((c, i) => (
                <div key={i} className="border-l-2 pl-4" style={{ borderColor: matiere.color }}>
                  <p className="text-sm font-semibold mb-0.5" style={{ color: '#1e293b' }}>{i + 1}. {c.nom}</p>
                  <p className="text-sm leading-relaxed" style={{ color: '#475569' }}>{c.detail}</p>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* Effets et sanctions */}
        {data.effets_et_sanctions && data.effets_et_sanctions.length > 0 && (
          <Section title="Effets et sanctions">
            <div className="grid gap-3 sm:grid-cols-2">
              {data.effets_et_sanctions.map((e, i) => (
                <div key={i} className="p-3 rounded-lg border border-slate-200">
                  <p className="text-xs font-bold mb-1" style={{ color: matiere.color }}>{e.type}</p>
                  <p className="text-sm" style={{ color: '#475569' }}>{e.detail}</p>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* Jurisprudences fondatrices */}
        {data.jurisprudences_fondatrices && data.jurisprudences_fondatrices.length > 0 && (
          <Section title="Jurisprudences fondatrices">
            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ backgroundColor: matiere.colorLight }}>
                    <th className="px-4 py-2.5 text-left text-xs font-semibold uppercase" style={{ color: matiere.color }}>Référence</th>
                    <th className="px-4 py-2.5 text-left text-xs font-semibold uppercase" style={{ color: matiere.color }}>Principe dégagé</th>
                  </tr>
                </thead>
                <tbody>
                  {data.jurisprudences_fondatrices.map((j, i) => (
                    <tr key={i} className="border-t border-slate-100" style={{ backgroundColor: i % 2 === 0 ? 'white' : '#f8fafc' }}>
                      <td className="px-4 py-3 align-top">
                        <p className="text-xs font-mono font-semibold" style={{ color: matiere.color }}>{j.ref}</p>
                        {j.intitule && <p className="text-xs mt-0.5" style={{ color: '#64748b' }}>{j.intitule}</p>}
                      </td>
                      <td className="px-4 py-3 text-sm leading-relaxed" style={{ color: '#334155' }}>{j.principe}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
        )}

        {/* Distinctions essentielles */}
        {data.distinctions_essentielles && data.distinctions_essentielles.length > 0 && (
          <Section title="Distinctions essentielles">
            <div className="space-y-4">
              {data.distinctions_essentielles.map((d, i) => (
                <div key={i} className="rounded-lg border border-slate-200 overflow-hidden">
                  <div className="grid grid-cols-2 divide-x divide-slate-200">
                    <div className="p-3" style={{ backgroundColor: matiere.colorLight }}>
                      <p className="text-xs font-bold" style={{ color: matiere.color }}>{d.notion_a}</p>
                    </div>
                    <div className="p-3 bg-slate-50">
                      <p className="text-xs font-bold" style={{ color: '#64748b' }}>{d.notion_b}</p>
                    </div>
                  </div>
                  <div className="px-4 py-3 border-t border-slate-100 bg-white">
                    <p className="text-xs font-semibold mb-1" style={{ color: '#1e293b' }}>Critère : {d.critere}</p>
                    {d.exemple && <p className="text-xs" style={{ color: '#64748b' }}>Ex. : {d.exemple}</p>}
                  </div>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* Schéma de qualification */}
        {data.schema_qualification?.etapes && data.schema_qualification.etapes.length > 0 && (
          <Section title={data.schema_qualification.titre}>
            <div className="space-y-3">
              {data.schema_qualification.etapes.map((e) => (
                <div key={e.num} className="rounded-lg border border-slate-200 p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 text-white" style={{ backgroundColor: matiere.color }}>{e.num}</div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold mb-2" style={{ color: '#1e293b' }}>{e.question}</p>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="p-2 rounded bg-green-50 border border-green-200">
                          <p className="text-xs font-semibold text-green-700 mb-0.5">Oui →</p>
                          <p className="text-xs text-green-600">{e.reponse_oui}</p>
                        </div>
                        <div className="p-2 rounded bg-red-50 border border-red-200">
                          <p className="text-xs font-semibold text-red-700 mb-0.5">Non →</p>
                          <p className="text-xs text-red-600">{e.reponse_non}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* Points de vigilance */}
        {data.points_vigilance_examen && data.points_vigilance_examen.length > 0 && (
          <Section title="Points de vigilance à l'examen">
            <div className="space-y-2">
              {data.points_vigilance_examen.map((p, i) => (
                <div key={i} className="flex items-start gap-2 p-3 rounded-lg" style={{ backgroundColor: '#fffbeb' }}>
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#d97706' }} />
                  <p className="text-sm" style={{ color: '#92400e' }}>{p}</p>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* À retenir */}
        {data.a_retenir && data.a_retenir.length > 0 && (
          <Section title="À retenir">
            <div className="space-y-2">
              {data.a_retenir.map((p, i) => (
                <div key={i} className="flex items-start gap-2">
                  <div className="w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center shrink-0 text-white" style={{ backgroundColor: matiere.color }}>{i + 1}</div>
                  <p className="text-sm leading-relaxed pt-0.5" style={{ color: '#1e293b' }}>{p}</p>
                </div>
              ))}
            </div>
          </Section>
        )}
      </div>

      <div className="flex justify-end mt-3"><RegenBtn onClick={load} /></div>
    </div>
  );
}

// ─── Jurisprudence tab (cards + tableau) ──────────────────────────────────────

interface JuriArret {
  ref: string; intitule?: string; sujet: string; apport: string;
  formule_cle?: string; categorie?: string; pourquoi_signature?: string;
}
interface JuriData { incontournables: JuriArret[]; recommandees: JuriArret[]; signatures: JuriArret[]; }

function ArretCard({ arret, variant }: { arret: JuriArret; variant: 'incontournable' | 'recommandee' | 'signature' }) {
  const [expanded, setExpanded] = useState(false);
  const colors = {
    incontournable: { border: '#dc2626', bg: '#fef2f2', badge: '#dc2626', badgeText: '#fee2e2', label: 'Incontournable' },
    recommandee: { border: '#2563eb', bg: '#eff6ff', badge: '#2563eb', badgeText: '#dbeafe', label: 'Recommandée' },
    signature: { border: '#d97706', bg: '#fffbeb', badge: '#d97706', badgeText: '#fef3c7', label: 'Signature' },
  }[variant];
  return (
    <div className="rounded-xl border p-4 mb-3" style={{ borderColor: colors.border + '40', backgroundColor: colors.bg }}>
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex-1 min-w-0">
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full inline-block mb-1.5" style={{ backgroundColor: colors.badgeText, color: colors.badge }}>{colors.label}</span>
          <p className="text-xs font-mono font-medium" style={{ color: colors.badge }}>{arret.ref}</p>
          {arret.intitule && <p className="text-xs font-semibold mt-0.5" style={{ color: '#1e293b' }}>{arret.intitule}</p>}
        </div>
        {arret.categorie && <span className="text-xs px-2 py-0.5 rounded bg-white border border-slate-200 shrink-0" style={{ color: '#64748b' }}>{arret.categorie}</span>}
      </div>
      <p className="text-sm font-medium mb-1" style={{ color: '#1e293b' }}>{arret.sujet}</p>
      <p className="text-sm leading-relaxed" style={{ color: '#475569' }}>{arret.apport}</p>
      {(arret.formule_cle || arret.pourquoi_signature) && (
        <>
          <button onClick={() => setExpanded(!expanded)} className="flex items-center gap-1 text-xs mt-2 hover:underline" style={{ color: colors.badge }}>
            {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            {expanded ? 'Masquer' : arret.formule_cle ? 'Formule clé' : 'Pourquoi citer ?'}
          </button>
          {expanded && <div className="mt-2 p-3 rounded-lg border-l-2 text-sm italic leading-relaxed" style={{ borderColor: colors.badge, backgroundColor: 'white', color: '#334155' }}>{arret.formule_cle ?? arret.pourquoi_signature}</div>}
        </>
      )}
    </div>
  );
}

function JurisprudenceTab({ matiere, chapitre }: { matiere: Matiere; chapitre: Chapitre }) {
  const [data, setData] = useState<JuriData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [view, setView] = useState<'cartes' | 'tableau'>('tableau');

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const res = await fetch('/api/jurisprudence', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ matiere: matiere.title, chapitre: chapitre.title, niveau: chapitre.niveau }),
      });
      const d = await res.json();
      if (d.error) throw new Error(d.error);
      setData(d);
    } catch { setError('Erreur lors du chargement du lexique.'); }
    finally { setLoading(false); }
  }, [matiere.title, chapitre.title, chapitre.niveau]);

  useEffect(() => { load(); }, [load]);

  if (loading) return <LoadingState color={matiere.color} label="Construction du lexique jurisprudentiel…" />;
  if (error) return <ErrorState msg={error} />;
  if (!data) return null;

  const allArrets = [
    ...(data.incontournables ?? []).map(a => ({ ...a, _type: 'incontournable' as const })),
    ...(data.recommandees ?? []).map(a => ({ ...a, _type: 'recommandee' as const })),
    ...(data.signatures ?? []).map(a => ({ ...a, _type: 'signature' as const })),
  ];

  const typeMeta = {
    incontournable: { label: 'Incontournable', color: '#dc2626', bg: '#fef2f2' },
    recommandee: { label: 'Recommandée', color: '#2563eb', bg: '#eff6ff' },
    signature: { label: 'Signature', color: '#d97706', bg: '#fffbeb' },
  };

  return (
    <div>
      {/* Toggle vue */}
      <div className="flex items-center justify-between mb-5">
        <p className="text-xs" style={{ color: '#64748b' }}>{allArrets.length} arrêts référencés</p>
        <div className="flex gap-1 p-1 rounded-lg border border-slate-200 bg-slate-50">
          <button onClick={() => setView('tableau')} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${view === 'tableau' ? 'bg-white shadow-sm' : ''}`} style={{ color: view === 'tableau' ? matiere.color : '#64748b' }}>
            <List className="w-3.5 h-3.5" /> Tableau
          </button>
          <button onClick={() => setView('cartes')} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${view === 'cartes' ? 'bg-white shadow-sm' : ''}`} style={{ color: view === 'cartes' ? matiere.color : '#64748b' }}>
            <LayoutGrid className="w-3.5 h-3.5" /> Cartes
          </button>
        </div>
      </div>

      {/* Vue tableau */}
      {view === 'tableau' && (
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ backgroundColor: matiere.colorLight }}>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide w-36" style={{ color: matiere.color }}>Référence</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide w-24" style={{ color: matiere.color }}>Niveau</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide" style={{ color: matiere.color }}>Sujet</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide" style={{ color: matiere.color }}>Apport</th>
              </tr>
            </thead>
            <tbody>
              {allArrets.map((a, i) => {
                const meta = typeMeta[a._type];
                return (
                  <tr key={i} className="border-t border-slate-100" style={{ backgroundColor: i % 2 === 0 ? 'white' : '#f8fafc' }}>
                    <td className="px-4 py-3 align-top">
                      <p className="text-xs font-mono font-semibold leading-snug" style={{ color: matiere.color }}>{a.ref}</p>
                      {a.intitule && <p className="text-xs mt-0.5" style={{ color: '#64748b' }}>{a.intitule}</p>}
                    </td>
                    <td className="px-4 py-3 align-top">
                      <span className="text-xs px-2 py-0.5 rounded-full font-medium whitespace-nowrap" style={{ backgroundColor: meta.bg, color: meta.color }}>{meta.label}</span>
                    </td>
                    <td className="px-4 py-3 text-sm align-top" style={{ color: '#1e293b' }}>{a.sujet}</td>
                    <td className="px-4 py-3 text-sm leading-relaxed align-top" style={{ color: '#475569' }}>{a.apport}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Vue cartes */}
      {view === 'cartes' && (
        <div className="space-y-8">
          {[{ key: 'incontournables' as const, label: 'Arrêts incontournables', sub: 'absence rédhibitoire en copie', color: '#dc2626' },
            { key: 'recommandees' as const, label: 'Arrêts recommandés', sub: 'enrichissent la copie', color: '#2563eb' },
            { key: 'signatures' as const, label: 'Arrêts de signature', sub: 'distinguent les meilleures copies', color: '#d97706' }
          ].map(({ key, label, sub, color }) => (
            data[key]?.length > 0 && (
              <div key={key}>
                <h2 className="text-base font-bold mb-1 flex items-center gap-2" style={{ color }}>
                  <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: color }} />
                  {label}
                  <span className="text-xs font-normal text-slate-400 ml-1">— {sub}</span>
                </h2>
                {data[key].map((a, i) => <ArretCard key={i} arret={a} variant={key === 'incontournables' ? 'incontournable' : key === 'recommandees' ? 'recommandee' : 'signature'} />)}
              </div>
            )
          ))}
        </div>
      )}

      <div className="flex justify-end mt-4"><RegenBtn onClick={load} /></div>
    </div>
  );
}

// ─── Révision active tab ──────────────────────────────────────────────────────

interface RevisionQuestion { question: string; reponse_attendue: string; difficulte: 'facile' | 'moyen' | 'difficile'; }
interface RevisionData {
  questions_rappel: RevisionQuestion[];
  feynman: { consigne: string; points_essentiels: string[] };
  distinctions_cles: { terme1: string; terme2: string; critere_distinction: string; exemple_a?: string; exemple_b?: string }[];
  schema_logique?: { titre: string; etapes: { numero: number; label: string; contenu: string }[] };
  connexions: { matiere: string; point_commun: string; nuance: string }[];
}

function QuestionCard({ q, index }: { q: RevisionQuestion; index: number }) {
  const [revealed, setRevealed] = useState(false);
  const dColor = { facile: '#16a34a', moyen: '#d97706', difficile: '#dc2626' }[q.difficulte];
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 mb-3">
      <div className="flex items-start justify-between gap-3 mb-3">
        <p className="text-sm font-medium leading-relaxed" style={{ color: '#1e293b' }}>
          <span className="font-bold mr-2" style={{ color: '#2563eb' }}>Q{index + 1}.</span>{q.question}
        </p>
        <span className="text-xs px-2 py-0.5 rounded-full shrink-0 font-medium" style={{ backgroundColor: dColor + '20', color: dColor }}>{q.difficulte}</span>
      </div>
      {!revealed ? (
        <button onClick={() => setRevealed(true)} className="w-full py-2 rounded-lg border-2 border-dashed text-sm font-medium hover:bg-slate-50" style={{ borderColor: '#cbd5e1', color: '#64748b' }}>
          Révéler la réponse
        </button>
      ) : (
        <div className="p-4 rounded-lg border border-green-200 text-sm leading-relaxed" style={{ backgroundColor: '#f0fdf4', color: '#166534' }}>
          <Check className="w-4 h-4 inline mr-1.5" />{q.reponse_attendue}
        </div>
      )}
    </div>
  );
}

function RevisionTab({ matiere, chapitre }: { matiere: Matiere; chapitre: Chapitre }) {
  const [data, setData] = useState<RevisionData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [feynmanText, setFeynmanText] = useState('');
  const [feynmanRevealed, setFeynmanRevealed] = useState(false);

  const load = useCallback(async () => {
    setLoading(true); setError(''); setFeynmanText(''); setFeynmanRevealed(false);
    try {
      const res = await fetch('/api/revision', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ matiere: matiere.title, chapitre: chapitre.title, niveau: chapitre.niveau }),
      });
      const d = await res.json();
      if (d.error) throw new Error(d.error);
      setData(d);
    } catch { setError('Erreur lors du chargement du module de révision.'); }
    finally { setLoading(false); }
  }, [matiere.title, chapitre.title, chapitre.niveau]);

  useEffect(() => { load(); }, [load]);

  if (loading) return <LoadingState color={matiere.color} label="Génération du module de révision cognitive…" />;
  if (error) return <ErrorState msg={error} />;
  if (!data) return null;

  return (
    <div className="space-y-10">
      <section>
        <h2 className="text-base font-bold mb-1" style={{ color: '#1e3a5f' }}>Rappel actif</h2>
        <p className="text-xs mb-4" style={{ color: '#64748b' }}>Répondez sans consulter le cours, puis révélez la correction.</p>
        {data.questions_rappel?.map((q, i) => <QuestionCard key={i} q={q} index={i} />)}
      </section>

      {data.feynman && (
        <section>
          <h2 className="text-base font-bold mb-1" style={{ color: '#1e3a5f' }}>Technique Feynman</h2>
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <p className="text-sm font-medium mb-3" style={{ color: '#1e293b' }}>{data.feynman.consigne}</p>
            <textarea value={feynmanText} onChange={(e) => setFeynmanText(e.target.value)}
              placeholder="Rédigez votre explication ici…"
              className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 resize-none"
              style={{ minHeight: '120px', color: '#1e293b' }} />
            <div className="flex items-center justify-between mt-3">
              <button onClick={() => setFeynmanRevealed(!feynmanRevealed)} className="text-xs underline" style={{ color: '#64748b' }}>
                {feynmanRevealed ? 'Masquer' : 'Voir les points essentiels'}
              </button>
              {feynmanText && <span className="text-xs" style={{ color: '#94a3b8' }}>{feynmanText.split(' ').filter(Boolean).length} mots</span>}
            </div>
            {feynmanRevealed && (
              <ul className="mt-3 space-y-1">
                {data.feynman.points_essentiels?.map((p, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm" style={{ color: '#166534' }}>
                    <Check className="w-4 h-4 shrink-0 mt-0.5" />{p}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {data.distinctions_cles?.length > 0 && (
        <section>
          <h2 className="text-base font-bold mb-1" style={{ color: '#1e3a5f' }}>Distinctions clés</h2>
          <div className="space-y-4">
            {data.distinctions_cles.map((d, i) => (
              <div key={i} className="bg-white rounded-xl border border-slate-200 p-5">
                <p className="text-xs font-semibold uppercase tracking-wide mb-3" style={{ color: '#94a3b8' }}>Distinction n°{i + 1}</p>
                <div className="grid grid-cols-2 gap-4 mb-3">
                  <div className="p-3 rounded-lg" style={{ backgroundColor: '#eff6ff' }}>
                    <p className="text-xs font-bold mb-1" style={{ color: '#2563eb' }}>{d.terme1}</p>
                    {d.exemple_a && <p className="text-xs" style={{ color: '#475569' }}>Ex : {d.exemple_a}</p>}
                  </div>
                  <div className="p-3 rounded-lg" style={{ backgroundColor: '#fef2f2' }}>
                    <p className="text-xs font-bold mb-1" style={{ color: '#dc2626' }}>{d.terme2}</p>
                    {d.exemple_b && <p className="text-xs" style={{ color: '#475569' }}>Ex : {d.exemple_b}</p>}
                  </div>
                </div>
                <p className="text-sm" style={{ color: '#334155' }}><strong>Critère :</strong> {d.critere_distinction}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {(data.schema_logique?.etapes?.length ?? 0) > 0 && (
        <section>
          <h2 className="text-base font-bold mb-3" style={{ color: '#1e3a5f' }}>{data.schema_logique!.titre}</h2>
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            {data.schema_logique!.etapes.map((e, i) => (
              <div key={i} className="flex gap-4 mb-4 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0" style={{ backgroundColor: matiere.color }}>{e.numero}</div>
                  {i < data.schema_logique!.etapes.length - 1 && <div className="w-px flex-1 mt-1" style={{ backgroundColor: matiere.color + '30' }} />}
                </div>
                <div className="pb-4">
                  <p className="text-sm font-semibold mb-0.5" style={{ color: '#1e293b' }}>{e.label}</p>
                  <p className="text-sm" style={{ color: '#475569' }}>{e.contenu}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {data.connexions?.length > 0 && (
        <section>
          <h2 className="text-base font-bold mb-1" style={{ color: '#1e3a5f' }}>Connexions inter-matières</h2>
          <div className="space-y-3">
            {data.connexions.map((c, i) => (
              <div key={i} className="bg-white rounded-xl border border-slate-200 p-4">
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full inline-block mb-2" style={{ backgroundColor: matiere.colorLight, color: matiere.color }}>{c.matiere}</span>
                <p className="text-sm mb-1" style={{ color: '#334155' }}><strong>Point commun :</strong> {c.point_commun}</p>
                <p className="text-sm" style={{ color: '#64748b' }}><strong>Nuance :</strong> {c.nuance}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="flex justify-end"><RegenBtn onClick={load} /></div>
    </div>
  );
}

// ─── Veille tab ───────────────────────────────────────────────────────────────

function VeilleTab({ matiere, chapitre }: { matiere: Matiere; chapitre: Chapitre }) {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true); setContent('');
    try {
      const res = await fetch('/api/veille', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ matiere: matiere.title, chapitre: chapitre.title }),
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
    } catch { setContent('Erreur lors du chargement.'); }
    finally { setLoading(false); }
  }, [matiere.title, chapitre.title]);

  useEffect(() => { load(); }, [load]);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg" style={{ backgroundColor: '#fffbeb', color: '#d97706' }}>
          <AlertCircle className="w-3.5 h-3.5" />
          Veille limitée à la date d&apos;entraînement IA —{' '}
          <a href="https://www.legifrance.gouv.fr/" target="_blank" rel="noreferrer" className="underline font-medium">Légifrance</a>
          {' '}pour les publications récentes
        </div>
        {!loading && content && <RegenBtn onClick={load} />}
      </div>
      {loading && content === '' && <LoadingState color={matiere.color} label="Chargement de la veille législative…" />}
      {content && (
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          {renderMarkdown(content)}
          {loading && <span className="inline-block w-2 h-4 ml-1 animate-pulse rounded-sm" style={{ backgroundColor: matiere.color }} />}
        </div>
      )}
    </div>
  );
}

// ─── Documents tab ────────────────────────────────────────────────────────────

interface DocTexte { ref: string; titre: string; extrait?: string; pourquoi_essentiel: string; }
interface DocData {
  textes_fondateurs?: DocTexte[];
  tableau_comparatif?: { titre: string; colonnes: string[]; lignes: string[][] };
  chronologie?: { date: string; evenement: string }[];
  ressources_officielles?: { nom: string; url: string; description: string }[];
}

function DocumentsTab({ matiere, chapitre }: { matiere: Matiere; chapitre: Chapitre }) {
  const [data, setData] = useState<DocData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [openTexte, setOpenTexte] = useState<number | null>(null);

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const res = await fetch('/api/documents', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ matiere: matiere.title, chapitre: chapitre.title, niveau: chapitre.niveau }),
      });
      const d = await res.json();
      if (d.error) throw new Error(d.error);
      setData(d);
    } catch { setError('Erreur lors du chargement des documents.'); }
    finally { setLoading(false); }
  }, [matiere.title, chapitre.title, chapitre.niveau]);

  useEffect(() => { load(); }, [load]);

  if (loading) return <LoadingState color={matiere.color} label="Constitution de la compilation documentaire…" />;
  if (error) return <ErrorState msg={error} />;
  if (!data) return null;

  return (
    <div className="space-y-10">
      {data.textes_fondateurs && data.textes_fondateurs.length > 0 && (
        <section>
          <h2 className="text-base font-bold mb-1" style={{ color: '#1e3a5f' }}>Textes fondateurs</h2>
          <div className="space-y-3">
            {data.textes_fondateurs.map((t, i) => (
              <div key={i} className="bg-white rounded-xl border border-slate-200 p-5">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <p className="text-xs font-mono font-semibold mb-0.5" style={{ color: matiere.color }}>{t.ref}</p>
                    <p className="text-sm font-semibold" style={{ color: '#1e293b' }}>{t.titre}</p>
                  </div>
                  {t.extrait && (
                    <button onClick={() => setOpenTexte(openTexte === i ? null : i)} className="shrink-0 text-xs flex items-center gap-1" style={{ color: '#64748b' }}>
                      {openTexte === i ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />} Texte
                    </button>
                  )}
                </div>
                <p className="text-sm mb-2" style={{ color: '#475569' }}>{t.pourquoi_essentiel}</p>
                {openTexte === i && t.extrait && (
                  <div className="mt-3 p-4 rounded-lg border-l-2 text-sm italic leading-relaxed" style={{ borderColor: matiere.color, backgroundColor: matiere.colorLight, color: '#334155' }}>
                    {t.extrait}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {data.tableau_comparatif && data.tableau_comparatif.lignes?.length > 0 && (
        <section>
          <h2 className="text-base font-bold mb-3" style={{ color: '#1e3a5f' }}>{data.tableau_comparatif.titre}</h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ backgroundColor: matiere.colorLight }}>
                  {data.tableau_comparatif.colonnes.map((col, i) => (
                    <th key={i} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide" style={{ color: matiere.color }}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.tableau_comparatif.lignes.map((row, i) => (
                  <tr key={i} className="border-t border-slate-100" style={{ backgroundColor: i % 2 === 0 ? 'white' : '#f8fafc' }}>
                    {row.map((cell, j) => (
                      <td key={j} className="px-4 py-3 text-sm" style={{ color: j === 0 ? '#1e293b' : '#475569', fontWeight: j === 0 ? 600 : 400 }}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {data.chronologie && data.chronologie.length > 0 && (
        <section>
          <h2 className="text-base font-bold mb-4" style={{ color: '#1e3a5f' }}>Chronologie</h2>
          <div className="relative pl-5 border-l-2" style={{ borderColor: matiere.color + '40' }}>
            {data.chronologie.map((e, i) => (
              <div key={i} className="mb-5 relative">
                <div className="absolute -left-[22px] w-4 h-4 rounded-full border-2 border-white" style={{ backgroundColor: matiere.color }} />
                <span className="text-xs font-mono font-bold inline-block mb-0.5" style={{ color: matiere.color }}>{e.date}</span>
                <p className="text-sm leading-relaxed" style={{ color: '#334155' }}>{e.evenement}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {data.ressources_officielles && data.ressources_officielles.length > 0 && (
        <section>
          <h2 className="text-base font-bold mb-3" style={{ color: '#1e3a5f' }}>Ressources officielles</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {data.ressources_officielles.map((r, i) => (
              <a key={i} href={r.url} target="_blank" rel="noreferrer"
                className="flex items-start gap-3 p-4 bg-white rounded-xl border border-slate-200 hover:border-slate-300 transition-colors group">
                <ExternalLink className="w-4 h-4 shrink-0 mt-0.5" style={{ color: matiere.color }} />
                <div>
                  <p className="text-sm font-semibold group-hover:underline" style={{ color: '#1e293b' }}>{r.nom}</p>
                  <p className="text-xs mt-0.5" style={{ color: '#64748b' }}>{r.description}</p>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      <div className="flex justify-end"><RegenBtn onClick={load} /></div>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function CoursClient({ matiere, chapitre }: { matiere: Matiere; chapitre: Chapitre }) {
  const [activeTab, setActiveTab] = useState<TabId>('cours');

  // Cours state
  const [coursContent, setCoursContent] = useState('');
  const [coursLoading, setCoursLoading] = useState(false);
  const [coursLoaded, setCoursLoaded] = useState(false);

  // Plan interactif state
  const [planData, setPlanData] = useState<PlanData | null>(null);
  const [planLoading, setPlanLoading] = useState(false);
  const [showPlan, setShowPlan] = useState(true);

  const generatePlan = useCallback(async () => {
    setPlanLoading(true);
    try {
      const res = await fetch('/api/plan', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ matiere: matiere.title, chapitre: chapitre.title, desc: chapitre.desc, niveau: chapitre.niveau }),
      });
      const d = await res.json();
      if (!d.error) setPlanData(d);
    } catch { /* silently fail */ }
    finally { setPlanLoading(false); }
  }, [matiere.title, chapitre.title, chapitre.desc, chapitre.niveau]);

  const generateCours = useCallback(async () => {
    setCoursLoading(true); setCoursContent(''); setCoursLoaded(false);
    try {
      const res = await fetch('/api/cours', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ matiere: matiere.title, chapitre: chapitre.title, desc: chapitre.desc, niveau: chapitre.niveau }),
      });
      if (!res.body) { setCoursContent('Erreur de connexion.'); return; }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let full = '';
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        full += decoder.decode(value, { stream: true });
        setCoursContent(full);
      }
      setCoursLoaded(true);
    } catch { setCoursContent('Erreur de connexion.'); }
    finally { setCoursLoading(false); }
  }, [matiere.title, chapitre.title, chapitre.desc, chapitre.niveau]);

  useEffect(() => {
    generatePlan();
    generateCours();
  }, [generatePlan, generateCours]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex gap-8">
        {/* Sidebar */}
        <aside className="hidden lg:block w-56 shrink-0">
          <div className="sticky top-24">
            <Link href="/cours" className="flex items-center gap-1.5 text-xs mb-4 hover:underline" style={{ color: '#64748b' }}>
              <BookOpen className="w-3.5 h-3.5" /> Tous les cours
            </Link>
            <div className="text-xs font-semibold uppercase tracking-wide mb-2 px-1" style={{ color: matiere.color }}>{matiere.title}</div>
            <nav className="space-y-0.5">
              {matiere.chapitres.map((ch) => {
                const active = ch.id === chapitre.id;
                return (
                  <Link key={ch.id} href={`/cours/${matiere.id}/${ch.id}`}
                    className={`block px-3 py-2 rounded-lg text-xs transition-colors ${active ? 'font-medium' : 'hover:bg-slate-50'}`}
                    style={active ? { backgroundColor: matiere.colorLight, color: matiere.color } : { color: '#475569' }}>
                    {ch.title}
                  </Link>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1 min-w-0">
          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 text-xs mb-4" style={{ color: '#94a3b8' }}>
            <Link href="/cours" className="hover:underline">Cours</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href={`/cours/${matiere.id}`} className="hover:underline">{matiere.title}</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span style={{ color: '#1e293b' }}>{chapitre.title}</span>
          </div>

          {/* Chapter header */}
          <div className="mb-6">
            <span className="text-xs font-medium px-2 py-0.5 rounded-full mb-2 inline-block" style={{ backgroundColor: matiere.colorLight, color: matiere.color }}>{chapitre.niveau}</span>
            <h1 className="text-2xl font-bold" style={{ color: '#1e3a5f' }}>{chapitre.title}</h1>
            <p className="text-sm mt-1" style={{ color: '#64748b' }}>{chapitre.desc}</p>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mb-6 border-b border-slate-200 overflow-x-auto">
            {TABS.map((tab) => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${activeTab === tab.id ? 'border-current' : 'border-transparent hover:text-slate-700'}`}
                style={activeTab === tab.id ? { color: matiere.color, borderColor: matiere.color } : { color: '#94a3b8' }}>
                {tab.icon}{tab.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div>
            {activeTab === 'cours' && (
              <div>
                {/* Plan interactif */}
                {(planLoading || planData) && (
                  <div className="mb-4">
                    {planLoading && !planData && (
                      <div className="rounded-xl border border-slate-200 px-5 py-3 flex items-center gap-2 text-xs" style={{ color: '#94a3b8' }}>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" style={{ color: matiere.color }} />
                        Génération du plan interactif…
                      </div>
                    )}
                    {planData && (
                      <div>
                        <button onClick={() => setShowPlan(!showPlan)} className="flex items-center gap-1.5 text-xs mb-2" style={{ color: '#64748b' }}>
                          {showPlan ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                          {showPlan ? 'Masquer le plan' : 'Afficher le plan interactif'}
                        </button>
                        {showPlan && <PlanInteractif plan={planData} color={matiere.color} colorLight={matiere.colorLight} />}
                      </div>
                    )}
                  </div>
                )}

                {/* Cours streaming */}
                {(coursLoaded || coursContent) && (
                  <div className="flex justify-end mb-3">
                    <RegenBtn onClick={generateCours} disabled={coursLoading} />
                  </div>
                )}
                <div className="bg-white rounded-xl border border-slate-200 p-6 min-h-96">
                  {coursLoading && coursContent === '' && (
                    <div className="flex flex-col items-center justify-center py-20 gap-3" style={{ color: '#94a3b8' }}>
                      <Loader2 className="w-8 h-8 animate-spin" style={{ color: matiere.color }} />
                      <p className="text-sm">Rédaction du cours…</p>
                      <p className="text-xs">{matiere.title} · {chapitre.niveau}</p>
                    </div>
                  )}
                  {coursContent && (
                    <div>
                      {renderMarkdown(coursContent)}
                      {coursLoading && <span className="inline-block w-2 h-4 ml-1 animate-pulse rounded-sm" style={{ backgroundColor: matiere.color }} />}
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'fiche' && <FicheTab matiere={matiere} chapitre={chapitre} />}
            {activeTab === 'jurisprudences' && <JurisprudenceTab matiere={matiere} chapitre={chapitre} />}
            {activeTab === 'revision' && <RevisionTab matiere={matiere} chapitre={chapitre} />}
            {activeTab === 'veille' && <VeilleTab matiere={matiere} chapitre={chapitre} />}
            {activeTab === 'documents' && <DocumentsTab matiere={matiere} chapitre={chapitre} />}
          </div>
        </div>
      </div>
    </div>
  );
}
