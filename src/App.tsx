import React, { useState, useEffect } from 'react';
import {
  LayoutGrid,
  Car,
  Package,
  CreditCard,
  MessageSquareWarning,
  Users,
  RotateCcw,
  Download,
  CheckCircle2,
  Search,
  Bell,
  Menu,
  X,
  FolderOpen,
  Sparkles,
  Eye,
  Plus,
  ChevronDown,
  ExternalLink
} from 'lucide-react';
import {
  INITIAL_ORDENS_SERVICO,
  INITIAL_INVENTORY,
  INITIAL_PURCHASE_BASKET,
  INITIAL_SUPPLIERS,
  INITIAL_CASH_ENTRIES,
  INITIAL_COST_DESTINATIONS,
  INITIAL_CREDIT_CUSTOMERS,
  INITIAL_RESCUE_CALLS,
  INITIAL_CLUB_MEMBERS,
  INITIAL_PARTNERS,
  INITIAL_IMPLEMENTATION_STEPS,
  JTOSTA_COMPANY_INFO
} from './data/jtostaData';
import {
  OrdemServico,
  InventoryItem,
  CashEntry,
  CostDestination,
  CreditCustomer,
  RescueCall,
  ClubMember,
  ImplementationStep
} from './types';
import { TabDashboard } from './components/TabDashboard';
import { TabOrdensServico } from './components/TabOrdensServico';
import { TabEstoqueCompras } from './components/TabEstoqueCompras';
import { TabFinanceiro } from './components/TabFinanceiro';
import { TabSocorroClube } from './components/TabSocorroClube';
import { TabEquipeJuridicoDrive } from './components/TabEquipeJuridicoDrive';

const STORAGE_KEY = 'jtosta_oficina_auto_gestao_v1';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);
  const [globalSearch, setGlobalSearch] = useState<string>('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const [ordens, setOrdens] = useState<OrdemServico[]>(INITIAL_ORDENS_SERVICO);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [cashEntries, setCashEntries] = useState<CashEntry[]>(INITIAL_CASH_ENTRIES);
  const [costDestinations, setCostDestinations] = useState<CostDestination[]>(INITIAL_COST_DESTINATIONS);
  const [creditCustomers, setCreditCustomers] = useState<CreditCustomer[]>(INITIAL_CREDIT_CUSTOMERS);
  const [rescueCalls, setRescueCalls] = useState<RescueCall[]>(INITIAL_RESCUE_CALLS);
  const [clubMembers, setClubMembers] = useState<ClubMember[]>(INITIAL_CLUB_MEMBERS);
  const [steps, setSteps] = useState<ImplementationStep[]>(INITIAL_IMPLEMENTATION_STEPS);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.ordens) setOrdens(parsed.ordens);
        if (parsed.inventory) setInventory(parsed.inventory);
        if (parsed.cashEntries) setCashEntries(parsed.cashEntries);
        if (parsed.costDestinations) setCostDestinations(parsed.costDestinations);
        if (parsed.creditCustomers) setCreditCustomers(parsed.creditCustomers);
        if (parsed.rescueCalls) setRescueCalls(parsed.rescueCalls);
        if (parsed.clubMembers) setClubMembers(parsed.clubMembers);
        if (parsed.steps) setSteps(parsed.steps);
      }
    } catch {
      // ignore corrupted storage
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          ordens,
          inventory,
          cashEntries,
          costDestinations,
          creditCustomers,
          rescueCalls,
          clubMembers,
          steps
        })
      );
    } catch {
      // ignore quota
    }
  }, [ordens, inventory, cashEntries, costDestinations, creditCustomers, rescueCalls, clubMembers, steps]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  const handleResetData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setOrdens(INITIAL_ORDENS_SERVICO);
    setInventory(INITIAL_INVENTORY);
    setCashEntries(INITIAL_CASH_ENTRIES);
    setCostDestinations(INITIAL_COST_DESTINATIONS);
    setCreditCustomers(INITIAL_CREDIT_CUSTOMERS);
    setRescueCalls(INITIAL_RESCUE_CALLS);
    setClubMembers(INITIAL_CLUB_MEMBERS);
    setSteps(INITIAL_IMPLEMENTATION_STEPS);
    showToast('Base oficial do Google Drive J. Tosta (Nov/Dez 2026) sincronizada!');
  };

  const handleExportJSON = () => {
    const blob = new Blob(
      [
        JSON.stringify(
          {
            empresa: JTOSTA_COMPANY_INFO,
            exportadoEm: new Date().toISOString(),
            ordens,
            inventory,
            cashEntries,
            costDestinations,
            creditCustomers,
            rescueCalls,
            clubMembers
          },
          null,
          2
        )
      ],
      { type: 'application/json' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `J_Tosta_Backup_OficinaAuto_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    showToast('Backup JSON completo exportado com sucesso!');
  };

  const handleToggleStep = (id: string) => {
    setSteps((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        const next: ImplementationStep['situacao'] =
          s.situacao === 'Pendente'
            ? 'Em andamento'
            : s.situacao === 'Em andamento'
            ? 'Concluído'
            : 'Pendente';
        return { ...s, situacao: next };
      })
    );
  };

  const handleAddOS = (nova: OrdemServico) => {
    setOrdens((prev) => [nova, ...prev]);
    if (nova.statusPagamento === 'Pago no Caixa' && nova.valorPago > 0) {
      const novoCaixa: CashEntry = {
        id: `CX-OS-${Date.now()}`,
        data: nova.dataEmissao,
        tipo: 'Entrada',
        natureza: 'Realizado (Caixa Efetivo)',
        categoria: 'Recebimento de OS',
        descricao: `OS ${nova.numeroOS} - ${nova.cliente} (${nova.veiculo} ${nova.placa})`,
        osRef: nova.registroInterno,
        formaPagamento: nova.formaPagamento,
        valor: nova.valorPago,
        comprovante: 'Gerado na Emissão da OS'
      };
      setCashEntries((prev) => [novoCaixa, ...prev]);
    }
    showToast(`Ordem de Serviço ${nova.numeroOS} (${nova.placa}) registrada com sucesso!`);
  };

  const handleUpdateOS = (atualizada: OrdemServico) => {
    setOrdens((prev) => prev.map((o) => (o.id === atualizada.id ? atualizada : o)));
    showToast(`Regra de comissionamento da OS ${atualizada.numeroOS} atualizada!`);
  };

  const handleUpdateInventoryItem = (
    sku: string,
    newQty: number,
    newStatus: InventoryItem['avaliacaoTecnica']
  ) => {
    setInventory((prev) =>
      prev.map((i) =>
        i.sku === sku ? { ...i, quantidade: newQty, avaliacaoTecnica: newStatus } : i
      )
    );
  };

  const handleAddInventoryItem = (novo: InventoryItem) => {
    setInventory((prev) => [novo, ...prev]);
    showToast(`SKU ${novo.sku} (${novo.marca} ${novo.especificacao}) adicionado ao estoque!`);
  };

  const handleAddCashEntry = (novo: CashEntry) => {
    setCashEntries((prev) => [novo, ...prev]);
    showToast(`Lançamento de ${novo.tipo} registrado no Caixa Efetivo!`);
  };

  const handleConfirmProjectedCash = (id: string) => {
    setCashEntries((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, natureza: 'Realizado (Caixa Efetivo)' } : c
      )
    );
    showToast('Movimento projetado efetivado no Caixa Realizado!');
  };

  const handleReceiveCreditCustomer = (registro: string) => {
    const target = creditCustomers.find((c) => c.registro === registro);
    if (!target || target.status === 'Pago') return;

    setCreditCustomers((prev) =>
      prev.map((c) =>
        c.registro === registro ? { ...c, recebido: c.valor, status: 'Pago' } : c
      )
    );

    const novoCaixa: CashEntry = {
      id: `CX-CP-${Date.now()}`,
      data: new Date().toISOString().slice(0, 10),
      tipo: 'Entrada',
      natureza: 'Realizado (Caixa Efetivo)',
      categoria: 'Recebimento Cliente a Prazo',
      descricao: `Baixa ${target.registro} - ${target.cliente} (${target.veiculo} ${target.placa})`,
      formaPagamento: 'Pix',
      valor: target.valor,
      comprovante: 'Baixa Clientes a Prazo'
    };
    setCashEntries((prev) => [novoCaixa, ...prev]);
    showToast(`Recebimento de ${target.cliente} (R$ ${target.valor}) lançado no Caixa Efetivo!`);
  };

  const handleUpdateCostValue = (id: string, novoValor: number) => {
    setCostDestinations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, valorMensal: novoValor } : c))
    );
  };

  const handleAddRescueCall = (novo: RescueCall) => {
    setRescueCalls((prev) => [novo, ...prev]);
    showToast(`Chamado SOS ${novo.id} (${novo.placa}) recebido via GPS na Central J. Tosta!`);
  };

  const handleUpdateRescueStatus = (id: string, novoStatus: RescueCall['status']) => {
    setRescueCalls((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: novoStatus } : r))
    );
  };

  const handleConvertRescueToOS = (call: RescueCall) => {
    const numSeq = String(ordens.length + 3).padStart(3, '0');
    const hoje = new Date().toISOString().slice(0, 10);
    const itensOS = [];

    if (call.taxaDeslocamento > 0) {
      itensOS.push({
        id: `SOS-SRV-${Date.now()}`,
        tipo: 'Serviço' as const,
        descricao: `Socorro de Pista BA-099 (${call.tipoPane})`,
        quantidade: 1,
        unidade: 'chamado',
        precoUnitario: call.taxaDeslocamento,
        custoUnitario: 0,
        desconto: 0,
        valorConfirmado: 'Confirmado' as const,
        execucao: 'Concluído' as const,
        regraComissao: 'PISTA_VOLANTE' as const
      });
    }

    if (call.valorPeca > 0 && call.pecaVendida) {
      itensOS.push({
        id: `SOS-PEC-${Date.now()}`,
        tipo: 'Produto' as const,
        descricao: call.pecaVendida,
        quantidade: 1,
        unidade: 'un.',
        precoUnitario: call.valorPeca,
        custoUnitario: call.custoPeca,
        desconto: 0,
        valorConfirmado: 'Confirmado' as const,
        execucao: 'Concluído' as const,
        regraComissao: 'LOJA_30' as const
      });
    }

    const novaOS: OrdemServico = {
      id: `OS-${numSeq}`,
      registroInterno: `REG-SOS-${call.id}`,
      numeroOS: `${numSeq}/2026`,
      dataEmissao: hoje,
      dataConclusao: hoje,
      cliente: call.cliente,
      telefone: call.telefone,
      veiculo: call.veiculo,
      placa: call.placa,
      executanteId: 'MEC-ARTHUR',
      executanteNome: '62.401.107 Arthur dos Santos Nascimento',
      executanteCnpj: '62.401.107/0001-07',
      origemCliente: 'Socorro de Pista (BA-099)',
      formaPagamento: 'Pix',
      statusPagamento: 'Pago no Caixa',
      valorPago: call.taxaDeslocamento + call.valorPeca,
      observacoes: `Convertido do chamado de pista ${call.id} em ${call.localizacao}.`,
      itens: itensOS
    };

    handleUpdateRescueStatus(call.id, 'Removido p/ Oficina (Convertido em OS)');
    handleAddOS(novaOS);
    setActiveTab('os');
  };

  const handleAddClubMember = (novo: ClubMember) => {
    setClubMembers((prev) => [novo, ...prev]);
    showToast(`Membro ${novo.nome} cadastrado no ${novo.tipoClube}!`);
  };

  const handleAddIndicationCredit = (memberId: string) => {
    setClubMembers((prev) =>
      prev.map((m) =>
        m.id === memberId
          ? {
              ...m,
              indicacoesRealizadas: m.indicacoesRealizadas + 1,
              creditoIndicacao: m.creditoIndicacao + 40
            }
          : m
      )
    );
    showToast('Bônus de R$ 40,00 do programa "Indique e Ganhe" creditado ao motorista!');
  };

  // Menu Lateral Estilo FoCar (Fotos 3, 4 e 5)
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', short: 'Início', sub: 'Visão 360º', icon: LayoutGrid },
    { id: 'os', label: 'Pátio & OS', short: 'Pátio', sub: `${ordens.length} Veículos`, icon: Car, badge: ordens.length },
    { id: 'estoque', label: 'Estoque & Saldão', short: 'Estoque', sub: `${inventory.length} SKUs`, icon: Package },
    { id: 'financeiro', label: 'Transações & Caixa', short: 'Caixa', sub: 'Aporte R$ 13k', icon: CreditCard },
    {
      id: 'socorro',
      label: 'SOS BA-099 & Clubes',
      short: 'SOS',
      sub: 'Ratos da Pista',
      icon: MessageSquareWarning,
      alertBadge: rescueCalls.length
    },
    { id: 'equipe', label: 'Equipe, Jurídico & Drive', short: 'Equipe', sub: 'Contrato 27 Cl.', icon: Users }
  ];

  const handleSelectNav = (id: string) => {
    setActiveTab(id);
    setMobileDrawerOpen(false);
  };

  return (
    <div className="min-h-screen flex bg-[#0B0D13] text-slate-100 selection:bg-tosta-gold selection:text-slate-950">
      {/* SIDEBAR ESQUERDA DESKTOP (Clonada do FoCar das Fotos 3, 4 e 5 com Azul J. Tosta + Dourado + Preto) */}
      <aside className="no-print hidden lg:flex flex-col w-64 shrink-0 bg-[#10131C] border-r border-[#1E2434] p-4 justify-between sticky top-0 h-screen">
        <div className="space-y-6">
          {/* Logo Header estilo FoCar */}
          <div
            onClick={() => handleSelectNav('dashboard')}
            className="flex items-center gap-3 px-2 pt-1 cursor-pointer group"
          >
            <div className="relative">
              <img
                src="/logo-jtosta.jpg"
                alt="J. Tosta"
                className="w-10 h-10 rounded-full border-2 border-tosta-gold shadow-md object-cover"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-blue-600 border-2 border-[#10131C] flex items-center justify-center">
                <Sparkles className="w-2 h-2 text-tosta-gold" />
              </span>
            </div>
            <div>
              <div className="text-base font-black tracking-tight text-white flex items-center gap-1.5">
                J. Tosta
                <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-tosta-gold/20 text-tosta-gold border border-tosta-gold/40">
                  PRO
                </span>
              </div>
              <div className="text-[11px] text-slate-400">Centro Automotivo</div>
            </div>
          </div>

          {/* Menu Principal com Pill Azul/Dourado Brilhante */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectNav(item.id)}
                  className={`reanim-press w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-bold transition ${
                    isActive
                      ? 'focar-active-pill text-white'
                      : 'text-slate-400 hover:bg-[#171C29] hover:text-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-tosta-gold' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.alertBadge ? (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-500 text-white shadow">
                      {item.alertBadge}
                    </span>
                  ) : item.badge ? (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        isActive ? 'bg-black/30 text-tosta-gold' : 'bg-[#1A2030] text-slate-400'
                      }`}
                    >
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>

          {/* Divisor e Ações Secundárias (como Help Request / Settings na Foto 5) */}
          <div className="pt-4 border-t border-[#1E2434] space-y-1.5">
            <a
              href={JTOSTA_COMPANY_INFO.driveFolderUrl}
              target="_blank"
              rel="noreferrer"
              className="reanim-press w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:bg-[#171C29] hover:text-tosta-gold transition"
            >
              <span className="flex items-center gap-3">
                <FolderOpen className="w-4 h-4 text-tosta-gold" />
                Google Drive (00–12)
              </span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              onClick={handleExportJSON}
              className="reanim-press w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:bg-[#171C29] hover:text-white transition"
            >
              <Download className="w-4 h-4 text-blue-400" />
              <span>Exportar Backup JSON</span>
            </button>
            <button
              onClick={handleResetData}
              className="reanim-press w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:bg-[#171C29] hover:text-white transition"
            >
              <RotateCcw className="w-4 h-4 text-emerald-400" />
              <span>Sincronizar Base Drive</span>
            </button>
          </div>
        </div>

        {/* Card de Perfil Inferior (Clonado do "Dianne Russell - Admin" da Foto 4 e 5!) */}
        <div className="p-3 rounded-2xl bg-[#161B28] border border-[#242C3F] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="/logo-jtosta.jpg"
              alt="Admin"
              className="w-9 h-9 rounded-full border border-tosta-gold object-cover shrink-0"
            />
            <div className="truncate">
              <div className="text-xs font-extrabold text-white truncate">Luis Gustavo Tosta</div>
              <div className="text-[10px] text-tosta-gold truncate">Admin • Joeliton Tosta</div>
            </div>
          </div>
          <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
        </div>
      </aside>

      {/* DRAWER LATERAL MOBILE (Com curva iOS --ease-drawer) */}
      {mobileDrawerOpen && (
        <div className="no-print fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setMobileDrawerOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
          />
          <div className="relative z-10 w-72 bg-[#10131C] border-r border-[#232A3B] p-5 flex flex-col justify-between h-full">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/logo-jtosta.jpg"
                    alt="J. Tosta"
                    className="w-9 h-9 rounded-full border border-tosta-gold"
                  />
                  <div>
                    <div className="text-sm font-black text-white">J. Tosta Auto</div>
                    <div className="text-[10px] text-tosta-gold">CNPJ {JTOSTA_COMPANY_INFO.cnpj}</div>
                  </div>
                </div>
                <button
                  onClick={() => setMobileDrawerOpen(false)}
                  className="p-1.5 rounded-lg bg-[#1A2030] text-slate-300"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <nav className="space-y-1.5">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSelectNav(item.id)}
                      className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-bold ${
                        isActive
                          ? 'focar-active-pill text-white'
                          : 'text-slate-300 hover:bg-[#171C29]'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="w-4 h-4 text-tosta-gold" />
                        {item.label}
                      </span>
                      <span className="text-[10px] text-slate-400">{item.sub}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-2 pt-4 border-t border-[#1E2434]">
              <button
                onClick={handleExportJSON}
                className="w-full py-2 px-3 rounded-xl bg-[#171C29] text-xs font-bold text-slate-200 flex items-center justify-center gap-2"
              >
                <Download className="w-3.5 h-3.5 text-tosta-gold" /> Exportar Backup
              </button>
              <button
                onClick={handleResetData}
                className="w-full py-2 px-3 rounded-xl bg-[#171C29] text-xs font-bold text-slate-300 flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-3.5 h-3.5 text-emerald-400" /> Restaurar Base Drive
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ÁREA PRINCIPAL DIREITA */}
      <div className="flex-1 flex flex-col min-w-0 pb-20 lg:pb-6">
        {/* TOP HEADER BAR (Clonada do FoCar Mobile Fotos 1 e 2 + Desktop Foto 4!) */}
        <header className="no-print sticky top-0 z-30 bg-[#0B0D13]/90 backdrop-blur-md border-b border-[#1C2232] px-4 sm:px-6 py-3.5">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            {/* Esquerda Mobile: Botão Menu + Nome do Admin igual às Fotos 1 e 2 */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileDrawerOpen(true)}
                className="reanim-press lg:hidden w-10 h-10 rounded-full bg-[#161B26] border border-[#252D40] flex items-center justify-center text-slate-200"
              >
                <Menu className="w-5 h-5" />
              </button>

              <div className="lg:hidden min-w-0">
                <div className="text-sm font-extrabold text-white leading-tight whitespace-nowrap truncate">
                  Gustavo Tosta
                </div>
                <div className="text-[11px] text-slate-400 whitespace-nowrap">Admin • J. Tosta</div>
              </div>

              {/* Título da Aba no Desktop */}
              <div className="hidden lg:block">
                <div className="text-sm font-extrabold text-white flex items-center gap-2">
                  <span>{navItems.find((n) => n.id === activeTab)?.label || 'Dashboard'}</span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#161B28] text-tosta-gold border border-tosta-gold/30">
                    Av. Tiradentes, 23 • Vila de Abrantes
                  </span>
                </div>
              </div>
            </div>

            {/* Centro/Direita: Search Bar estilo FoCar + Botões Rápidos + Ícones Circulares de Notificação */}
            <div className="flex items-center gap-2.5">
              {/* Search Bar Global */}
              <div className="hidden md:flex items-center bg-[#151924] border border-[#242C3E] rounded-xl px-3 py-2 w-56 xl:w-72 focus-within:border-tosta-gold transition">
                <Search className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
                <input
                  type="text"
                  value={globalSearch}
                  onChange={(e) => setGlobalSearch(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && globalSearch.trim()) {
                      if (globalSearch.toLowerCase().includes('zm') || globalSearch.toLowerCase().includes('oleo')) {
                        setActiveTab('estoque');
                      } else {
                        setActiveTab('os');
                      }
                    }
                  }}
                  placeholder="Buscar placa, carro, peça ZM..."
                  className="bg-transparent text-xs text-slate-100 placeholder-slate-500 w-full focus:outline-none"
                />
                <span className="text-[10px] font-mono text-slate-500 px-1.5 py-0.5 rounded bg-[#0E1118] border border-[#22293A]">
                  ⌘K
                </span>
              </div>

              {/* Botões Pílula "View as customer" & "Update / Nova OS" no Desktop */}
              <button
                onClick={() => setActiveTab('socorro')}
                className="reanim-press hidden xl:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#151924] hover:bg-[#1C2231] border border-[#283147] text-xs font-bold text-slate-200 whitespace-nowrap transition"
              >
                <Eye className="w-3.5 h-3.5 text-tosta-gold" />
                <span>App Cliente (SOS)</span>
              </button>

              <button
                onClick={() => setActiveTab('os')}
                className="reanim-press hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl focar-active-pill text-xs font-extrabold text-white whitespace-nowrap transition"
              >
                <Plus className="w-3.5 h-3.5 text-tosta-gold" />
                <span>Nova OS</span>
              </button>

              {/* Ícone Circular de Chamados SOS com Ponto Vermelho (Igual às Fotos 1, 2 e 4!) */}
              <button
                onClick={() => setActiveTab('socorro')}
                className="reanim-press relative w-10 h-10 rounded-full bg-[#151924] hover:bg-[#1E2434] border border-[#242C3E] flex items-center justify-center text-slate-300"
                title="Chamados de Socorro BA-099"
              >
                <MessageSquareWarning className="w-4 h-4" />
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-[#151924]" />
              </button>

              {/* Ícone Circular de Sino */}
              <button
                onClick={() => setActiveTab('financeiro')}
                className="reanim-press relative w-10 h-10 rounded-full bg-[#151924] hover:bg-[#1E2434] border border-[#242C3E] flex items-center justify-center text-slate-300"
                title="Alertas Financeiros e Aporte Dezembro"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-2 right-2.5 w-1.5 h-1.5 rounded-full bg-tosta-gold" />
              </button>
            </div>
          </div>
        </header>

        {/* Toast Feedback */}
        {toastMsg && (
          <div className="no-print fixed bottom-20 lg:bottom-6 right-5 z-50 bg-[#151924] text-white px-4 py-3 rounded-2xl shadow-2xl border-2 border-tosta-gold flex items-center gap-2.5 text-xs font-bold">
            <CheckCircle2 className="w-4 h-4 text-tosta-gold shrink-0" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* CONTEÚDO DOS MÓDULOS COM ADAPTAÇÃO DARK PLATFORM */}
        <main className="platform-dark-content flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-5">
          {activeTab === 'dashboard' && (
            <TabDashboard
              ordens={ordens}
              inventory={inventory}
              cashEntries={cashEntries}
              rescueCalls={rescueCalls}
              clubMembers={clubMembers}
              steps={steps}
              onToggleStep={handleToggleStep}
              onNavigateTab={setActiveTab}
            />
          )}

          {activeTab === 'os' && (
            <TabOrdensServico
              ordens={ordens}
              inventory={inventory}
              partners={INITIAL_PARTNERS}
              onAddOS={handleAddOS}
              onUpdateOS={handleUpdateOS}
            />
          )}

          {activeTab === 'estoque' && (
            <TabEstoqueCompras
              inventory={inventory}
              basket={INITIAL_PURCHASE_BASKET}
              onUpdateInventoryItem={handleUpdateInventoryItem}
              onAddInventoryItem={handleAddInventoryItem}
            />
          )}

          {activeTab === 'financeiro' && (
            <TabFinanceiro
              cashEntries={cashEntries}
              costDestinations={costDestinations}
              creditCustomers={creditCustomers}
              onAddCashEntry={handleAddCashEntry}
              onConfirmProjectedCash={handleConfirmProjectedCash}
              onReceiveCreditCustomer={handleReceiveCreditCustomer}
              onUpdateCostValue={handleUpdateCostValue}
            />
          )}

          {activeTab === 'socorro' && (
            <TabSocorroClube
              rescueCalls={rescueCalls}
              clubMembers={clubMembers}
              onAddRescueCall={handleAddRescueCall}
              onUpdateRescueStatus={handleUpdateRescueStatus}
              onConvertRescueToOS={handleConvertRescueToOS}
              onAddClubMember={handleAddClubMember}
              onAddIndicationCredit={handleAddIndicationCredit}
            />
          )}

          {activeTab === 'equipe' && (
            <TabEquipeJuridicoDrive
              partners={INITIAL_PARTNERS}
              ordens={ordens}
              suppliers={INITIAL_SUPPLIERS}
              rescueCalls={rescueCalls}
            />
          )}
        </main>
      </div>

      {/* BARRA DE NAVEGAÇÃO INFERIOR MOBILE-FIRST (Acesso com 1 polegar no celular!) */}
      <nav className="no-print lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#10131C]/95 backdrop-blur-md border-t border-[#232A3B] px-2 py-1.5 flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleSelectNav(item.id)}
              className={`reanim-press flex flex-col items-center justify-center py-1 px-2.5 rounded-xl text-[10px] font-bold transition ${
                isActive ? 'text-tosta-gold' : 'text-slate-400'
              }`}
            >
              <div className={`p-1.5 rounded-xl ${isActive ? 'focar-active-pill text-tosta-gold' : ''}`}>
                <Icon className="w-4 h-4" />
              </div>
              <span className="mt-0.5 truncate max-w-[60px]">{item.short}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
export default App;
