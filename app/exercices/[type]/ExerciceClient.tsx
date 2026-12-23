'use client';

import { useState, useEffect } from 'react';
import { Loader2, RefreshCw, ChevronRight, CheckCircle } from 'lucide-react';

type ExerciceType = 'cas-pratique' | 'qcm' | 'commentaire-arret' | 'dissertation' | 'note-synthese';

const TYPE_CONFIG: Record<ExerciceType, { title: string; placeholder: string; subject: string }> = {
  'cas-pratique': {
    title: 'Cas pratique',
    placeholder:
      "Rédigez votre cas pratique ici.\n\nStructure recommandée :\n1. Qualification des faits\n2. Règles applicables (citez les articles)\n3. Application au cas\n4. Conclusion",
    subject: 'Droit civil',
  },
  qcm: {
    title: 'QCM',
    placeholder: 'Chargement du QCM…',
    subject: 'Droit pénal',
  },
  'commentaire-arret': {
    title: "Commentaire d'arrêt",
    placeholder:
      "Rédigez votre commentaire ici.\n\nStructure recommandée :\nI. [Titre de la première partie]\n   A. [Sous-partie]\n   B. [Sous-partie]\nII. [Titre de la deuxième partie]\n   A. [Sous-partie]\n   B. [Sous-partie]",
    subject: 'Droit civil',
  },
  dissertation: {
    title: 'Dissertation juridique',
    placeholder:
      "Rédigez votre dissertation ici.\n\nRappel de la structure :\n- Introduction (accroche → définition → délimitation → problématique → annonce du plan)\n- I. [Titre]\n   A. ...\n   B. ...\n- II. [Titre]\n   A. ...\n   B. ...",
    subject: 'Droit constitutionnel',
  },
  'note-synthese': {
    title: 'Note de synthèse',
    placeholder:
      "Rédigez votre note de synthèse ici.\n\nConsignes : Synthèse neutre et structurée. Ne prenez pas position. Exploitez tous les documents.",
    subject: 'Droit public',
  },
};

interface QCMQuestion {
  question: string;
  options: { A: string; B: string; C: string; D: string };
  correct: string;
  explanation: string;
  source: string;
}

export default function ExerciceClient({ exerciceType }: { exerciceType: string }) {
  const type = (exerciceType as ExerciceType) in TYPE_CONFIG
    ? (exerciceType as ExerciceType)
    : 'cas-pratique';
  const config = TYPE_CONFIG[type];

  const [enonce, setEnonce] = useState('');
  const [reponse, setReponse] = useState('');
  const [correction, setCorrection] = useState('');
  const [qcmData, setQcmData] = useState<{ questions: QCMQuestion[] } | null>(null);
  const [qcmAnswers, setQcmAnswers] = useState<Record<number, string>>({});
  const [qcmSubmitted, setQcmSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [correcting, setCorrecting] = useState(false);
  const [subject, setSubject] = useState(config.subject);

  useEffect(() => {
    generateEnonce();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function generateEnonce() {
    setLoading(true);
    setEnonce('');
    setReponse('');
    setCorrection('');
    setQcmData(null);
    setQcmAnswers({});
    setQcmSubmitted(false);

    try {
      const res = await fetch('/api/exercice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, action: 'generate', subject }),
      });
      const data = await res.json();
      if (type === 'qcm' && data.questions) {
        setQcmData(data);
      } else {
        setEnonce(data.content ?? '');
      }
    } catch {
      setEnonce("Erreur lors de la génération. Vérifiez que ANTHROPIC_API_KEY est configurée dans .env.local.");
    } finally {
      setLoading(false);
    }
  }

  async function corriger() {
    if (!reponse.trim() || !enonce.trim()) return;
    setCorrecting(true);
    setCorrection('');
    try {
      const res = await fetch('/api/exercice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, action: 'correct', enonce, content: reponse }),
      });
      const data = await res.json();
      setCorrection(data.content ?? '');
    } catch {
      setCorrection('Erreur lors de la correction.');
    } finally {
      setCorrecting(false);
    }
  }

  function qcmScore() {
    if (!qcmData) return 0;
    return qcmData.questions.filter((q, i) => qcmAnswers[i] === q.correct).length;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center gap-2 text-sm mb-2" style={{ color: '#64748b' }}>
        <a href="/exercices" className="hover:underline">Exercices</a>
        <ChevronRight className="w-4 h-4" />
        <span style={{ color: '#1e293b' }}>{config.title}</span>
      </div>
      <h1 className="text-2xl font-bold mb-6" style={{ color: '#1e3a5f' }}>
        {config.title}
      </h1>

      <div className="flex flex-wrap items-center gap-3 mb-8">
        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-400 bg-white"
          style={{ color: '#1e293b', minWidth: '220px' }}
        >
          <option>Droit civil</option>
          <option>Droit pénal</option>
          <option>Droit administratif</option>
          <option>Droit constitutionnel</option>
          <option>Droit commercial</option>
          <option>Procédure civile</option>
          <option>Droit du travail</option>
          <option>Droit de l&apos;Union européenne</option>
          <option>Culture générale juridique</option>
        </select>
        <button
          onClick={generateEnonce}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-white text-sm font-medium disabled:opacity-50 transition-opacity hover:opacity-90"
          style={{ backgroundColor: '#2563eb' }}
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
          Générer un énoncé
        </button>
      </div>

      {/* QCM mode */}
      {type === 'qcm' && qcmData && (
        <div className="space-y-6">
          {qcmData.questions.map((q, i) => (
            <div key={i} className="bg-white rounded-xl border border-slate-200 p-6">
              <p className="font-medium mb-4" style={{ color: '#1e293b' }}>
                {i + 1}. {q.question}
              </p>
              <div className="space-y-2 mb-4">
                {(['A', 'B', 'C', 'D'] as const).map((opt) => {
                  const selected = qcmAnswers[i] === opt;
                  const isCorrect = qcmSubmitted && opt === q.correct;
                  const isWrong = qcmSubmitted && selected && opt !== q.correct;
                  return (
                    <label
                      key={opt}
                      className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                        isCorrect ? 'border-green-400 bg-green-50' : isWrong ? 'border-red-400 bg-red-50' : selected ? 'border-blue-400 bg-blue-50' : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`q${i}`}
                        value={opt}
                        checked={selected}
                        disabled={qcmSubmitted}
                        onChange={() => setQcmAnswers((prev) => ({ ...prev, [i]: opt }))}
                        className="mt-0.5"
                      />
                      <span className="text-sm" style={{ color: '#1e293b' }}>
                        <strong>{opt}.</strong> {q.options[opt]}
                      </span>
                    </label>
                  );
                })}
              </div>
              {qcmSubmitted && (
                <div className="p-3 rounded-lg text-sm" style={{ backgroundColor: '#f0fdf4', color: '#166534' }}>
                  <p className="font-medium mb-1">Explication :</p>
                  <p>{q.explanation}</p>
                  <p className="mt-1 text-xs" style={{ color: '#64748b' }}>{q.source}</p>
                </div>
              )}
            </div>
          ))}
          {!qcmSubmitted ? (
            <button
              onClick={() => setQcmSubmitted(true)}
              disabled={Object.keys(qcmAnswers).length < qcmData.questions.length}
              className="w-full py-3 rounded-xl text-white font-medium disabled:opacity-40"
              style={{ backgroundColor: '#1e3a5f' }}
            >
              Soumettre le QCM
            </button>
          ) : (
            <div className="text-center p-6 rounded-xl" style={{ backgroundColor: '#eff6ff' }}>
              <CheckCircle className="w-10 h-10 mx-auto mb-2" style={{ color: '#2563eb' }} />
              <p className="text-2xl font-bold" style={{ color: '#1e3a5f' }}>
                {qcmScore()} / {qcmData.questions.length}
              </p>
              <p className="text-sm mt-1" style={{ color: '#64748b' }}>
                {qcmScore() === qcmData.questions.length ? 'Parfait ! Toutes les réponses sont correctes.' : 'Consultez les explications ci-dessus pour progresser.'}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Standard mode */}
      {type !== 'qcm' && (
        <>
          {enonce && (
            <div className="mb-6 p-5 rounded-xl border border-slate-200" style={{ backgroundColor: '#f8fafc' }}>
              <p className="text-xs font-semibold mb-3 uppercase tracking-wide" style={{ color: '#64748b' }}>Énoncé</p>
              <div className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: '#1e293b' }}>{enonce}</div>
            </div>
          )}
          {enonce && (
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2" style={{ color: '#1e3a5f' }}>Votre réponse</label>
              <textarea
                value={reponse}
                onChange={(e) => setReponse(e.target.value)}
                placeholder={config.placeholder}
                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-400 transition-colors resize-none"
                style={{ minHeight: '220px', color: '#1e293b' }}
              />
              <button
                onClick={corriger}
                disabled={!reponse.trim() || correcting}
                className="mt-3 flex items-center gap-2 px-5 py-2.5 rounded-lg text-white text-sm font-medium disabled:opacity-50"
                style={{ backgroundColor: '#1e3a5f' }}
              >
                {correcting ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
                Soumettre pour correction
              </button>
            </div>
          )}
          {correction && (
            <div className="p-6 rounded-xl border border-green-200" style={{ backgroundColor: '#f0fdf4' }}>
              <p className="text-xs font-semibold mb-3 uppercase tracking-wide" style={{ color: '#16a34a' }}>Correction</p>
              <div className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: '#1e293b' }}>{correction}</div>
            </div>
          )}
          {!enonce && !loading && (
            <div className="text-center py-16 rounded-xl border-2 border-dashed border-slate-200" style={{ color: '#94a3b8' }}>
              <p className="font-medium mb-1">Aucun énoncé chargé</p>
              <p className="text-sm">Choisissez un thème et cliquez sur &quot;Générer un énoncé&quot;</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
