import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildPaymentSchedule,
  runDepositChecks,
  buildCostMatrix,
  auditDepositCsv,
  neutralizeCsvCell,
  buildScheduleHtml,
} from '../src/calculations.js';
import { SAMPLE_CSV } from '../src/presets.js';

test('buildPaymentSchedule splits deposit and milestones with exact sum', () => {
  const s = buildPaymentSchedule({ orderTotal: 2400, depositPct: 40, installments: 2, intervalDays: 21, shipDay: 45, feePct: 2.9, feeFixed: 0.3 });
  assert.equal(s.depositAmt, 960);
  assert.equal(s.remaining, 1440);
  assert.equal(s.stages.length, 3);
  const sum = s.stages.reduce((acc, r) => acc + r.amount, 0);
  assert.equal(Math.round(sum * 100), 240000);
  assert.equal(s.extraFeeDrag, 0.6);
  assert.equal(s.exposedAfterShip, 0);
});

test('buildPaymentSchedule flags exposed balance due after ship day', () => {
  const s = buildPaymentSchedule({ orderTotal: 3000, depositPct: 20, installments: 3, intervalDays: 30, shipDay: 40 });
  assert.equal(s.exposedAfterShip, 1600);
});

test('runDepositChecks validates DP01-DP10 scoring accurately', () => {
  const r = runDepositChecks({ orderTotal: 2400, depositPct: 40, installments: 2, intervalDays: 21, shipDay: 45, hasLatePolicy: true, hasRefundRule: true, hasBoundaryNotice: true });
  assert.equal(r.passed, 10);
  assert.equal(r.scorePct, 100);
});

test('buildCostMatrix computes exact 3-year costs across 1, 3, 5, 10 stores with $19 DepositBench', () => {
  const m = buildCostMatrix();
  assert.deepEqual(m.stores, [1, 3, 5, 10]);
  assert.deepEqual(m.rows[0].totals, [657, 1971, 3285, 6570]);
  assert.deepEqual(m.rows[2].totals, [177, 531, 885, 1770]);
  assert.deepEqual(m.rows[3].totals, [19, 19, 19, 19]);
});

test('neutralizeCsvCell prefixes OWASP formula characters', () => {
  assert.equal(neutralizeCsvCell('=1+1'), "'=1+1");
  assert.equal(neutralizeCsvCell('+cmd'), "'+cmd");
  assert.equal(neutralizeCsvCell('DB-1001'), 'DB-1001');
});

test('auditDepositCsv detects duplicates, overdue balance, low deposit, bad email, mismatch, and formula risk', () => {
  const res = auditDepositCsv(SAMPLE_CSV, 20, '2026-12-27');
  assert.equal(res.totalDataRows, 8);
  assert.equal(res.overdueTotal, 1920);
  assert.ok(res.rows[1].flags.includes('OVERDUE_BALANCE'));
  assert.ok(res.rows[2].flags.includes('LOW_DEPOSIT'));
  assert.ok(res.rows[3].flags.includes('DUPLICATE_ORDER'));
  assert.ok(res.rows[4].flags.includes('INVALID_EMAIL'));
  assert.ok(res.rows[4].flags.includes('BALANCE_MISMATCH'));
  assert.ok(res.sanitizedCsv.includes("'=CMD|'calc'!A0"));
});

test('buildScheduleHtml stays compact under 2 KB with zero scripts', () => {
  const html = buildScheduleHtml({ orderTotal: 2400, depositPct: 40, installments: 2, intervalDays: 21 }, 'en');
  assert.ok(Buffer.byteLength(html, 'utf8') < 2048);
  assert.ok(!html.toLowerCase().includes('<script'));
  assert.ok(html.includes('$960.00'));
});
