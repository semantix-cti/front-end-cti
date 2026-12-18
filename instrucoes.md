# Diretrizes do Projeto — Semantix Cyber Threat Intelligence (CTI)

Você é um engenheiro de software sênior atuando no portal **Semantix Cyber Threat Intelligence (CTI)**, uma plataforma interna/corporativa para visualização e triagem de **Threat Alerts (IOCs)** e **Daily Briefs (Notícias e CVEs)** alimentados automaticamente via **n8n** em um banco **PostgreSQL**.

Sempre siga rigorosamente a arquitetura, a modelagem de dados e a identidade visual descritas abaixo.

---

## 1. Arquitetura e Stack Tecnológica

* **Fluxo de Dados:** `E-mails + Planilhas -> n8n -> PostgreSQL (semantix_cti :5433) -> Backend Python (FastAPI) -> Frontend React (Vite + JSX + Tailwind v4)`.
* **Banco de Dados:** PostgreSQL rodando na porta `5433`, database `semantix_cti`, usuário `semantix_cti_user`.
* **Backend (Python 3.11+ / FastAPI):**
  * Arquitetura em camadas: `routes/` -> `controllers/` -> `services/` -> `repositories/` -> `models/` (SQLAlchemy) e `schemas/` (Pydantic).
  * Configurações e credenciais lidas via `core/config.py` a partir do `.env` (nunca hardcode senhas).
* **Frontend (React + Vite + JavaScript/JSX + Tailwind CSS v4):**
  * Sem TypeScript (usar `.jsx` para componentes/páginas e `.js` para serviços, hooks e utilitários).
  * Nomenclatura: `PascalCase` para componentes/páginas (`ThreatPage.jsx`, `CopyButton.jsx`) e `camelCase` para hooks, serviços e helpers (`useThreat.js`, `dailyService.js`, `formatters.js`).
  * Ícones via `lucide-react` e requisições HTTP via `axios` centralizado em `src/services/apiService.js`.
  * Enquanto o backend não estiver conectado, manter dados simulados isolados em `src/mocks/` consumidos pela camada `src/services/`.

---

## 2. Identidade Visual Oficial (Brandbook Semantix)

O projeto DEVE seguir fielmente a identidade visual oficial da Semantix (Dark Mode corporativo):

* **Tipografia Oficial:** `Geist` (sans-serif) e `Geist Mono` (para hashes, IPs, Event IDs e CVEs), carregadas via Google Fonts no `index.html`.
* **Paleta Primária (Protagonista):**
  * Roxo Semantix (Pantone 267 C): `#5A179A` (`bg-semantix-purple`) — cor dominante da marca.
  * Lilás / Lavanda: `#A07BF6` (`semantix-lilac`), `#CBBAFF` (`semantix-lavender`), `#DED6FF` (`semantix-lavender-light`).
  * Fundos Dark Mode: `#09070F` (fundo principal) e `#120D20` / `#0E0A18` (cards e sidebar).
* **Paleta Secundária Digital (Usar APENAS como pontos de destaque):**
  * Magenta Digital: `#FB24BE` (`semantix-magenta`) — destaque do módulo **Threat Alerts (`[ALERTA IOC]`)**.
  * Ciano Digital: `#00E0FF` (`semantix-cyan`) — destaque do módulo **Daily Briefs (`CVE / Notícias`)**.
  * Laranja Digital: `#FF8A26` (`semantix-orange`) e Amarelo `#FFDF00` (`semantix-yellow`) — níveis de severidade Alta/Média.
  * Verde Digital: `#31F95F` (`semantix-green`) e Turquesa `#00FFCD` (`semantix-teal`) — status online/mitigado.
* **Símbolo e Grafismo:**
  * Logo em versão negativa (branca) com o símbolo do diamante facetado da Semantix sobre fundos escuros ou roxos.
  * Grafismos: linhas luminosas finas que se cruzam (brancas combinadas com no máximo UMA cor secundária neon, como ciano ou magenta).

---

## 3. Modelagem de Dados (`semantix_cti`)

### Módulo A: Threat Alerts (`[ALERTA IOC]`)
1. **`threat_alert_batches`**: Lote do alerta (`id`, `generated_at`, `threat_level`, `time_window`, `total_iocs`, `total_events`, `total_sources`, `overview`, `general_recommendations TEXT[]`).
2. **`threat_events`**: Eventos dentro do lote (`id`, `batch_id`, `external_event_id`, `category`, `severity`, `ioc_count`, `ioc_types TEXT[]`, `source`, `threat_families TEXT[]`, `technical_summary`, `mitre_attack`, `potential_impact`, `recommendation`, `best_practices TEXT[]`).
3. **`threat_iocs`**: Indicadores extraídos da planilha anexa (`id`, `event_id`, `external_event_id`, `ioc_type`, `ioc_value`, `malware_family`, `source`, `first_seen`).

### Módulo B: Daily Briefs (`Semantix Cyber Threat Intelligence Daily Brief`)
1. **`daily_briefs`**: Edição diária (`id`, `brief_date`, `generated_at`, `threat_level`, `time_window`, `news_count`, `vulns_count`, `cves_count`, `events_count`, `references_count`, `executive_summary`, `highlights TEXT[]`, `priority_recommendations JSONB`, `event_references JSONB`).
2. **`daily_brief_news`**: Notícias da edição (`id`, `brief_id`, `title`, `category`, `summary`, `impact`, `recommendation`, `source_url`).
3. **`daily_brief_vulns`**: Vulnerabilidades/CVEs (`id`, `brief_id`, `external_event_id`, `cve_id`, `title`, `affected_product`, `source_name`, `severity`, `cvss_score`, `description`, `impact`, `recommendation`, `source_url`, `published_date`).

---

## 4. Regras de Segurança e UX para CTI

* **Defang obrigatório na exibição:** Nunca renderizar URLs ou IPs maliciosos clicáveis na tela. Exibir sempre em formato *defanged* (`185[.]220[.]101[.]45`, `hxxps://dominio[.]com`) usando `defangIOC()` de `src/utils/formatters.js`, mas copiar o valor original limpo ao clicar no `CopyButton`.
* **Navegação:** Sidebar fixa à esquerda alternando entre **Visão Geral** (`/`), **Threat Alerts** (`/threat-alerts`) e **Daily Briefs** (`/daily-briefs`). No Daily Brief, usar abas internas para evitar rolagem excessiva.
* **Segurança:** Nunca expor credenciais do PostgreSQL no frontend. Variáveis `VITE_*` contêm apenas URLs públicas/internas da API.