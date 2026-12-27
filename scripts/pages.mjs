/**
 * DepositBench 双语静态页面渲染器（首页、四页签工作台、指南、定价、条款、隐私、90 天只读简报）。
 */
import { SITE } from '../src/identity.js';
import { buildCostMatrix, escapeHtml } from '../src/calculations.js';
import { PRESETS } from '../src/presets.js';

function layout({ lang, title, desc, path, body, extraHead = '', extraScript = '', active = '' }) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const altLang = zh ? 'en' : 'zh';
  const altPath = zh ? (path.replace(/^\/zh/, '') || '/') : (path === '/' ? '/zh' : `/zh${path}`);
  const canonical = `${SITE.origin}${path}`;
  return `<!doctype html>
<html lang="${zh ? 'zh-CN' : 'en'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(desc)}">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="en" href="${SITE.origin}${zh ? altPath : path}">
<link rel="alternate" hreflang="zh-CN" href="${SITE.origin}${zh ? path : altPath}">
<link rel="alternate" hreflang="x-default" href="${SITE.origin}${zh ? altPath : path}">
<link rel="icon" type="image/png" sizes="64x64" href="/assets/favicon-64.png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<meta property="og:title" content="${escapeHtml(title)}">
<meta property="og:description" content="${escapeHtml(desc)}">
<meta property="og:image" content="${SITE.origin}/assets/logo-512.png">
<link rel="stylesheet" href="/assets/tokens.css">
<link rel="stylesheet" href="/assets/landing.css">
<link rel="stylesheet" href="/assets/studio.css">
<link rel="stylesheet" href="/assets/pages.css">
${extraHead}
</head>
<body>
<a class="db-skip" href="#main">${zh ? '跳到正文' : 'Skip to content'}</a>
<header class="db-header">
  <div class="db-shell db-nav">
    <a class="db-brand" href="${base || '/'}">
      <img src="/assets/favicon-64.png" alt="DepositBench" width="28" height="28">
      <span>DepositBench</span>
    </a>
    <nav class="db-links" aria-label="${zh ? '主导航' : 'Primary'}">
      <a class="${active === 'app' ? 'is-active' : ''}" href="${base}/app">${zh ? '工作台' : 'Workbench'}</a>
      <a class="${active === 'guides' ? 'is-active' : ''}" href="${base}/guides">${zh ? '指南' : 'Guides'}</a>
      <a class="${active === 'pricing' ? 'is-active' : ''}" href="${base}/pricing">${zh ? '定价 ($19)' : 'Pricing ($19)'}</a>
    </nav>
    <div class="db-nav-right">
      <a class="db-lang-btn" href="${altPath}" hreflang="${altLang === 'zh' ? 'zh-CN' : 'en'}">${zh ? 'EN' : '中文'}</a>
      <a class="db-btn db-btn-primary db-btn-sm" href="${base}/app">${zh ? '打开<span class="db-hide-xs">免费</span>工作台' : 'Open <span class="db-hide-xs">Free </span>App'}</a>
    </div>
  </div>
</header>
<main id="main">${body}</main>
<footer class="db-footer">
  <div class="db-shell">
    <div class="db-footer-grid">
      <div>
        <h4>DepositBench</h4>
        <p>${escapeHtml(zh ? SITE.taglineZh : SITE.taglineEn)}</p>
      </div>
      <div>
        <h4>${zh ? '产品' : 'Product'}</h4>
        <ul>
          <li><a href="${base}/app">${zh ? '排期与审核工作台' : 'Schedule Workbench'}</a></li>
          <li><a href="${base}/pricing">${zh ? '一次买断定价 ($19)' : 'Lifetime Pricing ($19)'}</a></li>
          <li><a href="${base}/guides">${zh ? '订金与尾款指南' : 'Deposit Guides'}</a></li>
        </ul>
      </div>
      <div>
        <h4>${zh ? '合规与条款' : 'Policies'}</h4>
        <ul>
          <li><a href="${base}/privacy">${zh ? '隐私说明' : 'Privacy Policy'}</a></li>
          <li><a href="${base}/terms">${zh ? '服务条款' : 'Terms of Service'}</a></li>
          <li><a href="https://windseed.app/refund">${zh ? '14 天退款政策' : '14-Day Refund'}</a></li>
        </ul>
      </div>
      <div>
        <h4>WindSeed</h4>
        <ul>
          <li><a href="https://windseed.app/">${zh ? '全部商业工具' : 'All Web Tools'}</a></li>
          <li><a href="https://windseed.app/account?from=depositbench">${zh ? '统一账户' : 'Account'}</a></li>
        </ul>
      </div>
    </div>
    <p class="db-disclaimer">${escapeHtml(zh ? SITE.disclaimerZh : SITE.disclaimerEn)}</p>
  </div>
</footer>
${extraScript}
</body>
</html>`;
}

export function renderHomePage({ lang, guides }) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const m = buildCostMatrix();
  const title = zh ? 'DepositBench — 定制订单订金测算与分期回款审核工作台' : 'DepositBench — Order Deposit & Milestone Payment Plan Workbench';
  const desc = zh ? '纯浏览器计算订金比例、分期尾款排期、手续费损耗与 5,000 行台账 CSV 核查，导出不足 2 KB 的零脚本付款说明表。一次买断 $19，告别按店年付插件。' : 'Model order deposits, milestone schedules, gateway fee drag, and audit 5,000-row ledgers locally in your browser. $19 one-time vs $59–$219/yr plugins.';
  const jsonLd = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'DepositBench', applicationCategory: 'BusinessApplication', operatingSystem: 'Web', offers: { '@type': 'Offer', price: '19', priceCurrency: 'USD' } })}</script>`;
  const body = `
<section class="db-hero">
  <div class="db-shell db-hero-grid">
    <div class="db-hero-copy">
      <span class="db-tag">${zh ? '纯本地运算 · 零账单上传 · 一次买断 $19' : 'Browser RAM only · Zero uploads · $19 one-time'}</span>
      <h1>${zh ? '算清每笔定制订单的订金、尾款与手续费' : 'Plan order deposits, milestones, and fee drag cleanly'}</h1>
      <p class="db-lead">${zh ? '专为高客单定制家具、活动策划、珠宝定制与 B2B 批产商户打造。把发货前未结清风险、多笔收单手续费损耗与 5,000 行台账异常放在浏览器本地核清，不再为每年 $59–$219 的单店插件重复续费。' : 'Built for custom-order furniture, jewelry, event, and B2B made-to-order stores. Catch post-ship balance exposure, multi-charge fee drag, and overdue ledger rows locally before paying $59–$219/yr per storefront.'}</p>
      <div class="db-cta-row">
        <a class="db-btn db-btn-primary" href="${base}/app">${zh ? '打开免费工作台 →' : 'Open Free Workbench →'}</a>
        <a class="db-btn db-btn-ghost" href="${base}/pricing">${zh ? '查看定价（$19 买断）' : 'Pricing ($19 once)'}</a>
      </div>
      <div class="db-hero-notes">
        <span>✓ ${zh ? 'WELCOME25 实付 $14.25' : '$14.25 w/ WELCOME25'}</span>
        <span>✓ ${zh ? '不足 2 KB 零脚本说明表' : '<2 KB zero-JS schedule table'}</span>
        <span>✓ ${zh ? '14 天无理由退款' : '14-day refund'}</span>
      </div>
    </div>
    <div class="db-sim-card" id="db-hero-sim">
      <div class="db-sim-head">
        <h2>${zh ? '即时订金排期试算' : 'Live Deposit Simulator'}</h2>
        <span class="db-mono db-muted">${zh ? '2.9% + $0.30/笔' : '2.9% + $0.30/tx'}</span>
      </div>
      <div class="db-sim-presets">
        ${PRESETS.map((p, i) => `<button type="button" class="db-chip ${i === 0 ? 'is-on' : ''}" data-preset="${p.id}">${escapeHtml(zh ? p.labelZh : p.labelEn)}</button>`).join('')}
      </div>
      <div class="db-sim-controls">
        <label class="db-field"><span>${zh ? '订单总额 (USD)' : 'Order Total (USD)'}</span><input id="sim-total" type="number" min="10" step="50" value="2400"></label>
        <label class="db-field"><span>${zh ? '发货天数 (Day)' : 'Fulfillment Day'}</span><input id="sim-ship" type="number" min="0" step="5" value="45"></label>
        <label class="db-field"><span>${zh ? '订金比例' : 'Deposit Share'} <strong id="sim-pct-lbl" class="db-mono">40%</strong></span><input id="sim-pct" type="range" min="10" max="90" step="5" value="40"></label>
        <label class="db-field"><span>${zh ? '尾款期数' : 'Balance Stages'}</span><select id="sim-count"><option value="1">1</option><option value="2" selected>2</option><option value="3">3</option><option value="4">4</option><option value="6">6</option></select></label>
      </div>
      <div class="db-sim-kpis">
        <div><span>${zh ? '首笔订金' : 'Upfront Deposit'}</span><strong id="sim-out-dep" class="is-teal">$960.00</strong></div>
        <div><span>${zh ? '总手续费' : 'Total Fees'}</span><strong id="sim-out-fees">$70.50</strong></div>
        <div><span>${zh ? '发货后敞口' : 'Post-Ship Risk'}</span><strong id="sim-out-exp" class="is-teal">$0</strong></div>
      </div>
      <div class="db-bar-wrap">
        <div id="sim-bar"></div>
        <div class="db-bar-legend">
          <span><i class="db-dot" style="background:#0d4f4f"></i>${zh ? '首笔订金' : 'Deposit'}</span>
          <span><i class="db-dot" style="background:#3a8080"></i>${zh ? '发货前尾款' : 'Pre-ship balance'}</span>
          <span><i class="db-dot" style="background:#b4532a"></i>${zh ? '发货后敞口' : 'Post-ship exposure'}</span>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="db-section">
  <div class="db-shell">
    <div class="db-section-head">
      <h2>${zh ? '为高客单定制商户设计的三项核心能力' : 'Three workflows built for high-ticket custom orders'}</h2>
      <p class="db-muted">${zh ? '所有试算、检查与表格审核都在本地浏览器完成，不触碰银行卡号、不托管资金。' : 'Every calculation, rule check, and spreadsheet audit stays in browser RAM with zero card handling or escrow.'}</p>
    </div>
    <div class="db-pillars">
      <div class="db-pillar">
        <h3>${zh ? '分阶段排期与手续费损耗' : 'Milestone Schedule & Fee Drag'}</h3>
        <p>${zh ? '并排测算订金比例、期数间隔、发货节点和逐笔收单固定费差额，避免尾款拖过发货日期。' : 'Model deposit shares, stage intervals, fulfillment dates, and extra fixed-fee charges versus single upfront payment.'}</p>
      </div>
      <div class="db-pillar">
        <h3>${zh ? 'DP01–DP10 规则与 CSV 审核' : 'DP01–DP10 & 5,000-Row CSV Audit'}</h3>
        <p>${zh ? '批量排查重复订单号、非法邮箱、低订金、尾款差额与逾期未收金额，并自动防公式注入导出。' : 'Flag duplicate orders, bad emails, low deposits, balance mismatches, and overdue balances with formula-safe export.'}</p>
      </div>
      <div class="db-pillar">
        <h3>${zh ? '零脚本客户付款说明表' : 'Zero-JS Customer Schedule Table'}</h3>
        <p>${zh ? '导出不足 2 KB 的纯 HTML 付款时间表片段与 90 天可撤回脱敏简报链接，客户一眼看清何时付多少。' : 'Copy a compact <2 KB HTML schedule snippet or create revocable 90-day redacted links stripping emails and totals.'}</p>
      </div>
    </div>
  </div>
</section>

<section class="db-section">
  <div class="db-shell">
    <div class="db-section-head">
      <h2>${zh ? '三年软件总成本对比（1–10 家门店）' : '3-Year Software Cost Comparison (1–10 Stores)'}</h2>
      <p class="db-muted">${zh ? '按公开单店年费插件标准估算；DepositBench 为 $19 一次买断，不按门店数量加价。' : 'Based on public single-store annual extension rates. DepositBench stays $19 flat across storefronts.'}</p>
    </div>
    <div class="db-table-wrap">
      <table class="db-table">
        <thead><tr><th>${zh ? '方案' : 'Tool / Plan'}</th>${m.stores.map((s) => `<th class="num">${s} ${zh ? '店' : (s === 1 ? 'store' : 'stores')}</th>`).join('')}</tr></thead>
        <tbody>${m.rows.map((r) => `<tr class="${r.key === 'depositbench' ? 'is-ours' : ''}"><td>${escapeHtml(zh ? r.nameZh : r.name)}</td>${r.totals.map((v) => `<td class="num">$${v.toLocaleString('en-US')}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
    </div>
  </div>
</section>

<section class="db-section">
  <div class="db-shell">
    <div class="db-section-head">
      <h2>${zh ? '深度订金与尾款实务指南' : 'Practical Deposit & Cash-Flow Guides'}</h2>
    </div>
    <div class="db-guides-row">
      ${guides.slice(0, 4).map((g) => `<a class="db-guide-link" href="${base}/guides/${g.slug}"><strong>${escapeHtml(zh ? g.titleZh : g.titleEn)}</strong><span>${escapeHtml(zh ? g.descZh : g.descEn)}</span></a>`).join('')}
    </div>
  </div>
</section>`;
  return layout({ lang, title, desc, path: base || '/', body, extraHead: jsonLd, extraScript: '<script type="module" src="/src/landing.js"></script>' });
}

export function renderAppPage({ lang }) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const title = zh ? '工作台 — DepositBench 订金排期与台账审核' : 'Workbench — DepositBench Deposit & Ledger Auditor';
  const desc = zh ? '四页签本地浏览器订金测算、DP01–DP10 检查、5,000 行台账 CSV 审核与零脚本客户说明表导出。' : 'Four-tab local workbench for deposit schedules, DP01–DP10 checks, 5,000-row CSV audits, and zero-JS HTML exports.';
  const body = `
<div class="db-shell">
  <div class="db-studio-head">
    <h1>${zh ? '订金排期与台账审核工作台' : 'Deposit Schedule & Ledger Workbench'}</h1>
    <div class="db-acct-bar" id="acct-bar"></div>
  </div>
  <div class="db-tabs" role="tablist">
    <button type="button" class="db-tab is-active" data-tab="schedule" role="tab" aria-selected="true">${zh ? '1. 排期测算' : '1. Schedule'}</button>
    <button type="button" class="db-tab" data-tab="qa" role="tab" aria-selected="false">${zh ? '2. 规则与成本' : '2. Checks & Cost'}</button>
    <button type="button" class="db-tab" data-tab="batch" role="tab" aria-selected="false">${zh ? '3. CSV 审核' : '3. CSV Audit'}</button>
    <button type="button" class="db-tab" data-tab="export" role="tab" aria-selected="false">${zh ? '4. 导出与分享' : '4. Export & Share'}</button>
  </div>

  <section class="db-panel is-active" id="panel-schedule">
    <div class="db-work-grid">
      <div class="db-card">
        <h2>${zh ? '订单与收费参数' : 'Order Parameters'}</h2>
        <div class="db-sim-presets">
          ${PRESETS.map((p) => `<button type="button" class="db-chip" data-studio-preset="${p.id}">${escapeHtml(zh ? p.labelZh : p.labelEn)}</button>`).join('')}
        </div>
        <div class="db-form-grid">
          <label class="db-field"><span>${zh ? '订单总额 (USD)' : 'Order Total (USD)'}</span><input id="f-total" type="number" min="10" step="50" value="2400"></label>
          <label class="db-field"><span>${zh ? '订金比例 (%)' : 'Deposit %'}</span><input id="f-pct" type="number" min="5" max="95" value="40"></label>
          <label class="db-field"><span>${zh ? '尾款期数 (0–6)' : 'Balance Stages (0–6)'}</span><input id="f-inst" type="number" min="0" max="6" value="2"></label>
          <label class="db-field"><span>${zh ? '每期间隔天数' : 'Interval (Days)'}</span><input id="f-interval" type="number" min="7" max="120" value="21"></label>
          <label class="db-field"><span>${zh ? '预计发货天数' : 'Fulfillment Day'}</span><input id="f-ship" type="number" min="0" max="365" value="45"></label>
          <label class="db-field"><span>${zh ? '手续费率 (%)' : 'Gateway Fee (%)'}</span><input id="f-fee-pct" type="number" min="0" max="10" step="0.1" value="2.9"></label>
          <label class="db-field"><span>${zh ? '单笔固定费 (USD)' : 'Fixed Fee (USD)'}</span><input id="f-fee-fix" type="number" min="0" max="5" step="0.05" value="0.30"></label>
          <label class="db-check-row"><input id="f-late" type="checkbox" checked><span>${zh ? '写明逾期暂停制作规则' : 'Late-payment pause policy'}</span></label>
          <label class="db-check-row"><input id="f-refund" type="checkbox" checked><span>${zh ? '写明取消与订金退款窗口' : 'Cancellation & refund window'}</span></label>
          <label class="db-check-row"><input id="f-notice" type="checkbox" checked><span>${zh ? '附带非信贷审批说明' : 'Non-lending boundary notice'}</span></label>
        </div>
      </div>
      <div class="db-card">
        <h2>${zh ? '分阶段回款与手续费明细' : 'Stage Cash Flow & Fee Drag'}</h2>
        <div class="db-kpi-row">
          <div class="db-kpi"><span>${zh ? '首笔订金' : 'Upfront Deposit'}</span><strong id="k-dep" class="is-teal">$0.00</strong></div>
          <div class="db-kpi"><span>${zh ? '扣费后净收' : 'Net Collected'}</span><strong id="k-net">$0.00</strong></div>
          <div class="db-kpi"><span>${zh ? '手续费及多笔增量' : 'Fees (+Extra)'}</span><strong id="k-fees">$0.00</strong></div>
          <div class="db-kpi"><span>${zh ? '发货后敞口' : 'Post-Ship Risk'}</span><strong id="k-exp">$0.00</strong></div>
        </div>
        <div id="studio-bar"></div>
        <div class="db-table-wrap">
          <table class="db-table">
            <thead><tr><th>${zh ? '阶段' : 'Stage'}</th><th class="num">${zh ? '节点' : 'Due'}</th><th class="num">${zh ? '应收' : 'Amount'}</th><th class="num">${zh ? '手续费' : 'Fee'}</th><th class="num">${zh ? '净额' : 'Net'}</th><th>${zh ? '发货状态' : 'Timing'}</th></tr></thead>
            <tbody id="schedule-rows"></tbody>
          </table>
        </div>
      </div>
    </div>
  </section>

  <section class="db-panel" id="panel-qa">
    <div class="db-card">
      <div class="db-sim-head"><h2>${zh ? 'DP01–DP10 排期规范检查' : 'DP01–DP10 Policy Checks'}</h2><strong id="qa-score" class="db-mono is-teal">10/10</strong></div>
      <ul class="db-qa-list" id="qa-list"></ul>
    </div>
    <div class="db-card">
      <h2>${zh ? '4×4 门店三年插件成本对比' : '4×4 Three-Year Plugin Cost Matrix'}</h2>
      <div class="db-table-wrap">
        <table class="db-table">
          <thead><tr><th>${zh ? '插件方案' : 'Plan'}</th><th class="num">1</th><th class="num">3</th><th class="num">5</th><th class="num">10</th></tr></thead>
          <tbody id="matrix-body"></tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="db-panel" id="panel-batch">
    <div class="db-card">
      <h2>${zh ? '本地订金台账 CSV 批量审核' : 'Local Deposit Ledger CSV Audit'}</h2>
      <p class="db-muted">${zh ? '文件仅在浏览器内存读取，绝不上传。免费版预览前 20 行，专业版（$19 一次买断）审核最多 5,000 行。' : 'Parsed strictly in browser RAM. Free previews 20 rows; Pro ($19 once) audits up to 5,000 rows.'}</p>
      <div class="db-actions">
        <label class="db-btn db-btn-ghost db-btn-sm">${zh ? '选择本地 CSV' : 'Upload Local CSV'}<input id="csv-file" type="file" accept=".csv,text/csv" hidden></label>
        <button type="button" class="db-btn db-btn-primary db-btn-sm" id="btn-dl-csv">${zh ? '导出安全 CSV' : 'Export Safe CSV'}</button>
      </div>
      <textarea id="csv-input" class="db-textarea" aria-label="Deposit ledger CSV"></textarea>
      <div id="csv-banner"></div>
      <div class="db-kpi-row" id="csv-summary"></div>
      <div class="db-table-wrap">
        <table class="db-table">
          <thead><tr><th>#</th><th>${zh ? '订单号' : 'Order ID'}</th><th class="num">${zh ? '总额' : 'Total'}</th><th class="num">${zh ? '订金' : 'Deposit'}</th><th class="num">${zh ? '尾款' : 'Balance'}</th><th>${zh ? '到期日' : 'Due'}</th><th>${zh ? '核查标记' : 'Flags'}</th></tr></thead>
          <tbody id="csv-rows"></tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="db-panel" id="panel-export">
    <div class="db-card">
      <div class="db-sim-head"><h2>${zh ? '零脚本客户付款说明表' : 'Zero-JS Customer Schedule Table'}</h2><span id="export-bytes" class="db-tag">0 B</span></div>
      <div id="export-gate"></div>
      <pre class="db-pre" id="export-html"></pre>
      <div class="db-actions">
        <button type="button" class="db-btn db-btn-primary" id="btn-copy-html">${zh ? '复制说明表 HTML' : 'Copy HTML Snippet'}</button>
        <button type="button" class="db-btn db-btn-ghost" id="btn-dl-json">${zh ? '下载 JSON 规格' : 'Download JSON'}</button>
      </div>
      <p class="db-status" id="export-msg" role="status" aria-live="polite"></p>
    </div>
    <div class="db-card">
      <h2>${zh ? '90 天可撤回脱敏简报链接' : '90-Day Revocable Redacted Brief'}</h2>
      <p class="db-muted">${zh ? '仅保存订金比例、期数、发货天数与检查得分，自动剔除买家邮箱与具体金额。' : 'Stores only percentages, stage count, ship window, and check score—emails and dollar totals are stripped.'}</p>
      <div class="db-actions">
        <input id="share-title" type="text" placeholder="${zh ? '简报标题（如 2027 Q1 定制排期）' : 'Brief title (e.g. Q1 Custom Sofa Plan)'}" style="flex:1;min-width:200px;padding:9px 12px;border:1px solid var(--border-strong);border-radius:7px;">
        <button type="button" class="db-btn db-btn-copper" id="btn-create-share">${zh ? '生成脱敏链接' : 'Create Share Link'}</button>
      </div>
      <div id="share-list"></div>
    </div>
  </section>
</div>`;
  return layout({ lang, title, desc, path: `${base}/app`, body, active: 'app', extraScript: '<script type="module" src="/src/studio.js"></script>' });
}

export function renderPricingPage({ lang }) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const m = buildCostMatrix();
  const title = zh ? '定价 — $19 一次买断 DepositBench Pro' : 'Pricing — $19 One-Time DepositBench Pro';
  const desc = zh ? '核心测算与 20 行预览永久免费。一次买断 $19（WELCOME25 折后 $14.25）解锁 5,000 行 CSV 审核、零脚本说明表、JSON 与 90 天脱敏简报。' : 'Free preview forever. Pay $19 once ($14.25 with WELCOME25) for 5,000-row CSV audits, zero-JS HTML tables, JSON specs, and 90-day redacted links.';
  const body = `
<div class="db-shell">
  <div class="db-page-head">
    <h1>${zh ? '清晰直白的一次买断定价' : 'Flat one-time pricing, zero store renewals'}</h1>
    <p>${zh ? '主流订金与分期插件每店每年 $59–$219。DepositBench 一次买断 $19，叠加优惠码 WELCOME25 折后仅 $14.25，不按店铺加价。' : 'Storefront deposit extensions charge $59–$219/yr per store. DepositBench is $19 once ($14.25 with WELCOME25) across unlimited local scenarios.'}</p>
  </div>
  <div class="db-price-grid">
    <div class="db-plan">
      <h2>${zh ? '免费版' : 'Starter'}</h2>
      <div class="db-price-num"><strong>$0</strong><span>${zh ? '永久免费 · 无需注册' : 'Forever free · No login'}</span></div>
      <ul>
        <li>${zh ? '完整订金比例与分期排期计算' : 'Full deposit & milestone schedule math'}</li>
        <li>${zh ? 'DP01–DP10 规则与三年插件成本矩阵' : 'DP01–DP10 checks & 3-yr cost matrix'}</li>
        <li>${zh ? '前 20 行本地 CSV 台账预览审核' : 'First 20 rows local CSV audit preview'}</li>
      </ul>
      <a class="db-btn db-btn-ghost" href="${base}/app">${zh ? '直接开始试用' : 'Open Free Workbench'}</a>
    </div>
    <div class="db-plan is-pro">
      <div class="db-sim-head"><h2>DepositBench Pro</h2><span class="db-tag db-tag-copper">WELCOME25 · 25% OFF</span></div>
      <div class="db-price-num"><s>$19</s><strong>$14.25</strong><span>${zh ? 'USD 一次买断（原价 $19）' : 'USD once ($19 reg.)'}</span></div>
      <ul>
        <li>${zh ? '5,000 行本地订金 CSV 审核与防公式注入导出' : '5,000-row CSV audit & formula-safe export'}</li>
        <li>${zh ? '不足 2 KB 零脚本客户付款说明表 HTML' : '<2 KB zero-JS customer schedule HTML table'}</li>
        <li>${zh ? '安全 JSON 排期规格与 90 天可撤回脱敏链接' : 'Safe JSON spec & 90-day revocable links'}</li>
      </ul>
      <button type="button" class="db-btn db-btn-primary" data-buy-pro>${zh ? '立即买断 Pro — $14.25' : 'Buy Pro — $14.25 once'}</button>
      <button type="button" class="db-btn db-btn-ghost db-btn-sm" data-google-signin>${zh ? '已购买？使用 Google 登录恢复' : 'Already own Pro? Sign in with Google'}</button>
    </div>
  </div>
  <div class="db-all-access">
    <span>${zh ? '需要多款商业工具？WindSeed 全站会员可一次性解锁 149 款网页工具。' : 'Need multiple tools? WindSeed All-Access unlocks the full suite of 149 web tools.'}</span>
    <a class="db-btn db-btn-ghost db-btn-sm" href="https://windseed.app/pricing?from=depositbench">${zh ? '了解全站会员 →' : 'Explore All-Access →'}</a>
  </div>
  <div class="db-table-wrap" style="max-width:860px;">
    <table class="db-table">
      <thead><tr><th>${zh ? '三年总支出对比' : '3-Year Total Cost'}</th>${m.stores.map((s) => `<th class="num">${s} ${zh ? '店' : (s === 1 ? 'store' : 'stores')}</th>`).join('')}</tr></thead>
      <tbody>${m.rows.map((r) => `<tr class="${r.key === 'depositbench' ? 'is-ours' : ''}"><td>${escapeHtml(zh ? r.nameZh : r.name)}</td>${r.totals.map((v) => `<td class="num">$${v.toLocaleString('en-US')}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>
  </div>
</div>`;
  return layout({ lang, title, desc, path: `${base}/pricing`, body, active: 'pricing', extraScript: '<script type="module" src="/src/login.js"></script>' });
}

export function renderGuidesIndex({ lang, guides }) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const title = zh ? '订金与分期回款实务指南 — DepositBench' : 'Order Deposit & Payment Plan Guides — DepositBench';
  const desc = zh ? '覆盖订金比例、多笔手续费损耗、插件三年成本、台账表格审核与退款条款边界的五篇中英双语长文。' : 'Five bilingual guides covering deposit ratios, gateway fee drag, plugin 3-year costs, CSV ledger audits, and refund policy boundaries.';
  const body = `<div class="db-shell"><div class="db-page-head"><h1>${zh ? '订金与分期回款指南' : 'Deposit & Payment Plan Guides'}</h1><p>${escapeHtml(desc)}</p></div><div class="db-guide-list">${guides.map((g) => `<a class="db-guide-link" href="${base}/guides/${g.slug}"><strong>${escapeHtml(zh ? g.titleZh : g.titleEn)}</strong><span>${escapeHtml(zh ? g.descZh : g.descEn)}</span></a>`).join('')}</div></div>`;
  return layout({ lang, title, desc, path: `${base}/guides`, body, active: 'guides' });
}

export function renderGuidePage({ lang, guide }) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const title = `${zh ? guide.titleZh : guide.titleEn} — DepositBench`;
  const desc = zh ? guide.descZh : guide.descEn;
  const faq = zh ? guide.faqZh : guide.faqEn;
  const jsonLd = `<script type="application/ld+json">${JSON.stringify([{ '@context': 'https://schema.org', '@type': 'Article', headline: zh ? guide.titleZh : guide.titleEn, description: desc, datePublished: '2026-12-27' }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }])}</script>`;
  const body = `<div class="db-shell"><div class="db-page-head"><a href="${base}/guides" class="db-muted">← ${zh ? '返回全部指南' : 'All guides'}</a><h1>${escapeHtml(zh ? guide.titleZh : guide.titleEn)}</h1><p>${escapeHtml(desc)}</p></div><article class="db-article"><div class="db-quick-answer"><strong>${zh ? '核心结论' : 'Quick Answer'}</strong><p>${escapeHtml(zh ? guide.quickAnswerZh : guide.quickAnswerEn)}</p></div>${zh ? guide.bodyZh : guide.bodyEn}<h2>${zh ? '常见问题' : 'Frequently Asked Questions'}</h2><div class="db-faq-list">${faq.map((f) => `<details><summary>${escapeHtml(f.q)}</summary><p>${escapeHtml(f.a)}</p></details>`).join('')}</div><div class="db-cta-row"><a class="db-btn db-btn-primary" href="${base}/app">${zh ? '打开免费工作台实算 →' : 'Try in Free Workbench →'}</a><a class="db-btn db-btn-ghost" href="${base}/pricing">${zh ? '一次买断 $19' : '$19 One-Time Pro'}</a></div></article></div>`;
  return layout({ lang, title, desc, path: `${base}/guides/${guide.slug}`, body, active: 'guides', extraHead: jsonLd });
}

export function renderLegalPage({ lang, kind }) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const isPriv = kind === 'privacy';
  const title = isPriv ? (zh ? '隐私说明 — DepositBench' : 'Privacy Policy — DepositBench') : (zh ? '服务条款 — DepositBench' : 'Terms of Service — DepositBench');
  const body = `<div class="db-shell"><div class="db-page-head"><h1>${isPriv ? (zh ? '隐私说明' : 'Privacy Policy') : (zh ? '服务条款' : 'Terms of Service')}</h1></div><article class="db-article">${isPriv
    ? `<p>${zh ? '所有订单金额、订金比例与上传的 CSV 台账仅在您的浏览器本地内存解析，不会上传到 DepositBench 服务器。' : 'All order totals, deposit ratios, and uploaded CSV ledgers stay inside browser memory and are never uploaded to DepositBench servers.'}</p><p>${zh ? '仅当您主动创建 90 天脱敏简报链接时，系统才会将不含客户邮箱与具体金额的摘要存入 Cloudflare D1；您随时可在工作台撤回。' : 'Only when you create a 90-day redacted share link is a summary (with emails and raw dollar amounts stripped) saved in Cloudflare D1; you may revoke it anytime.'}</p>`
    : `<p>${zh ? 'DepositBench Pro 为 $19 一次买断（优惠码 WELCOME25 折后 $14.25），通过 Dodo Payments 结算并支持 14 天无理由退款。' : 'DepositBench Pro is a $19 one-time lifetime purchase ($14.25 with WELCOME25), processed via Dodo Payments with a 14-day refund policy.'}</p><p>${escapeHtml(zh ? SITE.disclaimerZh : SITE.disclaimerEn)}</p>`}</article></div>`;
  return layout({ lang, title, desc: title, path: `${base}/${kind}`, body });
}

export function renderSharePage({ lang }) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const title = zh ? '只读订金排期简报 — DepositBench' : 'Redacted Deposit Brief — DepositBench';
  const body = `<div class="db-shell"><div class="db-page-head"><h1>${zh ? '只读订金排期简报' : 'Read-Only Deposit Schedule Brief'}</h1><p>${zh ? '本页面已剔除客户邮箱与具体金额，仅展示排期比例与规范检查得分。' : 'Customer emails and raw dollar totals are stripped from this shared brief.'}</p></div><article class="db-article" id="share-view"><p>${zh ? '正在读取简报…' : 'Loading brief…'}</p></article></div>`;
  const script = `<script type="module">const t=new URLSearchParams(location.search).get('t')||'';const el=document.getElementById('share-view');if(!t){el.textContent='Invalid link';}else{fetch('/api/shares/view?t='+encodeURIComponent(t)).then(r=>r.ok?r.json():null).then(d=>{if(!d?.ok){el.textContent=${JSON.stringify(zh ? '链接已过期或被撤回。' : 'This brief link is expired or revoked.')};return;}const p=d.payload||{};el.innerHTML='<h2>'+d.title.replace(/</g,'&lt;')+'</h2><p>Deposit: '+p.depositPct+'% · Stages: '+p.installments+' · Interval: '+p.intervalDays+'d · Ship: Day '+p.shipDay+' · Checks: '+p.passed+'/'+p.total+' ('+p.scorePct+'%)</p><p class="db-muted">${escapeHtml(zh ? SITE.disclaimerZh : SITE.disclaimerEn)}</p>';});}</script>`;
  return layout({ lang, title, desc: title, path: `${base}/share`, body, extraScript: script });
}
