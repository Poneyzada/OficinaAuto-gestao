import React, { useState } from 'react';
import {
  Users,
  FileText,
  Printer,
  Truck,
  FolderOpen,
  ExternalLink,
  CheckCircle2,
  Settings,
  Phone,
  Scale,
  Award
} from 'lucide-react';
import {
  PartnerMechanic,
  OrdemServico,
  Supplier,
  RescueCall
} from '../types';
import { calcOSTotals, formatBRL } from '../utils/calculations';
import {
  JTOSTA_COMPANY_INFO,
  DRIVE_FOLDERS_MAP
} from '../data/jtostaData';

interface Props {
  partners: PartnerMechanic[];
  ordens: OrdemServico[];
  suppliers: Supplier[];
  rescueCalls: RescueCall[];
}

export const TabEquipeJuridicoDrive: React.FC<Props> = ({
  partners,
  ordens,
  suppliers,
  rescueCalls
}) => {
  const [subTab, setSubTab] = useState<'equipe' | 'contrato' | 'fornecedores' | 'drive_maquinas'>('equipe');
  const [parceiroContrato, setParceiroContrato] = useState<PartnerMechanic>(partners[0]);
  const [pctLojaContrato, setPctLojaContrato] = useState<number>(55);
  const [pctParceiroContrato, setPctParceiroContrato] = useState<number>(45);
  const [dataAssinatura, setDataAssinatura] = useState<string>('13 de novembro de 2026');

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded bg-tosta-navy text-tosta-gold">
            ETAPA 6 • EQUIPE, JURÍDICO (CONTRATO 27 CLÁUSULAS), FORNECEDORES & DRIVE
          </span>
          <h2 className="text-xl font-extrabold text-tosta-navy mt-1">
            Gestão de Parceiros, Formalização Jurídica, CRM de Fornecedores & Google Drive
          </h2>
          <p className="text-xs text-slate-500">
            Apuração de repasses do Arthur e do Rodrigo, gerador do Contrato Oficial sem vínculo CLT, 16 fornecedores e acesso às pastas 00–12.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSubTab('equipe')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
              subTab === 'equipe'
                ? 'bg-tosta-navy text-tosta-gold shadow'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Users className="w-4 h-4" />
            Equipe & Repasses (Arthur / Rodrigo)
          </button>
          <button
            onClick={() => setSubTab('contrato')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
              subTab === 'contrato'
                ? 'bg-tosta-navy text-tosta-gold shadow'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Scale className="w-4 h-4" />
            Gerador Contrato 27 Cláusulas (PDF)
          </button>
          <button
            onClick={() => setSubTab('fornecedores')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
              subTab === 'fornecedores'
                ? 'bg-tosta-navy text-tosta-gold shadow'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Truck className="w-4 h-4" />
            16 Fornecedores Mapeados
          </button>
          <button
            onClick={() => setSubTab('drive_maquinas')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
              subTab === 'drive_maquinas'
                ? 'bg-tosta-navy text-tosta-gold shadow'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <FolderOpen className="w-4 h-4" />
            Pastas Google Drive (00–12) & Máquinas
          </button>
        </div>
      </div>

      {/* SUB-ABA 1: EQUIPE & REPASSES (ARTHUR NASCIMENTO & RODRIGO) */}
      {subTab === 'equipe' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {partners.map((mec) => {
            const osDoMecanico = ordens.filter((o) => o.executanteId === mec.id);
            const chamadosPista = rescueCalls.filter((r) =>
              r.mecanicoDesignado.toLowerCase().includes(mec.nomeCurto.split(' ')[0].toLowerCase())
            );

            const apuracao = osDoMecanico.reduce(
              (acc, os) => {
                const t = calcOSTotals(os);
                acc.servicosLiquidos += t.servicosLiquidos;
                acc.produtosLiquidos += t.produtosLiquidos;
                acc.repasseServicos += t.repasseServicos;
                acc.repasseProdutos += t.repasseProdutos;
                acc.repasseTotal += t.repasseTotal;
                return acc;
              },
              { servicosLiquidos: 0, produtosLiquidos: 0, repasseServicos: 0, repasseProdutos: 0, repasseTotal: 0 }
            );

            const repassePista = chamadosPista.reduce(
              (acc, r) => acc + r.repasseMecanicoPista + Math.max(0, r.valorPeca - r.custoPeca) * 0.1,
              0
            );
            const saldoLiquidoReceber = Math.max(
              0,
              apuracao.repasseTotal + repassePista - mec.valesAdiantamentos
            );

            return (
              <div
                key={mec.id}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4"
              >
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-200">
                  <div>
                    <span className="px-2.5 py-0.5 rounded bg-tosta-navy text-tosta-gold text-[11px] font-bold font-mono">
                      CNPJ: {mec.cnpj}
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-900 mt-1">{mec.nomeEmpresarial}</h3>
                    <p className="text-xs text-slate-600">{mec.papel}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{mec.endereco}</p>
                  </div>
                  <button
                    onClick={() => {
                      setParceiroContrato(mec);
                      setSubTab('contrato');
                    }}
                    className="px-3 py-1.5 rounded-xl bg-tosta-gold hover:bg-tosta-goldLight text-tosta-navy font-extrabold text-xs shadow shrink-0"
                  >
                    Abrir Contrato PDF
                  </button>
                </div>

                {/* Regras de Comissão do Profissional */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-[10px] text-slate-500 font-bold uppercase">Cliente Loja</div>
                    <div className="text-base font-extrabold text-tosta-navy">{mec.pctClienteLoja}% M.O.</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-[10px] text-slate-500 font-bold uppercase">Indicação Própria</div>
                    <div className="text-base font-extrabold text-emerald-700">{mec.pctClienteProprio}% M.O.</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-[10px] text-slate-500 font-bold uppercase">Lucro Peça</div>
                    <div className="text-base font-extrabold text-blue-700">{mec.pctLucroProduto}% Lucro</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-[10px] text-slate-500 font-bold uppercase">Socorro Pista</div>
                    <div className="text-base font-extrabold text-purple-700">{formatBRL(mec.taxaFixaPista)}/cham.</div>
                  </div>
                </div>

                {/* Extrato Financeiro de Repasses do Profissional */}
                <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200 space-y-2 text-xs">
                  <div className="font-extrabold text-amber-900 uppercase tracking-wider text-[11px]">
                    Extrato Consolidado de Repasses & Produtividade ({osDoMecanico.length} OS + {chamadosPista.length} Socorros)
                  </div>
                  <div className="flex justify-between">
                    <span>Comissão sobre Mão de Obra das OS ({formatBRL(apuracao.servicosLiquidos)}):</span>
                    <strong>{formatBRL(apuracao.repasseServicos)}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Comissão 10% sobre Lucro de Peças Instaladas:</span>
                    <strong>{formatBRL(apuracao.repasseProdutos)}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Repasse de Chamados de Socorro de Pista (BA-099):</span>
                    <strong>{formatBRL(repassePista)}</strong>
                  </div>
                  {mec.valesAdiantamentos > 0 && (
                    <div className="flex justify-between text-rose-700">
                      <span>(-) Vales e Adiantamentos Registrados no Drive:</span>
                      <strong>-{formatBRL(mec.valesAdiantamentos)}</strong>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-extrabold text-tosta-navy pt-2 border-t border-amber-300">
                    <span>Saldo Líquido a Repassar (Prazo Cláusula 8.2: até 5 dias úteis):</span>
                    <span>{formatBRL(saldoLiquidoReceber)}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* SUB-ABA 2: GERADOR DO CONTRATO DE PARCERIA COMERCIAL (27 CLÁUSULAS FIEL AO PDF DO DRIVE) */}
      {subTab === 'contrato' && (
        <div className="space-y-4">
          <div className="no-print bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Selecionar Parceiro</label>
                <select
                  value={parceiroContrato.id}
                  onChange={(e) => {
                    const p = partners.find((x) => x.id === e.target.value);
                    if (p) setParceiroContrato(p);
                  }}
                  className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold"
                >
                  {partners.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.nomeEmpresarial}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Cláusula 7.1 (% Loja / % Parceiro)
                </label>
                <div className="flex items-center gap-1.5">
                  <input
                    type="number"
                    value={pctLojaContrato}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setPctLojaContrato(v);
                      setPctParceiroContrato(100 - v);
                    }}
                    className="w-16 px-2 py-1.5 rounded-lg border border-slate-300 text-xs font-bold"
                  />
                  <span className="text-xs font-bold">% Loja / {pctParceiroContrato}% Parc.</span>
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Data do Instrumento</label>
                <input
                  type="text"
                  value={dataAssinatura}
                  onChange={(e) => setDataAssinatura(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs"
                />
              </div>
            </div>

            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-tosta-navy hover:bg-tosta-navyLight text-tosta-gold text-xs font-extrabold shadow transition"
            >
              <Printer className="w-4 h-4" />
              Imprimir / Salvar Contrato PDF (27 Cláusulas)
            </button>
          </div>

          {/* Minuta Completa Imprimível Fiel ao PDF Contrato_Parceria_Automotiva_Luis_Arthur.pdf */}
          <div
            id="printable-area"
            className="bg-white rounded-2xl p-8 sm:p-12 border border-slate-300 shadow-sm max-w-4xl mx-auto text-slate-900 text-xs leading-relaxed space-y-4 text-justify"
          >
            <div className="text-center space-y-1 pb-4 border-b-2 border-slate-800">
              <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                CONTRATO DE PARCERIA COMERCIAL - SERVIÇOS AUTOMOTIVOS
              </div>
              <h1 className="text-lg font-extrabold uppercase">
                CONTRATO DE PARCERIA COMERCIAL E PRESTAÇÃO AUTÔNOMA DE SERVIÇOS AUTOMOTIVOS
              </h1>
            </div>

            <p>
              Pelo presente instrumento particular, de um lado,{' '}
              <strong>{JTOSTA_COMPANY_INFO.razaoSocial}</strong>, empresário individual, inscrito no CNPJ sob o nº{' '}
              <strong>{JTOSTA_COMPANY_INFO.cnpj}</strong>, com sede na {JTOSTA_COMPANY_INFO.endereco}, neste ato por seu
              titular <strong>LUIS GUSTAVO TOSTA DE ARAUJO SOUSA</strong>, doravante denominado simplesmente{' '}
              <strong>CENTRO AUTOMOTIVO</strong>; e, de outro lado,{' '}
              <strong>{parceiroContrato.nomeEmpresarial}</strong>, empresário individual, inscrito no CNPJ sob o nº{' '}
              <strong>{parceiroContrato.cnpj}</strong>, com sede na {parceiroContrato.endereco}, doravante denominado
              simplesmente <strong>PARCEIRO</strong>; CENTRO AUTOMOTIVO e PARCEIRO, quando conjuntamente denominados
              PARTES, resolvem celebrar o presente CONTRATO DE PARCERIA COMERCIAL E PRESTAÇÃO AUTÔNOMA DE SERVIÇOS
              AUTOMOTIVOS, mediante as cláusulas e condições seguintes.
            </p>

            <div className="space-y-3">
              <div>
                <h3 className="font-extrabold">CLÁUSULA 1 - DO OBJETO</h3>
                <p>
                  1.1. O presente contrato tem por objeto a formação de parceria comercial para execução, pelo PARCEIRO,
                  de serviços de manutenção, diagnóstico, reparação mecânica e demais serviços automotivos compatíveis
                  com sua atividade empresarial e capacidade técnica. 1.2. Os serviços serão realizados conforme
                  demandas específicas, originadas tanto de clientes captados pelo CENTRO AUTOMOTIVO quanto de clientes
                  ou oportunidades apresentados pelo próprio PARCEIRO. 1.3. Cada serviço poderá ser formalizado por
                  ordem de serviço, orçamento, mensagem eletrônica ou sistema de gestão (OficinaAuto-Gestão). 1.4. O
                  presente contrato não garante ao PARCEIRO volume mínimo de serviços, faturamento mínimo ou
                  remuneração periódica.
                </p>
              </div>

              <div>
                <h3 className="font-extrabold">CLÁUSULA 2 A 5 - DA NATUREZA DA RELAÇÃO E AUTONOMIA TÉCNICA (SEM VÍNCULO CLT)</h3>
                <p>
                  2.1. A relação estabelecida entre as PARTES possui natureza civil, empresarial e comercial, sendo
                  celebrada entre empresários juridicamente independentes. 2.2. O PARCEIRO exercerá suas atividades com
                  autonomia técnica, operacional e empresarial, inexistindo obrigação de cumprimento de jornada fixa,
                  controle de ponto, permanência diária nas instalações do CENTRO AUTOMOTIVO ou disponibilidade
                  integral. 2.4. O PARCEIRO poderá aceitar ou recusar novas demandas que lhe sejam oferecidas,
                  obrigando-se, contudo, a concluir adequadamente os serviços que tiver expressamente aceitado. 2.5. Não
                  existe entre as PARTES relação societária, associação empresarial ou vínculo empregatício.
                </p>
              </div>

              <div>
                <h3 className="font-extrabold">CLÁUSULA 6 - DA INFRAESTRUTURA E CONTRIBUIÇÃO DO CENTRO AUTOMOTIVO</h3>
                <p>
                  6.1. Como contribuição econômica à parceria, o CENTRO AUTOMOTIVO disponibilizará: a) espaço físico e
                  boxes de atendimento; b) energia elétrica, água e iluminação; c) máquinas, rampa, alinhador,
                  balanceadora e ferramentas de uso comum; d) estrutura administrativa, sistema de gestão, cobrança,
                  publicidade e captação comercial.
                </p>
              </div>

              <div>
                <h3 className="font-extrabold">CLÁUSULA 7 E 8 - DA PARTICIPAÇÃO ECONÔMICA, APURAÇÃO E PAGAMENTO</h3>
                <p>
                  7.1. Como regra geral da parceria, o valor da mão de obra dos serviços será dividido da seguinte
                  forma: <strong>CENTRO AUTOMOTIVO: {pctLojaContrato}%</strong> |{' '}
                  <strong>PARCEIRO: {pctParceiroContrato}%</strong>. 7.2. O percentual será calculado sobre o valor
                  efetivamente cobrado e recebido do cliente referente exclusivamente à mão de obra ou serviço
                  executado. 7.3. Não integrarão a base de divisão: peças, componentes, lubrificantes, fluidos, fretes e
                  serviços de terceiros. 7.5. Poderá ser estabelecido percentual diferente (como{' '}
                  <strong>{parceiroContrato.pctClienteLoja}%</strong> para cliente captado pela loja,{' '}
                  <strong>{parceiroContrato.pctClienteProprio}%</strong> para cliente indicado pelo parceiro,{' '}
                  <strong>{parceiroContrato.pctLucroProduto}%</strong> sobre o lucro líquido de peças indicadas e{' '}
                  <strong>{formatBRL(parceiroContrato.taxaFixaPista)}</strong> por chamado de socorro de pista), desde
                  que registrado na respectiva Ordem de Serviço no sistema de gestão. 8.2. O pagamento da participação
                  do PARCEIRO será realizado em até 5 (cinco) dias úteis após o efetivo recebimento do respectivo
                  serviço pelo CENTRO AUTOMOTIVO.
                </p>
              </div>

              <div>
                <h3 className="font-extrabold">CLÁUSULA 12 E 13 - DA GARANTIA, RETRABALHO E DIREITO DE REGRESSO</h3>
                <p>
                  12.1. Havendo reclamação relacionada a serviço executado pelo PARCEIRO, as PARTES realizarão análise
                  técnica para determinar a origem do problema. 12.2. Comprovado erro de execução imputável ao PARCEIRO,
                  este realizará, sem remuneração adicional de mão de obra, a correção necessária. 13.4. Havendo
                  condenação, indenização, custo ou prejuízo imputável exclusivamente a ato comprovadamente praticado
                  pelo PARCEIRO, fica assegurado ao CENTRO AUTOMOTIVO o <strong>direito de regresso</strong>, observada
                  a responsabilidade efetivamente apurada.
                </p>
              </div>

              <div>
                <h3 className="font-extrabold">CLÁUSULAS 14 A 27 - DISPOSIÇÕES FINAIS, CONFIDENCIALIDADE, LGPD E FORO</h3>
                <p>
                  O presente contrato entra em vigor por prazo indeterminado, podendo ser encerrado mediante aviso
                  prévio escrito de 15 (quinze) dias, ou rescindido imediatamente nas hipóteses da Cláusula 22. Fica
                  eleito o Foro da Comarca de Camaçari, Estado da Bahia (Cláusula 27.1), para dirimir controvérsias
                  decorrentes deste instrumento.
                </p>
              </div>
            </div>

            <div className="pt-4 text-right font-semibold">Camaçari/BA, {dataAssinatura}.</div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 pt-10 text-center">
              <div className="border-t border-slate-800 pt-2">
                <div className="font-extrabold">{JTOSTA_COMPANY_INFO.razaoSocial}</div>
                <div>CNPJ nº {JTOSTA_COMPANY_INFO.cnpj}</div>
                <div className="text-[11px] text-slate-600">CENTRO AUTOMOTIVO</div>
              </div>
              <div className="border-t border-slate-800 pt-2">
                <div className="font-extrabold">{parceiroContrato.nomeEmpresarial}</div>
                <div>CNPJ nº {parceiroContrato.cnpj}</div>
                <div className="text-[11px] text-slate-600">PARCEIRO AUTÔNOMO</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-ABA 3: CRM DOS 16 FORNECEDORES MAPEADOS */}
      {subTab === 'fornecedores' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-200">
            <h3 className="text-sm font-extrabold text-tosta-navy">
              Base de Fornecedores e Canais de Cotação — Salvador, Lauro de Freitas, Simões Filho e Camaçari (16 Contatos)
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-tosta-navy text-white">
                  <th className="py-2.5 px-3 font-bold text-center">#</th>
                  <th className="py-2.5 px-3 font-bold">Empresa / Canal Comercial</th>
                  <th className="py-2.5 px-3 font-bold">Segmento</th>
                  <th className="py-2.5 px-3 font-bold">Cidade / Endereço</th>
                  <th className="py-2.5 px-3 font-bold">Telefone / WhatsApp</th>
                  <th className="py-2.5 px-3 font-bold">Marcas & Portfólio</th>
                  <th className="py-2.5 px-3 font-bold">Situação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {suppliers.map((s) => (
                  <tr key={s.prioridade} className="hover:bg-slate-50">
                    <td className="py-2.5 px-3 text-center font-bold text-tosta-navy">{s.prioridade}</td>
                    <td className="py-2.5 px-3 font-extrabold text-slate-900">
                      {s.empresa}
                      {s.link && (
                        <a
                          href={s.link}
                          target="_blank"
                          rel="noreferrer"
                          className="ml-1.5 inline-flex items-center text-blue-600 hover:underline"
                        >
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-800 font-semibold">
                        {s.segmento}
                      </span>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-semibold text-slate-800">{s.cidade}</div>
                      <div className="text-[11px] text-slate-500">{s.endereco}</div>
                    </td>
                    <td className="py-2.5 px-3 font-mono font-bold text-tosta-navy whitespace-nowrap">{s.telefone}</td>
                    <td className="py-2.5 px-3 text-slate-700">{s.marcas}</td>
                    <td className="py-2.5 px-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          s.situacao === 'Parceiro Atual' || s.situacao === 'Tabela Recebida'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {s.situacao}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUB-ABA 4: MAPA DE PASTAS DO GOOGLE DRIVE (00 A 12) & CONTROLE DE MAQUINÁRIO */}
      {subTab === 'drive_maquinas' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-base font-extrabold text-tosta-navy mb-1">
              Central de Pastas Oficiais no Google Drive — J. Tosta Organização e Gestão (00 a 12)
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Clique em qualquer pasta abaixo para abrir diretamente no Google Drive oficial da oficina.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {DRIVE_FOLDERS_MAP.map((f) => (
                <a
                  key={f.codigo}
                  href={f.url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3.5 rounded-xl border border-slate-200 hover:border-tosta-navy bg-slate-50/70 hover:bg-white transition flex items-start justify-between gap-2 group"
                >
                  <div>
                    <div className="font-extrabold text-xs text-tosta-navy group-hover:underline">
                      {f.nome}
                    </div>
                    <div className="text-[11px] text-slate-600 mt-0.5">{f.descricao}</div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-tosta-navy shrink-0" />
                </a>
              ))}
            </div>
          </div>

          {/* Controle de Maquinário e Manutenção Preventiva (Aba Maquinas e manutencao) */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-base font-extrabold text-tosta-navy mb-3 flex items-center gap-2">
              <Settings className="w-5 h-5 text-tosta-goldDark" />
              Inventário de Equipamentos & Manutenção Técnica (Pasta 09 do Drive)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              {[
                {
                  id: 'EQ-001',
                  nome: 'Rampa de Alinhamento / Elevador',
                  qtd: '1 unidade ativa',
                  plano: 'Capacidade inicial: 4 blocos de 90 min/dia + reserva técnica. Levantar manual e lubrificação.'
                },
                {
                  id: 'EQ-002',
                  nome: 'Alinhador de Direção',
                  qtd: 'Em operação (Serviço R$ 60)',
                  plano: 'Verificar aferição periódica, sensores/cabeçotes e tabela de convergência.'
                },
                {
                  id: 'EQ-003',
                  nome: 'Balanceadora de Rodas',
                  qtd: 'Em operação (R$ 5/roda ou R$ 20/4 rodas)',
                  plano: 'Controlar estoque de chumbos/pesos de balanceamento, válvulas e calibração.'
                },
                {
                  id: 'EQ-004',
                  nome: 'Compressor & Rede de Ar Comprimido',
                  qtd: 'Ativo na base Av. Tiradentes',
                  plano: 'Drenagem semanal do reservatório, revisão de correia/óleo e mangueiras pneumáticas.'
                }
              ].map((eq) => (
                <div key={eq.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <span className="px-2 py-0.5 rounded bg-tosta-navy text-tosta-gold font-mono font-bold text-[10px]">
                    {eq.id}
                  </span>
                  <div className="font-extrabold text-slate-900 text-sm">{eq.nome}</div>
                  <div className="text-emerald-700 font-bold text-[11px]">{eq.qtd}</div>
                  <p className="text-[11px] text-slate-600">{eq.plano}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
