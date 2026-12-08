import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Car,
  Check,
  ChevronDown,
  ChevronUp,
  Flame,
  Gift,
  MessageCircle,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  X
} from 'lucide-react';
import {
  CATALOG_ITEMS,
  CATEGORY_FILTERS,
  KIT_BUILDER_OPTIONS,
  VEHICLE_FILTERS,
  formatBRL,
  type CatalogItem,
  type CategoryId,
  type VehicleFilterId
} from '../data/catalog';
import type { UserGaragePrefs } from './EntranceFilterModal';
import type { CartEntry } from './WhatsAppCartDrawer';

interface CatalogSectionProps {
  selectedCategory: CategoryId;
  selectedVehicle: VehicleFilterId;
  searchQuery: string;
  garagePrefs: UserGaragePrefs;
  cart: CartEntry[];
  onChangeCategory: (cat: CategoryId) => void;
  onChangeVehicle: (veh: VehicleFilterId) => void;
  onChangeSearch: (q: string) => void;
  onOpenGarageFilter: () => void;
  onAddItem: (item: CatalogItem) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onOpenCart: () => void;
  cartQtyMap: Record<string, number>;
  recentlyAddedId: string | null;
}

const KIT_TARGET = 3;
const KIT_DISCOUNT_RATE = 0.05;

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  selectedCategory,
  selectedVehicle,
  searchQuery,
  garagePrefs,
  cart,
  onChangeCategory,
  onChangeVehicle,
  onChangeSearch,
  onOpenGarageFilter,
  onAddItem,
  onUpdateQty,
  onOpenCart,
  cartQtyMap,
  recentlyAddedId
}) => {
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : true
  );
  const [showAllItems, setShowAllItems] = useState<boolean>(false);
  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Keep mobile clean: show 3 items initially on mobile (6 on desktop) with "Ver mais"
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobileViewport(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Reset collapse state whenever filters or search change so mobile never dumps 20+ cards at once
  useEffect(() => {
    setShowAllItems(false);
  }, [selectedCategory, selectedVehicle, normalizedQuery]);

  const filteredItems = useMemo(() => {
    return CATALOG_ITEMS.filter((item) => {
      const matchCategory =
        selectedCategory === 'todos' || item.category === selectedCategory;
      const matchVehicle =
        selectedVehicle === 'todos' || item.vehicles.includes(selectedVehicle);
      const matchQuery =
        !normalizedQuery ||
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.subtitle.toLowerCase().includes(normalizedQuery) ||
        item.sku.toLowerCase().includes(normalizedQuery) ||
        item.spec.toLowerCase().includes(normalizedQuery) ||
        item.brand.toLowerCase().includes(normalizedQuery) ||
        item.vehicleText.toLowerCase().includes(normalizedQuery) ||
        item.tag.toLowerCase().includes(normalizedQuery);
      return matchCategory && matchVehicle && matchQuery;
    });
  }, [selectedCategory, selectedVehicle, normalizedQuery]);

  // Expand live cart units directly into the 3 visual Kit Slots (zero duplication!)
  const expandedUnits = useMemo(() => {
    const units: { item: CatalogItem; unitIdx: number }[] = [];
    for (const entry of cart) {
      for (let i = 0; i < entry.qty; i += 1) {
        units.push({ item: entry.item, unitIdx: i });
      }
    }
    return units;
  }, [cart]);

  const totalUnits = expandedUnits.length;
  const extraUnits = Math.max(0, totalUnits - KIT_TARGET);
  const rawSubtotal = cart.reduce((s, e) => s + e.item.price * e.qty, 0);
  const hasComboDiscount = totalUnits >= KIT_TARGET || rawSubtotal >= 350;
  const comboSavings = hasComboDiscount ? rawSubtotal * KIT_DISCOUNT_RATE : 0;
  const finalTotal = Math.max(0, rawSubtotal - comboSavings);
  const kitProgressRatio = hasComboDiscount ? 1 : Math.min(1, totalUnits / KIT_TARGET);

  const slots: ({ item: CatalogItem; unitIdx: number } | null)[] = [
    expandedUnits[0] || null,
    expandedUnits[1] || null,
    expandedUnits[2] || null
  ];

  // Dynamic ambient glow color follows last item added, or shifts to emerald/gold when 3/3 unlocked
  const activeGlowHex = hasComboDiscount
    ? '#10B981'
    : expandedUnits.length > 0
    ? expandedUnits[expandedUnits.length - 1].item.cardAccent
    : '#D4AF37';

  const activeCategoryObj = CATEGORY_FILTERS.find((c) => c.id === selectedCategory);
  const activeVehicleObj = VEHICLE_FILTERS.find((v) => v.id === selectedVehicle);

  const vehicleDisplayLabel =
    garagePrefs.customVehicleText ||
    (selectedVehicle !== 'todos' ? activeVehicleObj?.short : 'Todos os veículos');

  const profileBadgeLabel =
    garagePrefs.profile === 'app'
      ? 'Motorista App (#CLUBE-RATOS-DA-PISTA)'
      : garagePrefs.profile === 'socorro'
      ? 'Socorro BA-099 (#SOS-BA099)'
      : 'Atendimento na Oficina';

  const hasActiveFilter =
    selectedCategory !== 'todos' || selectedVehicle !== 'todos' || normalizedQuery.length > 0;

  const quickStarters = KIT_BUILDER_OPTIONS.slice(0, 3);
  const initialLimit = isMobileViewport ? 3 : 6;
  const visibleItems = showAllItems ? filteredItems : filteredItems.slice(0, initialLimit);
  const hiddenCount = Math.max(0, filteredItems.length - visibleItems.length);

  return (
    <section
      id="catalogo"
      className="bg-white text-tosta-ink py-14 sm:py-24 px-4 sm:px-8 border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto">
        {/* Unified Editorial Header — Clean "E" (no stylized ampersand) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-tosta-royal font-bold">
              CATÁLOGO OFICIAL • MONTE SEU KIT COM TAG NO WHATSAPP
            </span>
            <h2 className="font-display text-3xl sm:text-5xl text-tosta-ink leading-[0.98] mt-2 uppercase">
              <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span>MONTE SEU KIT</span>
                <span className="inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-tosta-navy text-tosta-gold text-xl sm:text-2xl shadow-md">
                  3
                </span>
                <span>ITENS</span>
              </span>
              <span className="block text-tosta-navy/70 mt-1">
                + 5% OFF E CHECK-UP GRÁTIS.
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2.5 max-w-2xl leading-relaxed">
              Tudo em um só lugar: adicione peças ou serviços do catálogo abaixo e veja seu{' '}
              <strong className="text-tosta-ink">Kit de 3 itens</strong> preencher ao vivo.
              Completando 3 itens, o desconto de <strong className="text-tosta-navy">5% OFF</strong> e o{' '}
              <strong className="text-tosta-navy">Check-up de 15 itens grátis</strong> entram direto no pedido do WhatsApp.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenGarageFilter}
            className="jt-press self-start lg:self-end inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-tosta-navy text-tosta-gold text-xs font-extrabold shadow-md shrink-0"
          >
            <Sparkles className="w-4 h-4" />
            <span>Personalizar Carro / Filtro</span>
          </button>
        </div>

        {/* UNIFIED INTERACTIVE GARAGE + 3-SLOT KIT DOCK (Live-synced 1:1 with the real cart!) */}
        <div className="relative rounded-3xl bg-tosta-obsidian text-white p-4 sm:p-6 mb-7 border border-white/10 shadow-2xl overflow-hidden">
          {/* Dynamic ambient glow behind the 3 slots */}
          <div
            aria-hidden="true"
            className="jt-hero-glow pointer-events-none absolute -top-20 -right-16 w-80 h-80 rounded-full blur-3xl opacity-35"
            style={{
              background: `radial-gradient(circle at center, ${activeGlowHex} 0%, transparent 70%)`
            }}
          />

          <div className="relative z-10 space-y-4">
            {/* Top Bar: Active Vehicle + Profile + Count + Alterar Filtro */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-white/10">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-tosta-gold text-tosta-obsidian font-extrabold">
                  <Car className="w-3.5 h-3.5" />
                  {vehicleDisplayLabel}
                </span>
                {activeCategoryObj && selectedCategory !== 'todos' && (
                  <span className="px-2.5 py-1 rounded-xl bg-white/10 font-bold text-slate-100">
                    {activeCategoryObj.label}
                  </span>
                )}
                <span className="font-mono text-[11px] text-emerald-300 font-bold">
                  {profileBadgeLabel}
                </span>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-2.5 shrink-0">
                <span className="font-mono text-[11px] text-slate-400">
                  {filteredItems.length} {filteredItems.length === 1 ? 'opção no filtro' : 'opções no filtro'}
                </span>
                <button
                  type="button"
                  onClick={onOpenGarageFilter}
                  className="jt-press px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-[11px] font-extrabold text-tosta-gold"
                >
                  Alterar Filtro
                </button>
              </div>
            </div>

            {/* Visual 3-Slot Kit Triad (Compact on mobile, spacious on desktop) */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3.5">
              {slots.map((slot, idx) => (
                <div
                  key={idx}
                  className={`jt-slot rounded-2xl p-2.5 sm:p-3.5 border flex flex-col justify-between min-h-[92px] sm:min-h-[112px] relative ${
                    slot
                      ? hasComboDiscount
                        ? 'bg-emerald-950/50 border-emerald-400/50 shadow-lg'
                        : 'bg-[#121D33]/95 border-tosta-gold/55 shadow-lg'
                      : 'bg-white/[0.03] border-dashed border-white/15'
                  }`}
                >
                  {slot ? (
                    <>
                      <div className="flex items-center justify-between gap-1">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[9px] sm:text-[10px] font-bold text-tosta-gold uppercase">
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: slot.item.cardAccent }}
                          />
                          <span className="hidden sm:inline">ITEM</span> 0{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(slot.item.id, -1)}
                          aria-label={`Remover ${slot.item.title}`}
                          className="jt-press w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white/10 hover:bg-rose-500/80 text-slate-200 hover:text-white flex items-center justify-center shrink-0"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="my-1.5">
                        <div className="text-[11px] sm:text-xs font-extrabold text-white leading-tight line-clamp-2">
                          {slot.item.title}
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-1 pt-1.5 border-t border-white/10">
                        <span className="hidden sm:inline font-mono text-[9px] text-slate-400 truncate">
                          {slot.item.tag}
                        </span>
                        <span className="font-mono text-[11px] sm:text-xs font-extrabold text-tosta-gold">
                          {formatBRL(slot.item.price)}
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="m-auto text-center py-1">
                      <div className="w-6 h-6 sm:w-8 sm:h-8 mx-auto rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 mb-1">
                        <Plus className="w-3.5 h-3.5" />
                      </div>
                      <div className="font-mono text-[9px] sm:text-[10px] font-bold text-slate-400">
                        SLOT 0{idx + 1}
                      </div>
                      <div className="hidden sm:block text-[10px] text-slate-500 mt-0.5">
                        Adicione abaixo
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Bottom Progress Meter + Live Savings + Quick Action */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 pt-1">
              <div className="flex-1 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 font-bold">
                    {hasComboDiscount ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span className="text-emerald-300">
                          5% OFF (-{formatBRL(comboSavings)}) e Check-up 15 itens liberados!
                        </span>
                      </>
                    ) : totalUnits > 0 ? (
                      <>
                        <Gift className="w-4 h-4 text-tosta-gold shrink-0" />
                        <span className="text-slate-200">
                          Faltam{' '}
                          <strong className="text-tosta-gold">
                            {Math.max(0, KIT_TARGET - totalUnits)} item(ns)
                          </strong>{' '}
                          para liberar 5% OFF + Check-up Grátis
                        </span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4 text-tosta-gold shrink-0" />
                        <span className="text-slate-300">
                          Escolha 3 itens abaixo e ganhe <strong className="text-tosta-gold">5% OFF</strong> + Check-up Grátis
                        </span>
                      </>
                    )}
                  </div>

                  <div className="flex items-center gap-2 font-mono text-[11px]">
                    {extraUnits > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-tosta-royal/30 border border-tosta-royal/50 text-blue-200 font-bold">
                        +{extraUnits} extra{extraUnits > 1 ? 's' : ''}
                      </span>
                    )}
                    <span className={hasComboDiscount ? 'text-emerald-300 font-bold' : 'text-slate-400'}>
                      {Math.min(totalUnits, KIT_TARGET)}/{KIT_TARGET}
                    </span>
                  </div>
                </div>

                {/* GPU-only scaleX Progress Track */}
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className={`jt-progress-fill h-full w-full rounded-full ${
                      hasComboDiscount ? 'bg-emerald-400' : 'bg-tosta-gold'
                    }`}
                    style={{ transform: `scaleX(${kitProgressRatio})` }}
                  />
                </div>
              </div>

              {/* Right Side: Quick Starters when empty, OR Live Checkout CTA when populated */}
              {totalUnits === 0 ? (
                <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 lg:pb-0 shrink-0">
                  <span className="font-mono text-[10px] text-slate-400 uppercase shrink-0 hidden xl:inline">
                    Começar rápido:
                  </span>
                  {quickStarters.map((starter) => (
                    <button
                      key={starter.id}
                      type="button"
                      onClick={() => onAddItem(starter)}
                      className="jt-press px-3 py-2 rounded-xl bg-white/[0.07] hover:bg-white/[0.14] border border-white/10 text-[11px] font-bold text-slate-100 whitespace-nowrap inline-flex items-center gap-1.5"
                    >
                      <Plus className="w-3 h-3 text-tosta-gold" />
                      <span>{starter.title.split(' ')[0]} {starter.title.split(' ')[1]}</span>
                      <span className="font-mono text-tosta-gold">{formatBRL(starter.price)}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="jt-press px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs inline-flex items-center justify-between sm:justify-center gap-3 shadow-xl shrink-0"
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle className="w-4 h-4" />
                    <span>Ver Orçamento ({totalUnits})</span>
                  </span>
                  <span className="font-mono px-2 py-0.5 rounded-lg bg-black/20 text-xs">
                    {formatBRL(finalTotal)}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Compact Filter Bar (Categories + Quick Search + Desktop Vehicle Strip) */}
        <div className="bg-tosta-paper rounded-2xl sm:rounded-3xl p-3.5 sm:p-4 border border-slate-200/90 mb-7 space-y-3">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 xl:pb-0">
              {CATEGORY_FILTERS.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onChangeCategory(cat.id)}
                    className={`jt-press px-3.5 py-2 rounded-full text-xs font-extrabold whitespace-nowrap border flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-tosta-navy text-tosta-gold border-tosta-navy shadow-sm'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-tosta-navy/40'
                    }`}
                  >
                    {cat.id === 'saldao' && <Flame className="w-3.5 h-3.5 text-amber-500" />}
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full xl:w-64 shrink-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onChangeSearch(e.target.value)}
                placeholder="Buscar pneu, 5W30, Argo, ZM..."
                className="w-full pl-9 pr-8 py-2 rounded-full bg-white border border-slate-300 text-xs font-medium text-tosta-ink placeholder-slate-400 focus:outline-none focus:border-tosta-navy"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onChangeSearch('')}
                  aria-label="Limpar busca"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Desktop Vehicle Filter Strip (hidden on mobile to keep screen super clean!) */}
          <div className="hidden sm:flex items-center gap-2 pt-2.5 border-t border-slate-200/80 overflow-x-auto">
            <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase text-slate-500 shrink-0">
              <SlidersHorizontal className="w-3 h-3 text-tosta-royal" />
              Veículo:
            </span>
            {VEHICLE_FILTERS.map((veh) => {
              const isActive = selectedVehicle === veh.id;
              return (
                <button
                  key={veh.id}
                  type="button"
                  onClick={() => onChangeVehicle(veh.id)}
                  className={`jt-press px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap border ${
                    isActive
                      ? 'bg-tosta-royal text-white border-tosta-royal'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  {veh.short}
                </button>
              );
            })}
            {hasActiveFilter && (
              <button
                type="button"
                onClick={() => {
                  onChangeCategory('todos');
                  onChangeVehicle('todos');
                  onChangeSearch('');
                }}
                className="ml-auto text-[11px] font-bold text-tosta-royal hover:underline whitespace-nowrap"
              >
                Limpar filtros
              </button>
            )}
          </div>
        </div>

        {/* Unified Product & Service Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-14 px-6 text-center rounded-3xl bg-tosta-paper border border-dashed border-slate-300 space-y-3">
            <p className="text-base font-extrabold text-tosta-ink">
              Nenhum item encontrado para essa combinação.
            </p>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Temos mais opções sob consulta na loja. Clique abaixo para ver todo o catálogo ou ajustar seu filtro.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onChangeCategory('todos');
                  onChangeVehicle('todos');
                  onChangeSearch('');
                }}
                className="jt-press px-5 py-2.5 rounded-full bg-tosta-navy text-tosta-gold text-xs font-extrabold"
              >
                Ver Catálogo Completo
              </button>
              <button
                type="button"
                onClick={onOpenGarageFilter}
                className="jt-press px-5 py-2.5 rounded-full bg-white border border-slate-300 text-tosta-ink text-xs font-bold"
              >
                Trocar Carro / Serviço
              </button>
            </div>
          </div>
        ) : (
          <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {visibleItems.map((item, idx) => {
              const qtyInCart = cartQtyMap[item.id] || 0;
              const isJustAdded = recentlyAddedId === item.id;
              const isExpanded = expandedCardId === item.id;
              const savings = item.originalPrice ? item.originalPrice - item.price : 0;

              return (
                <article
                  key={item.id}
                  style={{ '--i': Math.min(idx, 8) } as React.CSSProperties}
                  className={`jt-reveal jt-card-hover rounded-3xl p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden border ${
                    qtyInCart > 0
                      ? 'bg-white border-tosta-navy shadow-md ring-1 ring-tosta-gold/60'
                      : 'bg-tosta-paper border-slate-200/90'
                  }`}
                >
                  {/* Top Accent Line */}
                  <div
                    className="absolute top-0 inset-x-0 h-1"
                    style={{ backgroundColor: item.cardAccent }}
                  />

                  <div className="space-y-2.5">
                    {/* Top Row: Clean Badge + Tag */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {qtyInCart > 0 ? (
                          <span className="px-2.5 py-0.5 rounded-full bg-tosta-navy text-tosta-gold font-mono text-[10px] font-extrabold uppercase inline-flex items-center gap-1">
                            <Check className="w-3 h-3" />
                            NO SEU KIT ({qtyInCart})
                          </span>
                        ) : item.badge ? (
                          <span
                            className="px-2.5 py-0.5 rounded-full font-mono text-[10px] font-extrabold uppercase text-white"
                            style={{ backgroundColor: item.cardAccent }}
                          >
                            {item.badge}
                          </span>
                        ) : (
                          <span className="px-2.5 py-0.5 rounded-full bg-white border border-slate-200 font-mono text-[10px] font-bold text-slate-600 uppercase">
                            {item.categoryLabel}
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-[10px] font-bold text-tosta-royal shrink-0">
                        {item.tag}
                      </span>
                    </div>

                    {/* Title + Lean Description */}
                    <div>
                      <h3 className="text-sm sm:text-base font-extrabold text-tosta-ink leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>

                    {/* Mobile Toggle for Technical Details */}
                    <button
                      type="button"
                      onClick={() => setExpandedCardId(isExpanded ? null : item.id)}
                      className="sm:hidden inline-flex items-center gap-1 text-[11px] font-bold text-tosta-navy/80"
                    >
                      <span>{isExpanded ? 'Ocultar ficha técnica' : 'Ver aplicação e detalhes'}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {/* Technical Details: Neat on sm+, expandable on mobile */}
                    <div
                      className={`${
                        isExpanded ? 'block' : 'hidden sm:block'
                      } p-2.5 rounded-2xl bg-white border border-slate-200/80 space-y-1 text-[11px]`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-slate-400">SPEC</span>
                        <span className="font-bold text-tosta-ink text-right">
                          {item.brand} • {item.spec}
                        </span>
                      </div>
                      <div className="flex items-start justify-between gap-2 pt-1 border-t border-slate-100">
                        <span className="font-mono text-slate-400 shrink-0">CARROS</span>
                        <span className="font-medium text-slate-700 text-right leading-tight">
                          {item.vehicleText}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Footer: Price + Direct Stepper / Add Button */}
                  <div className="mt-4 pt-3.5 border-t border-slate-200/80 flex items-end justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-[10px] uppercase text-slate-500">
                          {item.unitLabel}
                        </span>
                        {savings > 0 && (
                          <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-mono text-[9px] font-extrabold">
                            -{formatBRL(savings)}
                          </span>
                        )}
                      </div>
                      <div className="flex items-baseline gap-2 mt-0.5">
                        <span className="font-display text-xl sm:text-2xl text-tosta-ink">
                          {formatBRL(item.price)}
                        </span>
                        {item.originalPrice && (
                          <del className="font-mono text-[11px] text-slate-400">
                            {formatBRL(item.originalPrice)}
                          </del>
                        )}
                      </div>
                    </div>

                    {qtyInCart > 0 ? (
                      <div className="inline-flex items-center gap-1.5 p-1 rounded-2xl bg-tosta-navy text-white shadow-sm shrink-0">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Diminuir ${item.title}`}
                          className="jt-press w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-mono text-xs font-extrabold min-w-[20px] text-center text-tosta-gold">
                          {qtyInCart}
                        </span>
                        <button
                          type="button"
                          onClick={() => onAddItem(item)}
                          aria-label={`Adicionar mais ${item.title}`}
                          className="jt-press w-8 h-8 rounded-xl bg-tosta-gold text-tosta-obsidian flex items-center justify-center"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onAddItem(item)}
                        className={`jt-press px-4 py-2.5 rounded-2xl text-xs font-extrabold flex items-center gap-1.5 shadow-sm shrink-0 ${
                          isJustAdded
                            ? 'bg-emerald-600 text-white'
                            : 'bg-tosta-ink hover:bg-tosta-navy text-white'
                        }`}
                      >
                        {isJustAdded ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>Adicionado</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4 text-tosta-gold" />
                            <span>Adicionar</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Progressive Disclosure ("Ver mais") — keeps mobile super clean after 3 items! */}
          {filteredItems.length > initialLimit && (
            <div className="mt-7 flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={() => setShowAllItems((prev) => !prev)}
                className="jt-press w-full sm:w-auto px-7 py-3.5 rounded-full bg-tosta-navy hover:bg-tosta-navyLight text-tosta-gold font-extrabold text-xs sm:text-sm inline-flex items-center justify-center gap-2.5 shadow-lg border border-tosta-gold/30"
              >
                {showAllItems ? (
                  <>
                    <ChevronUp className="w-4 h-4" />
                    <span>Mostrar menos (deixar {initialLimit} primeiros)</span>
                  </>
                ) : (
                  <>
                    <span>Ver mais do catálogo (+{hiddenCount} {hiddenCount === 1 ? 'opção' : 'opções'})</span>
                    <ChevronDown className="w-4 h-4" />
                  </>
                )}
              </button>
              <span className="font-mono text-[11px] text-slate-500">
                Exibindo {visibleItems.length} de {filteredItems.length} itens encontrados
              </span>
            </div>
          )}
          </>
        )}
      </div>
    </section>
  );
};
