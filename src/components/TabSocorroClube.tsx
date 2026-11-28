import React, { useState } from 'react';
import {
  Truck,
  MapPin,
  Smartphone,
  Shield,
  Zap,
  Users,
  Award,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
  Plus,
  Wrench,
  QrCode,
  Navigation
} from 'lucide-react';
import {
  RescueCall,
  ClubMember,
  OrdemServico
} from '../types';
import { formatBRL } from '../utils/calculations';

interface Props {
  rescueCalls: RescueCall[];
  clubMembers: ClubMember[];
  onAddRescueCall: (novo: RescueCall) => void;
  onUpdateRescueStatus: (id: string, novoStatus: RescueCall['status']) => void;
  onConvertRescueToOS: (call: RescueCall) => void;
  onAddClubMember: (novo: ClubMember) => void;
  onAddIndicationCredit: (memberId: string) => void;
}

export const TabSocorroClube: React.FC<Props> = ({
  rescueCalls,
  clubMembers,
  onAddRescueCall,
  onUpdateRescueStatus,
  onConvertRescueToOS,
  onAddClubMember,
  onAddIndicationCredit
}) => {
  const [subTab, setSubTab] = useState<'despacho' | 'clubes' | 'app_driver'>('despacho');

  // Estado do Simulador Mobile J. Tosta Driver (SOS Pista)
  const [simNome, setSimNome] = useState('Rafael Souza');
  const [simTel, setSimTel] = useState('(71) 99654-1209');
  const [simCarro, setSimCarro] = useState('Fiat Argo Drive 1.0');
  const [simPlaca, setSimPlaca] = useState('RGD8K44');
  const [simLocal, setSimLocal] = useState('BA-099 (Estrada do Coco) - Em frente ao Outlet Premium / Abrantes');
  const [simPerfil, setSimPerfil] = useState<RescueCall['perfilCliente']>('Avulso (Transeunte BA-099)');
  const [simPane, setSimPane] = useState<RescueCall['tipoPane']>('Bateria Arriada (Booster / Troca)');
  const [simIncluirPeca, setSimIncluirPeca] = useState<boolean>(true);
  const [simDisparado, setSimDisparado] = useState<boolean>(false);

  // Estado para novo membro do Clube / Motorista App
  const [novoMembroNome, setNovoMembroNome] = useState('');
  const [novoMembroTel, setNovoMembroTel] = useState('(71) 9');
  const [novoMembroCarro, setNovoMembroCarro] = useState('');
  const [novoMembroPlaca, setNovoMembroPlaca] = useState('');
  const [novoMembroTipo, setNovoMembroTipo] = useState<ClubMember['tipoClube']>('Clube Ratos da Pista (Motorista App)');
  const [novoMembroCondApp, setNovoMembroCondApp] = useState('Uber / 99 / InDrive');

  // Cálculo automático do orçamento instantâneo no App J. Tosta Driver
  const calcSimulacao = () => {
    const isIsentoTaxa =
      simPerfil === 'Membro Clube Ratos da Pista (App)' ||
      simPerfil === 'Assinante Seguro Oficina (R$ 49,90)';
    const taxaDeslocamento = isIsentoTaxa ? 0 : 135.0;

    let pecaNome = 'Somente Socorro / Diagnóstico Local';
    let valorPeca = 0;
    let custoPeca = 0;

    if (simIncluirPeca) {
      if (simPane === 'Bateria Arriada (Booster / Troca)') {
        pecaNome = 'Bateria Cral D12 50Ah (Base de Troca)';
        valorPeca = 369.0;
        custoPeca = 220.0;
      } else if (simPane === 'Pneu Furado / Rasgado') {
        pecaNome = 'Pneu Aplus 175/65 R14 Novo';
        valorPeca = 386.0;
        custoPeca = 269.9;
      } else if (simPane === 'Superaquecimento (Arrefecimento)') {
        pecaNome = 'Kit Emergência Paraflu + 2x Água Desmineralizada';
        valorPeca = 73.0;
        custoPeca = 33.0;
      } else {
        pecaNome = 'Remoção Guincho Parceiro p/ Av. Tiradentes';
        valorPeca = isIsentoTaxa ? 110.0 : 180.0;
        custoPeca = 110.0;
      }
    }

    return {
      taxaDeslocamento,
      pecaNome,
      valorPeca,
      custoPeca,
      totalPix: taxaDeslocamento + valorPeca
    };
  };

  const simOrcamento = calcSimulacao();

  const handleDispararSOS = () => {
    const isGuincho = simPane === 'Pane Mecânica Grave (Guincho)';
    const novoChamado: RescueCall = {
      id: `SOS-2026-00${rescueCalls.length + 1}`,
      dataHora: 'Agora (Tempo Real GPS)',
      cliente: simNome,
      telefone: simTel,
      veiculo: simCarro,
      placa: simPlaca.toUpperCase(),
      localizacao: simLocal,
      coordenadas: '-12.8345, -38.2712',
      tipoPane: simPane,
      frente: isGuincho
        ? 'Frente B - Remoção / Guincho Parceiro'
        : 'Frente A - Socorro de Pista (Mecânico Volante)',
      perfilCliente: simPerfil,
      taxaDeslocamento: simOrcamento.taxaDeslocamento,
      repasseMecanicoPista: isGuincho ? 0 : 40.0,
      custoGuinchoTerceiro: isGuincho ? 120.0 : 0,
      pecaVendida: simOrcamento.pecaNome,
      valorPeca: simOrcamento.valorPeca,
      custoPeca: simOrcamento.custoPeca,
      mecanicoDesignado: 'Arthur Nascimento',
      status: 'Chamado Aberto (GPS)',
      pixConfirmado: true
    };
    onAddRescueCall(novoChamado);
    setSimDisparado(true);
    setTimeout(() => {
      setSimDisparado(false);
      setSubTab('despacho');
    }, 1400);
  };

  const handleCreateClubMember = () => {
    if (!novoMembroNome.trim() || !novoMembroCarro.trim()) return;
    const isSeguro = novoMembroTipo === 'Seguro Oficina (Morador / Condomínio)';
    const novo: ClubMember = {
      id: `CLB-0${clubMembers.length + 1}`,
      nome: novoMembroNome,
      telefone: novoMembroTel,
      veiculo: novoMembroCarro,
      placa: novoMembroPlaca.toUpperCase() || 'A CONFIRMAR',
      tipoClube: novoMembroTipo,
      condominioOuApp: novoMembroCondApp,
      mensalidade: isSeguro ? 49.90 : 0,
      kmAtual: 95000,
      ultimoServico: '26/11/2026',
      indicacoesRealizadas: 0,
      creditoIndicacao: 0,
      status: 'Ativo (Em dia)'
    };
    onAddClubMember(novo);
    setNovoMembroNome('');
    setNovoMembroCarro('');
    setNovoMembroPlaca('');
  };

  const assinantesPagos = clubMembers.filter(
    (m) => m.tipoClube === 'Seguro Oficina (Morador / Condomínio)'
  );
  const motoristasApp = clubMembers.filter(
    (m) => m.tipoClube === 'Clube Ratos da Pista (Motorista App)'
  );

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded bg-tosta-navy text-tosta-gold">
            ETAPA 5 • SOCORRO DE PISTA (BA-099), SEGURO OFICINA & CLUBE RATOS DA PISTA
          </span>
          <h2 className="text-xl font-extrabold text-tosta-navy mt-1">
            Ecossistema de Resgate Itinerante & Fidelização de Motoristas
          </h2>
          <p className="text-xs text-slate-500">
            Frente A (Mecânico Volante R$ 40/chamado + Peça) • Frente B (Guincho Parceiro p/ Av. Tiradentes) • Frente C (Assinatura R$ 49,90/mês e Clube Ratos da Pista).
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSubTab('despacho')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition ${
              subTab === 'despacho'
                ? 'bg-tosta-navy text-tosta-gold shadow'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Truck className="w-4 h-4" />
            Painel de Despacho ({rescueCalls.length} Chamados)
          </button>
          <button
            onClick={() => setSubTab('clubes')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition ${
              subTab === 'clubes'
                ? 'bg-tosta-navy text-tosta-gold shadow'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Shield className="w-4 h-4" />
            Seguro Oficina & Clube Ratos da Pista
          </button>
          <button
            onClick={() => setSubTab('app_driver')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold transition ${
              subTab === 'app_driver'
                ? 'bg-tosta-gold text-tosta-navy shadow-md'
                : 'bg-amber-100 text-amber-900 hover:bg-amber-200'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            Simulador Mobile: App J. Tosta Driver (SOS)
          </button>
        </div>
      </div>

      {/* SUB-ABA 1: PAINEL CENTRAL DE DESPACHO DE SOCORRO (OFICINA) */}
      {subTab === 'despacho' && (
        <div className="space-y-6">
          {/* Resumo Financeiro e Operacional do Kit de Pista */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <div className="text-xs font-bold text-slate-500 uppercase">Kit de Resgate Móvel (Setup)</div>
              <div className="text-xl font-extrabold text-tosta-navy mt-1">{formatBRL(1200)}</div>
              <p className="text-[11px] text-slate-600 mt-1">
                Booster Alta Performance (R$ 550) + Macaco Jacaré/Chave Cruz (R$ 250) + EPIs/Cones/Paraflu (R$ 400)
              </p>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <div className="text-xs font-bold text-slate-500 uppercase">Taxa Deslocamento Avulso</div>
              <div className="text-xl font-extrabold text-emerald-700 mt-1">R$ 120 a R$ 150</div>
              <p className="text-[11px] text-slate-600 mt-1">
                Repasse fixo Mecânico Volante: <strong>R$ 40,00/chamado</strong> + Custo moto/apoio (R$ 15–30)
              </p>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <div className="text-xs font-bold text-slate-500 uppercase">Acordo Guincho Terceirizado</div>
              <div className="text-xl font-extrabold text-amber-800 mt-1">R$ 100 a R$ 150</div>
              <p className="text-[11px] text-slate-600 mt-1">
                Remoção direta da BA-099 para a base na Av. Tiradentes (conversão em OS de alto ticket)
              </p>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <div className="text-xs font-bold text-slate-500 uppercase">Receita Recorrente Meta (30 Assin.)</div>
              <div className="text-xl font-extrabold text-purple-700 mt-1">{formatBRL(1497)}/mês</div>
              <p className="text-[11px] text-slate-600 mt-1">
                30 veículos × R$ 49,90/mês (Condomínio Costa das Baleias Parque e entorno)
              </p>
            </div>
          </div>

          {/* Lista de Chamados de Pista em Tempo Real */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-tosta-navy flex items-center gap-2">
                <Navigation className="w-5 h-5 text-tosta-goldDark" />
                Fila de Chamados de Socorro — Estrada do Coco (BA-099) & Vila de Abrantes
              </h3>
              <button
                onClick={() => setSubTab('app_driver')}
                className="text-xs font-bold text-tosta-navy hover:underline flex items-center gap-1"
              >
                Simular novo pedido de socorro no celular do motorista <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {rescueCalls.map((call) => {
              const receitaTotalChamado = call.taxaDeslocamento + call.valorPeca;
              const lucroPeca = Math.max(0, call.valorPeca - call.custoPeca);
              const comissaoPecaMec = lucroPeca * 0.10;
              const repasseTotalMec = call.repasseMecanicoPista + comissaoPecaMec;
              const margemLiquidaLoja =
                receitaTotalChamado - call.custoPeca - repasseTotalMec - call.custoGuinchoTerceiro;

              return (
                <div
                  key={call.id}
                  className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded bg-tosta-navy text-tosta-gold font-mono font-bold text-xs">
                        {call.id} • {call.placa}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-900 font-bold text-xs">
                        {call.perfilCliente}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 font-bold text-xs">
                        {call.tipoPane}
                      </span>
                      <span className="text-xs text-slate-500">{call.dataHora}</span>
                    </div>

                    <h4 className="text-base font-extrabold text-slate-900">
                      {call.veiculo} — {call.cliente} ({call.telefone})
                    </h4>

                    <div className="flex items-center gap-1.5 text-xs text-slate-700 font-medium">
                      <MapPin className="w-4 h-4 text-rose-600 shrink-0" />
                      <span>{call.localizacao}</span>
                      <span className="text-slate-400 font-mono text-[11px]">({call.coordenadas})</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-600">
                      <span>
                        <strong>Frente:</strong> {call.frente}
                      </span>
                      <span>
                        <strong>Mecânico Volante:</strong> {call.mecanicoDesignado}
                      </span>
                      {call.pecaVendida && (
                        <span className="text-tosta-navy font-semibold">
                          <strong>Venda Casada:</strong> {call.pecaVendida} ({formatBRL(call.valorPeca)})
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Bloco Financeiro e Ações do Chamado */}
                  <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-between gap-3 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-200 shrink-0">
                    <div className="grid grid-cols-3 gap-2 text-right bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-xs">
                      <div>
                        <div className="text-[10px] text-slate-500 uppercase">Total Pix</div>
                        <div className="font-extrabold text-slate-900">{formatBRL(receitaTotalChamado)}</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-amber-800 uppercase">Repasse Mec.</div>
                        <div className="font-bold text-amber-800">{formatBRL(repasseTotalMec)}</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-emerald-800 uppercase">Margem Loja</div>
                        <div className="font-extrabold text-emerald-700">{formatBRL(margemLiquidaLoja)}</div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={call.status}
                        onChange={(e) =>
                          onUpdateRescueStatus(call.id, e.target.value as RescueCall['status'])
                        }
                        className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold bg-white"
                      >
                        <option value="Chamado Aberto (GPS)">Chamado Aberto (GPS)</option>
                        <option value="Mecânico em Deslocamento">Mecânico em Deslocamento</option>
                        <option value="Concluído na Pista">Concluído na Pista</option>
                        <option value="Removido p/ Oficina (Convertido em OS)">
                          Removido p/ Oficina (Convertido em OS)
                        </option>
                      </select>

                      <button
                        onClick={() => onConvertRescueToOS(call)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-tosta-navy hover:bg-tosta-navyLight text-tosta-gold text-xs font-bold shadow transition"
                      >
                        <Wrench className="w-3.5 h-3.5" />
                        Gerar OS na Oficina
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUB-ABA 2: CLUBE SEGURO OFICINA (R$ 49,90/MÊS) & CLUBE RATOS DA PISTA (MOTORISTAS DE APP) */}
      {subTab === 'clubes' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Card Plano 1: Seguro Oficina / Moradores Condomínios */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-900 font-extrabold text-xs">
                  FRENTE C • ASSINATURA RECORRENTE (R$ 49,90/MÊS)
                </span>
                <span className="text-xs font-bold text-emerald-700">
                  {assinantesPagos.length} / 30 Assinantes (Meta Inicial)
                </span>
              </div>
              <h3 className="text-base font-extrabold text-tosta-navy">
                Plano "Seguro Oficina / Clube J. Tosta" (Condomínios de Abrantes)
              </h3>
              <p className="text-xs text-slate-600">
                Foco: Moradores do <strong>Condomínio Costa das Baleias Parque</strong> e adjacências. Garante franquia de socorro rápido na pista (bateria/pneu/arrefecimento) e descontos em revisões periódicas na Av. Tiradentes.
              </p>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-tosta-navy h-full rounded-full"
                  style={{ width: `${Math.min(100, (assinantesPagos.length / 30) * 100)}%` }}
                />
              </div>
            </div>

            {/* Card Plano 2: Clube Ratos da Pista (Motoristas de App) */}
            <div className="bg-gradient-to-br from-tosta-navy to-slate-900 p-5 rounded-2xl text-white shadow-md space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-tosta-gold text-tosta-navy font-extrabold text-xs">
                  PARCERIA ESTRATÉGICA • MOTORISTAS DE APP (150–300 KM/DIA)
                </span>
                <span className="text-xs font-bold text-tosta-gold">
                  {motoristasApp.length} Parceiros Ativos
                </span>
              </div>
              <h3 className="text-base font-extrabold text-white">
                Clube "Ratos da Pista" — Uber / 99 / InDrive (Salvador, Lauro e Camaçari)
              </h3>
              <p className="text-xs text-slate-300">
                <strong>Taxa Zero de Deslocamento</strong> em socorro de bateria ou pneu na pista + Tabela especial em óleo/suspensão/alinhamento + Programa <strong>"Indique e Ganhe"</strong> (R$ 40 de crédito a cada colega indicado para serviço pesado!).
              </p>
            </div>
          </div>

          {/* Cadastro Rápido de Novo Assinante ou Motorista de App */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="text-sm font-extrabold text-tosta-navy mb-3 flex items-center gap-2">
              <Plus className="w-4 h-4 text-tosta-goldDark" />
              Onboarding Digital Rápido — Cadastrar Morador Assinante ou Motorista "Rato da Pista"
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-6 gap-2.5 items-end">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Modalidade</label>
                <select
                  value={novoMembroTipo}
                  onChange={(e) => setNovoMembroTipo(e.target.value as ClubMember['tipoClube'])}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold"
                >
                  <option value="Clube Ratos da Pista (Motorista App)">Ratos da Pista (App)</option>
                  <option value="Seguro Oficina (Morador / Condomínio)">Seguro Oficina (R$ 49,90)</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Nome do Motorista</label>
                <input
                  type="text"
                  value={novoMembroNome}
                  onChange={(e) => setNovoMembroNome(e.target.value)}
                  placeholder="Ex: Lucas Uber"
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">WhatsApp</label>
                <input
                  type="text"
                  value={novoMembroTel}
                  onChange={(e) => setNovoMembroTel(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Veículo</label>
                <input
                  type="text"
                  value={novoMembroCarro}
                  onChange={(e) => setNovoMembroCarro(e.target.value)}
                  placeholder="Ex: Onix / HB20 / Kwid"
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Condomínio ou App</label>
                <input
                  type="text"
                  value={novoMembroCondApp}
                  onChange={(e) => setNovoMembroCondApp(e.target.value)}
                  placeholder="Ex: Costa das Baleias / Uber"
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs"
                />
              </div>
              <button
                onClick={handleCreateClubMember}
                className="px-4 py-1.5 rounded-lg bg-tosta-navy text-tosta-gold text-xs font-extrabold h-[34px]"
              >
                Cadastrar Membro
              </button>
            </div>
          </div>

          {/* Tabela de Membros Ativos e Programa Indique e Ganhe */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-tosta-navy text-white">
                  <th className="py-2.5 px-3 font-bold">ID</th>
                  <th className="py-2.5 px-3 font-bold">Modalidade do Clube</th>
                  <th className="py-2.5 px-3 font-bold">Membro & Contato</th>
                  <th className="py-2.5 px-3 font-bold">Veículo / Placa</th>
                  <th className="py-2.5 px-3 font-bold">Condomínio / App</th>
                  <th className="py-2.5 px-3 font-bold text-right">Mensalidade</th>
                  <th className="py-2.5 px-3 font-bold text-center">Indicações ("Indique e Ganhe")</th>
                  <th className="py-2.5 px-3 font-bold text-center">Ação Rápida</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {clubMembers.map((m) => (
                  <tr key={m.id} className="hover:bg-slate-50">
                    <td className="py-2.5 px-3 font-mono font-bold text-tosta-navy">{m.id}</td>
                    <td className="py-2.5 px-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          m.tipoClube.includes('Seguro')
                            ? 'bg-purple-100 text-purple-900'
                            : 'bg-amber-100 text-amber-900'
                        }`}
                      >
                        {m.tipoClube}
                      </span>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-slate-900">{m.nome}</div>
                      <div className="text-[11px] text-slate-500">{m.telefone}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-semibold">{m.veiculo}</div>
                      <div className="font-mono text-[11px] font-bold text-slate-600">{m.placa}</div>
                    </td>
                    <td className="py-2.5 px-3 text-slate-700">{m.condominioOuApp}</td>
                    <td className="py-2.5 px-3 text-right font-bold">
                      {m.mensalidade > 0 ? `${formatBRL(m.mensalidade)}/mês` : 'Isento (Parceiro App)'}
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      <span className="font-extrabold text-emerald-700">
                        {m.indicacoesRealizadas} ind. ({formatBRL(m.creditoIndicacao)} bônus)
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      <button
                        onClick={() => onAddIndicationCredit(m.id)}
                        className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-[11px] transition"
                      >
                        +1 Indicação (+R$ 40)
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUB-ABA 3: SIMULADOR INTERATIVO DO APLICATIVO MOBILE "J. TOSTA DRIVER" (SOS PISTA) */}
      {subTab === 'app_driver' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Explicação à Esquerda */}
          <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <span className="px-2.5 py-1 rounded-full bg-tosta-gold/20 text-tosta-navy font-extrabold text-xs">
              MVP & APP DEDICADO • J. TOSTA DRIVER (ajuda.jtosta.com.br)
            </span>
            <h3 className="text-xl font-extrabold text-tosta-navy">
              Simulador em Tempo Real do App do Motorista ("Uber da Mecânica na BA-099")
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              No segundo prompt estratégico, o Tosta pediu a digitalização do resgate em duas fases:
              <strong> Fase 1 (WebApp Rápido com GPS + Orçamento Instantâneo e Pix)</strong> e
              <strong> Fase 2 (Painel J. Tosta Driver integrado com o Painel Central da Oficina)</strong>.
            </p>
            <div className="space-y-2.5 text-xs text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div className="font-bold text-tosta-navy">Como testar agora mesmo no celular ao lado:</div>
              <div>
                1. Escolha o <strong>Perfil do Motorista</strong> (observe que se ele for <em>Membro Clube Ratos da Pista</em> ou <em>Assinante Seguro Oficina</em>, a taxa de deslocamento de <strong>R$ 135,00 cai automaticamente para R$ 0,00!</strong>).
              </div>
              <div>
                2. Selecione a <strong>Pane na Estrada do Coco</strong> (Bateria Arriada, Pneu Furado, Superaquecimento ou Guincho).
              </div>
              <div>
                3. Clique em <strong>"Confirmar Pix & Acionar Mecânico Volante"</strong> — o chamado entra na mesma hora na fila de despacho da oficina e pode ser convertido em Ordem de Serviço com 1 clique!
              </div>
            </div>
          </div>

          {/* Mockup de Smartphone Interativo à Direita */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-[390px] bg-slate-900 rounded-[36px] p-3 shadow-2xl border-4 border-tosta-gold/60">
              <div className="bg-white rounded-[26px] overflow-hidden">
                {/* Topo do App Mobile */}
                <div className="bg-tosta-navy text-white p-4 flex items-center gap-3">
                  <img
                    src="/logo-jtosta.jpg"
                    alt="J. Tosta"
                    className="w-11 h-11 rounded-full border border-tosta-gold object-cover"
                  />
                  <div>
                    <div className="text-[10px] font-bold text-tosta-gold uppercase tracking-wider">
                      J. TOSTA DRIVER • SOS 24H BA-099
                    </div>
                    <div className="text-sm font-extrabold">Socorro Rápido & Seguro Oficina</div>
                    <div className="text-[10px] text-slate-300">Base: Av. Tiradentes, 23 - Vila de Abrantes</div>
                  </div>
                </div>

                {/* Corpo do App Mobile */}
                <div className="p-4 space-y-3 text-xs">
                  <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-2 text-emerald-900">
                    <MapPin className="w-4 h-4 text-emerald-700 shrink-0" />
                    <div className="flex-1">
                      <div className="text-[10px] font-bold uppercase text-emerald-700">GPS Conectado • BA-099</div>
                      <input
                        type="text"
                        value={simLocal}
                        onChange={(e) => setSimLocal(e.target.value)}
                        className="w-full bg-transparent font-semibold text-xs text-slate-900 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Seu Vínculo com a J. Tosta
                    </label>
                    <select
                      value={simPerfil}
                      onChange={(e) => setSimPerfil(e.target.value as RescueCall['perfilCliente'])}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-slate-50"
                    >
                      <option value="Avulso (Transeunte BA-099)">Transeunte Avulso (Taxa Desloc. R$ 135)</option>
                      <option value="Membro Clube Ratos da Pista (App)">
                        Membro Clube Ratos da Pista (Taxa Desloc. ZERO!)
                      </option>
                      <option value="Assinante Seguro Oficina (R$ 49,90)">
                        Assinante Seguro Oficina R$ 49,90 (Taxa ZERO!)
                      </option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 mb-0.5">Motorista</label>
                      <input
                        type="text"
                        value={simNome}
                        onChange={(e) => setSimNome(e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 mb-0.5">Placa & Carro</label>
                      <input
                        type="text"
                        value={`${simCarro} (${simPlaca})`}
                        onChange={(e) => setSimCarro(e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Qual é a emergência no veículo?
                    </label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {(
                        [
                          'Bateria Arriada (Booster / Troca)',
                          'Pneu Furado / Rasgado',
                          'Superaquecimento (Arrefecimento)',
                          'Pane Mecânica Grave (Guincho)'
                        ] as const
                      ).map((pane) => (
                        <button
                          key={pane}
                          type="button"
                          onClick={() => setSimPane(pane)}
                          className={`p-2 rounded-xl border text-left text-[11px] font-bold transition ${
                            simPane === pane
                              ? 'bg-tosta-navy text-tosta-gold border-tosta-navy shadow'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {pane}
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={simIncluirPeca}
                      onChange={(e) => setSimIncluirPeca(e.target.checked)}
                      className="rounded text-tosta-navy"
                    />
                    <span className="text-[11px] font-semibold text-slate-800">
                      Levar peça de reposição pronta entrega ({simOrcamento.pecaNome})
                    </span>
                  </label>

                  {/* Resumo Instantâneo e Pix */}
                  <div className="p-3 rounded-xl bg-tosta-navy/5 border border-tosta-navy/20 space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span>Taxa Deslocamento & Diagnóstico:</span>
                      <strong className={simOrcamento.taxaDeslocamento === 0 ? 'text-emerald-700' : ''}>
                        {simOrcamento.taxaDeslocamento === 0
                          ? 'GRÁTIS (Membro Clube)'
                          : formatBRL(simOrcamento.taxaDeslocamento)}
                      </strong>
                    </div>
                    <div className="flex justify-between text-[11px]">
                      <span>Peça / Remoção ({simOrcamento.pecaNome}):</span>
                      <strong>{formatBRL(simOrcamento.valorPeca)}</strong>
                    </div>
                    <div className="flex justify-between text-sm font-extrabold text-tosta-navy pt-1 border-t border-slate-300">
                      <span className="flex items-center gap-1">
                        <QrCode className="w-4 h-4" /> Total Pix Instantâneo:
                      </span>
                      <span>{formatBRL(simOrcamento.totalPix)}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleDispararSOS}
                    className="w-full py-3 rounded-xl bg-tosta-navy hover:bg-tosta-navyLight text-tosta-gold font-extrabold text-xs shadow-lg flex items-center justify-center gap-2 transition"
                  >
                    <Zap className="w-4 h-4" />
                    {simDisparado
                      ? 'Chamado Enviado p/ Central J. Tosta!'
                      : 'Confirmar Pix & Acionar Mecânico Volante'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
