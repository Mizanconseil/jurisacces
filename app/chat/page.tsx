'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Shield, Loader2, Scale } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const SUGGESTIONS = [
  "Quelles sont les conditions de validité d'un contrat en droit français ?",
  "Expliquez la distinction entre faute pénale et faute civile.",
  "Qu'est-ce que le recours pour excès de pouvoir ?",
  "Comment fonctionne la prescription extinctive en droit civil ?",
  "Quels sont les éléments constitutifs d'une infraction pénale ?",
  "Expliquez le principe de légalité des délits et des peines.",
  "Quelle est la différence entre nullité absolue et nullité relative ?",
  "Comment se forme un contrat de travail à durée indéterminée ?",
  "Qu'est-ce que l'effet direct du droit de l'Union européenne ?",
  "Expliquez la hiérarchie des normes selon Kelsen.",
  "Quelles sont les voies de recours en matière civile ?",
  "Comment fonctionne la responsabilité du fait d'autrui ?",
];

function TypingIndicator() {
  return (
    <div className="flex gap-1 items-center px-4 py-3">
      <span className="w-2 h-2 rounded-full bg-slate-400 typing-dot" />
      <span className="w-2 h-2 rounded-full bg-slate-400 typing-dot" />
      <span className="w-2 h-2 rounded-full bg-slate-400 typing-dot" />
    </div>
  );
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  async function send(text?: string) {
    const content = text ?? input.trim();
    if (!content || loading) return;
    setInput('');
    setError('');

    const newMessages: Message[] = [...messages, { role: 'user', content }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? `Erreur ${res.status}`);
      }

      const reader = res.body?.getReader();
      if (!reader) throw new Error('Pas de flux de réponse');

      let assistantText = '';
      setMessages((prev) => [...prev, { role: 'assistant', content: '' }]);
      setLoading(false);

      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        assistantText += decoder.decode(value, { stream: true });
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = { role: 'assistant', content: assistantText };
          return updated;
        });
      }
    } catch (err: unknown) {
      setLoading(false);
      setError(err instanceof Error ? err.message : 'Erreur inconnue');
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }

  return (
    <div className="flex flex-col h-[calc(100vh-4rem-3.5rem)]">
      {/* Header */}
      <div className="border-b border-slate-200 px-4 py-3 flex items-center gap-3 bg-white">
        <Scale className="w-5 h-5" style={{ color: '#2563eb' }} />
        <div>
          <h1 className="font-semibold text-sm" style={{ color: '#1e3a5f' }}>
            JurisAI — Chat juridique
          </h1>
          <div className="flex items-center gap-1.5 mt-0.5">
            <Shield className="w-3 h-3" style={{ color: '#16a34a' }} />
            <span className="text-xs" style={{ color: '#64748b' }}>
              Ancré sur les référentiels officiels — toute réponse cite ses sources
            </span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.length === 0 && (
          <div className="max-w-2xl mx-auto text-center pt-8">
            <Scale className="w-12 h-12 mx-auto mb-4" style={{ color: '#e2e8f0' }} />
            <h2 className="text-lg font-semibold mb-2" style={{ color: '#1e3a5f' }}>
              Posez votre question juridique
            </h2>
            <p className="text-sm mb-8" style={{ color: '#64748b' }}>
              Chaque réponse cite ses sources. Si la source n'est pas disponible, l'IA vous le dit.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              {SUGGESTIONS.slice(0, 4).map((s, i) => (
                <button
                  key={i}
                  onClick={() => send(s)}
                  className="p-3 rounded-lg border border-slate-200 text-sm text-left hover:border-blue-300 hover:bg-blue-50 transition-colors"
                  style={{ color: '#1e293b' }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-2xl rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                msg.role === 'user'
                  ? 'text-white rounded-br-sm'
                  : 'border border-slate-200 rounded-bl-sm'
              }`}
              style={
                msg.role === 'user'
                  ? { backgroundColor: '#1e3a5f', color: '#fff' }
                  : { backgroundColor: '#f8fafc', color: '#1e293b' }
              }
            >
              {msg.content || (msg.role === 'assistant' ? <TypingIndicator /> : '')}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div
              className="rounded-2xl rounded-bl-sm border border-slate-200 px-4 py-3"
              style={{ backgroundColor: '#f8fafc' }}
            >
              <TypingIndicator />
            </div>
          </div>
        )}

        {error && (
          <div className="max-w-2xl mx-auto p-3 rounded-lg text-sm" style={{ backgroundColor: '#fef2f2', color: '#dc2626' }}>
            {error}
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="border-t border-slate-200 bg-white px-4 py-3">
        <div className="max-w-3xl mx-auto flex gap-3 items-end">
          <textarea
            ref={textareaRef}
            className="flex-1 resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:border-blue-400 transition-colors"
            style={{ minHeight: '48px', maxHeight: '160px', color: '#1e293b' }}
            placeholder="Posez votre question juridique…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
          />
          <button
            onClick={() => send()}
            disabled={!input.trim() || loading}
            className="w-11 h-11 rounded-xl flex items-center justify-center transition-opacity disabled:opacity-40"
            style={{ backgroundColor: '#2563eb' }}
          >
            {loading ? (
              <Loader2 className="w-4 h-4 text-white animate-spin" />
            ) : (
              <Send className="w-4 h-4 text-white" />
            )}
          </button>
        </div>
        <p className="text-xs text-center mt-2" style={{ color: '#94a3b8' }}>
          Les réponses sont à vocation pédagogique — pas une consultation juridique.
        </p>
      </div>
    </div>
  );
}
