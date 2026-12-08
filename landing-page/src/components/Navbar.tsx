import React from 'react';
import { Car, ShoppingBag, MessageCircle } from 'lucide-react';

export type SectionId = 'hero' | 'inside' | 'catalogo' | 'revisao';

interface NavbarProps {
  activeSection: SectionId;
  isLightSection: boolean;
  cartCount: number;
  cartPulse: boolean;
  vehicleLabel: string;
  onNavigate: (id: SectionId) => void;
  onOpenGarageFilter: () => void;
  onOpenCart: () => void;
}

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'hero', label: 'Destaques' },
  { id: 'inside', label: 'Por Dentro' },
  { id: 'catalogo', label: 'Catálogo' },
  { id: 'revisao', label: 'Monte sua Revisão' }
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  isLightSection,
  cartCount,
  cartPulse,
  vehicleLabel,
  onNavigate,
  onOpenGarageFilter,
  onOpenCart
}) => {
  const activeIdx = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => item.id === activeSection)
  );

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-8 py-3.5 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Brand Pill */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('hero');
          }}
          className={`pointer-events-auto jt-press flex items-center gap-2.5 pr-4 pl-1.5 py-1.5 rounded-full backdrop-blur-md border shadow-lg ${
            isLightSection
              ? 'bg-white/90 border-slate-200/90 text-tosta-ink'
              : 'bg-[#0B1220]/85 border-white/10 text-white'
          }`}
        >
          <img
            src="/logo-jtosta.jpg"
            alt="J. Tosta Centro Automotivo"
            className="w-8 h-8 rounded-full border border-tosta-gold object-cover"
          />
          <div className="leading-none">
            <span className="font-display text-xs tracking-wider block">J. TOSTA</span>
            <span className="font-mono text-[9px] tracking-widest uppercase text-tosta-gold block mt-0.5">
              Abrantes • BA
            </span>
          </div>
        </a>

        {/* Center Floating Pill Nav (NatureBarr signature with GPU sliding indicator) */}
        <nav
          aria-label="Navegação principal"
          className={`pointer-events-auto hidden lg:grid grid-cols-4 relative p-1 rounded-full backdrop-blur-md border shadow-lg w-[460px] ${
            isLightSection
              ? 'bg-white/90 border-slate-200/90 text-slate-600'
              : 'bg-[#0B1220]/85 border-white/10 text-slate-300'
          }`}
        >
          <div
            aria-hidden="true"
            className="jt-pill-indicator absolute top-1 bottom-1 left-1 rounded-full bg-tosta-navy border border-tosta-gold/50 shadow"
            style={{
              width: 'calc((100% - 8px) / 4)',
              transform: `translateX(${activeIdx * 100}%)`
            }}
          />
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative z-10 py-2 px-2 text-xs font-bold text-center rounded-full whitespace-nowrap transition-colors duration-150 ${
                  isActive
                    ? 'text-tosta-gold'
                    : isLightSection
                    ? 'text-slate-600 hover:text-tosta-ink'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Meu Carro (Filter Modal) + Cart Drawer + WhatsApp */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenGarageFilter}
            className="jt-press inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-tosta-gold text-tosta-obsidian font-extrabold text-[11px] shadow-lg hover:bg-tosta-goldLight max-w-[140px] sm:max-w-[180px]"
          >
            <Car className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{vehicleLabel}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir orçamento (${cartCount} itens)`}
            className={`jt-press relative flex items-center gap-2 px-3.5 py-2 rounded-full backdrop-blur-md border shadow-lg ${
              cartPulse ? 'jt-cart-pulse' : ''
            } ${
              isLightSection
                ? 'bg-white/95 border-slate-300 text-tosta-ink hover:border-tosta-navy'
                : 'bg-[#0B1220]/90 border-white/15 text-white hover:border-tosta-gold/60'
            }`}
          >
            <ShoppingBag className="w-4 h-4 text-tosta-gold" />
            <span className="text-xs font-extrabold hidden sm:inline">Orçamento</span>
            <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-tosta-royal text-white font-mono text-[11px] font-bold flex items-center justify-center">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="jt-press inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-lg"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="hidden md:inline">Pedir no WPP</span>
          </button>
        </div>
      </div>
    </header>
  );
};
