import React, { useState } from 'react';
import {
  Package,
  Search,
  ShoppingCart,
  Flame,
  Car,
  CheckCircle2,
  AlertTriangle,
  Plus,
  Filter,
  Tag
} from 'lucide-react';
import {
  InventoryItem,
  PurchaseBasketItem,
  TireReferenceJR,
  FleetModel
} from '../types';
import { formatBRL } from '../utils/calculations';
import { JR_TIRE_REFERENCES, REGIONAL_FLEET } from '../data/jtostaData';

interface Props {
  inventory: InventoryItem[];
  basket: PurchaseBasketItem[];
  onUpdateInventoryItem: (sku: string, newQty: number, newStatus: InventoryItem['avaliacaoTecnica']) => void;
  onAddInventoryItem: (novo: InventoryItem) => void;
}

export const TabEstoqueCompras: React.FC<Props> = ({
  inventory,
  basket,
  onUpdateInventoryItem,
  onAddInventoryItem
}) => {
  const [subTab, setSubTab] = useState<'inventario' | 'saldao' | 'compras' | 'frota'>('inventario');
  const [busca, setBusca] = useState('');
  const [categoriaFiltro, setCategoriaFiltro] = useState<string>('Todas');
  const [triagemFiltro, setTriagemFiltro] = useState<string>('Todas');
  const [municipioFrota, setMunicipioFrota] = useState<'Todos' | 'Camaçari' | 'Lauro de Freitas'>('Todos');

  // Novo SKU rápido
  const [showAddSku, setShowAddSku] = useState(false);
  const [novoProduto, setNovoProduto] = useState('');
  const [novaMarca, setNovaMarca] = useState('');
  const [novaEspec, setNovaEspec] = useState('');
  const [novaCat, setNovaCat] = useState<InventoryItem['categoria']>('Óleo de motor');
  const [novaQtd, setNovaQtd] = useState(4);
  const [novoCusto, setNovoCusto] = useState(28);
  const [novoPreco, setNovoPreco] = useState(59);
  const [novaAplic, setNovaAplic] = useState('');

  const categorias = [
    'Todas',
    'Óleo de motor',
    'Filtro de óleo',
    'Direção',
    'Aditivo de arrefecimento',
    'Água desmineralizada',
    'Fluido de freio',
    'Fluido de transmissão ATF',
    'Lubrificante de transmissão'
  ];

  const itensFiltrados = inventory.filter((item) => {
    const matchBusca =
      item.sku.toLowerCase().includes(busca.toLowerCase()) ||
      item.marca.toLowerCase().includes(busca.toLowerCase()) ||
      item.especificacao.toLowerCase().includes(busca.toLowerCase()) ||
      item.aplicacaoVeiculos.toLowerCase().includes(busca.toLowerCase()) ||
      item.produto.toLowerCase().includes(busca.toLowerCase());
    const matchCat = categoriaFiltro === 'Todas' || item.categoria === categoriaFiltro;
    const matchTriagem = triagemFiltro === 'Todas' || item.triagemComercial === triagemFiltro;
    return matchBusca && matchCat && matchTriagem;
  });

  const totalUnidades = inventory.reduce((acc, i) => acc + (i.quantidade || 0), 0);
  const totalTerminaisZM = inventory
    .filter((i) => i.categoria === 'Direção')
    .reduce((acc, i) => acc + (i.quantidade || 0), 0);
  const totalOleosFluidos = inventory
    .filter((i) => i.categoria !== 'Direção')
    .reduce((acc, i) => acc + (i.quantidade || 0), 0);

  const cestaParcela1 = basket
    .filter((b) => b.etapaAporte.includes('03/12'))
    .reduce((acc, b) => acc + b.custoTotal, 0);
  const cestaParcela2 = basket
    .filter((b) => b.etapaAporte.includes('28/12'))
    .reduce((acc, b) => acc + b.custoTotal, 0);

  const handleCreateSku = () => {
    if (!novoProduto.trim() || !novaMarca.trim()) return;
    const nextNum = String(inventory.length + 1).padStart(3, '0');
    const novo: InventoryItem = {
      sku: `JT-EST-${nextNum}`,
      categoria: novaCat,
      produto: novoProduto,
      marca: novaMarca,
      especificacao: novaEspec || 'Padrão',
      quantidade: novaQtd,
      custoUnitario: novoCusto,
      precoVendaRef: novoPreco,
      precoSaldao: Math.round(novoPreco * 0.85),
      avaliacaoTecnica: 'Apto / Validado',
      triagemComercial: 'Estoque Giro Normal',
      aplicacaoVeiculos: novaAplic || 'Multimarcas',
      anoMotor: 'Confirmado',
      observacoes: 'Cadastrado via sistema OficinaAuto-Gestão',
      curva: 'A'
    };
    onAddInventoryItem(novo);
    setShowAddSku(false);
    setNovoProduto('');
    setNovaMarca('');
    setNovaEspec('');
  };

  // Pacotes Promocionais do Saldão J. Tosta (Natal e Ano Novo)
  const combosSaldao = [
    {
      id: 'CMB-01',
      nome: 'Combo Saldão Troca de Óleo 5W30 + Filtro Tecfil + Check-up Férias',
      carrosAlvo: 'Fiat Argo, Chevrolet Onix, Hyundai HB20, Ford Ka, Renault Kwid/Sandero',
      itensInclusos: '4L Óleo Lubrax 5W30 (ou Radnaq 0W20) + 1 Filtro de Óleo Tecfil + Mão de Obra Troca',
      precoPeçasSaldao: 231.60,
      custoPeças: 129.70,
      maoDeObra: 50.00,
      precoTotalCombo: 281.60,
      comissaoMecanico: (231.60 - 129.70) * 0.10 + 50.00 * 0.30, // 10% lucro peça + 30% M.O.
      lucroLiquidoLoja: (231.60 - 129.70) * 0.90 + 50.00 * 0.70,
      estoqueDisponivel: '13L Lubrax 5W30 + 14L Radnaq 0W20 + 25 Filtros Tecfil'
    },
    {
      id: 'CMB-02',
      nome: 'Combo Saldão Troca de Óleo 20W50 (Mobil/Shell) + Filtro + Revisão',
      carrosAlvo: 'VW Gol, Uno Mille, Palio Fire, Celta, Classic, Corsa, Voyage',
      itensInclusos: '4L Óleo Mobil ou Shell 20W50 + 1 Filtro Tecfil (PSL560/PSL55) + Mão de Obra',
      precoPeçasSaldao: 191.60,
      custoPeças: 113.50,
      maoDeObra: 45.00,
      precoTotalCombo: 236.60,
      comissaoMecanico: (191.60 - 113.50) * 0.10 + 45.00 * 0.30,
      lucroLiquidoLoja: (191.60 - 113.50) * 0.90 + 45.00 * 0.70,
      estoqueDisponivel: '18L Mobil/Shell 20W50 + 11 Filtros Gol/Fire'
    },
    {
      id: 'CMB-03',
      nome: 'Combo Verão Sistema de Arrefecimento (Adeus Superaquecimento na BA-099)',
      carrosAlvo: 'Todos os veículos em viagem de fim de ano (Especial Linha Fiat/VW/GM)',
      itensInclusos: '2x Aditivo (Paraflu / AdibraXX / Orbe) + 3x Água Desmineralizada (Braspure/A22) + Limpeza Sistema',
      precoPeçasSaldao: 73.50,
      custoPeças: 35.50,
      maoDeObra: 80.00,
      precoTotalCombo: 153.50,
      comissaoMecanico: (73.50 - 35.50) * 0.10 + 80.00 * 0.30,
      lucroLiquidoLoja: (73.50 - 35.50) * 0.90 + 80.00 * 0.70,
      estoqueDisponivel: '22 Aditivos + 23 Águas Desmineralizadas em estoque antigo!'
    },
    {
      id: 'CMB-04',
      nome: 'Combo Direção & Estabilidade na Estrada (Par Terminal Axial ZM + Alinhamento/Balanc.)',
      carrosAlvo: 'Argo (8 un. ZM), Onix/Prisma (7 un. ZM), Gol/Voyage (15 un. ZM), Fiesta/Ka (15 un. ZM)',
      itensInclusos: '2x Terminais Axiais ZM originais + Mão de Obra Troca + Pacote Alinhamento e Balanceamento 4 rodas',
      precoPeçasSaldao: 204.00,
      custoPeças: 100.00,
      maoDeObra: 160.00, // R$ 80 troca + R$ 80 alinhamento/balanceamento
      precoTotalCombo: 364.00,
      comissaoMecanico: (204.00 - 100.00) * 0.10 + 160.00 * 0.30,
      lucroLiquidoLoja: (204.00 - 100.00) * 0.90 + 160.00 * 0.70,
      estoqueDisponivel: '130 Terminais Axiais ZM (56 aplicações mapeadas no estoque!)'
    },
    {
      id: 'CMB-05',
      nome: 'Combo Freio Seguro na Rodovia (Fluido DOT 3 / VW DOT 4 + Sangria 4 Rodas)',
      carrosAlvo: 'Revisão preventiva para turistas, moradores de Abrantes e Clube Ratos da Pista',
      itensInclusos: '2x Fluido de Freio (DOT 3 ou Original VW DOT 4) + Sangria e Regulagem de Freios',
      precoPeçasSaldao: 69.80,
      custoPeças: 36.00,
      maoDeObra: 80.00,
      precoTotalCombo: 149.80,
      comissaoMecanico: (69.80 - 36.00) * 0.10 + 80.00 * 0.30,
      lucroLiquidoLoja: (69.80 - 36.00) * 0.90 + 80.00 * 0.70,
      estoqueDisponivel: '28 unidades de Fluido de Freio (18 DOT 3 + 10 VW DOT 4)'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Cabeçalho e Sub-navegação */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded bg-tosta-navy text-tosta-gold">
            ETAPA 3 • ESTOQUE, SALDÃO DE NATAL & CESTA DE COMPRAS
          </span>
          <h2 className="text-xl font-extrabold text-tosta-navy mt-1">
            Inventário Físico ({inventory.length} SKUs / {totalUnidades} un.) & Planejamento de Compras
          </h2>
          <p className="text-xs text-slate-500">
            Inclui os {totalOleosFluidos} itens de óleos/fluidos/filtros + {totalTerminaisZM} terminais axiais ZM contados em 26/11 + Cesta de Dezembro (R$ 9.322).
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'inventario', label: `Inventário Físico (${inventory.length} SKUs)`, icon: Package },
            { id: 'saldao', label: 'Combos Saldão Natal/Ano Novo', icon: Flame },
            { id: 'compras', label: 'Cesta R$ 9.322 & JR Pneus (22)', icon: ShoppingCart },
            { id: 'frota', label: 'Frota Camaçari & Lauro', icon: Car }
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setSubTab(t.id as typeof subTab)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                  subTab === t.id
                    ? 'bg-tosta-navy text-tosta-gold shadow'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* SUB-ABA 1: INVENTÁRIO FÍSICO COMPLETO (82 SKUs) */}
      {subTab === 'inventario' && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 flex-1">
              <div className="relative flex-1 min-w-[240px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  placeholder="Buscar por código ZM (ex: 170.110.03), carro (ex: Argo, Onix, Gol), SKU ou marca..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:border-tosta-navy"
                />
              </div>

              <select
                value={categoriaFiltro}
                onChange={(e) => setCategoriaFiltro(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold bg-slate-50"
              >
                {categorias.map((c) => (
                  <option key={c} value={c}>
                    Categoria: {c}
                  </option>
                ))}
              </select>

              <select
                value={triagemFiltro}
                onChange={(e) => setTriagemFiltro(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold bg-slate-50"
              >
                <option value="Todas">Triagem: Todas</option>
                <option value="Saldão de Natal">Saldão de Natal</option>
                <option value="Estoque Giro Normal">Estoque Giro Normal</option>
                <option value="Segregar / Validar">Segregar / Validar (Divergências)</option>
              </select>
            </div>

            <button
              onClick={() => setShowAddSku(!showAddSku)}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-tosta-navy text-tosta-gold text-xs font-bold shadow shrink-0"
            >
              <Plus className="w-4 h-4" />
              Cadastrar Novo SKU
            </button>
          </div>

          {showAddSku && (
            <div className="bg-slate-100 p-4 rounded-2xl border border-slate-300 grid grid-cols-1 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 items-end">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Categoria</label>
                <select
                  value={novaCat}
                  onChange={(e) => setNovaCat(e.target.value as InventoryItem['categoria'])}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                >
                  <option value="Óleo de motor">Óleo de motor</option>
                  <option value="Filtro de óleo">Filtro de óleo</option>
                  <option value="Direção">Direção</option>
                  <option value="Baterias">Baterias</option>
                  <option value="Pneus">Pneus</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Produto</label>
                <input
                  type="text"
                  value={novoProduto}
                  onChange={(e) => setNovoProduto(e.target.value)}
                  placeholder="Ex: Bateria 60Ah"
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Marca</label>
                <input
                  type="text"
                  value={novaMarca}
                  onChange={(e) => setNovaMarca(e.target.value)}
                  placeholder="Ex: Cral / Moura"
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Código / Espec.</label>
                <input
                  type="text"
                  value={novaEspec}
                  onChange={(e) => setNovaEspec(e.target.value)}
                  placeholder="Ex: D24 60Ah"
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Aplicação Carros</label>
                <input
                  type="text"
                  value={novaAplic}
                  onChange={(e) => setNovaAplic(e.target.value)}
                  placeholder="Ex: Argo, Onix, Toro"
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Qtd</label>
                <input
                  type="number"
                  value={novaQtd}
                  onChange={(e) => setNovaQtd(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Preço Venda R$</label>
                <input
                  type="number"
                  value={novoPreco}
                  onChange={(e) => setNovoPreco(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                />
              </div>
              <button
                onClick={handleCreateSku}
                className="px-3 py-1.5 rounded-lg bg-tosta-navy text-tosta-gold font-bold text-xs h-[34px]"
              >
                Salvar SKU
              </button>
            </div>
          )}

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-slate-700">
                Exibindo {itensFiltrados.length} de {inventory.length} SKUs cadastrados
              </span>
              <span className="text-slate-500">
                Dica: Você pode ajustar a quantidade física ou validar itens pendentes direto na tabela abaixo.
              </span>
            </div>

            <div className="overflow-x-auto max-h-[580px]">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="sticky top-0 bg-tosta-navy text-white z-10">
                  <tr>
                    <th className="py-2.5 px-3 font-bold">SKU</th>
                    <th className="py-2.5 px-3 font-bold">Categoria</th>
                    <th className="py-2.5 px-3 font-bold">Marca & Código / Espec.</th>
                    <th className="py-2.5 px-3 font-bold">Aplicação Veículos & Ano</th>
                    <th className="py-2.5 px-2 font-bold text-center">Qtd Física</th>
                    <th className="py-2.5 px-2 font-bold text-right">Custo Ref.</th>
                    <th className="py-2.5 px-2 font-bold text-right">Venda Normal</th>
                    <th className="py-2.5 px-2 font-bold text-right">Preço Saldão</th>
                    <th className="py-2.5 px-3 font-bold">Triagem / Avaliação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {itensFiltrados.map((item) => (
                    <tr key={item.sku} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 font-mono font-bold text-tosta-navy whitespace-nowrap">
                        {item.sku}
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold text-[11px]">
                          {item.categoria}
                        </span>
                      </td>
                      <td className="py-2.5 px-3">
                        <div className="font-bold text-slate-900">
                          {item.marca} — <span className="font-mono text-tosta-navy">{item.especificacao}</span>
                        </div>
                        <div className="text-[11px] text-slate-500">{item.produto}</div>
                      </td>
                      <td className="py-2.5 px-3 max-w-xs">
                        <div className="font-semibold text-slate-800">{item.aplicacaoVeiculos}</div>
                        <div className="text-[10px] text-slate-500">{item.anoMotor}</div>
                        {item.observacoes && (
                          <div className="text-[10px] text-amber-800 mt-0.5">{item.observacoes}</div>
                        )}
                      </td>
                      <td className="py-2.5 px-2 text-center">
                        <input
                          type="number"
                          value={item.quantidade ?? ''}
                          placeholder="Pend."
                          onChange={(e) =>
                            onUpdateInventoryItem(
                              item.sku,
                              Number(e.target.value),
                              item.avaliacaoTecnica
                            )
                          }
                          className={`w-16 text-center px-1.5 py-1 rounded border font-bold text-xs ${
                            item.quantidade === null
                              ? 'border-rose-400 bg-rose-50 text-rose-800'
                              : 'border-slate-300 bg-white text-slate-900'
                          }`}
                        />
                      </td>
                      <td className="py-2.5 px-2 text-right text-slate-600">
                        {formatBRL(item.custoUnitario)}
                      </td>
                      <td className="py-2.5 px-2 text-right font-bold text-slate-900">
                        {formatBRL(item.precoVendaRef)}
                      </td>
                      <td className="py-2.5 px-2 text-right font-extrabold text-emerald-700">
                        {formatBRL(item.precoSaldao || item.precoVendaRef)}
                      </td>
                      <td className="py-2.5 px-3">
                        <select
                          value={item.avaliacaoTecnica}
                          onChange={(e) =>
                            onUpdateInventoryItem(
                              item.sku,
                              item.quantidade || 0,
                              e.target.value as InventoryItem['avaliacaoTecnica']
                            )
                          }
                          className={`text-[11px] font-bold px-2 py-1 rounded-lg border ${
                            item.avaliacaoTecnica === 'Apto / Validado'
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                              : item.avaliacaoTecnica === 'Divergência / Conferir'
                              ? 'bg-rose-50 text-rose-800 border-rose-200'
                              : 'bg-amber-50 text-amber-800 border-amber-200'
                          }`}
                        >
                          <option value="Apto / Validado">Apto / Validado</option>
                          <option value="Pendente">Pendente Triagem</option>
                          <option value="Divergência / Conferir">Divergência / Conferir</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUB-ABA 2: COMBOS DO SALDÃO J. TOSTA (NATAL & ANO NOVO) */}
      {subTab === 'saldao' && (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-amber-500/15 via-tosta-gold/15 to-emerald-500/10 p-5 rounded-2xl border border-amber-300">
            <h3 className="text-base font-extrabold text-tosta-navy flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-600" />
              Campanha de Fim de Ano: "Saldão J. Tosta — Revisão de Férias (Natal & Ano Novo)"
            </h3>
            <p className="text-xs text-slate-700 mt-1">
              Estratégia da Fase III: Converter o estoque antigo (45L de óleos Lubrax/Mobil/Radnaq/Shell, 22 aditivos Paraflu/AdibraXX/Orbe, 23 águas desmineralizadas, 28 fluidos de freio, 25 filtros Tecfil e 130 terminais axiais ZM) em <strong>caixa vivo</strong> vendendo pacotes fechados com mão de obra, mantendo a separação 90/10 na peça e 70/30 no serviço!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {combosSaldao.map((combo) => (
              <div
                key={combo.id}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[11px]">
                      PACOTE PROMOCIONAL • {combo.id}
                    </span>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                      Estoque: {combo.estoqueDisponivel}
                    </span>
                  </div>
                  <h4 className="text-base font-extrabold text-tosta-navy mt-2">{combo.nome}</h4>
                  <p className="text-xs text-slate-600 mt-1">
                    <strong>Frota Alvo:</strong> {combo.carrosAlvo}
                  </p>
                  <p className="text-xs text-slate-700 mt-1 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                    <strong>O que inclui:</strong> {combo.itensInclusos}
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-slate-100 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-50">
                    <div className="text-[10px] text-slate-500 font-bold uppercase">Preço Cliente</div>
                    <div className="text-base font-extrabold text-tosta-navy">
                      {formatBRL(combo.precoTotalCombo)}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50">
                    <div className="text-[10px] text-slate-500 font-bold uppercase">Peças / M.O.</div>
                    <div className="text-xs font-bold text-slate-800">
                      {formatBRL(combo.precoPeçasSaldao)} / {formatBRL(combo.maoDeObra)}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200">
                    <div className="text-[10px] text-amber-900 font-bold uppercase">Comissão Mec.</div>
                    <div className="text-sm font-extrabold text-amber-800">
                      {formatBRL(combo.comissaoMecanico)}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200">
                    <div className="text-[10px] text-emerald-900 font-bold uppercase">Lucro Loja (Casa)</div>
                    <div className="text-sm font-extrabold text-emerald-800">
                      {formatBRL(combo.lucroLiquidoLoja)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-ABA 3: CESTA DE COMPRAS DE DEZEMBRO (R$ 9.322) & TABELA JR PNEUS (22 MEDIDAS) */}
      {subTab === 'compras' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="text-xs font-bold text-slate-500 uppercase">1ª Cesta (Até 03/12/2026)</div>
              <div className="text-2xl font-extrabold text-tosta-navy mt-1">{formatBRL(cestaParcela1)}</div>
              <div className="text-xs text-slate-600 mt-1">
                6 Baterias D12/D24 (R$ 1.548) + 12 Pneus JR (R$ 3.332,80) + 2 Cx Óleo (R$ 668,40)
              </div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="text-xs font-bold text-slate-500 uppercase">2ª Cesta (Até 28/12/2026)</div>
              <div className="text-2xl font-extrabold text-tosta-navy mt-1">{formatBRL(cestaParcela2)}</div>
              <div className="text-xs text-slate-600 mt-1">
                12 Pneus JR (R$ 3.332,80) + Reserva Reposição Baterias (R$ 440,00)
              </div>
            </div>
            <div className="bg-emerald-50 p-5 rounded-2xl border border-emerald-200 shadow-sm">
              <div className="text-xs font-bold text-emerald-900 uppercase">Total Cesta Planejada (Dezembro)</div>
              <div className="text-2xl font-extrabold text-emerald-800 mt-1">
                {formatBRL(cestaParcela1 + cestaParcela2)}
              </div>
              <div className="text-xs text-emerald-700 mt-1">
                Coberta pelos R$ 13.000,00 combinados (R$ 10k Aportes + R$ 3k Caixa Próprio)
              </div>
            </div>
          </div>

          {/* Tabela da Cesta de Compras de Dezembro */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <h3 className="text-base font-extrabold text-tosta-navy mb-3">
              Cesta Detalhada de Compras de Dezembro/2026 (Planilha Planejamento e Compras)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-tosta-navy text-white">
                    <th className="py-2.5 px-3 font-bold">Etapa Aporte</th>
                    <th className="py-2.5 px-3 font-bold">Categoria</th>
                    <th className="py-2.5 px-3 font-bold">Fornecedor</th>
                    <th className="py-2.5 px-3 font-bold">Produto / Medida</th>
                    <th className="py-2.5 px-3 font-bold">Aplicação Principal</th>
                    <th className="py-2.5 px-2 font-bold text-center">Qtd</th>
                    <th className="py-2.5 px-2 font-bold text-right">Custo Un.</th>
                    <th className="py-2.5 px-3 font-bold text-right">Custo Total</th>
                    <th className="py-2.5 px-3 font-bold text-right">Venda Sug.</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {basket.map((b) => (
                    <tr key={b.id} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 font-semibold text-tosta-navy">{b.etapaAporte}</td>
                      <td className="py-2.5 px-3">{b.categoria}</td>
                      <td className="py-2.5 px-3 font-medium">{b.fornecedor}</td>
                      <td className="py-2.5 px-3 font-bold text-slate-900">{b.skuMarca}</td>
                      <td className="py-2.5 px-3 text-slate-600">{b.aplicacaoMedida}</td>
                      <td className="py-2.5 px-2 text-center font-bold">
                        {b.quantidade} {b.unidade}
                      </td>
                      <td className="py-2.5 px-2 text-right">{formatBRL(b.precoUnitario)}</td>
                      <td className="py-2.5 px-3 text-right font-extrabold text-tosta-navy">
                        {formatBRL(b.custoTotal)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-bold text-emerald-700">
                        {formatBRL(b.precoVendaSugerido)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Tabela Completa de 22 Referências do ATACADO JR PNEUS */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <h3 className="text-base font-extrabold text-tosta-navy mb-1">
              Catálogo de Cotação — ATACADO JR PNEUS (22 Referências / 21 Medidas Mapeadas no Drive)
            </h3>
            <p className="text-xs text-slate-500 mb-3">
              Preços de referência de atacado recebidos em 17/11/2026 para consulta rápida no balcão da J. Tosta.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {JR_TIRE_REFERENCES.map((t) => (
                <div
                  key={t.id}
                  className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <div className="font-extrabold text-tosta-navy font-mono text-sm">
                      {t.medida} <span className="text-xs font-sans font-bold text-amber-800">• {t.marca}</span>
                    </div>
                    <div className="text-[11px] text-slate-600">{t.aplicacaoComum}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-[10px] text-slate-500 uppercase">Custo Ref.</div>
                    <div className="font-extrabold text-sm text-slate-900">{formatBRL(t.precoRef)}</div>
                    <div className="text-[10px] text-emerald-700 font-bold">
                      Venda sug.: {formatBRL(Math.ceil(t.precoRef * 1.42))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-ABA 4: INTELIGÊNCIA DA FROTA REGIONAL (SENATRAN CAMAÇARI & LAURO DE FREITAS) */}
      {subTab === 'frota' && (
        <div className="space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-extrabold text-tosta-navy">
                Ranking da Frota Circulante Regional (Camaçari / Abrantes & Lauro de Freitas)
              </h3>
              <p className="text-xs text-slate-500">
                Cruzamento oficial da frota Senatran com as peças que a J. Tosta já tem em estoque ou na Cesta de Compras.
              </p>
            </div>
            <div className="flex gap-2">
              {(['Todos', 'Camaçari', 'Lauro de Freitas'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMunicipioFrota(m)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                    municipioFrota === m
                      ? 'bg-tosta-navy text-tosta-gold'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-tosta-navy text-white">
                  <th className="py-2.5 px-4 font-bold">Município</th>
                  <th className="py-2.5 px-3 font-bold text-center">Ranking</th>
                  <th className="py-2.5 px-4 font-bold">Modelo Agrupado</th>
                  <th className="py-2.5 px-4 font-bold text-right">Frota Registrada</th>
                  <th className="py-2.5 px-4 font-bold">Peças-Chave e Compatibilidade no Estoque J. Tosta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {REGIONAL_FLEET.filter(
                  (f) => municipioFrota === 'Todos' || f.municipio === municipioFrota
                ).map((f, idx) => (
                  <tr key={`${f.municipio}-${f.posicao}-${idx}`} className="hover:bg-slate-50">
                    <td className="py-2.5 px-4 font-semibold text-slate-700">{f.municipio}</td>
                    <td className="py-2.5 px-3 text-center">
                      <span className="px-2 py-0.5 rounded-full bg-tosta-gold/20 text-tosta-navy font-extrabold">
                        #{f.posicao}
                      </span>
                    </td>
                    <td className="py-2.5 px-4 font-extrabold text-slate-900">{f.modelo}</td>
                    <td className="py-2.5 px-4 text-right font-mono font-bold text-tosta-navy">
                      {f.quantidade.toLocaleString('pt-BR')} veículos
                    </td>
                    <td className="py-2.5 px-4 text-slate-700">{f.pecasChave}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
