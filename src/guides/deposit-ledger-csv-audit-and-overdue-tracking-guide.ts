/**
 * 指南 4：订金台账 CSV 批量审核、逾期追踪与公式注入防护。
 */
export default {
  slug: 'deposit-ledger-csv-audit-and-overdue-tracking-guide',
  titleEn: 'Deposit Ledger CSV Audit: Overdue Balances, Mismatches & Formula Safety',
  titleZh: '订金台账 CSV 批量审核指南：逾期尾款、差额核查与公式防护',
  descEn: 'Audit up to 5,000 deposit order rows locally in browser RAM to catch duplicate IDs, arithmetic balance mismatches, overdue receivables, and OWASP CSV formula injection.',
  descZh: '说明如何在浏览器本地审核最多 5,000 行订金订单表，快速识别重复单号、尾款算错、逾期应收与表格公式注入风险。',
  quickAnswerEn: 'A clean seven-column deposit ledger (order_id, customer_email, order_total, deposit_paid, balance_due, due_date, status) lets teams catch five expensive errors inside browser RAM without uploading private customer emails: duplicate order IDs, deposit-plus-balance mismatches exceeding $0.05, deposits under 10%, overdue unpaid balances, and malicious leading formula characters (=, +, -, @) neutralized per OWASP guidelines.',
  quickAnswerZh: '只需标准化七列订金台账（order_id、customer_email、order_total、deposit_paid、balance_due、due_date、status），即可在浏览器本地内存零上传揪出五类高频账务错误：重复订单号、订金加尾款不等于总额、订金低于 10%、已过到期日的待收尾款，以及符合 OWASP 防护规范的公式注入风险字符。',
  bodyEn: `
<h2>Why Spreadsheets Silently Drift Out of Sync on Deposit Orders</h2>
<p>Even merchants with automated checkout plugins rely heavily on CSV exports during weekly fulfillment reviews, supplier ordering, and quarterly bookkeeping closes. Unfortunately, partial-payment orders break far more easily in Excel than single-charge orders. One customer switches delivery addresses and creates a duplicate row; a refund credits $200 off the final balance without updating the summary column; another buyer enters a typo in their email address so automated due-date reminders bounce silently for weeks.</p>
<p>Uploading raw order spreadsheets to free third-party web converters introduces avoidable privacy exposure because every ledger carries real customer emails and transaction values. Processing CSV files strictly inside browser memory keeps PII completely local while adhering to <a href="https://www.rfc-editor.org/rfc/rfc4180" target="_blank" rel="noopener">RFC 4180 CSV formatting rules</a>. Whenever an export is saved back to disk for accounting colleagues, teams must also protect against <a href="https://owasp.org/www-community/attacks/CSV_Injection" target="_blank" rel="noopener">OWASP CSV Formula Injection</a> by prefixing any cell beginning with <code>=</code>, <code>+</code>, <code>-</code>, <code>@</code>, tab, or carriage return with a safe leading apostrophe.</p>

<div class="db-table-wrap"><table class="db-table">
<thead><tr><th>Canonical Column</th><th>Expected Type</th><th>Primary Audit Check</th><th>Sample Valid Value</th></tr></thead>
<tbody>
<tr><td><code>order_id</code></td><td>String (unique)</td><td>MISSING_ORDER_ID, DUPLICATE_ORDER</td><td>DB-1001</td></tr>
<tr><td><code>customer_email</code></td><td>Email string</td><td>INVALID_EMAIL syntax regex</td><td>buyer@example.com</td></tr>
<tr><td><code>order_total</code></td><td>Numeric USD</td><td>INVALID_TOTAL (&le; 0 or NaN)</td><td>2400.00</td></tr>
<tr><td><code>deposit_paid</code></td><td>Numeric USD</td><td>LOW_DEPOSIT (&lt;10%), HIGH_DEPOSIT (&gt;80%)</td><td>960.00</td></tr>
<tr><td><code>balance_due</code></td><td>Numeric USD</td><td>BALANCE_MISMATCH (&gt; $0.05 delta)</td><td>1440.00</td></tr>
<tr><td><code>due_date</code></td><td>ISO YYYY-MM-DD</td><td>MISSING_DUE_DATE, OVERDUE_BALANCE</td><td>2027-01-15</td></tr>
<tr><td><code>status</code></td><td>pending/paid/refunded</td><td>MISSING_STATUS</td><td>pending</td></tr>
</tbody></table></div>

<h2>Six High-Value Exception Flags Worth Reviewing Every Monday</h2>
<p>Start each week by reviewing flagged rows before opening new fabrication slots. Arithmetic mismatches (<code>BALANCE_MISMATCH</code>) happen frequently after manual discounts or shipping adjustments—catching a $60 delta before issuing a final invoice keeps customer communication smooth and professional. Overdue balances (<code>OVERDUE_BALANCE</code>) aggregate total cash stuck past its scheduled due date; summing that exact dollar total immediately highlights which five accounts deserve friendly phone or email follow-up first.</p>
<p>Watch <code>LOW_DEPOSIT</code> flags carefully too. Occasionally a staff member overrides the standard deposit rule for a repeat VIP without documenting approval, letting a $2,000 custom build enter production with only $100 collected. Reviewing low-deposit exceptions during weekly stand-ups prevents unexpected cash crunches weeks later. When cleaning raw spreadsheet formulas, remember that Excel auto-interprets leading <code>=CMD|</code> or <code>@SUM</code> expressions as executable commands—see official spreadsheet safety guidance from <a href="https://support.microsoft.com/en-us/office/guidelines-and-examples-of-array-formulas-7d94a64c-3ff1-4f68-b90e-e5b0f5629a76" target="_blank" rel="noopener">Microsoft Office documentation</a> and <a href="https://cwe.mitre.org/data/definitions/1236.html" target="_blank" rel="noopener">MITRE CWE-1236</a>.</p>

<div class="db-table-wrap"><table class="db-table">
<thead><tr><th>Flag Code</th><th>Trigger Condition</th><th>Business Risk</th><th>Recommended Fix</th></tr></thead>
<tbody>
<tr><td><code>DUPLICATE_ORDER</code></td><td>Same <code>order_id</code> seen twice</td><td>Double-counting receivable totals</td><td>Merge or remove duplicate line</td></tr>
<tr><td><code>INVALID_EMAIL</code></td><td>Missing <code>@</code> or domain</td><td>Silent bounce on balance reminders</td><td>Verify email on phone/order note</td></tr>
<tr><td><code>LOW_DEPOSIT</code></td><td>Deposit &lt; 10% of total</td><td>Insufficient upfront cost buffer</td><td>Confirm manager approval or collect delta</td></tr>
<tr><td><code>BALANCE_MISMATCH</code></td><td><code>|dep + bal - total| &gt; 0.05</code></td><td>Wrong final bill sent to buyer</td><td>Reconcile discount or freight edit</td></tr>
<tr><td><code>OVERDUE_BALANCE</code></td><td>Past due date &amp; unpaid</td><td>Delayed cash &amp; aging write-offs</td><td>Send calm reminder + pause production</td></tr>
<tr><td><code>MISSING_DUE_DATE</code></td><td>Blank or malformed date</td><td>Never appears on reminder calendar</td><td>Assign explicit YYYY-MM-DD date</td></tr>
</tbody></table></div>

<h2>Preparing CleanUTF-8 BOM Files for Global Teams</h2>
<p>Accounting assistants in Europe, Asia, and North America frequently open CSV files straight inside Microsoft Excel by double-clicking. Without a leading UTF-8 Byte Order Mark (BOM), accented customer names and localized notes render garbled, tempting staff to re-save broken files manually. Adding the three-byte BOM (<code>\uFEFF</code>) alongside OWASP formula neutralization keeps characters intact across Excel, LibreOffice Calc, and Google Sheets alike. Refer to <a href="https://www.w3.org/International/questions/qa-byte-order-mark" target="_blank" rel="noopener">W3C Byte Order Mark notes</a> for interoperability background.</p>

<div class="db-table-wrap"><table class="db-table">
<thead><tr><th>Export Format</th><th>Audience</th><th>Contains PII / Emails?</th><th>Safe Handling Rule</th></tr></thead>
<tbody>
<tr><td>Sanitized Audit CSV (Pro)</td><td>Internal finance / CPA</td><td>Yes (user local RAM only)</td><td>Store inside encrypted folder</td></tr>
<tr><td>JSON Schedule Spec (Pro)</td><td>Developers / ERP import</td><td>No (template parameters)</td><td>Safe for version control</td></tr>
<tr><td>90-Day Redacted Link (Pro)</td><td>Leadership / agency client</td><td>No (stripped before hash)</td><td>Revoke after review closes</td></tr>
</tbody></table></div>

<h2>Handling Messy Real-World CSV Inputs Without Manual Cleanup</h2>
<p>Real e-commerce exports rarely arrive spotless. WooCommerce reports, Shopify order CSVs, PayPal balance logs, and handmade Google Sheets frequently include dollar signs (<code>$2,400.00</code>), thousands commas, trailing spaces, Windows CRLF line endings, and quoted commas inside customer notes. DepositBench strips currency symbols and grouping commas safely inside memory before running numeric sums, handles quoted RFC 4180 fields properly, and accepts mixed-case column aliases such as <code>Order</code>, <code>Email</code>, <code>Total</code>, <code>Deposit</code>, <code>Balance</code>, <code>Due Date</code>, and <code>Status</code> without forcing brittle pre-formatting scripts.</p>
<p>When reviewing larger wholesale catalogs carrying 1,000 to 5,000 active orders, export monthly chunks rather than concatenating five years of archived orders into one bloated file. Smaller active cohorts render instantaneously in browser RAM, spotlight urgent overdue balances faster, and make it easy for customer-support coordinators to assign follow-up batches cleanly every Monday morning.</p>
<h2>Example Remediation Workflow for an Audited 8-Row Exception Batch</h2>
<p>Consider our built-in sample batch of eight custom-order rows totaling $20,700 in gross bookings. Running the local browser audit immediately separates clean rows from actionable exceptions in under ten milliseconds:</p>
<ul>
<li><strong>Row 2 (DB-1002)</strong>: Pending $1,920.00 balance due <code>2026-12-10</code> — flagged <code>OVERDUE_BALANCE</code>, summing straight into the overdue KPI card so support sends a polite pause-or-pay reminder immediately.</li>
<li><strong>Row 3 (DB-1003)</strong>: $100.00 deposit on an $1,800.00 order (5.6%) — flagged <code>LOW_DEPOSIT</code>, prompting the manager to collect the missing $440–$620 upfront buffer before cutting materials.</li>
<li><strong>Row 4 (DB-1001)</strong>: Repeats row 1’s order ID — flagged <code>DUPLICATE_ORDER</code> so total open receivables are not double-counted by $1,440.00.</li>
<li><strong>Row 5 (DB-1004)</strong>: Invalid email syntax plus $840 + $1,200 = $2,040 vs $2,100 total ($60 delta) — caught simultaneously by <code>INVALID_EMAIL</code> and <code>BALANCE_MISMATCH</code>.</li>
<li><strong>Row 7 (DB-1006)</strong>: Email cell contains <code>=CMD|'calc'!A0</code> — neutralized automatically to <code>'=CMD|'calc'!A0</code> inside the exported BOM CSV to prevent Excel command execution.</li>
<li><strong>Row 8 (DB-1007)</strong>: Missing due date — flagged <code>MISSING_DUE_DATE</code> so it cannot silently disappear from fulfillment release checks.</li>
</ul>
<h2>Documenting Audit Logs for Year-End Bookkeeping</h2>
<p>After clearing every exception flag, export the sanitized UTF-8 BOM audit CSV and store one read-only snapshot alongside monthly bank settlement statements. Separating unearned customer deposits (liability) from fulfilled final revenue (earned income) ensures your CPA closes quarterly taxes smoothly without chasing mystery $60 discrepancies or duplicate order rows months later. Always verify formal revenue-recognition standards with a licensed accountant in your jurisdiction.</p>
<h2>Keeping Privacy Tight During External Reviews</h2>
<p>Never paste unredacted order ledgers containing customer names, addresses, or emails into public chat tools or shared team boards. When executives simply want confirmation that policy checks score 10/10 and deposit ratios match the quarterly target, generate a revocable 90-day redacted share link instead. Because emails and exact dollar totals are stripped before storage inside Cloudflare D1—and tokens are indexed strictly via SHA-256 digests—leadership stays informed without widening your data footprint. Also check <a href="https://gdpr.eu/data-minimization/" target="_blank" rel="noopener">GDPR data-minimization guidance</a> whenever auditing European customer ledgers.</p>

<div class="db-table-wrap"><table class="db-table">
<thead><tr><th>Weekly Cadence Step</th><th>Duration</th><th>Owner</th><th>Target Outcome</th></tr></thead>
<tbody>
<tr><td>Export open deposit CSV</td><td>2 mins</td><td>Store manager</td><td>Snapshot of pending/unpaid orders</td></tr>
<tr><td>Run 5,000-row local audit</td><td>1 min</td><td>Operations lead</td><td>Zero unreviewed DUPLICATE or MISMATCH</td></tr>
<tr><td>Follow up overdue rows</td><td>10 mins</td><td>Customer support</td><td>Updated due dates or cleared balances</td></tr>
<tr><td>Save clean BOM backup</td><td>1 min</td><td>Bookkeeper</td><td>Quarterly close-ready ledger copy</td></tr>
</tbody></table></div>
`,
  bodyZh: `
<h2>为什么订金订单表最容易在 Excel 里悄然对不上账</h2>
<p>就算店铺装了自动收款插件，到了每周排产、对供应商下单和季度结账时，运营和财务还是离不开导出的 CSV 表格。相比一次性付清的订单，订金订单更容易出现账务错位：客户改地址产生重复行、局部退款改了尾款没改总额、客户邮箱少打一个字母导致到期提醒石沉大海。</p>
<p>更需要注意的是隐私安全。千万不要把包含真实客户邮箱和消费金额的订单表随意上传到不明免费在线转换站。将表格严格保留在浏览器本地内存解析，既遵循 <a href="https://www.rfc-editor.org/rfc/rfc4180" target="_blank" rel="noopener">RFC 4180 CSV 标准</a>，也能在重新导出时按 <a href="https://owasp.org/www-community/attacks/CSV_Injection" target="_blank" rel="noopener">OWASP 公式注入防护规范</a> 对以 <code>=</code>、<code>+</code>、<code>-</code>、<code>@</code>、制表符或回车开头的单元格前置单引号净化。</p>

<div class="db-table-wrap"><table class="db-table">
<thead><tr><th>标准列名</th><th>字段类型</th><th>对应核查标记</th><th>正确示例</th></tr></thead>
<tbody>
<tr><td><code>order_id</code></td><td>唯一文本</td><td>MISSING_ORDER_ID、DUPLICATE_ORDER</td><td>DB-1001</td></tr>
<tr><td><code>customer_email</code></td><td>邮箱格式</td><td>INVALID_EMAIL</td><td>buyer@example.com</td></tr>
<tr><td><code>order_total</code></td><td>数值（美元）</td><td>INVALID_TOTAL（≤0 或异常）</td><td>2400.00</td></tr>
<tr><td><code>deposit_paid</code></td><td>数值（美元）</td><td>LOW_DEPOSIT（&lt;10%）、HIGH_DEPOSIT（&gt;80%）</td><td>960.00</td></tr>
<tr><td><code>balance_due</code></td><td>数值（美元）</td><td>BALANCE_MISMATCH（差额 &gt; $0.05）</td><td>1440.00</td></tr>
<tr><td><code>due_date</code></td><td>YYYY-MM-DD</td><td>MISSING_DUE_DATE、OVERDUE_BALANCE</td><td>2027-01-15</td></tr>
<tr><td><code>status</code></td><td>pending/paid/refunded</td><td>MISSING_STATUS</td><td>pending</td></tr>
</tbody></table></div>

<h2>每周一最值得先排查的六类异常标记</h2>
<p>排产前先花十分钟看一遍异常标记，能省掉后面数小时的返工沟通。<code>BALANCE_MISMATCH</code> 往往发生在手工改价或减免运费之后，提前纠正可避免给客户发错尾款账单；<code>OVERDUE_BALANCE</code> 会直接汇总全部已超期的待收余额，让你一眼看清先该跟进哪几位客户。</p>
<p>此外，<code>LOW_DEPOSIT</code> 提醒也能防止业务员在未留存审批记录的情况下私自放低大额订单订金比例。对于恶意或误输入的表格公式（例如 <code>=CMD|</code>），可参考 <a href="https://cwe.mitre.org/data/definitions/1236.html" target="_blank" rel="noopener">MITRE CWE-1236</a> 与 <a href="https://support.microsoft.com/en-us/office/guidelines-and-examples-of-array-formulas-7d94a64c-3ff1-4f68-b90e-e5b0f5629a76" target="_blank" rel="noopener">Microsoft Office 官方表格说明</a>，始终在导出时做好前置净化。</p>

<div class="db-table-wrap"><table class="db-table">
<thead><tr><th>异常标记</th><th>触发条件</th><th>业务风险</th><th>处理建议</th></tr></thead>
<tbody>
<tr><td><code>DUPLICATE_ORDER</code></td><td>同一订单号重复出现</td><td>虚增待收尾款合计</td><td>合并或剔除重复记录</td></tr>
<tr><td><code>INVALID_EMAIL</code></td><td>缺少 @ 或域名异常</td><td>提醒邮件无法送达</td><td>核对电话或历史订单修正</td></tr>
<tr><td><code>LOW_DEPOSIT</code></td><td>订金低于总额 10%</td><td>首日备料风险过高</td><td>确认审批记录或补收差额</td></tr>
<tr><td><code>BALANCE_MISMATCH</code></td><td>订金+尾款与总额差 &gt; $0.05</td><td>账单金额出错引发争议</td><td>核对折扣与运费变动</td></tr>
<tr><td><code>OVERDUE_BALANCE</code></td><td>已过到期日且未付清</td><td>资金积压与坏账风险</td><td>发送提醒并暂缓排产</td></tr>
<tr><td><code>MISSING_DUE_DATE</code></td><td>到期日空白或格式无效</td><td>脱离提醒日程</td><td>补填 YYYY-MM-DD 标准日期</td></tr>
</tbody></table></div>

<h2>带 UTF-8 BOM 的跨系统安全导出</h2>
<p>多地协同团队经常直接双击 CSV 用 Excel 打开。如果不写入 UTF-8 BOM（<code>\uFEFF</code>），带重音符号或中文的字段容易乱码。按 <a href="https://www.w3.org/International/questions/qa-byte-order-mark" target="_blank" rel="noopener">W3C 字节序标记说明</a> 添加 BOM 并叠加公式字符净化，可确保在 Excel、LibreOffice 与 Google Sheets 中都能正常阅读。</p>

<div class="db-table-wrap"><table class="db-table">
<thead><tr><th>导出文件类型</th><th>适用对象</th><th>是否含客户邮箱与金额</th><th>安全建议</th></tr></thead>
<tbody>
<tr><td>清洗后安全 CSV（Pro）</td><td>内部财务 / 会计</td><td>含（仅限本地内存生成）</td><td>存入受控加密目录</td></tr>
<tr><td>JSON 排期规格（Pro）</td><td>开发 / ERP 配置</td><td>不含（仅策略参数）</td><td>可放心入库备份</td></tr>
<tr><td>90 天脱敏简报链接（Pro）</td><td>主管 / 客户评审</td><td>不含（自动剥离敏感项）</td><td>审阅完成后随时撤回</td></tr>
</tbody></table></div>

<h2>直接兼容带美元符号、千分位和引号的真实导出表格</h2>
<p>现实里从 WooCommerce、Shopify 或财务表格导出的 CSV 很少干干净净，经常夹杂 <code>$2,400.00</code> 美元符号、千分位逗号、Windows 换行符以及带引号备注。DepositBench 会在浏览器内存里先安全剔除货币符号和逗号，再执行数值加总与差额校验，同时兼容大小写及常见列名别名（如 Order、Email、Total、Deposit、Balance、Due Date、Status），无需提前写脚本清洗。</p>
<p>对于活跃订单达到 1,000–5,000 行的中大型批发商户，建议按月或按季度切片导出，不要把过去五年已经核销的归档单全部放进同一张表里。精简的活跃台账运行更快，客服每周一接手逾期催收任务时也更一目了然。</p>
<h2>实战演练：内置 8 行异常样本表的逐项处置示范</h2>
<p>拿工作室自带的 8 行定制订单示例来说，本地审核能在极短时间内把真正需要处理的风险挑出来：</p>
<ul>
<li><strong>第 2 行（DB-1002）</strong>：到期日为 2026-12-10 且仍有 $1,920.00 未付，立即标记 <code>OVERDUE_BALANCE</code> 并计入顶部逾期总额卡片，方便客服第一时间提醒。</li>
<li><strong>第 3 行（DB-1003）</strong>：总额 $1,800.00 仅收订金 $100.00（5.6%），标记 <code>LOW_DEPOSIT</code>，提醒店长在备料前确认是否补足 30%–40% 订金。</li>
<li><strong>第 4 行（DB-1001）</strong>：与第 1 行单号重复，标记 <code>DUPLICATE_ORDER</code>，避免待收尾款虚增 $1,440.00。</li>
<li><strong>第 5 行（DB-1004）</strong>：同时触发 <code>INVALID_EMAIL</code> 与 <code>BALANCE_MISMATCH</code>（$840 + $1,200 = $2,040，少了 $60 差额）。</li>
<li><strong>第 7 行（DB-1006）</strong>：单元格含危险公式 <code>=CMD|'calc'!A0</code>，导出时自动加上安全单引号防止 Excel 执行异常指令。</li>
<li><strong>第 8 行（DB-1007）</strong>：到期日为空，标记 <code>MISSING_DUE_DATE</code>，避免脱离每周跟进表。</li>
</ul>
<h2>保留季度核查快照，让年度做账更轻松</h2>
<p>清理完全部异常标记后，导出带 UTF-8 BOM 的安全 CSV 并和月度网关结算单一起归档。区分开“已收未发货订金（负债）”和“已交付订单收入”，能让会计师年底核税时省去大量翻邮件查 $60 差额的沟通时间。具体会计确认时点仍请以当地持牌会计师意见为准。</p>
<h2>向管理层汇报时遵循数据最小化原则</h2>
<p>如果老板或代理客户只想确认排期策略是否合规、规则检查是否 10/10，没有必要把整份带邮箱和手机号的订单表发进群里。生成可撤回的 90 天脱敏简报链接，自动剔除邮箱与具体美元总额，并参照 <a href="https://gdpr.eu/data-minimization/" target="_blank" rel="noopener">GDPR 数据最小化指南</a> 减少敏感信息外泄面。</p>

<div class="db-table-wrap"><table class="db-table">
<thead><tr><th>每周一固定步骤</th><th>预计耗时</th><th>负责角色</th><th>验收标准</th></tr></thead>
<tbody>
<tr><td>导出待收订金 CSV</td><td>2 分钟</td><td>店长</td><td>覆盖全部未结清订单</td></tr>
<tr><td>本地审核最多 5,000 行</td><td>1 分钟</td><td>运营负责人</td><td>无未处理重复单与金额差额</td></tr>
<tr><td>跟进已逾期余额</td><td>10 分钟</td><td>客服</td><td>完成提醒并更新预计付款日</td></tr>
<tr><td>保存安全 BOM 备份</td><td>1 分钟</td><td>财务</td><td>可供季度核查归档</td></tr>
</tbody></table></div>
`,
  faqEn: [
    { q: 'Does DepositBench upload my CSV order ledger?', a: 'No. Every row is parsed strictly inside browser memory; zero order data or customer emails leave your device.' },
    { q: 'How many rows can I audit for free versus Pro?', a: 'Free previews up to 20 rows with full issue flags. Pro ($19 one-time) unlocks up to 5,000 rows plus formula-safe UTF-8 BOM CSV export.' },
    { q: 'What triggers a BALANCE_MISMATCH flag?', a: 'Whenever deposit_paid plus balance_due differs from order_total by more than $0.05.' },
    { q: 'Why prefix formula characters with an apostrophe?', a: 'Following OWASP CSV Injection guidance, prefixing =, +, -, @, tab, or CR prevents Excel from executing untrusted cells as formulas.' },
    { q: 'How are overdue totals calculated?', a: 'Any non-paid, non-refunded row with a valid due_date earlier than the audit date and balance_due above zero is summed into Overdue.' },
    { q: 'Does the CSV audit handle partial refund notes?', a: 'Yes, update order_total or deposit_paid to reflect net obligations and keep row flags clean during Monday checks.' },
  ],
  faqZh: [
    { q: '上传 CSV 审核会把订单数据传到服务器吗？', a: '不会。所有表格行均在浏览器本地内存解析，绝不上传订单明细或客户邮箱。' },
    { q: '免费版和专业版各支持多少行？', a: '免费版可预览前 20 行异常检查；专业版（$19 一次买断）支持最多 5,000 行并可导出防公式注入的安全 CSV。' },
    { q: '什么情况下会报 BALANCE_MISMATCH？', a: '当订金与尾款之和与订单总额的偏差超过 $0.05 时，系统会自动提示核查。' },
    { q: '为什么要给公式开头字符加单引号？', a: '按 OWASP 防护建议，给 =、+、-、@ 等字符前加单引号，能避免财务用 Excel 打开时触发异常公式执行。' },
    { q: '已逾期金额是怎么统计的？', a: '所有状态既不是 paid 也不是 refunded、到期日早于当前检查日且仍有正数待收尾款的记录会自动计入逾期汇总。' },
    { q: '支持导入包含部分退款调整的表格吗？', a: '支持。按调整后的净额填好总额、订金与尾款三列，就能快速完成差额核对。' },
  ],
};
