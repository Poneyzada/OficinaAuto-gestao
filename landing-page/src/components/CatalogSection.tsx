import React, { useState } from 'react';
import {
  Car,
  Check,
  ChevronDown,
  Flame,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  Tag,
  X
} from 'lucide-react';
import {
  CATALOG_ITEMS,
  CATEGORY_FILTERS,
  VEHICLE_FILTERS,
  formatBRL,
  type CatalogItem,
  type CategoryId,
  type VehicleFilterId
} from '../data/catalog';
import type { UserGaragePrefs } from './EntranceFilterModal';

interface CatalogSectionProps {
  selectedCategory: CategoryId;
  selectedVehicle: VehicleFilterId;
  searchQuery: string;
  garagePrefs: UserGaragePrefs;
  onChangeCategory: (cat: CategoryId) => void;
  onChangeVehicle: (veh: VehicleFilterId) => void;
  onChangeSearch: (q: string) => void;
  onOpenGarageFilter: () => void;
  onAddItem: (item: CatalogItem) => void;
  cartQtyMap: Record<string, number>;
  recentlyAddedId: string | null;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  selectedCategory,
  selectedVehicle,
  searchQuery,
  garagePrefs,
  onChangeCategory,
  onChangeVehicle,
  onChangeSearch,
  onOpenGarageFilter,
  onAddItem,
  cartQtyMap,
  recentlyAddedId
}) => {
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = CATALOG_ITEMS.filter((item) => {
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

  return (
    <section
      id="catalogo"
      className="bg-white text-tosta-ink py-16 sm:py-24 px-4 sm:px-8 border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto">
        {/* Editorial Shop Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-tosta-royal font-bold">
              CATÁLOGO OFICIAL • PEDIDO COM TAG NO WHATSAPP
            </span>
            <h2 className="font-display text-3xl sm:text-5xl text-tosta-ink leading-[0.96] mt-2 uppercase">
              ESCOLHA E ADICIONE
              <span className="block text-tosta-navy/60">AO SEU ORÇAMENTO.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenGarageFilter}
            className="jt-press self-start lg:self-end inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-tosta-navy text-tosta-gold text-xs font-extrabold shadow-md"
          >
            <Sparkles className="w-4 h-4" />
            <span>Personalizar Carro / Filtro</span>
          </button>
        </div>

        {/* Active Garage Profile Bar (Compact, clean on mobile!) */}
        <div className="mb-5 p-3.5 sm:p-4 rounded-2xl bg-tosta-navy text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-tosta-gold text-tosta-obsidian font-extrabold">
              <Car className="w-3.5 h-3.5" />
              {vehicleDisplayLabel}
            </span>
            {activeCategoryObj && selectedCategory !== 'todos' && (
              <span className="px-2.5 py-1 rounded-lg bg-white/10 font-bold text-slate-100">
                {activeCategoryObj.label}
              </span>
            )}
            <span className="font-mono text-[11px] text-emerald-300 font-bold">
              {profileBadgeLabel}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="font-mono text-[11px] text-slate-300">
              {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'itens'}
            </span>
            <button
              type="button"
              onClick={onOpenGarageFilter}
              className="jt-press px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-[11px] font-extrabold text-tosta-gold"
            >
              Alterar Filtro
            </button>
          </div>
        </div>

        {/* Compact Filter Bar (Categories + Quick Search) */}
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

          {/* Desktop Vehicle Filter Strip (hidden on mobile to reduce clutter since the Garage Popup handles it!) */}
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

        {/* Product & Service Grid (Mobile-Lean Cards!) */}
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {filteredItems.map((item, idx) => {
              const qtyInCart = cartQtyMap[item.id] || 0;
              const isJustAdded = recentlyAddedId === item.id;
              const isExpanded = expandedCardId === item.id;
              const savings = item.originalPrice ? item.originalPrice - item.price : 0;

              return (
                <article
                  key={item.id}
                  style={{ '--i': Math.min(idx, 8) } as React.CSSProperties}
                  className="jt-reveal jt-card-hover rounded-3xl bg-tosta-paper border border-slate-200/90 p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden"
                >
                  {/* Subtle Top Accent Bar */}
                  <div
                    className="absolute top-0 inset-x-0 h-1"
                    style={{ backgroundColor: item.cardAccent }}
                  />

                  <div className="space-y-2.5">
                    {/* Top Row: Clean Badge + Tag */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {item.badge ? (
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

                    {/* Title + Lean 1-Line Spec */}
                    <div>
                      <h3 className="text-sm sm:text-base font-extrabold text-tosta-ink leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>

                    {/* Mobile Toggle for Technical Details (keeps mobile super clean!) */}
                    <button
                      type="button"
                      onClick={() => setExpandedCardId(isExpanded ? null : item.id)}
                      className="sm:hidden inline-flex items-center gap-1 text-[11px] font-bold text-tosta-navy/80"
                    >
                      <span>{isExpanded ? 'Ocultar ficha técnica' : 'Ver aplicação & detalhes'}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {/* Technical Details: Always neat on sm+, expandable on mobile */}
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

                  {/* Footer: Price + Add Button (User keeps shopping seamlessly!) */}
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

                    <button
                      type="button"
                      onClick={() => onAddItem(item)}
                      className={`jt-press px-4 py-2.5 rounded-2xl text-xs font-extrabold flex items-center gap-1.5 shadow-sm shrink-0 ${
                        isJustAdded
                          ? 'bg-emerald-600 text-white'
                          : qtyInCart > 0
                          ? 'bg-tosta-navy text-tosta-gold'
                          : 'bg-tosta-ink hover:bg-tosta-navy text-white'
                      }`}
                    >
                      {isJustAdded ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Adicionado</span>
                        </>
                      ) : qtyInCart > 0 ? (
                        <>
                          <Plus className="w-4 h-4" />
                          <span>No Pedido ({qtyInCart})</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4 text-tosta-gold" />
                          <span>Adicionar</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
