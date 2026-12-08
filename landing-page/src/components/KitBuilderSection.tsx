import React, { useState } from 'react';
import { Check, Plus, Sparkles, X } from 'lucide-react';
import {
  KIT_BUILDER_OPTIONS,
  formatBRL,
  type CatalogItem
} from '../data/catalog';

interface KitBuilderSectionProps {
  onAddKit: (items: CatalogItem[]) => void;
}

const KIT_DISCOUNT_RATE = 0.05; // 5% OFF ao montar revisão com 3 itens

export const KitBuilderSection: React.FC<KitBuilderSectionProps> = ({ onAddKit }) => {
  const [slots, setSlots] = useState<(CatalogItem | null)[]>([
    KIT_BUILDER_OPTIONS[0],
    KIT_BUILDER_OPTIONS[1],
    null
  ]);
  const [glowColor, setGlowColor] = useState<string>(KIT_BUILDER_OPTIONS[0].cardAccent);
  const [confirmed, setConfirmed] = useState(false);

  const filledItems = slots.filter((s): s is CatalogItem => s !== null);
  const isFull = filledItems.length === 3;
  const rawTotal = filledItems.reduce((sum, item) => sum + item.price, 0);
  const discountedTotal = isFull ? rawTotal * (1 - KIT_DISCOUNT_RATE) : rawTotal;
  const savings = isFull ? rawTotal - discountedTotal : 0;

  const handlePick = (item: CatalogItem) => {
    const emptyIdx = slots.findIndex((s) => s === null);
    if (emptyIdx === -1) return;
    const next = [...slots];
    next[emptyIdx] = item;
    setSlots(next);
    setGlowColor(item.cardAccent);
  };

  const handleRemove = (idx: number) => {
    const next = [...slots];
    next[idx] = null;
    setSlots(next);
  };

  const handleConfirm = () => {
    if (!isFull || confirmed) return;
    onAddKit(filledItems);
    setConfirmed(true);
    setTimeout(() => {
      setConfirmed(false);
    }, 1800);
  };

  return (
    <section
      id="revisao"
      className="relative bg-tosta-obsidian text-white py-20 sm:py-28 px-4 sm:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Editorial Copy & Thumb Picker (NatureBarr #range signature) */}
        <div className="lg:col-span-6 space-y-6">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-tosta-gold font-bold">
            MONTE SUA REVISÃO PERSONALIZADA
          </span>

          <h2 className="font-display text-3xl sm:text-5xl leading-[0.95] uppercase">
            <span className="block">MONTE SEU</span>
            <span className="flex items-center gap-3 mt-1">
              <span>KIT</span>
              <span className="inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-tosta-gold text-tosta-obsidian text-2xl sm:text-3xl shadow-lg">
                3
              </span>
              <span>SERVIÇOS</span>
            </span>
            <span className="block text-tosta-gold mt-1">+ 5% OFF &amp; CHECK-UP</span>
          </h2>

          <p className="text-sm text-slate-300 leading-relaxed max-w-lg">
            Combine 3 serviços ou produtos para a revisão do seu carro. Fechando os 3 espaços, você libera{' '}
            <strong className="text-white">Check-up de 15 itens grátis</strong>,{' '}
            <strong className="text-tosta-gold">5% de desconto no pacote</strong> e prioridade na rampa da Av. Tiradentes.
          </p>

          {/* 6 Quick-Pick Thumbnails */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {KIT_BUILDER_OPTIONS.map((opt) => {
              const count = slots.filter((s) => s?.id === opt.id).length;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handlePick(opt)}
                  className={`jt-press text-left p-3 rounded-2xl border relative ${
                    count > 0
                      ? 'bg-[#162238] border-tosta-gold shadow-lg'
                      : 'bg-[#0E1627] border-white/10 hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: opt.cardAccent }}
                    />
                    {count > 0 ? (
                      <span className="w-5 h-5 rounded-full bg-tosta-gold text-tosta-obsidian font-mono text-[10px] font-black flex items-center justify-center">
                        {count}
                      </span>
                    ) : (
                      <Plus className="w-3.5 h-3.5 text-slate-400" />
                    )}
                  </div>
                  <div className="text-xs font-extrabold text-white leading-tight line-clamp-2">
                    {opt.title}
                  </div>
                  <div className="font-mono text-[11px] text-tosta-gold mt-1.5">
                    {formatBRL(opt.price)}
                  </div>
                </button>
              );
            })}
          </div>

          {/* CTA Button */}
          <button
            type="button"
            disabled={!isFull && !confirmed}
            onClick={handleConfirm}
            className={`jt-press w-full sm:w-auto inline-flex items-center justify-between gap-6 px-7 py-4 rounded-full font-extrabold text-sm shadow-2xl ${
              confirmed
                ? 'bg-emerald-600 text-white'
                : isFull
                ? 'bg-tosta-gold hover:bg-tosta-goldLight text-tosta-obsidian'
                : 'bg-white/10 text-slate-400 cursor-not-allowed'
            }`}
          >
            {confirmed ? (
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4" />
                Kit de Revisão Adicionado ao WhatsApp!
              </span>
            ) : (
              <>
                <span className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  {isFull ? 'Levar Kit Revisão (3 itens)' : `Escolha mais ${3 - filledItems.length} item(ns)`}
                </span>
                <span className="font-mono px-2.5 py-0.5 rounded-full bg-black/15 text-xs">
                  {isFull ? formatBRL(discountedTotal) : `${filledItems.length}/3`}
                </span>
              </>
            )}
          </button>
          {isFull && (
            <div className="font-mono text-[11px] text-emerald-400">
              ✓ Economia de {formatBRL(savings)} (5% OFF) + Check-up de 15 itens grátis liberado!
            </div>
          )}
        </div>

        {/* Right: 3 Interactive Glowing Slots Triad */}
        <div className="lg:col-span-6 relative flex items-center justify-center py-6">
          <div
            aria-hidden="true"
            className="jt-hero-glow absolute inset-0 rounded-full blur-3xl opacity-50 pointer-events-none"
            style={{
              background: `radial-gradient(circle at center, ${glowColor}66 0%, transparent 65%)`
            }}
          />

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
            {slots.map((slot, idx) => (
              <div
                key={idx}
                className={`min-h-[210px] rounded-3xl p-4 border flex flex-col justify-between relative transition-transform duration-200 ${
                  slot
                    ? 'bg-[#121D33]/95 border-tosta-gold/60 shadow-2xl'
                    : 'bg-white/[0.03] border-dashed border-white/20 items-center justify-center'
                }`}
              >
                {slot ? (
                  <>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-bold text-tosta-gold">
                        SLOT 0{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemove(idx)}
                        aria-label={`Remover ${slot.title}`}
                        className="jt-press w-6 h-6 rounded-full bg-white/10 hover:bg-rose-500/80 text-white flex items-center justify-center"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="my-3">
                      <span
                        className="inline-block px-2 py-0.5 rounded font-mono text-[9px] font-bold uppercase text-white mb-2"
                        style={{ backgroundColor: slot.cardAccent }}
                      >
                        {slot.tag}
                      </span>
                      <div className="text-sm font-extrabold text-white leading-snug">
                        {slot.title}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1">{slot.spec}</div>
                    </div>

                    <div className="pt-2.5 border-t border-white/10 flex items-baseline justify-between">
                      <span className="font-mono text-[10px] text-slate-400">VALOR</span>
                      <span className="font-display text-lg text-tosta-gold">
                        {formatBRL(slot.price)}
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="text-center space-y-2">
                    <div className="w-10 h-10 mx-auto rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-tosta-gold">
                      <Plus className="w-5 h-5" />
                    </div>
                    <div className="font-mono text-[11px] text-slate-400">
                      SLOT 0{idx + 1} LIVRE
                    </div>
                    <div className="text-[11px] text-slate-500">
                      Clique em um serviço ao lado
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
