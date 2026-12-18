import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ShieldAlert, Newspaper, Radio } from 'lucide-react';

// Símbolo oficial do Diamante Semantix (Versão Negativa - Branca)
// Quando o marketing enviar o SVG oficial, você pode substituir por <img src={logoSemantix} alt="Semantix" />
function SemantixDiamond({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <polygon points="16,10 48,10 60,24 32,56 4,24" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />
      <line x1="4" y1="24" x2="60" y2="24" stroke="currentColor" strokeWidth="3" />
      <polyline points="16,10 24,24 32,56 40,24 48,10" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      <line x1="24" y1="24" x2="48" y2="10" stroke="currentColor" strokeWidth="2.5" />
      <line x1="16" y1="10" x2="40" y2="24" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

export function Sidebar() {
  const navItems = [
    {
      to: '/',
      label: 'Visão Geral',
      icon: LayoutDashboard,
      activeClass: 'bg-semantix-purple/35 text-white border-l-4 border-semantix-lilac',
    },
    {
      to: '/threat-alerts',
      label: 'Threat Alerts',
      badge: 'IOC',
      icon: ShieldAlert,
      activeClass: 'bg-semantix-magenta/15 text-semantix-magenta border-l-4 border-semantix-magenta',
    },
    {
      to: '/daily-briefs',
      label: 'Daily Briefs',
      badge: 'CVE',
      icon: Newspaper,
      activeClass: 'bg-semantix-cyan/15 text-semantix-cyan border-l-4 border-semantix-cyan',
    },
  ];

  return (
    <aside className="w-64 bg-[#0E0A18] border-r border-semantix-purple/30 flex flex-col justify-between min-h-screen shrink-0">
      <div>
        {/* Logo Horizontal Negativo Semantix */}
        <div className="h-18 px-6 flex items-center gap-3 border-b border-semantix-purple/30 bg-gradient-to-r from-semantix-purple/25 to-transparent">
          <SemantixDiamond className="w-7 h-7 text-white shrink-0" />
          <div>
            <div className="text-base font-bold tracking-[0.18em] text-white leading-none">
              SEMANTIX
            </div>
            <div className="text-[10px] font-medium tracking-[0.15em] text-semantix-lavender mt-1 uppercase">
              Cyber Threat Intel
            </div>
          </div>
        </div>

        {/* Menu de Navegação */}
        <nav className="py-6 space-y-1">
          <div className="px-6 pb-2 text-[10px] font-semibold tracking-[0.2em] text-semantix-lavender/60 uppercase">
            Inteligência
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center justify-between px-6 py-3 text-sm font-medium transition-all ${
                    isActive
                      ? item.activeClass
                      : 'text-semantix-gray-light/70 hover:text-white hover:bg-semantix-purple/15 border-l-4 border-transparent'
                  }`
                }
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-semantix-purple/30 border border-semantix-lilac/30 text-semantix-lavender">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Status da Ingestão n8n */}
      <div className="p-4 m-4 rounded-xl bg-[#140E24] border border-semantix-purple/40">
        <div className="flex items-center gap-2 text-xs font-medium text-semantix-green">
          <Radio className="w-3.5 h-3.5 animate-pulse" />
          <span>Feed n8n Conectado</span>
        </div>
        <p className="text-[11px] text-semantix-lavender/70 mt-1">
          DB: <code className="text-white font-mono">semantix_cti</code>
        </p>
      </div>
    </aside>
  );
}