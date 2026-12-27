/**
 * DepositBench 首页内嵌实时测算板交互（预设切换、订金滑块、SVG 现金流分布条）。
 */
import { buildPaymentSchedule } from './calculations.js';
import { PRESETS } from './presets.js';

function initHeroSim() {
  const root = document.getElementById('db-hero-sim');
  if (!root) return;
  const isZh = document.documentElement.lang.startsWith('zh');
  const inpTotal = document.getElementById('sim-total');
  const inpPct = document.getElementById('sim-pct');
  const inpCount = document.getElementById('sim-count');
  const inpShip = document.getElementById('sim-ship');
  const outDep = document.getElementById('sim-out-dep');
  const outFees = document.getElementById('sim-out-fees');
  const outExp = document.getElementById('sim-out-exp');
  const outBar = document.getElementById('sim-bar');
  const pctLbl = document.getElementById('sim-pct-lbl');

  function render() {
    const cfg = {
      orderTotal: Number(inpTotal.value) || 2400,
      depositPct: Number(inpPct.value) || 40,
      installments: Number(inpCount.value) || 2,
      intervalDays: 21,
      shipDay: Number(inpShip.value) || 45,
      feePct: 2.9,
      feeFixed: 0.3,
    };
    const s = buildPaymentSchedule(cfg);
    if (pctLbl) pctLbl.textContent = `${s.depositPct}%`;
    outDep.textContent = `$${s.depositAmt.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    outFees.textContent = `$${s.totalFees.toFixed(2)}`;
    outExp.textContent = `$${s.exposedAfterShip.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
    outExp.className = s.exposedAfterShip > 0 ? 'is-copper' : 'is-teal';

    const wDep = Math.max(4, Math.round((s.depositAmt / s.orderTotal) * 100));
    const wExp = Math.round((s.exposedAfterShip / s.orderTotal) * 100);
    const wBal = Math.max(0, 100 - wDep - wExp);
    outBar.innerHTML = `<svg viewBox="0 0 100 10" preserveAspectRatio="none" role="img" aria-label="${isZh ? '订金与尾款构成条' : 'Deposit and balance breakdown'}"><rect x="0" y="0" width="${wDep}" height="10" fill="#0d4f4f"/><rect x="${wDep}" y="0" width="${wBal}" height="10" fill="#3a8080"/><rect x="${wDep + wBal}" y="0" width="${wExp}" height="10" fill="#b4532a"/></svg>`;
  }

  root.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = PRESETS.find((x) => x.id === btn.dataset.preset);
      if (!p) return;
      root.querySelectorAll('[data-preset]').forEach((b) => b.classList.toggle('is-on', b === btn));
      inpTotal.value = p.orderTotal;
      inpPct.value = p.depositPct;
      inpCount.value = p.installments;
      inpShip.value = p.shipDay;
      render();
    });
  });
  [inpTotal, inpPct, inpCount, inpShip].forEach((el) => el.addEventListener('input', render));
  render();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initHeroSim);
  else initHeroSim();
}
