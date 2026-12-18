import { useState, useMemo } from 'react';
import {
  ShieldAlert,
  Search,
  Layers,
  Terminal,
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
} from 'lucide-react';
import { CopyButton } from '../components/ui/CopyButton';
import { defangIOC } from '../utils/formatters';

const MOCK_THREAT_BATCHES = [
  {
    id: 1,
    alert_key: 'threat-2026-12-14-0416',
    generated_at: '14/12/2026 · 04:16',
    threat_level: 'Alta',
    time_window: 'Últimas 24 horas',
    total_iocs: 393,
    total_events: 7,
    total_sources: 2,
    overview:
      'Na janela analisada, foram consolidados 393 indicadores relacionados a 7 eventos de ameaça, com nível de atenção alta. Os registros abrangem infraestruturas de comando e controle (Vidar, IClickFix) e artefatos maliciosos (Mirai, Formbook, AMOS).',
    general_recommendations: [
      'Carregar e bloquear todos os IOCs de domínios e IPs de comando e controle nas soluções de segurança perimétrica (Firewall, Proxy e DNS).',
      'Executar varreduras baseadas nos hashes de malware fornecidos pelo MalwareBazaar e ThreatFox nos endpoints corporativos.',
    ],
    events: [
      {
        id: 11,
        external_event_id: '149321',
        category: 'Botnet e Comando e Controle',
        severity: 'Alta',
        ioc_count: 65,
        ioc_types: ['Domínio', 'IP + porta destino'],
        source: 'ThreatFox',
        threat_families: ['Vidar'],
        mitre_attack: 'TA0011 · Comando e Controle',
        technical_summary:
          'Foram identificados 65 IOCs associados a infraestruturas de comando e controle ligados à ameaça Vidar.',
        potential_impact:
          'Comunicação com infraestrutura maliciosa e exfiltração de credenciais de navegadores e carteiras.',
        recommendation:
          'Realizar o bloqueio imediato dos domínios e IPs associados nos firewalls e filtros DNS corporativos.',
        iocs: [
          { id: 1001, ioc_type: 'IP + porta destino', ioc_value: '185.220.101.45:443', malware_family: 'Vidar' },
          { id: 1002, ioc_type: 'Domínio', ioc_value: 'vidar-c2-panel.top', malware_family: 'Vidar' },
          { id: 1003, ioc_type: 'Domínio', ioc_value: 'update-sync-node.net', malware_family: 'Vidar' },
        ],
      },
      {
        id: 12,
        external_event_id: '149322',
        category: 'Artefatos de Malware',
        severity: 'Média',
        ioc_count: 80,
        ioc_types: ['SHA-256', 'MD5'],
        source: 'MalwareBazaar',
        threat_families: ['Mirai', 'Formbook', 'GodPotato'],
        mitre_attack: 'TA0002 · Execução',
        technical_summary:
          'Foram identificados 80 IOCs de amostras de malware coletados pelo MalwareBazaar.',
        potential_impact:
          'Presença ou execução de artefatos relacionados à ameaça em endpoints e servidores.',
        recommendation:
          'Executar varreduras por hash em toda a base de endpoints utilizando ferramentas de EDR.',
        iocs: [
          {
            id: 1004,
            ioc_type: 'SHA-256',
            ioc_value: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
            malware_family: 'Formbook',
          },
          {
            id: 1005,
            ioc_type: 'SHA-256',
            ioc_value: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
            malware_family: 'Mirai',
          },
        ],
      },
    ],
  },
  {
    id: 2,
    alert_key: 'threat-2026-12-13-1830',
    generated_at: '13/12/2026 · 18:30',
    threat_level: 'Média',
    time_window: 'Últimas 24 horas',
    total_iocs: 112,
    total_events: 3,
    total_sources: 1,
    overview:
      'Consolidados 112 indicadores de campanhas de phishing e infraestrutura C2 associada ao Lumma Stealer.',
    general_recommendations: [
      'Bloquear domínios recém-registrados nos filtros DNS corporativos.',
    ],
    events: [
      {
        id: 21,
        external_event_id: '149105',
        category: 'Infostealer & Phishing',
        severity: 'Média',
        ioc_count: 112,
        ioc_types: ['Domínio'],
        source: 'ThreatFox',
        threat_families: ['Lumma Stealer'],
        mitre_attack: 'TA0006 · Acesso a Credenciais',
        technical_summary:
          'Domínios utilizados em páginas falsas de atualização de navegador distribuindo Lumma Stealer.',
        potential_impact: 'Roubo de tokens de sessão e credenciais armazenadas.',
        recommendation: 'Aplicar bloqueio DNS e revisar logs de acesso web.',
        iocs: [
          { id: 2001, ioc_type: 'Domínio', ioc_value: 'browser-verify-update.org', malware_family: 'Lumma Stealer' },
        ],
      },
    ],
  },
];

export function ThreatPage() {
  const [selectedBatchId, setSelectedBatchId] = useState(MOCK_THREAT_BATCHES[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState('ALL');
  const [expandedEvents, setExpandedEvents] = useState({ 11: true, 12: true, 21: true });

  const currentBatch = useMemo(
    () => MOCK_THREAT_BATCHES.find((b) => b.id === selectedBatchId) || MOCK_THREAT_BATCHES[0],
    [selectedBatchId]
  );

  const toggleEvent = (eventId) => {
    setExpandedEvents((prev) => ({ ...prev, [eventId]: !prev[eventId] }));
  };

  const filteredEvents = useMemo(() => {
    return currentBatch.events.filter((ev) => {
      if (severityFilter !== 'ALL' && ev.severity.toLowerCase() !== severityFilter.toLowerCase()) {
        return false;
      }
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      const matchEvent =
        ev.external_event_id.toLowerCase().includes(q) ||
        ev.category.toLowerCase().includes(q) ||
        ev.source.toLowerCase().includes(q) ||
        ev.threat_families.some((f) => f.toLowerCase().includes(q));
      const matchIoc = ev.iocs.some((ioc) => ioc.ioc_value.toLowerCase().includes(q));
      return matchEvent || matchIoc;
    });
  }, [currentBatch, severityFilter, searchQuery]);

  const getSeverityBadge = (severity) => {
    const norm = severity?.toLowerCase();
    if (norm === 'crítica') {
      return 'bg-semantix-magenta/15 text-semantix-magenta border-semantix-magenta/40';
    }
    if (norm === 'alta') {
      return 'bg-semantix-orange/15 text-semantix-orange border-semantix-orange/40';
    }
    return 'bg-semantix-yellow/15 text-semantix-yellow border-semantix-yellow/40';
  };

  return (
    <div className="min-h-screen bg-[#09070F] text-semantix-gray-light pb-14">
      <div className="max-w-6xl mx-auto px-6 pt-8">
        {/* Banner Superior Semantix: Roxo #5A179A + Linha Luminosa Magenta Digital */}
        <div className="relative overflow-hidden rounded-2xl bg-semantix-purple p-7 mb-8 border border-semantix-lilac/30 shadow-lg shadow-semantix-purple/20">
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none opacity-65"
            viewBox="0 0 800 200"
            preserveAspectRatio="none"
          >
            <line x1="490" y1="-20" x2="680" y2="220" stroke="#FFFFFF" strokeWidth="1.5" />
            <line x1="760" y1="-10" x2="430" y2="210" stroke="#FFFFFF" strokeWidth="1.5" />
            <line x1="550" y1="220" x2="820" y2="35" stroke="#FB24BE" strokeWidth="2.2" />
          </svg>

          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-semantix-magenta uppercase mb-1.5">
                <ShieldAlert className="w-4 h-4" /> THREAT ALERT · [ALERTA IOC]
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                Indicadores de Comprometimento
              </h1>
              <p className="text-xs md:text-sm text-semantix-lavender-light/90 mt-1 flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-semantix-magenta" />
                Janela: {currentBatch.time_window} · Valores exibidos com defang preventivo
              </p>
            </div>

            {/* Seletor de Lote */}
            <div className="bg-[#0E0A18]/80 border border-semantix-lilac/40 rounded-xl px-3.5 py-2">
              <label className="block text-[10px] font-semibold uppercase tracking-wider text-semantix-lavender/70 mb-0.5">
                Lote Recebido
              </label>
              <select
                value={selectedBatchId}
                onChange={(e) => setSelectedBatchId(Number(e.target.value))}
                className="bg-transparent text-sm font-semibold text-white focus:outline-none cursor-pointer"
              >
                {MOCK_THREAT_BATCHES.map((batch) => (
                  <option key={batch.id} value={batch.id} className="bg-[#120D20] text-white">
                    #{batch.id} · {batch.generated_at} ({batch.total_iocs} IOCs)
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Cards de Resumo do Lote */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-[#120D20] border border-semantix-purple/40 rounded-xl p-4">
            <span className="text-[11px] uppercase tracking-wider text-semantix-lavender/70">Nível do Lote</span>
            <div className="mt-1">
              <span
                className={`px-2.5 py-0.5 text-xs font-bold rounded-full border ${getSeverityBadge(
                  currentBatch.threat_level
                )}`}
              >
                {currentBatch.threat_level}
              </span>
            </div>
          </div>

          <div className="bg-[#120D20] border border-semantix-purple/40 rounded-xl p-4">
            <span className="text-[11px] uppercase tracking-wider text-semantix-lavender/70">Total de IOCs</span>
            <div className="text-2xl font-bold font-mono text-semantix-magenta mt-0.5">
              {currentBatch.total_iocs}
            </div>
          </div>

          <div className="bg-[#120D20] border border-semantix-purple/40 rounded-xl p-4">
            <span className="text-[11px] uppercase tracking-wider text-semantix-lavender/70">Eventos</span>
            <div className="text-2xl font-bold text-white mt-0.5">{currentBatch.total_events}</div>
          </div>

          <div className="bg-[#120D20] border border-semantix-purple/40 rounded-xl p-4">
            <span className="text-[11px] uppercase tracking-wider text-semantix-lavender/70">Fontes Ativas</span>
            <div className="text-2xl font-bold text-semantix-lilac mt-0.5">{currentBatch.total_sources}</div>
          </div>
        </div>

        {/* Visão Geral e Recomendações do Lote */}
        <div className="bg-[#120D20] border border-semantix-purple/40 border-l-4 border-l-semantix-magenta rounded-xl p-6 mb-8">
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-semantix-magenta mb-2">
            01 · Visão Geral do Lote & Ações Prioritárias
          </h2>
          <p className="text-sm text-semantix-gray-light/95 leading-relaxed mb-4">{currentBatch.overview}</p>
          <ul className="space-y-2 border-t border-semantix-purple/30 pt-4">
            {currentBatch.general_recommendations.map((rec, idx) => (
              <li key={idx} className="text-xs md:text-sm text-semantix-lavender-light flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-semantix-magenta shrink-0 mt-0.5" />
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Barra de Filtros */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-semantix-lavender/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por Event ID (ex: 149321), família (Vidar), IP, domínio ou hash..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#120D20] border border-semantix-purple/40 text-xs text-white placeholder:text-semantix-lavender/50 focus:outline-none focus:border-semantix-magenta"
            />
          </div>

          <div className="flex items-center gap-2">
            {['ALL', 'Alta', 'Média'].map((sev) => (
              <button
                key={sev}
                type="button"
                onClick={() => setSeverityFilter(sev)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  severityFilter === sev
                    ? 'bg-semantix-purple text-white border-semantix-lilac/50'
                    : 'bg-[#120D20] text-semantix-lavender/70 border-semantix-purple/40 hover:text-white'
                }`}
              >
                {sev === 'ALL' ? 'Todas Severidades' : `Severidade ${sev}`}
              </button>
            ))}
          </div>
        </div>

        {/* Lista de Eventos e Tabela de IOCs */}
        <div className="space-y-5">
          {filteredEvents.map((ev) => {
            const isExpanded = !!expandedEvents[ev.id];
            return (
              <div
                key={ev.id}
                className="bg-[#120D20] border border-semantix-purple/40 rounded-xl overflow-hidden"
              >
                {/* Cabeçalho do Evento */}
                <div
                  onClick={() => toggleEvent(ev.id)}
                  className="p-5 flex flex-wrap items-center justify-between gap-4 cursor-pointer hover:bg-semantix-purple/10 transition-colors"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-2.5 py-1 text-xs font-mono font-bold rounded-md bg-semantix-purple/40 text-white border border-semantix-lilac/40">
                      Event #{ev.external_event_id}
                    </span>
                    <h3 className="text-base font-bold text-white">{ev.category}</h3>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#1B1330] text-semantix-lavender border border-semantix-purple/40">
                      {ev.source}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-semantix-lavender/80">
                      {ev.ioc_count} IOCs
                    </span>
                    <span
                      className={`px-2.5 py-0.5 text-xs font-bold rounded-full border ${getSeverityBadge(
                        ev.severity
                      )}`}
                    >
                      {ev.severity}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-semantix-lavender" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-semantix-lavender" />
                    )}
                  </div>
                </div>

                {/* Corpo Expansível do Evento */}
                {isExpanded && (
                  <div className="px-5 pb-6 pt-2 border-t border-semantix-purple/30 space-y-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="text-semantix-lavender/70">Famílias:</span>
                      {ev.threat_families.map((fam) => (
                        <span
                          key={fam}
                          className="px-2 py-0.5 rounded font-semibold bg-semantix-magenta/15 text-semantix-magenta border border-semantix-magenta/30"
                        >
                          {fam}
                        </span>
                      ))}
                      {ev.mitre_attack && (
                        <span className="ml-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-[#0E0A18] text-semantix-cyan font-mono border border-semantix-purple/40">
                          <Layers className="w-3 h-3" /> {ev.mitre_attack}
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-semantix-gray-light/90">{ev.technical_summary}</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="bg-[#0E0A18] p-3 rounded-lg border border-semantix-purple/25">
                        <span className="font-bold text-semantix-orange uppercase flex items-center gap-1.5 mb-1">
                          <AlertTriangle className="w-3.5 h-3.5" /> Impacto Potencial
                        </span>
                        <p className="text-semantix-gray-light/85">{ev.potential_impact}</p>
                      </div>
                      <div className="bg-[#0E0A18] p-3 rounded-lg border border-semantix-purple/25">
                        <span className="font-bold text-semantix-teal uppercase flex items-center gap-1.5 mb-1">
                          <ShieldAlert className="w-3.5 h-3.5" /> Ação Recomendada
                        </span>
                        <p className="text-semantix-gray-light/85">{ev.recommendation}</p>
                      </div>
                    </div>

                    {/* Tabela de IOCs (Defanged na tela, original no CopyButton) */}
                    <div className="mt-4 rounded-xl border border-semantix-purple/40 overflow-hidden bg-[#0E0A18]">
                      <div className="px-4 py-2.5 bg-semantix-purple/25 border-b border-semantix-purple/30 flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
                          <Terminal className="w-3.5 h-3.5 text-semantix-magenta" /> Amostra de Indicadores (Defanged)
                        </span>
                        <span className="text-[11px] text-semantix-lavender/70">
                          Clique no ícone para copiar o valor original
                        </span>
                      </div>

                      <div className="divide-y divide-semantix-purple/20">
                        {ev.iocs.map((ioc) => (
                          <div
                            key={ioc.id}
                            className="px-4 py-2.5 flex items-center justify-between gap-4 hover:bg-semantix-purple/10 transition-colors"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#18112B] text-semantix-lavender border border-semantix-purple/30 shrink-0">
                                {ioc.ioc_type}
                              </span>
                              <code className="text-xs font-mono text-white truncate">
                                {defangIOC(ioc.ioc_value)}
                              </code>
                            </div>

                            <div className="flex items-center gap-3 shrink-0">
                              <span className="text-[11px] text-semantix-magenta font-medium hidden sm:inline">
                                {ioc.malware_family}
                              </span>
                              <CopyButton textToCopy={ioc.ioc_value} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {filteredEvents.length === 0 && (
            <div className="bg-[#120D20] border border-semantix-purple/40 rounded-xl p-10 text-center text-sm text-semantix-lavender/70">
              Nenhum evento ou IOC corresponde aos filtros selecionados.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}