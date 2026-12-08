import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Gift,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  Tag,
  Trash2,
  X
} from 'lucide-react';
import {
  CATALOG_ITEMS,
  JTOSTA_STORE,
  VEHICLE_FILTERS,
  formatBRL,
  type CatalogItem
} from '../data/catalog';
import type { UserGaragePrefs } from './EntranceFilterModal';

export interface CartEntry {
  item: CatalogItem;
  qty: number;
}

interface WhatsAppCartDrawerProps {
  open: boolean;
  items: CartEntry[];
  activeFilterTags: string[];
  garagePrefs: UserGaragePrefs;
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onQuickAdd: (item: CatalogItem) => void;
  onClearCart: () => void;
}

export const WhatsAppCartDrawer: React.FC<WhatsAppCartDrawerProps> = ({
  open,
  items,
  activeFilterTags,
  garagePrefs,
  onClose,
  onUpdateQty,
  onRemove,
  onQuickAdd,
  onClearCart
}) => {
  const [customerName, setCustomerName] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [plate, setPlate] = useState('');
  const [serviceMode, setServiceMode] = useState<
    'Na Oficina (Av. Tiradentes)' | 'Socorro de Pista BA-099' | 'Motorista App (Ratos da Pista)'
  >('Na Oficina (Av. Tiradentes)');
  const [paymentMethod, setPaymentMethod] = useState<'Pix' | 'Cartão' | 'Dinheiro'>('Pix');
  const [copied, setCopied] = useState(false);

  // Sync entrance filter preferences automatically into WhatsApp cart fields
  useEffect(() => {
    if (garagePrefs.customVehicleText) {
      setVehicleModel(garagePrefs.customVehicleText);
    } else if (garagePrefs.vehicleId !== 'todos') {
      const found = VEHICLE_FILTERS.find((v) => v.id === garagePrefs.vehicleId);
      if (found) setVehicleModel(found.short);
    }

    if (garagePrefs.profile === 'app') {
      setServiceMode('Motorista App (Ratos da Pista)');
    } else if (garagePrefs.profile === 'socorro') {
      setServiceMode('Socorro de Pista BA-099');
    } else {
      setServiceMode('Na Oficina (Av. Tiradentes)');
    }
  }, [garagePrefs]);

  const totalUnits = items.reduce((s, e) => s + e.qty, 0);
  const rawSubtotal = items.reduce((s, e) => s + e.item.price * e.qty, 0);
  const hasFreeCheckup = totalUnits >= 1;
  const hasComboDiscount = totalUnits >= 3 || rawSubtotal >= 350;
  const comboDiscountValue = hasComboDiscount ? rawSubtotal * 0.05 : 0;
  const finalTotal = Math.max(0, rawSubtotal - comboDiscountValue);

  const hasTireInCart = items.some((e) => e.item.category === 'pneus');

  const checkupPct = hasFreeCheckup ? 100 : 0;
  const comboPct = Math.min(100, Math.round((Math.min(totalUnits, 3) / 3) * 100));

  // Build unique hashtags for the WhatsApp order
  const orderTags = useMemo(() => {
    const tagSet = new Set<string>(['#CATALOGO-JTOSTA']);
    if (serviceMode === 'Socorro de Pista BA-099') tagSet.add('#SOS-BA099');
    if (serviceMode === 'Motorista App (Ratos da Pista)') tagSet.add('#CLUBE-RATOS-DA-PISTA');
    if (hasComboDiscount) tagSet.add('#COMBO-5OFF');
    if (hasTireInCart) tagSet.add('#MONTAGEM-CORTESIA');
    activeFilterTags.forEach((t) => tagSet.add(t));
    items.slice(0, 4).forEach((e) => tagSet.add(e.item.tag));
    return Array.from(tagSet);
  }, [items, serviceMode, hasComboDiscount, hasTireInCart, activeFilterTags]);

  // Formatted WhatsApp Message
  const whatsappMessage = useMemo(() => {
    const lines: string[] = [
      `🚗 *NOVO ORÇAMENTO / PEDIDO — J. TOSTA CENTRO AUTOMOTIVO*`,
      `🏷️ *TAGS:* ${orderTags.join(' ')}`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `👤 *Cliente:* ${customerName.trim() || 'Informar no atendimento'}`,
      `🚘 *Veículo:* ${vehicleModel.trim() || 'A confirmar'}${plate.trim() ? ` | Placa: ${plate.trim().toUpperCase()}` : ''}`,
      `📍 *Modalidade:* ${serviceMode}`,
      `💳 *Pagamento:* ${paymentMethod}`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `📋 *ITENS DO CATÁLOGO:*`
    ];

    items.forEach((entry) => {
      const lineTotal = entry.item.price * entry.qty;
      lines.push(
        `• *${entry.qty}x* ${entry.item.title} \`[${entry.item.sku}]\` — *${formatBRL(lineTotal)}*`
      );
    });

    if (hasTireInCart) {
      lines.push(`• *CORTESIA:* Montagem dos pneus comprados — *R$ 0,00*`);
    }

    lines.push(`━━━━━━━━━━━━━━━━━━━━`);
    lines.push(`🧾 *Subtotal:* ${formatBRL(rawSubtotal)}`);
    if (hasComboDiscount) {
      lines.push(`🎉 *Desconto Combo (5% OFF):* -${formatBRL(comboDiscountValue)}`);
    }
    lines.push(`💰 *TOTAL ESTIMADO:* *${formatBRL(finalTotal)}*`);
    lines.push(
      `✨ *Benefícios:* Check-up 15 Itens Grátis${hasTireInCart ? ' + Montagem Grátis' : ''}`
    );
    lines.push(`━━━━━━━━━━━━━━━━━━━━`);
    lines.push(`📍 _Enviado pelo Catálogo Oficial J. Tosta (Av. Tiradentes, 23 - Vila de Abrantes)_`);

    return lines.join('\n');
  }, [
    orderTags,
    customerName,
    vehicleModel,
    plate,
    serviceMode,
    paymentMethod,
    items,
    hasTireInCart,
    rawSubtotal,
    hasComboDiscount,
    comboDiscountValue,
    finalTotal
  ]);

  const whatsappUrl = `https://wa.me/${JTOSTA_STORE.whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  // Context-aware mechanical upsell ("Aproveite a ida à rampa") based on what's in the cart!
  const smartUpsells = useMemo(() => {
    const inCartIds = new Set(items.map((e) => e.item.id));
    const categories = new Set(items.map((e) => e.item.category));

    const candidates: { id: string; reason: string }[] = [];

    if (categories.has('pneus')) {
      candidates.push(
        { id: 'SRV-004', reason: 'Essencial p/ não gastar pneu novo torto' },
        { id: 'SRV-010', reason: 'Corrige inclinação da roda na rampa' },
        { id: 'CMB-05', reason: 'Já aproveita com as rodas desmontadas' }
      );
    }
    if (categories.has('direcao')) {
      candidates.push(
        { id: 'SRV-004', reason: 'Obrigatório após mexer em direção/terminal' },
        { id: 'SRV-010', reason: 'Deixa a geometria 100% zerada' }
      );
    }
    if (categories.has('oleos') || categories.has('saldao')) {
      candidates.push(
        { id: 'CMB-03', reason: 'Protege o motor contra fervura no calor' },
        { id: 'SRV-004', reason: 'Já faz alinhamento na mesma ida à rampa' },
        { id: 'CMB-05', reason: 'Revisão completa de freio p/ estrada' }
      );
    }
    if (categories.has('arrefecimento')) {
      candidates.push(
        { id: 'SRV-011', reason: 'Deixa o sistema de freio 100% revisado' },
        { id: 'CMB-03', reason: 'Limpeza completa + aditivo Paraflu' },
        { id: 'SRV-004', reason: 'Aproveite o pacote 4 rodas por R$ 80' }
      );
    }
    if (categories.has('baterias')) {
      candidates.push(
        { id: 'CMB-03', reason: 'Check térmico + aditivo enquanto revisa' },
        { id: 'SRV-004', reason: 'Pacote Alinhamento 3D + Balanceamento' }
      );
    }

    // Universal high-value workshop fallbacks
    candidates.push(
      { id: 'SRV-004', reason: 'Pacote 4 rodas em oferta (R$ 80)' },
      { id: 'CMB-03', reason: 'Evita superaquecimento na Estrada do Coco' },
      { id: 'CMB-05', reason: 'Sangria + fluido VW DOT 4 p/ segurança' }
    );

    const seen = new Set<string>();
    const resolved: { item: CatalogItem; reason: string }[] = [];

    for (const cand of candidates) {
      if (inCartIds.has(cand.id) || seen.has(cand.id)) continue;
      const found = CATALOG_ITEMS.find((i) => i.id === cand.id);
      if (found) {
        seen.add(cand.id);
        resolved.push({ item: found, reason: cand.reason });
      }
      if (resolved.length >= 2) break;
    }

    return resolved;
  }, [items]);

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`jt-drawer-backdrop fixed inset-0 z-50 bg-black/70 backdrop-blur-xs ${
          open ? 'is-open' : ''
        }`}
      />

      <aside
        aria-label="Orçamento para WhatsApp"
        aria-hidden={!open}
        className={`jt-drawer-panel fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#0E1525] text-white border-l border-white/10 shadow-2xl flex flex-col ${
          open ? 'is-open' : ''
        }`}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-3 bg-[#090F1D]">
          <div className="flex items-center gap-2.5">
            <img
              src="/logo-jtosta.jpg"
              alt="J. Tosta"
              className="w-8 h-8 rounded-full border border-tosta-gold object-cover"
            />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-extrabold text-white">Seu Orçamento WPP</h2>
                <span className="px-2 py-0.5 rounded-full bg-tosta-royal text-white font-mono text-[10px] font-bold">
                  {totalUnits}
                </span>
              </div>
              <div className="text-[11px] text-slate-400 font-mono">
                WhatsApp {JTOSTA_STORE.whatsappDisplay}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar carrinho"
            className="jt-press w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Perks Progress Bars (NatureBarr CartDrawer signature!) */}
        <div className="px-5 py-3.5 bg-[#121B2E] border-b border-white/10 space-y-2.5">
          <div>
            <div className="flex items-center justify-between text-[11px] mb-1">
              <span className="flex items-center gap-1.5 font-bold text-slate-200">
                <ShieldCheck
                  className={`w-3.5 h-3.5 ${hasFreeCheckup ? 'text-emerald-400' : 'text-slate-500'}`}
                />
                Check-up 15 Itens Grátis
              </span>
              <span className="font-mono text-[10px] text-emerald-400 font-bold">
                {hasFreeCheckup ? 'LIBERADO ✓' : 'Adicione 1 item'}
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="jt-progress-fill h-full w-full rounded-full bg-emerald-500"
                style={{ transform: `scaleX(${checkupPct / 100})` }}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-[11px] mb-1">
              <span className="flex items-center gap-1.5 font-bold text-slate-200">
                <Gift
                  className={`w-3.5 h-3.5 ${hasComboDiscount ? 'text-tosta-gold' : 'text-slate-500'}`}
                />
                Combo 5% OFF + Prioridade Rampa
              </span>
              <span className="font-mono text-[10px] text-tosta-gold font-bold">
                {hasComboDiscount
                  ? '5% OFF ATIVO ✓'
                  : `Faltam ${Math.max(0, 3 - totalUnits)} item(ns)`}
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="jt-progress-fill h-full w-full rounded-full bg-tosta-gold"
                style={{ transform: `scaleX(${hasComboDiscount ? 1 : comboPct / 100})` }}
              />
            </div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-tosta-gold">
                <MessageCircle className="w-7 h-7" />
              </div>
              <div className="text-sm font-extrabold text-white">
                Seu orçamento ainda está vazio
              </div>
              <p className="text-xs text-slate-400 max-w-xs mx-auto leading-relaxed">
                Escolha serviços, combos do Saldão, pneus, baterias ou peças no catálogo. Montamos tudo com valores e <strong className="text-tosta-gold">#TAGS</strong> direto para o WhatsApp da oficina.
              </p>
            </div>
          ) : (
            <>
              {/* Item List */}
              <div className="space-y-2.5">
                {items.map(({ item, qty }) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-2xl bg-[#152036] border border-white/10 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-mono text-[10px] text-tosta-gold font-bold">
                          {item.sku} • {item.tag}
                        </span>
                        <h4 className="text-xs font-extrabold text-white leading-snug mt-0.5">
                          {item.title}
                        </h4>
                      </div>
                      <span className="text-xs font-extrabold text-white shrink-0 font-mono">
                        {formatBRL(item.price * qty)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <div className="inline-flex items-center gap-2 bg-[#0B1220] border border-white/10 rounded-xl p-1">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label="Diminuir"
                          className="jt-press w-6 h-6 rounded-lg hover:bg-white/10 flex items-center justify-center text-slate-300"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-mono text-xs font-bold w-5 text-center">{qty}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label="Aumentar"
                          className="jt-press w-6 h-6 rounded-lg hover:bg-white/10 flex items-center justify-center text-slate-300"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label="Remover item"
                        className="jt-press p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Context-aware mechanical upsell ("Aproveite a ida à rampa") */}
              {smartUpsells.length > 0 && (
                <div className="pt-2 border-t border-white/10 space-y-2">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Aproveite a ida à rampa (combinam com seu pedido):
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {smartUpsells.map(({ item: u, reason }) => (
                      <div
                        key={u.id}
                        className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="text-[11px] font-bold text-slate-100 truncate">
                            {u.title}
                          </div>
                          <div className="text-[10px] text-emerald-300/90 truncate mt-0.5">
                            {reason}
                          </div>
                          <div className="font-mono text-[10px] text-tosta-gold mt-0.5">
                            {formatBRL(u.price)}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onQuickAdd(u)}
                          className="jt-press px-2.5 py-1.5 rounded-lg bg-tosta-gold/20 hover:bg-tosta-gold text-tosta-gold hover:text-tosta-obsidian text-[10px] font-extrabold shrink-0"
                        >
                          + Incluir
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Customer & Vehicle Identification (Goes straight into WhatsApp message!) */}
              <div className="p-3.5 rounded-2xl bg-[#0B1220] border border-white/10 space-y-2.5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-tosta-gold font-bold">
                  Dados para agilizar no WhatsApp (Opcional)
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Seu nome"
                    className="px-3 py-2 rounded-xl bg-[#141E33] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-tosta-gold"
                  />
                  <input
                    type="text"
                    value={plate}
                    onChange={(e) => setPlate(e.target.value.toUpperCase())}
                    placeholder="Placa (opcional)"
                    className="px-3 py-2 rounded-xl bg-[#141E33] border border-white/10 text-xs font-mono uppercase text-white placeholder-slate-500 focus:outline-none focus:border-tosta-gold"
                  />
                </div>

                <input
                  type="text"
                  value={vehicleModel}
                  onChange={(e) => setVehicleModel(e.target.value)}
                  placeholder="Carro e ano (ex: Fiat Argo 2020 1.0)"
                  className="w-full px-3 py-2 rounded-xl bg-[#141E33] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-tosta-gold"
                />

                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={serviceMode}
                    onChange={(e) => setServiceMode(e.target.value as typeof serviceMode)}
                    className="px-2.5 py-2 rounded-xl bg-[#141E33] border border-white/10 text-[11px] font-semibold text-white focus:outline-none focus:border-tosta-gold"
                  >
                    <option value="Na Oficina (Av. Tiradentes)">Na Oficina (Abrantes)</option>
                    <option value="Motorista App (Ratos da Pista)">Motorista App (Clube)</option>
                    <option value="Socorro de Pista BA-099">Socorro BA-099</option>
                  </select>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value as typeof paymentMethod)}
                    className="px-2.5 py-2 rounded-xl bg-[#141E33] border border-white/10 text-[11px] font-semibold text-white focus:outline-none focus:border-tosta-gold"
                  >
                    <option value="Pix">Pagamento: Pix</option>
                    <option value="Cartão">Pagamento: Cartão</option>
                    <option value="Dinheiro">Pagamento: Dinheiro</option>
                  </select>
                </div>

                {/* Live Tags Preview */}
                <div className="pt-1">
                  <div className="flex items-center gap-1 text-[10px] font-mono text-slate-400 mb-1.5">
                    <Tag className="w-3 h-3 text-tosta-gold" />
                    TAGS ENVIADAS NO WHATSAPP:
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {orderTags.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded bg-tosta-royal/25 border border-tosta-royal/40 text-blue-300 font-mono text-[10px] font-bold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer Totals & WhatsApp Send CTA */}
        {items.length > 0 && (
          <div className="p-5 bg-[#090F1D] border-t border-white/10 space-y-3">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal ({totalUnits} itens)</span>
                <span className="font-mono">{formatBRL(rawSubtotal)}</span>
              </div>
              {hasComboDiscount && (
                <div className="flex justify-between text-emerald-400 font-bold">
                  <span>Desconto Combo (5% OFF)</span>
                  <span className="font-mono">-{formatBRL(comboDiscountValue)}</span>
                </div>
              )}
              {hasTireInCart && (
                <div className="flex justify-between text-tosta-gold text-[11px] font-semibold">
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Montagem dos pneus
                  </span>
                  <span className="font-mono">CORTESIA</span>
                </div>
              )}
              <div className="flex justify-between items-baseline pt-2 border-t border-white/10">
                <span className="font-extrabold text-sm text-white">Total Estimado</span>
                <span className="font-display text-2xl text-tosta-gold">
                  {formatBRL(finalTotal)}
                </span>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="jt-press w-full py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-xl"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Enviar Pedido no WhatsApp</span>
            </a>

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="jt-press flex-1 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-bold text-slate-300 flex items-center justify-center gap-1.5"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Resumo Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar Texto do Pedido</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onClearCart}
                className="jt-press px-3 py-2 rounded-xl bg-white/5 hover:bg-rose-500/20 text-[11px] font-bold text-slate-400 hover:text-rose-300"
              >
                Limpar
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};
