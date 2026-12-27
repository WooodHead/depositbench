/**
 * DepositBench 静态构建脚本：生成 22 个公开双语路由、2 个只读简报页、站点地图与 IndexNow 密钥。
 */
import fs from 'node:fs';
import path from 'node:path';
import { SITE } from '../src/identity.js';
import { renderHomePage, renderAppPage, renderGuidesIndex, renderGuidePage, renderPricingPage, renderLegalPage, renderSharePage } from './pages.mjs';

import guide1 from '../src/guides/custom-order-deposit-percentage-and-cash-flow-guide.ts';
import guide2 from '../src/guides/multi-stage-payment-gateway-fee-drag-guide.ts';
import guide3 from '../src/guides/woocommerce-deposits-plugin-3-year-cost-guide.ts';
import guide4 from '../src/guides/deposit-ledger-csv-audit-and-overdue-tracking-guide.ts';
import guide5 from '../src/guides/customer-payment-schedule-disclosure-and-refund-policy-guide.ts';

const GUIDES = [guide1, guide2, guide3, guide4, guide5];
const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'public');

function writeRoute(routePath, html) {
  const clean = routePath === '/' ? '' : routePath.replace(/^\//, '');
  const dir = path.join(OUT, clean);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
}
function copyTree(src, dst) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dst, { recursive: true });
  for (const name of fs.readdirSync(src)) {
    const sp = path.join(src, name); const dp = path.join(dst, name);
    if (fs.statSync(sp).isDirectory()) copyTree(sp, dp);
    else fs.copyFileSync(sp, dp);
  }
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
copyTree(path.join(ROOT, 'assets'), path.join(OUT, 'assets'));
copyTree(path.join(ROOT, 'src'), path.join(OUT, 'src'));

const publicRoutes = [];
for (const lang of ['en', 'zh']) {
  const p = lang === 'zh' ? '/zh' : '';
  const home = p || '/';
  writeRoute(home, renderHomePage({ lang, guides: GUIDES }));
  writeRoute(`${p}/app`, renderAppPage({ lang, guides: GUIDES }));
  writeRoute(`${p}/guides`, renderGuidesIndex({ lang, guides: GUIDES }));
  writeRoute(`${p}/pricing`, renderPricingPage({ lang, guides: GUIDES }));
  writeRoute(`${p}/privacy`, renderLegalPage({ lang, kind: 'privacy', guides: GUIDES }));
  writeRoute(`${p}/terms`, renderLegalPage({ lang, kind: 'terms', guides: GUIDES }));
  writeRoute(`${p}/share`, renderSharePage({ lang, guides: GUIDES }));
  publicRoutes.push(home, `${p}/app`, `${p}/guides`, `${p}/pricing`, `${p}/privacy`, `${p}/terms`);
  for (const g of GUIDES) { const r = `${p}/guides/${g.slug}`; writeRoute(r, renderGuidePage({ lang, guide: g, guides: GUIDES })); publicRoutes.push(r); }
}

const today = '2026-12-27';
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${publicRoutes.map((r) => `  <url><loc>${SITE.origin}${r}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`, 'utf8');
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE.origin}/sitemap.xml\n`, 'utf8');
fs.writeFileSync(path.join(OUT, `${SITE.indexNowKey}.txt`), `${SITE.indexNowKey}\n`, 'utf8');

const jsBytes = fs.readdirSync(path.join(OUT, 'src')).filter((x) => x.endsWith('.js')).reduce((s, f) => s + fs.statSync(path.join(OUT, 'src', f)).size, 0);
console.log(`Built ${publicRoutes.length} public routes + 2 share views | JS ${(jsBytes / 1024).toFixed(2)} KiB`);
if (jsBytes > 420 * 1024) throw new Error(`JS exceeded 420 KiB: ${jsBytes}`);
