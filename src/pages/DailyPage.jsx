import { useState, useMemo } from 'react';
import {
  Newspaper,
  ShieldAlert,
  Calendar,
  Search,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  Layers,
  Clock,
} from 'lucide-react';

const MOCK_DAILY_EDITIONS = [
  {
    id: 1,
    report_key: 'daily-2026-12-14-0850',
    dateLabel: '14/12/2026 · 08:50',
    windowLabel: '06:00 de 13/12/2026 – 06:00 de 14/12/2026',
    threat_level: 'Crítico',
    news_count: 4,
    vulns_count: 6,
    max_cvss: 9.3,
    executive_summary:
      'Esta edição reúne 4 notícias de segurança e 6 vulnerabilidades selecionadas na janela analisada. Entre as vulnerabilidades, 6 têm severidade crítica; a maior pontuação é CVSS 9,3 em TOTOLINK A950RG (CVE-2026-150795) e FusionPBX (CVE-2026-151154).',
    highlights: [
      'Mitel revisa script de proteção do MiCollab e MiVB SVI — Exploração ativa confirmada.',
      'Microsoft relata backdoor ShadowWraith para Windows — Execução C# em memória (vínculo suspeito com Turla).',
      'CVE-2026-150795: estouro de buffer remoto em TOTOLINK A950RG (CVSS 9,3).',
      'CVE-2026-151154: injeção de comandos sem autenticação em FusionPBX (CVSS 9,3).',
    ],
    items: [
      {
        id: 101,
        item_type: 'NEWS',
        category: 'VULNERABILIDADE EXPLORADA',
        severity: 'Crítica',
        title: 'Mitel revisa script de proteção do MiCollab e MiVB SVI',
        source_id: 'The Hacker News',
        summary:
          'A Mitel publicou uma versão revisada do script de proteção para reduzir a exposição a falhas no MiCollab e no MiVB SVI. Segundo o fabricante, as falhas estão sendo exploradas ativamente.',
        impact:
          'Os sistemas citados podem permanecer expostos às falhas relatadas enquanto as medidas de proteção não forem aplicadas.',
        recommendation:
          'Identificar instalações MiCollab e MiVB SVI, consultar as orientações da Mitel e verificar a aplicação das medidas de proteção.',
        canonical_url: 'https://thehackernews.com',
      },
      {
        id: 102,
        item_type: 'NEWS',
        category: 'MALWARE E IOCS',
        severity: 'Alta',
        title: 'Microsoft relata backdoor ShadowWraith para Windows',
        source_id: 'BleepingComputer',
        summary:
          'Segundo a Microsoft, o ShadowWraith compila e executa código C# em memória em máquinas infectadas. A fonte relata suspeita de vínculo dos operadores com o grupo Turla.',
        impact:
          'Em máquinas infectadas, o comportamento do backdoor pode ser definido pelos operadores após a infecção.',
        recommendation:
          'Revisar alertas de endpoint relacionados ao ShadowWraith e investigar sinais de execução anômala em memória.',
        canonical_url: 'https://www.bleepingcomputer.com',
      },
      {
        id: 103,
        item_type: 'VULNERABILITY',
        cve_id: 'CVE-2026-150795',
        external_event_id: '149319',
        affected_product: 'TOTOLINK A950RG',
        severity: 'Crítica',
        cvss_score: 9.3,
        title: 'Estouro de buffer em TOTOLINK A950RG (/bin/cste_sub)',
        source_id: 'GitHub Advisories',
        summary:
          'O registro descreve estouro de buffer em TOTOLINK A950RG com exploração por atacante remoto.',
        impact:
          'Possibilidade de corrupção de memória com potencial de execução de código ou falha do processo.',
        recommendation:
          'Consultar o boletim oficial do fabricante para confirmar a existência de correção aplicável.',
        canonical_url: 'https://github.com/advisories',
      },
      {
        id: 104,
        item_type: 'VULNERABILITY',
        cve_id: 'CVE-2026-151154',
        external_event_id: '149290',
        affected_product: 'FusionPBX',
        severity: 'Crítica',
        cvss_score: 9.3,
        title: 'Injeção de comandos sem autenticação em FusionPBX',
        source_id: 'GitHub Advisories',
        summary:
          'FusionPBX é afetado por injeção de comandos por atacante remoto sem autenticação. Elementos técnicos: quote, shell_esc e execute.',
        impact:
          'Possibilidade de execução de comandos do sistema operacional no host afetado.',
        recommendation:
          'Mapear as instâncias de FusionPBX e priorizar as expostas à internet ou a redes não confiáveis.',
        canonical_url: 'https://github.com/advisories',
      },
    ],
  },
  {
    id: 2,
    report_key: 'daily-2026-12-13-0850',
    dateLabel: '13/12/2026 · 08:50',
    windowLabel: '06:00 de 12/12/2026 – 06:00 de 13/12/2026',
    threat_level: 'Alto',
    news_count: 3,
    vulns_count: 4,
    max_cvss: 8.8,
    executive_summary:
      'Edição consolidando campanhas de credential harvesting contra infraestrutura VPN corporativa e falha de desserialização em gateway de borda (CVE-2026-148910, CVSS 8.8).',
    highlights: [
      'CISA KEV adiciona falha crítica em Enterprise Edge VPN 4.x.',
      'Campanha de phishing direcionada a credenciais SSO corporativas.',
    ],
    items: [
      {
        id: 201,
        item_type: 'VULNERABILITY',
        cve_id: 'CVE-2026-148910',
        external_event_id: '148910',
        affected_product: 'Enterprise Edge VPN 4.x',
        severity: 'Alta',
        cvss_score: 8.8,
        title: 'Desserialização insegura em Enterprise Edge VPN',
        source_id: 'CISA KEV',
        summary:
          'Falha de desserialização insegura permite execução remota de código em appliances VPN sem patch.',
        impact: 'Comprometimento do perímetro de acesso remoto corporativo.',
        recommendation:
          'Aplicar patch emergencial do fabricante e auditar sessões ativas de VPN.',
        canonical_url: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog',
      },
    ],
  },
];

export function DailyPage() {
  const [selectedId, setSelectedId] = useState(MOCK_DAILY_EDITIONS[0].id);
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'news' | 'vulns'
  const [searchTerm, setSearchTerm] = useState('');

  const currentEdition = useMemo(
    () => MOCK_DAILY_EDITIONS.find((ed) => ed.id === selectedId) || MOCK_DAILY_EDITIONS[0],
    [selectedId]
  );

  const filteredItems = useMemo(() => {
    return currentEdition.items.filter((item) => {
      if (activeTab === 'news' && item.item_type !== 'NEWS') return false;
      if (activeTab === 'vulns' && item.item_type !== 'VULNERABILITY') return false;

      if (!searchTerm.trim()) return true;
      const q = searchTerm.toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        (item.cve_id && item.cve_id.toLowerCase().includes(q)) ||
        (item.affected_product && item.affected_product.toLowerCase().includes(q)) ||
        item.summary.toLowerCase().includes(q)
      );
    });
  }, [currentEdition, activeTab, searchTerm]);

  const getSeverityBadge = (severity) => {
    const norm = severity?.toLowerCase();
    if (norm === 'crítica' || norm === 'crítico') {
      return 'bg-semantix-magenta/15 text-semantix-magenta border-semantix-magenta/40';
    }
    if (norm === 'alta' || norm === 'alto') {
      return 'bg-semantix-orange/15 text-semantix-orange border-semantix-orange/40';
    }
    return 'bg-semantix-cyan/15 text-semantix-cyan border-semantix-cyan/40';
  };

  return (
    <div className="min-h-screen bg-[#09070F] text-semantix-gray-light pb-14">
      <div className="max-w-6xl mx-auto px-6 pt-8">
        {/* Cabeçalho Oficial Semantix com Roxo #5A179A e Linha Luminosa Ciano */}
        <div className="relative overflow-hidden rounded-2xl bg-semantix-purple p-7 mb-8 border border-semantix-lilac/30 shadow-lg shadow-semantix-purple/20">
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none opacity-65"
            viewBox="0 0 800 200"
            preserveAspectRatio="none"
          >
            <line x1="510" y1="-20" x2="700" y2="220" stroke="#FFFFFF" strokeWidth="1.5" />
            <line x1="770" y1="-10" x2="450" y2="210" stroke="#FFFFFF" strokeWidth="1.5" />
            <line x1="580" y1="220" x2="820" y2="30" stroke="#00E0FF" strokeWidth="2.2" />
          </svg>

          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-semantix-cyan uppercase mb-1.5">
                <Newspaper className="w-4 h-4" /> DAILY SECURITY BRIEF
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                Boletim Diário de Inteligência
              </h1>
              <p className="text-xs md:text-sm text-semantix-lavender-light/90 mt-1 flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-semantix-cyan" />
                Janela: {currentEdition.windowLabel}
              </p>
            </div>

            {/* Seletor de Edições */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="bg-[#0E0A18]/80 border border-semantix-lilac/40 rounded-xl px-3.5 py-2">
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-semantix-lavender/70 mb-0.5">
                  Edição Publicada
                </label>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-semantix-cyan" />
                  <select
                    value={selectedId}
                    onChange={(e) => setSelectedId(Number(e.target.value))}
                    className="bg-transparent text-sm font-semibold text-white focus:outline-none cursor-pointer"
                  >
                    {MOCK_DAILY_EDITIONS.map((ed) => (
                      <option key={ed.id} value={ed.id} className="bg-[#120D20] text-white">
                        {ed.dateLabel} ({ed.threat_level})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Métricas da Edição */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-[#120D20] border border-semantix-purple/40 rounded-xl p-4">
            <span className="text-[11px] uppercase tracking-wider text-semantix-lavender/70">Nível Estimado</span>
            <div className="mt-1 flex items-center gap-2">
              <span
                className={`px-2.5 py-0.5 text-xs font-bold rounded-full border ${getSeverityBadge(
                  currentEdition.threat_level
                )}`}
              >
                {currentEdition.threat_level}
              </span>
            </div>
          </div>

          <div className="bg-[#120D20] border border-semantix-purple/40 rounded-xl p-4">
            <span className="text-[11px] uppercase tracking-wider text-semantix-lavender/70">Notícias</span>
            <div className="text-2xl font-bold text-white mt-0.5">{currentEdition.news_count}</div>
          </div>

          <div className="bg-[#120D20] border border-semantix-purple/40 rounded-xl p-4">
            <span className="text-[11px] uppercase tracking-wider text-semantix-lavender/70">Vulnerabilidades</span>
            <div className="text-2xl font-bold text-semantix-cyan mt-0.5">{currentEdition.vulns_count}</div>
          </div>

          <div className="bg-[#120D20] border border-semantix-purple/40 rounded-xl p-4">
            <span className="text-[11px] uppercase tracking-wider text-semantix-lavender/70">CVSS Máximo</span>
            <div className="text-2xl font-bold font-mono text-semantix-magenta mt-0.5">
              {currentEdition.max_cvss.toFixed(1)}
            </div>
          </div>
        </div>

        {/* Resumo Executivo e Destaques */}
        <div className="bg-[#120D20] border border-semantix-purple/40 border-l-4 border-l-semantix-cyan rounded-xl p-6 mb-8">
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-semantix-cyan mb-2">
            01 · Resumo Executivo & Destaques
          </h2>
          <p className="text-sm text-semantix-gray-light/95 leading-relaxed mb-4">
            {currentEdition.executive_summary}
          </p>
          <ul className="space-y-2 border-t border-semantix-purple/30 pt-4">
            {currentEdition.highlights.map((hl, index) => (
              <li key={index} className="text-xs md:text-sm text-semantix-lavender-light flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-semantix-cyan shrink-0 mt-0.5" />
                <span>{hl}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Barra de Filtros e Abas */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="inline-flex rounded-xl bg-[#120D20] p-1 border border-semantix-purple/40">
            {[
              { key: 'all', label: `Todos (${currentEdition.items.length})` },
              {
                key: 'news',
                label: `Notícias (${currentEdition.items.filter((i) => i.item_type === 'NEWS').length})`,
              },
              {
                key: 'vulns',
                label: `CVEs (${currentEdition.items.filter((i) => i.item_type === 'VULNERABILITY').length})`,
              },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === tab.key
                    ? 'bg-semantix-purple text-white shadow-sm'
                    : 'text-semantix-lavender/70 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-semantix-lavender/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filtrar por CVE, produto ou palavra-chave..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#120D20] border border-semantix-purple/40 text-xs text-white placeholder:text-semantix-lavender/50 focus:outline-none focus:border-semantix-cyan"
            />
          </div>
        </div>

        {/* Lista de Notícias e Vulnerabilidades */}
        <div className="space-y-4">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="bg-[#120D20] border border-semantix-purple/40 hover:border-semantix-lilac/60 rounded-xl p-6 transition-colors"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex flex-wrap items-center gap-2">
                  {item.item_type === 'VULNERABILITY' ? (
                    <span className="px-2.5 py-0.5 text-xs font-mono font-semibold rounded-md bg-semantix-purple/40 text-semantix-cyan border border-semantix-cyan/40">
                      {item.cve_id}
                    </span>
                  ) : (
                    <span className="px-2.5 py-0.5 text-[11px] font-bold tracking-wider uppercase rounded-md bg-semantix-purple/30 text-semantix-lavender border border-semantix-lilac/30">
                      {item.category}
                    </span>
                  )}

                  {item.affected_product && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs rounded-md bg-[#1A132E] text-white border border-semantix-purple/40">
                      <Layers className="w-3 h-3 text-semantix-lilac" />
                      {item.affected_product}
                    </span>
                  )}

                  {item.cvss_score && (
                    <span className="px-2 py-0.5 text-xs font-mono font-bold rounded bg-semantix-magenta/15 text-semantix-magenta border border-semantix-magenta/40">
                      CVSS {item.cvss_score.toFixed(1)}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-semantix-lavender/60">Fonte: {item.source_id}</span>
                  <span
                    className={`px-2.5 py-0.5 text-xs font-bold rounded-full border ${getSeverityBadge(
                      item.severity
                    )}`}
                  >
                    {item.severity}
                  </span>
                </div>
              </div>

              <h3 className="text-base md:text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-semantix-gray-light/90 leading-relaxed mb-4">{item.summary}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-4 border-t border-semantix-purple/30 text-xs">
                <div className="bg-[#0E0A18] rounded-lg p-3 border border-semantix-purple/25">
                  <span className="font-bold text-semantix-orange uppercase tracking-wider flex items-center gap-1.5 mb-1">
                    <AlertTriangle className="w-3.5 h-3.5" /> Impacto Potencial
                  </span>
                  <p className="text-semantix-gray-light/85 leading-relaxed">{item.impact}</p>
                </div>

                <div className="bg-[#0E0A18] rounded-lg p-3 border border-semantix-purple/25">
                  <span className="font-bold text-semantix-teal uppercase tracking-wider flex items-center gap-1.5 mb-1">
                    <ShieldAlert className="w-3.5 h-3.5" /> Recomendação Semantix
                  </span>
                  <p className="text-semantix-gray-light/85 leading-relaxed">{item.recommendation}</p>
                </div>
              </div>

              {item.canonical_url && (
                <div className="mt-4 flex justify-end">
                  <a
                    href={item.canonical_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-semantix-cyan hover:underline"
                  >
                    <span>Referência Técnica</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </article>
          ))}

          {filteredItems.length === 0 && (
            <div className="bg-[#120D20] border border-semantix-purple/40 rounded-xl p-10 text-center text-sm text-semantix-lavender/70">
              Nenhum item encontrado com os filtros aplicados nesta edição.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}