/**
 * DepositBench 四页签工作室：排期测算、DP01–DP10 检查与成本矩阵、5,000 行 CSV 审核、导出与 90 天脱敏简报。
 */
import {
  MAX_CSV_FREE,
  MAX_CSV_PRO,
  auditDepositCsv,
  buildCostMatrix,
  buildPaymentSchedule,
  buildScheduleHtml,
  buildScheduleJson,
  escapeHtml,
  runDepositChecks,
} from './calculations.js';
import { PRESETS, SAMPLE_CSV } from './presets.js';
import { fetchAccountState, redirectToGoogleLogin, startCheckout } from './login.js';

const isZh = typeof document !== 'undefined' && document.documentElement.lang.startsWith('zh');
const state = {
  cfg: { ...PRESETS[0] },
  csvText: SAMPLE_CSV,
  account: { signedIn: false, pro: false, user: null, token: '' },
};

function downloadFile(name, content, type) {
  const blob = new Blob([content], { type });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}

function money(v) {
  return `$${Number(v || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function readForm() {
  state.cfg.orderTotal = Number(document.getElementById('f-total')?.value) || 2400;
  state.cfg.depositPct = Number(document.getElementById('f-pct')?.value) || 40;
  state.cfg.installments = Number(document.getElementById('f-inst')?.value) || 0;
  state.cfg.intervalDays = Number(document.getElementById('f-interval')?.value) || 21;
  state.cfg.shipDay = Number(document.getElementById('f-ship')?.value) || 45;
  state.cfg.feePct = Number(document.getElementById('f-fee-pct')?.value) ?? 2.9;
  state.cfg.feeFixed = Number(document.getElementById('f-fee-fix')?.value) ?? 0.3;
  state.cfg.hasLatePolicy = Boolean(document.getElementById('f-late')?.checked);
  state.cfg.hasRefundRule = Boolean(document.getElementById('f-refund')?.checked);
  state.cfg.hasBoundaryNotice = Boolean(document.getElementById('f-notice')?.checked);
}

function renderSchedule() {
  const s = buildPaymentSchedule(state.cfg);
  document.getElementById('k-dep').textContent = money(s.depositAmt);
  document.getElementById('k-net').textContent = money(s.netCollected);
  document.getElementById('k-fees').textContent = `${money(s.totalFees)} (+${s.extraFeeDrag.toFixed(2)})`;
  document.getElementById('k-exp').textContent = money(s.exposedAfterShip);
  document.getElementById('k-exp').className = s.exposedAfterShip > 0 ? 'is-copper' : 'is-teal';

  const tbody = document.getElementById('schedule-rows');
  tbody.innerHTML = s.stages.map((r) => `
    <tr>
      <td>${escapeHtml(isZh ? r.labelZh : r.labelEn)}</td>
      <td class="num">${isZh ? `第 ${r.dayOffset} 天` : `Day ${r.dayOffset}`}</td>
      <td class="num">${money(r.amount)}</td>
      <td class="num">${money(r.fee)}</td>
      <td class="num">${money(r.net)}</td>
      <td><span class="db-qa-pill ${r.beforeShip ? 'is-ok' : 'is-warn'}">${r.beforeShip ? (isZh ? '发货前' : 'Pre-ship') : (isZh ? '发货后敞口' : 'Post-ship risk')}</span></td>
    </tr>`).join('');

  const wDep = Math.max(4, Math.round((s.depositAmt / s.orderTotal) * 100));
  const wExp = Math.round((s.exposedAfterShip / s.orderTotal) * 100);
  const wBal = Math.max(0, 100 - wDep - wExp);
  document.getElementById('studio-bar').innerHTML = `<svg viewBox="0 0 100 12" preserveAspectRatio="none" style="width:100%;height:24px;border-radius:6px;display:block"><rect x="0" y="0" width="${wDep}" height="12" fill="#0d4f4f"/><rect x="${wDep}" y="0" width="${wBal}" height="12" fill="#3a8080"/><rect x="${wDep + wBal}" y="0" width="${wExp}" height="12" fill="#b4532a"/></svg>`;
}

function renderChecksAndMatrix() {
  const r = runDepositChecks(state.cfg);
  document.getElementById('qa-score').textContent = `${r.passed}/${r.total} (${r.scorePct}%)`;
  document.getElementById('qa-list').innerHTML = r.checks.map((c) => `
    <li class="db-qa-item">
      <span><strong class="db-mono">${c.id}</strong> · ${escapeHtml(isZh ? c.zh : c.en)}</span>
      <span class="db-qa-pill ${c.ok ? 'is-ok' : 'is-warn'}">${c.ok ? (isZh ? '通过' : 'Pass') : (isZh ? '待补充' : 'Review')}</span>
    </li>`).join('');

  const m = buildCostMatrix();
  document.getElementById('matrix-body').innerHTML = m.rows.map((row) => `
    <tr class="${row.key === 'depositbench' ? 'is-ours' : ''}">
      <td>${escapeHtml(isZh ? row.nameZh : row.name)}</td>
      ${row.totals.map((v) => `<td class="num">$${v.toLocaleString('en-US')}</td>`).join('')}
    </tr>`).join('');
}

function renderCsv() {
  const maxRows = state.account.pro ? MAX_CSV_PRO : MAX_CSV_FREE;
  const audit = auditDepositCsv(state.csvText, maxRows);
  document.getElementById('csv-summary').innerHTML = `
    <div class="db-kpi"><span>${isZh ? '已审行数' : 'Rows Checked'}</span><strong>${audit.inspected}/${audit.totalDataRows}</strong></div>
    <div class="db-kpi"><span>${isZh ? '存在异常行' : 'Flagged Rows'}</span><strong class="${audit.issueCount ? 'is-copper' : 'is-teal'}">${audit.issueCount}</strong></div>
    <div class="db-kpi"><span>${isZh ? '待收尾款' : 'Open Balance'}</span><strong>${money(audit.balanceTotal)}</strong></div>
    <div class="db-kpi"><span>${isZh ? '已逾期金额' : 'Overdue'}</span><strong class="${audit.overdueTotal ? 'is-copper' : 'is-teal'}">${money(audit.overdueTotal)}</strong></div>`;

  const banner = document.getElementById('csv-banner');
  if (audit.truncated) {
    banner.innerHTML = `<div class="db-notice"><span>${isZh ? `免费版最多审核 ${MAX_CSV_FREE} 行，当前共 ${audit.totalDataRows} 行。升级 $19 一次买断解锁 5,000 行。` : `Free plan previews ${MAX_CSV_FREE} rows (${audit.totalDataRows} found). Unlock 5,000 rows for $19 once.`}</span><button type="button" class="db-btn db-btn-sm db-btn-copper" data-inline-buy>${isZh ? '升级 $19' : 'Upgrade $19'}</button></div>`;
    banner.querySelector('[data-inline-buy]')?.addEventListener('click', (e) => startCheckout(e.currentTarget));
  } else {
    banner.innerHTML = '';
  }

  document.getElementById('csv-rows').innerHTML = audit.rows.slice(0, 60).map((r) => `
    <tr>
      <td class="db-mono">${r.rowNum}</td>
      <td class="db-mono">${escapeHtml(r.orderId)}</td>
      <td class="num">${Number.isFinite(r.total) ? money(r.total) : '—'}</td>
      <td class="num">${Number.isFinite(r.dep) ? money(r.dep) : '—'}</td>
      <td class="num">${Number.isFinite(r.bal) ? money(r.bal) : '—'}</td>
      <td class="db-mono">${escapeHtml(r.due || '—')}</td>
      <td>${r.flags.length ? r.flags.map((f) => `<span class="db-flag">${escapeHtml(f)}</span>`).join('') : `<span class="db-qa-pill is-ok">${isZh ? '正常' : 'OK'}</span>`}</td>
    </tr>`).join('');
  return audit;
}

function renderExports() {
  const html = buildScheduleHtml(state.cfg, isZh ? 'zh' : 'en');
  document.getElementById('export-bytes').textContent = `${new TextEncoder().encode(html).length} B`;
  document.getElementById('export-html').textContent = html;
  const gate = document.getElementById('export-gate');
  if (state.account.pro) {
    gate.innerHTML = `<div class="db-notice db-notice-ok"><span>${isZh ? '已解锁专业版：全部导出与 90 天脱敏简报已可用。' : 'Pro active: all exports and 90-day redacted share links unlocked.'}</span></div>`;
  } else {
    gate.innerHTML = `<div class="db-notice"><span>${isZh ? '免费预览全部算结果；正式无脚本表、JSON、清洗 CSV 与 90 天脱敏链接需 $19 一次买断（优惠码 WELCOME25 实付 $14.25）。' : 'All previews are free. Formal snippet, JSON, sanitized CSV, and 90-day links unlock for $19 once ($14.25 w/ WELCOME25).'}</span><button type="button" class="db-btn db-btn-sm db-btn-copper" id="exp-buy">${isZh ? '立即买断 $19' : 'Buy Pro — $19'}</button></div>`;
    document.getElementById('exp-buy')?.addEventListener('click', (e) => startCheckout(e.currentTarget));
  }
}

async function loadShares() {
  const listEl = document.getElementById('share-list');
  if (!state.account.signedIn) { listEl.innerHTML = `<p class="db-muted">${isZh ? '登录后可管理已创建的 90 天只读简报链接。' : 'Sign in with Google to view or revoke your 90-day share links.'}</p>`; return; }
  const res = await fetch('/api/shares', { headers: { Authorization: `Bearer ${state.account.token}` } });
  const data = await res.json().catch(() => ({ shares: [] }));
  const rows = data.shares || [];
  if (!rows.length) { listEl.innerHTML = `<p class="db-muted">${isZh ? '暂无已分享的简报。' : 'No share links created yet.'}</p>`; return; }
  listEl.innerHTML = rows.map((s) => `
    <div class="db-share-item">
      <span><strong>${escapeHtml(s.title)}</strong> · ${escapeHtml(s.team_label)} ${s.revoked_at ? `(${isZh ? '已撤回' : 'Revoked'})` : ''}</span>
      ${s.revoked_at ? '' : `<button type="button" class="db-btn db-btn-sm db-btn-ghost" data-revoke="${escapeHtml(s.id)}">${isZh ? '撤回' : 'Revoke'}</button>`}
    </div>`).join('');
  listEl.querySelectorAll('[data-revoke]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      await fetch('/api/shares/revoke', {
        method: 'POST',
        headers: { Authorization: `Bearer ${state.account.token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: btn.dataset.revoke }),
      });
      loadShares();
    });
  });
}

function renderAll() {
  renderSchedule();
  renderChecksAndMatrix();
  renderCsv();
  renderExports();
}

function renderAccount() {
  const bar = document.getElementById('acct-bar');
  if (!bar) return;
  if (state.account.signedIn) {
    bar.innerHTML = `<span class="db-muted">${escapeHtml(state.account.user?.email || 'Signed in')}</span>${state.account.pro ? `<span class="db-qa-pill is-ok">Pro</span>` : `<button type="button" class="db-btn db-btn-sm db-btn-copper" id="top-buy">${isZh ? '升级 $19' : 'Upgrade $19'}</button>`}`;
    document.getElementById('top-buy')?.addEventListener('click', (e) => startCheckout(e.currentTarget));
  } else {
    bar.innerHTML = `<button type="button" class="db-btn db-btn-sm db-btn-ghost" id="top-login">${isZh ? 'Google 登录' : 'Google Sign-In'}</button><button type="button" class="db-btn db-btn-sm db-btn-primary" id="top-buy">${isZh ? '买断 $19' : 'Buy Pro $19'}</button>`;
    document.getElementById('top-login')?.addEventListener('click', () => redirectToGoogleLogin(isZh ? '/zh/app' : '/app'));
    document.getElementById('top-buy')?.addEventListener('click', (e) => startCheckout(e.currentTarget));
  }
}

function wireStudio() {
  const tabs = document.querySelectorAll('.db-tab');
  const panels = document.querySelectorAll('.db-panel');
  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabs.forEach((t) => { t.classList.toggle('is-active', t === btn); t.setAttribute('aria-selected', String(t === btn)); });
      panels.forEach((p) => p.classList.toggle('is-active', p.id === `panel-${target}`));
    });
  });

  document.querySelectorAll('[data-studio-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = PRESETS.find((x) => x.id === btn.dataset.studioPreset);
      if (!p) return;
      state.cfg = { ...p };
      document.getElementById('f-total').value = p.orderTotal;
      document.getElementById('f-pct').value = p.depositPct;
      document.getElementById('f-inst').value = p.installments;
      document.getElementById('f-interval').value = p.intervalDays;
      document.getElementById('f-ship').value = p.shipDay;
      document.getElementById('f-fee-pct').value = p.feePct;
      document.getElementById('f-fee-fix').value = p.feeFixed;
      document.getElementById('f-late').checked = p.hasLatePolicy;
      document.getElementById('f-refund').checked = p.hasRefundRule;
      document.getElementById('f-notice').checked = p.hasBoundaryNotice;
      renderAll();
    });
  });

  ['f-total', 'f-pct', 'f-inst', 'f-interval', 'f-ship', 'f-fee-pct', 'f-fee-fix', 'f-late', 'f-refund', 'f-notice'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', () => { readForm(); renderAll(); });
    document.getElementById(id)?.addEventListener('change', () => { readForm(); renderAll(); });
  });

  const csvEl = document.getElementById('csv-input');
  if (csvEl) {
    csvEl.value = state.csvText;
    csvEl.addEventListener('input', () => { state.csvText = csvEl.value; renderCsv(); });
  }
  document.getElementById('csv-file')?.addEventListener('change', async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    state.csvText = await f.text();
    csvEl.value = state.csvText;
    renderCsv();
  });

  const msg = (t) => { const el = document.getElementById('export-msg'); if (el) el.textContent = t; };
  document.getElementById('btn-dl-csv')?.addEventListener('click', (e) => {
    if (!state.account.pro) { startCheckout(e.currentTarget); return; }
    const audit = renderCsv();
    downloadFile('depositbench-audited.csv', audit.sanitizedCsv, 'text/csv;charset=utf-8');
    msg(isZh ? '已导出安全 CSV。' : 'Sanitized CSV exported.');
  });
  document.getElementById('btn-dl-json')?.addEventListener('click', (e) => {
    if (!state.account.pro) { startCheckout(e.currentTarget); return; }
    downloadFile('depositbench-schedule.json', buildScheduleJson(state.cfg, renderCsv()), 'application/json;charset=utf-8');
    msg(isZh ? '已导出 JSON 规格。' : 'JSON spec exported.');
  });
  document.getElementById('btn-copy-html')?.addEventListener('click', async (e) => {
    if (!state.account.pro) { startCheckout(e.currentTarget); return; }
    await navigator.clipboard.writeText(buildScheduleHtml(state.cfg, isZh ? 'zh' : 'en'));
    msg(isZh ? '已复制零脚本说明表 HTML。' : 'Copied zero-JS HTML table.');
  });
  document.getElementById('btn-create-share')?.addEventListener('click', async (e) => {
    if (!state.account.signedIn) { redirectToGoogleLogin(isZh ? '/zh/app' : '/app'); return; }
    if (!state.account.pro) { startCheckout(e.currentTarget); return; }
    const r = runDepositChecks(state.cfg);
    const title = document.getElementById('share-title')?.value.trim() || 'Deposit Schedule Brief';
    const res = await fetch('/api/shares', {
      method: 'POST',
      headers: { Authorization: `Bearer ${state.account.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        teamLabel: 'Store Ops',
        payload: {
          depositPct: state.cfg.depositPct,
          installments: state.cfg.installments,
          intervalDays: state.cfg.intervalDays,
          shipDay: state.cfg.shipDay,
          scorePct: r.scorePct,
          passed: r.passed,
          total: r.total,
        },
      }),
    });
    const data = await res.json().catch(() => null);
    if (res.ok && data?.shareUrl) {
      msg(isZh ? `已生成 90 天脱敏链接：${data.shareUrl}` : `Created 90-day redacted link: ${data.shareUrl}`);
      loadShares();
    } else {
      msg(isZh ? '生成失败，请稍后重试。' : 'Could not create link.');
    }
  });
}

async function init() {
  if (!document.getElementById('panel-schedule')) return;
  wireStudio();
  renderAll();
  state.account = await fetchAccountState();
  renderAccount();
  renderCsv();
  renderExports();
  loadShares();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
}
