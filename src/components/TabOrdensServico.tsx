import React, { useState } from 'react';
import {
  Plus,
  Printer,
  Search,
  Wrench,
  Package,
  UserCheck,
  CheckCircle2,
  AlertCircle,
  Trash2,
  Eye,
  X,
  Sparkles,
  Calculator
} from 'lucide-react';
import {
  OrdemServico,
  OSItem,
  InventoryItem,
  PartnerMechanic,
  CommissionRuleId
} from '../types';
import {
  calcOSItem,
  calcOSTotals,
  formatBRL,
  COMMISSION_RULE_LABELS
} from '../utils/calculations';
import {
  JTOSTA_COMPANY_INFO,
  TABELA_REFERENCIA_SERVICOS
} from '../data/jtostaData';

interface Props {
  ordens: OrdemServico[];
  inventory: InventoryItem[];
  partners: PartnerMechanic[];
  onAddOS: (novaOS: OrdemServico) => void;
  onUpdateOS: (osAtualizada: OrdemServico) => void;
}

export const TabOrdensServico: React.FC<Props> = ({
  ordens,
  inventory,
  partners,
  onAddOS,
  onUpdateOS
}) => {
  const [busca, setBusca] = useState('');
  const [selectedOS, setSelectedOS] = useState<OrdemServico>(ordens[0]);
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [showNewModal, setShowNewModal] = useState(false);
  const [viewMode, setViewMode] = useState<'ambos' | 'cards' | 'detalhe'>('ambos');

  // Estado para Nova OS
  const [cliente, setCliente] = useState('');
  const [telefone, setTelefone] = useState('(71) 9');
  const [veiculo, setVeiculo] = useState('');
  const [placa, setPlaca] = useState('');
  const [kmAtual, setKmAtual] = useState<number>(100000);
  const [executanteId, setExecutanteId] = useState<string>(partners[0]?.id || 'MEC-ARTHUR');
  const [origemCliente, setOrigemCliente] = useState<OrdemServico['origemCliente']>('Cliente da Loja');
  const [formaPagamento, setFormaPagamento] = useState<OrdemServico['formaPagamento']>('Pix');
  const [regraPadrao, setRegraPadrao] = useState<CommissionRuleId>('LOJA_30');
  const [observacoes, setObservacoes] = useState('');
  const [novosItens, setNovosItens] = useState<OSItem[]>([]);

  // Campos de item avulso na criação de OS
  const [itemTipo, setItemTipo] = useState<'Produto' | 'Serviço'>('Serviço');
  const [itemDesc, setItemDesc] = useState('');
  const [itemQtd, setItemQtd] = useState(1);
  const [itemPreco, setItemPreco] = useState(80);
  const [itemCusto, setItemCusto] = useState(0);
  const [itemDesconto, setItemDesconto] = useState(0);

  const ordensFiltradas = ordens.filter(
    (o) =>
      o.cliente.toLowerCase().includes(busca.toLowerCase()) ||
      o.placa.toLowerCase().includes(busca.toLowerCase()) ||
      o.veiculo.toLowerCase().includes(busca.toLowerCase()) ||
      o.registroInterno.toLowerCase().includes(busca.toLowerCase()) ||
      o.executanteNome.toLowerCase().includes(busca.toLowerCase())
  );

  const handleOrigemChange = (novaOrigem: OrdemServico['origemCliente']) => {
    setOrigemCliente(novaOrigem);
    if (novaOrigem === 'Indicação do Profissional') {
      setRegraPadrao('INDICACAO_40');
    } else if (novaOrigem === 'Socorro de Pista (BA-099)') {
      setRegraPadrao('PISTA_VOLANTE');
    } else {
      setRegraPadrao('LOJA_30');
    }
  };

  const addQuickService = (srv: typeof TABELA_REFERENCIA_SERVICOS[0], cortesia = false) => {
    const novo: OSItem = {
      id: `ITM-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      tipo: 'Serviço',
      sku: srv.codigo,
      descricao: cortesia ? `${srv.servico} - Cortesia Integral` : srv.servico,
      quantidade: cortesia ? 2 : 1,
      unidade: srv.unidade,
      precoUnitario: srv.valor,
      custoUnitario: 0,
      desconto: cortesia ? srv.valor * 2 : 0,
      cortesia,
      valorConfirmado: 'Confirmado',
      execucao: 'Concluído',
      regraComissao: regraPadrao
    };
    setNovosItens((prev) => [...prev, novo]);
  };

  const addQuickProduct = (inv: InventoryItem) => {
    const novo: OSItem = {
      id: `ITM-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      tipo: 'Produto',
      sku: inv.sku,
      descricao: `${inv.produto} ${inv.marca} (${inv.especificacao})`,
      quantidade: 1,
      unidade: 'un.',
      precoUnitario: inv.precoVendaRef,
      custoUnitario: inv.custoUnitario,
      desconto: 0,
      valorConfirmado: 'Confirmado',
      execucao: 'Concluído',
      regraComissao: regraPadrao
    };
    setNovosItens((prev) => [...prev, novo]);
  };

  const addCustomItem = () => {
    if (!itemDesc.trim()) return;
    const novo: OSItem = {
      id: `ITM-${Date.now()}`,
      tipo: itemTipo,
      descricao: itemDesc,
      quantidade: itemQtd,
      unidade: itemTipo === 'Produto' ? 'un.' : 'serviço',
      precoUnitario: itemPreco,
      custoUnitario: itemTipo === 'Produto' ? itemCusto : 0,
      desconto: itemDesconto,
      valorConfirmado: 'Confirmado',
      execucao: 'Concluído',
      regraComissao: regraPadrao
    };
    setNovosItens((prev) => [...prev, novo]);
    setItemDesc('');
    setItemDesconto(0);
  };

  const handleSaveNewOS = () => {
    if (!cliente.trim() || !veiculo.trim() || novosItens.length === 0) return;
    const mec = partners.find((p) => p.id === executanteId) || partners[0];
    const numSeq = String(ordens.length + 3).padStart(3, '0');
    const hoje = new Date().toISOString().slice(0, 10);

    const nova: OrdemServico = {
      id: `OS-${numSeq}`,
      registroInterno: `REG-${hoje.replace(/-/g, '')}-${numSeq}`,
      numeroOS: `${numSeq}/2026`,
      dataEmissao: hoje,
      dataConclusao: hoje,
      cliente,
      telefone,
      veiculo,
      placa: placa.toUpperCase() || 'A CONFIRMAR',
      kmAtual,
      proximaTrocaKm: kmAtual + 10000,
      executanteId: mec.id,
      executanteNome: mec.nomeEmpresarial,
      executanteCnpj: mec.cnpj,
      origemCliente,
      formaPagamento,
      statusPagamento: formaPagamento === 'A Prazo' ? 'A Receber (Prazo)' : 'Pago no Caixa',
      valorPago: 0,
      observacoes,
      itens: novosItens
    };

    const totais = calcOSTotals(nova);
    if (formaPagamento !== 'A Prazo') {
      nova.valorPago = totais.totalOS;
    }

    onAddOS(nova);
    setSelectedOS(nova);
    setShowNewModal(false);
    setCliente('');
    setVeiculo('');
    setPlaca('');
    setNovosItens([]);
  };

  const handleChangeRuleOnSelectedOS = (itemId: string, newRule: CommissionRuleId) => {
    const updated: OrdemServico = {
      ...selectedOS,
      itens: selectedOS.itens.map((it) =>
        it.id === itemId ? { ...it, regraComissao: newRule } : it
      )
    };
    setSelectedOS(updated);
    onUpdateOS(updated);
  };

  const selectedTotals = calcOSTotals(selectedOS);

  return (
    <div className="space-y-6">
      {/* Cabeçalho e Barra de Ações */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded bg-tosta-navy text-tosta-gold">
            ETAPA 2 • ORDENS DE SERVIÇO & REPASSES
          </span>
          <h2 className="text-xl font-extrabold text-tosta-navy mt-1">
            Central de Ordens de Serviço (OS) & Motor de Comissionamento Híbrido
          </h2>
          <p className="text-xs text-slate-500">
            Separação obrigatória Peças (90% Loja / 10% Profissional sobre lucro) vs. Mão de Obra (30% Cliente Loja / 40% Indicado / 45% Contrato / 50% ou 65% Arthur).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Buscar placa, cliente, carro..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              className="pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs w-52 focus:outline-none focus:border-tosta-navy"
            />
          </div>
          <div className="inline-flex rounded-xl bg-[#0E1118] p-1 border border-[#252D40]">
            {(
              [
                { id: 'ambos', label: 'Cards + Detalhe' },
                { id: 'cards', label: 'Pátio Cards' },
                { id: 'detalhe', label: 'Lista & Comissões' }
              ] as const
            ).map((v) => (
              <button
                key={v.id}
                onClick={() => setViewMode(v.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                  viewMode === v.id
                    ? 'focar-active-pill text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowPrintModal(true)}
            className="reanim-press inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-tosta-navy text-xs font-bold border border-slate-300 transition"
          >
            <Printer className="w-4 h-4 text-tosta-gold" />
            OS Oficial PDF (2 Págs)
          </button>
          <button
            onClick={() => setShowNewModal(true)}
            className="reanim-press inline-flex items-center gap-2 px-4 py-2 rounded-xl focar-active-pill text-white text-xs font-extrabold shadow transition"
          >
            <Plus className="w-4 h-4 text-tosta-gold" />
            + Nova OS
          </button>
        </div>
      </div>

      {/* GRADE DE CARDS DE VEÍCULOS NO PÁTIO (Clonado do "Car Listings" das Fotos 3 e 5 do FoCar!) */}
      {(viewMode === 'ambos' || viewMode === 'cards') && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {ordensFiltradas.map((os, idx) => {
            const t = calcOSTotals(os);
            const isSelected = os.id === selectedOS.id;
            return (
              <div
                key={os.id}
                style={{ '--i': idx } as React.CSSProperties}
                onClick={() => setSelectedOS(os)}
                className={`reanim-card reanim-hover-lift cursor-pointer rounded-2xl p-5 bg-[#151924] border transition ${
                  isSelected
                    ? 'border-tosta-gold shadow-lg ring-1 ring-tosta-gold/40'
                    : 'border-[#232A3B]'
                }`}
              >
                {/* Topo do Card: Logo + Nome do Carro + Link View Details */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/logo-jtosta.jpg"
                      alt="J. Tosta"
                      className="w-9 h-9 rounded-full border border-tosta-gold object-cover shrink-0"
                    />
                    <div>
                      <h3 className="text-sm font-extrabold text-white leading-tight">
                        {os.veiculo}
                      </h3>
                      <span className="text-[11px] text-slate-400">
                        {os.cliente} • <strong className="text-tosta-gold font-mono">{os.placa}</strong>
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedOS(os);
                      setShowPrintModal(true);
                    }}
                    className="text-xs font-bold text-blue-400 hover:text-tosta-gold underline underline-offset-4 shrink-0"
                  >
                    Ver OS PDF
                  </button>
                </div>

                {/* Meio do Card: Valor Total à Esquerda + Silhueta com Anel 360° à Direita */}
                <div className="my-4 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] text-slate-400">Valor Total da OS</div>
                    <div className="text-2xl font-extrabold text-white mt-0.5">
                      {formatBRL(t.totalOS)}
                    </div>
                    <div className="text-[10px] font-mono text-tosta-gold mt-0.5">
                      #{os.numeroOS} • {os.dataEmissao.split('-').reverse().join('/')}
                    </div>
                  </div>

                  {/* Mini Palco 360° Vetorial */}
                  <div className="w-36 flex flex-col items-center">
                    <svg viewBox="0 0 180 65" className="w-full h-14 overflow-visible">
                      <ellipse
                        cx="90"
                        cy="50"
                        rx="78"
                        ry="10"
                        fill="none"
                        stroke="#3B82F6"
                        strokeWidth="1.5"
                        strokeOpacity="0.6"
                      />
                      <path
                        d="M 28 42 L 42 25 C 50 18, 62 15, 84 15 L 116 15 C 132 16, 142 22, 152 30 L 164 34 C 168 36, 168 42, 164 44 L 24 44 Z"
                        fill="#1E3A8A"
                        fillOpacity="0.45"
                        stroke="#60A5FA"
                        strokeWidth="1.5"
                      />
                      <circle cx="52" cy="44" r="8.5" fill="#0B0D13" stroke="#D4AF37" strokeWidth="2" />
                      <circle cx="136" cy="44" r="8.5" fill="#0B0D13" stroke="#D4AF37" strokeWidth="2" />
                    </svg>
                    <span className="-mt-2 px-2 py-0.2 rounded-full bg-blue-500 text-slate-950 font-black text-[9px]">
                      &lt;&gt;
                    </span>
                  </div>
                </div>

                {/* Base do Card: 6 Mini-Cards de Especificações (Exatamente como os 6 blocos da Foto 5!) */}
                <div className="grid grid-cols-3 gap-2 pt-1">
                  <div className="px-2.5 py-2 rounded-xl bg-[#1C2232] border border-[#283147] flex items-center gap-1.5">
                    <Package className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <div className="truncate">
                      <div className="text-[9px] text-slate-400">Peças</div>
                      <div className="text-[11px] font-bold text-white truncate">
                        {formatBRL(t.produtosLiquidos)}
                      </div>
                    </div>
                  </div>

                  <div className="px-2.5 py-2 rounded-xl bg-[#1C2232] border border-[#283147] flex items-center gap-1.5">
                    <Wrench className="w-3.5 h-3.5 text-tosta-gold shrink-0" />
                    <div className="truncate">
                      <div className="text-[9px] text-slate-400">Serviços</div>
                      <div className="text-[11px] font-bold text-white truncate">
                        {formatBRL(t.servicosLiquidos)}
                      </div>
                    </div>
                  </div>

                  <div className="px-2.5 py-2 rounded-xl bg-[#1C2232] border border-[#283147] flex items-center gap-1.5">
                    <UserCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <div className="truncate">
                      <div className="text-[9px] text-slate-400">Comissão</div>
                      <div className="text-[11px] font-bold text-amber-300 truncate">
                        {formatBRL(t.repasseTotal)}
                      </div>
                    </div>
                  </div>

                  <div className="px-2.5 py-2 rounded-xl bg-[#1C2232] border border-[#283147] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <div className="truncate">
                      <div className="text-[9px] text-slate-400">Loja</div>
                      <div className="text-[11px] font-bold text-emerald-300 truncate">
                        {formatBRL(t.margemLojaTotal)}
                      </div>
                    </div>
                  </div>

                  <div className="px-2.5 py-2 rounded-xl bg-[#1C2232] border border-[#283147] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                    <div className="truncate">
                      <div className="text-[9px] text-slate-400">Mecânico</div>
                      <div className="text-[11px] font-bold text-white truncate">
                        {os.executanteNome.includes('Arthur') ? 'Arthur' : 'Rodrigo'}
                      </div>
                    </div>
                  </div>

                  <div className="px-2.5 py-2 rounded-xl bg-[#1C2232] border border-[#283147] flex items-center gap-1.5">
                    <Calculator className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <div className="truncate">
                      <div className="text-[9px] text-slate-400">Status</div>
                      <div className="text-[11px] font-bold text-white truncate">
                        {os.formaPagamento}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Layout Principal: Lista de OS à esquerda + Detalhamento e Motor de Comissão à direita */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Coluna Esquerda: Lista de OS */}
        <div className="lg:col-span-4 space-y-3">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider px-1">
            Ordens Registradas ({ordensFiltradas.length})
          </div>
          {ordensFiltradas.map((os) => {
            const t = calcOSTotals(os);
            const isSelected = os.id === selectedOS.id;
            return (
              <button
                key={os.id}
                onClick={() => setSelectedOS(os)}
                className={`w-full text-left p-4 rounded-2xl border transition ${
                  isSelected
                    ? 'bg-tosta-navy text-white border-tosta-gold shadow-lg'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-tosta-navy/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded ${
                      isSelected ? 'bg-tosta-gold text-tosta-navy' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {os.placa} • {os.registroInterno}
                  </span>
                  <span className={`text-xs font-semibold ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                    {os.dataEmissao}
                  </span>
                </div>
                <div className="font-bold text-sm mt-2">{os.veiculo}</div>
                <div className={`text-xs ${isSelected ? 'text-slate-300' : 'text-slate-600'}`}>
                  Cliente: <strong>{os.cliente}</strong>
                </div>
                <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-xs">
                  <div>
                    <span className={isSelected ? 'text-slate-300' : 'text-slate-500'}>Total OS: </span>
                    <strong className={`text-sm ${isSelected ? 'text-tosta-gold' : 'text-tosta-navy'}`}>
                      {formatBRL(t.totalOS)}
                    </strong>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      os.statusPagamento === 'Pago no Caixa'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-400/30'
                    }`}
                  >
                    {os.statusPagamento}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Coluna Direita: Detalhamento da OS Selecionada & Cálculo de Repasse por Item */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-tosta-navy text-tosta-gold text-xs font-bold font-mono">
                    {selectedOS.registroInterno}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-800 text-xs font-bold">
                    Placa: {selectedOS.placa}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-800 text-xs font-semibold">
                    Origem: {selectedOS.origemCliente}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 mt-1.5">
                  {selectedOS.veiculo} — {selectedOS.cliente}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Contato: {selectedOS.telefone} • Executante: <strong>{selectedOS.executanteNome}</strong> ({selectedOS.executanteCnpj})
                  {selectedOS.kmAtual ? ` • Km: ${selectedOS.kmAtual.toLocaleString('pt-BR')} km (Próx. troca: ${selectedOS.proximaTrocaKm?.toLocaleString('pt-BR')} km)` : ''}
                </p>
              </div>

              <button
                onClick={() => setShowPrintModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-tosta-gold hover:bg-tosta-goldLight text-tosta-navy text-xs font-extrabold shadow shrink-0 transition"
              >
                <Eye className="w-4 h-4" />
                Abrir Documento Oficial PDF
              </button>
            </div>

            {/* Cards de Divisão Financeira da OS (Peças vs Serviços vs Repasse Profissional vs Margem Loja) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-4">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[11px] font-bold text-slate-500 uppercase">Peças Líquidas</div>
                <div className="text-lg font-extrabold text-slate-900 mt-0.5">
                  {formatBRL(selectedTotals.produtosLiquidos)}
                </div>
                <div className="text-[11px] text-slate-500">
                  Custo est.: {formatBRL(selectedTotals.custoProdutos)}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[11px] font-bold text-slate-500 uppercase">Mão de Obra Líquida</div>
                <div className="text-lg font-extrabold text-slate-900 mt-0.5">
                  {formatBRL(selectedTotals.servicosLiquidos)}
                </div>
                <div className="text-[11px] text-amber-700">
                  Cortesias/Desc: {formatBRL(selectedTotals.descontoServicos)}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200">
                <div className="text-[11px] font-bold text-amber-900 uppercase">Repasse Profissional</div>
                <div className="text-lg font-extrabold text-amber-800 mt-0.5">
                  {formatBRL(selectedTotals.repasseTotal)}
                </div>
                <div className="text-[11px] text-amber-700">
                  M.O.: {formatBRL(selectedTotals.repasseServicos)} | Peças (10%): {formatBRL(selectedTotals.repasseProdutos)}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200">
                <div className="text-[11px] font-bold text-emerald-900 uppercase">Margem Retida Loja</div>
                <div className="text-lg font-extrabold text-emerald-800 mt-0.5">
                  {formatBRL(selectedTotals.margemLojaTotal)}
                </div>
                <div className="text-[11px] text-emerald-700">
                  Total OS: {formatBRL(selectedTotals.totalOS)}
                </div>
              </div>
            </div>

            {/* Tabela de Itens da OS com Seletor de Regra de Comissão por Linha */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-tosta-navy text-white">
                    <th className="py-2.5 px-3 font-bold rounded-tl-lg">Tipo</th>
                    <th className="py-2.5 px-3 font-bold">Descrição do Item / Serviço</th>
                    <th className="py-2.5 px-2 font-bold text-center">Qtd</th>
                    <th className="py-2.5 px-2 font-bold text-right">Bruto</th>
                    <th className="py-2.5 px-2 font-bold text-right">Desc/Cort.</th>
                    <th className="py-2.5 px-2 font-bold text-right">Líquido</th>
                    <th className="py-2.5 px-3 font-bold">Regra de Repasse</th>
                    <th className="py-2.5 px-2 font-bold text-right">Repasse Prof.</th>
                    <th className="py-2.5 px-3 font-bold text-right rounded-tr-lg">Margem Loja</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {selectedOS.itens.map((item) => {
                    const c = calcOSItem(item);
                    return (
                      <tr key={item.id} className="hover:bg-slate-50">
                        <td className="py-2.5 px-3">
                          <span
                            className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                              item.tipo === 'Produto'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-purple-100 text-purple-800'
                            }`}
                          >
                            {item.tipo}
                          </span>
                        </td>
                        <td className="py-2.5 px-3">
                          <div className="font-semibold text-slate-900">{item.descricao}</div>
                          <div className="text-[10px] text-slate-500 flex items-center gap-2">
                            <span>{item.valorConfirmado}</span>
                            {item.tipo === 'Produto' && (
                              <span>• Custo un.: {formatBRL(item.custoUnitario)} (Lucro: {formatBRL(c.lucroBrutoItem)})</span>
                            )}
                          </div>
                        </td>
                        <td className="py-2.5 px-2 text-center font-medium">
                          {item.quantidade} {item.unidade}
                        </td>
                        <td className="py-2.5 px-2 text-right">{formatBRL(c.bruto)}</td>
                        <td className="py-2.5 px-2 text-right text-rose-600">
                          {item.desconto > 0 ? `-${formatBRL(item.desconto)}` : '—'}
                        </td>
                        <td className="py-2.5 px-2 text-right font-bold text-slate-900">
                          {formatBRL(c.liquido)}
                        </td>
                        <td className="py-2.5 px-3">
                          {item.tipo === 'Produto' ? (
                            <span className="text-[11px] font-semibold text-blue-800 bg-blue-50 px-2 py-1 rounded border border-blue-200 inline-block">
                              Regra 90/10 (10% do Lucro)
                            </span>
                          ) : (
                            <select
                              value={item.regraComissao}
                              onChange={(e) =>
                                handleChangeRuleOnSelectedOS(item.id, e.target.value as CommissionRuleId)
                              }
                              className="text-[11px] font-semibold bg-slate-100 border border-slate-300 rounded-lg px-2 py-1 text-slate-800 focus:outline-none focus:border-tosta-navy"
                            >
                              <option value="LOJA_30">Cliente Loja (30% Prof / 70% Loja)</option>
                              <option value="INDICACAO_40">Cliente Indicado (40% Prof / 60% Loja)</option>
                              <option value="CONTRATO_45">Contrato Cláus. 7 (45% Prof / 55% Loja)</option>
                              <option value="ARTHUR_INICIAL_50">Arthur Inicial (50% Prof / 50% Loja)</option>
                              <option value="ARTHUR_INDIC_65">Arthur Indicação (65% Prof / 35% Loja)</option>
                              <option value="PISTA_VOLANTE">Socorro de Pista (R$ 40 fixo)</option>
                            </select>
                          )}
                        </td>
                        <td className="py-2.5 px-2 text-right font-bold text-amber-800">
                          {formatBRL(c.repasseProfissional)}
                        </td>
                        <td className="py-2.5 px-3 text-right font-bold text-emerald-700">
                          {formatBRL(c.margemRetidaLoja)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {selectedOS.observacoes && (
              <div className="mt-4 p-3 rounded-xl bg-amber-50/60 border border-amber-200 text-xs text-amber-900">
                <strong>Observações Internas / Regra de Cortesia:</strong> {selectedOS.observacoes}
              </div>
            )}
          </div>

          {/* Tabela de Referência Interna de Preços (da pasta 06 do Drive) */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <h4 className="text-sm font-bold text-tosta-navy flex items-center gap-2 mb-3">
              <Calculator className="w-4 h-4 text-tosta-goldDark" />
              Tabela de Referências Internas de Serviços — J. Tosta (Padronização de Balcão)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
              {TABELA_REFERENCIA_SERVICOS.map((srv) => (
                <div
                  key={srv.codigo}
                  className="p-2.5 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <div className="font-bold text-slate-800">{srv.servico}</div>
                    <div className="text-[10px] text-slate-500">
                      Unid: {srv.unidade} • Tempo: {srv.tempoMedio}
                    </div>
                  </div>
                  <div className="font-extrabold text-tosta-navy shrink-0">
                    {formatBRL(srv.valor)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modal: Nova Ordem de Serviço */}
      {showNewModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-4xl w-full p-6 shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div>
                <h3 className="text-lg font-extrabold text-tosta-navy">
                  Emitir Nova Ordem de Serviço — J. Tosta Centro Automotivo
                </h3>
                <p className="text-xs text-slate-500">
                  Adicione peças do estoque ou serviços tabelados. O sistema separa peças e mão de obra automaticamente.
                </p>
              </div>
              <button
                onClick={() => setShowNewModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nome do Cliente *</label>
                <input
                  type="text"
                  value={cliente}
                  onChange={(e) => setCliente(e.target.value)}
                  placeholder="Ex: João da Silva"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Telefone / WhatsApp</label>
                <input
                  type="text"
                  value={telefone}
                  onChange={(e) => setTelefone(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Veículo / Ano / Motor *</label>
                <input
                  type="text"
                  value={veiculo}
                  onChange={(e) => setVeiculo(e.target.value)}
                  placeholder="Ex: Chevrolet Onix 2019 1.0"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Placa (Mercosul/Antiga)</label>
                <input
                  type="text"
                  value={placa}
                  onChange={(e) => setPlaca(e.target.value.toUpperCase())}
                  placeholder="Ex: RGD4E31"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono uppercase"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Km Atual (Próx. troca +10.000 km)</label>
                <input
                  type="number"
                  value={kmAtual}
                  onChange={(e) => setKmAtual(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Forma de Pagamento</label>
                <select
                  value={formaPagamento}
                  onChange={(e) => setFormaPagamento(e.target.value as OrdemServico['formaPagamento'])}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                >
                  <option value="Pix">Pix</option>
                  <option value="Cartão">Cartão</option>
                  <option value="Dinheiro">Dinheiro</option>
                  <option value="A Prazo">A Prazo (Clientes a Prazo)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Profissional Executante</label>
                <select
                  value={executanteId}
                  onChange={(e) => setExecutanteId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                >
                  {partners.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.nomeCurto} ({p.cnpj})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Origem do Cliente (Gatilho Comissão)</label>
                <select
                  value={origemCliente}
                  onChange={(e) => handleOrigemChange(e.target.value as OrdemServico['origemCliente'])}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold"
                >
                  <option value="Cliente da Loja">Cliente da Loja (30% M.O.)</option>
                  <option value="Indicação do Profissional">Indicação do Profissional (40% M.O.)</option>
                  <option value="Socorro de Pista (BA-099)">Socorro de Pista BA-099 (R$ 40 fixo)</option>
                  <option value="Clube Ratos da Pista (App)">Clube Ratos da Pista (Motorista App)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Regra de Repasse Aplicada</label>
                <select
                  value={regraPadrao}
                  onChange={(e) => setRegraPadrao(e.target.value as CommissionRuleId)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                >
                  <option value="LOJA_30">30% Profissional / 70% Loja</option>
                  <option value="INDICACAO_40">40% Profissional / 60% Loja</option>
                  <option value="CONTRATO_45">45% Profissional / 55% Loja (Contrato)</option>
                  <option value="ARTHUR_INICIAL_50">50% Profissional / 50% Loja</option>
                  <option value="ARTHUR_INDIC_65">65% Profissional / 35% Loja (Arthur)</option>
                </select>
              </div>
            </div>

            {/* Atalhos Rápidos de Serviços e Peças */}
            <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="text-xs font-bold text-tosta-navy flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-tosta-goldDark" />
                Atalhos Rápidos (1 Clique): Serviços Tabelados & Peças de Giro
              </div>
              <div className="flex flex-wrap gap-1.5">
                {TABELA_REFERENCIA_SERVICOS.slice(0, 6).map((srv) => (
                  <button
                    key={srv.codigo}
                    type="button"
                    onClick={() => addQuickService(srv, false)}
                    className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-tosta-navy hover:text-white text-slate-700 border border-slate-300 text-[11px] font-semibold transition"
                  >
                    + {srv.servico} ({formatBRL(srv.valor)})
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => addQuickService(TABELA_REFERENCIA_SERVICOS[4], true)}
                  className="px-2.5 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 text-[11px] font-bold transition"
                >
                  + Cortesia Montagem 2 Pneus (R$ 40 → R$ 0)
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1 border-t border-slate-200">
                {inventory.slice(0, 6).map((inv) => (
                  <button
                    key={inv.sku}
                    type="button"
                    onClick={() => addQuickProduct(inv)}
                    className="px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-600 hover:text-white text-blue-900 border border-blue-200 text-[11px] font-semibold transition"
                  >
                    + [{inv.sku}] {inv.marca} {inv.especificacao} ({formatBRL(inv.precoVendaRef)})
                  </button>
                ))}
              </div>

              {/* Adição Manual de Item */}
              <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 pt-2 border-t border-slate-200">
                <select
                  value={itemTipo}
                  onChange={(e) => setItemTipo(e.target.value as 'Produto' | 'Serviço')}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                >
                  <option value="Serviço">Serviço (M.O.)</option>
                  <option value="Produto">Produto (Peça)</option>
                </select>
                <input
                  type="text"
                  placeholder="Descrição da peça ou serviço"
                  value={itemDesc}
                  onChange={(e) => setItemDesc(e.target.value)}
                  className="sm:col-span-2 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                />
                <input
                  type="number"
                  placeholder="Qtd"
                  value={itemQtd}
                  onChange={(e) => setItemQtd(Number(e.target.value))}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                />
                <input
                  type="number"
                  placeholder="Preço R$"
                  value={itemPreco}
                  onChange={(e) => setItemPreco(Number(e.target.value))}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                />
                <button
                  type="button"
                  onClick={addCustomItem}
                  className="px-3 py-1.5 rounded-lg bg-tosta-navy text-tosta-gold font-bold text-xs"
                >
                  Incluir Item
                </button>
              </div>
            </div>

            {/* Lista de Itens Adicionados na Nova OS */}
            <div className="mt-4">
              <div className="text-xs font-bold text-slate-700 mb-2">
                Itens na Nova OS ({novosItens.length})
              </div>
              {novosItens.length === 0 ? (
                <div className="p-4 rounded-xl border border-dashed border-slate-300 text-center text-xs text-slate-400">
                  Clique nos atalhos acima ou inclua um item manualmente para montar a OS.
                </div>
              ) : (
                <div className="space-y-1.5">
                  {novosItens.map((it, idx) => {
                    const c = calcOSItem(it);
                    return (
                      <div
                        key={it.id}
                        className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs"
                      >
                        <div>
                          <span className="font-bold text-tosta-navy">[{it.tipo}]</span> {it.quantidade}x {it.descricao}
                        </div>
                        <div className="flex items-center gap-4">
                          <span>Líquido: <strong>{formatBRL(c.liquido)}</strong></span>
                          <span className="text-amber-700">Repasse: {formatBRL(c.repasseProfissional)}</span>
                          <button
                            type="button"
                            onClick={() => setNovosItens((prev) => prev.filter((_, i) => i !== idx))}
                            className="text-rose-600 hover:text-rose-800"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-600"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleSaveNewOS}
                disabled={!cliente.trim() || !veiculo.trim() || novosItens.length === 0}
                className="px-5 py-2 rounded-xl bg-tosta-navy hover:bg-tosta-navyLight disabled:opacity-40 text-tosta-gold text-xs font-extrabold shadow"
              >
                Emitir e Registrar Ordem de Serviço
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Impressão Oficial da OS (Réplica Fiel do PDF de 2 Páginas do Drive!) */}
      {showPrintModal && (
        <div className="fixed inset-0 bg-slate-900/75 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-4xl w-full shadow-2xl border border-slate-300 max-h-[94vh] overflow-y-auto">
            {/* Barra de Controle (Oculta na Impressão) */}
            <div className="no-print sticky top-0 z-10 bg-tosta-navy text-white px-6 py-3.5 flex items-center justify-between rounded-t-2xl">
              <div className="flex items-center gap-2">
                <Printer className="w-4 h-4 text-tosta-gold" />
                <span className="text-xs font-bold">
                  Visualização Oficial de Impressão / PDF — Padrão J. Tosta Centro Automotivo
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-4 py-1.5 rounded-lg bg-tosta-gold text-tosta-navy text-xs font-extrabold hover:bg-tosta-goldLight transition"
                >
                  Imprimir / Salvar PDF
                </button>
                <button
                  onClick={() => setShowPrintModal(false)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Área Imprimível Fiel ao PDF 2026-11-17_OS_Pablo_RGD4E31_emitida.pdf */}
            <div id="printable-area" className="p-8 sm:p-10 text-slate-900 space-y-6 text-xs leading-relaxed">
              {/* Cabeçalho Oficial com Emblema Circular */}
              <div className="flex items-center gap-5 pb-4 border-b-2 border-tosta-navy">
                <img
                  src="/logo-jtosta.jpg"
                  alt="Logo J. Tosta"
                  className="w-24 h-24 rounded-full object-cover border-2 border-tosta-navy"
                />
                <div>
                  <h1 className="text-2xl font-extrabold text-slate-900">Ordem de serviço</h1>
                  <div className="text-base font-bold text-slate-800">J Tosta Centro Automotivo</div>
                  <div className="text-xs text-slate-600 mt-1 font-mono">
                    Nº <strong>{selectedOS.numeroOS}</strong> ({selectedOS.registroInterno}) | Emissão:{' '}
                    <strong>{selectedOS.dataEmissao.split('-').reverse().join('/')}</strong>
                  </div>
                </div>
              </div>

              {/* Dados do CNPJ */}
              <div className="text-xs space-y-0.5">
                <div className="font-bold">{JTOSTA_COMPANY_INFO.razaoSocial}</div>
                <div>CNPJ {JTOSTA_COMPANY_INFO.cnpj}</div>
                <div>{JTOSTA_COMPANY_INFO.endereco}</div>
                <div>
                  Telefone: {JTOSTA_COMPANY_INFO.telefone} | E-mail: {JTOSTA_COMPANY_INFO.email}
                </div>
              </div>

              {/* Bloco Cliente e Veículo */}
              <div>
                <h2 className="text-base font-extrabold text-slate-900 mb-1.5">Cliente e veículo</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <div>
                    <strong>Cliente:</strong> {selectedOS.cliente}
                  </div>
                  <div>
                    <strong>Contato:</strong> {selectedOS.telefone} | <strong>CPF/CNPJ:</strong>{' '}
                    {selectedOS.cpfCnpj || '____________________'}
                  </div>
                  <div>
                    <strong>Veículo:</strong> {selectedOS.veiculo} | <strong>Placa:</strong>{' '}
                    <span className="font-mono font-bold">{selectedOS.placa}</span>
                  </div>
                  <div>
                    <strong>Km atual:</strong>{' '}
                    {selectedOS.kmAtual ? `${selectedOS.kmAtual.toLocaleString('pt-BR')} km` : '_________'}{' '}
                    | <strong>Próxima troca (+10.000 km):</strong>{' '}
                    {selectedOS.proximaTrocaKm
                      ? `${selectedOS.proximaTrocaKm.toLocaleString('pt-BR')} km`
                      : '_________'}
                  </div>
                </div>
              </div>

              {/* Tabela 1: Peças e materiais */}
              <div>
                <h2 className="text-base font-extrabold text-slate-900 mb-2">Peças e materiais</h2>
                <table className="w-full border-collapse border border-slate-300 text-xs">
                  <thead>
                    <tr className="bg-tosta-navy text-white">
                      <th className="py-2 px-3 text-left w-20">Qtd.</th>
                      <th className="py-2 px-3 text-left">Descrição</th>
                      <th className="py-2 px-3 text-right w-28">Unitário R$</th>
                      <th className="py-2 px-3 text-right w-28">Subtotal R$</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {selectedOS.itens.filter((i) => i.tipo === 'Produto').length === 0 ? (
                      <tr>
                        <td colSpan={4} className="py-2.5 px-3 text-slate-500 italic">
                          Nenhuma peça fornecida pela loja nesta OS (ou material do próprio cliente).
                        </td>
                      </tr>
                    ) : (
                      selectedOS.itens
                        .filter((i) => i.tipo === 'Produto')
                        .map((item) => {
                          const c = calcOSItem(item);
                          return (
                            <tr key={item.id}>
                              <td className="py-2 px-3">
                                {item.quantidade} {item.unidade}
                              </td>
                              <td className="py-2 px-3">{item.descricao}</td>
                              <td className="py-2 px-3 text-right">{formatBRL(item.precoUnitario)}</td>
                              <td className="py-2 px-3 text-right font-semibold">{formatBRL(c.liquido)}</td>
                            </tr>
                          );
                        })
                    )}
                  </tbody>
                </table>
                <div className="mt-1.5 text-xs font-semibold">
                  Total de peças e materiais: {formatBRL(selectedTotals.produtosLiquidos)}.
                </div>
              </div>

              {/* Tabela 2: Serviços e mão de obra */}
              <div>
                <h2 className="text-base font-extrabold text-slate-900 mb-2">Serviços e mão de obra</h2>
                <table className="w-full border-collapse border border-slate-300 text-xs">
                  <thead>
                    <tr className="bg-tosta-navy text-white">
                      <th className="py-2 px-3 text-left w-24">Qtd.</th>
                      <th className="py-2 px-3 text-left">Descrição</th>
                      <th className="py-2 px-3 text-right w-28">Valor R$</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {selectedOS.itens
                      .filter((i) => i.tipo === 'Serviço')
                      .map((item) => {
                        const c = calcOSItem(item);
                        return (
                          <tr key={item.id}>
                            <td className="py-2 px-3">
                              {item.quantidade} {item.unidade}
                            </td>
                            <td className="py-2 px-3">
                              <div>{item.descricao}</div>
                              {item.desconto > 0 && (
                                <div className="text-[11px] text-slate-600">
                                  Valor ref.: {formatBRL(c.bruto)} | Desconto/Cortesia: -{formatBRL(item.desconto)}
                                </div>
                              )}
                            </td>
                            <td className="py-2 px-3 text-right font-semibold">{formatBRL(c.liquido)}</td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
                <div className="mt-1.5 text-xs font-bold">
                  Serviços brutos: {formatBRL(selectedTotals.servicosBrutos)} | Descontos/Cortesia:{' '}
                  {formatBRL(selectedTotals.descontoServicos)} | Serviços líquidos:{' '}
                  {formatBRL(selectedTotals.servicosLiquidos)}
                </div>
              </div>

              {/* Resumo dos Valores e Autorização (Página 2 do PDF) */}
              <div className="pt-4 border-t-2 border-slate-300 space-y-4">
                <h2 className="text-lg font-extrabold text-slate-900">Resumo e autorização</h2>
                <table className="w-full border-collapse border border-slate-300 text-xs">
                  <thead>
                    <tr className="bg-tosta-navy text-white">
                      <th className="py-2 px-3 text-left">Composição</th>
                      <th className="py-2 px-3 text-right w-36">Valor R$</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="py-2 px-3">Peças e materiais</td>
                      <td className="py-2 px-3 text-right">{formatBRL(selectedTotals.produtosLiquidos)}</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3">Serviços brutos</td>
                      <td className="py-2 px-3 text-right">{formatBRL(selectedTotals.servicosBrutos)}</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3">Desconto / cortesia aplicada nos serviços</td>
                      <td className="py-2 px-3 text-right">-{formatBRL(selectedTotals.descontoServicos)}</td>
                    </tr>
                    <tr className="bg-slate-100 font-extrabold text-sm">
                      <td className="py-2.5 px-3">TOTAL A PAGAR</td>
                      <td className="py-2.5 px-3 text-right">{formatBRL(selectedTotals.totalOS)}</td>
                    </tr>
                  </tbody>
                </table>

                {/* Execução e Responsabilidade Técnica */}
                <div className="space-y-1.5">
                  <div className="font-bold text-sm">
                    Executante responsável: {selectedOS.executanteNome} (CNPJ: {selectedOS.executanteCnpj})
                  </div>
                  <div>
                    <strong>Forma de pagamento:</strong> {selectedOS.formaPagamento} |{' '}
                    <strong>Valor pago:</strong> {formatBRL(selectedOS.valorPago)} |{' '}
                    <strong>Saldo:</strong> {formatBRL(selectedTotals.saldoReceber)}
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-slate-50 border border-slate-300 text-[11px] leading-snug text-justify">
                  <strong>Responsabilidade pela execução e pelos retornos:</strong> O executante acima identificado
                  assume, mediante assinatura, a responsabilidade pela execução dos serviços desta OS e pelo
                  atendimento dos retornos relacionados à sua execução. Deverá avaliar as reclamações e corrigir, sem
                  custo adicional ao cliente, as falhas que lhe sejam imputáveis. Na relação interna com a J Tosta,
                  responderá pelos custos de retrabalho e pelo ressarcimento de despesas e danos comprovadamente
                  decorrentes dessas falhas, conforme apuração do nexo e da responsabilidade. Esta disposição preserva
                  as garantias legais e os direitos do consumidor, inclusive perante a J Tosta, e não transfere ao
                  cliente os custos do acerto entre os prestadores.
                </div>

                {/* Blocos de Assinatura */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 text-center">
                  <div className="border-t border-slate-500 pt-1.5">
                    <div className="font-bold">{selectedOS.cliente}</div>
                    <div className="text-[11px] text-slate-600">Cliente ou responsável pelo veículo</div>
                  </div>
                  <div className="border-t border-slate-500 pt-1.5">
                    <div className="font-bold">J. Tosta Centro Automotivo</div>
                    <div className="text-[11px] text-slate-600">Representante da Loja</div>
                  </div>
                  <div className="border-t border-slate-500 pt-1.5">
                    <div className="font-bold">{selectedOS.executanteNome}</div>
                    <div className="text-[11px] text-slate-600">Aceite Técnico do Executante</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
