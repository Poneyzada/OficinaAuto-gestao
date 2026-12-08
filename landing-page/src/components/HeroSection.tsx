import React from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  MapPin,
  Plus,
  ShieldCheck,
  Sparkles,
  Wrench
} from 'lucide-react';
import {
  CATALOG_ITEMS,
  HERO_LINES,
  JTOSTA_STORE,
  formatBRL,
  type CatalogItem,
  type CategoryId
} from '../data/catalog';

interface HeroSectionProps {
  activeIdx: number;
  onSelectLine: (idx: number) => void;
  onExploreCategory: (category: CategoryId) => void;
  onQuickAdd: (item: CatalogItem) => void;
  recentlyAddedId: string | null;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeIdx,
  onSelectLine,
  onExploreCategory,
  onQuickAdd,
  recentlyAddedId
}) => {
  const line = HERO_LINES[activeIdx] || HERO_LINES[0];
  const featuredItem =
    CATALOG_ITEMS.find((i) => i.id === line.featuredItemId) || CATALOG_ITEMS[0];
  const isJustAdded = recentlyAddedId === featuredItem.id;

  return (
    <section
      id="hero"
      className="relative min-h-[96vh] pt-24 pb-14 px-4 sm:px-8 flex flex-col justify-between bg-tosta-obsidian jt-dot-grid overflow-hidden"
    >
      {/* Dynamic Mood-Shifting Radial Glow (NatureBarr signature) */}
      <div
        aria-hidden="true"
        className="jt-hero-glow pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[920px] h-[540px] rounded-full blur-3xl opacity-80"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${line.glowRgba} 0%, rgba(10,34,57,0.18) 52%, transparent 74%)`
        }}
      />

      <div className="relative z-10 max-w-7xl w-full mx-auto flex-1 flex flex-col justify-center">
        {/* Top Location / Authority Pill */}
        <div className="flex flex-wrap items-center gap-2.5 mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 font-mono text-[11px] text-tosta-gold tracking-wider">
            <MapPin className="w-3.5 h-3.5" />
            VILA DE ABRANTES • AV. TIRADENTES, 23
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/25 font-mono text-[11px] text-emerald-300 tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            ORÇAMENTO COM TAG DIRETO NO WHATSAPP
          </span>
        </div>

        {/* Main 2-Column Editorial Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Giant Display Typography + Dynamic Copy + CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="font-mono text-xs tracking-[0.18em] text-slate-400 uppercase">
              {line.kicker}
            </div>

            <h1 className="font-display text-4xl sm:text-6xl xl:text-[68px] leading-[0.95] tracking-tight text-white uppercase">
              <span className="block">{line.headlineTop}</span>
              <span
                className="block mt-1"
                style={{ color: line.accentHex === '#2563EB' ? '#60A5FA' : line.accentHex }}
              >
                {line.headlineBottom}
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
              {line.description}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onExploreCategory(line.targetCategory)}
                className="jt-press inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-tosta-gold hover:bg-tosta-goldLight text-tosta-obsidian font-extrabold text-sm shadow-xl"
              >
                <span>Filtrar no Catálogo</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onQuickAdd(featuredItem)}
                className="jt-press inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-sm backdrop-blur-sm"
              >
                {isJustAdded ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-300">Adicionado ao Pedido!</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 text-tosta-gold" />
                    <span>Orçar {formatBRL(featuredItem.price)}</span>
                  </>
                )}
              </button>
            </div>

            {/* 3 Micro Metrics */}
            <div className="grid grid-cols-3 gap-3 pt-4 max-w-lg border-t border-white/10">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  {line.stat1Label}
                </div>
                <div className="text-lg sm:text-xl font-extrabold text-white mt-0.5">
                  {line.stat1Value}
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  {line.stat2Label}
                </div>
                <div className="text-lg sm:text-xl font-extrabold text-tosta-gold mt-0.5">
                  {line.stat2Value}
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  {line.stat3Label}
                </div>
                <div className="text-lg sm:text-xl font-extrabold text-slate-200 mt-0.5">
                  {line.stat3Value}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Spotlight Product Card (Clean, Heavy-Free, Kinetic) */}
          <div className="lg:col-span-5">
            <div
              className="relative rounded-3xl p-6 sm:p-7 bg-[#0F172A]/90 border backdrop-blur-xl shadow-2xl overflow-hidden"
              style={{ borderColor: `${line.accentHex}55` }}
            >
              {/* Watermark */}
              <div
                aria-hidden="true"
                className="absolute -right-4 -bottom-6 font-display text-7xl text-white/[0.04] select-none pointer-events-none uppercase"
              >
                TOSTA
              </div>

              <div className="relative z-10 space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="px-3 py-1 rounded-full font-mono text-[11px] font-bold tracking-wider"
                    style={{
                      backgroundColor: `${line.accentHex}24`,
                      color: line.accentHex === '#2563EB' ? '#93C5FD' : line.accentHex,
                      border: `1px solid ${line.accentHex}55`
                    }}
                  >
                    {line.tag}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    SKU {featuredItem.sku}
                  </span>
                </div>

                {/* Emblem + Vector Automotive Stage */}
                <div className="p-5 rounded-2xl bg-[#070D17]/80 border border-white/10 flex items-center gap-4">
                  <img
                    src="/logo-jtosta.jpg"
                    alt="Oficina J. Tosta"
                    className="w-16 h-16 rounded-2xl border-2 border-tosta-gold object-cover shrink-0 shadow-lg"
                  />
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-tosta-gold uppercase tracking-wider">
                      Destaque da Linha
                    </div>
                    <h2 className="text-base sm:text-lg font-extrabold text-white leading-snug mt-0.5">
                      {featuredItem.title}
                    </h2>
                    <div className="text-xs text-slate-400 mt-1">{featuredItem.timeOrStock}</div>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {featuredItem.subtitle}
                </p>

                <div className="flex items-end justify-between gap-3 pt-3 border-t border-white/10">
                  <div>
                    <div className="font-mono text-[10px] uppercase text-slate-400">
                      Valor no Catálogo ({featuredItem.unitLabel})
                    </div>
                    <div className="flex items-baseline gap-2 mt-0.5">
                      <span className="font-display text-2xl sm:text-3xl text-white">
                        {formatBRL(featuredItem.price)}
                      </span>
                      {featuredItem.originalPrice && (
                        <del className="text-xs text-slate-500 font-mono">
                          {formatBRL(featuredItem.originalPrice)}
                        </del>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onQuickAdd(featuredItem)}
                    className="jt-press px-4 py-2.5 rounded-xl bg-tosta-gold hover:bg-tosta-goldLight text-tosta-obsidian font-extrabold text-xs flex items-center gap-1.5 shadow-lg shrink-0"
                  >
                    {isJustAdded ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>No Carrinho</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        <span>Adicionar</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                  <span className="flex items-center gap-1.5">
                    <Wrench className="w-3.5 h-3.5 text-tosta-gold" />
                    {JTOSTA_STORE.hours}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Line Switcher (NatureBarr Arc Selector adapted for Automotive Lines!) */}
      <div className="relative z-10 max-w-7xl w-full mx-auto mt-10 pt-5 border-t border-white/10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500 mr-1 hidden sm:inline">
              ESCOLHA A LINHA:
            </span>
            {HERO_LINES.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectLine(idx)}
                  className={`jt-press px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap border flex items-center gap-2 ${
                    active
                      ? 'bg-white text-tosta-obsidian border-white shadow-lg'
                      : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: item.accentHex }}
                  />
                  <span>{item.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <a
            href="#catalogo"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] text-tosta-gold hover:text-tosta-goldLight self-start md:self-auto"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Explorar todos os produtos</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
