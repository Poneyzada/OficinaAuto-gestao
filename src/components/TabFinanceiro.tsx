import React, { useState } from 'react';
import {
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  Clock,
  Plus,
  Building2,
  Users,
  Landmark,
  AlertCircle
} from 'lucide-react';
import {
  CashEntry,
  CostDestination,
  CreditCustomer
} from '../types';
import { formatBRL } from '../utils/calculations';

interface Props {
  cashEntries: CashEntry[];
  costDestinations: CostDestination[];
  creditCustomers: CreditCustomer[];
  onAddCashEntry: (novo: CashEntry) => void;
  onConfirmProjectedCash: (id: string) => void;
  onReceiveCreditCustomer: (registro: string) => void;
  onUpdateCostValue: (id: string, novoValor: number) => void;
}

export const TabFinanceiro: React.FC<Props> = ({
  cashEntries,
  costDestinations,
  creditCustomers,
  onAddCashEntry,
  onConfirmProjectedCash,
  onReceiveCreditCustomer,
  onUpdateCostValue
}) => {
  const [subTab, setSubTab] = useState<'caixa' | 'custos_familia' | 'prazo'>('caixa');
  const [filtroNatureza, setFiltroNatureza] = useState<'Todos' | 'Realizado (Caixa Efetivo)' | 'Projetado (Planejamento Dezembro)'>('Todos');

  // Novo lançamento no caixa
  const [dataLanc, setDataLanc] = useState('2026-11-26');
  const [tipoLanc, setTipoLanc] = useState<'Entrada' | 'Saída'>('Entrada');
  const [catLanc, setCatLanc] = useState('Recebimento de OS');
  const [descLanc, setDescLanc] = useState('');
  const [formaLanc, setFormaLanc] = useState('Pix');
  const [valorLanc, setValorLanc] = useState<number>(0);

  const realizados = cashEntries.filter((c) => c.natureza === 'Realizado (Caixa Efetivo)');
  const entradasRealizadas = realizados
    .filter((c) => c.tipo === 'Entrada')
    .reduce((acc, c) => acc + c.valor, 0);
  const saidasRealizadas = realizados
    .filter((c) => c.tipo === 'Saída')
    .reduce((acc, c) => acc + c.valor, 0);
  const saldoCaixaRealizado = entradasRealizadas - saidasRealizadas;

  const custosLoja = costDestinations
    .filter((c) => c.grupo === 'Loja / CNPJ' && c.periodicidade === 'Mensal')
    .reduce((acc, c) => acc + c.valorMensal, 0);

  const metasRetirada = costDestinations
    .filter((c) => c.tipoFluxo === 'Meta de retirada')
    .reduce((acc, c) => acc + c.valorMensal, 0);

  const externosSaida = costDestinations
    .filter((c) => c.grupo === 'Externo' && c.tipoFluxo !== 'Receita externa')
    .reduce((acc, c) => acc + c.valorMensal, 0);

  const externosReceita = costDestinations
    .filter((c) => c.grupo === 'Externo' && c.tipoFluxo === 'Receita externa')
    .reduce((acc, c) => acc + c.valorMensal, 0);

  const handleAddCash = () => {
    if (!descLanc.trim() || valorLanc <= 0) return;
    const novo: CashEntry = {
      id: `CX-${Date.now()}`,
      data: dataLanc,
      tipo: tipoLanc,
      natureza: 'Realizado (Caixa Efetivo)',
      categoria: catLanc,
      descricao: descLanc,
      formaPagamento: formaLanc,
      valor: valorLanc,
      comprovante: 'Lançado no Sistema'
    };
    onAddCashEntry(novo);
    setDescLanc('');
    setValorLanc(0);
  };

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded bg-tosta-navy text-tosta-gold">
            ETAPA 4 • FINANCEIRO, APORTE DEZEMBRO & VIABILIDADE FAMILIAR
          </span>
          <h2 className="text-xl font-extrabold text-tosta-navy mt-1">
            Controle Financeiro e Caixa — Separação Realizado vs. Projetado
          </h2>
          <p className="text-xs text-slate-500">
            Sincronizado com a planilha Controle Financeiro e Caixa + Custos e Destinações (Loja CNPJ, Gustavo, Joeliton e Imóvel São Cristóvão).
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSubTab('caixa')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              subTab === 'caixa'
                ? 'bg-tosta-navy text-tosta-gold shadow'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Fluxo de Caixa & Aporte R$ 13k
          </button>
          <button
            onClick={() => setSubTab('custos_familia')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              subTab === 'custos_familia'
                ? 'bg-tosta-navy text-tosta-gold shadow'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Custos Loja, Metas (Gustavo/Joeliton) & Externos
          </button>
          <button
            onClick={() => setSubTab('prazo')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              subTab === 'prazo'
                ? 'bg-tosta-navy text-tosta-gold shadow'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Clientes a Prazo ({creditCustomers.filter((c) => c.status !== 'Pago').length} em aberto)
          </button>
        </div>
      </div>

      {/* Cards de Resumo Financeiro */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-xs font-bold text-slate-500 uppercase">Saldo Caixa Efetivo (Realizado)</div>
          <div className="text-2xl font-extrabold text-emerald-700 mt-1">
            {formatBRL(saldoCaixaRealizado)}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            Entradas: {formatBRL(entradasRealizadas)} • Saídas: {formatBRL(saidasRealizadas)}
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-xs font-bold text-slate-500 uppercase">Recursos Dezembro (03/12 e 28/12)</div>
          <div className="text-2xl font-extrabold text-tosta-navy mt-1">{formatBRL(13000)}</div>
          <div className="text-xs text-slate-600 mt-1">
            R$ 5k (03/12) + R$ 5k (28/12) + R$ 3k Caixa Próprio
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-xs font-bold text-slate-500 uppercase">Custos Fixos Mensais Loja (CNPJ)</div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1">{formatBRL(custosLoja)}</div>
          <div className="text-xs text-slate-500 mt-1">
            Aluguel R$ 1.250 • Luz R$ 1.000 • IA R$ 400 • Cont. R$ 300
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-xs font-bold text-slate-500 uppercase">Meta Retirada Sócios (Gustavo + Joeliton)</div>
          <div className="text-2xl font-extrabold text-amber-800 mt-1">{formatBRL(metasRetirada)}</div>
          <div className="text-xs text-slate-600 mt-1">
            R$ 2.500 Gustavo + R$ 2.500 Joeliton (Quinzenal 2x R$ 1.250)
          </div>
        </div>
      </div>

      {/* SUB-ABA 1: FLUXO DE CAIXA & CRONOGRAMA DO APORTE */}
      {subTab === 'caixa' && (
        <div className="space-y-4">
          {/* Formulário Rápido de Lançamento Efetivo no Caixa */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-extrabold text-tosta-navy mb-3 flex items-center gap-2">
              <Plus className="w-4 h-4 text-tosta-goldDark" />
              Registrar Novo Movimento Efetivo no Caixa (Entrada ou Saída Comprovada)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-6 gap-2.5 items-end">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Data Efetiva</label>
                <input
                  type="date"
                  value={dataLanc}
                  onChange={(e) => setDataLanc(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Tipo</label>
                <select
                  value={tipoLanc}
                  onChange={(e) => setTipoLanc(e.target.value as 'Entrada' | 'Saída')}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold"
                >
                  <option value="Entrada">Entrada (+)</option>
                  <option value="Saída">Saída (-)</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Categoria</label>
                <select
                  value={catLanc}
                  onChange={(e) => setCatLanc(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs"
                >
                  <option value="Recebimento de OS">Recebimento de OS</option>
                  <option value="Socorro de Pista / Clube">Socorro de Pista / Clube</option>
                  <option value="Aporte de Capital">Aporte de Capital</option>
                  <option value="Estoque / Produtos">Compra Estoque / Produtos</option>
                  <option value="Repasse Profissional">Repasse Profissional</option>
                  <option value="Custos Fixos Loja">Custos Fixos Loja</option>
                  <option value="Passivo / Fornecedores">Quitação Dívida Fornecedores</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Descrição / OS / Credor</label>
                <input
                  type="text"
                  value={descLanc}
                  onChange={(e) => setDescLanc(e.target.value)}
                  placeholder="Ex: Pagamento Bateria Cral / OS #010"
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs"
                />
              </div>
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">Valor R$</label>
                  <input
                    type="number"
                    value={valorLanc || ''}
                    onChange={(e) => setValorLanc(Number(e.target.value))}
                    placeholder="0,00"
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold"
                  />
                </div>
                <button
                  onClick={handleAddCash}
                  className="px-4 py-1.5 rounded-lg bg-tosta-navy text-tosta-gold text-xs font-extrabold self-end h-[34px]"
                >
                  Lançar
                </button>
              </div>
            </div>
          </div>

          {/* Tabela de Movimentações com Filtro Realizado vs Projetado */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-extrabold text-tosta-navy">
                Livro Caixa & Matriz de Alocação do Aporte de Dezembro
              </div>
              <div className="flex gap-1.5">
                {(['Todos', 'Realizado (Caixa Efetivo)', 'Projetado (Planejamento Dezembro)'] as const).map(
                  (f) => (
                    <button
                      key={f}
                      onClick={() => setFiltroNatureza(f)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                        filtroNatureza === f
                          ? 'bg-tosta-navy text-tosta-gold'
                          : 'bg-white text-slate-600 border border-slate-300'
                      }`}
                    >
                      {f}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-tosta-navy text-white">
                    <th className="py-2.5 px-3 font-bold">Data</th>
                    <th className="py-2.5 px-3 font-bold">Natureza</th>
                    <th className="py-2.5 px-3 font-bold">Categoria</th>
                    <th className="py-2.5 px-3 font-bold">Descrição</th>
                    <th className="py-2.5 px-3 font-bold text-right">Entrada (R$)</th>
                    <th className="py-2.5 px-3 font-bold text-right">Saída (R$)</th>
                    <th className="py-2.5 px-3 font-bold text-center">Conciliação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {cashEntries
                    .filter((c) => filtroNatureza === 'Todos' || c.natureza === filtroNatureza)
                    .map((c) => (
                      <tr key={c.id} className="hover:bg-slate-50">
                        <td className="py-2.5 px-3 font-mono font-semibold">
                          {c.data.split('-').reverse().join('/')}
                        </td>
                        <td className="py-2.5 px-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              c.natureza === 'Realizado (Caixa Efetivo)'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-900'
                            }`}
                          >
                            {c.natureza}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-slate-700">{c.categoria}</td>
                        <td className="py-2.5 px-3 text-slate-900 font-medium">{c.descricao}</td>
                        <td className="py-2.5 px-3 text-right font-bold text-emerald-700">
                          {c.tipo === 'Entrada' ? formatBRL(c.valor) : '—'}
                        </td>
                        <td className="py-2.5 px-3 text-right font-bold text-rose-600">
                          {c.tipo === 'Saída' ? formatBRL(c.valor) : '—'}
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          {c.natureza === 'Realizado (Caixa Efetivo)' ? (
                            <span className="inline-flex items-center gap-1 text-emerald-700 font-bold text-[11px]">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Efetivado
                            </span>
                          ) : (
                            <button
                              onClick={() => onConfirmProjectedCash(c.id)}
                              className="px-2.5 py-1 rounded-lg bg-tosta-navy hover:bg-tosta-navyLight text-tosta-gold font-bold text-[11px] transition"
                            >
                              Efetivar no Caixa
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUB-ABA 2: CUSTOS DA LOJA, METAS DE RETIRADA (GUSTAVO & JOELITON) E COMPROMISSOS EXTERNOS */}
      {subTab === 'custos_familia' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="bg-blue-50/70 p-4 rounded-2xl border border-blue-200">
              <div className="flex items-center gap-2 text-tosta-navy font-extrabold text-sm">
                <Building2 className="w-4 h-4" />
                1. Operação Loja / CNPJ
              </div>
              <p className="text-xs text-slate-600 mt-1">
                Prioridade #1 da Ordem Proposta na Planilha: Cobrir custos operacionais da Av. Tiradentes e preservar capital de giro de reposição.
              </p>
            </div>
            <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200">
              <div className="flex items-center gap-2 text-amber-900 font-extrabold text-sm">
                <Users className="w-4 h-4" />
                2. Retiradas Ideais (Gustavo & Joeliton)
              </div>
              <p className="text-xs text-slate-600 mt-1">
                Meta conjunta de <strong>R$ 5.000,00/mês</strong> (R$ 2.500 Gustavo + R$ 2.500 Joeliton, pagos quinzenalmente conforme resultado líquido).
              </p>
            </div>
            <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200">
              <div className="flex items-center gap-2 text-emerald-900 font-extrabold text-sm">
                <Landmark className="w-4 h-4" />
                3. Imóvel São Cristóvão & Terrenos
              </div>
              <p className="text-xs text-slate-600 mt-1">
                Receita Aluguel São Cristóvão: <strong>{formatBRL(externosReceita)}/mês</strong> vs Compromissos Externos + Reserva Construção Abrantes: <strong>{formatBRL(externosSaida)}/mês</strong>.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <span className="text-sm font-extrabold text-tosta-navy">
                Matriz Completa de Custos e Destinações (Editável em Tempo Real)
              </span>
              <span className="text-xs text-slate-500">
                Fonte: Aba "Custos e destinacoes" & "Renda e viabilidade"
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-tosta-navy text-white">
                    <th className="py-2.5 px-3 font-bold">Cód</th>
                    <th className="py-2.5 px-3 font-bold">Grupo</th>
                    <th className="py-2.5 px-3 font-bold">Beneficiário</th>
                    <th className="py-2.5 px-3 font-bold">Item / Destinação</th>
                    <th className="py-2.5 px-3 font-bold">Periodicidade / Venc.</th>
                    <th className="py-2.5 px-3 font-bold text-right">Valor Mensal (R$)</th>
                    <th className="py-2.5 px-3 font-bold">Observação Gerencial</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {costDestinations.map((c) => (
                    <tr key={c.id} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 font-mono font-bold text-tosta-navy">{c.id}</td>
                      <td className="py-2.5 px-3">
                        <span
                          className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                            c.grupo === 'Loja / CNPJ'
                              ? 'bg-blue-100 text-blue-800'
                              : c.grupo === 'Casa / Família Tosta'
                              ? 'bg-amber-100 text-amber-900'
                              : 'bg-purple-100 text-purple-800'
                          }`}
                        >
                          {c.grupo}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 font-bold text-slate-800">{c.beneficiario}</td>
                      <td className="py-2.5 px-3 font-semibold text-slate-900">{c.item}</td>
                      <td className="py-2.5 px-3 text-slate-600">
                        {c.periodicidade} {c.diaVencimento ? `(Dia ${c.diaVencimento})` : ''}
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <input
                          type="number"
                          value={c.valorMensal}
                          onChange={(e) => onUpdateCostValue(c.id, Number(e.target.value))}
                          className="w-24 text-right px-2 py-1 rounded border border-slate-300 font-bold text-slate-900"
                        />
                      </td>
                      <td className="py-2.5 px-3 text-slate-500 text-[11px]">{c.observacao}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUB-ABA 3: CLIENTES A PRAZO (RECEBÍVEIS FUTUROS) */}
      {subTab === 'prazo' && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div>
            <h3 className="text-base font-extrabold text-tosta-navy">
              Controle de Clientes a Prazo (Aba "Clientes a prazo" da Planilha Operacional)
            </h3>
            <p className="text-xs text-slate-500">
              Vencimento original e limite de recebimento separados. Só entra no Caixa Efetivo quando você clicar em "Confirmar Recebimento".
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-tosta-navy text-white">
                  <th className="py-2.5 px-3 font-bold">Registro</th>
                  <th className="py-2.5 px-3 font-bold">Cliente & Contato</th>
                  <th className="py-2.5 px-3 font-bold">Veículo / Placa</th>
                  <th className="py-2.5 px-3 font-bold">Serviço Executado</th>
                  <th className="py-2.5 px-3 font-bold">Vencimento / Limite</th>
                  <th className="py-2.5 px-3 font-bold text-right">Valor R$</th>
                  <th className="py-2.5 px-3 font-bold text-center">Status</th>
                  <th className="py-2.5 px-3 font-bold text-center">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {creditCustomers.map((cc) => (
                  <tr key={cc.registro} className="hover:bg-slate-50">
                    <td className="py-3 px-3 font-mono font-bold text-tosta-navy">{cc.registro}</td>
                    <td className="py-3 px-3">
                      <div className="font-bold text-slate-900">{cc.cliente}</div>
                      <div className="text-[11px] text-slate-500">{cc.contato}</div>
                    </td>
                    <td className="py-3 px-3">
                      <div className="font-semibold">{cc.veiculo}</div>
                      <div className="font-mono text-[11px] font-bold text-slate-600">{cc.placa}</div>
                    </td>
                    <td className="py-3 px-3">{cc.servico}</td>
                    <td className="py-3 px-3">
                      <div>Venc: <strong>{cc.vencimento.split('-').reverse().join('/')}</strong></div>
                      <div className="text-[11px] text-rose-600">
                        Limite: {cc.limiteRecebimento.split('-').reverse().join('/')}
                      </div>
                    </td>
                    <td className="py-3 px-3 text-right font-extrabold text-sm text-slate-900">
                      {formatBRL(cc.valor)}
                    </td>
                    <td className="py-3 px-3 text-center">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          cc.status === 'Pago'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {cc.status}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-center">
                      {cc.status !== 'Pago' ? (
                        <button
                          onClick={() => onReceiveCreditCustomer(cc.registro)}
                          className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow transition"
                        >
                          Confirmar Recebimento no Caixa
                        </button>
                      ) : (
                        <span className="text-emerald-700 font-bold">Lançado no Caixa</span>
                      )}
                    </td>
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
