'use client';

import { useState } from 'react';
import { Layers, RefreshCw, Loader2, RotateCcw } from 'lucide-react';
import { FLASHCARDS_MOCK, type Flashcard } from '@/lib/legal-data';

export default function FlashcardsPage() {
  const [cards, setCards] = useState<Flashcard[]>(FLASHCARDS_MOCK);
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [known, setKnown] = useState<Record<string, boolean>>({});
  const [subject, setSubject] = useState('Droit civil — Obligations');
  const [count, setCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function toggle(id: string) {
    setFlipped((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function markKnown(id: string, v: boolean) {
    setKnown((prev) => ({ ...prev, [id]: v }));
  }

  async function generate() {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/flashcards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject, count }),
      });
      const data = await res.json();
      if (data.cards && data.cards.length > 0) {
        const newCards: Flashcard[] = data.cards.map(
          (c: { front: string; back: string; source: string }, i: number) => ({
            id: `gen-${Date.now()}-${i}`,
            front: c.front,
            back: c.back,
            source: c.source ?? '',
            subject,
            difficulty: 'moyen' as const,
          })
        );
        setCards((prev) => [...newCards, ...prev]);
        setFlipped({});
        setKnown({});
      } else {
        setError("Aucune carte générée. Vérifiez que ANTHROPIC_API_KEY est configurée dans .env.local.");
      }
    } catch {
      setError('Erreur lors de la génération des flashcards.');
    } finally {
      setLoading(false);
    }
  }

  const toReview = cards.filter((c) => !known[c.id]);
  const knownCards = cards.filter((c) => known[c.id]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <Layers className="w-5 h-5" style={{ color: '#0891b2' }} />
          <h1 className="text-2xl font-bold" style={{ color: '#1e3a5f' }}>
            Flashcards
          </h1>
        </div>
        <p className="text-sm" style={{ color: '#64748b' }}>
          {toReview.length} carte{toReview.length !== 1 ? 's' : ''} à revoir ·{' '}
          {knownCards.length} maîtrisée{knownCards.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Generate */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 mb-8">
        <p className="text-sm font-medium mb-3" style={{ color: '#1e3a5f' }}>
          Générer de nouvelles cartes
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Sujet (ex : Droit pénal — infractions)"
            className="border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-400"
            style={{ color: '#1e293b', minWidth: '250px' }}
          />
          <select
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none"
            style={{ color: '#1e293b' }}
          >
            {[3, 5, 8, 10].map((n) => (
              <option key={n} value={n}>{n} cartes</option>
            ))}
          </select>
          <button
            onClick={generate}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-white text-sm font-medium disabled:opacity-50"
            style={{ backgroundColor: '#0891b2' }}
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
            Générer
          </button>
          <button
            onClick={() => { setFlipped({}); setKnown({}); }}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm border border-slate-200 hover:bg-slate-50"
            style={{ color: '#64748b' }}
          >
            <RotateCcw className="w-4 h-4" />
            Réinitialiser
          </button>
        </div>
        {error && <p className="text-sm mt-2" style={{ color: '#dc2626' }}>{error}</p>}
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {cards.map((card) => {
          const isFlipped = !!flipped[card.id];
          const isKnown = !!known[card.id];
          return (
            <div
              key={card.id}
              className={`card-flip h-56 ${isKnown ? 'opacity-50' : ''}`}
            >
              <div className={`card-flip-inner h-full ${isFlipped ? 'flipped' : ''}`}>
                {/* Front */}
                <div
                  className="card-face h-full bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between cursor-pointer"
                  onClick={() => toggle(card.id)}
                >
                  <div>
                    <span
                      className="text-xs font-medium px-2 py-0.5 rounded-full mb-3 inline-block"
                      style={{ backgroundColor: '#eff6ff', color: '#2563eb' }}
                    >
                      {card.subject}
                    </span>
                    <p className="text-sm font-medium leading-relaxed" style={{ color: '#1e293b' }}>
                      {card.front}
                    </p>
                  </div>
                  <p className="text-xs" style={{ color: '#94a3b8' }}>Cliquer pour voir la réponse</p>
                </div>

                {/* Back */}
                <div
                  className="card-face card-back bg-white rounded-xl border border-blue-200 p-5 flex flex-col justify-between cursor-pointer"
                  style={{ backgroundColor: '#f8fafc' }}
                  onClick={() => toggle(card.id)}
                >
                  <div>
                    <p className="text-sm leading-relaxed mb-2" style={{ color: '#1e293b' }}>
                      {card.back}
                    </p>
                    {card.source && (
                      <p className="text-xs" style={{ color: '#64748b' }}>{card.source}</p>
                    )}
                  </div>
                  <div className="flex gap-2 mt-3" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => markKnown(card.id, true)}
                      className="flex-1 py-1.5 rounded-lg text-xs font-medium text-white"
                      style={{ backgroundColor: '#16a34a' }}
                    >
                      Je savais ✓
                    </button>
                    <button
                      onClick={() => markKnown(card.id, false)}
                      className="flex-1 py-1.5 rounded-lg text-xs font-medium border border-slate-300 hover:bg-slate-50"
                      style={{ color: '#64748b' }}
                    >
                      À revoir
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
