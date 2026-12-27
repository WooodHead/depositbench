/**
 * DepositBench 核心纯函数：订金与分期排期、手续费损耗对比、DP01–DP10 检查、
 * 4×4 门店三年成本矩阵、5,000 行订金台账 CSV 审核与零脚本说明表导出。
 */
export const MAX_CSV_FREE = 20;
export const MAX_CSV_PRO = 5000;

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function neutralizeCsvCell(val) {
  const s = String(val ?? '');
  return /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
}

export function round2(n) {
  return Math.round((Number(n) + Number.EPSILON) * 100) / 100;
}

/**
 * 生成订金与分期回款排期，并计算多笔扣费对比一次性收款的手续费差额。
 */
export function buildPaymentSchedule(input = {}) {
  const orderTotal = Math.max(10, Number(input.orderTotal) || 2400);
  const depositPct = Math.min(95, Math.max(5, Number(input.depositPct) || 40));
  const installments = Math.min(6, Math.max(0, Math.round(Number(input.installments) || 0)));
  const intervalDays = Math.min(120, Math.max(7, Math.round(Number(input.intervalDays) || 30)));
  const shipDay = Math.max(0, Math.round(Number(input.shipDay) || 45));
  const feePct = Math.min(10, Math.max(0, input.feePct === undefined || input.feePct === '' ? 2.9 : Number(input.feePct)));
  const feeFixed = Math.min(5, Math.max(0, input.feeFixed === undefined || input.feeFixed === '' ? 0.3 : Number(input.feeFixed)));

  const depositAmt = round2(orderTotal * (depositPct / 100));
  const remaining = round2(orderTotal - depositAmt);
  const stages = [];

  const depFee = round2(depositAmt * (feePct / 100) + feeFixed);
  stages.push({
    stage: 1,
    labelEn: 'Order Deposit',
    labelZh: '下单订金',
    dayOffset: 0,
    amount: depositAmt,
    fee: depFee,
    net: round2(depositAmt - depFee),
    beforeShip: true,
  });

  if (installments > 0 && remaining > 0) {
    const baseAmt = round2(remaining / installments);
    let allocated = 0;
    for (let i = 1; i <= installments; i++) {
      const amt = i === installments ? round2(remaining - allocated) : baseAmt;
      allocated = round2(allocated + amt);
      const day = i * intervalDays;
      const fee = round2(amt * (feePct / 100) + feeFixed);
      stages.push({
        stage: i + 1,
        labelEn: i === installments ? 'Final Balance' : `Milestone ${i}`,
        labelZh: i === installments ? '尾款结清' : `第 ${i} 期付款`,
        dayOffset: day,
        amount: amt,
        fee,
        net: round2(amt - fee),
        beforeShip: day <= shipDay,
      });
    }
  }

  const totalFees = round2(stages.reduce((s, r) => s + r.fee, 0));
  const singleFee = round2(orderTotal * (feePct / 100) + feeFixed);
  const extraFeeDrag = round2(Math.max(0, totalFees - singleFee));
  const netCollected = round2(orderTotal - totalFees);
  const lastDueDay = stages[stages.length - 1].dayOffset;
  const exposedAfterShip = round2(stages.filter((r) => !r.beforeShip).reduce((s, r) => s + r.amount, 0));
  const feePctEffective = round2((totalFees / orderTotal) * 100);

  return {
    orderTotal,
    depositPct,
    installments,
    intervalDays,
    shipDay,
    feePct,
    feeFixed,
    depositAmt,
    remaining,
    stages,
    totalFees,
    singleFee,
    extraFeeDrag,
    netCollected,
    lastDueDay,
    exposedAfterShip,
    feePctEffective,
  };
}

/**
 * DP01–DP10 十项订金与回款规则自检。
 */
export function runDepositChecks(cfg = {}) {
  const s = buildPaymentSchedule(cfg);
  const hasLatePolicy = Boolean(cfg.hasLatePolicy);
  const hasRefundRule = Boolean(cfg.hasRefundRule);
  const hasBoundaryNotice = Boolean(cfg.hasBoundaryNotice ?? true);
  const feeDragLimitPct = 4.5;

  const checks = [
    { id: 'DP01', ok: s.depositPct >= 15, en: 'Deposit floor ≥ 15% to offset upfront material risk', zh: '首笔订金 ≥ 15%，覆盖前期备料与取消风险' },
    { id: 'DP02', ok: s.depositPct <= 80, en: 'Deposit cap ≤ 80% for balanced buyer conversion', zh: '首笔订金 ≤ 80%，兼顾高客单下单转化' },
    { id: 'DP03', ok: s.installments >= 1 && s.installments <= 6, en: 'Scheduled balance uses 1–6 clear stages', zh: '尾款拆分在 1–6 期以内，账目清晰' },
    { id: 'DP04', ok: s.intervalDays <= 90, en: 'Interval between payments ≤ 90 days', zh: '每期收款间隔不超过 90 天' },
    { id: 'DP05', ok: s.exposedAfterShip === 0, en: 'Full balance settles before fulfillment day', zh: '全部尾款在发货前结清，避免货款敞口' },
    { id: 'DP06', ok: s.feePctEffective <= feeDragLimitPct, en: `Effective gateway fee ≤ ${feeDragLimitPct}%`, zh: `综合收单手续费率 ≤ ${feeDragLimitPct}%` },
    { id: 'DP07', ok: hasLatePolicy, en: 'Late-payment pause & reminder policy documented', zh: '已写明逾期提醒与暂停制作规则' },
    { id: 'DP08', ok: hasRefundRule, en: 'Cancellation / non-refundable deposit window stated', zh: '已写明取消订单与订金退还期限' },
    { id: 'DP09', ok: s.lastDueDay <= Math.max(s.shipDay + 30, 180), en: 'Final payoff horizon stays within 180 days', zh: '总回款周期控制在合理期限内' },
    { id: 'DP10', ok: hasBoundaryNotice, en: 'Non-lending / planning estimate notice attached', zh: '已附加非信贷审批与估算参考声明' },
  ];
  const passed = checks.filter((c) => c.ok).length;
  return { checks, passed, total: checks.length, scorePct: Math.round((passed / checks.length) * 100), schedule: s };
}

/**
 * 4×4 门店三年插件成本对比矩阵（1、3、5、10 家门店）。
 */
export function buildCostMatrix() {
  const stores = [1, 3, 5, 10];
  const plans = [
    { key: 'woo-deposits', name: 'WooCommerce Deposits ($219/yr)', nameZh: 'WooCommerce Deposits（$219/年/店）', calc: (s) => 219 * s * 3 },
    { key: 'flexi-deposits', name: 'Flexi Deposits ($119/yr)', nameZh: 'Flexi Deposits（$119/年/店）', calc: (s) => 119 * s * 3 },
    { key: 'ultimate-plans', name: 'Ultimate Payment Plans ($59/yr)', nameZh: 'Ultimate Payment Plans（$59/年/店）', calc: (s) => 59 * s * 3 },
    { key: 'depositbench', name: 'DepositBench ($19 once)', nameZh: 'DepositBench（$19 一次买断）', calc: () => 19 },
  ];
  return {
    stores,
    rows: plans.map((p) => ({ key: p.key, name: p.name, nameZh: p.nameZh, totals: stores.map((s) => p.calc(s)) })),
  };
}

function parseCsvLine(line) {
  const out = [];
  let cur = '';
  let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQ && line[i + 1] === '"') { cur += '"'; i++; }
      else inQ = !inQ;
    } else if (ch === ',' && !inQ) {
      out.push(cur.trim()); cur = '';
    } else cur += ch;
  }
  out.push(cur.trim());
  return out;
}

/**
 * 本地解析并审核最多 5,000 行订金订单台账 CSV。
 */
export function auditDepositCsv(csvText, maxRows = MAX_CSV_FREE, refDateStr = '2026-12-27') {
  const lines = String(csvText || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n').filter((l) => l.trim().length > 0);
  if (lines.length < 2) return { headers: [], rows: [], totalDataRows: 0, inspected: 0, truncated: false, issueCount: 0, sanitizedCsv: '' };

  const headers = parseCsvLine(lines[0]).map((h) => h.toLowerCase().trim());
  const idx = (names) => {
    for (const n of names) {
      const exact = headers.findIndex((h) => h === n);
      if (exact >= 0) return exact;
    }
    return headers.findIndex((h) => names.some((n) => h.includes(n)));
  };
  const cOrder = idx(['order_id', 'order', 'id']);
  const cEmail = idx(['customer_email', 'email']);
  const cTotal = idx(['order_total', 'total']);
  const cDep = idx(['deposit_paid', 'deposit']);
  const cBal = idx(['balance_due', 'balance']);
  const cDue = idx(['due_date', 'due']);
  const cStatus = idx(['status', 'state']);

  const totalDataRows = lines.length - 1;
  const limit = Math.min(maxRows, totalDataRows);
  const seenOrders = new Set();
  const refMs = Date.parse(refDateStr) || Date.now();
  const rows = [];
  let issueCount = 0;
  let overdueTotal = 0;
  let balanceTotal = 0;

  for (let i = 1; i <= limit; i++) {
    const cols = parseCsvLine(lines[i]);
    const orderId = cOrder >= 0 ? cols[cOrder] || '' : '';
    const email = cEmail >= 0 ? cols[cEmail] || '' : '';
    const total = Number(String(cTotal >= 0 ? cols[cTotal] : '').replace(/[$,]/g, ''));
    const dep = Number(String(cDep >= 0 ? cols[cDep] : '').replace(/[$,]/g, ''));
    const bal = Number(String(cBal >= 0 ? cols[cBal] : '').replace(/[$,]/g, ''));
    const due = cDue >= 0 ? cols[cDue] || '' : '';
    const status = (cStatus >= 0 ? cols[cStatus] || '' : '').toLowerCase();
    const flags = [];

    if (!orderId) flags.push('MISSING_ORDER_ID');
    else if (seenOrders.has(orderId)) flags.push('DUPLICATE_ORDER');
    seenOrders.add(orderId);

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) flags.push('INVALID_EMAIL');
    if (!Number.isFinite(total) || total <= 0) flags.push('INVALID_TOTAL');
    else {
      const pct = (dep / total) * 100;
      if (!Number.isFinite(dep) || pct < 10) flags.push('LOW_DEPOSIT');
      if (pct > 80 && status !== 'paid') flags.push('HIGH_DEPOSIT');
      if (Number.isFinite(dep) && Number.isFinite(bal) && Math.abs(dep + bal - total) > 0.05) flags.push('BALANCE_MISMATCH');
    }
    if (Number.isFinite(bal) && bal > 0 && status !== 'paid') balanceTotal = round2(balanceTotal + bal);
    const dueMs = Date.parse(due);
    if (!due || Number.isNaN(dueMs)) flags.push('MISSING_DUE_DATE');
    else if (dueMs < refMs && status !== 'paid' && status !== 'refunded' && bal > 0) {
      flags.push('OVERDUE_BALANCE');
      overdueTotal = round2(overdueTotal + bal);
    }
    if (!status) flags.push('MISSING_STATUS');

    if (flags.length) issueCount++;
    rows.push({ rowNum: i, orderId, email, total, dep, bal, due, status, flags });
  }

  const outLines = [['row_num', 'order_id', 'customer_email', 'order_total', 'deposit_paid', 'balance_due', 'due_date', 'status', 'flags'].join(',')];
  for (const r of rows) {
    const cells = [r.rowNum, r.orderId, r.email, Number.isFinite(r.total) ? r.total.toFixed(2) : '', Number.isFinite(r.dep) ? r.dep.toFixed(2) : '', Number.isFinite(r.bal) ? r.bal.toFixed(2) : '', r.due, r.status, r.flags.join('|')];
    outLines.push(cells.map((v) => `"${neutralizeCsvCell(v).replace(/"/g, '""')}"`).join(','));
  }

  return {
    headers,
    rows,
    totalDataRows,
    inspected: limit,
    truncated: totalDataRows > limit,
    issueCount,
    overdueTotal,
    balanceTotal,
    sanitizedCsv: '\uFEFF' + outLines.join('\n'),
  };
}

/**
 * 导出不足 2 KB 的零脚本客户付款排期说明表 HTML 片段。
 */
export function buildScheduleHtml(cfg = {}, lang = 'en') {
  const s = buildPaymentSchedule(cfg);
  const zh = lang === 'zh';
  const rows = s.stages
    .map((r) => `<tr><td style="padding:6px 8px;border-bottom:1px solid #d5dfe0">${escapeHtml(zh ? r.labelZh : r.labelEn)}</td><td style="padding:6px 8px;border-bottom:1px solid #d5dfe0">${zh ? `第 ${r.dayOffset} 天` : `Day ${r.dayOffset}`}</td><td style="padding:6px 8px;border-bottom:1px solid #d5dfe0;text-align:right">$${r.amount.toFixed(2)}</td></tr>`)
    .join('');
  const title = zh ? '付款排期说明' : 'Payment Schedule';
  const note = zh ? '仅供参考，不含任何信贷审批或融资承诺。' : 'Indicative schedule only. Not a loan or credit offer.';
  return `<section style="font:14px/1.45 sans-serif;color:#152028;border:1px solid #d5dfe0;border-radius:8px;padding:12px;max-width:440px"><strong style="display:block;margin-bottom:6px;color:#0d4f4f">${title} · $${s.orderTotal.toFixed(2)}</strong><table style="width:100%;border-collapse:collapse">${rows}</table><p style="margin:8px 0 0;font-size:12px;color:#4a5c66">${note}</p></section>`;
}

export function buildScheduleJson(cfg = {}, auditSummary = null) {
  const s = buildPaymentSchedule(cfg);
  return JSON.stringify({
    tool: 'DepositBench',
    generatedAt: '2026-12-27',
    notice: 'Indicative planning estimates only. Not financial, lending, tax, or legal advice.',
    schedule: s,
    auditSummary: auditSummary ? {
      totalDataRows: auditSummary.totalDataRows,
      inspected: auditSummary.inspected,
      issueCount: auditSummary.issueCount,
      overdueTotal: auditSummary.overdueTotal,
    } : null,
  }, null, 2);
}
