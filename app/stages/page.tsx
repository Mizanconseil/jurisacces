'use client';

import { useState } from 'react';
import { MapPin, Clock, Euro, Users, AlertTriangle, CheckCircle, Calculator } from 'lucide-react';
import { STAGES_MOCK, MENTORS_MOCK, type StageOffer } from '@/lib/legal-data';

const SPECIALTIES = ['Toutes', 'Droit civil', 'Droit pénal', 'Droit administratif', 'Droit social', 'Droit des affaires', 'Droit commercial', 'Propriété intellectuelle', "Droit de l'environnement", 'Droit des technologies'];
const CITIES = ['Toutes', 'Paris', 'Lyon', 'Boulogne-Billancourt', 'Autres'];

const CITY_COSTS: Record<string, { rent: number; transport: number }> = {
  Paris: { rent: 900, transport: 120 },
  Lyon: { rent: 650, transport: 75 },
  'Boulogne-Billancourt': { rent: 850, transport: 100 },
  Bordeaux: { rent: 600, transport: 60 },
  Marseille: { rent: 550, transport: 65 },
};

function StageCard({ offer }: { offer: StageOffer }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <h3 className="font-semibold text-sm" style={{ color: '#1e3a5f' }}>
            {offer.title}
          </h3>
          <p className="text-sm mt-0.5" style={{ color: '#64748b' }}>
            {offer.organization}
          </p>
        </div>
        <span
          className={`flex-shrink-0 flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
            offer.remunerated ? 'text-green-700' : 'text-red-700'
          }`}
          style={{ backgroundColor: offer.remunerated ? '#f0fdf4' : '#fef2f2' }}
        >
          <Euro className="w-3 h-3" />
          {offer.remunerated ? `${offer.gratification} €/mois` : 'Non rémunéré'}
        </span>
      </div>

      {!offer.remunerated && (
        <div className="flex items-start gap-2 p-2 rounded-lg mb-3" style={{ backgroundColor: '#fef9c3' }}>
          <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: '#d97706' }} />
          <p className="text-xs" style={{ color: '#92400e' }}>
            Gratification 0 € — stage financièrement inaccessible pour de nombreux étudiants
          </p>
        </div>
      )}

      <div className="flex flex-wrap gap-3 text-xs mb-3" style={{ color: '#64748b' }}>
        <span className="flex items-center gap-1">
          <MapPin className="w-3 h-3" /> {offer.city}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="w-3 h-3" /> {offer.duration}
        </span>
        <span
          className="px-2 py-0.5 rounded-full border"
          style={{ borderColor: '#e2e8f0', color: '#1e293b' }}
        >
          {offer.specialty}
        </span>
        <span
          className="px-2 py-0.5 rounded-full"
          style={{ backgroundColor: '#eff6ff', color: '#2563eb' }}
        >
          {offer.level}
        </span>
      </div>

      <p className="text-xs leading-relaxed" style={{ color: '#64748b' }}>
        {offer.description}
      </p>
    </div>
  );
}

export default function StagesPage() {
  const [filterRemunerated, setFilterRemunerated] = useState(false);
  const [filterSpecialty, setFilterSpecialty] = useState('Toutes');
  const [filterCity, setFilterCity] = useState('Toutes');

  const [simCity, setSimCity] = useState('Paris');
  const [simMonths, setSimMonths] = useState(3);
  const [simGratification, setSimGratification] = useState(650);

  const costs = CITY_COSTS[simCity] ?? { rent: 700, transport: 80 };
  const totalCost = (costs.rent + costs.transport + 300) * simMonths;
  const totalGratification = simGratification * simMonths;
  const netBalance = totalGratification - totalCost;

  const filtered = STAGES_MOCK.filter((s) => {
    if (filterRemunerated && !s.remunerated) return false;
    if (filterSpecialty !== 'Toutes' && s.specialty !== filterSpecialty) return false;
    if (filterCity !== 'Toutes' && !s.city.includes(filterCity)) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <Users className="w-5 h-5" style={{ color: '#16a34a' }} />
          <h1 className="text-2xl font-bold" style={{ color: '#1e3a5f' }}>
            Réseau & Stages
          </h1>
        </div>
        <p className="text-sm max-w-2xl" style={{ color: '#64748b' }}>
          Stages filtrés par accessibilité financière, mentors bénévoles et simulateur de coût.
          Aucun critère de « cultural fit » — les sélections sont transparentes.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-8 border-b border-slate-200">
        {['Offres de stage', 'Mentors', 'Simulateur'].map((tab, i) => (
          <button
            key={tab}
            id={`tab-${i}`}
            className="pb-3 text-sm font-medium border-b-2 transition-colors -mb-px"
            style={
              tab === 'Offres de stage'
                ? { borderColor: '#2563eb', color: '#2563eb' }
                : { borderColor: 'transparent', color: '#64748b' }
            }
            onClick={() => {
              document.querySelectorAll('[id^=tab-]').forEach((el) => {
                (el as HTMLButtonElement).style.borderColor = 'transparent';
                (el as HTMLButtonElement).style.color = '#64748b';
              });
              const btn = document.getElementById(`tab-${i}`) as HTMLButtonElement;
              btn.style.borderColor = '#2563eb';
              btn.style.color = '#2563eb';
              document.querySelectorAll('[data-section]').forEach((s) => {
                (s as HTMLElement).style.display = 'none';
              });
              const section = document.getElementById(`section-${i}`);
              if (section) section.style.display = 'block';
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Section 0: Stages */}
      <div id="section-0" data-section>
        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-6">
          <label className="flex items-center gap-2 text-sm cursor-pointer" style={{ color: '#1e293b' }}>
            <input
              type="checkbox"
              checked={filterRemunerated}
              onChange={(e) => setFilterRemunerated(e.target.checked)}
              className="rounded"
            />
            Rémunérées uniquement
          </label>
          <select
            value={filterSpecialty}
            onChange={(e) => setFilterSpecialty(e.target.value)}
            className="border border-slate-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none"
            style={{ color: '#1e293b' }}
          >
            {SPECIALTIES.map((s) => <option key={s}>{s}</option>)}
          </select>
          <select
            value={filterCity}
            onChange={(e) => setFilterCity(e.target.value)}
            className="border border-slate-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none"
            style={{ color: '#1e293b' }}
          >
            {CITIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <span className="text-sm self-center" style={{ color: '#64748b' }}>
            {filtered.length} offre{filtered.length !== 1 ? 's' : ''}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((offer) => <StageCard key={offer.id} offer={offer} />)}
          {filtered.length === 0 && (
            <p className="col-span-2 text-center py-10 text-sm" style={{ color: '#94a3b8' }}>
              Aucune offre ne correspond à vos filtres.
            </p>
          )}
        </div>
      </div>

      {/* Section 1: Mentors */}
      <div id="section-1" data-section style={{ display: 'none' }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {MENTORS_MOCK.map((mentor) => (
            <div key={mentor.id} className="bg-white rounded-xl border border-slate-200 p-5">
              <div className="flex items-start gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                  style={{ backgroundColor: '#1e3a5f' }}
                >
                  {mentor.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                </div>
                <div>
                  <h3 className="font-semibold text-sm" style={{ color: '#1e3a5f' }}>
                    {mentor.name}
                  </h3>
                  <p className="text-xs" style={{ color: '#64748b' }}>{mentor.role}</p>
                </div>
              </div>
              <div className="space-y-2 mb-4 text-xs" style={{ color: '#64748b' }}>
                <p><strong style={{ color: '#1e293b' }}>Spécialité :</strong> {mentor.specialty}</p>
                <p><strong style={{ color: '#1e293b' }}>Expérience :</strong> {mentor.experience}</p>
                <p><strong style={{ color: '#1e293b' }}>Parcours :</strong> {mentor.background}</p>
                <p className="flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" style={{ color: '#16a34a' }} />
                  {mentor.availability}
                </p>
              </div>
              <button
                className="w-full py-2 rounded-lg text-sm font-medium border border-slate-200 hover:bg-slate-50 transition-colors"
                style={{ color: '#1e3a5f' }}
              >
                Prendre contact
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: Simulateur */}
      <div id="section-2" data-section style={{ display: 'none' }}>
        <div className="max-w-lg">
          <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
            <div className="flex items-center gap-2 mb-5">
              <Calculator className="w-5 h-5" style={{ color: '#2563eb' }} />
              <h2 className="font-semibold" style={{ color: '#1e3a5f' }}>
                Simulateur de coût de stage
              </h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium block mb-1" style={{ color: '#1e293b' }}>
                  Ville du stage
                </label>
                <select
                  value={simCity}
                  onChange={(e) => setSimCity(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none"
                  style={{ color: '#1e293b' }}
                >
                  {Object.keys(CITY_COSTS).map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium block mb-1" style={{ color: '#1e293b' }}>
                  Durée (mois) : {simMonths}
                </label>
                <input
                  type="range"
                  min={1}
                  max={12}
                  value={simMonths}
                  onChange={(e) => setSimMonths(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-sm font-medium block mb-1" style={{ color: '#1e293b' }}>
                  Gratification mensuelle (€)
                </label>
                <input
                  type="number"
                  value={simGratification}
                  onChange={(e) => setSimGratification(Number(e.target.value))}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none"
                  style={{ color: '#1e293b' }}
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h3 className="font-semibold mb-4" style={{ color: '#1e3a5f' }}>Résultat</h3>
            <div className="space-y-3">
              {[
                { label: `Loyer estimé (${simCity})`, value: `-${(costs.rent * simMonths).toLocaleString('fr-FR')} €`, negative: true },
                { label: 'Transport', value: `-${(costs.transport * simMonths).toLocaleString('fr-FR')} €`, negative: true },
                { label: 'Alimentation (est.)', value: `-${(300 * simMonths).toLocaleString('fr-FR')} €`, negative: true },
                { label: 'Gratification totale', value: `+${totalGratification.toLocaleString('fr-FR')} €`, negative: false },
              ].map(({ label, value, negative }) => (
                <div key={label} className="flex justify-between text-sm">
                  <span style={{ color: '#64748b' }}>{label}</span>
                  <span style={{ color: negative ? '#dc2626' : '#16a34a' }} className="font-medium">{value}</span>
                </div>
              ))}
              <div className="border-t border-slate-200 pt-3 flex justify-between">
                <span className="font-semibold" style={{ color: '#1e293b' }}>Solde net</span>
                <span
                  className="font-bold text-base"
                  style={{ color: netBalance >= 0 ? '#16a34a' : '#dc2626' }}
                >
                  {netBalance >= 0 ? '+' : ''}{netBalance.toLocaleString('fr-FR')} €
                </span>
              </div>
            </div>
            {netBalance < 0 && (
              <p className="text-xs mt-3 p-2 rounded-lg" style={{ backgroundColor: '#fef9c3', color: '#92400e' }}>
                Ce stage présente un coût net négatif. Pensez à demander les aides du Conseil National des Barreaux et les bourses régionales.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
