import { Link } from 'react-router-dom';
import { ShieldAlert, Newspaper, ArrowRight, Activity, Radar } from 'lucide-react';

export function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#09070F] text-semantix-gray-light pb-12">
      <div className="max-w-6xl mx-auto px-6 pt-8">
        {/* Hero Banner com Roxo Oficial (#5A179A) e Grafismo de Linhas Luminosas */}
        <div className="relative overflow-hidden rounded-2xl bg-semantix-purple p-8 mb-8 border border-semantix-lilac/30 shadow-lg shadow-semantix-purple/20">
          {/* Grafismo Semantix: Linhas luminosas cruzadas (Branco + 1 linha Ciano) */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none opacity-65"
            viewBox="0 0 800 220"
            preserveAspectRatio="none"
          >
            <defs>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            {/* Linhas Brancas */}
            <line x1="480" y1="-20" x2="680" y2="240" stroke="#FFFFFF" strokeWidth="1.5" filter="url(#glow)" />
            <line x1="760" y1="-10" x2="430" y2="230" stroke="#FFFFFF" strokeWidth="1.5" filter="url(#glow)" />
            {/* Única linha secundária em Ciano Digital (#00E0FF) conforme manual */}
            <line x1="560" y1="240" x2="820" y2="40" stroke="#00E0FF" strokeWidth="2" filter="url(#glow)" />
          </svg>

          <div className="relative z-10 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-semantix-lavender uppercase mb-2">
              SEMANTIX · CYBER THREAT INTELLIGENCE
            </p>
            <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              Inteligência de Ameaças
            </h1>
            <p className="text-sm text-semantix-lavender-light/90 mt-2 leading-relaxed">
              Monitoramento contínuo de indicadores de comprometimento, campanhas ativas e vulnerabilidades críticas.
            </p>
          </div>
        </div>

        {/* Cards Principais */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Card Threat Alert (Destaque Magenta Digital #FB24BE) */}
          <div className="bg-[#120D20] border border-semantix-purple/40 border-l-4 border-l-semantix-magenta rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold tracking-widest text-semantix-magenta uppercase flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4" /> Último Threat Alert
                </span>
                <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-semantix-orange/15 text-semantix-orange border border-semantix-orange/40">
                  Nível: Alta
                </span>
              </div>

              <div className="text-3xl font-bold text-white mb-1">393 IOCs no Lote</div>
              <p className="text-xs text-semantix-lavender/70 mb-4">
                14/12/2026 às 04:16 · 7 Eventos · Fontes: ThreatFox, MalwareBazaar
              </p>

              <p className="text-sm text-semantix-gray-light/90 leading-relaxed mb-6">
                Consolidados 393 indicadores ligados a infraestruturas C2 (Vidar, IClickFix) e amostras de malware (Mirai, Formbook, AMOS).
              </p>
            </div>

            <Link
              to="/threat-alerts"
              className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-lg bg-semantix-magenta/15 hover:bg-semantix-magenta/25 text-semantix-magenta border border-semantix-magenta/40 text-xs font-semibold transition-colors"
            >
              <span>Abrir Threat Alert Completo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Card Daily Brief (Destaque Ciano Digital #00E0FF) */}
          <div className="bg-[#120D20] border border-semantix-purple/40 border-l-4 border-l-semantix-cyan rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold tracking-widest text-semantix-cyan uppercase flex items-center gap-2">
                  <Newspaper className="w-4 h-4" /> Último Daily Brief
                </span>
                <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-semantix-magenta/15 text-semantix-magenta border border-semantix-magenta/40">
                  Nível: Crítico
                </span>
              </div>

              <div className="text-3xl font-bold text-white mb-1">4 Notícias · 6 CVEs</div>
              <p className="text-xs text-semantix-lavender/70 mb-4">
                14/12/2026 às 08:50 · Janela 24h · CVSS Máx: 9.3
              </p>

              <p className="text-sm text-semantix-gray-light/90 leading-relaxed mb-6">
                Destaques para script de proteção Mitel MiCollab, backdoor ShadowWraith e falhas críticas em TOTOLINK, FusionPBX e D-Link.
              </p>
            </div>

            <Link
              to="/daily-briefs"
              className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-lg bg-semantix-cyan/15 hover:bg-semantix-cyan/25 text-semantix-cyan border border-semantix-cyan/40 text-xs font-semibold transition-colors"
            >
              <span>Ler Daily Brief Completo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Rodapé de Status */}
        <div className="bg-[#120D20] border border-semantix-purple/30 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 text-xs text-semantix-lavender/70">
          <div className="flex items-center gap-2">
            <Radar className="w-4 h-4 text-semantix-lilac" />
            <span>Identidade Visual Oficial <strong className="text-white">Semantix (Geist · Pantone 267 C)</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-semantix-green" />
            <span>Preview Mocado Ativo</span>
          </div>
        </div>
      </div>
    </div>
  );
}