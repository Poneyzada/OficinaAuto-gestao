export type CommissionRuleId =
  | 'LOJA_30'          // 30% Profissional / 70% Loja (Cliente da Loja)
  | 'INDICACAO_40'     // 40% Profissional / 60% Loja (Cliente Indicado - Plano Estratégico)
  | 'CONTRATO_45'      // 45% Profissional / 55% Loja (Regra Geral Cláusula 7.1 Contrato)
  | 'ARTHUR_INICIAL_50'// 50% Profissional / 50% Loja (Fase inicial planilha)
  | 'ARTHUR_INDIC_65'  // 65% Profissional / 35% Loja (Acordo específico Arthur planilha)
  | 'PISTA_VOLANTE'    // R$ 40 fixo deslocamento + comissão
  | 'MANUAL';          // Valor manual definido no item

export interface OSItem {
  id: string;
  tipo: 'Produto' | 'Serviço';
  sku?: string;
  descricao: string;
  quantidade: number;
  unidade: string;
  precoUnitario: number;
  custoUnitario: number; // Para cálculo dos 10% sobre o lucro do produto
  desconto: number;
  cortesia?: boolean;
  valorConfirmado: 'Confirmado' | 'Provisório';
  execucao: 'Concluído' | 'Em andamento' | 'A confirmar';
  regraComissao: CommissionRuleId;
  repasseManual?: number;
}

export interface OrdemServico {
  id: string;
  registroInterno: string;
  numeroOS: string;
  dataEmissao: string;
  dataConclusao?: string;
  cliente: string;
  telefone: string;
  cpfCnpj?: string;
  endereco?: string;
  veiculo: string;
  placa: string;
  cor?: string;
  kmAtual?: number;
  proximaTrocaKm?: number;
  executanteId: string;
  executanteNome: string;
  executanteCnpj: string;
  origemCliente: 'Cliente da Loja' | 'Indicação do Profissional' | 'Socorro de Pista (BA-099)' | 'Clube Ratos da Pista (App)' | 'A confirmar';
  formaPagamento: 'Pix' | 'Cartão' | 'Dinheiro' | 'A Prazo' | 'A definir';
  statusPagamento: 'Pago no Caixa' | 'A Receber (Prazo)' | 'Pendente Conciliação';
  valorPago: number;
  observacoes?: string;
  itens: OSItem[];
}

export interface InventoryItem {
  sku: string;
  categoria:
    | 'Óleo de motor'
    | 'Fluido de transmissão ATF'
    | 'Lubrificante de transmissão'
    | 'Fluido de freio'
    | 'Água desmineralizada'
    | 'Aditivo de arrefecimento'
    | 'Filtro de óleo'
    | 'Direção'
    | 'Pneus'
    | 'Baterias';
  produto: string;
  marca: string;
  especificacao: string;
  quantidade: number | null; // null quando pendente de contagem
  custoUnitario: number;
  precoVendaRef: number;
  precoSaldao?: number;
  avaliacaoTecnica: 'Apto / Validado' | 'Pendente' | 'Divergência / Conferir';
  triagemComercial: 'Saldão de Natal' | 'Estoque Giro Normal' | 'Segregar / Validar';
  aplicacaoVeiculos: string;
  anoMotor: string;
  observacoes: string;
  curva: 'A' | 'B' | 'C';
}

export interface PurchaseBasketItem {
  id: string;
  etapaAporte: '1ª Parcela (até 03/12)' | '2ª Parcela (até 28/12)';
  fornecedor: string;
  categoria: 'Baterias' | 'Pneus' | 'Óleos e filtros' | 'Suspensão / reposição';
  skuMarca: string;
  aplicacaoMedida: string;
  quantidade: number;
  unidade: string;
  precoUnitario: number;
  custoTotal: number;
  precoVendaSugerido: number;
  situacao: 'Cesta Planejada' | 'Cotado' | 'Comprado';
  observacao: string;
}

export interface TireReferenceJR {
  id: number;
  medida: string;
  largura: number;
  perfil: number;
  aro: number;
  marca: string;
  precoRef: number;
  bloco: string;
  aplicacaoComum: string;
}

export interface Supplier {
  prioridade: number;
  empresa: string;
  segmento: 'Baterias' | 'Pneus' | 'Óleos e filtros' | 'Autopeças' | 'Peças gerais / manutenção';
  cidade: string;
  telefone: string;
  endereco: string;
  marcas: string;
  entregaAbrantes: string;
  link: string;
  situacao: 'A cotar' | 'Parceiro Atual' | 'Tabela Recebida' | 'Solicitar CNPJ/Catálogo';
}

export interface FleetModel {
  municipio: 'Camaçari' | 'Lauro de Freitas';
  posicao: number;
  modelo: string;
  quantidade: number;
  pecasChave: string;
}

export interface CashEntry {
  id: string;
  data: string;
  tipo: 'Entrada' | 'Saída';
  natureza: 'Realizado (Caixa Efetivo)' | 'Projetado (Planejamento Dezembro)';
  categoria: string;
  descricao: string;
  osRef?: string;
  formaPagamento: string;
  valor: number;
  comprovante?: string;
}

export interface CostDestination {
  id: string;
  grupo: 'Loja / CNPJ' | 'Casa / Família Tosta' | 'Externo';
  beneficiario: 'J. Tosta' | 'Gustavo' | 'Joeliton' | 'Família Tosta' | 'São Cristóvão';
  item: string;
  tipoFluxo: 'Despesa CNPJ' | 'Investimento CNPJ' | 'Capital de giro CNPJ' | 'Meta de retirada' | 'Despesa da casa' | 'Compromisso externo' | 'Receita externa' | 'Reserva externa';
  periodicidade: string;
  valorMensal: number;
  metaIdeal?: number;
  diaVencimento?: number;
  estado: 'Confirmado' | 'Planejado' | 'A levantar';
  observacao: string;
}

export interface CreditCustomer {
  registro: string;
  dataServico: string;
  cliente: string;
  contato: string;
  veiculo: string;
  placa: string;
  servico: string;
  executante: string;
  valor: number;
  vencimento: string;
  limiteRecebimento: string;
  recebido: number;
  status: 'Em atraso' | 'No prazo' | 'Pago';
}

export interface RescueCall {
  id: string;
  dataHora: string;
  cliente: string;
  telefone: string;
  veiculo: string;
  placa: string;
  localizacao: string;
  coordenadas: string;
  tipoPane: 'Bateria Arriada (Booster / Troca)' | 'Pneu Furado / Rasgado' | 'Superaquecimento (Arrefecimento)' | 'Pane Mecânica Grave (Guincho)';
  frente: 'Frente A - Socorro de Pista (Mecânico Volante)' | 'Frente B - Remoção / Guincho Parceiro';
  perfilCliente: 'Avulso (Transeunte BA-099)' | 'Assinante Seguro Oficina (R$ 49,90)' | 'Membro Clube Ratos da Pista (App)';
  taxaDeslocamento: number;
  repasseMecanicoPista: number;
  custoGuinchoTerceiro: number;
  pecaVendida?: string;
  valorPeca: number;
  custoPeca: number;
  mecanicoDesignado: string;
  status: 'Chamado Aberto (GPS)' | 'Mecânico em Deslocamento' | 'Concluído na Pista' | 'Removido p/ Oficina (Convertido em OS)';
  pixConfirmado: boolean;
}

export interface ClubMember {
  id: string;
  nome: string;
  telefone: string;
  veiculo: string;
  placa: string;
  tipoClube: 'Seguro Oficina (Morador / Condomínio)' | 'Clube Ratos da Pista (Motorista App)';
  condominioOuApp: string;
  mensalidade: number;
  kmAtual: number;
  ultimoServico: string;
  indicacoesRealizadas: number;
  creditoIndicacao: number;
  status: 'Ativo (Em dia)' | 'Pendente Pix';
}

export interface PartnerMechanic {
  id: string;
  nomeEmpresarial: string;
  nomeCurto: string;
  cnpj: string;
  endereco: string;
  papel: string;
  pctClienteLoja: number;
  pctClienteProprio: number;
  pctContratoGeral: number;
  pctLucroProduto: number;
  taxaFixaPista: number;
  valesAdiantamentos: number;
  metaServicosMes: number;
  documentoUrl: string;
}

export interface ImplementationStep {
  id: string;
  fase: 'Fase I: Governança & CNPJ' | 'Fase II: Aporte & Estoque' | 'Fase III: Saldão & Operação' | 'Fase IV: Equipe, Comissões & Resgate';
  etapa: string;
  acaoConcreta: string;
  prazo: string;
  responsavel: string;
  situacao: 'Concluído' | 'Em andamento' | 'Pendente';
  criterioConclusao: string;
}
