import React from 'react';
import {
  Car,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Shield,
  Zap
} from 'lucide-react';
import { JTOSTA_STORE } from '../data/catalog';

function buildDirectWhatsAppUrl(tag: string, title: string, detail: string) {
  const text = [
    `🚗 *J. TOSTA CENTRO AUTOMOTIVO — ATENDIMENTO RÁPIDO*`,
    `🏷️ *TAG:* ${tag} #CATALOGO-SITE`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `📌 *Assunto:* ${title}`,
    `📝 *Detalhe:* ${detail}`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `Pode me atender agora?`
  ].join('\n');
  return `https://wa.me/${JTOSTA_STORE.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const LocationRescueSection: React.FC = () => {
  return (
    <section id="socorro" className="bg-[#0B1220] text-white py-20 px-4 sm:px-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* 3 Special Programs: SOS BA-099, Clube Ratos da Pista, Seguro Oficina */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Card 1: SOS BA-099 */}
          <div className="jt-card-hover rounded-3xl p-6 bg-gradient-to-br from-rose-950/60 to-[#11192B] border border-rose-500/30 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 font-mono text-[10px] font-bold uppercase">
                <Zap className="w-3.5 h-3.5" />
                #SOS-BA099 • EMERGÊNCIA
              </span>
              <h3 className="font-display text-2xl text-white leading-tight">
                ENGUIÇOU NA ESTRADA DO COCO?
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Mecânico volante para bateria arriada (chupeta ou bateria Cral nova no local), troca de pneu furado, superaquecimento ou acionamento de guincho parceiro direto para nossa base em Abrantes.
              </p>
            </div>
            <a
              href={buildDirectWhatsAppUrl(
                '#SOS-BA099',
                'Socorro Emergencial na Pista (BA-099 / Abrantes)',
                'Preciso de socorro rápido na pista. Vou enviar minha localização GPS e o problema do carro.'
              )}
              target="_blank"
              rel="noreferrer"
              className="jt-press w-full py-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg"
            >
              <MessageCircle className="w-4 h-4" />
              Pedir Socorro Agora no WhatsApp
            </a>
          </div>

          {/* Card 2: Clube Ratos da Pista (Motoristas de App) */}
          <div className="jt-card-hover rounded-3xl p-6 bg-gradient-to-br from-[#172544] to-[#0E1626] border border-tosta-gold/40 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tosta-gold/20 text-tosta-gold font-mono text-[10px] font-bold uppercase">
                <Car className="w-3.5 h-3.5" />
                #CLUBE-RATOS-DA-PISTA • UBER / 99
              </span>
              <h3 className="font-display text-2xl text-white leading-tight">
                CLUBE RATOS DA PISTA (APPS)
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Para motoristas de aplicativo de Salvador, Lauro de Freitas e Camaçari: <strong>taxa zero de deslocamento</strong> em socorro de bateria/pneu, prioridade na rampa, tabela especial e <strong>Indique e Ganhe (R$ 40 em bônus)</strong>.
              </p>
            </div>
            <a
              href={buildDirectWhatsAppUrl(
                '#CLUBE-RATOS-DA-PISTA',
                'Cadastro no Clube Ratos da Pista (Motorista de App)',
                'Sou motorista de aplicativo e quero cadastrar meu carro para ter taxa zero no socorro e condições especiais.'
              )}
              target="_blank"
              rel="noreferrer"
              className="jt-press w-full py-3 rounded-2xl bg-tosta-gold hover:bg-tosta-goldLight text-tosta-obsidian font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg"
            >
              <MessageCircle className="w-4 h-4" />
              Entrar no Clube (Grátis)
            </a>
          </div>

          {/* Card 3: Seguro Oficina (Condomínios) */}
          <div className="jt-card-hover rounded-3xl p-6 bg-gradient-to-br from-blue-950/60 to-[#0E1626] border border-blue-500/30 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 font-mono text-[10px] font-bold uppercase">
                <Shield className="w-3.5 h-3.5" />
                #SEGURO-OFICINA • R$ 49,90/MÊS
              </span>
              <h3 className="font-display text-2xl text-white leading-tight">
                CLUBE SEGURO OFICINA J. TOSTA
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Ideal para moradores de condomínios de Vila de Abrantes (Costa das Baleias Parque e região). Por apenas <strong>R$ 49,90/mês</strong> por veículo, conte com franquia de socorros rápidos e descontos em revisões periódicas.
              </p>
            </div>
            <a
              href={buildDirectWhatsAppUrl(
                '#SEGURO-OFICINA',
                'Assinatura Clube Seguro Oficina (R$ 49,90/mês)',
                'Tenho interesse em assinar o Clube Seguro Oficina J. Tosta para meu veículo em Vila de Abrantes.'
              )}
              target="_blank"
              rel="noreferrer"
              className="jt-press w-full py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg"
            >
              <MessageCircle className="w-4 h-4" />
              Quero Assinar por R$ 49,90/mês
            </a>
          </div>
        </div>

        {/* Location & Official Contact Footer Card */}
        <div className="rounded-3xl p-6 sm:p-8 bg-[#101829] border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <img
              src="/logo-jtosta.jpg"
              alt="Oficina J. Tosta"
              className="w-16 h-16 rounded-full border-2 border-tosta-gold object-cover shrink-0"
            />
            <div className="space-y-1">
              <div className="font-display text-lg sm:text-xl text-white">
                {JTOSTA_STORE.fullName}
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-tosta-gold" />
                  {JTOSTA_STORE.address} ({JTOSTA_STORE.cep})
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-tosta-gold" />
                  {JTOSTA_STORE.hours}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400 font-mono">
                <span>CNPJ: {JTOSTA_STORE.cnpj}</span>
                <span className="inline-flex items-center gap-1">
                  <Phone className="w-3 h-3 text-tosta-gold" />
                  WhatsApp: {JTOSTA_STORE.whatsappDisplay} | {JTOSTA_STORE.secondaryPhone}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={JTOSTA_STORE.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="jt-press inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold text-white"
            >
              <MapPin className="w-4 h-4 text-tosta-gold" />
              Abrir no Google Maps
              <ExternalLink className="w-3.5 h-3.5 opacity-70" />
            </a>
            <a
              href={JTOSTA_STORE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="jt-press inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold text-white"
            >
              <Instagram className="w-4 h-4 text-tosta-gold" />
              {JTOSTA_STORE.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
