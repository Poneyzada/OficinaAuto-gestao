import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Car,
  Flame,
  ShieldCheck,
  Sparkles,
  Tag,
  Wrench,
  X,
  Zap
} from 'lucide-react';
import {
  CATALOG_ITEMS,
  CATEGORY_FILTERS,
  VEHICLE_FILTERS,
  type CategoryId,
  type VehicleFilterId
} from '../data/catalog';

export type DriverProfileId = 'particular' | 'app' | 'socorro';

export interface UserGaragePrefs {
  vehicleId: VehicleFilterId;
  customVehicleText: string;
  categoryId: CategoryId;
  profile: DriverProfileId;
}

interface EntranceFilterModalProps {
  open: boolean;
  initialPrefs: UserGaragePrefs;
  onApply: (prefs: UserGaragePrefs, scrollToCatalog: boolean) => void;
  onSkip: () => void;
}

const PROFILE_OPTIONS: {
  id: DriverProfileId;
  label: string;
  sub: string;
  tag: string;
}[] = [
  {
    id: 'particular',
    label: 'Na Oficina',
    sub: 'Av. Tiradentes, 23',
    tag: '#CLIENTE-OFICINA'
  },
  {
    id: 'app',
    label: 'Motorista App',
    sub: 'Uber/99 • Taxa Zero SOS',
    tag: '#CLUBE-RATOS-DA-PISTA'
  },
  {
    id: 'socorro',
    label: 'Socorro BA-099',
    sub: 'Atendimento na Pista',
    tag: '#SOS-BA099'
  }
];

export const EntranceFilterModal: React.FC<EntranceFilterModalProps> = ({
  open,
  initialPrefs,
  onApply,
  onSkip
}) => {
  const [vehicleId, setVehicleId] = useState<VehicleFilterId>(initialPrefs.vehicleId);
  const [customVehicleText, setCustomVehicleText] = useState<string>(
    initialPrefs.customVehicleText
  );
  const [categoryId, setCategoryId] = useState<CategoryId>(initialPrefs.categoryId);
  const [profile, setProfile] = useState<DriverProfileId>(initialPrefs.profile);
  const [showOtherInput, setShowOtherInput] = useState<boolean>(
    Boolean(initialPrefs.customVehicleText)
  );

  useEffect(() => {
    if (open) {
      setVehicleId(initialPrefs.vehicleId);
      setCustomVehicleText(initialPrefs.customVehicleText);
      setCategoryId(initialPrefs.categoryId);
      setProfile(initialPrefs.profile);
      setShowOtherInput(Boolean(initialPrefs.customVehicleText));
    }
  }, [open, initialPrefs]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSkip();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onSkip]);

  // Live count of matching items in the catalog
  const matchCount = CATALOG_ITEMS.filter((item) => {
    const okCat = categoryId === 'todos' || item.category === categoryId;
    const okVeh = vehicleId === 'todos' || item.vehicles.includes(vehicleId);
    return okCat && okVeh;
  }).length;

  const selectedVehicleObj = VEHICLE_FILTERS.find((v) => v.id === vehicleId);
  const selectedCategoryObj = CATEGORY_FILTERS.find((c) => c.id === categoryId);
  const selectedProfileObj = PROFILE_OPTIONS.find((p) => p.id === profile)!;

  const previewTags = [
    selectedProfileObj.tag,
    selectedCategoryObj && categoryId !== 'todos' ? selectedCategoryObj.tag : '#CATALOGO-GERAL',
    selectedVehicleObj && vehicleId !== 'todos'
      ? `#${selectedVehicleObj.short.toUpperCase().replace(/[^A-Z0-9]+/g, '-')}`
      : customVehicleText.trim()
      ? `#${customVehicleText.trim().toUpperCase().replace(/[^A-Z0-9]+/g, '-')}`
      : null
  ].filter(Boolean) as string[];

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Personalizar catálogo para seu veículo"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#050912]/90 backdrop-blur-md overflow-y-auto"
    >
      <div className="jt-reveal w-full max-w-xl rounded-3xl bg-[#0D1526] border border-tosta-gold/35 shadow-2xl overflow-hidden my-auto">
        {/* Top Header */}
        <div className="px-5 sm:px-6 pt-5 pb-4 bg-gradient-to-r from-tosta-navy via-[#0F2440] to-[#0D1526] border-b border-white/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src="/logo-jtosta.jpg"
              alt="J. Tosta"
              className="w-11 h-11 rounded-full border-2 border-tosta-gold object-cover shadow"
            />
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-tosta-gold font-bold">
                CATÁLOGO PERSONALIZADO • J. TOSTA
              </div>
              <h2 className="font-display text-lg sm:text-xl text-white leading-tight mt-0.5">
                QUAL É O SEU CARRO HOJE?
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onSkip}
            aria-label="Fechar filtro"
            className="jt-press w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body — 3 Fast Sections */}
        <div className="px-5 sm:px-6 py-4 space-y-4 max-h-[68vh] overflow-y-auto">
          {/* Step 1: Vehicle */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-1.5 text-xs font-extrabold text-white">
                <Car className="w-4 h-4 text-tosta-gold" />
                1. Selecione seu veículo
              </label>
              <span className="font-mono text-[10px] text-slate-400">
                Filtra peças &amp; medidas
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {VEHICLE_FILTERS.filter((v) => v.id !== 'todos').map((veh) => {
                const active = vehicleId === veh.id && !showOtherInput;
                return (
                  <button
                    key={veh.id}
                    type="button"
                    onClick={() => {
                      setVehicleId(veh.id);
                      setShowOtherInput(false);
                      setCustomVehicleText('');
                    }}
                    className={`jt-press px-2.5 py-2 rounded-xl text-[11px] font-bold text-left border truncate ${
                      active
                        ? 'bg-tosta-royal text-white border-blue-400 shadow'
                        : 'bg-white/[0.04] text-slate-300 border-white/10 hover:border-white/25'
                    }`}
                  >
                    {veh.short}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setVehicleId('todos');
                  setShowOtherInput((v) => !v);
                }}
                className={`jt-press px-2.5 py-2 rounded-xl text-[11px] font-bold text-left border ${
                  showOtherInput || vehicleId === 'todos'
                    ? 'bg-tosta-gold/20 text-tosta-gold border-tosta-gold/60'
                    : 'bg-white/[0.04] text-slate-300 border-white/10 hover:border-white/25'
                }`}
              >
                + Outro / Ver Todos
              </button>
            </div>

            {showOtherInput && (
              <input
                type="text"
                value={customVehicleText}
                onChange={(e) => setCustomVehicleText(e.target.value)}
                placeholder="Digite seu carro e ano (ex: Honda Fit 2018, Nissan Kicks...)"
                className="w-full px-3.5 py-2 rounded-xl bg-[#070D17] border border-tosta-gold/40 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-tosta-gold"
              />
            )}
          </div>

          {/* Step 2: What are you looking for? */}
          <div className="space-y-2 pt-3 border-t border-white/10">
            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-1.5 text-xs font-extrabold text-white">
                <Wrench className="w-4 h-4 text-tosta-gold" />
                2. O que você procura agora?
              </label>
              <span className="font-mono text-[10px] text-slate-400">
                1 clique para filtrar
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {CATEGORY_FILTERS.map((cat) => {
                const active = categoryId === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategoryId(cat.id)}
                    className={`jt-press px-3 py-2 rounded-xl text-[11px] font-extrabold border flex items-center gap-1.5 ${
                      active
                        ? 'bg-tosta-gold text-tosta-obsidian border-tosta-gold shadow'
                        : 'bg-white/[0.04] text-slate-300 border-white/10 hover:border-white/25'
                    }`}
                  >
                    {cat.id === 'saldao' && <Flame className="w-3.5 h-3.5" />}
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Profile / Attendance Mode */}
          <div className="space-y-2 pt-3 border-t border-white/10">
            <label className="inline-flex items-center gap-1.5 text-xs font-extrabold text-white">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              3. Como prefere ser atendido?
            </label>

            <div className="grid grid-cols-3 gap-2">
              {PROFILE_OPTIONS.map((opt) => {
                const active = profile === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setProfile(opt.id)}
                    className={`jt-press p-2.5 rounded-xl border text-left ${
                      active
                        ? 'bg-emerald-500/20 border-emerald-400 text-white'
                        : 'bg-white/[0.04] border-white/10 text-slate-300 hover:border-white/25'
                    }`}
                  >
                    <div className="text-[11px] font-extrabold leading-tight flex items-center gap-1">
                      {opt.id === 'socorro' && <Zap className="w-3 h-3 text-rose-400 shrink-0" />}
                      <span className="truncate">{opt.label}</span>
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5 leading-tight">
                      {opt.sub}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Auto-Tag Preview Strip */}
          <div className="p-3 rounded-2xl bg-[#070D17] border border-white/10 flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-400 mr-1">
              <Tag className="w-3 h-3 text-tosta-gold" />
              SUAS TAGS WPP:
            </span>
            {previewTags.map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 rounded bg-tosta-royal/25 border border-tosta-royal/40 text-blue-300 font-mono text-[10px] font-bold"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Footer CTA */}
        <div className="px-5 sm:px-6 py-4 bg-[#090F1D] border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={onSkip}
            className="jt-press py-2.5 px-4 rounded-xl text-xs font-bold text-slate-400 hover:text-white text-center order-2 sm:order-1"
          >
            Pular e ver tudo
          </button>

          <button
            type="button"
            onClick={() =>
              onApply(
                {
                  vehicleId,
                  customVehicleText: customVehicleText.trim(),
                  categoryId,
                  profile
                },
                true
              )
            }
            className="jt-press py-3 px-6 rounded-full bg-tosta-gold hover:bg-tosta-goldLight text-tosta-obsidian font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xl order-1 sm:order-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>
              Ver Meu Catálogo ({matchCount} {matchCount === 1 ? 'opção' : 'opções'})
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
