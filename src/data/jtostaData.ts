import {
  OrdemServico,
  InventoryItem,
  PurchaseBasketItem,
  TireReferenceJR,
  Supplier,
  FleetModel,
  CashEntry,
  CostDestination,
  CreditCustomer,
  RescueCall,
  ClubMember,
  PartnerMechanic,
  ImplementationStep
} from '../types';

export const JTOSTA_COMPANY_INFO = {
  razaoSocial: '49.460.903 LUIS GUSTAVO TOSTA DE ARAUJO SOUSA',
  nomeFantasia: 'J. Tosta Centro Automotivo',
  cnpj: '49.460.903/0001-44',
  dataAbertura: '03/02/2023',
  porte: 'ME',
  naturezaJuridica: '213-5 - Empresário (Individual)',
  cnaePrincipal: '45.30-7-03 - Comércio a varejo de peças e acessórios novos para veículos automotores',
  cnaeSecundario: '82.19-9-99 - Preparação de documentos e serviços especializados de apoio administrativo',
  endereco: 'Av. Tiradentes, 23, Vila de Abrantes (Abrantes), Camaçari/BA - CEP 42.827-762',
  telefone: '+55 (71) 98260-0660 / (71) 9932-5385',
  email: 'TOSTAADV02@GMAIL.COM',
  sociosGestores: ['Luis Gustavo Tosta de Araujo Sousa', 'Joeliton Tosta'],
  driveFolderUrl: 'https://drive.google.com/drive/folders/1dBADXhdNox1MvZ_H0KjbWEon2K0KdnUy',
  planilhaOperacionalUrl: 'https://docs.google.com/spreadsheets/d/1PTkV8WHnuOrRUS1tRZ26QzVX7BAlgffRttqftYCikOY/edit',
  planilhaComprasUrl: 'https://docs.google.com/spreadsheets/d/1WzcOlKtAitos4xEhmoV1BkVO-_261k_VJMnwcK6v6Jo/edit',
  planilhaFinanceiroCaixaUrl: 'https://docs.google.com/spreadsheets/d/1zCfKUO_fUDiATss0cd2aE_nGrwUzbB0jRpCki5vWjfY/edit',
  planilhaVendasRepassesUrl: 'https://docs.google.com/spreadsheets/d/1oV-iXYuSDCnp2drrm2tCHzOLMHDWuUSOJiOyeLfDbKk/edit'
};

export const TABELA_REFERENCIA_SERVICOS = [
  { codigo: 'SRV-001', servico: 'Alinhamento de Direção', valor: 60.00, unidade: 'veículo', tempoMedio: '30 min' },
  { codigo: 'SRV-002', servico: 'Balanceamento avulso', valor: 5.00, unidade: 'roda', tempoMedio: '10 min' },
  { codigo: 'SRV-003', servico: 'Balanceamento (4 rodas)', valor: 20.00, unidade: 'conjunto', tempoMedio: '25 min' },
  { codigo: 'SRV-004', servico: 'Pacote Alinhamento + Balanceamento (4 rodas)', valor: 80.00, unidade: 'pacote', tempoMedio: '50 min' },
  { codigo: 'SRV-005', servico: 'Montagem de Pneu (Cortesia na compra de pneu)', valor: 20.00, unidade: 'pneu', tempoMedio: '15 min' },
  { codigo: 'SRV-006', servico: 'Troca de Óleo e Filtros - Pacote Revisão', valor: 180.00, unidade: 'pacote', tempoMedio: '45 min' },
  { codigo: 'SRV-007', servico: 'Troca de Óleo (Somente Mão de Obra / Material Cliente)', valor: 70.00, unidade: 'serviço', tempoMedio: '30 min' },
  { codigo: 'SRV-008', servico: 'Regulagem da Caixa de Direção', valor: 180.00, unidade: 'serviço', tempoMedio: '90 min' },
  { codigo: 'SRV-009', servico: 'Troca de Coxim do Motor', valor: 150.00, unidade: 'serviço', tempoMedio: '60 min' },
  { codigo: 'SRV-010', servico: 'Cambagem (por eixo/referência)', valor: 150.00, unidade: 'serviço', tempoMedio: '60 min' },
  { codigo: 'SRV-011', servico: 'Substituição de Pastilhas Dianteiras', valor: 70.00, unidade: 'serviço', tempoMedio: '40 min' },
  { codigo: 'SRV-012', servico: 'Socorro de Pista BA-099 (Deslocamento + Diagnóstico)', valor: 135.00, unidade: 'chamado', tempoMedio: '40 min' },
];

export const INITIAL_PARTNERS: PartnerMechanic[] = [
  {
    id: 'MEC-ARTHUR',
    nomeEmpresarial: '62.401.107 ARTHUR DOS SANTOS NASCIMENTO',
    nomeCurto: 'Arthur Nascimento',
    cnpj: '62.401.107/0001-07',
    endereco: 'Rua Maceió, nº 4E, Nova Abrantes (Abrantes), Camaçari/BA, CEP 42.826-580',
    papel: 'Mecânico Chefe / Suspensão, Direção, Motor e Socorro Volante',
    pctClienteLoja: 30,
    pctClienteProprio: 40,
    pctContratoGeral: 45,
    pctLucroProduto: 10,
    taxaFixaPista: 40,
    valesAdiantamentos: 0,
    metaServicosMes: 45,
    documentoUrl: 'https://drive.google.com/file/d/1nCQ0ZeH5k4C0EFLj13AF0lhHVxeoi5cp/view'
  },
  {
    id: 'MEC-RODRIGO',
    nomeEmpresarial: 'RODRIGO (Identificação Jurídica MEI em formalização)',
    nomeCurto: 'Rodrigo',
    cnpj: 'A formalizar (MEI Parceiro)',
    endereco: 'Vila de Abrantes, Camaçari/BA',
    papel: 'Alinhador, Balanceador e Mecânica Rápida',
    pctClienteLoja: 30,
    pctClienteProprio: 40,
    pctContratoGeral: 45,
    pctLucroProduto: 10,
    taxaFixaPista: 40,
    valesAdiantamentos: 120,
    metaServicosMes: 40,
    documentoUrl: 'https://drive.google.com/drive/folders/1kqL7wDSKDJhtFTOl9_iWF8Y2-XzPYftU'
  }
];

export const INITIAL_ORDENS_SERVICO: OrdemServico[] = [
  {
    id: 'OS-001',
    registroInterno: 'REG-20261117-001',
    numeroOS: '001/2026',
    dataEmissao: '2026-11-17',
    dataConclusao: '2026-11-17',
    cliente: 'Pablo Fernandes Rodas',
    telefone: '(71) 99691-2824',
    cpfCnpj: '',
    endereco: 'Vila de Abrantes, Camaçari/BA',
    veiculo: 'Fiat Argo Drive 2020 1.0',
    placa: 'RGD4E31',
    cor: 'Branco',
    kmAtual: 190338,
    proximaTrocaKm: 200338,
    executanteId: 'MEC-ARTHUR',
    executanteNome: '62.401.107 Arthur dos Santos Nascimento',
    executanteCnpj: '62.401.107/0001-07',
    origemCliente: 'Cliente da Loja',
    formaPagamento: 'Pix',
    statusPagamento: 'Pago no Caixa',
    valorPago: 2322.75,
    observacoes: 'Alinhamento e balanceamento em linha única de R$ 80,00. Montagem dos 2 pneus concedida como cortesia integral (R$ 40,00 abatidos).',
    itens: [
      { id: 'REG-20261117-001-P01', tipo: 'Produto', sku: 'PNEU-175-65-14', descricao: 'Pneu 175/65 R14 Hifly', quantidade: 2, unidade: 'un.', precoUnitario: 386.00, custoUnitario: 269.90, desconto: 0, valorConfirmado: 'Confirmado', execucao: 'Concluído', regraComissao: 'LOJA_30' },
      { id: 'REG-20261117-001-P02', tipo: 'Produto', sku: 'JT-EST-001', descricao: 'Óleo de motor Lubrax 5W30', quantidade: 3, unidade: 'L', precoUnitario: 59.00, custoUnitario: 28.55, desconto: 0, valorConfirmado: 'Confirmado', execucao: 'Concluído', regraComissao: 'LOJA_30' },
      { id: 'REG-20261117-001-P03', tipo: 'Produto', sku: 'FIL-WEGA-COMB', descricao: 'Filtro de combustível Wega', quantidade: 1, unidade: 'un.', precoUnitario: 37.00, custoUnitario: 18.00, desconto: 0, valorConfirmado: 'Confirmado', execucao: 'Concluído', regraComissao: 'LOJA_30' },
      { id: 'REG-20261117-001-P04', tipo: 'Produto', sku: 'JT-EST-014', descricao: 'Aditivo para radiador Paraflu', quantidade: 1, unidade: 'un.', precoUnitario: 49.00, custoUnitario: 24.00, desconto: 0, valorConfirmado: 'Confirmado', execucao: 'Concluído', regraComissao: 'LOJA_30' },
      { id: 'REG-20261117-001-P05', tipo: 'Produto', sku: 'JT-EST-019', descricao: 'Filtro de óleo Wega', quantidade: 1, unidade: 'un.', precoUnitario: 39.00, custoUnitario: 19.00, desconto: 0, valorConfirmado: 'Confirmado', execucao: 'Concluído', regraComissao: 'LOJA_30' },
      { id: 'REG-20261117-001-P06', tipo: 'Produto', sku: 'FIL-WEGA-AR', descricao: 'Filtro de ar do motor Wega', quantidade: 1, unidade: 'un.', precoUnitario: 49.00, custoUnitario: 24.00, desconto: 0, valorConfirmado: 'Confirmado', execucao: 'Concluído', regraComissao: 'LOJA_30' },
      { id: 'REG-20261117-001-P07', tipo: 'Produto', sku: 'COX-ARGO-DIR', descricao: 'Coxim do motor lado direito', quantidade: 1, unidade: 'un.', precoUnitario: 520.75, custoUnitario: 340.00, desconto: 0, valorConfirmado: 'Confirmado', execucao: 'Concluído', regraComissao: 'LOJA_30' },
      { id: 'REG-20261117-001-P08', tipo: 'Produto', sku: 'FIL-CAB-ARGO', descricao: 'Filtro de cabine / ar-condicionado', quantidade: 1, unidade: 'un.', precoUnitario: 39.00, custoUnitario: 18.00, desconto: 0, valorConfirmado: 'Confirmado', execucao: 'Concluído', regraComissao: 'LOJA_30' },
      { id: 'REG-20261117-001-S01', tipo: 'Serviço', descricao: 'Regulagem da caixa de direção', quantidade: 1, unidade: 'serviço', precoUnitario: 180.00, custoUnitario: 0, desconto: 0, valorConfirmado: 'Confirmado', execucao: 'Concluído', regraComissao: 'LOJA_30' },
      { id: 'REG-20261117-001-S02', tipo: 'Serviço', descricao: 'Troca do coxim do motor lado direito', quantidade: 1, unidade: 'serviço', precoUnitario: 150.00, custoUnitario: 0, desconto: 0, valorConfirmado: 'Confirmado', execucao: 'Concluído', regraComissao: 'LOJA_30' },
      { id: 'REG-20261117-001-S03', tipo: 'Serviço', descricao: 'Extração do parafuso do cárter', quantidade: 1, unidade: 'serviço', precoUnitario: 50.00, custoUnitario: 0, desconto: 0, valorConfirmado: 'Confirmado', execucao: 'Concluído', regraComissao: 'LOJA_30' },
      { id: 'REG-20261117-001-S04', tipo: 'Serviço', descricao: 'Troca de óleo e dos filtros - pacote', quantidade: 1, unidade: 'pacote', precoUnitario: 180.00, custoUnitario: 0, desconto: 0, valorConfirmado: 'Confirmado', execucao: 'Concluído', regraComissao: 'LOJA_30' },
      { id: 'REG-20261117-001-S05', tipo: 'Serviço', descricao: 'Alinhamento + balanceamento - pacote', quantidade: 1, unidade: 'pacote', precoUnitario: 80.00, custoUnitario: 0, desconto: 0, valorConfirmado: 'Confirmado', execucao: 'Concluído', regraComissao: 'LOJA_30' },
      { id: 'REG-20261117-001-S06', tipo: 'Serviço', descricao: 'Montagem de pneus - cortesia integral (2 pneus)', quantidade: 2, unidade: 'pneus', precoUnitario: 20.00, custoUnitario: 0, desconto: 40.00, cortesia: true, valorConfirmado: 'Confirmado', execucao: 'Concluído', regraComissao: 'LOJA_30' }
    ]
  },
  {
    id: 'OS-002',
    registroInterno: 'MINUTA-01',
    numeroOS: '002/2026',
    dataEmissao: '2026-11-18',
    dataConclusao: '2026-11-18',
    cliente: 'Nadilson',
    telefone: '(71) 99999-0002',
    veiculo: 'Hyundai ix35',
    placa: 'JRYZE24',
    executanteId: 'MEC-ARTHUR',
    executanteNome: '62.401.107 Arthur dos Santos Nascimento',
    executanteCnpj: '62.401.107/0001-07',
    origemCliente: 'Cliente da Loja',
    formaPagamento: 'Pix',
    statusPagamento: 'Pago no Caixa',
    valorPago: 70.00,
    observacoes: 'Substituição das pastilhas dianteiras com material trazido pelo cliente.',
    itens: [
      { id: 'MINUTA-01-S01', tipo: 'Serviço', descricao: 'Substituição das pastilhas dianteiras - material do cliente', quantidade: 1, unidade: 'serviço', precoUnitario: 70.00, custoUnitario: 0, desconto: 0, valorConfirmado: 'Confirmado', execucao: 'Concluído', regraComissao: 'LOJA_30' }
    ]
  },
  {
    id: 'OS-003',
    registroInterno: 'MINUTA-02',
    numeroOS: '003/2026',
    dataEmissao: '2026-11-18',
    dataConclusao: '2026-11-18',
    cliente: 'Valfredo',
    telefone: '(71) 99705-5060',
    veiculo: 'Renault Kwid',
    placa: 'RPB6579',
    executanteId: 'MEC-ARTHUR',
    executanteNome: '62.401.107 Arthur dos Santos Nascimento',
    executanteCnpj: '62.401.107/0001-07',
    origemCliente: 'Indicação do Profissional',
    formaPagamento: 'A Prazo',
    statusPagamento: 'A Receber (Prazo)',
    valorPago: 0,
    observacoes: 'Cliente a prazo (CP-20261118-001): vencimento em 20/11/2026, limite 22/11/2026. Registrar no caixa apenas após confirmação.',
    itens: [
      { id: 'MINUTA-02-S01', tipo: 'Serviço', descricao: 'Troca de óleo - somente mão de obra; material do cliente', quantidade: 1, unidade: 'serviço', precoUnitario: 70.00, custoUnitario: 0, desconto: 0, valorConfirmado: 'Confirmado', execucao: 'Concluído', regraComissao: 'INDICACAO_40' }
    ]
  },
  {
    id: 'OS-004',
    registroInterno: 'MINUTA-03',
    numeroOS: '004/2026',
    dataEmissao: '2026-11-18',
    dataConclusao: '2026-11-18',
    cliente: 'Atendimento Voyage (Dia 18/11)',
    telefone: '(71) 98888-0004',
    veiculo: 'Volkswagen Voyage',
    placa: 'VOY1811',
    executanteId: 'MEC-RODRIGO',
    executanteNome: 'Rodrigo',
    executanteCnpj: 'A formalizar',
    origemCliente: 'Cliente da Loja',
    formaPagamento: 'Pix',
    statusPagamento: 'Pendente Conciliação',
    valorPago: 40.00,
    observacoes: 'Alinhamento final de R$ 40,00 confirmado (desconto R$ 20). Cambagem de R$ 150,00 lançada como provisória.',
    itens: [
      { id: 'MINUTA-03-S01', tipo: 'Serviço', descricao: 'Alinhamento de direção (ref. R$ 60,00; final R$ 40,00)', quantidade: 1, unidade: 'serviço', precoUnitario: 60.00, custoUnitario: 0, desconto: 20.00, valorConfirmado: 'Confirmado', execucao: 'Concluído', regraComissao: 'LOJA_30' },
      { id: 'MINUTA-03-S02', tipo: 'Serviço', descricao: 'Cambagem - valor de referência', quantidade: 1, unidade: 'serviço', precoUnitario: 150.00, custoUnitario: 0, desconto: 0, valorConfirmado: 'Provisório', execucao: 'Concluído', regraComissao: 'LOJA_30' }
    ]
  },
  {
    id: 'OS-005',
    registroInterno: 'REG-20261119-JORGE',
    numeroOS: '007/2026',
    dataEmissao: '2026-11-19',
    dataConclusao: '2026-11-19',
    cliente: 'Jorge',
    telefone: '(71) 99111-1911',
    veiculo: 'Ford Fiesta 2007 Branco',
    placa: 'JRF7515',
    executanteId: 'MEC-ARTHUR',
    executanteNome: '62.401.107 Arthur dos Santos Nascimento',
    executanteCnpj: '62.401.107/0001-07',
    origemCliente: 'Cliente da Loja',
    formaPagamento: 'Cartão',
    statusPagamento: 'Pago no Caixa',
    valorPago: 404.00,
    observacoes: 'Kit completo de revisão de óleo, 3 filtros e pacote de alinhamento + balanceamento.',
    itens: [
      { id: 'REG-20261119-JORGE-P01', tipo: 'Produto', sku: 'JT-EST-002', descricao: 'Óleo de motor (4 unidades)', quantidade: 4, unidade: 'un.', precoUnitario: 55.00, custoUnitario: 27.15, desconto: 0, valorConfirmado: 'Confirmado', execucao: 'Concluído', regraComissao: 'LOJA_30' },
      { id: 'REG-20261119-JORGE-P02', tipo: 'Produto', descricao: 'Filtro de óleo Fiesta', quantidade: 1, unidade: 'un.', precoUnitario: 28.00, custoUnitario: 14.00, desconto: 0, valorConfirmado: 'Confirmado', execucao: 'Concluído', regraComissao: 'LOJA_30' },
      { id: 'REG-20261119-JORGE-P03', tipo: 'Produto', descricao: 'Filtro de ar do motor Fiesta', quantidade: 1, unidade: 'un.', precoUnitario: 39.00, custoUnitario: 19.00, desconto: 0, valorConfirmado: 'Confirmado', execucao: 'Concluído', regraComissao: 'LOJA_30' },
      { id: 'REG-20261119-JORGE-P04', tipo: 'Produto', descricao: 'Filtro de combustível Fiesta', quantidade: 1, unidade: 'un.', precoUnitario: 37.00, custoUnitario: 18.00, desconto: 0, valorConfirmado: 'Confirmado', execucao: 'Concluído', regraComissao: 'LOJA_30' },
      { id: 'REG-20261119-JORGE-S01', tipo: 'Serviço', descricao: 'Alinhamento + balanceamento - pacote', quantidade: 1, unidade: 'pacote', precoUnitario: 80.00, custoUnitario: 0, desconto: 0, valorConfirmado: 'Confirmado', execucao: 'Concluído', regraComissao: 'LOJA_30' }
    ]
  },
  {
    id: 'OS-006',
    registroInterno: 'PREV-20261121-DIOGO',
    numeroOS: '008/2026',
    dataEmissao: '2026-11-21',
    cliente: 'Diogo',
    telefone: '(71) 99222-2111',
    veiculo: 'Fiat Palio 2010',
    placa: 'APR6829',
    executanteId: 'MEC-ARTHUR',
    executanteNome: '62.401.107 Arthur dos Santos Nascimento',
    executanteCnpj: '62.401.107/0001-07',
    origemCliente: 'Cliente da Loja',
    formaPagamento: 'A definir',
    statusPagamento: 'Pendente Conciliação',
    valorPago: 0,
    observacoes: 'Orçamento provisório emitido em 21/11/2026. Verificação de óleo será abatida caso realize troca completa.',
    itens: [
      { id: 'PREV-20261121-DIOGO-S01', tipo: 'Serviço', descricao: 'Troca de dois polos/terminais de bateria (R$ 30 cada)', quantidade: 2, unidade: 'un.', precoUnitario: 30.00, custoUnitario: 0, desconto: 0, valorConfirmado: 'Provisório', execucao: 'A confirmar', regraComissao: 'LOJA_30' },
      { id: 'PREV-20261121-DIOGO-S02', tipo: 'Serviço', descricao: 'Verificação de óleo (excluir se houver troca)', quantidade: 1, unidade: 'serviço', precoUnitario: 40.00, custoUnitario: 0, desconto: 0, valorConfirmado: 'Provisório', execucao: 'A confirmar', regraComissao: 'LOJA_30' },
      { id: 'PREV-20261121-DIOGO-P01', tipo: 'Produto', sku: 'JT-EST-019', descricao: 'Filtro (motor Fire) - referência', quantidade: 1, unidade: 'un.', precoUnitario: 39.99, custoUnitario: 19.00, desconto: 0, valorConfirmado: 'Provisório', execucao: 'A confirmar', regraComissao: 'LOJA_30' }
    ]
  },
  {
    id: 'OS-007',
    registroInterno: 'REG-20261121-ROGERIO',
    numeroOS: '009/2026',
    dataEmissao: '2026-11-21',
    dataConclusao: '2026-11-21',
    cliente: 'Rogério',
    telefone: '(71) 99333-4344',
    veiculo: 'Volkswagen Gol G5',
    placa: 'NZY4344',
    executanteId: 'MEC-RODRIGO',
    executanteNome: 'Rodrigo',
    executanteCnpj: 'A formalizar',
    origemCliente: 'Cliente da Loja',
    formaPagamento: 'Pix',
    statusPagamento: 'Pago no Caixa',
    valorPago: 80.00,
    observacoes: 'OS registrada no Drive em 21/11/2026 e 24/11/2026 (Gol G5 NZY4344).',
    itens: [
      { id: 'REG-20261121-ROG-S01', tipo: 'Serviço', descricao: 'Alinhamento + balanceamento - pacote Gol G5', quantidade: 1, unidade: 'pacote', precoUnitario: 80.00, custoUnitario: 0, desconto: 0, valorConfirmado: 'Confirmado', execucao: 'Concluído', regraComissao: 'LOJA_30' }
    ]
  }
];

// Todos os 82 SKUs reais mapeados na planilha Planejamento_Inicial_Dezembro_2026-T.xlsm (288 unidades)
export const INITIAL_INVENTORY: InventoryItem[] = [
  // Óleos de motor (45 un)
  { sku: 'JT-EST-001', categoria: 'Óleo de motor', produto: 'Óleo de motor Sintético', marca: 'Lubrax', especificacao: '5W30', quantidade: 13, custoUnitario: 28.55, precoVendaRef: 59.00, precoSaldao: 49.90, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Fiat Argo, Onix, HB20, Ford Ka, Prisma', anoMotor: 'Motores 1.0 / 1.4 modernos', observacoes: 'Destaque do Saldão de Natal (usado na OS do Argo RGD4E31).', curva: 'A' },
  { sku: 'JT-EST-002', categoria: 'Óleo de motor', produto: 'Óleo de motor Mineral', marca: 'Mobil', especificacao: '20W50', quantidade: 9, custoUnitario: 24.50, precoVendaRef: 48.00, precoSaldao: 39.90, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Gol, Uno Mille, Palio, Celta, Classic', anoMotor: 'Motores alta km / até 2014', observacoes: 'Alta saída na frota popular de Camaçari.', curva: 'A' },
  { sku: 'JT-EST-003', categoria: 'Óleo de motor', produto: 'Óleo de motor Sintético', marca: 'Radnaq', especificacao: '0W20', quantidade: 14, custoUnitario: 26.00, precoVendaRef: 52.00, precoSaldao: 42.90, avaliacaoTecnica: 'Pendente', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Argo Firefly, Kwid, HB20, Onix Turbo', anoMotor: 'Conferir API/ACEA no rótulo', observacoes: '14 unidades contadas; ideal para combo troca de óleo de fim de ano.', curva: 'A' },
  { sku: 'JT-EST-004', categoria: 'Óleo de motor', produto: 'Óleo de motor Sintético', marca: 'Ipiranga', especificacao: '0W20', quantidade: null, custoUnitario: 29.00, precoVendaRef: 58.00, precoSaldao: 48.90, avaliacaoTecnica: 'Divergência / Conferir', triagemComercial: 'Segregar / Validar', aplicacaoVeiculos: 'Veículos 3 cilindros modernos', anoMotor: 'Quantidade pendente de conferência', observacoes: 'Quantidade não informada na contagem de 26/11; preencher após conferência física.', curva: 'B' },
  { sku: 'JT-EST-005', categoria: 'Óleo de motor', produto: 'Óleo de motor Mineral', marca: 'Shell', especificacao: '20W50', quantidade: 9, custoUnitario: 25.00, precoVendaRef: 49.00, precoSaldao: 41.90, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'VW Gol, Voyage, Fox, Fiat Uno, Palio', anoMotor: 'Motores 8V tradicionais', observacoes: '9 unidades prontas para pacote promocional.', curva: 'A' },
  // Fluido de transmissão ATF (8 un)
  { sku: 'JT-EST-006', categoria: 'Fluido de transmissão ATF', produto: 'Fluido ATF Direção/Transmissão', marca: 'Lubrax', especificacao: 'ATF TDX', quantidade: 5, custoUnitario: 26.00, precoVendaRef: 52.00, precoSaldao: 44.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Direção hidráulica e câmbio automático', anoMotor: 'Conferir Dexron', observacoes: 'Ótimo complemento para serviços de caixa de direção.', curva: 'B' },
  { sku: 'JT-EST-007', categoria: 'Fluido de transmissão ATF', produto: 'Fluido ATF', marca: 'UNI', especificacao: 'ATF', quantidade: 3, custoUnitario: 21.00, precoVendaRef: 42.00, precoSaldao: 35.00, avaliacaoTecnica: 'Pendente', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Direção hidráulica geral', anoMotor: 'Especificação ATF a confirmar', observacoes: '3 unidades em estoque antigo.', curva: 'C' },
  // Lubrificante de transmissão (7 un)
  { sku: 'JT-EST-008', categoria: 'Lubrificante de transmissão', produto: 'Óleo de Câmbio Manual', marca: 'Hexlub', especificacao: 'API GL-5 90', quantidade: 5, custoUnitario: 24.00, precoVendaRef: 48.00, precoSaldao: 38.00, avaliacaoTecnica: 'Pendente', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Câmbio manual / diferencial', anoMotor: 'Confirmar classe API e viscosidade', observacoes: '5 unidades contadas.', curva: 'C' },
  { sku: 'JT-EST-009', categoria: 'Lubrificante de transmissão', produto: 'Óleo de Câmbio Manual', marca: 'UNI', especificacao: 'API GL-4', quantidade: 2, custoUnitario: 24.00, precoVendaRef: 48.00, precoSaldao: 38.00, avaliacaoTecnica: 'Pendente', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Câmbio manual VW / Fiat / GM', anoMotor: 'API GL-4', observacoes: '2 unidades contadas.', curva: 'C' },
  // Fluido de freio (28 un)
  { sku: 'JT-EST-010', categoria: 'Fluido de freio', produto: 'Fluido de Freio', marca: 'Diversas', especificacao: 'DOT 3 (500ml)', quantidade: 18, custoUnitario: 12.00, precoVendaRef: 28.00, precoSaldao: 22.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Gol, Uno, Palio, Celta, Classic, Fiesta', anoMotor: 'Sistemas DOT 3', observacoes: '18 unidades! Excelente para combo de revisão de freios e sangria.', curva: 'A' },
  { sku: 'JT-EST-011', categoria: 'Fluido de freio', produto: 'Fluido de Freio Original', marca: 'Volkswagen', especificacao: 'DOT 4', quantidade: 10, custoUnitario: 18.00, precoVendaRef: 42.00, precoSaldao: 34.90, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'VW Gol G5/G6/G7, Fox, Voyage, Polo, Onix, Argo', anoMotor: 'Sistemas ABS / DOT 4', observacoes: '10 unidades de alta percepção de valor.', curva: 'A' },
  // Água desmineralizada (23 un)
  { sku: 'JT-EST-012', categoria: 'Água desmineralizada', produto: 'Água Desmineralizada 1L', marca: 'Braspure', especificacao: 'Purificada Arrefecimento', quantidade: 12, custoUnitario: 4.50, precoVendaRef: 12.00, precoSaldao: 9.90, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Todos os veículos (Combo Arrefecimento)', anoMotor: 'Universal', observacoes: 'Venda casada obrigatória com aditivo Paraflu / AdibraXX.', curva: 'A' },
  { sku: 'JT-EST-013', categoria: 'Água desmineralizada', produto: 'Água Desmineralizada 1L', marca: 'A22', especificacao: 'Purificada Arrefecimento', quantidade: 11, custoUnitario: 4.50, precoVendaRef: 12.00, precoSaldao: 9.90, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Todos os veículos (Combo Arrefecimento)', anoMotor: 'Universal', observacoes: '11 unidades prontas para o Saldão de Revisão de Férias.', curva: 'A' },
  // Aditivo de arrefecimento (22 un)
  { sku: 'JT-EST-014', categoria: 'Aditivo de arrefecimento', produto: 'Aditivo para Radiador', marca: 'Paraflu', especificacao: 'Concentrado / Pronto Uso', quantidade: 2, custoUnitario: 24.00, precoVendaRef: 49.00, precoSaldao: 44.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Estoque Giro Normal', aplicacaoVeiculos: 'Linha Fiat (Argo, Mobi, Strada, Palio, Toro) e Geral', anoMotor: 'Universal', observacoes: 'Apenas 2 un restantes (1 vendida na OS do Pablo). Recomprar!', curva: 'A' },
  { sku: 'JT-EST-015', categoria: 'Aditivo de arrefecimento', produto: 'Aditivo de Arrefecimento', marca: 'AdibraXX', especificacao: 'Radiador 1L', quantidade: 10, custoUnitario: 11.00, precoVendaRef: 28.00, precoSaldao: 21.90, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Revisão de Arrefecimento Pré-Viagem', anoMotor: 'Universal', observacoes: '10 unidades para queima no pacote de limpeza de arrefecimento.', curva: 'B' },
  { sku: 'JT-EST-016', categoria: 'Aditivo de arrefecimento', produto: 'Aditivo de Arrefecimento', marca: 'Orbe', especificacao: 'Radiador 1L', quantidade: 10, custoUnitario: 11.00, precoVendaRef: 28.00, precoSaldao: 21.90, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Revisão de Arrefecimento Pré-Viagem', anoMotor: 'Universal', observacoes: '10 unidades para queima no Saldão de Natal.', curva: 'B' },
  // Filtros de óleo (25 un)
  { sku: 'JT-EST-017', categoria: 'Filtro de óleo', produto: 'Filtro de Óleo Blindado', marca: 'Tecfil', especificacao: 'PSL560', quantidade: 7, custoUnitario: 15.50, precoVendaRef: 38.00, precoSaldao: 32.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Volkswagen Gol, Voyage, Fox, Saveiro (EA111)', anoMotor: 'Motores VW 1.0 / 1.6 EA111', observacoes: 'Carro #1 da frota de Camaçari (3.252 veículos) e Lauro (2.147).', curva: 'A' },
  { sku: 'JT-EST-018', categoria: 'Filtro de óleo', produto: 'Filtro de Óleo', marca: 'Tecfil', especificacao: 'PSL77 (PL77)', quantidade: 6, custoUnitario: 16.00, precoVendaRef: 39.00, precoSaldao: 33.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Renault Kwid, Sandero, Logan', anoMotor: 'Motores Renault 1.0 / 1.6', observacoes: '6 unidades para frota Renault / motoristas de aplicativo.', curva: 'A' },
  { sku: 'JT-EST-019', categoria: 'Filtro de óleo', produto: 'Filtro de Óleo', marca: 'Tecfil', especificacao: 'PSL55', quantidade: 4, custoUnitario: 15.00, precoVendaRef: 38.00, precoSaldao: 32.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Fiat Uno, Palio, Strada, Siena, Mobi (Motor Fire)', anoMotor: 'Motores Fiat Fire 1.0 / 1.4', observacoes: 'Altíssimo giro na região.', curva: 'A' },
  { sku: 'JT-EST-020', categoria: 'Filtro de óleo', produto: 'Filtro de Óleo', marca: 'Tecfil', especificacao: 'PSL78', quantidade: 2, custoUnitario: 16.50, precoVendaRef: 39.00, precoSaldao: 33.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Estoque Giro Normal', aplicacaoVeiculos: 'Renault Clio, Sandero, Duster', anoMotor: 'Linha Renault', observacoes: '2 unidades disponíveis.', curva: 'B' },
  { sku: 'JT-EST-021', categoria: 'Filtro de óleo', produto: 'Filtro de Óleo Refil', marca: 'Tecfil', especificacao: 'PEL674', quantidade: 1, custoUnitario: 22.00, precoVendaRef: 49.00, precoSaldao: 39.90, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Chevrolet Cruze, Tracker, Sonic', anoMotor: 'Ecotec 1.8', observacoes: '1 unidade em estoque.', curva: 'C' },
  { sku: 'JT-EST-022', categoria: 'Filtro de óleo', produto: 'Filtro de Óleo', marca: 'Tecfil', especificacao: 'PSL129', quantidade: 4, custoUnitario: 18.00, precoVendaRef: 42.00, precoSaldao: 35.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Toyota Corolla, Etios, Yaris', anoMotor: 'Linha Toyota', observacoes: '4 unidades prontas para combo troca de óleo.', curva: 'B' },
  { sku: 'JT-EST-023', categoria: 'Filtro de óleo', produto: 'Filtro de Óleo', marca: 'Tecfil', especificacao: 'PSL565', quantidade: 1, custoUnitario: 16.00, precoVendaRef: 38.00, precoSaldao: 30.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Volkswagen Gol, Parati, Saveiro, Santana (Motor AP)', anoMotor: 'Motor VW AP 1.6 / 1.8 / 2.0', observacoes: '1 unidade em estoque.', curva: 'C' },
  // Direção — Terminais Axiais ZM (56 SKUs / 130 unidades contadas em 26/11/2026)
  { sku: 'JT-EST-024', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.124.03', quantidade: 4, custoUnitario: 48.00, precoVendaRef: 115.00, precoSaldao: 95.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Chevrolet Corsa, Montana, Meriva', anoMotor: 'Corsa 2002–2012; Montana 2004–2010; Meriva 2003–2004', observacoes: 'Contagem confirmada: 4 caixas.', curva: 'B' },
  { sku: 'JT-EST-025', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.110.20', quantidade: 4, custoUnitario: 52.00, precoVendaRef: 125.00, precoSaldao: 105.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Estoque Giro Normal', aplicacaoVeiculos: 'Fiat Mobi, Novo Uno', anoMotor: 'Mobi 2017+; Uno 2017–2021', observacoes: 'Frota alvo de motoristas de aplicativo ("Ratos da Pista").', curva: 'A' },
  { sku: 'JT-EST-026', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.116.44', quantidade: 2, custoUnitario: 58.00, precoVendaRef: 138.00, precoSaldao: 115.00, avaliacaoTecnica: 'Divergência / Conferir', triagemComercial: 'Segregar / Validar', aplicacaoVeiculos: 'Honda Civic', anoMotor: '2007–2011 (etiqueta) vs 2007–2021 (anotação)', observacoes: 'Conferir ano exato no catálogo ZM antes de aplicar.', curva: 'B' },
  { sku: 'JT-EST-027', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.116.48', quantidade: 1, custoUnitario: 55.00, precoVendaRef: 130.00, precoSaldao: 110.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Toyota Etios', anoMotor: '2012–2016', observacoes: 'Etiqueta IMG_5566 confirmada.', curva: 'B' },
  { sku: 'JT-EST-028', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.110.12', quantidade: 2, custoUnitario: 46.00, precoVendaRef: 110.00, precoSaldao: 89.00, avaliacaoTecnica: 'Divergência / Conferir', triagemComercial: 'Segregar / Validar', aplicacaoVeiculos: 'Fiat Brava, Marea, Strada (conferir)', anoMotor: '1999–2003', observacoes: 'Divergência entre anotação (Strada) e etiqueta (Brava/Marea).', curva: 'C' },
  { sku: 'JT-EST-029', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.110.10', quantidade: 2, custoUnitario: 49.00, precoVendaRef: 118.00, precoSaldao: 98.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Estoque Giro Normal', aplicacaoVeiculos: 'Fiat Novo Uno', anoMotor: '2011–2016', observacoes: 'Conferido em 26/11/2026.', curva: 'A' },
  { sku: 'JT-EST-030', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.116.51', quantidade: 2, custoUnitario: 52.00, precoVendaRef: 120.00, precoSaldao: 95.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Honda Civic', anoMotor: '1997–2000', observacoes: 'Atualizado para 2 unidades.', curva: 'C' },
  { sku: 'JT-EST-031', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.116.41', quantidade: 2, custoUnitario: 56.00, precoVendaRef: 135.00, precoSaldao: 110.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Honda Civic New Civic', anoMotor: '2007–2011', observacoes: '2 unidades conferidas.', curva: 'B' },
  { sku: 'JT-EST-032', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.116.53', quantidade: 2, custoUnitario: 64.00, precoVendaRef: 155.00, precoSaldao: 129.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Honda Civic G10', anoMotor: '2017–2021', observacoes: '2 unidades conferidas.', curva: 'B' },
  { sku: 'JT-EST-033', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.110.53', quantidade: 1, custoUnitario: 54.00, precoVendaRef: 128.00, precoSaldao: 105.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Citroën Aircross', anoMotor: '2011–2015', observacoes: 'Corrigida associação anterior (Linea -> Aircross).', curva: 'C' },
  { sku: 'JT-EST-034', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.110.55', quantidade: 2, custoUnitario: 52.00, precoVendaRef: 125.00, precoSaldao: 105.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Estoque Giro Normal', aplicacaoVeiculos: 'Renault Logan, Sandero, Stepway', anoMotor: 'Logan 2014+; Sandero 2015–2023; Stepway 2020+', observacoes: 'Alta demanda em motoristas de aplicativo.', curva: 'A' },
  { sku: 'JT-EST-035', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.110.03', quantidade: 8, custoUnitario: 54.00, precoVendaRef: 135.00, precoSaldao: 112.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Fiat Argo, Fiat Cronos', anoMotor: 'Argo 2016+; Cronos 2018+', observacoes: '8 unidades! Ideal para campanha de suspensão + alinhamento da linha Argo.', curva: 'A' },
  { sku: 'JT-EST-036', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.114.15', quantidade: 7, custoUnitario: 52.00, precoVendaRef: 129.00, precoSaldao: 108.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Chevrolet Onix, Spin, Prisma, Cobalt, Joy Plus', anoMotor: 'Onix 2012–2019; Spin 2017+; Prisma 2014–2019; Cobalt 2017–2020', observacoes: '7 unidades! Carro #2 mais emplacado de Camaçari e Lauro de Freitas.', curva: 'A' },
  { sku: 'JT-EST-037', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.114.03', quantidade: 2, custoUnitario: 45.00, precoVendaRef: 110.00, precoSaldao: 92.00, avaliacaoTecnica: 'Divergência / Conferir', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Chevrolet Celta, Corsa, Classic, Prisma', anoMotor: 'Celta 2001–2016; Classic 2003–2016; Prisma 2007–2012', observacoes: 'Mantidas 2 unidades (conferir se há 1 ou 2 na prateleira).', curva: 'A' },
  { sku: 'JT-EST-038', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.110.40', quantidade: 2, custoUnitario: 48.00, precoVendaRef: 115.00, precoSaldao: 95.00, avaliacaoTecnica: 'Pendente', triagemComercial: 'Segregar / Validar', aplicacaoVeiculos: 'Fiat / Alfa Romeo', anoMotor: 'Confirmar modelo pelo código ZM', observacoes: '2 unidades contadas.', curva: 'C' },
  { sku: 'JT-EST-039', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.112.07', quantidade: 4, custoUnitario: 50.00, precoVendaRef: 122.00, precoSaldao: 102.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Volkswagen CrossFox, Fox, Gol, Polo', anoMotor: 'Gol 2009–2023; Fox 2004–2014; Polo 2002–2015', observacoes: '4 unidades para a linha VW Gol/Fox (líder de frota local).', curva: 'A' },
  { sku: 'JT-EST-040', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.112.04', quantidade: 3, custoUnitario: 50.00, precoVendaRef: 122.00, precoSaldao: 102.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Volkswagen Gol, Saveiro', anoMotor: 'Gol 2013–2016; Saveiro 2010+', observacoes: '3 unidades prontas para venda.', curva: 'A' },
  { sku: 'JT-EST-041', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.112.01', quantidade: 5, custoUnitario: 52.00, precoVendaRef: 125.00, precoSaldao: 105.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Volkswagen Fox, SpaceFox', anoMotor: 'Fox 2015+; SpaceFox 2015–2023', observacoes: '5 unidades conferidas.', curva: 'B' },
  { sku: 'JT-EST-042', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.112.14', quantidade: 1, custoUnitario: 50.00, precoVendaRef: 120.00, precoSaldao: 99.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Estoque Giro Normal', aplicacaoVeiculos: 'Volkswagen Gol, Saveiro', anoMotor: 'Gol 2013–2016; Saveiro 2010+', observacoes: 'Etiqueta lateral IMG_5581 legível.', curva: 'A' },
  { sku: 'JT-EST-043', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.112.12', quantidade: 2, custoUnitario: 46.00, precoVendaRef: 110.00, precoSaldao: 89.00, avaliacaoTecnica: 'Divergência / Conferir', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'VW Polo Classic, Seat Córdoba, Ibiza', anoMotor: '1995–2003', observacoes: 'IMG_5594 mostra 2 caixas.', curva: 'C' },
  { sku: 'JT-EST-044', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.110.05', quantidade: 2, custoUnitario: 44.00, precoVendaRef: 108.00, precoSaldao: 89.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Estoque Giro Normal', aplicacaoVeiculos: 'Fiat Uno Mille, Fiorino', anoMotor: 'Uno 1991–2013', observacoes: '2 unidades para Uno Mille / Fiorino.', curva: 'A' },
  { sku: 'JT-EST-045', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.110.58', quantidade: 3, custoUnitario: 52.00, precoVendaRef: 125.00, precoSaldao: 105.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Renault Sandero', anoMotor: 'Confirmar faixa de ano', observacoes: 'Atualizado para 3 unidades em 26/11.', curva: 'A' },
  { sku: 'JT-EST-046', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.210.02', quantidade: 3, custoUnitario: 68.00, precoVendaRef: 165.00, precoSaldao: 139.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Estoque Giro Normal', aplicacaoVeiculos: 'Fiat Toro, Jeep Renegade, Jeep Compass', anoMotor: 'Renegade 2015+; Toro 2016–2021; Compass 2016+', observacoes: 'Ticket alto! Forte presença em Lauro de Freitas e condomínios de Abrantes.', curva: 'A' },
  { sku: 'JT-EST-047', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.210.50', quantidade: 2, custoUnitario: 58.00, precoVendaRef: 140.00, precoSaldao: 118.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Renault Captur, Duster, Oroch', anoMotor: 'Duster 2012–2020; Oroch 2016+; Captur 2017–2020', observacoes: 'Absorveu antigo JT-EST-048.', curva: 'B' },
  { sku: 'JT-EST-049', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.110.07', quantidade: 1, custoUnitario: 50.00, precoVendaRef: 122.00, precoSaldao: 102.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Estoque Giro Normal', aplicacaoVeiculos: 'Fiat Fiorino, Grand Siena, Mobi, Novo Uno, Palio', anoMotor: '2012–2024', observacoes: 'Ampla aplicação na linha Fiat.', curva: 'A' },
  { sku: 'JT-EST-050', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.116.46', quantidade: 1, custoUnitario: 58.00, precoVendaRef: 138.00, precoSaldao: 115.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Honda Civic', anoMotor: '2012–2016', observacoes: '1 unidade conferida.', curva: 'B' },
  { sku: 'JT-EST-051', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.124.01', quantidade: 1, custoUnitario: 46.00, precoVendaRef: 112.00, precoSaldao: 94.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Estoque Giro Normal', aplicacaoVeiculos: 'Chevrolet Celta, Classic, Montana', anoMotor: 'Celta 2001–2016; Classic 2003–2016; Montana 2011–2021', observacoes: '1 unidade confirmada.', curva: 'A' },
  { sku: 'JT-EST-052', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.114.06', quantidade: 2, custoUnitario: 48.00, precoVendaRef: 116.00, precoSaldao: 96.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Chevrolet Agile, Montana', anoMotor: 'Agile 2009–2014; Montana 2011+', observacoes: '2 unidades conferidas.', curva: 'B' },
  { sku: 'JT-EST-053', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.124.32', quantidade: 2, custoUnitario: 44.00, precoVendaRef: 105.00, precoSaldao: 85.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Chevrolet Corsa, Tigra', anoMotor: 'Corsa 1994–1999', observacoes: '2 unidades conferidas.', curva: 'C' },
  { sku: 'JT-EST-054', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.114.11', quantidade: 1, custoUnitario: 44.00, precoVendaRef: 105.00, precoSaldao: 85.00, avaliacaoTecnica: 'Divergência / Conferir', triagemComercial: 'Segregar / Validar', aplicacaoVeiculos: 'Chevrolet Corsa, Tigra', anoMotor: '1994–1999', observacoes: 'Quantidade com rasura na folha manuscrita (confirmar se é 1 ou 4).', curva: 'C' },
  { sku: 'JT-EST-056', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.120.03', quantidade: 1, custoUnitario: 45.00, precoVendaRef: 110.00, precoSaldao: 92.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Estoque Giro Normal', aplicacaoVeiculos: 'Fiat Uno, Fiorino', anoMotor: 'Linha Uno/Fiorino', observacoes: '1 unidade conferida.', curva: 'B' },
  { sku: 'JT-EST-057', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.110.02', quantidade: 2, custoUnitario: 48.00, precoVendaRef: 118.00, precoSaldao: 98.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Estoque Giro Normal', aplicacaoVeiculos: 'Fiat Palio, Siena, Strada', anoMotor: 'Palio 2004–2016; Siena 2001–2016; Strada 1999–2021', observacoes: 'Forte demanda em utilitários Fiat Strada na região.', curva: 'A' },
  { sku: 'JT-EST-058', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.110.06', quantidade: 2, custoUnitario: 46.00, precoVendaRef: 112.00, precoSaldao: 92.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Fiat Palio, Siena G1', anoMotor: 'Palio 1996–2002; Siena 1997–2000', observacoes: '2 unidades conferidas.', curva: 'B' },
  { sku: 'JT-EST-059', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.110.01', quantidade: 1, custoUnitario: 50.00, precoVendaRef: 120.00, precoSaldao: 99.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Estoque Giro Normal', aplicacaoVeiculos: 'Fiat Grand Siena, Punto, Siena', anoMotor: 'Grand Siena 2013–2021; Punto 2008–2017', observacoes: '1 unidade conferida.', curva: 'B' },
  { sku: 'JT-EST-060', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.110.09', quantidade: 2, custoUnitario: 48.00, precoVendaRef: 118.00, precoSaldao: 98.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Estoque Giro Normal', aplicacaoVeiculos: 'Fiat Palio, Siena, Strada', anoMotor: 'Palio 2008–2023; Strada 2009–2013', observacoes: '2 unidades conferidas.', curva: 'A' },
  { sku: 'JT-EST-061', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.110.08', quantidade: 1, custoUnitario: 46.00, precoVendaRef: 112.00, precoSaldao: 92.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Fiat Palio, Palio Weekend, Siena', anoMotor: '1996–2007', observacoes: '1 unidade conferida.', curva: 'B' },
  { sku: 'JT-EST-062', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.114.17', quantidade: 2, custoUnitario: 56.00, precoVendaRef: 138.00, precoSaldao: 115.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Estoque Giro Normal', aplicacaoVeiculos: 'Chevrolet Novo Onix, Onix Plus', anoMotor: '2020 em diante', observacoes: 'Altíssimo giro em motoristas de aplicativo.', curva: 'A' },
  { sku: 'JT-EST-063', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.116.50', quantidade: 1, custoUnitario: 58.00, precoVendaRef: 138.00, precoSaldao: 115.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Honda Civic / City / Fit', anoMotor: '2009–2014', observacoes: '1 unidade conferida.', curva: 'B' },
  { sku: 'JT-EST-064', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.116.49', quantidade: 2, custoUnitario: 58.00, precoVendaRef: 138.00, precoSaldao: 115.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Honda Civic', anoMotor: 'Conferir faixa no catálogo', observacoes: '2 unidades conferidas.', curva: 'B' },
  { sku: 'JT-EST-065', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.110.13', quantidade: 1, custoUnitario: 48.00, precoVendaRef: 115.00, precoSaldao: 95.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Fiat Doblò', anoMotor: '2002–2008', observacoes: '1 unidade conferida.', curva: 'C' },
  { sku: 'JT-EST-066', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.110.14', quantidade: 2, custoUnitario: 48.00, precoVendaRef: 115.00, precoSaldao: 95.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Fiat Doblò', anoMotor: 'Conferir ano', observacoes: '2 unidades conferidas.', curva: 'C' },
  { sku: 'JT-EST-067', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.110.15', quantidade: 2, custoUnitario: 48.00, precoVendaRef: 115.00, precoSaldao: 95.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Fiat Doblò', anoMotor: '2002+', observacoes: '2 unidades conferidas.', curva: 'C' },
  { sku: 'JT-EST-068', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.110.52', quantidade: 2, custoUnitario: 54.00, precoVendaRef: 128.00, precoSaldao: 105.00, avaliacaoTecnica: 'Pendente', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Citroën Aircross, C3, C4 / Peugeot 2008', anoMotor: 'Conferir etiqueta', observacoes: '2 unidades contadas.', curva: 'B' },
  { sku: 'JT-EST-069', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.110.63', quantidade: 1, custoUnitario: 54.00, precoVendaRef: 128.00, precoSaldao: 105.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Citroën Aircross', anoMotor: '2012–2015', observacoes: '1 unidade conferida.', curva: 'C' },
  { sku: 'JT-EST-070', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.112.08', quantidade: 7, custoUnitario: 50.00, precoVendaRef: 124.00, precoSaldao: 102.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Volkswagen Gol G5/G6/G7, Voyage, Saveiro', anoMotor: 'Gol 2008+; Voyage 2008+; Saveiro 2009+', observacoes: '7 unidades! Peça campeã para a maior frota de Camaçari/Lauro.', curva: 'A' },
  { sku: 'JT-EST-071', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.114.54', quantidade: null, custoUnitario: 50.00, precoVendaRef: 120.00, precoSaldao: 99.00, avaliacaoTecnica: 'Divergência / Conferir', triagemComercial: 'Segregar / Validar', aplicacaoVeiculos: 'Linha Ford (a confirmar)', anoMotor: 'Quantidade não informada na folha', observacoes: 'Código isolado sem quantidade na folha manuscrita; conferir físico.', curva: 'C' },
  { sku: 'JT-EST-072', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.110.59', quantidade: 1, custoUnitario: 50.00, precoVendaRef: 120.00, precoSaldao: 99.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Estoque Giro Normal', aplicacaoVeiculos: 'Renault Logan, Sandero', anoMotor: '2008–2017', observacoes: '1 unidade conferida.', curva: 'A' },
  { sku: 'JT-EST-073', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.112.15', quantidade: 4, custoUnitario: 52.00, precoVendaRef: 125.00, precoSaldao: 105.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Volkswagen Fox, SpaceFox', anoMotor: 'Fox 2015+; SpaceFox 2015–2019', observacoes: '4 unidades conferidas.', curva: 'B' },
  { sku: 'JT-EST-074', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.114.5X (Ford A)', quantidade: 8, custoUnitario: 49.00, precoVendaRef: 119.00, precoSaldao: 98.00, avaliacaoTecnica: 'Divergência / Conferir', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Ford Fiesta, Ford Ka', anoMotor: 'Fiesta 2003–2014; Ka 2011–2023', observacoes: '8 unidades para Ford Ka/Fiesta (Top 3 e Top 7 da frota de Camaçari!). Confirmar último dígito na caixa.', curva: 'A' },
  { sku: 'JT-EST-075', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.114.08 (conf.)', quantidade: 1, custoUnitario: 48.00, precoVendaRef: 115.00, precoSaldao: 95.00, avaliacaoTecnica: 'Divergência / Conferir', triagemComercial: 'Segregar / Validar', aplicacaoVeiculos: 'Chevrolet Montana', anoMotor: 'Confirmar etiqueta', observacoes: 'Final do código com rasura.', curva: 'B' },
  { sku: 'JT-EST-076', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.114.53', quantidade: 1, custoUnitario: 45.00, precoVendaRef: 105.00, precoSaldao: 85.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Ford Fiesta Antigo', anoMotor: '1995–1999', observacoes: '1 unidade conferida.', curva: 'C' },
  { sku: 'JT-EST-077', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.114.55', quantidade: 2, custoUnitario: 50.00, precoVendaRef: 120.00, precoSaldao: 99.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Estoque Giro Normal', aplicacaoVeiculos: 'Ford EcoSport, Ka, Fiesta', anoMotor: '2003–2010', observacoes: '2 unidades para linha Ford RoCam.', curva: 'A' },
  { sku: 'JT-EST-078', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.114.60', quantidade: 2, custoUnitario: 52.00, precoVendaRef: 125.00, precoSaldao: 105.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Estoque Giro Normal', aplicacaoVeiculos: 'Ford New Fiesta, Novo Ka', anoMotor: 'Fiesta 2011+; Ka 2014+', observacoes: '2 unidades de alto giro.', curva: 'A' },
  { sku: 'JT-EST-079', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.134.57', quantidade: 3, custoUnitario: 48.00, precoVendaRef: 118.00, precoSaldao: 98.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Ford Fiesta', anoMotor: '2001–2007', observacoes: '3 unidades conferidas.', curva: 'B' },
  { sku: 'JT-EST-080', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.134.54', quantidade: 1, custoUnitario: 44.00, precoVendaRef: 100.00, precoSaldao: 80.00, avaliacaoTecnica: 'Pendente', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Ford Fiesta', anoMotor: 'Anos anteriores', observacoes: '1 unidade conferida.', curva: 'C' },
  { sku: 'JT-EST-081', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.134.60', quantidade: 1, custoUnitario: 48.00, precoVendaRef: 115.00, precoSaldao: 95.00, avaliacaoTecnica: 'Pendente', triagemComercial: 'Saldão de Natal', aplicacaoVeiculos: 'Ford Fiesta', anoMotor: 'Confirmar faixa', observacoes: '1 unidade conferida.', curva: 'B' },
  { sku: 'JT-EST-082', categoria: 'Direção', produto: 'Terminal Axial de Direção', marca: 'ZM', especificacao: '170.114.57', quantidade: 1, custoUnitario: 48.00, precoVendaRef: 118.00, precoSaldao: 98.00, avaliacaoTecnica: 'Apto / Validado', triagemComercial: 'Estoque Giro Normal', aplicacaoVeiculos: 'Ford Fiesta Street / RoCam', anoMotor: '2001–2007', observacoes: '1 unidade conferida (mesmo modelo da OS do Jorge!).', curva: 'B' }
];

// Cesta de Compras de Dezembro/2026 (R$ 8.882,00 detalhados + R$ 440,00 reserva = R$ 9.322,00)
export const INITIAL_PURCHASE_BASKET: PurchaseBasketItem[] = [
  { id: 'CMP-01', etapaAporte: '1ª Parcela (até 03/12)', fornecedor: 'LC Baterias / NL21 (Cral)', categoria: 'Baterias', skuMarca: 'Bateria D12 (45Ah/50Ah)', aplicacaoMedida: 'Frota popular (Gol, Uno, Palio, Onix, HB20, Kwid)', quantidade: 3, unidade: 'un.', precoUnitario: 220.00, custoTotal: 660.00, precoVendaSugerido: 369.00, situacao: 'Cesta Planejada', observacao: 'Compra à vista; confirmar CCA, polo e base de troca (casco).' },
  { id: 'CMP-02', etapaAporte: '1ª Parcela (até 03/12)', fornecedor: 'LC Baterias / NL21 (Cral)', categoria: 'Baterias', skuMarca: 'Bateria D24 (60Ah)', aplicacaoMedida: 'Sedãs, SUVs, Argo, Toro, Renegade, Corolla, ix35', quantidade: 3, unidade: 'un.', precoUnitario: 296.00, custoTotal: 888.00, precoVendaSugerido: 469.00, situacao: 'Cesta Planejada', observacao: 'Alta demanda em revisões de viagem e Socorro de Pista BA-099.' },
  { id: 'CMP-03', etapaAporte: '2ª Parcela (até 28/12)', fornecedor: 'Reserva Técnica Baterias', categoria: 'Baterias', skuMarca: 'Reserva Reposição Rápida Bateria', aplicacaoMedida: 'Reposição conforme giro de Natal (meta 20 un. em 90 dias)', quantidade: 2, unidade: 'un.', precoUnitario: 220.00, custoTotal: 440.00, precoVendaSugerido: 369.00, situacao: 'Cesta Planejada', observacao: 'Reserva de R$ 440,00 prevista na planilha de compras de 28/12.' },
  { id: 'CMP-04', etapaAporte: '1ª Parcela (até 03/12)', fornecedor: 'ATACADO JR PNEUS', categoria: 'Pneus', skuMarca: 'APLUS 175/65 R14', aplicacaoMedida: 'Fiat Argo, Palio, Siena, Uno, Ford Ka, Fiesta', quantidade: 4, unidade: 'un.', precoUnitario: 269.90, custoTotal: 1079.60, precoVendaSugerido: 386.00, situacao: 'Cotado', observacao: 'Medida exata vendida a R$ 386,00 na OS #001 (margem R$ 116,10/pneu).' },
  { id: 'CMP-05', etapaAporte: '1ª Parcela (até 03/12)', fornecedor: 'ATACADO JR PNEUS', categoria: 'Pneus', skuMarca: 'APLUS 185/65 R15', aplicacaoMedida: 'Chevrolet Onix, Prisma, HB20S, Sandero, Logan, Versa', quantidade: 4, unidade: 'un.', precoUnitario: 249.90, custoTotal: 999.60, precoVendaSugerido: 379.00, situacao: 'Cotado', observacao: 'Medida favorita dos motoristas de aplicativo ("Ratos da Pista").' },
  { id: 'CMP-06', etapaAporte: '1ª Parcela (até 03/12)', fornecedor: 'ATACADO JR PNEUS', categoria: 'Pneus', skuMarca: 'APLUS 175/70 R13', aplicacaoMedida: 'Gol, Uno Mille, Celta, Classic, Palio Fire', quantidade: 4, unidade: 'un.', precoUnitario: 259.90, custoTotal: 1039.60, precoVendaSugerido: 369.00, situacao: 'Cotado', observacao: 'Atende a frota popular histórica de Camaçari/Abrantes.' },
  { id: 'CMP-07', etapaAporte: '2ª Parcela (até 28/12)', fornecedor: 'ATACADO JR PNEUS', categoria: 'Pneus', skuMarca: 'DOUBLESTAR 205/55 R16', aplicacaoMedida: 'Corolla, Civic, Cruze, Focus, Golf, Virtus', quantidade: 4, unidade: 'un.', precoUnitario: 279.90, custoTotal: 1119.60, precoVendaSugerido: 429.00, situacao: 'Cotado', observacao: 'Excelente margem bruta para clientes de condomínios locais.' },
  { id: 'CMP-08', etapaAporte: '2ª Parcela (até 28/12)', fornecedor: 'ATACADO JR PNEUS / Cotar', categoria: 'Pneus', skuMarca: 'Pneu 175/70 R14', aplicacaoMedida: 'Fiat Strada, Doblo, Voyage, Fox, Gol', quantidade: 4, unidade: 'un.', precoUnitario: 289.90, custoTotal: 1159.60, precoVendaSugerido: 419.00, situacao: 'Cesta Planejada', observacao: 'Confirmar marca com Atacado JR / V10 Pneus.' },
  { id: 'CMP-09', etapaAporte: '2ª Parcela (até 28/12)', fornecedor: 'ATACADO JR PNEUS', categoria: 'Pneus', skuMarca: 'APLUS 205/60 R15', aplicacaoMedida: 'EcoSport, CrossFox, Sandero Stepway, Astra', quantidade: 4, unidade: 'un.', precoUnitario: 316.90, custoTotal: 1267.60, precoVendaSugerido: 449.00, situacao: 'Cotado', observacao: 'Fecha o lote planejado de 24 pneus (12 na 1ª parcela + 12 na 2ª).' },
  { id: 'CMP-10', etapaAporte: '1ª Parcela (até 03/12)', fornecedor: 'Sidelf / Lubritec / Shopee', categoria: 'Óleos e filtros', skuMarca: 'Caixa Óleo 5W-30 (12x1L) Mobil/Equiv.', aplicacaoMedida: 'Trocas de óleo motores modernos (R$ 28,55/L custo)', quantidade: 1, unidade: 'caixa (12L)', precoUnitario: 342.60, custoTotal: 342.60, precoVendaSugerido: 708.00, situacao: 'Cotado', observacao: 'Custo unitário R$ 28,55/L vs venda R$ 59,00/L (mais que dobra o capital).' },
  { id: 'CMP-11', etapaAporte: '1ª Parcela (até 03/12)', fornecedor: 'Sidelf / Brazmax / Shopee', categoria: 'Óleos e filtros', skuMarca: 'Caixa Óleo 15W-40 (12x1L)', aplicacaoMedida: 'Trocas de óleo semissintético (R$ 27,15/L custo)', quantidade: 1, unidade: 'caixa (12L)', precoUnitario: 325.80, custoTotal: 325.80, precoVendaSugerido: 660.00, situacao: 'Cotado', observacao: 'Custo unitário R$ 27,15/L vs venda R$ 55,00/L.' }
];

// 22 Referências da Tabela Recebida do ATACADO JR PNEUS
export const JR_TIRE_REFERENCES: TireReferenceJR[] = [
  { id: 1, medida: '195/55R15', largura: 195, perfil: 55, aro: 15, marca: 'TOWNHALL', precoRef: 230.90, bloco: 'Bloco 1', aplicacaoComum: 'VW Fox, Polo, Gol G6, Fiesta, Sandero' },
  { id: 2, medida: '175/70R13', largura: 175, perfil: 70, aro: 13, marca: 'APLUS', precoRef: 259.90, bloco: 'Bloco 1', aplicacaoComum: 'Gol, Uno Mille, Palio, Celta, Classic' },
  { id: 3, medida: '195/65R15', largura: 195, perfil: 65, aro: 15, marca: 'APLUS', precoRef: 279.90, bloco: 'Bloco 1', aplicacaoComum: 'Cobalt, Spin, Corolla antigo, Golf, Bora' },
  { id: 4, medida: '175/75R14', largura: 175, perfil: 75, aro: 14, marca: 'DOUBLESTAR', precoRef: 218.90, bloco: 'Bloco 1', aplicacaoComum: 'Utilitários leves / adaptação carga' },
  { id: 5, medida: '185/60R15', largura: 185, perfil: 60, aro: 15, marca: 'APLUS', precoRef: 249.90, bloco: 'Bloco 1', aplicacaoComum: 'HB20, Argo, Montana, Meriva, Etios' },
  { id: 6, medida: '205/60R15', largura: 205, perfil: 60, aro: 15, marca: 'APLUS', precoRef: 316.90, bloco: 'Bloco 1', aplicacaoComum: 'EcoSport, CrossFox, Stepway' },
  { id: 7, medida: '215/60R16', largura: 215, perfil: 60, aro: 16, marca: 'APLUS', precoRef: 469.90, bloco: 'Bloco 1', aplicacaoComum: 'Fiat Toro, Renegade, Duster, Oroch, Creta' },
  { id: 8, medida: '185/70R14', largura: 185, perfil: 70, aro: 14, marca: 'APLUS', precoRef: 299.90, bloco: 'Bloco 1', aplicacaoComum: 'Onix Joy, Prisma, Sandero, Logan, Corsa' },
  { id: 9, medida: '175/65R14', largura: 175, perfil: 65, aro: 14, marca: 'APLUS', precoRef: 269.90, bloco: 'Bloco 1', aplicacaoComum: 'Fiat Argo, Palio, Uno, Siena, Ford Ka, Fiesta' },
  { id: 10, medida: '185/65R15', largura: 185, perfil: 65, aro: 15, marca: 'APLUS', precoRef: 249.90, bloco: 'Bloco 2', aplicacaoComum: 'Onix, Prisma, HB20, Sandero, Logan, Versa' },
  { id: 11, medida: '195/55R15', largura: 195, perfil: 55, aro: 15, marca: 'TOWNHALL', precoRef: 232.90, bloco: 'Bloco 2', aplicacaoComum: 'Fox, Polo, Voyage, SpaceFox (2ª lista)' },
  { id: 12, medida: '195/40R14', largura: 195, perfil: 40, aro: 14, marca: 'APLUS', precoRef: 319.90, bloco: 'Bloco 2', aplicacaoComum: 'Perfil especial / esportivo (confirmar catálogo)' },
  { id: 13, medida: '195/60R16', largura: 195, perfil: 60, aro: 16, marca: 'WINRUN', precoRef: 319.90, bloco: 'Bloco 2', aplicacaoComum: 'Fiat Pulse, Fastback, Nivus, EcoSport' },
  { id: 14, medida: '195/70R15C', largura: 195, perfil: 70, aro: 15, marca: 'WINRUN', precoRef: 399.90, bloco: 'Bloco 2', aplicacaoComum: 'Vans e utilitários de carga (HR, Master, Sprinter)' },
  { id: 15, medida: '205/50R17', largura: 205, perfil: 50, aro: 17, marca: 'WINRUN', precoRef: 335.90, bloco: 'Bloco 2', aplicacaoComum: 'Cruze, Civic, Corolla, Focus, Sentra' },
  { id: 16, medida: '205/55R16', largura: 205, perfil: 55, aro: 16, marca: 'DOUBLESTAR', precoRef: 279.90, bloco: 'Bloco 2', aplicacaoComum: 'Corolla, Civic, Cruze, Virtus, Golf' },
  { id: 17, medida: '205/65R16', largura: 205, perfil: 65, aro: 16, marca: 'HANSINWAY', precoRef: 339.90, bloco: 'Bloco 2', aplicacaoComum: 'Fiat Toro, Oroch, Captur' },
  { id: 18, medida: '225/45R17', largura: 225, perfil: 45, aro: 17, marca: 'WINRUN', precoRef: 339.90, bloco: 'Bloco 2', aplicacaoComum: 'Golf, Jetta, Civic Touring, Corolla XEi, Audi A3' },
  { id: 19, medida: '225/55R18', largura: 225, perfil: 55, aro: 18, marca: 'TUSK ECO', precoRef: 429.90, bloco: 'Bloco 2', aplicacaoComum: 'Jeep Compass, Renegade, Toro, Peugeot 3008' },
  { id: 20, medida: '235/45R19', largura: 235, perfil: 45, aro: 19, marca: 'HANSINWAY', precoRef: 469.90, bloco: 'Bloco 2', aplicacaoComum: 'Compass Limited/S, Commander, Taos' },
  { id: 21, medida: '235/60R16', largura: 235, perfil: 60, aro: 16, marca: 'HANSINWAY', precoRef: 349.90, bloco: 'Bloco 2', aplicacaoComum: 'Tracker antiga, Tucson, Sportage' },
  { id: 22, medida: '265/60R18', largura: 265, perfil: 60, aro: 18, marca: 'APLUS', precoRef: 649.90, bloco: 'Bloco 2', aplicacaoComum: 'Hilux, S10, Ranger, Frontier, Triton' }
];

// 16 Fornecedores reais mapeados nas planilhas
export const INITIAL_SUPPLIERS: Supplier[] = [
  { prioridade: 1, empresa: 'LC Baterias Salvador', segmento: 'Baterias', cidade: 'Salvador / Stella Maris', telefone: '(71) 3374-0715', endereco: 'Al. Praia de Atalaia, 30', marcas: 'Cral, Heliar, Target (Atacadista)', entregaAbrantes: 'Confirmar rota Stella Maris -> Abrantes', link: 'https://www.lcbaterias.com.br/unidades.html', situacao: 'A cotar' },
  { prioridade: 2, empresa: 'NL21 Distribuidora', segmento: 'Baterias', cidade: 'Lauro de Freitas', telefone: '(71) 3508-4755 / (71) 99631-2100', endereco: 'R. Dr. Barreto, 599, galpão 02, Jardim Aeroporto', marcas: 'Cral (Canal Comercial Regional)', entregaAbrantes: 'Próximo (Jardim Aeroporto -> Abrantes)', link: 'https://www.nl21.com.br/produto/baterias-cral', situacao: 'A cotar' },
  { prioridade: 3, empresa: 'Moura — Canal de Revenda', segmento: 'Baterias', cidade: 'Regional RMS', telefone: '0800 701 2021', endereco: 'Distribuidor regional Camaçari/Lauro', marcas: 'Baterias Moura', entregaAbrantes: 'Via distribuidor local', link: 'https://www.moura.com.br/seja-revenda', situacao: 'A cotar' },
  { prioridade: 4, empresa: 'V10 Pneus', segmento: 'Pneus', cidade: 'Salvador', telefone: '(71) 98548-5804', endereco: 'Estr. de Campinas, 62, Parque Tecal, Campinas de Pirajá', marcas: 'Atacado / Importação multimarcas', entregaAbrantes: 'Confirmar frete e pedido mínimo', link: 'https://v10pneus.com.br/contato/', situacao: 'A cotar' },
  { prioridade: 5, empresa: 'Pneudrive Lauro de Freitas', segmento: 'Pneus', cidade: 'Lauro de Freitas', telefone: '(71) 3173-6093', endereco: 'Rua Pelicano, 166, Pitangueiras', marcas: 'Dunlop / Pneubras', entregaAbrantes: 'Retirada rápida em Pitangueiras ou entrega', link: 'https://grupopneubras.com/institucional/home/unidades', situacao: 'A cotar' },
  { prioridade: 6, empresa: 'Brazmax Distribuidora', segmento: 'Óleos e filtros', cidade: 'Simões Filho / RMS', telefone: '(71) 3173-6080', endereco: 'BA-093, km 0, Setor J, 95', marcas: 'Distribuidor Oficial Shell + MANN-FILTER', entregaAbrantes: 'Rota BA-093 / Camaçari', link: 'https://www.brazmax.com.br/', situacao: 'A cotar' },
  { prioridade: 7, empresa: 'DPK Salvador', segmento: 'Autopeças', cidade: 'Salvador', telefone: '(71) 3186-7000', endereco: 'R. Dr. Altino Teixeira, 422, Porto Seco Pirajá', marcas: 'Suspensão, direção, freios, filtros e correias', entregaAbrantes: 'Entrega diária RMS', link: 'https://institucional.dpk.com.br/estados/bahia/', situacao: 'A cotar' },
  { prioridade: 8, empresa: 'Pellegrino Salvador', segmento: 'Autopeças', cidade: 'Salvador', telefone: '(71) 2107-9300', endereco: 'R. Dr. Altino Teixeira, 1.181, Qd. E, Lt. 18', marcas: 'Distribuidora nacional de autopeças', entregaAbrantes: 'Entrega diária RMS', link: 'https://www.pellegrino.com.br/nossas-filiais/', situacao: 'A cotar' },
  { prioridade: 9, empresa: 'LA Baterias (Fornecedor Atual)', segmento: 'Baterias', cidade: 'RMS / A confirmar', telefone: 'Solicitar contato atualizado', endereco: 'Confirmar razão social e CNPJ', marcas: 'Baterias linha comercial', entregaAbrantes: 'Já atende a loja', link: '', situacao: 'Parceiro Atual' },
  { prioridade: 10, empresa: 'ATACADO JR PNEUS', segmento: 'Pneus', cidade: 'RMS / A confirmar', telefone: 'Via representante comercial', endereco: 'A confirmar', marcas: 'Aplus, Doublestar, Townhall, Winrun, Hansinway (22 medidas)', entregaAbrantes: 'Tabela já recebida em 17/11', link: '', situacao: 'Tabela Recebida' },
  { prioridade: 11, empresa: 'Rogério (Representante Autopeças)', segmento: 'Peças gerais / manutenção', cidade: 'Bahia', telefone: '(75) 99299-7262', endereco: 'Contato via WhatsApp', marcas: 'Peças gerais e insumos', entregaAbrantes: 'A confirmar', link: '', situacao: 'Solicitar CNPJ/Catálogo' },
  { prioridade: 12, empresa: 'Soraia — LC Baterias (Comercial)', segmento: 'Baterias', cidade: 'Salvador / RMS', telefone: '(71) 99272-0489', endereco: 'Atendimento direto WhatsApp', marcas: 'Cral, Heliar, Target (D12 / D24)', entregaAbrantes: 'Cotar entrega direta em Abrantes', link: '', situacao: 'Tabela Recebida' },
  { prioridade: 13, empresa: 'Silvana Machado (Representante Pneus)', segmento: 'Pneus', cidade: 'Salvador / RMS', telefone: '(71) 98303-5265', endereco: 'Contato silvanamachado0479', marcas: 'Atacado de Pneus', entregaAbrantes: 'Confirmar frete', link: '', situacao: 'Solicitar CNPJ/Catálogo' },
  { prioridade: 14, empresa: 'Sidelf (Fornecedor Parceiro Óleos)', segmento: 'Óleos e filtros', cidade: 'RMS', telefone: 'Via representante atual', endereco: 'Confirmar CNPJ', marcas: 'Óleos lubrificantes 5W30 / 15W40 / 20W50 e fluidos', entregaAbrantes: 'Parceiro atual da J. Tosta', link: '', situacao: 'Parceiro Atual' },
  { prioridade: 15, empresa: 'Lubritec — Salvador', segmento: 'Óleos e filtros', cidade: 'Salvador (Paralela / Hangar)', telefone: '(71) 3564-2477 / (71) 99655-7064', endereco: 'Av. Luís Viana Filho, 13223, Hangar, Torre 4', marcas: 'Distribuidor Oficial Mobil', entregaAbrantes: 'Fácil acesso via Paralela / Estrada do Coco', link: 'https://lubritec.com.br/contato/', situacao: 'A cotar' },
  { prioridade: 16, empresa: 'CEDEP Lubrificantes', segmento: 'Óleos e filtros', cidade: 'Feira de Santana / RMS', telefone: '(75) 3602-5700', endereco: 'Av. Dep. Luiz Eduardo Magalhães, km 525,5', marcas: 'Lubrificantes e filtros atacado', entregaAbrantes: 'Rota BR-324 / BA-093', link: 'https://www.cedeplub.com.br/', situacao: 'A cotar' }
];

// Frota Regional Senatran (Camaçari & Lauro de Freitas)
export const REGIONAL_FLEET: FleetModel[] = [
  { municipio: 'Camaçari', posicao: 1, modelo: 'Volkswagen Gol', quantidade: 3252, pecasChave: 'Filtro PSL560, Óleo 5W30/20W50, Axial ZM 170.112.07/08, Pneu 175/70R13 e 175/70R14' },
  { municipio: 'Camaçari', posicao: 2, modelo: 'Chevrolet Onix', quantidade: 2273, pecasChave: 'Óleo 5W30/0W20, Axial ZM 170.114.15/17, Pneu 185/65R15 e 185/70R14, Bateria D12' },
  { municipio: 'Camaçari', posicao: 3, modelo: 'Ford Ka', quantidade: 1917, pecasChave: 'Óleo 5W30, Axial ZM 170.114.5X / 170.114.60, Pneu 175/65R14' },
  { municipio: 'Camaçari', posicao: 4, modelo: 'Chevrolet Classic', quantidade: 1774, pecasChave: 'Óleo 20W50, Axial ZM 170.114.03 / 170.124.01, Pneu 175/70R13' },
  { municipio: 'Camaçari', posicao: 5, modelo: 'Chevrolet Celta', quantidade: 1595, pecasChave: 'Óleo 20W50, Axial ZM 170.114.03, Pneu 175/70R13, Bateria 45Ah' },
  { municipio: 'Camaçari', posicao: 6, modelo: 'Fiat Strada', quantidade: 1550, pecasChave: 'Filtro PSL55, Axial ZM 170.110.02/09, Pneu 175/70R14, Suspensão reforçada' },
  { municipio: 'Camaçari', posicao: 7, modelo: 'Ford Fiesta', quantidade: 1480, pecasChave: 'Axial ZM 170.134.57 / 170.114.55, Pneu 175/65R14, Aditivo Paraflu' },
  { municipio: 'Camaçari', posicao: 8, modelo: 'Hyundai HB20', quantidade: 1396, pecasChave: 'Óleo 5W30, Pneu 185/60R15 e 185/65R15, Bateria D12/D24' },
  { municipio: 'Camaçari', posicao: 9, modelo: 'Volkswagen Fox', quantidade: 1178, pecasChave: 'Filtro PSL560, Axial ZM 170.112.01/07/15, Pneu 195/55R15' },
  { municipio: 'Camaçari', posicao: 10, modelo: 'Fiat Palio', quantidade: 1118, pecasChave: 'Filtro PSL55, Axial ZM 170.110.02/06/09, Pneu 175/65R14' },
  { municipio: 'Camaçari', posicao: 11, modelo: 'Renault Sandero', quantidade: 1110, pecasChave: 'Filtro PL77/PSL78, Axial ZM 170.110.55/58/59, Pneu 185/65R15' },
  { municipio: 'Camaçari', posicao: 12, modelo: 'Volkswagen Voyage', quantidade: 1109, pecasChave: 'Filtro PSL560, Axial ZM 170.112.08, Pneu 175/70R14 e 195/55R15' },
  { municipio: 'Camaçari', posicao: 17, modelo: 'Renault Kwid', quantidade: 907, pecasChave: 'Óleo 0W20/5W30, Filtro PL77, Bateria 45Ah, Freios' },
  { municipio: 'Camaçari', posicao: 18, modelo: 'Fiat Toro', quantidade: 808, pecasChave: 'Axial ZM 170.210.02, Pneu 215/60R16 e 225/55R18, Bateria D24 60Ah+' },
  { municipio: 'Lauro de Freitas', posicao: 1, modelo: 'Volkswagen Gol', quantidade: 2147, pecasChave: 'Filtro PSL560, Axial ZM 170.112.07/08, Pneu 175/70R14' },
  { municipio: 'Lauro de Freitas', posicao: 2, modelo: 'Chevrolet Onix', quantidade: 1965, pecasChave: 'Óleo 5W30/0W20, Axial ZM 170.114.15/17, Pneu 185/65R15' },
  { municipio: 'Lauro de Freitas', posicao: 3, modelo: 'Hyundai HB20', quantidade: 1810, pecasChave: 'Óleo 5W30, Pneu 185/60R15 e 185/65R15, Bateria D12' },
  { municipio: 'Lauro de Freitas', posicao: 4, modelo: 'Ford Ka', quantidade: 1733, pecasChave: 'Óleo 5W30, Axial ZM 170.114.60, Pneu 175/65R14' },
  { municipio: 'Lauro de Freitas', posicao: 5, modelo: 'Fiat Strada', quantidade: 1587, pecasChave: 'Filtro PSL55, Axial ZM 170.110.02, Pneu 175/70R14' },
  { municipio: 'Lauro de Freitas', posicao: 6, modelo: 'Renault Sandero', quantidade: 1460, pecasChave: 'Filtro PL77, Axial ZM 170.110.55/58, Pneu 185/65R15' },
  { municipio: 'Lauro de Freitas', posicao: 7, modelo: 'Hyundai Creta', quantidade: 1327, pecasChave: 'Pneu 215/60R16, Bateria D24, Alinhamento + Balanceamento' },
  { municipio: 'Lauro de Freitas', posicao: 8, modelo: 'Renault Kwid', quantidade: 1324, pecasChave: 'Filtro PL77, Óleo 0W20, Socorro Bateria/Pneu App' },
  { municipio: 'Lauro de Freitas', posicao: 14, modelo: 'Jeep Renegade', quantidade: 923, pecasChave: 'Axial ZM 170.210.02, Pneu 215/60R16 e 225/55R18, Aditivo Paraflu' },
  { municipio: 'Lauro de Freitas', posicao: 15, modelo: 'Jeep Compass', quantidade: 870, pecasChave: 'Axial ZM 170.210.02, Pneu 225/55R18 e 235/45R19, Bateria EFB/AGM' },
  { municipio: 'Lauro de Freitas', posicao: 18, modelo: 'BYD Dolphin Mini', quantidade: 816, pecasChave: 'Alinhamento, Balanceamento, Pneus, Fluido de Freio DOT 4, Filtro Cabine' },
  { municipio: 'Lauro de Freitas', posicao: 19, modelo: 'Fiat Argo', quantidade: 800, pecasChave: 'Axial ZM 170.110.03 (8 un. em estoque!), Pneu 175/65R14, Óleo 5W30/0W20' }
];

// Movimentações de Caixa (Separando Caixa Efetivo vs Planejamento Dezembro conforme regra das planilhas)
export const INITIAL_CASH_ENTRIES: CashEntry[] = [
  { id: 'CX-001', data: '2026-11-17', tipo: 'Entrada', natureza: 'Realizado (Caixa Efetivo)', categoria: 'Recebimento de OS', descricao: 'OS #001/2026 - Pablo Fernandes Rodas (Fiat Argo RGD4E31)', osRef: 'REG-20261117-001', formaPagamento: 'Pix', valor: 2322.75, comprovante: 'OS Assinada no Drive' },
  { id: 'CX-002', data: '2026-11-18', tipo: 'Entrada', natureza: 'Realizado (Caixa Efetivo)', categoria: 'Recebimento de OS', descricao: 'OS #002/2026 - Nadilson (Hyundai ix35 JRYZE24)', osRef: 'MINUTA-01', formaPagamento: 'Pix', valor: 70.00, comprovante: 'Minuta 18/11' },
  { id: 'CX-003', data: '2026-11-18', tipo: 'Entrada', natureza: 'Realizado (Caixa Efetivo)', categoria: 'Recebimento de OS', descricao: 'OS #004/2026 - Alinhamento VW Voyage', osRef: 'MINUTA-03', formaPagamento: 'Dinheiro', valor: 40.00, comprovante: 'Minuta 18/11' },
  { id: 'CX-004', data: '2026-11-19', tipo: 'Entrada', natureza: 'Realizado (Caixa Efetivo)', categoria: 'Recebimento de OS', descricao: 'OS #007/2026 - Jorge (Ford Fiesta 2007)', osRef: 'REG-20261119-JORGE', formaPagamento: 'Cartão', valor: 404.00, comprovante: 'OS 19/11' },
  { id: 'CX-005', data: '2026-11-21', tipo: 'Entrada', natureza: 'Realizado (Caixa Efetivo)', categoria: 'Recebimento de OS', descricao: 'OS #009/2026 - Rogério (VW Gol G5 NZY4344)', osRef: 'REG-20261121-ROGERIO', formaPagamento: 'Pix', valor: 80.00, comprovante: 'OS 21/11' },
  // Lançamentos Projetados de Dezembro (da planilha Controle Financeiro e Caixa - J. Tosta + Planejamento e Compras)
  { id: 'CX-P01', data: '2026-12-03', tipo: 'Entrada', natureza: 'Projetado (Planejamento Dezembro)', categoria: 'Caixa Próprio Inicial', descricao: 'Disponibilidade de Caixa Próprio informada para 03/12', formaPagamento: 'Transferência', valor: 3000.00 },
  { id: 'CX-P02', data: '2026-12-03', tipo: 'Entrada', natureza: 'Projetado (Planejamento Dezembro)', categoria: 'Aporte de Capital', descricao: '1ª Parcela do Investimento (Injeção Dezembro - 100% Mercadorias)', formaPagamento: 'Pix / TED', valor: 5000.00 },
  { id: 'CX-P03', data: '2026-12-03', tipo: 'Saída', natureza: 'Projetado (Planejamento Dezembro)', categoria: 'Passivo / Fornecedores', descricao: 'Quitação de Dívida Ativa Inicial (PASSIVO-INICIAL-001)', formaPagamento: 'Pix', valor: 1450.00 },
  { id: 'CX-P04', data: '2026-12-03', tipo: 'Saída', natureza: 'Projetado (Planejamento Dezembro)', categoria: 'Estoque / Produtos (1ª Cesta)', descricao: 'Aquisição 6 Baterias (R$ 1.548) + 12 Pneus JR (R$ 3.332,80) + 2 Cx Óleo (R$ 668,40)', formaPagamento: 'À Vista', valor: 5549.20 },
  { id: 'CX-P05', data: '2026-12-05', tipo: 'Saída', natureza: 'Projetado (Planejamento Dezembro)', categoria: 'Estruturação Operacional', descricao: 'Setup Kit de Resgate Móvel BA-099 (Booster, Macaco Jacaré, Cones, EPIs)', formaPagamento: 'Cartão / Pix', valor: 1200.00 },
  { id: 'CX-P06', data: '2026-12-28', tipo: 'Entrada', natureza: 'Projetado (Planejamento Dezembro)', categoria: 'Aporte de Capital', descricao: '2ª Parcela do Investimento (Injeção Dezembro - Estoque + Giro)', formaPagamento: 'Pix / TED', valor: 5000.00 },
  { id: 'CX-P07', data: '2026-12-28', tipo: 'Saída', natureza: 'Projetado (Planejamento Dezembro)', categoria: 'Estoque / Produtos (2ª Cesta)', descricao: 'Aquisição 12 Pneus JR (R$ 3.332,80) + Reserva Baterias (R$ 440,00)', formaPagamento: 'À Vista', valor: 3772.80 },
  { id: 'CX-P08', data: '2026-12-28', tipo: 'Saída', natureza: 'Projetado (Planejamento Dezembro)', categoria: 'Custos Fixos / Marketing', descricao: 'Mensalidade Sistema & IA (R$ 400) + Tráfego Pago Geolocalizado BA-099 (R$ 500)', formaPagamento: 'Pix', valor: 900.00 }
];

// Custos da Loja, Metas de Retirada (Gustavo e Joeliton) e Compromissos Externos (da aba Custos e destinacoes)
export const INITIAL_COST_DESTINATIONS: CostDestination[] = [
  { id: 'L01', grupo: 'Loja / CNPJ', beneficiario: 'J. Tosta', item: 'Aluguel da loja (Av. Tiradentes, 23)', tipoFluxo: 'Despesa CNPJ', periodicidade: 'Mensal', valorMensal: 1250.00, diaVencimento: 25, estado: 'Planejado', observacao: 'Valor informado na aba Custos e destinações; anexar contrato e comprovante.' },
  { id: 'L02', grupo: 'Loja / CNPJ', beneficiario: 'J. Tosta', item: 'Energia elétrica da loja', tipoFluxo: 'Despesa CNPJ', periodicidade: 'Mensal', valorMensal: 1000.00, diaVencimento: 5, estado: 'Planejado', observacao: 'Validar média das últimas 3 faturas Coelba.' },
  { id: 'L03', grupo: 'Loja / CNPJ', beneficiario: 'J. Tosta', item: 'Água da loja (Embasa)', tipoFluxo: 'Despesa CNPJ', periodicidade: 'Mensal', valorMensal: 180.00, estado: 'A levantar', observacao: 'Na planilha consta anotação 1800 quinzenal; validar fatura real Embasa.' },
  { id: 'L06', grupo: 'Loja / CNPJ', beneficiario: 'J. Tosta', item: 'Contabilidade e assessoria fiscal', tipoFluxo: 'Despesa CNPJ', periodicidade: 'Mensal', valorMensal: 300.00, estado: 'Planejado', observacao: 'Separar honorário mensal de taxas de regularização para licitações.' },
  { id: 'L07', grupo: 'Loja / CNPJ', beneficiario: 'J. Tosta', item: 'Internet e telefone da loja', tipoFluxo: 'Despesa CNPJ', periodicidade: 'Mensal', valorMensal: 75.00, estado: 'Confirmado', observacao: 'Essencial para operação do WebApp e WhatsApp Business.' },
  { id: 'L10', grupo: 'Loja / CNPJ', beneficiario: 'J. Tosta', item: 'Inteligência Artificial e Sistemas (OficinaAuto)', tipoFluxo: 'Despesa CNPJ', periodicidade: 'Mensal', valorMensal: 400.00, estado: 'Confirmado', observacao: 'Custo fixo mensal obrigatório definido pelo gestor.' },
  { id: 'L14', grupo: 'Loja / CNPJ', beneficiario: 'J. Tosta', item: 'Reforma e fachada da loja (610 + 900)', tipoFluxo: 'Investimento CNPJ', periodicidade: 'Pontual', valorMensal: 1510.00, estado: 'Planejado', observacao: 'Investimento pontual em comunicação visual para captar transeuntes.' },
  { id: 'P01', grupo: 'Casa / Família Tosta', beneficiario: 'Gustavo', item: 'Meta de Retirada Mensal — Luis Gustavo Tosta', tipoFluxo: 'Meta de retirada', periodicidade: 'Quinzenal (2x R$ 1.250)', valorMensal: 2500.00, metaIdeal: 2500.00, estado: 'Confirmado', observacao: 'Meta ideal informada em 18/11/2026; condicionada à geração operacional líquida.' },
  { id: 'P02', grupo: 'Casa / Família Tosta', beneficiario: 'Joeliton', item: 'Meta de Retirada Mensal — Joeliton Tosta', tipoFluxo: 'Meta de retirada', periodicidade: 'Quinzenal (2x R$ 1.250)', valorMensal: 2500.00, metaIdeal: 2500.00, estado: 'Confirmado', observacao: 'Meta ideal informada em 18/11/2026; condicionada à geração operacional líquida.' },
  { id: 'C03', grupo: 'Casa / Família Tosta', beneficiario: 'Família Tosta', item: 'Alimentação familiar', tipoFluxo: 'Despesa da casa', periodicidade: 'Quinzenal (2x R$ 500)', valorMensal: 1000.00, metaIdeal: 1000.00, estado: 'Planejado', observacao: 'Definir se compõe as retiradas de R$ 2.500 para evitar dupla contagem.' },
  { id: 'C05', grupo: 'Casa / Família Tosta', beneficiario: 'Joeliton', item: 'Plano de saúde — Joeliton', tipoFluxo: 'Despesa da casa', periodicidade: 'Mensal', valorMensal: 600.00, estado: 'Planejado', observacao: 'Informado na aba Custos e destinações.' },
  { id: 'E01', grupo: 'Externo', beneficiario: 'Gustavo', item: 'Terreno de Santa Bárbara — Parcela', tipoFluxo: 'Compromisso externo', periodicidade: 'Mensal', valorMensal: 300.00, diaVencimento: 10, estado: 'Confirmado', observacao: 'Vencimento todo dia 10.' },
  { id: 'E02', grupo: 'Externo', beneficiario: 'Joeliton', item: 'Terreno de Arembepe — Parcela', tipoFluxo: 'Compromisso externo', periodicidade: 'Mensal', valorMensal: 570.00, metaIdeal: 700.00, diaVencimento: 10, estado: 'Confirmado', observacao: 'Vencimento todo dia 10 (R$ 570 no orçamento / R$ 700 na aba destinações).' },
  { id: 'E03', grupo: 'Externo', beneficiario: 'São Cristóvão', item: 'Financiamento do Imóvel São Cristóvão', tipoFluxo: 'Compromisso externo', periodicidade: 'Mensal', valorMensal: 617.00, diaVencimento: 30, estado: 'Confirmado', observacao: 'Coberto parcialmente pela receita de aluguel do próprio imóvel.' },
  { id: 'E04', grupo: 'Externo', beneficiario: 'São Cristóvão', item: 'Acordo Condomínio São Cristóvão (início 30/12)', tipoFluxo: 'Compromisso externo', periodicidade: 'Mensal', valorMensal: 300.00, diaVencimento: 30, estado: 'Confirmado', observacao: '1ª parcela em 30/12/2026, todo dia 30.' },
  { id: 'E05', grupo: 'Externo', beneficiario: 'São Cristóvão', item: 'Receita de Aluguel — Imóvel São Cristóvão', tipoFluxo: 'Receita externa', periodicidade: 'Mensal', valorMensal: 950.00, diaVencimento: 30, estado: 'Confirmado', observacao: 'Entrada externa prevista dia 30 (cobre R$ 917 de financiamento + acordo, sobrando R$ 33).' },
  { id: 'E06', grupo: 'Externo', beneficiario: 'Família Tosta', item: 'Reserva Construção Casas e Kitnets em Abrantes', tipoFluxo: 'Reserva externa', periodicidade: 'Mensal', valorMensal: 500.00, diaVencimento: 30, estado: 'Planejado', observacao: 'Programado para após o recebimento do aluguel do dia 30.' },
  { id: 'E09', grupo: 'Externo', beneficiario: 'Gustavo', item: 'Acordos / Regularização de Nome — Gustavo', tipoFluxo: 'Compromisso externo', periodicidade: 'Mensal', valorMensal: 550.00, estado: 'A levantar', observacao: 'Confirmar datas de vencimento e número de parcelas.' },
  { id: 'E10', grupo: 'Externo', beneficiario: 'Joeliton', item: 'Acordos / Regularização de Nome — Joeliton', tipoFluxo: 'Compromisso externo', periodicidade: 'Mensal', valorMensal: 660.00, estado: 'A levantar', observacao: 'Confirmar datas de vencimento e número de parcelas.' }
];

export const INITIAL_CREDIT_CUSTOMERS: CreditCustomer[] = [
  {
    registro: 'CP-20261118-001',
    dataServico: '2026-11-18',
    cliente: 'Valfredo',
    contato: '(71) 99705-5060',
    veiculo: 'Renault Kwid',
    placa: 'RPB6579',
    servico: 'Troca de óleo - somente mão de obra; material do cliente',
    executante: '62.401.107 Arthur dos Santos Nascimento',
    valor: 70.00,
    vencimento: '2026-11-20',
    limiteRecebimento: '2026-11-22',
    recebido: 0,
    status: 'Em atraso'
  }
];

export const INITIAL_RESCUE_CALLS: RescueCall[] = [
  {
    id: 'SOS-2026-001',
    dataHora: '26/11/2026 14:15',
    cliente: 'Carlos Eduardo (Turista Litoral Norte)',
    telefone: '(71) 99812-4410',
    veiculo: 'Hyundai HB20 1.6',
    placa: 'QTW8H12',
    localizacao: 'BA-099 (Estrada do Coco) - Km 13, próximo ao Pedágio / Vila de Abrantes',
    coordenadas: '-12.8392, -38.2741',
    tipoPane: 'Bateria Arriada (Booster / Troca)',
    frente: 'Frente A - Socorro de Pista (Mecânico Volante)',
    perfilCliente: 'Avulso (Transeunte BA-099)',
    taxaDeslocamento: 130.00,
    repasseMecanicoPista: 40.00,
    custoGuinchoTerceiro: 0,
    pecaVendida: 'Bateria Cral D12 50Ah',
    valorPeca: 369.00,
    custoPeca: 220.00,
    mecanicoDesignado: 'Arthur Nascimento',
    status: 'Concluído na Pista',
    pixConfirmado: true
  },
  {
    id: 'SOS-2026-002',
    dataHora: '26/11/2026 15:05',
    cliente: 'Marcos Vinícius (Uber / 99)',
    telefone: '(71) 98741-3390',
    veiculo: 'Chevrolet Onix Joy 1.0',
    placa: 'RPK3B99',
    localizacao: 'Av. Santos Dumont (Estrada do Coco) - Retorno de Busca Vida / Abrantes',
    coordenadas: '-12.8510, -38.2895',
    tipoPane: 'Pneu Furado / Rasgado',
    frente: 'Frente A - Socorro de Pista (Mecânico Volante)',
    perfilCliente: 'Membro Clube Ratos da Pista (App)',
    taxaDeslocamento: 0.00, // Taxa zero para membro cadastrado do Clube Ratos da Pista!
    repasseMecanicoPista: 40.00,
    custoGuinchoTerceiro: 0,
    pecaVendida: 'Pneu Aplus 185/65 R15',
    valorPeca: 379.00,
    custoPeca: 249.90,
    mecanicoDesignado: 'Rodrigo',
    status: 'Mecânico em Deslocamento',
    pixConfirmado: true
  },
  {
    id: 'SOS-2026-003',
    dataHora: '26/11/2026 15:20',
    cliente: 'Dra. Fernanda Lima',
    telefone: '(71) 99104-8821',
    veiculo: 'Jeep Renegade Longitude',
    placa: 'RGD9A77',
    localizacao: 'Entrada do Condomínio Costa das Baleias Parque - Vila de Abrantes',
    coordenadas: '-12.8295, -38.2610',
    tipoPane: 'Superaquecimento (Arrefecimento)',
    frente: 'Frente B - Remoção / Guincho Parceiro',
    perfilCliente: 'Assinante Seguro Oficina (R$ 49,90)',
    taxaDeslocamento: 0.00, // Coberto pela franquia da assinatura mensal
    repasseMecanicoPista: 0,
    custoGuinchoTerceiro: 120.00,
    pecaVendida: 'Combo Revisão Arrefecimento (2x Paraflu + 3x Água Desm.)',
    valorPeca: 134.00,
    custoPeca: 61.50,
    mecanicoDesignado: 'Arthur Nascimento',
    status: 'Chamado Aberto (GPS)',
    pixConfirmado: true
  }
];

export const INITIAL_CLUB_MEMBERS: ClubMember[] = [
  { id: 'CLB-01', nome: 'Dra. Fernanda Lima', telefone: '(71) 99104-8821', veiculo: 'Jeep Renegade Longitude', placa: 'RGD9A77', tipoClube: 'Seguro Oficina (Morador / Condomínio)', condominioOuApp: 'Condomínio Costa das Baleias Parque', mensalidade: 49.90, kmAtual: 64200, ultimoServico: '15/11/2026', indicacoesRealizadas: 1, creditoIndicacao: 30.00, status: 'Ativo (Em dia)' },
  { id: 'CLB-02', nome: 'Pablo Fernandes Rodas', telefone: '(71) 99691-2824', veiculo: 'Fiat Argo Drive 2020 1.0', placa: 'RGD4E31', tipoClube: 'Seguro Oficina (Morador / Condomínio)', condominioOuApp: 'Vila de Abrantes', mensalidade: 49.90, kmAtual: 190338, ultimoServico: '17/11/2026', indicacoesRealizadas: 2, creditoIndicacao: 60.00, status: 'Ativo (Em dia)' },
  { id: 'CLB-03', nome: 'Ricardo Mota', telefone: '(71) 99622-1180', veiculo: 'Toyota Corolla XEi', placa: 'PJN4F11', tipoClube: 'Seguro Oficina (Morador / Condomínio)', condominioOuApp: 'Condomínio Costa das Baleias Parque', mensalidade: 49.90, kmAtual: 88500, ultimoServico: '20/11/2026', indicacoesRealizadas: 0, creditoIndicacao: 0, status: 'Ativo (Em dia)' },
  { id: 'CLB-04', nome: 'Marcos Vinícius', telefone: '(71) 98741-3390', veiculo: 'Chevrolet Onix Joy 1.0', placa: 'RPK3B99', tipoClube: 'Clube Ratos da Pista (Motorista App)', condominioOuApp: 'Uber / 99 (Roda 240 km/dia)', mensalidade: 0, kmAtual: 142800, ultimoServico: '18/11/2026', indicacoesRealizadas: 3, creditoIndicacao: 120.00, status: 'Ativo (Em dia)' },
  { id: 'CLB-05', nome: 'Anderson "Rato da Pista"', telefone: '(71) 98819-5501', veiculo: 'Renault Kwid Zen 1.0', placa: 'RPT7C22', tipoClube: 'Clube Ratos da Pista (Motorista App)', condominioOuApp: 'Uber / InDrive (Roda 280 km/dia)', mensalidade: 0, kmAtual: 118400, ultimoServico: '22/11/2026', indicacoesRealizadas: 2, creditoIndicacao: 80.00, status: 'Ativo (Em dia)' },
  { id: 'CLB-06', nome: 'Jeferson Silva', telefone: '(71) 99201-7743', veiculo: 'Fiat Mobi Like 1.0', placa: 'RGA1D88', tipoClube: 'Clube Ratos da Pista (Motorista App)', condominioOuApp: '99 Pop / Uber (Lauro & Abrantes)', mensalidade: 0, kmAtual: 96300, ultimoServico: '24/11/2026', indicacoesRealizadas: 1, creditoIndicacao: 40.00, status: 'Ativo (Em dia)' }
];

export const INITIAL_IMPLEMENTATION_STEPS: ImplementationStep[] = [
  { id: 'IMP-01', fase: 'Fase I: Governança & CNPJ', etapa: '1. Diagnóstico CNPJ & Fiscal', acaoConcreta: 'Cartão CNPJ 49.460.903/0001-44 validado; mapear certidões com contador para licitações.', prazo: 'Novembro/2026', responsavel: 'Gustavo / Contador', situacao: 'Em andamento', criterioConclusao: 'Certidões negativas e regularidade fiscal mapeadas.' },
  { id: 'IMP-02', fase: 'Fase I: Governança & CNPJ', etapa: '2. Quitação Passivo Fornecedores', acaoConcreta: 'Quitar dívida ativa inicial de R$ 1.450,00 (PASSIVO-INICIAL-001) para reativar crédito na praça.', prazo: 'Até 03/12/2026', responsavel: 'Financeiro', situacao: 'Pendente', criterioConclusao: 'Comprovante de quitação anexado no Drive pasta 02.' },
  { id: 'IMP-03', fase: 'Fase I: Governança & CNPJ', etapa: '3. Contratos de Parceria Técnica', acaoConcreta: 'Formalizar Contrato de 27 Cláusulas sem vínculo CLT com Arthur Nascimento e Rodrigo.', prazo: 'Novembro/2026', responsavel: 'Jurídico / Gustavo', situacao: 'Concluído', criterioConclusao: 'Minuta oficial de 9 páginas gerada e pronta para assinatura.' },
  { id: 'IMP-04', fase: 'Fase I: Governança & CNPJ', etapa: '4. Estrutura Google Drive & App', acaoConcreta: 'Pastas 00 a 12 criadas no Drive e integradas ao sistema OficinaAuto-Gestão.', prazo: '26/11/2026', responsavel: 'Sistema / IA', situacao: 'Concluído', criterioConclusao: 'Árvore de pastas 00-12 e sistema web operacionais.' },
  { id: 'IMP-05', fase: 'Fase II: Aporte & Estoque', etapa: '5. Contagem Física do Estoque Antigo', acaoConcreta: 'Catalogar 82 SKUs (288 unidades: óleos, fluidos, filtros Tecfil e 130 terminais axiais ZM).', prazo: '26/11/2026', responsavel: 'Estoque / Técnico', situacao: 'Concluído', criterioConclusao: '82 SKUs registrados com triagem técnica para o Saldão.' },
  { id: 'IMP-06', fase: 'Fase II: Aporte & Estoque', etapa: '6. 1ª Tranche Aporte (R$ 5.000 + R$ 3.000 Caixa)', acaoConcreta: 'Comprar 1ª cesta: 6 baterias D12/D24 (R$ 1.548), 12 pneus JR (R$ 3.332,80) e 2 cx óleo (R$ 668,40).', prazo: 'Até 03/12/2026', responsavel: 'Compras / Gustavo', situacao: 'Em andamento', criterioConclusao: 'Mercadorias entregues na Av. Tiradentes com NF.' },
  { id: 'IMP-07', fase: 'Fase II: Aporte & Estoque', etapa: '7. 2ª Tranche Aporte (R$ 5.000)', acaoConcreta: 'Comprar 2ª cesta (12 pneus R$ 3.332,80 + R$ 440 reserva baterias) e reforçar giro/marketing.', prazo: 'Até 28/12/2026', responsavel: 'Compras / Financeiro', situacao: 'Pendente', criterioConclusao: 'Total de 24 pneus e estoque completo para o Ano Novo.' },
  { id: 'IMP-08', fase: 'Fase III: Saldão & Operação', etapa: '8. Saldão J. Tosta (Natal e Ano Novo)', acaoConcreta: 'Lançar combos de Revisão de Viagem (Óleo + Filtro, Arrefecimento Paraflu, Alinhamento R$ 80).', prazo: '01/12 a 31/12/2026', responsavel: 'Marketing / Oficina', situacao: 'Em andamento', criterioConclusao: 'Agenda de 4 blocos de 90 min/dia na rampa.' },
  { id: 'IMP-09', fase: 'Fase IV: Equipe, Comissões & Resgate', etapa: '9. Motor de Comissões (90/10 e 30%/40%)', acaoConcreta: 'Separar Peças vs Mão de Obra em toda OS e apurar repasse automático por origem do cliente.', prazo: 'Imediato', responsavel: 'OficinaAuto-Gestão', situacao: 'Concluído', criterioConclusao: 'Cálculo automático ativo em todas as OS do sistema.' },
  { id: 'IMP-10', fase: 'Fase IV: Equipe, Comissões & Resgate', etapa: '10. Socorro de Pista BA-099 & Clube Ratos da Pista', acaoConcreta: 'Montar Kit Móvel (R$ 1.200), fechar guincho parceiro e captar 30 assinantes R$ 49,90 + motoristas App.', prazo: 'Dezembro/2026', responsavel: 'Operação / Volante', situacao: 'Em andamento', criterioConclusao: 'WebApp J. Tosta Driver ativo e kit móvel pronto.' }
];

export const DRIVE_FOLDERS_MAP = [
  { codigo: '00', nome: '00 Gestão e Planejamento', descricao: 'Planos mensais (Nov/Dez 2026), decisões e planilhas-mestre', url: 'https://drive.google.com/drive/folders/1V29uyfIVrc2oHzXwn3q67DWWL1o-fhLI' },
  { codigo: '01', nome: '01 Cadastro e Regularização', descricao: 'Cartão CNPJ 49.460.903/0001-44 e pendências fiscais', url: 'https://drive.google.com/drive/folders/1BTduChnUdriLsL2iN94hU81y_nTlBxhA' },
  { codigo: '02', nome: '02 Financeiro e Contabilidade', descricao: 'Caixa, comprovantes, contas a pagar/receber e aportes', url: 'https://drive.google.com/drive/folders/1JupXtBemgTUBIySO0iX7x1i-hT_oalRf' },
  { codigo: '03', nome: '03 Ordens de Serviço e Atendimento', descricao: 'Modelos de OS, PDFs emitidos/assinados por data e placa', url: 'https://drive.google.com/drive/folders/1W_MwONVDqk37BAYtyHCw8TD8wOD0CGvJ' },
  { codigo: '04', nome: '04 Estoque e Produtos', descricao: 'Inventários físicos (82 SKUs) e triagem do Saldão', url: 'https://drive.google.com/drive/folders/1aTU6JrD7fE-I-0I3PV02j491aPYjsqaY' },
  { codigo: '05', nome: '05 Compras e Fornecedores', descricao: 'Cadastro de 16 fornecedores e fotos de cotações (Atacado JR)', url: 'https://drive.google.com/drive/folders/1BtGK3lVAWWjf1e82VtJWl5n-OT4lZoqy' },
  { codigo: '06', nome: '06 Equipe e Prestadores', descricao: 'Pastas do Arthur Nascimento, Rodrigo, repasses e tabela interna', url: 'https://drive.google.com/drive/folders/1nrUGMw6PBjC8hw1CQUVm4YJEsTomaq1m' },
  { codigo: '07', nome: '07 Jurídico e Contratos', descricao: 'Contrato de Parceria Comercial Autônoma (27 cláusulas)', url: 'https://drive.google.com/drive/folders/1qVXEhgQFXKjxq86zKcn20YYbZv3l8hqz' },
  { codigo: '08', nome: '08 Marketing e Identidade Visual', descricao: 'Logomarca oficial J. Tosta, capturas Instagram e campanhas', url: 'https://drive.google.com/drive/folders/13-TPK4zRG4uUr7ET1vvqATEalI32l1vB' },
  { codigo: '09', nome: '09 Estrutura e Equipamentos', descricao: 'Controle de maquinário (Rampa, Alinhador, Balanceadora, Compressor)', url: 'https://drive.google.com/drive/folders/1LP34ly9tde_7PlHHJMUK3chaBUFa0Qwf' },
  { codigo: '10', nome: '10 Indicadores e Relatórios', descricao: 'Visões Diário, Semanal, Mensal e Planilhas Operacionais', url: 'https://drive.google.com/drive/folders/1liDwaJcz8PI1ysXwa6sKo0oo3SfCs1sK' },
  { codigo: '11', nome: '11 Licitações e Contratos Públicos', descricao: 'Certidões, habilitação e editais municipais/estaduais', url: 'https://drive.google.com/drive/folders/1EjZ7d12UOtFeUhM9gFSsGEFlzWKXyx_J' },
  { codigo: '12', nome: '12 Expansão e Novos Negócios', descricao: 'Marketplace, Assistência Móvel/Guincho e Imóveis Externos', url: 'https://drive.google.com/drive/folders/1WmPBZhfy6y2A3iPEFovrW4P13HviorP7' }
];
