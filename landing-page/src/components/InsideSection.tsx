import React, { useState } from 'react';
import {
  Compass,
  Cpu,
  PackageCheck,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';
import type { CategoryId } from '../data/catalog';

interface InsideSectionProps {
  onSelectCategory: (cat: CategoryId) => void;
}

const PILLARS = [
  {
    num: '01',
    short: 'Alinhamento 3D',
    kicker: 'GEOMETRIA E PNEUS',
    title: 'ALINHAMENTO 3D E MONTAGEM CORTESIA',
    copy: 'Rampa dedicada na Av. Tiradentes com pacote fechado de Alinhamento + Balanceamento das 4 rodas por R$ 80,00. Comprou pneu novo na J. Tosta? A montagem sai 100% cortesia na OS.',
    highlight: 'R$ 80,00 o pacote completo 4 rodas',
    metrics: ['4 Blocos de 90 min/dia', 'Pneus Aro 13 ao 18', 'Sem surpresas no caixa'],
    icon: Compass,
    targetCat: 'pneus' as CategoryId
  },
  {
    num: '02',
    short: 'Scanner OBD',
    kicker: 'DIAGNÓSTICO TRANSPARENTE',
    title: 'SCANNER ELETRÔNICO SEM EMPURROTERAPIA',
    copy: 'Cada atendimento começa com diagnóstico honesto na frente do cliente. Você recebe a Ordem de Serviço detalhada separando Peças e Mão de Obra antes de autorizar qualquer reparo.',
    highlight: 'Peças e Mão de Obra 100% transparentes',
    metrics: ['Leitura OBD Computadorizada', 'OS Oficial Impressa/PDF', 'Garantia Técnica Registrada'],
    icon: Cpu,
    targetCat: 'servicos' as CategoryId
  },
  {
    num: '03',
    short: 'Estoque Real',
    kicker: 'PRONTA ENTREGA EM ABRANTES',
    title: 'ESTOQUE FÍSICO COM +280 ITENS NA PRATELEIRA',
    copy: 'Não perca o dia esperando peça chegar de Salvador. Trabalhamos com estoque focado na frota de Camaçari e Lauro de Freitas: óleos Lubrax/Mobil/Shell, filtros Tecfil, Paraflu, baterias Cral e 130+ terminais axiais ZM.',
    highlight: 'Foco total: Gol, Onix, Argo, HB20, Ka, Kwid',
    metrics: ['Óleos 0W20 / 5W30 / 20W50', 'Filtros Tecfil & Wega', '130+ Terminais Axiais ZM'],
    icon: PackageCheck,
    targetCat: 'direcao' as CategoryId
  },
  {
    num: '04',
    short: 'Socorro BA-099',
    kicker: 'ESTRADA DO COCO E RATOS DA PISTA',
    title: 'RESGATE VOLANTE E CLUBE PARA MOTORISTAS APP',
    copy: 'Bateria arriou ou pneu furou na Estrada do Coco? Acione o Socorro Volante J. Tosta pelo WhatsApp. Motoristas Uber/99 cadastrados no Clube Ratos da Pista têm taxa zero de deslocamento.',
    highlight: 'Seguro Oficina R$ 49,90/mês • App Taxa Zero',
    metrics: ['Booster & Troca de Bateria', 'Guincho Parceiro p/ Base', 'Clube Ratos da Pista'],
    icon: ShieldCheck,
    targetCat: 'baterias' as CategoryId
  }
];

export const InsideSection: React.FC<InsideSectionProps> = ({ onSelectCategory }) => {
  const [active, setActive] = useState(0);
  const current = PILLARS[active];
  const Icon = current.icon;

  return (
    <section id="inside" className="bg-tosta-paper text-tosta-ink py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-tosta-royal font-bold">
              POR DENTRO DA J. TOSTA
            </span>
            <h2 className="font-display text-3xl sm:text-5xl text-tosta-ink leading-[0.98] mt-2 uppercase">
              ENGENHARIA DE OFICINA
              <span className="block text-tosta-navy/60">SEM ENROLAÇÃO.</span>
            </h2>
          </div>

          <p className="text-sm text-slate-600 max-w-md leading-relaxed">
            Estruturada para atender moradores de Vila de Abrantes, turistas da Estrada do Coco e motoristas de aplicativo que não podem ficar um dia parados.
          </p>
        </div>

        {/* Interactive 4-Pillar Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Selector Column (NatureBarr vertical icons/steps) */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col gap-2.5 overflow-x-auto pb-2 lg:pb-0">
            {PILLARS.map((p, idx) => {
              const StepIcon = p.icon;
              const isSelected = idx === active;
              return (
                <button
                  key={p.num}
                  type="button"
                  onClick={() => setActive(idx)}
                  className={`jt-press text-left p-4 rounded-2xl border flex items-center gap-3.5 shrink-0 lg:shrink transition-colors duration-200 ${
                    isSelected
                      ? 'bg-tosta-navy text-white border-tosta-navy shadow-xl'
                      : 'bg-white text-slate-700 border-slate-200/90 hover:border-tosta-navy/40'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-tosta-gold text-tosta-obsidian' : 'bg-slate-100 text-tosta-navy'
                    }`}
                  >
                    <StepIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div
                      className={`font-mono text-[10px] tracking-widest uppercase ${
                        isSelected ? 'text-tosta-gold' : 'text-slate-400'
                      }`}
                    >
                      ETAPA {p.num}
                    </div>
                    <div className="font-extrabold text-sm whitespace-nowrap">{p.short}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Editorial Detail Panel */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-sm flex flex-col justify-between relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute right-6 top-4 font-display text-[120px] sm:text-[160px] leading-none text-slate-900/[0.04] select-none pointer-events-none"
            >
              {current.num}
            </div>

            <div className="relative z-10 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tosta-navy/5 border border-tosta-navy/10 font-mono text-[11px] font-bold text-tosta-navy uppercase tracking-wider">
                <Icon className="w-3.5 h-3.5 text-tosta-royal" />
                {current.kicker}
              </div>

              <h3 className="font-display text-2xl sm:text-4xl text-tosta-ink leading-tight max-w-xl">
                {current.title}
              </h3>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                {current.copy}
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {current.metrics.map((m) => (
                  <span
                    key={m}
                    className="px-3.5 py-1.5 rounded-xl bg-tosta-paper border border-slate-200 text-xs font-bold text-tosta-ink"
                  >
                    ✓ {m}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Condição Oficial J. Tosta
                </div>
                <div className="text-base font-extrabold text-tosta-navy mt-0.5">
                  {current.highlight}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectCategory(current.targetCat)}
                className="jt-press inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-tosta-navy hover:bg-tosta-navyLight text-tosta-gold font-extrabold text-xs shadow-lg"
              >
                <span>Ver preços no catálogo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
