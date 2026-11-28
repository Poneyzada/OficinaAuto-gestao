import { OSItem, OrdemServico, CommissionRuleId } from '../types';

export function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value || 0);
}

export const COMMISSION_RULE_LABELS: Record<CommissionRuleId, { label: string; pctServico: number; desc: string }> = {
  LOJA_30: {
    label: 'Cliente da Loja (30% Mão de Obra + 10% Lucro Peça)',
    pctServico: 0.30,
    desc: '70% Loja / 30% Profissional sobre serviço líquido + 10% sobre margem da peça'
  },
  INDICACAO_40: {
    label: 'Cliente Indicado pelo Profissional (40% M.O. + 10% Lucro Peça)',
    pctServico: 0.40,
    desc: '60% Loja / 40% Profissional (Plano Estratégico Fase IV)'
  },
  CONTRATO_45: {
    label: 'Contrato Geral Cláusula 7.1 (45% M.O. / 55% Loja)',
    pctServico: 0.45,
    desc: '55% Centro Automotivo / 45% Parceiro sobre mão de obra líquida'
  },
  ARTHUR_INICIAL_50: {
    label: 'Acordo Fase Inicial Arthur (50% M.O. / 50% Loja)',
    pctServico: 0.50,
    desc: 'Regra de transição registrada na planilha de Vendas e Repasses'
  },
  ARTHUR_INDIC_65: {
    label: 'Indicação Direta Arthur (65% M.O. / 35% Loja)',
    pctServico: 0.65,
    desc: 'Regra especial da planilha quando cliente é trazido por Arthur usando estrutura da loja'
  },
  PISTA_VOLANTE: {
    label: 'Socorro de Pista Volante (R$ 40 fixo + 10% Lucro Peça)',
    pctServico: 0,
    desc: 'Taxa fixa de R$ 40,00 por chamado na rua + 10% sobre o lucro de bateria/pneu vendido'
  },
  MANUAL: {
    label: 'Repasse Manual / Acordo Fechado',
    pctServico: 0,
    desc: 'Valor fixo definido manualmente na linha da OS'
  }
};

export function calcOSItem(item: OSItem) {
  const bruto = item.quantidade * item.precoUnitario;
  const liquido = Math.max(0, bruto - (item.desconto || 0));
  const custoTotal = item.tipo === 'Produto' ? item.quantidade * (item.custoUnitario || 0) : 0;
  const lucroBrutoItem = Math.max(0, liquido - custoTotal);

  let repasseProfissional = 0;
  if (item.regraComissao === 'MANUAL') {
    repasseProfissional = item.repasseManual || 0;
  } else if (item.tipo === 'Produto') {
    // Regra 90/10 do Tosta: 10% sobre o LUCRO do produto para o profissional que indicou/instalou
    repasseProfissional = lucroBrutoItem * 0.10;
  } else {
    // Serviço / Mão de Obra
    if (item.regraComissao === 'PISTA_VOLANTE') {
      repasseProfissional = liquido > 0 ? 40.00 : 0;
    } else {
      const pct = COMMISSION_RULE_LABELS[item.regraComissao]?.pctServico ?? 0.30;
      repasseProfissional = liquido * pct;
    }
  }

  const margemRetidaLoja = Math.max(0, lucroBrutoItem - repasseProfissional);

  return {
    bruto,
    liquido,
    custoTotal,
    lucroBrutoItem,
    repasseProfissional,
    margemRetidaLoja
  };
}

export function calcOSTotals(os: OrdemServico) {
  let produtosBrutos = 0;
  let descontoProdutos = 0;
  let produtosLiquidos = 0;
  let custoProdutos = 0;
  let repasseProdutos = 0;

  let servicosBrutos = 0;
  let descontoServicos = 0;
  let servicosLiquidos = 0;
  let repasseServicos = 0;

  let totalConfirmado = 0;
  let totalProvisorio = 0;

  for (const item of os.itens) {
    const c = calcOSItem(item);
    if (item.tipo === 'Produto') {
      produtosBrutos += c.bruto;
      descontoProdutos += item.desconto || 0;
      produtosLiquidos += c.liquido;
      custoProdutos += c.custoTotal;
      repasseProdutos += c.repasseProfissional;
    } else {
      servicosBrutos += c.bruto;
      descontoServicos += item.desconto || 0;
      servicosLiquidos += c.liquido;
      repasseServicos += c.repasseProfissional;
    }

    if (item.valorConfirmado === 'Confirmado') {
      totalConfirmado += c.liquido;
    } else {
      totalProvisorio += c.liquido;
    }
  }

  const totalOS = produtosLiquidos + servicosLiquidos;
  const repasseTotal = repasseProdutos + repasseServicos;
  const margemLojaTotal = totalOS - custoProdutos - repasseTotal;
  const saldoReceber = Math.max(0, totalOS - (os.valorPago || 0));

  return {
    produtosBrutos,
    descontoProdutos,
    produtosLiquidos,
    custoProdutos,
    repasseProdutos,
    servicosBrutos,
    descontoServicos,
    servicosLiquidos,
    repasseServicos,
    totalOS,
    totalConfirmado,
    totalProvisorio,
    repasseTotal,
    margemLojaTotal,
    saldoReceber
  };
}
