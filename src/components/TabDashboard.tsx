import React, { useState } from 'react';
import {
  TrendingUp,
  Wrench,
  Package,
  DollarSign,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Truck,
  Calendar,
  FileSpreadsheet,
  ExternalLink,
  Target,
  MoreVertical,
  Gauge,
  UserCheck,
  Sparkles,
  MapPin,
  Layers,
  Eye,
  Plus
} from 'lucide-react';
import {
  OrdemServico,
  InventoryItem,
  CashEntry,
  RescueCall,
  ClubMember,
  ImplementationStep
} from '../types';
import { calcOSTotals, formatBRL } from '../utils/calculations';
import { JTOSTA_COMPANY_INFO } from '../data/jtostaData';

interface Props {
  ordens: OrdemServico[];
  inventory: InventoryItem[];
  cashEntries: CashEntry[];
  rescueCalls: RescueCall[];
  clubMembers: ClubMember[];
  steps: ImplementationStep[];
  onToggleStep: (id: string) => void;
  onNavigateTab: (tab: string) => void;
}

export const TabDashboard: React.FC<Props> = ({
  ordens,
  inventory,
  cashEntries,
  rescueCalls,
  clubMembers,
  steps,
  onToggleStep,
  onNavigateTab
}) => {
  const [visaoPeriodo, setVisaoPeriodo] = useState<'Semanal' | 'Mensal' | 'Anual'>('Mensal');
  const [carIndex, setCarIndex] = useState<number>(0);
  const [selectedPin, setSelectedPin] = useState<number>(0);

  // Cálculos consolidados das OS
  const resumoOS = ordens.reduce(
    (acc, os) => {
      const t = calcOSTotals(os);
      acc.produtosLiquidos += t.produtosLiquidos;
      acc.servicosLiquidos += t.servicosLiquidos;
      acc.totalConfirmado += t.totalConfirmado;
      acc.totalProvisorio += t.totalProvisorio;
      acc.repasseTotal += t.repasseTotal;
      acc.margemLoja += t.margemLojaTotal;
      return acc;
    },
    { produtosLiquidos: 0, servicosLiquidos: 0, totalConfirmado: 0, totalProvisorio: 0, repasseTotal: 0, margemLoja: 0 }
  );

  const totalUnidadesEstoque = inventory.reduce((acc, item) => acc + (item.quantidade || 0), 0);
  const valorVendaPotencialSaldao = inventory.reduce(
    (acc, item) => acc + (item.quantidade || 0) * (item.precoSaldao || item.precoVendaRef),
    0
  );

  const featuredOS = ordens[carIndex % ordens.length] || ordens[0];
  const featuredTotals = calcOSTotals(featuredOS);
  const watermarkText = featuredOS.veiculo
    .replace(/Volkswagen|Chevrolet|Hyundai|Renault|Ford|Fiat/gi, '')
    .trim()
    .split(' ')
    .slice(0, 2)
    .join(' ')
    .toUpperCase();

  const mapPins = [
    {
      id: 0,
      titulo: 'Base J. Tosta — Av. Tiradentes, 23',
      sub: 'Vila de Abrantes • 7 OS no Pátio • 82 SKUs',
      valor: formatBRL(resumoOS.totalConfirmado),
      x: '46%',
      y: '52%',
      cor: 'bg-tosta-gold text-slate-950'
    },
    {
      id: 1,
      titulo: 'SOS-001 • BA-099 Km 13 (Pedágio)',
      sub: 'HB20 QTW8H12 • Bateria Cral D12 Instalada',
      valor: formatBRL(499),
      x: '68%',
      y: '34%',
      cor: 'bg-blue-500 text-white'
    },
    {
      id: 2,
      titulo: 'SOS-002 • Retorno Busca Vida (App)',
      sub: 'Onix RPK3B99 • Clube Ratos da Pista (Pneu Aplus)',
      valor: formatBRL(379),
      x: '28%',
      y: '66%',
      cor: 'bg-emerald-500 text-slate-950'
    },
    {
      id: 3,
      titulo: 'Condomínio Costa das Baleias Parque',
      sub: 'Jeep Renegade RGD9A77 • Assinante Seguro Oficina',
      valor: 'R$ 49,90/mês',
      x: '75%',
      y: '68%',
      cor: 'bg-amber-400 text-slate-950'
    }
  ];

  const activePin = mapPins[selectedPin] || mapPins[0];

  return (
    <div className="space-y-6">
      {/* Mobile-First Dual Action Bar (Cloned from FoCar Mobile Image 1 & 2: "View as customer" | "Update") */}
      <div className="flex sm:hidden items-center gap-2.5">
        <button
          onClick={() => onNavigateTab('socorro')}
          className="reanim-press flex-1 py-2.5 px-3 rounded-xl bg-[#161B26] border border-[#2A3347] text-slate-200 text-xs font-bold flex items-center justify-center gap-2"
        >
          <Eye className="w-4 h-4 text-tosta-gold" />
          App Cliente (SOS)
        </button>
        <button
          onClick={() => onNavigateTab('os')}
          className="reanim-press flex-1 py-2.5 px-3 rounded-xl focar-active-pill text-white text-xs font-extrabold flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4 text-tosta-gold" />
          Nova OS / Pátio
        </button>
      </div>

      {/* HERO GRID FOCAR: 2 Wave Cards + Tactical Map on Left (8 cols) | Spotlight Vehicle Card on Right (4 cols) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Coluna Esquerda (8 colunas): 2 Wave Cards no topo + Mapa Tático BA-099 abaixo */}
        <div className="xl:col-span-7 space-y-5">
          {/* Topo: 2 Cards com Gráfico de Onda Suave (Total Profit & Total Sales) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* CARD 1: Total Profit / Margem & Potencial Líquido Loja */}
            <div
              style={{ '--i': 0 } as React.CSSProperties}
              className="reanim-card reanim-hover-lift bg-[#151924] rounded-2xl p-5 border border-[#232A3B] relative overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm font-semibold text-slate-300">Margem & Saldão</span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-400/20 text-emerald-300 border border-emerald-400/30 flex items-center gap-1">
                      62% ↗
                    </span>
                  </div>
                  <button
                    onClick={() => onNavigateTab('estoque')}
                    className="w-7 h-7 rounded-full bg-[#1E2434] hover:bg-[#283046] flex items-center justify-center text-slate-400"
                    title="Ver Estoque e Saldão"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-3xl font-extrabold text-white tracking-tight mt-3">
                  {formatBRL(resumoOS.margemLoja + valorVendaPotencialSaldao)}
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Margem OS ({formatBRL(resumoOS.margemLoja)}) + Estoque Saldão ({totalUnidadesEstoque} un.)
                </p>
              </div>

              {/* Gráfico de Onda Esmeralda Estilo FoCar */}
              <div className="mt-5 pt-2 relative h-24">
                <svg viewBox="0 0 320 90" className="w-full h-full overflow-visible">
                  <defs>
                    <linearGradient id="emeraldWaveFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10B981" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  {/* Linhas tracejadas verticais sutis */}
                  {[40, 95, 150, 205, 260].map((x) => (
                    <line
                      key={x}
                      x1={x}
                      y1="10"
                      x2={x}
                      y2="85"
                      stroke="#232B3E"
                      strokeDasharray="3 3"
                      strokeWidth="1"
                    />
                  ))}
                  <path
                    d="M 0 68 C 35 65, 55 38, 90 48 C 125 58, 150 72, 185 52 C 220 32, 245 64, 280 42 C 300 28, 310 20, 320 14 L 320 88 L 0 88 Z"
                    fill="url(#emeraldWaveFill)"
                  />
                  <path
                    d="M 0 68 C 35 65, 55 38, 90 48 C 125 58, 150 72, 185 52 C 220 32, 245 64, 280 42 C 300 28, 310 20, 320 14"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="2.75"
                    strokeLinecap="round"
                  />
                  {/* Linha vertical de destaque no ponto central */}
                  <line x1="185" y1="20" x2="185" y2="85" stroke="#10B981" strokeWidth="1.5" strokeOpacity="0.5" />
                  <circle cx="185" cy="52" r="7" fill="#10B981" fillOpacity="0.25" />
                  <circle cx="185" cy="52" r="4.5" fill="#0B0D13" stroke="#34D399" strokeWidth="2.5" />
                </svg>
              </div>
            </div>

            {/* CARD 2: Total Sales / Faturamento OS + Recursos Dezembro */}
            <div
              style={{ '--i': 1 } as React.CSSProperties}
              className="reanim-card reanim-hover-lift bg-[#151924] rounded-2xl p-5 border border-[#232A3B] relative overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm font-semibold text-slate-300">Vendas & Aporte Dez</span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-amber-400/20 text-tosta-gold border border-tosta-gold/40 flex items-center gap-1">
                      19% ↗
                    </span>
                  </div>
                  <button
                    onClick={() => onNavigateTab('financeiro')}
                    className="w-7 h-7 rounded-full bg-[#1E2434] hover:bg-[#283046] flex items-center justify-center text-slate-400"
                    title="Ver Caixa e Aporte"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-3xl font-extrabold text-white tracking-tight mt-3">
                  {formatBRL(resumoOS.totalConfirmado + 13000)}
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  OS Confirmadas ({formatBRL(resumoOS.totalConfirmado)}) + Recursos Dez (R$ 13.000)
                </p>
              </div>

              {/* Gráfico de Onda Dourado Estilo FoCar */}
              <div className="mt-5 pt-2 relative h-24">
                <svg viewBox="0 0 320 90" className="w-full h-full overflow-visible">
                  <defs>
                    <linearGradient id="goldWaveFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  {[40, 95, 150, 205, 260].map((x) => (
                    <line
                      key={x}
                      x1={x}
                      y1="10"
                      x2={x}
                      y2="85"
                      stroke="#232B3E"
                      strokeDasharray="3 3"
                      strokeWidth="1"
                    />
                  ))}
                  <path
                    d="M 0 72 C 40 42, 65 75, 105 54 C 145 35, 165 62, 195 50 C 235 34, 260 22, 295 45 C 308 52, 315 44, 320 38 L 320 88 L 0 88 Z"
                    fill="url(#goldWaveFill)"
                  />
                  <path
                    d="M 0 72 C 40 42, 65 75, 105 54 C 145 35, 165 62, 195 50 C 235 34, 260 22, 295 45 C 308 52, 315 44, 320 38"
                    fill="none"
                    stroke="#D4AF37"
                    strokeWidth="2.75"
                    strokeLinecap="round"
                  />
                  <line x1="195" y1="18" x2="195" y2="85" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.5" />
                  <circle cx="195" cy="50" r="7" fill="#D4AF37" fillOpacity="0.25" />
                  <circle cx="195" cy="50" r="4.5" fill="#0B0D13" stroke="#FDE047" strokeWidth="2.5" />
                </svg>
              </div>
            </div>
          </div>

          {/* CARD 3 (Meio Esquerda): Sales Statistics & Mapa Tático Eixo BA-099 / Vila de Abrantes */}
          <div
            style={{ '--i': 2 } as React.CSSProperties}
            className="reanim-card bg-[#151924] rounded-2xl p-5 border border-[#232A3B]"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-extrabold text-white">
                  Radar Operacional & Estatísticas por Canal
                </h3>
                <p className="text-xs text-slate-400">
                  Eixo Av. Tiradentes (Vila de Abrantes) • Estrada do Coco (BA-099) • Lauro de Freitas
                </p>
              </div>

              {/* Toggle Weekly / Monthly / Yearly estilo FoCar */}
              <div className="inline-flex items-center bg-[#0E1118] p-1 rounded-xl border border-[#232A3B]">
                {(['Semanal', 'Mensal', 'Anual'] as const).map((periodo) => (
                  <button
                    key={periodo}
                    onClick={() => setVisaoPeriodo(periodo)}
                    className={`reanim-press px-3 py-1 rounded-lg text-xs font-bold transition ${
                      visaoPeriodo === periodo
                        ? 'focar-active-pill text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {periodo}
                  </button>
                ))}
              </div>
            </div>

            {/* Legenda de Participação por Canal (inspirada nas bandeiras do FoCar) */}
            <div className="flex flex-wrap items-center gap-4 mt-4 text-xs">
              <div className="flex items-center gap-1.5 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-sm bg-tosta-gold inline-block" />
                <span>Balcão Abrantes <strong>48.5%</strong></span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-sm bg-blue-500 inline-block" />
                <span>Saldão Natal (82 SKUs) <strong>24.2%</strong></span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-400 inline-block" />
                <span>Clube Ratos da Pista (App) <strong>16.8%</strong></span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-sm bg-amber-500 inline-block" />
                <span>Socorro BA-099 & Seguro <strong>10.5%</strong></span>
              </div>
            </div>

            {/* Mapa Pontilhado Escuro com Pinos Brilhantes Interativos */}
            <div className="mt-4 h-52 rounded-2xl focar-dotted-map border border-[#232B3E] relative overflow-hidden p-4 flex flex-col justify-between">
              {/* Traçado estilizado da Rodovia BA-099 (Estrada do Coco) */}
              <svg viewBox="0 0 600 200" className="absolute inset-0 w-full h-full pointer-events-none opacity-45">
                <path
                  d="M 10 165 Q 170 130, 280 102 T 590 35"
                  fill="none"
                  stroke="#2563EB"
                  strokeWidth="3"
                  strokeDasharray="6 6"
                />
                <path
                  d="M 120 190 Q 260 115, 460 140"
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="1.5"
                  strokeOpacity="0.6"
                />
              </svg>

              {/* Pinos Interativos no Mapa */}
              {mapPins.map((pin) => (
                <button
                  key={pin.id}
                  onClick={() => setSelectedPin(pin.id)}
                  style={{ left: pin.x, top: pin.y }}
                  className="reanim-press absolute -translate-x-1/2 -translate-y-1/2 group z-10"
                >
                  <span className="absolute -inset-2 rounded-full bg-tosta-gold/25 animate-ping" />
                  <span
                    className={`relative w-7 h-7 rounded-full flex items-center justify-center shadow-lg border-2 border-[#0B0D13] font-extrabold text-[11px] ${pin.cor}`}
                  >
                    <MapPin className="w-3.5 h-3.5" />
                  </span>
                </button>
              ))}

              {/* Card Flutuante Glassmórfico do Pino Selecionado (Igual ao tooltip "Total Sales 35.1%" do FoCar!) */}
              <div className="relative z-20 self-start bg-[#181E2C]/90 backdrop-blur-md border border-tosta-gold/40 rounded-xl px-3.5 py-2.5 shadow-2xl max-w-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-tosta-gold animate-pulse shrink-0" />
                  <span className="text-xs font-extrabold text-white truncate">{activePin.titulo}</span>
                </div>
                <div className="text-[11px] text-slate-300 mt-0.5">{activePin.sub}</div>
                <div className="text-xs font-extrabold text-tosta-gold mt-1 flex items-center justify-between">
                  <span>Movimentação: {activePin.valor}</span>
                  <span className="text-[10px] text-blue-300 ml-3">Clique nos pinos</span>
                </div>
              </div>

              <div className="relative z-10 self-end text-[10px] font-mono text-slate-400 bg-[#0B0D13]/80 px-2.5 py-1 rounded-lg border border-[#232A3B]">
                BA-099 (Estrada do Coco) • Vila de Abrantes • Camaçari/BA
              </div>
            </div>
          </div>
        </div>

        {/* Coluna Direita (5 colunas): Card "Veículos no Box / Pátio" (Clonado do "Recent Car Listings — BMW XM" do FoCar!) */}
        <div
          style={{ '--i': 3 } as React.CSSProperties}
          className="xl:col-span-5 reanim-card bg-[#151924] rounded-2xl p-5 border border-[#232A3B] flex flex-col justify-between relative overflow-hidden"
        >
          {/* Topo do Card com Botões de Carrossel ← → */}
          <div className="flex items-center justify-between z-10">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-tosta-gold">
                Pátio J. Tosta • {carIndex + 1} de {ordens.length} Veículos
              </span>
              <h3 className="text-base font-extrabold text-white">
                Veículos em Atendimento (OS)
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCarIndex((prev) => (prev - 1 + ordens.length) % ordens.length)}
                className="reanim-press w-8 h-8 rounded-full bg-[#1E2434] hover:bg-[#283147] text-slate-300 flex items-center justify-center border border-[#2C354D]"
                title="Veículo Anterior"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setCarIndex((prev) => (prev + 1) % ordens.length)}
                className="reanim-press w-8 h-8 rounded-full focar-active-pill text-white flex items-center justify-center"
                title="Próximo Veículo"
              >
                <ArrowRight className="w-4 h-4 text-tosta-gold" />
              </button>
            </div>
          </div>

          {/* Palco Visual do Veículo (Leve, sem imagens 3D pesadas, com Tipografia Watermark Gigante + Silhueta Vetorial + Anel 360°) */}
          <div className="my-4 py-5 px-4 rounded-2xl bg-gradient-to-b from-[#1A2132] to-[#10141F] border border-[#252E42] relative overflow-hidden flex flex-col items-center justify-center min-h-[195px]">
            {/* Marca d'água gigante no fundo igual ao "BMW XM" da referência FoCar */}
            <div className="absolute inset-x-0 bottom-3 text-center font-serif font-black text-4xl sm:text-5xl tracking-widest text-white/[0.05] select-none pointer-events-none uppercase">
              {watermarkText || 'J. TOSTA'}
            </div>

            {/* Badge Superior de Placa Mercosul & Cliente */}
            <div className="z-10 flex items-center justify-between w-full mb-2">
              <div className="flex items-center gap-2">
                <img
                  src="/logo-jtosta.jpg"
                  alt="J. Tosta"
                  className="w-7 h-7 rounded-full border border-tosta-gold object-cover"
                />
                <div>
                  <div className="text-xs font-extrabold text-white">{featuredOS.veiculo}</div>
                  <div className="text-[11px] text-slate-400">Cliente: {featuredOS.cliente}</div>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-[#0B0D13] border border-tosta-gold/50 text-tosta-gold font-mono font-extrabold text-xs">
                {featuredOS.placa}
              </span>
            </div>

            {/* Silhueta Automotiva Vetorial Ultraleve + Plataforma Orbital 360° Azul/Dourada */}
            <div className="relative z-10 w-full max-w-[270px] my-1">
              <svg viewBox="0 0 280 100" className="w-full h-24 overflow-visible">
                <defs>
                  <linearGradient id="carBodyGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.35" />
                    <stop offset="50%" stopColor="#1D4ED8" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.35" />
                  </linearGradient>
                </defs>
                {/* Anel Orbital 360° igual ao FoCar */}
                <ellipse
                  cx="140"
                  cy="76"
                  rx="124"
                  ry="16"
                  fill="none"
                  stroke="#3B82F6"
                  strokeWidth="1.5"
                  strokeOpacity="0.55"
                />
                <ellipse
                  cx="140"
                  cy="76"
                  rx="95"
                  ry="10"
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                  strokeOpacity="0.45"
                />
                {/* Silhueta aerodinâmica estilizada (zero peso de imagem!) */}
                <path
                  d="M 42 64 L 58 42 C 68 30, 82 26, 115 25 L 168 25 C 192 26, 208 35, 222 46 L 244 52 C 250 55, 252 62, 248 67 L 36 67 C 34 65, 36 64, 42 64 Z"
                  fill="url(#carBodyGrad)"
                  stroke="#60A5FA"
                  strokeWidth="1.75"
                />
                {/* Janelas estilizadas */}
                <path
                  d="M 72 43 L 86 30 L 132 30 L 132 43 Z M 138 30 L 178 30 L 202 43 L 138 43 Z"
                  fill="#0B0D13"
                  fillOpacity="0.65"
                  stroke="#93C5FD"
                  strokeWidth="1"
                />
                {/* Rodas com aro dourado J. Tosta */}
                <circle cx="78" cy="67" r="13" fill="#0B0D13" stroke="#D4AF37" strokeWidth="2.5" />
                <circle cx="78" cy="67" r="5" fill="#D4AF37" />
                <circle cx="206" cy="67" r="13" fill="#0B0D13" stroke="#D4AF37" strokeWidth="2.5" />
                <circle cx="206" cy="67" r="5" fill="#D4AF37" />
              </svg>
              {/* Pill "< >" no centro do anel 360° idêntico à referência FoCar */}
              <div className="mx-auto -mt-3 w-8 h-4 rounded-full bg-blue-500 text-slate-950 font-black text-[10px] flex items-center justify-center shadow">
                &lt;&gt;
              </div>
            </div>

            {/* Valor Total da OS em Destaque */}
            <div className="z-10 w-full flex items-baseline justify-between mt-2 pt-2 border-t border-white/10">
              <span className="text-[11px] text-slate-400">
                OS {featuredOS.numeroOS} • {featuredOS.origemCliente}
              </span>
              <span className="text-lg font-extrabold text-tosta-gold">
                {formatBRL(featuredTotals.totalOS)}
              </span>
            </div>
          </div>

          {/* GRADE DE 6 BLOCOS DE ESPECIFICAÇÕES ("Key Features" do FoCar adaptado para a OS da Oficina!) */}
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center justify-between">
              <span>Resumo Técnico & Comissões da OS</span>
              <span className="text-tosta-gold">{featuredOS.itens.length} itens lançados</span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="p-3 rounded-xl bg-[#1C2231] border border-[#283147] flex flex-col items-center text-center">
                <Package className="w-4 h-4 text-blue-400 mb-1" />
                <span className="text-[10px] text-slate-400">Peças (90/10)</span>
                <span className="text-xs font-extrabold text-white mt-0.5">
                  {formatBRL(featuredTotals.produtosLiquidos)}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-[#1C2231] border border-[#283147] flex flex-col items-center text-center">
                <Wrench className="w-4 h-4 text-tosta-gold mb-1" />
                <span className="text-[10px] text-slate-400">Mão de Obra</span>
                <span className="text-xs font-extrabold text-white mt-0.5">
                  {formatBRL(featuredTotals.servicosLiquidos)}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-[#1C2231] border border-[#283147] flex flex-col items-center text-center">
                <UserCheck className="w-4 h-4 text-amber-400 mb-1" />
                <span className="text-[10px] text-slate-400">Repasse Mec.</span>
                <span className="text-xs font-extrabold text-amber-300 mt-0.5">
                  {formatBRL(featuredTotals.repasseTotal)}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-[#1C2231] border border-[#283147] flex flex-col items-center text-center">
                <DollarSign className="w-4 h-4 text-emerald-400 mb-1" />
                <span className="text-[10px] text-slate-400">Margem Loja</span>
                <span className="text-xs font-extrabold text-emerald-300 mt-0.5">
                  {formatBRL(featuredTotals.margemLojaTotal)}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-[#1C2231] border border-[#283147] flex flex-col items-center text-center">
                <Gauge className="w-4 h-4 text-purple-400 mb-1" />
                <span className="text-[10px] text-slate-400">Km / Revisão</span>
                <span className="text-xs font-extrabold text-white mt-0.5">
                  {featuredOS.kmAtual ? `${(featuredOS.kmAtual / 1000).toFixed(0)}k km` : 'No Box'}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-[#1C2231] border border-[#283147] flex flex-col items-center text-center">
                <ShieldCheck className="w-4 h-4 text-cyan-400 mb-1" />
                <span className="text-[10px] text-slate-400">Executante</span>
                <span className="text-xs font-extrabold text-white mt-0.5 truncate w-full">
                  {featuredOS.executanteNome.includes('Arthur') ? 'Arthur N.' : 'Rodrigo'}
                </span>
              </div>
            </div>

            <button
              onClick={() => onNavigateTab('os')}
              className="reanim-press mt-3.5 w-full py-2.5 rounded-xl focar-active-pill text-white text-xs font-extrabold flex items-center justify-center gap-2"
            >
              <span>Abrir Pátio de Veículos & Imprimir OS PDF</span>
              <ArrowRight className="w-4 h-4 text-tosta-gold" />
            </button>
          </div>
        </div>
      </div>

      {/* TABELA INFERIOR ESTILO FOCAR ("Top Selling Cars" -> "Top Atendimentos & Ordens de Serviço da Oficina") */}
      <div
        style={{ '--i': 4 } as React.CSSProperties}
        className="reanim-card bg-[#151924] rounded-2xl p-5 border border-[#232A3B]"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-base font-extrabold text-white">
              Atendimentos & Ordens de Serviço Registradas no Pátio
            </h3>
            <p className="text-xs text-slate-400">
              Controle completo de veículos, placas, clientes, divisão Peças vs. Mão de Obra e status de caixa.
            </p>
          </div>
          <button
            onClick={() => onNavigateTab('os')}
            className="reanim-press self-start sm:self-auto px-4 py-2 rounded-xl bg-[#1E2434] hover:bg-[#283046] text-xs font-bold text-tosta-gold border border-tosta-gold/30 transition"
          >
            Ver Todas / Emitir OS
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="text-slate-400 border-b border-[#242C3D]">
                <th className="py-3 px-3 font-semibold">Veículo / Modelo</th>
                <th className="py-3 px-3 font-semibold">OS / Placa</th>
                <th className="py-3 px-3 font-semibold">Cliente</th>
                <th className="py-3 px-3 font-semibold">Data</th>
                <th className="py-3 px-3 font-semibold">Peças / M.O.</th>
                <th className="py-3 px-3 font-semibold text-right">Repasse Mec.</th>
                <th className="py-3 px-3 font-semibold text-right">Total OS</th>
                <th className="py-3 px-3 font-semibold text-center">Status</th>
                <th className="py-3 px-3 font-semibold text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#202738]">
              {ordens.map((os) => {
                const t = calcOSTotals(os);
                return (
                  <tr key={os.id} className="hover:bg-[#1B2131] transition">
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-[#1F273A] border border-[#2E3852] flex items-center justify-center text-tosta-gold font-extrabold text-[10px] shrink-0">
                          AUTO
                        </div>
                        <div>
                          <div className="font-bold text-white">{os.veiculo}</div>
                          <div className="text-[11px] text-slate-400">
                            Exec.: {os.executanteNome.includes('Arthur') ? 'Arthur Nascimento' : 'Rodrigo'}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3 font-mono">
                      <div className="font-bold text-tosta-gold">{os.placa}</div>
                      <div className="text-[10px] text-slate-400">#{os.numeroOS}</div>
                    </td>
                    <td className="py-3 px-3">
                      <div className="font-semibold text-slate-200">{os.cliente}</div>
                      <div className="text-[11px] text-slate-400">{os.telefone}</div>
                    </td>
                    <td className="py-3 px-3 text-slate-300">
                      {os.dataEmissao.split('-').reverse().join('/')}
                    </td>
                    <td className="py-3 px-3 text-slate-300">
                      <div>Peças: {formatBRL(t.produtosLiquidos)}</div>
                      <div className="text-[11px] text-slate-400">M.O.: {formatBRL(t.servicosLiquidos)}</div>
                    </td>
                    <td className="py-3 px-3 text-right font-bold text-amber-300">
                      {formatBRL(t.repasseTotal)}
                    </td>
                    <td className="py-3 px-3 text-right font-extrabold text-white text-sm">
                      {formatBRL(t.totalOS)}
                    </td>
                    <td className="py-3 px-3 text-center">
                      <span
                        className={`px-2.5 py-1 rounded-md text-[11px] font-bold inline-block ${
                          os.statusPagamento === 'Pago no Caixa'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : os.statusPagamento === 'A Receber (Prazo)'
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                            : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        }`}
                      >
                        {os.statusPagamento === 'Pago no Caixa'
                          ? 'Concluído'
                          : os.statusPagamento === 'A Receber (Prazo)'
                          ? 'A Prazo'
                          : 'Em Análise'}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <button
                        onClick={() => onNavigateTab('os')}
                        className="px-2.5 py-1 rounded-lg bg-[#1F273A] hover:bg-blue-600 text-slate-200 hover:text-white font-bold text-xs transition"
                      >
                        Abrir OS
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ATALHOS PARA TODAS AS OPÇÕES EXTRAS DO ECOSSISTEMA J. TOSTA (Para não faltar nada do Drive!) */}
      <div
        style={{ '--i': 5 } as React.CSSProperties}
        className="reanim-card bg-[#151924] rounded-2xl p-5 border border-[#232A3B]"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-base font-extrabold text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-tosta-gold" />
              Módulos Exclusivos J. Tosta (Além do Dashboard FoCar)
            </h3>
            <p className="text-xs text-slate-400">
              Todas as regras financeiras, estoque de 82 SKUs, contrato jurídico de 27 cláusulas e plano de 10 etapas:
            </p>
          </div>
          <div className="text-xs font-bold text-tosta-gold bg-[#1C2232] px-3 py-1.5 rounded-xl border border-tosta-gold/30">
            {steps.filter((s) => s.situacao === 'Concluído').length}/{steps.length} Etapas Estratégicas Concluídas
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            onClick={() => onNavigateTab('estoque')}
            className="reanim-press reanim-hover-lift text-left p-4 rounded-xl bg-[#1A202E] border border-[#283147]"
          >
            <span className="text-[10px] font-extrabold uppercase text-blue-400">82 SKUs • 288 Unidades</span>
            <div className="text-sm font-extrabold text-white mt-1">Estoque ZM, Saldão & JR Pneus</div>
            <p className="text-[11px] text-slate-400 mt-1">
              130 terminais axiais ZM, 45L óleos, 5 combos de Natal, cesta R$ 9.322 e 22 medidas de pneus.
            </p>
          </button>

          <button
            onClick={() => onNavigateTab('financeiro')}
            className="reanim-press reanim-hover-lift text-left p-4 rounded-xl bg-[#1A202E] border border-[#283147]"
          >
            <span className="text-[10px] font-extrabold uppercase text-tosta-gold">Aporte R$ 10k + R$ 3k Caixa</span>
            <div className="text-sm font-extrabold text-white mt-1">Caixa, Metas Gustavo & Joeliton</div>
            <p className="text-[11px] text-slate-400 mt-1">
              Separação Realizado vs Projetado, dívida R$ 1.450, retiradas R$ 2.500 e imóvel São Cristóvão.
            </p>
          </button>

          <button
            onClick={() => onNavigateTab('socorro')}
            className="reanim-press reanim-hover-lift text-left p-4 rounded-xl bg-[#1A202E] border border-[#283147]"
          >
            <span className="text-[10px] font-extrabold uppercase text-emerald-400">App J. Tosta Driver</span>
            <div className="text-sm font-extrabold text-white mt-1">Socorro BA-099 & Ratos da Pista</div>
            <p className="text-[11px] text-slate-400 mt-1">
              Simulador mobile com GPS e Pix, Seguro Oficina R$ 49,90/mês e clube de motoristas de app.
            </p>
          </button>

          <button
            onClick={() => onNavigateTab('equipe')}
            className="reanim-press reanim-hover-lift text-left p-4 rounded-xl bg-[#1A202E] border border-[#283147]"
          >
            <span className="text-[10px] font-extrabold uppercase text-purple-400">Jurídico & Google Drive</span>
            <div className="text-sm font-extrabold text-white mt-1">Contrato 27 Cláusulas & 16 Fornec.</div>
            <p className="text-[11px] text-slate-400 mt-1">
              Repasses Arthur e Rodrigo, impressão do Contrato sem vínculo CLT e links das pastas 00–12.
            </p>
          </button>
        </div>

        {/* Checklist Rápido das 10 Etapas de Implantação */}
        <div className="mt-5 pt-4 border-t border-[#232A3B]">
          <div className="text-xs font-extrabold text-slate-300 mb-2.5 flex items-center justify-between">
            <span>Progresso das 4 Fases de Implementação (Clique para alternar status):</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-2">
            {steps.map((s) => (
              <button
                key={s.id}
                onClick={() => onToggleStep(s.id)}
                className="reanim-press text-left p-2.5 rounded-xl bg-[#10141E] border border-[#232A3B] hover:border-tosta-gold/50 flex flex-col justify-between gap-2"
              >
                <div className="text-[11px] font-bold text-slate-200 leading-tight">{s.etapa}</div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-slate-400">{s.prazo}</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                      s.situacao === 'Concluído'
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : s.situacao === 'Em andamento'
                        ? 'bg-amber-500/20 text-amber-300'
                        : 'bg-slate-700 text-slate-300'
                    }`}
                  >
                    {s.situacao}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
