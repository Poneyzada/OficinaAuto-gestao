export type CategoryId =
  | 'todos'
  | 'saldao'
  | 'servicos'
  | 'pneus'
  | 'baterias'
  | 'oleos'
  | 'arrefecimento'
  | 'direcao';

export type VehicleFilterId =
  | 'todos'
  | 'gol-voyage-fox'
  | 'argo-mobi-uno-palio'
  | 'onix-celta-corsa'
  | 'ka-fiesta-ecosport'
  | 'kwid-sandero-logan'
  | 'hb20'
  | 'suv-toro-renegade'
  | 'civic-corolla';

export interface CatalogItem {
  id: string;
  sku: string;
  title: string;
  subtitle: string;
  category: Exclude<CategoryId, 'todos'>;
  categoryLabel: string;
  tag: string; // Tag que vai pro WhatsApp (ex: #SALDAO-NATAL, #PNEUS, #ALINHAMENTO-3D)
  badge?: string;
  price: number;
  originalPrice?: number;
  unitLabel: string;
  brand: string;
  spec: string;
  vehicles: VehicleFilterId[];
  vehicleText: string;
  timeOrStock: string;
  highlight?: boolean;
  cardAccent: string;
  kitEligible?: boolean;
}

export interface HeroLine {
  id: string;
  shortLabel: string;
  kicker: string;
  headlineTop: string;
  headlineBottom: string;
  description: string;
  startingPrice: number;
  priceNote: string;
  tag: string;
  stat1Label: string;
  stat1Value: string;
  stat2Label: string;
  stat2Value: string;
  stat3Label: string;
  stat3Value: string;
  accentHex: string;
  glowRgba: string;
  targetCategory: CategoryId;
  featuredItemId: string;
}

export const JTOSTA_STORE = {
  brandName: 'J. TOSTA',
  fullName: 'J. Tosta Centro Automotivo',
  tagline: 'Confiança e Qualidade Premium para seu Carro',
  cnpj: '49.460.903/0001-44',
  address: 'Av. Tiradentes, nº 23 — Vila de Abrantes, Camaçari/BA',
  cep: 'CEP 42.827-762',
  whatsappDisplay: '(71) 99610-9347',
  whatsappNumber: '5571996109347', // Número oficial do Instagram @j.tosta.autocenter
  secondaryPhone: '(71) 98260-0660',
  instagramHandle: '@j.tosta.autocenter',
  instagramUrl: 'https://www.instagram.com/j.tosta.autocenter/',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Av.+Tiradentes+23+Vila+de+Abrantes+Camacari+BA',
  hours: 'Seg a Sex: 08h às 18h • Sáb: 08h às 13h'
};

export const HERO_LINES: HeroLine[] = [
  {
    id: 'alinhamento-pneus',
    shortLabel: 'Alinhamento 3D & Pneus',
    kicker: 'ALINHAMENTO 3D • BALANCEAMENTO • PNEUS NOVOS',
    headlineTop: 'PRECISÃO 3D',
    headlineBottom: 'EM CADA RODA.',
    description:
      'Alinhamento computadorizado 3D, balanceamento das 4 rodas e pneus das medidas mais procuradas de Abrantes e Lauro de Freitas — com montagem grátis na compra do pneu.',
    startingPrice: 80.0,
    priceNote: 'Pacote Alinhamento + Balanceamento 4 rodas',
    tag: '#ALINHAMENTO-3D',
    stat1Label: 'Pacote 4 Rodas',
    stat1Value: 'R$ 80,00',
    stat2Label: 'Montagem Pneu',
    stat2Value: 'CORTESIA',
    stat3Label: 'Tempo na Rampa',
    stat3Value: '~50 min',
    accentHex: '#2563EB',
    glowRgba: 'rgba(37, 99, 235, 0.34)',
    targetCategory: 'pneus',
    featuredItemId: 'SRV-004'
  },
  {
    id: 'saldao-revisao',
    shortLabel: 'Saldão de Revisão',
    kicker: 'CAMPANHA ESPECIAL DE FIM DE ANO • VILA DE ABRANTES',
    headlineTop: 'SALDÃO DE',
    headlineBottom: 'REVISÃO TOTAL.',
    description:
      'Vai pegar a Estrada do Coco ou viajar no feriado? Combos prontos de troca de óleo Lubrax/Mobil, filtro Tecfil, aditivo Paraflu e revisão preventiva com preço fechado.',
    startingPrice: 149.8,
    priceNote: 'Combos a partir de R$ 149,80',
    tag: '#SALDAO-JTOSTA',
    stat1Label: 'Combo Arrefec.',
    stat1Value: 'R$ 153,50',
    stat2Label: 'Combo 5W30',
    stat2Value: 'R$ 281,60',
    stat3Label: 'Check-up 15 Itens',
    stat3Value: 'GRÁTIS',
    accentHex: '#D4AF37',
    glowRgba: 'rgba(212, 175, 55, 0.32)',
    targetCategory: 'saldao',
    featuredItemId: 'CMB-01'
  },
  {
    id: 'oleos-filtros',
    shortLabel: 'Óleos & Filtros',
    kicker: 'LUBRAX • MOBIL • SHELL • RADNAQ • FILTROS TECFIL',
    headlineTop: 'MOTOR LIMPO,',
    headlineBottom: 'ZERO DESGASTE.',
    description:
      'Óleos 0W20, 5W30 e 20W50 com especificação exata para o seu motor, filtros de óleo, ar, combustível e cabine pronta entrega na Av. Tiradentes.',
    startingPrice: 32.0,
    priceNote: 'Filtros Tecfil a partir de R$ 32 • Troca M.O. R$ 70',
    tag: '#TROCA-DE-OLEO',
    stat1Label: 'Lubrax 5W30',
    stat1Value: 'R$ 49,90/L',
    stat2Label: 'Mobil 20W50',
    stat2Value: 'R$ 39,90/L',
    stat3Label: 'Troca Completa',
    stat3Value: '~40 min',
    accentHex: '#F59E0B',
    glowRgba: 'rgba(245, 158, 11, 0.30)',
    targetCategory: 'oleos',
    featuredItemId: 'JT-EST-001'
  },
  {
    id: 'baterias-scanner',
    shortLabel: 'Baterias & Scanner',
    kicker: 'BATERIAS CRAL / HELIAR • DIAGNÓSTICO ELETRÔNICO OBD',
    headlineTop: 'PARTIDA NA',
    headlineBottom: 'PRIMEIRA CHAVE.',
    description:
      'Baterias D12 (45/50Ah) e D24 (60Ah) com teste de alternador na hora, diagnóstico por scanner eletrônico e troca rápida sem dor de cabeça.',
    startingPrice: 369.0,
    priceNote: 'Bateria Cral 50Ah à base de troca',
    tag: '#BATERIAS-ELETRICA',
    stat1Label: 'Bateria D12',
    stat1Value: 'R$ 369,00',
    stat2Label: 'Bateria D24',
    stat2Value: 'R$ 469,00',
    stat3Label: 'Teste Carga',
    stat3Value: 'INCLUSO',
    accentHex: '#10B981',
    glowRgba: 'rgba(16, 185, 129, 0.28)',
    targetCategory: 'baterias',
    featuredItemId: 'BAT-D12'
  },
  {
    id: 'socorro-ba099',
    shortLabel: 'Socorro BA-099 & App',
    kicker: 'ESTRADA DO COCO • ABRANTES • CLUBE RATOS DA PISTA',
    headlineTop: 'SOCORRO NA',
    headlineBottom: 'ESTRADA DO COCO.',
    description:
      'Ficou parado na BA-099 por bateria arriada, pneu furado ou superaquecimento? Acione nosso mecânico volante ou entre no Clube Ratos da Pista (taxa zero para Uber/99).',
    startingPrice: 49.9,
    priceNote: 'Plano Seguro Oficina R$ 49,90/mês • Avulso R$ 135',
    tag: '#SOS-BA099',
    stat1Label: 'Seguro Oficina',
    stat1Value: 'R$ 49,90/m',
    stat2Label: 'Motorista App',
    stat2Value: 'TAXA ZERO',
    stat3Label: 'Cobertura',
    stat3Value: 'BA-099 / RMS',
    accentHex: '#E11D48',
    glowRgba: 'rgba(225, 29, 72, 0.28)',
    targetCategory: 'servicos',
    featuredItemId: 'SRV-012'
  }
];

export const CATEGORY_FILTERS: { id: CategoryId; label: string; tag: string }[] = [
  { id: 'todos', label: 'Tudo no Catálogo', tag: '#CATALOGO-GERAL' },
  { id: 'saldao', label: 'Saldão Combos', tag: '#SALDAO-NATAL' },
  { id: 'servicos', label: 'Serviços & M.O.', tag: '#SERVICOS-OFICINA' },
  { id: 'pneus', label: 'Pneus', tag: '#PNEUS' },
  { id: 'baterias', label: 'Baterias', tag: '#BATERIAS' },
  { id: 'oleos', label: 'Óleos & Filtros', tag: '#OLEOS-FILTROS' },
  { id: 'arrefecimento', label: 'Arrefecimento & Freios', tag: '#ARREFECIMENTO-FREIOS' },
  { id: 'direcao', label: 'Direção & Suspensão ZM', tag: '#DIRECAO-SUSPENSAO' }
];

export const VEHICLE_FILTERS: { id: VehicleFilterId; label: string; short: string }[] = [
  { id: 'todos', label: 'Todos os Veículos', short: 'Todos os Carros' },
  { id: 'gol-voyage-fox', label: 'VW Gol / Voyage / Fox / Saveiro', short: 'VW Gol / Fox / Voyage' },
  { id: 'argo-mobi-uno-palio', label: 'Fiat Argo / Mobi / Uno / Palio / Strada', short: 'Fiat Argo / Mobi / Palio' },
  { id: 'onix-celta-corsa', label: 'Chevrolet Onix / Prisma / Celta / Classic', short: 'GM Onix / Celta / Classic' },
  { id: 'ka-fiesta-ecosport', label: 'Ford Ka / Fiesta / EcoSport', short: 'Ford Ka / Fiesta' },
  { id: 'kwid-sandero-logan', label: 'Renault Kwid / Sandero / Logan / Duster', short: 'Renault Kwid / Sandero' },
  { id: 'hb20', label: 'Hyundai HB20 / Creta / ix35', short: 'Hyundai HB20 / Creta' },
  { id: 'suv-toro-renegade', label: 'Fiat Toro / Jeep Renegade / Compass', short: 'Toro / Renegade / Compass' },
  { id: 'civic-corolla', label: 'Honda Civic / Toyota Corolla / Etios', short: 'Civic / Corolla / Etios' }
];

const ALL_VEHICLES: VehicleFilterId[] = [
  'gol-voyage-fox',
  'argo-mobi-uno-palio',
  'onix-celta-corsa',
  'ka-fiesta-ecosport',
  'kwid-sandero-logan',
  'hb20',
  'suv-toro-renegade',
  'civic-corolla'
];

export const CATALOG_ITEMS: CatalogItem[] = [
  // ===================== COMBOS SALDÃO DE NATAL / REVISÃO =====================
  {
    id: 'CMB-01',
    sku: 'CMB-OLEO-5W30',
    title: 'Combo Troca de Óleo 5W30 + Filtro Tecfil + Check-up',
    subtitle: '4L Lubrax 5W30 Sintético (ou Radnaq 0W20) + 1 Filtro de Óleo Tecfil + Mão de Obra Inclusa',
    category: 'saldao',
    categoryLabel: 'Saldão Combos',
    tag: '#SALDAO-OLEO-5W30',
    badge: 'MAIS PEDIDO',
    price: 281.6,
    originalPrice: 334.0,
    unitLabel: 'combo completo',
    brand: 'Lubrax / Tecfil',
    spec: '4L 5W30 + Filtro + M.O.',
    vehicles: ['argo-mobi-uno-palio', 'onix-celta-corsa', 'hb20', 'ka-fiesta-ecosport', 'kwid-sandero-logan'],
    vehicleText: 'Argo, Onix, HB20, Ford Ka, Kwid, Prisma',
    timeOrStock: 'Pronta entrega • ~40 min',
    highlight: true,
    cardAccent: '#D4AF37',
    kitEligible: true
  },
  {
    id: 'CMB-02',
    sku: 'CMB-OLEO-20W50',
    title: 'Combo Troca de Óleo 20W50 (Mobil/Shell) + Filtro',
    subtitle: '4L Óleo Mineral Mobil ou Shell 20W50 + Filtro Tecfil (PSL560/PSL55) + Mão de Obra',
    category: 'saldao',
    categoryLabel: 'Saldão Combos',
    tag: '#SALDAO-OLEO-20W50',
    badge: 'SALDÃO',
    price: 236.6,
    originalPrice: 280.0,
    unitLabel: 'combo completo',
    brand: 'Mobil / Shell / Tecfil',
    spec: '4L 20W50 + Filtro + M.O.',
    vehicles: ['gol-voyage-fox', 'argo-mobi-uno-palio', 'onix-celta-corsa', 'ka-fiesta-ecosport'],
    vehicleText: 'Gol, Voyage, Uno, Palio, Celta, Classic, Fiesta',
    timeOrStock: 'Pronta entrega • ~40 min',
    cardAccent: '#F59E0B',
    kitEligible: true
  },
  {
    id: 'CMB-03',
    sku: 'CMB-ARREFECIMENTO',
    title: 'Combo Verão Arrefecimento (Paraflu + Limpeza)',
    subtitle: '2x Aditivo Radiador (Paraflu/Orbi/AdibraXX) + 3x Água Bi-Desmineralizada + Limpeza do Sistema',
    category: 'saldao',
    categoryLabel: 'Saldão Combos',
    tag: '#SALDAO-ARREFECIMENTO',
    badge: 'PRÉ-VIAGEM',
    price: 153.5,
    originalPrice: 192.0,
    unitLabel: 'combo completo',
    brand: 'Paraflu / Braspure',
    spec: '2 Aditivos + 3L Água + M.O.',
    vehicles: ALL_VEHICLES,
    vehicleText: 'Todos os veículos (Evita superaquecimento na BA-099)',
    timeOrStock: 'Pronta entrega • ~50 min',
    highlight: true,
    cardAccent: '#E11D48',
    kitEligible: true
  },
  {
    id: 'CMB-04',
    sku: 'CMB-DIRECAO-ZM',
    title: 'Combo Direção Segura (Par Axial ZM + Alinhamento 3D)',
    subtitle: '2x Terminais Axiais ZM originais + Troca + Pacote Alinhamento 3D e Balanceamento 4 Rodas',
    category: 'saldao',
    categoryLabel: 'Saldão Combos',
    tag: '#SALDAO-DIRECAO-ZM',
    badge: 'ECONOMIA REAL',
    price: 364.0,
    originalPrice: 430.0,
    unitLabel: 'combo completo',
    brand: 'ZM Original + Rampa 3D',
    spec: 'Par Axial ZM + Alin/Bal 4R',
    vehicles: ['argo-mobi-uno-palio', 'onix-celta-corsa', 'gol-voyage-fox', 'ka-fiesta-ecosport', 'kwid-sandero-logan'],
    vehicleText: 'Argo, Onix, Gol, Voyage, Fox, Fiesta, Ka, Sandero',
    timeOrStock: '130 peças ZM em estoque • ~90 min',
    cardAccent: '#2563EB',
    kitEligible: true
  },
  {
    id: 'CMB-05',
    sku: 'CMB-FREIO-DOT4',
    title: 'Combo Freio Seguro na Rodovia (Fluido VW DOT 4 + Sangria)',
    subtitle: '2x Fluido de Freio Original VW DOT 4 (ou DOT 3) + Sangria Completa e Regulagem nas 4 Rodas',
    category: 'saldao',
    categoryLabel: 'Saldão Combos',
    tag: '#SALDAO-FREIOS',
    badge: 'SEGURANÇA',
    price: 149.8,
    originalPrice: 184.0,
    unitLabel: 'combo completo',
    brand: 'Volkswagen DOT 4',
    spec: '2x Fluido + Sangria 4R',
    vehicles: ALL_VEHICLES,
    vehicleText: 'Todos os veículos com freio ABS / DOT 3 e DOT 4',
    timeOrStock: '28 frascos em estoque • ~45 min',
    cardAccent: '#0EA5E9',
    kitEligible: true
  },

  // ===================== SERVIÇOS & MÃO DE OBRA TABELADA =====================
  {
    id: 'SRV-004',
    sku: 'SRV-004',
    title: 'Pacote Alinhamento 3D + Balanceamento (4 Rodas)',
    subtitle: 'Alinhamento computadorizado de precisão + balanceamento completo nas 4 rodas',
    category: 'servicos',
    categoryLabel: 'Serviços & M.O.',
    tag: '#ALINHAMENTO-BALANCEAMENTO',
    badge: 'CAMPEÃO',
    price: 80.0,
    originalPrice: 100.0,
    unitLabel: 'pacote 4 rodas',
    brand: 'Rampa 3D J. Tosta',
    spec: 'Alinhamento + 4 Balanceamentos',
    vehicles: ALL_VEHICLES,
    vehicleText: 'Todos os carros de passeio e utilitários leves',
    timeOrStock: 'Agenda diária • ~50 min',
    highlight: true,
    cardAccent: '#2563EB',
    kitEligible: true
  },
  {
    id: 'SRV-001',
    sku: 'SRV-001',
    title: 'Alinhamento de Direção 3D Avulso',
    subtitle: 'Ajuste de convergência e geometria da direção para evitar desgaste irregular dos pneus',
    category: 'servicos',
    categoryLabel: 'Serviços & M.O.',
    tag: '#ALINHAMENTO-3D',
    price: 60.0,
    unitLabel: 'por veículo',
    brand: 'J. Tosta 3D',
    spec: 'Geometria 3D',
    vehicles: ALL_VEHICLES,
    vehicleText: 'Todos os veículos',
    timeOrStock: 'Na hora • ~30 min',
    cardAccent: '#2563EB'
  },
  {
    id: 'SRV-006',
    sku: 'SRV-006',
    title: 'Pacote Mão de Obra — Troca de Óleo e Todos os Filtros',
    subtitle: 'Substituição de óleo, filtro de óleo, ar, combustível e higienização de filtro de cabine',
    category: 'servicos',
    categoryLabel: 'Serviços & M.O.',
    tag: '#REVISAO-OLEO-FILTROS',
    price: 180.0,
    unitLabel: 'pacote M.O.',
    brand: 'Serviço Técnico',
    spec: 'M.O. Revisão 4 Filtros',
    vehicles: ALL_VEHICLES,
    vehicleText: 'Todos os veículos (Peças à parte ou em combo)',
    timeOrStock: '~45 min',
    cardAccent: '#D4AF37'
  },
  {
    id: 'SRV-007',
    sku: 'SRV-007',
    title: 'Troca de Óleo — Somente Mão de Obra',
    subtitle: 'Trazendo seu óleo e filtro ou para manutenção rápida de rotina (ideal para motoristas de app)',
    category: 'servicos',
    categoryLabel: 'Serviços & M.O.',
    tag: '#TROCA-OLEO-MO',
    price: 70.0,
    unitLabel: 'serviço',
    brand: 'Serviço Técnico',
    spec: 'M.O. Troca Rápida',
    vehicles: ALL_VEHICLES,
    vehicleText: 'Todos os veículos • Especial Ratos da Pista',
    timeOrStock: '~30 min',
    cardAccent: '#F59E0B'
  },
  {
    id: 'SRV-008',
    sku: 'SRV-008',
    title: 'Regulagem da Caixa de Direção',
    subtitle: 'Eliminação de folgas, ruídos e ajuste fino da caixa de direção mecânica/elétrica',
    category: 'servicos',
    categoryLabel: 'Serviços & M.O.',
    tag: '#CAIXA-DE-DIRECAO',
    price: 180.0,
    unitLabel: 'serviço',
    brand: 'Mecânica Especializada',
    spec: 'Ajuste & Revisão',
    vehicles: ALL_VEHICLES,
    vehicleText: 'Argo, Onix, Gol, HB20, Palio, Kwid e multimarcas',
    timeOrStock: '~90 min',
    cardAccent: '#3B82F6'
  },
  {
    id: 'SRV-011',
    sku: 'SRV-011',
    title: 'Substituição de Pastilhas de Freio Dianteiras',
    subtitle: 'Troca das pastilhas dianteiras com limpeza de pinças e inspeção dos discos de freio',
    category: 'servicos',
    categoryLabel: 'Serviços & M.O.',
    tag: '#FREIOS-PASTILHAS',
    price: 70.0,
    unitLabel: 'mão de obra',
    brand: 'Sistema de Freios',
    spec: 'Eixo Dianteiro',
    vehicles: ALL_VEHICLES,
    vehicleText: 'Todos os carros de passeio e SUVs (ix35, Toro, Renegade)',
    timeOrStock: '~40 min',
    cardAccent: '#0EA5E9',
    kitEligible: true
  },
  {
    id: 'SRV-009',
    sku: 'SRV-009',
    title: 'Troca de Coxim do Motor / Câmbio',
    subtitle: 'Eliminação de vibrações no volante e na cabine com substituição técnica do coxim',
    category: 'servicos',
    categoryLabel: 'Serviços & M.O.',
    tag: '#COXIM-MOTOR',
    price: 150.0,
    unitLabel: 'mão de obra',
    brand: 'Mecânica Geral',
    spec: 'Troca Técnica',
    vehicles: ALL_VEHICLES,
    vehicleText: 'Argo, Onix, Gol, Fiesta, Palio, HB20',
    timeOrStock: '~60 min',
    cardAccent: '#6366F1'
  },
  {
    id: 'SRV-010',
    sku: 'SRV-010',
    title: 'Cambagem Automotiva (Por Eixo)',
    subtitle: 'Correção de inclinação das rodas para alinhamento perfeito e maior vida útil dos pneus',
    category: 'servicos',
    categoryLabel: 'Serviços & M.O.',
    tag: '#CAMBAGEM',
    price: 150.0,
    unitLabel: 'serviço',
    brand: 'Geometria J. Tosta',
    spec: 'Correção de Eixo',
    vehicles: ALL_VEHICLES,
    vehicleText: 'Todos os veículos',
    timeOrStock: '~60 min',
    cardAccent: '#2563EB'
  },
  {
    id: 'SRV-012',
    sku: 'SRV-SOS-099',
    title: 'Socorro de Pista BA-099 (Mecânico Volante)',
    subtitle: 'Atendimento emergencial na Estrada do Coco / Abrantes: chupeta booster, bateria, pneu ou arrefecimento',
    category: 'servicos',
    categoryLabel: 'Serviços & M.O.',
    tag: '#SOS-BA099-AVULSO',
    badge: 'URGÊNCIA',
    price: 135.0,
    unitLabel: 'deslocamento + diag.',
    brand: 'Volante J. Tosta',
    spec: 'Grátis p/ Clube App/Seguro',
    vehicles: ALL_VEHICLES,
    vehicleText: 'Vila de Abrantes, BA-099, Busca Vida e Lauro de Freitas',
    timeOrStock: 'Acionamento imediato via WhatsApp',
    cardAccent: '#E11D48'
  },

  // ===================== PNEUS (TABELA ATACADO JR / HIFLY / APLUS / DOUBLESTAR) =====================
  {
    id: 'PN-175-65-14',
    sku: 'PNEU-175-65-14',
    title: 'Pneu 175/65 R14 Novo (Aplus / Hifly)',
    subtitle: 'Medida mais vendida da região! Inclui MONTAGEM CORTESIA na loja (economia de R$ 20/pneu)',
    category: 'pneus',
    categoryLabel: 'Pneus',
    tag: '#PNEU-175-65-R14',
    badge: 'MONTAGEM GRÁTIS',
    price: 386.0,
    originalPrice: 406.0,
    unitLabel: 'por unidade',
    brand: 'Aplus / Hifly',
    spec: '175/65 R14',
    vehicles: ['argo-mobi-uno-palio', 'ka-fiesta-ecosport'],
    vehicleText: 'Fiat Argo, Palio, Siena, Uno, Ford Ka, Fiesta',
    timeOrStock: 'Montagem grátis na hora',
    highlight: true,
    cardAccent: '#2563EB',
    kitEligible: true
  },
  {
    id: 'PN-185-65-15',
    sku: 'PNEU-185-65-15',
    title: 'Pneu 185/65 R15 Novo (Aplus)',
    subtitle: 'Queridinho dos motoristas de aplicativo! Excelente durabilidade + Montagem Cortesia',
    category: 'pneus',
    categoryLabel: 'Pneus',
    tag: '#PNEU-185-65-R15',
    badge: 'FAVORITO APP',
    price: 379.0,
    originalPrice: 399.0,
    unitLabel: 'por unidade',
    brand: 'Aplus',
    spec: '185/65 R15',
    vehicles: ['onix-celta-corsa', 'hb20', 'kwid-sandero-logan'],
    vehicleText: 'Onix, Prisma, HB20S, Sandero, Logan, Versa',
    timeOrStock: 'Montagem grátis na hora',
    cardAccent: '#2563EB',
    kitEligible: true
  },
  {
    id: 'PN-175-70-13',
    sku: 'PNEU-175-70-13',
    title: 'Pneu 175/70 R13 Novo (Aplus)',
    subtitle: 'Alta resistência para ruas urbanas e rodovias + Montagem Cortesia na Av. Tiradentes',
    category: 'pneus',
    categoryLabel: 'Pneus',
    tag: '#PNEU-175-70-R13',
    badge: 'MONTAGEM GRÁTIS',
    price: 369.0,
    originalPrice: 389.0,
    unitLabel: 'por unidade',
    brand: 'Aplus',
    spec: '175/70 R13',
    vehicles: ['gol-voyage-fox', 'argo-mobi-uno-palio', 'onix-celta-corsa'],
    vehicleText: 'VW Gol, Uno Mille, Celta, Classic, Palio Fire',
    timeOrStock: 'Montagem grátis na hora',
    cardAccent: '#1D4ED8'
  },
  {
    id: 'PN-175-70-14',
    sku: 'PNEU-175-70-14',
    title: 'Pneu 175/70 R14 Novo (Linha Passeio/Utilitário)',
    subtitle: 'Ideal para Strada, Voyage, Fox e Gol com conforto e aderência + Montagem Cortesia',
    category: 'pneus',
    categoryLabel: 'Pneus',
    tag: '#PNEU-175-70-R14',
    price: 419.0,
    unitLabel: 'por unidade',
    brand: 'Linha Importada Premium',
    spec: '175/70 R14',
    vehicles: ['gol-voyage-fox', 'argo-mobi-uno-palio'],
    vehicleText: 'Fiat Strada, Doblò, VW Voyage, Fox, Gol',
    timeOrStock: 'Montagem grátis na hora',
    cardAccent: '#1D4ED8'
  },
  {
    id: 'PN-205-55-16',
    sku: 'PNEU-205-55-16',
    title: 'Pneu 205/55 R16 Novo (Doublestar)',
    subtitle: 'Desempenho silencioso e segurança em pista molhada para sedãs médios + Montagem Cortesia',
    category: 'pneus',
    categoryLabel: 'Pneus',
    tag: '#PNEU-205-55-R16',
    badge: 'SEDÃS & HATCHS',
    price: 429.0,
    unitLabel: 'por unidade',
    brand: 'Doublestar',
    spec: '205/55 R16',
    vehicles: ['civic-corolla', 'gol-voyage-fox', 'onix-celta-corsa'],
    vehicleText: 'Toyota Corolla, Honda Civic, Cruze, Focus, Virtus, Golf',
    timeOrStock: 'Montagem grátis na hora',
    cardAccent: '#0EA5E9'
  },
  {
    id: 'PN-205-60-15',
    sku: 'PNEU-205-60-15',
    title: 'Pneu 205/60 R15 Novo (Aplus)',
    subtitle: 'Reforçado para CrossFox, EcoSport e Sandero Stepway + Montagem Cortesia',
    category: 'pneus',
    categoryLabel: 'Pneus',
    tag: '#PNEU-205-60-R15',
    price: 449.0,
    unitLabel: 'por unidade',
    brand: 'Aplus',
    spec: '205/60 R15',
    vehicles: ['ka-fiesta-ecosport', 'gol-voyage-fox', 'kwid-sandero-logan'],
    vehicleText: 'Ford EcoSport, VW CrossFox, Sandero Stepway',
    timeOrStock: 'Montagem grátis na hora',
    cardAccent: '#0EA5E9'
  },
  {
    id: 'PN-215-60-16',
    sku: 'PNEU-215-60-16',
    title: 'Pneu 215/60 R16 SUV (Aplus)',
    subtitle: 'Medida oficial para SUVs e picapes médias da região + Montagem Cortesia',
    category: 'pneus',
    categoryLabel: 'Pneus',
    tag: '#PNEU-215-60-R16',
    badge: 'LINHA SUV',
    price: 669.0,
    unitLabel: 'por unidade',
    brand: 'Aplus SUV',
    spec: '215/60 R16',
    vehicles: ['suv-toro-renegade', 'hb20', 'kwid-sandero-logan'],
    vehicleText: 'Fiat Toro, Jeep Renegade, Hyundai Creta, Duster, Oroch',
    timeOrStock: 'Sob consulta / 24h',
    cardAccent: '#0284C7'
  },

  // ===================== BATERIAS =====================
  {
    id: 'BAT-D12',
    sku: 'BAT-CRAL-D12',
    title: 'Bateria Automotiva Cral D12 (45Ah / 50Ah)',
    subtitle: 'Preço à base de troca (com casco). Instalação + teste de alternador grátis na oficina',
    category: 'baterias',
    categoryLabel: 'Baterias',
    tag: '#BATERIA-D12',
    badge: 'INSTALAÇÃO GRÁTIS',
    price: 369.0,
    originalPrice: 410.0,
    unitLabel: 'base de troca',
    brand: 'Cral / Heliar',
    spec: '12V • 45Ah / 50Ah',
    vehicles: ['gol-voyage-fox', 'argo-mobi-uno-palio', 'onix-celta-corsa', 'ka-fiesta-ecosport', 'kwid-sandero-logan', 'hb20'],
    vehicleText: 'Gol, Uno, Palio, Onix, HB20, Ka, Kwid, Celta',
    timeOrStock: 'Pronta entrega + Socorro BA-099',
    highlight: true,
    cardAccent: '#10B981',
    kitEligible: true
  },
  {
    id: 'BAT-D24',
    sku: 'BAT-CRAL-D24',
    title: 'Bateria Automotiva Cral D24 (60Ah)',
    subtitle: 'Alta partida a frio (CCA) para veículos completos, sedãs e SUVs. Base de troca + teste elétrico',
    category: 'baterias',
    categoryLabel: 'Baterias',
    tag: '#BATERIA-D24-60AH',
    badge: 'ALTA POTÊNCIA',
    price: 469.0,
    originalPrice: 520.0,
    unitLabel: 'base de troca',
    brand: 'Cral / Heliar',
    spec: '12V • 60Ah',
    vehicles: ['argo-mobi-uno-palio', 'suv-toro-renegade', 'civic-corolla', 'hb20', 'gol-voyage-fox'],
    vehicleText: 'Argo, Toro, Renegade, Corolla, Civic, ix35, Fox',
    timeOrStock: 'Pronta entrega + Socorro BA-099',
    cardAccent: '#059669'
  },

  // ===================== ÓLEOS & FILTROS (ESTOQUE REAL J. TOSTA) =====================
  {
    id: 'JT-EST-001',
    sku: 'JT-EST-001',
    title: 'Óleo de Motor Lubrax 5W30 Sintético (1 Litro)',
    subtitle: 'Proteção superior para motores modernos 1.0, 1.4 e 1.6 — preço especial de Saldão',
    category: 'oleos',
    categoryLabel: 'Óleos & Filtros',
    tag: '#OLEO-LUBRAX-5W30',
    badge: 'SALDÃO',
    price: 49.9,
    originalPrice: 59.0,
    unitLabel: 'por litro',
    brand: 'Lubrax',
    spec: '5W30 Sintético • 1L',
    vehicles: ['argo-mobi-uno-palio', 'onix-celta-corsa', 'hb20', 'ka-fiesta-ecosport'],
    vehicleText: 'Fiat Argo, Onix, HB20, Ford Ka, Prisma',
    timeOrStock: '13 litros em estoque imediato',
    cardAccent: '#D4AF37'
  },
  {
    id: 'JT-EST-003',
    sku: 'JT-EST-003',
    title: 'Óleo de Motor Radnaq 0W20 Sintético (1 Litro)',
    subtitle: 'Baixa viscosidade para motores 3 cilindros modernos com economia de combustível',
    category: 'oleos',
    categoryLabel: 'Óleos & Filtros',
    tag: '#OLEO-0W20',
    badge: 'SALDÃO',
    price: 42.9,
    originalPrice: 52.0,
    unitLabel: 'por litro',
    brand: 'Radnaq',
    spec: '0W20 Sintético • 1L',
    vehicles: ['argo-mobi-uno-palio', 'kwid-sandero-logan', 'hb20', 'onix-celta-corsa'],
    vehicleText: 'Argo Firefly, Kwid, HB20, Onix Turbo',
    timeOrStock: '14 litros em estoque imediato',
    cardAccent: '#F59E0B'
  },
  {
    id: 'JT-EST-002',
    sku: 'JT-EST-002',
    title: 'Óleo de Motor Mobil / Shell 20W50 (1 Litro)',
    subtitle: 'Lubrificação reforçada para motores tradicionais e alta quilometragem',
    category: 'oleos',
    categoryLabel: 'Óleos & Filtros',
    tag: '#OLEO-20W50',
    price: 39.9,
    originalPrice: 48.0,
    unitLabel: 'por litro',
    brand: 'Mobil / Shell',
    spec: '20W50 Mineral • 1L',
    vehicles: ['gol-voyage-fox', 'argo-mobi-uno-palio', 'onix-celta-corsa'],
    vehicleText: 'Gol, Uno Mille, Palio, Celta, Classic, Voyage',
    timeOrStock: '18 litros em estoque imediato',
    cardAccent: '#D97706'
  },
  {
    id: 'JT-EST-017',
    sku: 'JT-EST-017',
    title: 'Filtro de Óleo Tecfil PSL560 (Linha VW)',
    subtitle: 'Filtragem de alta eficiência para motores Volkswagen EA111',
    category: 'oleos',
    categoryLabel: 'Óleos & Filtros',
    tag: '#FILTRO-PSL560',
    price: 32.0,
    originalPrice: 38.0,
    unitLabel: 'unidade',
    brand: 'Tecfil',
    spec: 'PSL560',
    vehicles: ['gol-voyage-fox'],
    vehicleText: 'VW Gol, Voyage, Fox, Saveiro (EA111)',
    timeOrStock: '7 unidades em estoque',
    cardAccent: '#2563EB'
  },
  {
    id: 'JT-EST-019',
    sku: 'JT-EST-019',
    title: 'Filtro de Óleo Tecfil PSL55 (Linha Fiat Fire)',
    subtitle: 'Aplicação direta nos motores Fiat Fire 1.0 e 1.4',
    category: 'oleos',
    categoryLabel: 'Óleos & Filtros',
    tag: '#FILTRO-PSL55',
    price: 32.0,
    originalPrice: 38.0,
    unitLabel: 'unidade',
    brand: 'Tecfil',
    spec: 'PSL55',
    vehicles: ['argo-mobi-uno-palio'],
    vehicleText: 'Fiat Uno, Palio, Strada, Siena, Mobi (Fire)',
    timeOrStock: '4 unidades em estoque',
    cardAccent: '#2563EB'
  },
  {
    id: 'JT-EST-018',
    sku: 'JT-EST-018',
    title: 'Filtro de Óleo Tecfil PSL77 / PL77 (Renault)',
    subtitle: 'Ideal para revisões rápidas da linha Renault e motoristas de aplicativo',
    category: 'oleos',
    categoryLabel: 'Óleos & Filtros',
    tag: '#FILTRO-RENAULT',
    price: 33.0,
    originalPrice: 39.0,
    unitLabel: 'unidade',
    brand: 'Tecfil',
    spec: 'PL77 / PSL78',
    vehicles: ['kwid-sandero-logan'],
    vehicleText: 'Renault Kwid, Sandero, Logan, Duster',
    timeOrStock: '8 unidades em estoque',
    cardAccent: '#2563EB'
  },
  {
    id: 'JT-EST-022',
    sku: 'JT-EST-022',
    title: 'Filtro de Óleo Tecfil PSL129 (Toyota)',
    subtitle: 'Qualidade original para linha Toyota Corolla, Etios e Yaris',
    category: 'oleos',
    categoryLabel: 'Óleos & Filtros',
    tag: '#FILTRO-TOYOTA',
    price: 35.0,
    originalPrice: 42.0,
    unitLabel: 'unidade',
    brand: 'Tecfil',
    spec: 'PSL129',
    vehicles: ['civic-corolla'],
    vehicleText: 'Toyota Corolla, Etios, Yaris',
    timeOrStock: '4 unidades em estoque',
    cardAccent: '#2563EB'
  },

  // ===================== ARREFECIMENTO, FREIOS & CÂMBIO =====================
  {
    id: 'JT-EST-014',
    sku: 'JT-EST-014',
    title: 'Aditivo de Radiador Paraflu (Original)',
    subtitle: 'Proteção anticorrosiva e controle térmico para evitar fervura no trânsito e rodovias',
    category: 'arrefecimento',
    categoryLabel: 'Arrefecimento & Freios',
    tag: '#ADITIVO-PARAFLU',
    badge: 'ORIGINAL',
    price: 44.0,
    originalPrice: 49.0,
    unitLabel: 'frasco 1L',
    brand: 'Paraflu',
    spec: 'Arrefecimento 1L',
    vehicles: ALL_VEHICLES,
    vehicleText: 'Linha Fiat (Argo, Mobi, Toro, Palio) e Multimarcas',
    timeOrStock: 'Pronta entrega na loja',
    cardAccent: '#E11D48'
  },
  {
    id: 'JT-EST-015',
    sku: 'JT-EST-015',
    title: 'Aditivo de Radiador AdibraXX / Orbi Química',
    subtitle: 'Excelente custo-benefício para limpeza preventiva de arrefecimento (Saldão)',
    category: 'arrefecimento',
    categoryLabel: 'Arrefecimento & Freios',
    tag: '#ADITIVO-SALDAO',
    badge: 'SALDÃO',
    price: 21.9,
    originalPrice: 28.0,
    unitLabel: 'frasco 1L',
    brand: 'Orbi / AdibraXX',
    spec: 'Protetivo 1L',
    vehicles: ALL_VEHICLES,
    vehicleText: 'Todos os veículos',
    timeOrStock: '20 unidades em estoque',
    cardAccent: '#F43F5E'
  },
  {
    id: 'JT-EST-012',
    sku: 'JT-EST-012',
    title: 'Água Bi-Desmineralizada Braspure / A22 (1L)',
    subtitle: 'Água purificada sem minerais para diluição correta do aditivo no radiador',
    category: 'arrefecimento',
    categoryLabel: 'Arrefecimento & Freios',
    tag: '#AGUA-DESMINERALIZADA',
    price: 9.9,
    originalPrice: 12.0,
    unitLabel: 'frasco 1L',
    brand: 'Braspure / A22',
    spec: 'Purificada 1L',
    vehicles: ALL_VEHICLES,
    vehicleText: 'Todos os veículos',
    timeOrStock: '23 unidades em estoque',
    cardAccent: '#0EA5E9'
  },
  {
    id: 'JT-EST-011',
    sku: 'JT-EST-011',
    title: 'Fluido de Freio Original Volkswagen DOT 4',
    subtitle: 'Alto ponto de ebulição para frenagens firmes e sistemas com ABS',
    category: 'arrefecimento',
    categoryLabel: 'Arrefecimento & Freios',
    tag: '#FLUIDO-DOT4',
    badge: 'ORIGINAL VW',
    price: 34.9,
    originalPrice: 42.0,
    unitLabel: 'frasco 500ml',
    brand: 'Volkswagen',
    spec: 'DOT 4 ABS',
    vehicles: ALL_VEHICLES,
    vehicleText: 'Gol, Fox, Voyage, Onix, Argo, HB20 e ABS em geral',
    timeOrStock: '10 unidades em estoque',
    cardAccent: '#0284C7'
  },
  {
    id: 'JT-EST-006',
    sku: 'JT-EST-006',
    title: 'Fluido de Transmissão ATF Lubrax',
    subtitle: 'Fluido para direção hidráulica e sistemas de transmissão automática compatíveis',
    category: 'arrefecimento',
    categoryLabel: 'Arrefecimento & Freios',
    tag: '#FLUIDO-ATF',
    price: 44.0,
    originalPrice: 52.0,
    unitLabel: 'frasco 1L',
    brand: 'Lubrax',
    spec: 'ATF TDX',
    vehicles: ALL_VEHICLES,
    vehicleText: 'Direção hidráulica e câmbio automático (conferir manual)',
    timeOrStock: '8 unidades em estoque',
    cardAccent: '#7C3AED'
  },

  // ===================== DIREÇÃO & SUSPENSÃO (TERMINAIS AXIAIS ZM EM ESTOQUE REAL) =====================
  {
    id: 'JT-EST-035',
    sku: 'ZM-170.110.03',
    title: 'Terminal Axial de Direção ZM — Fiat Argo / Cronos',
    subtitle: 'Peça original ZM pronta entrega! Ideal para eliminar folga na direção antes de alinhar',
    category: 'direcao',
    categoryLabel: 'Direção & Suspensão ZM',
    tag: '#AXIAL-ZM-ARGO',
    badge: '8 UN. ESTOQUE',
    price: 112.0,
    originalPrice: 135.0,
    unitLabel: 'por unidade',
    brand: 'ZM Original',
    spec: 'Cód. 170.110.03',
    vehicles: ['argo-mobi-uno-palio'],
    vehicleText: 'Fiat Argo (2016+) e Fiat Cronos (2018+)',
    timeOrStock: '8 unidades pronta entrega',
    cardAccent: '#2563EB'
  },
  {
    id: 'JT-EST-036',
    sku: 'ZM-170.114.15',
    title: 'Terminal Axial de Direção ZM — Chevrolet Onix / Prisma / Spin',
    subtitle: 'Linha Chevrolet completa pronta entrega no estoque de Vila de Abrantes',
    category: 'direcao',
    categoryLabel: 'Direção & Suspensão ZM',
    tag: '#AXIAL-ZM-ONIX',
    badge: '7 UN. ESTOQUE',
    price: 108.0,
    originalPrice: 129.0,
    unitLabel: 'por unidade',
    brand: 'ZM Original',
    spec: 'Cód. 170.114.15 / .17',
    vehicles: ['onix-celta-corsa'],
    vehicleText: 'Onix (2012–2024), Prisma, Spin, Cobalt, Joy Plus',
    timeOrStock: '9 unidades pronta entrega',
    cardAccent: '#2563EB'
  },
  {
    id: 'JT-EST-070',
    sku: 'ZM-170.112.08',
    title: 'Terminal Axial de Direção ZM — VW Gol / Voyage / Fox / Saveiro',
    subtitle: 'Cobertura completa da linha Volkswagen G5, G6, G7 e Fox (2008 a 2023)',
    category: 'direcao',
    categoryLabel: 'Direção & Suspensão ZM',
    tag: '#AXIAL-ZM-VW',
    badge: '15+ UN. ESTOQUE',
    price: 102.0,
    originalPrice: 124.0,
    unitLabel: 'por unidade',
    brand: 'ZM Original',
    spec: 'Cód. 170.112.08 / .07 / .01',
    vehicles: ['gol-voyage-fox'],
    vehicleText: 'VW Gol (2008+), Voyage, Saveiro, Fox, SpaceFox, CrossFox',
    timeOrStock: 'Estoque completo na loja',
    cardAccent: '#2563EB'
  },
  {
    id: 'JT-EST-074',
    sku: 'ZM-170.114.60',
    title: 'Terminal Axial de Direção ZM — Ford Ka / Fiesta / EcoSport',
    subtitle: 'Terminais originais ZM para linha Ford RoCam, New Fiesta e Novo Ka',
    category: 'direcao',
    categoryLabel: 'Direção & Suspensão ZM',
    tag: '#AXIAL-ZM-FORD',
    price: 98.0,
    originalPrice: 120.0,
    unitLabel: 'por unidade',
    brand: 'ZM Original',
    spec: 'Cód. 170.114.60 / .55',
    vehicles: ['ka-fiesta-ecosport'],
    vehicleText: 'Ford Fiesta (2001+), Ford Ka (2008–2023), EcoSport',
    timeOrStock: '15+ unidades em estoque',
    cardAccent: '#2563EB'
  },
  {
    id: 'JT-EST-046',
    sku: 'ZM-170.210.02',
    title: 'Terminal Axial de Direção ZM — Jeep Renegade / Compass / Fiat Toro',
    subtitle: 'Peça reforçada linha SUV pronta entrega em Abrantes',
    category: 'direcao',
    categoryLabel: 'Direção & Suspensão ZM',
    tag: '#AXIAL-ZM-SUV',
    badge: 'LINHA SUV',
    price: 139.0,
    originalPrice: 165.0,
    unitLabel: 'por unidade',
    brand: 'ZM Original',
    spec: 'Cód. 170.210.02',
    vehicles: ['suv-toro-renegade'],
    vehicleText: 'Jeep Renegade (2015+), Compass (2016+), Fiat Toro (2016–2021)',
    timeOrStock: '3 unidades pronta entrega',
    cardAccent: '#D4AF37'
  },
  {
    id: 'JT-EST-034',
    sku: 'ZM-170.110.55',
    title: 'Terminal Axial de Direção ZM — Renault Sandero / Logan / Duster',
    subtitle: 'Alta durabilidade para motoristas de app e frota Renault',
    category: 'direcao',
    categoryLabel: 'Direção & Suspensão ZM',
    tag: '#AXIAL-ZM-RENAULT',
    price: 105.0,
    originalPrice: 125.0,
    unitLabel: 'por unidade',
    brand: 'ZM Original',
    spec: 'Cód. 170.110.55 / .58 / 210.50',
    vehicles: ['kwid-sandero-logan'],
    vehicleText: 'Renault Sandero, Logan, Stepway, Duster, Oroch, Captur',
    timeOrStock: '8 unidades pronta entrega',
    cardAccent: '#2563EB'
  },
  {
    id: 'JT-EST-025',
    sku: 'ZM-170.110.20',
    title: 'Terminal Axial de Direção ZM — Fiat Mobi / Novo Uno / Palio / Strada',
    subtitle: 'Aplicação direta na linha compacta Fiat com instalação e alinhamento na hora',
    category: 'direcao',
    categoryLabel: 'Direção & Suspensão ZM',
    tag: '#AXIAL-ZM-FIAT',
    price: 98.0,
    originalPrice: 120.0,
    unitLabel: 'por unidade',
    brand: 'ZM Original',
    spec: 'Cód. 170.110.20 / .02 / .09',
    vehicles: ['argo-mobi-uno-palio'],
    vehicleText: 'Fiat Mobi (2017+), Novo Uno, Palio, Siena, Strada, Fiorino',
    timeOrStock: '12+ unidades pronta entrega',
    cardAccent: '#2563EB'
  },
  {
    id: 'JT-EST-032',
    sku: 'ZM-170.116.53',
    title: 'Terminal Axial de Direção ZM — Honda Civic & Toyota Etios',
    subtitle: 'Peças ZM para Civic (1997 a 2021) e Toyota Etios (2012–2016)',
    category: 'direcao',
    categoryLabel: 'Direção & Suspensão ZM',
    tag: '#AXIAL-ZM-CIVIC',
    price: 115.0,
    originalPrice: 138.0,
    unitLabel: 'por unidade',
    brand: 'ZM Original',
    spec: 'Cód. 170.116.41 / .48 / .53',
    vehicles: ['civic-corolla'],
    vehicleText: 'Honda Civic (2007–2021), Toyota Etios (2012–2016)',
    timeOrStock: '10+ unidades pronta entrega',
    cardAccent: '#2563EB'
  }
];

export const KIT_BUILDER_OPTIONS: CatalogItem[] = [
  CATALOG_ITEMS.find((i) => i.id === 'CMB-01')!,
  CATALOG_ITEMS.find((i) => i.id === 'SRV-004')!,
  CATALOG_ITEMS.find((i) => i.id === 'CMB-03')!,
  CATALOG_ITEMS.find((i) => i.id === 'PN-175-65-14')!,
  CATALOG_ITEMS.find((i) => i.id === 'BAT-D12')!,
  CATALOG_ITEMS.find((i) => i.id === 'CMB-05')!
];

export function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value || 0);
}
