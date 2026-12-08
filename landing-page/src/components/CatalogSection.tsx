import React from 'react';
import {
  Car,
  Check,
  Flame,
  Plus,
  Search,
  SlidersHorizontal,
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

interface CatalogSectionProps {
  selectedCategory: CategoryId;
  selectedVehicle: VehicleFilterId;
  searchQuery: string;
  onChangeCategory: (cat: CategoryId) => void;
  onChangeVehicle: (veh: VehicleFilterId) => void;
  onChangeSearch: (q: string) => void;
  onAddItem: (item: CatalogItem) => void;
  cartQtyMap: Record<string, number>;
  recentlyAddedId: string | null;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  selectedCategory,
  selectedVehicle,
  searchQuery,
  onChangeCategory,
  onChangeVehicle,
  onChangeSearch,
  onAddItem,
  cartQtyMap,
  recentlyAddedId
}) => {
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

  const hasActiveFilter =
    selectedCategory !== 'todos' || selectedVehicle !== 'todos' || normalizedQuery.length > 0;

  return (
    <section
      id="catalogo"
      className="bg-white text-tosta-ink py-20 sm:py-28 px-4 sm:px-8 border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto">
        {/* Editorial Shop Header (NatureBarr style) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-tosta-royal font-bold">
              CATÁLOGO OFICIAL & PREÇOS TRANSPARENTES
            </span>
            <h2 className="font-display text-3xl sm:text-5xl text-tosta-ink leading-[0.96] mt-2 uppercase">
              ESCOLHA E PEÇA
              <span className="block text-tosta-navy/60">DIRETO NO WHATSAPP.</span>
            </h2>
          </div>

          <p className="text-sm text-slate-600 max-w-md leading-relaxed">
            Filtre pelo <strong>serviço</strong> ou pelo <strong>modelo do seu carro</strong>. Cada item adicionado entra no seu orçamento com código SKU, valor exato e <span className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded font-bold text-tosta-navy">#TAG</span> automática para agilizar seu atendimento no balcão.
          </p>
        </div>

        {/* Sticky-Friendly 2-Layer Filter Dock */}
        <div className="bg-tosta-paper rounded-3xl p-4 sm:p-5 border border-slate-200/90 mb-8 space-y-4">
          {/* Layer 1: Category Pills + Search */}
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
                        ? 'bg-tosta-navy text-tosta-gold border-tosta-navy shadow-md'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-tosta-navy/40'
                    }`}
                  >
                    {cat.id === 'saldao' && <Flame className="w-3.5 h-3.5 text-amber-500" />}
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Instant Search */}
            <div className="relative w-full xl:w-72 shrink-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onChangeSearch(e.target.value)}
                placeholder="Buscar pneu 175/65, 5W30, Argo, ZM..."
                className="w-full pl-10 pr-8 py-2.5 rounded-full bg-white border border-slate-300 text-xs font-medium text-tosta-ink placeholder-slate-400 focus:outline-none focus:border-tosta-navy"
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

          {/* Layer 2: Vehicle Model Filter (Frota Regional Camaçari / Lauro) */}
          <div className="pt-3 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500 shrink-0">
              <Car className="w-3.5 h-3.5 text-tosta-royal" />
              Seu Carro:
            </span>
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              {VEHICLE_FILTERS.map((veh) => {
                const isActive = selectedVehicle === veh.id;
                return (
                  <button
                    key={veh.id}
                    type="button"
                    onClick={() => onChangeVehicle(veh.id)}
                    className={`jt-press px-3 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap border ${
                      isActive
                        ? 'bg-tosta-royal text-white border-tosta-royal shadow-sm'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    {veh.short}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Filter Summary + WhatsApp Tag Indicator */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-slate-600">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
              <span>
                Mostrando <strong className="text-tosta-ink">{filteredItems.length}</strong> itens
              </span>
              {activeCategoryObj && selectedCategory !== 'todos' && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-tosta-navy/10 text-tosta-navy font-mono text-[11px] font-bold">
                  <Tag className="w-3 h-3" />
                  {activeCategoryObj.tag}
                </span>
              )}
              {activeVehicleObj && selectedVehicle !== 'todos' && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-100 text-blue-900 font-mono text-[11px] font-bold">
                  #{activeVehicleObj.short.toUpperCase().replace(/[^A-Z0-9]+/g, '-')}
                </span>
              )}
            </div>

            {hasActiveFilter && (
              <button
                type="button"
                onClick={() => {
                  onChangeCategory('todos');
                  onChangeVehicle('todos');
                  onChangeSearch('');
                }}
                className="text-xs font-bold text-tosta-royal hover:underline"
              >
                Limpar filtros
              </button>
            )}
          </div>
        </div>

        {/* Product & Service Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-16 px-6 text-center rounded-3xl bg-tosta-paper border border-dashed border-slate-300 space-y-3">
            <p className="text-base font-extrabold text-tosta-ink">
              Nenhum item encontrado para essa combinação de filtro.
            </p>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Temos mais de 82 SKUs físicos e cotações sob encomenda na loja. Limpe o filtro ou mande o modelo do seu carro direto no WhatsApp.
            </p>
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
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredItems.map((item, idx) => {
              const qtyInCart = cartQtyMap[item.id] || 0;
              const isJustAdded = recentlyAddedId === item.id;
              const savings = item.originalPrice ? item.originalPrice - item.price : 0;

              return (
                <article
                  key={item.id}
                  style={{ '--i': Math.min(idx, 8) } as React.CSSProperties}
                  className="jt-reveal jt-card-hover group rounded-3xl bg-tosta-paper border border-slate-200/90 p-5 flex flex-col justify-between relative overflow-hidden"
                >
                  {/* Subtle Top Accent Bar */}
                  <div
                    className="absolute top-0 inset-x-0 h-1"
                    style={{ backgroundColor: item.cardAccent }}
                  />

                  <div className="space-y-3">
                    {/* Top Row: Category + Badge + SKU */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="px-2.5 py-0.5 rounded-full bg-white border border-slate-200 font-mono text-[10px] font-bold text-slate-600 uppercase">
                          {item.categoryLabel}
                        </span>
                        {item.badge && (
                          <span
                            className="px-2.5 py-0.5 rounded-full font-mono text-[10px] font-extrabold uppercase text-white"
                            style={{ backgroundColor: item.cardAccent }}
                          >
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-[10px] text-slate-400 shrink-0">
                        {item.sku}
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <div>
                      <h3 className="text-base font-extrabold text-tosta-ink leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>

                    {/* Spec & Application Chips */}
                    <div className="p-3 rounded-2xl bg-white border border-slate-200/80 space-y-1.5 text-[11px]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-slate-400">MARCA / SPEC</span>
                        <span className="font-bold text-tosta-ink text-right">
                          {item.brand} • {item.spec}
                        </span>
                      </div>
                      <div className="flex items-start justify-between gap-2 pt-1 border-t border-slate-100">
                        <span className="font-mono text-slate-400 shrink-0">APLICAÇÃO</span>
                        <span className="font-semibold text-slate-700 text-right leading-tight">
                          {item.vehicleText}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-100">
                        <span className="font-mono text-slate-400">TAG WPP</span>
                        <span className="font-mono font-bold text-tosta-royal">
                          {item.tag}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Footer: Price + Tactile Add Button with Blur Morph */}
                  <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-end justify-between gap-3">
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
                        <span className="font-display text-2xl text-tosta-ink">
                          {formatBRL(item.price)}
                        </span>
                        {item.originalPrice && (
                          <del className="font-mono text-xs text-slate-400">
                            {formatBRL(item.originalPrice)}
                          </del>
                        )}
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">{item.timeOrStock}</div>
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
                      <span className={`jt-morph-content flex items-center gap-1.5 ${isJustAdded ? '' : ''}`}>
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
                            <span>Orçar</span>
                          </>
                        )}
                      </span>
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
