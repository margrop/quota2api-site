(function () {
  'use strict';

  /* Exact built-in provider dataset synced with Quota2API v1.6.2 */
  const PROVIDERS = [
    {
      id: 'deepseek',
      name: 'DeepSeek',
      icon: 'assets/providers/deepseek.svg',
      auth: 'User Token',
      oauth: true,
      checkin: false,
      models: ['deepseek-v4.1-flash', 'deepseek-v4-pro']
    },
    {
      id: 'glm',
      name: 'GLM',
      icon: 'assets/providers/glm.svg',
      auth: 'Refresh Token',
      oauth: true,
      checkin: false,
      models: ['GLM-5.4', 'GLM-5.3-Flash', 'GLM-5.3-FlashX', 'GLM-5.3', 'GLM-5.2']
    },
    {
      id: 'kimi',
      name: 'Kimi',
      icon: 'assets/providers/kimi.svg',
      auth: 'JWT Token',
      oauth: true,
      checkin: false,
      models: ['Kimi-K3.2-Flash', 'Kimi-K3.1-Pro', 'Kimi-K3.1-Pro-Highspeed', 'Kimi-K3']
    },
    {
      id: 'minimax',
      name: 'MiniMax',
      icon: 'assets/providers/minimax.svg',
      auth: 'JWT Token',
      oauth: true,
      checkin: true,
      checkinLabel: { zh: '自动签到', en: 'Auto Check-in' },
      models: ['DeepSeek-Flash', 'MiniMax-M4', 'MiniMax-M4-Highspeed', 'MiniMax-M3.1-Flash', 'MiniMax-M3']
    },
    {
      id: 'mimo',
      name: 'Mimo',
      icon: 'assets/providers/mimo.svg',
      auth: 'Cookie',
      oauth: true,
      checkin: false,
      models: ['MiMo-V2.6-Pro', 'MiMo-V2.6-Flash', 'MiMo-V2.6-Pro-Ultraspeed']
    },
    {
      id: 'perplexity',
      name: 'Perplexity',
      icon: 'assets/providers/perplexity.svg',
      auth: 'Cookie',
      oauth: true,
      checkin: false,
      models: ['Auto']
    },
    {
      id: 'qwen',
      name: 'Qwen',
      nameZh: 'Qwen（国内版）',
      nameEn: 'Qwen (CN)',
      icon: 'assets/providers/qwen.svg',
      auth: 'SSO Ticket',
      oauth: true,
      checkin: false,
      models: ['Qwen4-Max', 'Qwen4-35B-A3B', 'Qwen3.8-Max', 'Qwen3.8-Flash', 'Qwen3.8-Omni-Flash', 'Qwen3.7-Max', 'Qwen3.6']
    },
    {
      id: 'qwen-ai',
      name: 'Qwen AI',
      nameZh: 'Qwen AI（国际版）',
      nameEn: 'Qwen AI (Global)',
      icon: 'assets/providers/qwen.svg',
      auth: 'JWT Token',
      oauth: true,
      checkin: false,
      models: ['Qwen4-Max', 'Qwen4-35B-A3B', 'Qwen3.8-Max', 'Qwen3.8-Flash', 'Qwen3.8-Omni-Flash', 'Qwen3.8-27B', 'Qwen3.7-Max', 'Qwen3.6-Plus']
    },
    {
      id: 'doubao',
      name: 'Doubao',
      nameZh: '豆包 Doubao',
      nameEn: 'Doubao',
      icon: 'assets/providers/doubao.svg',
      auth: 'Cookie',
      oauth: false,
      checkin: true,
      checkinLabel: { zh: '签到 +200/天', en: '+200 Credits/day' },
      models: ['doubao-seed-2.2-turbo', 'doubao-seed-evolving', 'doubao-seed-2.1-pro', 'doubao-seed-2.1-turbo', 'doubao-seed-2.1-lite']
    },
    {
      id: 'modelscope',
      name: 'ModelScope',
      nameZh: 'ModelScope 魔搭',
      nameEn: 'ModelScope',
      icon: 'assets/providers/modelscope.svg',
      auth: 'API Token',
      oauth: false,
      checkin: true,
      checkinLabel: { zh: '魔搭币刷新', en: 'Quota Refresh' },
      models: ['deepseek-ai/DeepSeek-V4.1-Flash', 'deepseek-ai/DeepSeek-V4-Pro', 'Qwen/Qwen3.8-Flash-Next', 'Qwen/Qwen3.8-27B', 'Qwen/Qwen3.5-397B-A17B', 'ZhipuAI/GLM-5.2', 'MiniMax/MiniMax-M3']
    },
    {
      id: 'longcat',
      name: 'LongCat',
      nameZh: 'LongCat 美团',
      nameEn: 'LongCat',
      icon: 'assets/providers/longcat.svg',
      auth: 'API Key',
      oauth: false,
      checkin: true,
      checkinLabel: { zh: '额度刷新', en: 'Quota Check' },
      models: ['LongCat-2.6-Flash-Preview', 'LongCat-2.5']
    },
    {
      id: 'quwork',
      name: 'QuWork',
      icon: 'assets/providers/quwork.svg',
      auth: 'Token',
      oauth: false,
      checkin: true,
      checkinLabel: { zh: '签到 + 续期', en: 'Check-in + Refresh' },
      models: ['deepseek-v4.1-flash', 'deepseek-v4-pro', 'qwen4-max', 'glm-5.4', 'kimi-k3.1-pro', 'minimax-m4']
    },
    {
      id: 'workbuddy',
      name: 'WorkBuddy',
      icon: 'assets/providers/workbuddy.svg',
      auth: 'JWT Token',
      oauth: false,
      checkin: true,
      checkinLabel: { zh: '签到 + JWT 续期', en: 'Check-in + JWT Refresh' },
      models: ['hy4', 'hy4-flash', 'deepseek-v4.1-flash-1214', 'deepseek-v4-pro', 'glm-5.4', 'glm-5.3-flash', 'kimi-k3.1-pro', 'kimi-k3', 'minimax-m4', 'minimax-m3.1-flash']
    },
    {
      id: 'trae',
      name: 'Trae',
      nameZh: 'Trae 国内版',
      nameEn: 'Trae (CN)',
      icon: 'assets/providers/trae.svg',
      auth: 'JWT Token',
      oauth: false,
      checkin: true,
      checkinLabel: { zh: '每日积分签到', en: 'Daily Check-in' },
      models: ['Doubao-Seed-Evolving', 'Doubao-Seed-2.1-Pro', 'Doubao-Seed-2.1-Turbo', 'DeepSeek-V4.1-Flash', 'DeepSeek-V4-Pro', 'Qwen-4-Max', 'GLM-5.3', 'GLM-5.3-Flash', 'Kimi-K3.1-Pro-highspeed', 'Kimi-K3', 'MiniMax-M3']
    },
    {
      id: 'qoder',
      name: 'Qoder',
      icon: 'assets/providers/qoder.svg',
      auth: 'PAT / Token',
      oauth: false,
      checkin: true,
      checkinLabel: { zh: '10:00 签到刷新', en: '10:00 UTC+8 Reset' },
      models: ['qoder-auto', 'Qwen4-Max', 'Qwen3.8-Max', 'Qwen3.8-Flash', 'DeepSeek-V4-Pro', 'DeepSeek-Flash', 'GLM-5.3', 'GLM-5.3-Flash', 'Kimi-K3.1-Pro', 'MiniMax-M3.1-Flash']
    },
    {
      id: 'zai',
      name: 'Z.ai',
      icon: 'assets/providers/zai.svg',
      auth: 'JWT Token',
      oauth: true,
      checkin: false,
      warn: {
        zh: '受前端验证码风控限制，暂不可用',
        en: 'Temporarily unavailable due to frontend captcha risk control'
      },
      models: ['GLM-5.4', 'GLM-5.3-Flash', 'GLM-5.3-FlashX', 'GLM-5.3', 'GLM-5.2', 'GLM-5.1', 'GLM-5-Turbo', 'GLM-5V-Turbo']
    }
  ];

  const SCREENS = {
    dashboard: {
      light: 'assets/screenshots/dashboard-light.png',
      dark: 'assets/screenshots/dashboard-dark.png',
      url: 'http://127.0.0.1:8080/#/dashboard',
      caption: {
        zh: '实时掌握总请求数、成功率、平均响应时间、活跃账号数与最近活动，一键启停代理与触发签到。',
        en: 'Monitor total requests, success rate, average latency, active accounts, and recent activity in real time.'
      }
    },
    models: {
      light: 'assets/screenshots/models-light.png',
      dark: 'assets/screenshots/models-dark.png',
      url: 'http://127.0.0.1:8080/#/models',
      caption: {
        zh: '集中管理全部可用模型、别名通配符映射，以及 think / search 快捷后缀与工具调用开关。',
        en: 'Manage available models, wildcard alias mappings, thinking/search suffixes, and tool-use toggles.'
      }
    },
    proxy: {
      light: 'assets/screenshots/proxy-light.png',
      dark: 'assets/screenshots/proxy-dark.png',
      url: 'http://127.0.0.1:8080/#/proxy',
      caption: {
        zh: '配置代理端口、负载均衡策略、超时参数，并直接查看请求成功率与延迟统计。',
        en: 'Configure proxy port, load balancing strategy, timeouts, and live request latency statistics.'
      }
    },
    apiKeys: {
      light: 'assets/screenshots/api-keys-light.png',
      dark: 'assets/screenshots/api-keys-dark.png',
      url: 'http://127.0.0.1:8080/#/api-keys',
      caption: {
        zh: '按客户端或成员分发独立 API Key，支持一键启用/停用认证与用量统计。',
        en: 'Issue and revoke dedicated API keys per client with one-click auth toggling and usage tracking.'
      }
    },
    checkin: {
      light: 'assets/screenshots/checkin-light.png',
      dark: 'assets/screenshots/checkin-light.png',
      url: 'http://127.0.0.1:8080/#/settings?tab=checkin',
      caption: {
        zh: '自动签到调度器支持 UTC+8 业务日去重、随机抖动与启动后补签，支持一键全部签到。',
        en: 'Background check-in scheduler with UTC+8 business-day deduplication, random jitter, and startup catch-up.'
      }
    },
    health: {
      light: 'assets/screenshots/health-light.png',
      dark: 'assets/screenshots/health-light.png',
      url: 'http://127.0.0.1:8080/#/settings?tab=health',
      caption: {
        zh: '定期巡检所有渠道账号有效性，异常时通过 Webhook 告警，并提供 /api/health 接口。',
        en: 'Periodic account validation with webhook alert cooldowns and the /api/health status endpoint.'
      }
    }
  };

  const API_SNIPPETS = {
    python: {
      zh: `from openai import OpenAI

client = OpenAI(
    base_url="http://127.0.0.1:8080/v1",
    api_key="your-api-key",
)

stream = client.chat.completions.create(
    model="deepseek-v4.1-flash",
    messages=[{"role": "user", "content": "用三句话介绍 Quota2API"}],
    stream=True,
)

for chunk in stream:
    if chunk.choices:
        print(chunk.choices[0].delta.content or "", end="", flush=True)`,
      en: `from openai import OpenAI

client = OpenAI(
    base_url="http://127.0.0.1:8080/v1",
    api_key="your-api-key",
)

stream = client.chat.completions.create(
    model="deepseek-v4.1-flash",
    messages=[{"role": "user", "content": "Introduce Quota2API in 3 sentences"}],
    stream=True,
)

for chunk in stream:
    if chunk.choices:
        print(chunk.choices[0].delta.content or "", end="", flush=True)`
    },
    curl: {
      zh: `curl -sS -N "http://127.0.0.1:8080/v1/chat/completions" \\
  -H "Authorization: Bearer $QUOTA2API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "deepseek-v4.1-flash",
    "messages": [{"role": "user", "content": "你好，请简要介绍自己"}],
    "stream": true
  }'`,
      en: `curl -sS -N "http://127.0.0.1:8080/v1/chat/completions" \\
  -H "Authorization: Bearer $QUOTA2API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "deepseek-v4.1-flash",
    "messages": [{"role": "user", "content": "Hello, briefly introduce yourself"}],
    "stream": true
  }'`
    },
    health: {
      zh: `# 代理服务状态
curl -sS "http://127.0.0.1:8080/health"

# 渠道账号健康度（正常 200 / 异常 503）
curl -i "http://127.0.0.1:8080/api/health"

# 主动刷新全部账号检测结果
curl -sS "http://127.0.0.1:8080/api/health?refresh=true"`,
      en: `# Proxy service status
curl -sS "http://127.0.0.1:8080/health"

# Channel account health (200 healthy / 503 degraded)
curl -i "http://127.0.0.1:8080/api/health"

# Force refresh all account checks
curl -sS "http://127.0.0.1:8080/api/health?refresh=true"`
    }
  };

  const I18N = {
    en: {
      title: 'Quota2API — Turn web AI chat quotas into a self-hosted OpenAI-compatible API gateway (Chat2API)',
      'nav.features': 'Features',
      'nav.providers': 'Providers',
      'nav.showcase': 'Preview',
      'nav.deploy': 'Download',
      'nav.api': 'API',
      'nav.faq': 'FAQ',
      'hero.badge': 'v1.6.2 Released · Install via Homebrew / Winget / Scoop / APT',
      'hero.title': 'Turn web AI chat quotas<br />into one OpenAI gateway',
      'hero.subtitle': 'Quota2API (formerly Chat2API) turns web AI chat quotas from 16 built-in providers — including DeepSeek, GLM, Kimi, MiniMax, Qwen, and Doubao — into a self-hosted OpenAI-compatible API gateway. Runs on Desktop, Docker, Synology/fnOS/QNAP NAS, and npm CLI with auto check-in, health alerts, and universal tool calling.',
      'hero.ctaPrimary': 'Download v1.6.2',
      'hero.ctaSecondary': 'Explore 16 Providers',
      'hero.windowTag': 'OpenAI Compatible',
      'hero.caption': 'Real v1.6.2 screenshot · Toggle light/dark theme in the top bar to switch preview',
      'metrics.providers': 'Built-in AI Providers',
      'metrics.models': 'Unique Models (94 Slots)',
      'metrics.checkin': 'Auto Check-in / Quota Refresh',
      'metrics.deploy': 'Desktop / Docker / NAS / CLI',
      'flow.eyebrow': 'Architecture',
      'flow.title': 'Connect once, use everywhere',
      'flow.desc': 'Quota2API runs a single local or self-hosted HTTP server exposing standard OpenAI /v1 endpoints while coordinating multi-account web quotas, model mapping, and context windows.',
      'flow.clients': 'Your Clients',
      'flow.core1': 'Round Robin / Fill First / Failover',
      'flow.core2': 'Wildcard model mapping & Auto dispersion',
      'flow.core3': 'Prompt-injected universal Function Calling',
      'flow.core4': 'Sliding window / summary context compression',
      'flow.core5': 'Auto check-in scheduler & webhook alerts',
      'flow.upstreams': 'Upstream Providers (16)',
      'flow.more': '+ 8 more',
      'features.eyebrow': 'Capabilities',
      'features.title': 'Built for reliable self-hosted daily use',
      'features.desc': 'More than a simple forwarder — designed with account keep-alive, tool calling compatibility, log redaction, and container-ready ops.',
      'f1.title': 'OpenAI-Compatible Proxy & Load Balancing',
      'f1.desc': 'Exposes standard /v1/models and /v1/chat/completions (SSE streaming & non-streaming). Supports Round Robin, Fill First, Failover, per-provider Auto dispersion, and accurate token usage tracking.',
      'f2.title': 'Auto Check-in & Quota Refresh',
      'f2.desc': 'Background scheduler with UTC+8 business-day deduplication, random jitter, startup catch-up, automatic token renewal, and /v0/management/checkin/* endpoints.',
      'f3.title': 'Health Monitoring & Webhook Alerts',
      'f3.desc': 'Periodically checks account validity with cooldown deduplication. Sends alerts to Feishu, DingTalk, WeCom, Slack, Discord, or custom webhooks and serves /api/health.',
      'f4.title': 'Universal Function Calling',
      'f4.desc': 'Adds standard tool_calls support via prompt engineering to models without native tooling — compatible out of the box with Cherry Studio, Cline, Roo-Code, and Kilo Code.',
      'f5.title': 'Context Control, Thinking & Search',
      'f5.desc': 'Sliding window, token limit, and summary context strategies. Toggle deep thinking and web search via model suffixes, reasoning_effort / web_search params, or custom headers.',
      'f6.title': 'Local-First & Secure',
      'f6.desc': 'All credentials, sessions, and logs remain on your machine or /data volume. Supports multi-API-key auth, Web UI password, AES-256-GCM encryption at rest, and sensitive log redaction.',
      'providers.eyebrow': 'Providers · 2026-12 Catalog',
      'providers.title': '16 built-in providers — click any model to copy ID',
      'providers.desc': 'Synced directly with Quota2API v1.6.2 built-in provider configs with retired models removed. Filter by auth flow or auto check-in support.',
      'providers.filterAll': 'All (16)',
      'providers.filterOAuth': 'OAuth Login',
      'providers.filterCheckin': 'Auto Check-in',
      'providers.filterManual': 'Token / Cookie',
      'providers.searchPlaceholder': 'Search provider or model (e.g. deepseek, GLM-5.4, Qwen4)...',
      'providers.empty': 'No matching providers or models found. Try clearing your filters.',
      'showcase.eyebrow': 'Preview',
      'showcase.title': 'One unified UI across Desktop and Web',
      'showcase.desc': 'Ships with warm paper Light and obsidian Dark themes plus English and Simplified Chinese. Click any screenshot to zoom.',
      'showcase.t1': 'Dashboard',
      'showcase.t2': 'Models',
      'showcase.t3': 'Proxy & Logs',
      'showcase.t4': 'API Keys',
      'showcase.t5': 'Auto Check-in',
      'showcase.t6': 'Health Monitor',
      'deploy.eyebrow': 'Download & Deploy · v1.6.2',
      'deploy.title': 'Run Quota2API your way',
      'deploy.desc': 'Every target is built from the exact same frontend and backend codebase — install via Homebrew, Winget, Scoop, or APT, or download directly from GitHub Releases and GHCR.',
      'deploy.tabPkg': 'Package Managers',
      'deploy.pkgNote': 'All package manager feeds sync automatically on every stable release; APT repo page:',
      'deploy.tabDesktop': 'Desktop App',
      'deploy.tabNas': 'NAS Packages',
      'deploy.macDesc': 'Apple Silicon & Intel · Menu bar tray',
      'deploy.winDesc': 'x64 installer & portable build',
      'deploy.installer': 'Installer',
      'deploy.portable': 'Portable',
      'deploy.linuxDesc': 'AppImage / deb / tar.gz',
      'deploy.releaseNote': 'View all assets & SHA-256 checksums:',
      'deploy.synTitle': 'Synology DSM 7.2+',
      'deploy.synDesc': 'Preloaded Docker image · Requires Container Manager',
      'deploy.synSource': 'Package Source (Recommended)',
      'deploy.fnTitle': 'fnOS',
      'deploy.fnDesc': 'Manual App Center install · Requires Node.js v24',
      'deploy.qnapTitle': 'QNAP',
      'deploy.qnapDesc': 'Preloaded Docker image · Requires Container Station',
      'deploy.qnapSource': 'App Repository (Recommended)',
      'deploy.checksumNote': 'Verify all NAS & CLI packages:',
      'deploy.npmNote': 'Or install directly from the release tarball:',
      'env.col1': 'Environment Variable',
      'env.col2': 'Default',
      'env.col3': 'Description',
      'env.port': 'HTTP port for both Web UI and /v1 OpenAI proxy',
      'env.dataDir': 'Persistent storage directory for accounts, config, and logs',
      'env.empty': '(empty)',
      'env.password': 'Password protecting the Web UI (recommended outside localhost)',
      'env.encKey': 'Optional AES-256-GCM key to encrypt /data/data.json at rest',
      'env.autoStart': 'Automatically start the /v1 proxy on container startup',
      'api.eyebrow': 'Quickstart',
      'api.title': 'Change one Base URL to plug in everywhere',
      'api.desc': 'Point any OpenAI-compatible client to your Quota2API instance (e.g. http://127.0.0.1:8080/v1), enter your API key and model ID, and start streaming.',
      'api.p1': 'List available & mapped models',
      'api.p2': 'SSE streaming & reasoning_content',
      'api.p3': 'Account health (200 ok / 503 degraded)',
      'common.copy': 'Copy',
      'faq.eyebrow': 'FAQ',
      'faq.title': 'Common questions before you deploy',
      'faq.q1': 'macOS says "App is damaged and can\'t be opened"?',
      'faq.a1': 'Unsigned open-source apps downloaded outside the App Store can trigger macOS Gatekeeper. Installing via Homebrew Cask clears the quarantine flag automatically; if you dragged Quota2API.app manually to Applications, run:',
      'faq.q2': 'What is the difference between Desktop and Docker Web?',
      'faq.a2': 'Both share the exact same codebase and proxy engine. Desktop is ideal for personal machines with system tray and in-app OAuth login; Docker Web and NAS packages run 24/7 on servers or home NAS with single-port UI + /v1 API, Web password auth, and AES-256-GCM encryption.',
      'faq.q3': 'How does auto check-in prevent duplicates and rate spikes?',
      'faq.a3': 'The scheduler deduplicates by UTC+8 business day so each account checks in once daily, with configurable 15–1440 min intervals and 0–60 min random jitter. Currently supports MiniMax, WorkBuddy, Trae CN, Qoder, QuWork, Doubao, ModelScope, and LongCat.',
      'faq.q4': 'Why can\'t other devices on my LAN reach 127.0.0.1:8080?',
      'faq.a4': '127.0.0.1 always points to the caller itself. Use the host\'s LAN IP or domain, bind to 0.0.0.0 (Docker maps it automatically; npm CLI uses --host 0.0.0.0), and enable API Key authentication plus a Web password.',
      'faq.q6': 'What is the relationship between Quota2API and Chat2API?',
      'faq.a6': '<strong>Quota2API</strong> is the new brand name for <strong>Chat2API</strong> — turning web AI chat quotas into a self-hosted OpenAI-compatible API gateway. The GitHub repository is <a href="https://github.com/margrop/Quota2API" target="_blank" rel="noopener noreferrer">margrop/Quota2API</a> and the primary site is <a href="https://quota2api.margrop.net">quota2api.margrop.net</a> (with <code>chat2api.margrop.net</code> 301-redirected). Starting with v1.6.2, all binaries, Docker images (<code>ghcr.io/margrop/quota2api</code>), and <code>QUOTA2API_*</code> environment variables use the new naming, with built-in legacy Chat2API data migration.',
      'faq.q5': 'What license is used and how does it relate to upstream?',
      'faq.a5': 'Quota2API (formerly Chat2API) is licensed under <strong>GPL-3.0</strong>. You may freely use, modify, and distribute it under the same license. This fork builds on <a href="https://github.com/xiaoY233/Chat2API" target="_blank" rel="noopener noreferrer">xiaoY233/Chat2API</a> with the 2026-12 model catalog, Docker Web, NAS packages, auto check-in, and health monitoring.',
      'cta.title': 'Unify all your AI web quotas today',
      'cta.desc': 'Free, open source, and running entirely on your own hardware.',
      'cta.primary': 'Get v1.6.2',
      'cta.secondary': 'View on GitHub',
      'footer.upstream': 'Upstream Repo',
      'footer.siteSource': 'Site Source'
    }
  };

  let state = {
    lang: document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'zh',
    theme: document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light',
    filter: 'all',
    search: '',
    screen: 'dashboard',
    apiTab: 'python'
  };

  // Capture original ZH copy from DOM once
  const zhDefaults = {};
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    zhDefaults[el.dataset.i18n] = el.textContent;
  });
  const zhHtmlDefaults = {};
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    zhHtmlDefaults[el.dataset.i18nHtml] = el.innerHTML;
  });
  const zhPlaceholderDefaults = {};
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    zhPlaceholderDefaults[el.dataset.i18nPlaceholder] = el.getAttribute('placeholder') || '';
  });
  const zhTitle = document.title;

  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    const msg = state.lang === 'en' ? `Copied: ${label}` : `已复制：${label}`;
    showToast(msg);
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('quota2api-theme', theme); } catch {}
    const meta = document.getElementById('theme-color-meta');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0a0a0f' : '#f7f5f0');

    document.querySelectorAll('.theme-screenshot').forEach((img) => {
      const next = theme === 'dark' ? img.dataset.darkSrc : img.dataset.lightSrc;
      if (next && img.getAttribute('src') !== next) {
        img.setAttribute('src', next);
      }
    });
    updateShowcase();
  }

  function applyLang(lang) {
    state.lang = lang;
    document.documentElement.setAttribute('lang', lang === 'en' ? 'en' : 'zh-CN');
    try { localStorage.setItem('quota2api-lang', lang); } catch {}

    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) langBtn.textContent = lang === 'en' ? '中文' : 'EN';

    document.title = lang === 'en' ? I18N.en.title : zhTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      el.textContent = lang === 'en' ? (I18N.en[key] ?? zhDefaults[key]) : zhDefaults[key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.dataset.i18nHtml;
      el.innerHTML = lang === 'en' ? (I18N.en[key] ?? zhHtmlDefaults[key]) : zhHtmlDefaults[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      el.setAttribute('placeholder', lang === 'en' ? (I18N.en[key] ?? zhPlaceholderDefaults[key]) : zhPlaceholderDefaults[key]);
    });

    renderProviders();
    updateShowcase();
    updateApiSnippet();
  }

  function renderProviders() {
    const grid = document.getElementById('provider-grid');
    const empty = document.getElementById('provider-empty');
    if (!grid) return;

    const q = state.search.trim().toLowerCase();
    const list = PROVIDERS.filter((p) => {
      if (state.filter === 'oauth' && !p.oauth) return false;
      if (state.filter === 'checkin' && !p.checkin) return false;
      if (state.filter === 'manual' && p.oauth) return false;
      if (!q) return true;
      const hay = [p.name, p.nameZh || '', p.nameEn || '', p.id, p.auth, ...p.models].join(' ').toLowerCase();
      return hay.includes(q);
    });

    grid.innerHTML = '';
    list.forEach((p) => {
      const card = document.createElement('article');
      card.className = 'provider-card';

      const displayName = state.lang === 'en' ? (p.nameEn || p.name) : (p.nameZh || p.name);
      const oauthText = state.lang === 'en' ? 'OAuth' : 'OAuth 登录';

      const badges = [];
      if (p.oauth) badges.push(`<span class="badge badge-oauth">${oauthText}</span>`);
      if (p.checkin && p.checkinLabel) {
        badges.push(`<span class="badge badge-checkin">${p.checkinLabel[state.lang]}</span>`);
      }
      if (p.warn) {
        badges.push(`<span class="badge badge-warn">${state.lang === 'en' ? 'Limited' : '风控受限'}</span>`);
      }

      const modelsHtml = p.models.map((m) => (
        `<button type="button" class="model-chip" data-model="${m}" title="${state.lang === 'en' ? 'Click to copy model ID' : '点击复制模型 ID'}">${m}</button>`
      )).join('');

      card.innerHTML = `
        <div class="provider-head">
          <div class="provider-identity">
            <div class="provider-logo-well">
              <img src="${p.icon}" alt="${p.name}" loading="lazy" />
            </div>
            <div>
              <h3 class="provider-name">${displayName}</h3>
              <span class="provider-auth">${p.auth} · ${p.models.length} ${state.lang === 'en' ? (p.models.length === 1 ? 'model' : 'models') : '个模型'}</span>
            </div>
          </div>
          <div class="provider-badges">${badges.join('')}</div>
        </div>
        ${p.warn ? `<p class="provider-note">${p.warn[state.lang]}</p>` : ''}
        <div class="model-chips">${modelsHtml}</div>
      `;
      grid.appendChild(card);
    });

    if (empty) empty.hidden = list.length > 0;
  }

  function updateShowcase() {
    const data = SCREENS[state.screen];
    if (!data) return;
    const img = document.getElementById('showcase-img');
    const url = document.getElementById('showcase-url');
    const caption = document.getElementById('showcase-caption');
    const note = document.getElementById('showcase-theme-note');

    const src = state.theme === 'dark' ? data.dark : data.light;
    if (img && img.getAttribute('src') !== src) {
      img.setAttribute('src', src);
    }
    if (img) img.setAttribute('alt', `Quota2API ${state.screen}`);
    if (url) url.textContent = data.url;
    if (caption) caption.textContent = data.caption[state.lang];
    if (note) {
      const hasDarkVariant = data.dark !== data.light;
      note.textContent = hasDarkVariant
        ? (state.theme === 'dark' ? 'Dark · v1.6.2' : 'Light · v1.6.2')
        : (state.lang === 'en' ? 'Light UI · v1.6.2' : '浅色实拍 · v1.6.2');
    }
  }

  function updateApiSnippet() {
    const el = document.getElementById('api-code-display');
    const snippet = API_SNIPPETS[state.apiTab];
    if (el && snippet) el.textContent = snippet[state.lang];
  }

  // Event bindings
  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    applyLang(state.lang === 'en' ? 'zh' : 'en');
  });

  // Mobile menu
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  menuBtn?.addEventListener('click', () => {
    const open = drawer.hidden;
    drawer.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  drawer?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      drawer.hidden = true;
      menuBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // Scroll header border
  const header = document.getElementById('site-header');
  const onScroll = () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Provider filters & search
  document.querySelectorAll('.filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      state.filter = tab.dataset.filter || 'all';
      renderProviders();
    });
  });

  document.getElementById('provider-search')?.addEventListener('input', (e) => {
    state.search = e.target.value || '';
    renderProviders();
  });

  // Copy model chip
  document.getElementById('provider-grid')?.addEventListener('click', (e) => {
    const chip = e.target.closest('.model-chip');
    if (chip?.dataset.model) {
      copyText(chip.dataset.model, chip.dataset.model);
    }
  });

  // Hero CLI pill & generic copy buttons
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      copyText(btn.dataset.copy, state.lang === 'en' ? 'command' : '命令');
    });
  });

  document.querySelectorAll('[data-copy-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.copyTarget);
      if (target) copyText(target.textContent, state.lang === 'en' ? 'command' : '命令');
    });
  });

  // Showcase tabs
  document.querySelectorAll('.showcase-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.showcase-tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      state.screen = tab.dataset.screen || 'dashboard';
      updateShowcase();
    });
  });

  // Deploy tabs
  document.querySelectorAll('.deploy-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.deploy;
      document.querySelectorAll('.deploy-tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      document.querySelectorAll('.deploy-panel').forEach((panel) => {
        const active = panel.dataset.panel === key;
        panel.hidden = !active;
        panel.classList.toggle('active', active);
      });
    });
  });

  // API snippet tabs
  document.querySelectorAll('.code-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.code-tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      state.apiTab = tab.dataset.code || 'python';
      updateApiSnippet();
    });
  });

  document.getElementById('api-copy-btn')?.addEventListener('click', () => {
    const el = document.getElementById('api-code-display');
    if (el) copyText(el.textContent, state.lang === 'en' ? 'code' : '代码');
  });

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    if (lightboxImg) lightboxImg.removeAttribute('src');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.zoomable').forEach((img) => {
    img.addEventListener('click', () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.setAttribute('src', img.getAttribute('src'));
      lightboxImg.setAttribute('alt', img.getAttribute('alt') || 'Preview');
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && !lightbox.hidden) closeLightbox();
  });

  // Scroll reveal
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js-reveal-init');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  }

  // Initial render
  applyTheme(state.theme);
  applyLang(state.lang);
})();
