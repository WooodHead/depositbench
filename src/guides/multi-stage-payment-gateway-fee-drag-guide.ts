/**
 * 指南 2：多笔收款手续费损耗与净入账测算指南。
 */
export default {
  slug: 'multi-stage-payment-gateway-fee-drag-guide',
  titleEn: 'Multi-Stage Payment Gateway Fee Drag: Single vs Split Checkout Math (2026)',
  titleZh: '分阶段收款手续费损耗分析：单笔全款对比多笔拆单实算（2026）',
  descEn: 'See exactly how per-transaction fixed fees ($0.30–$0.50), international surcharges, and refund policy gaps erode margin across 2-stage to 6-stage deposit schedules.',
  descZh: '详细拆解每笔固定收单费（$0.30–$0.50）、跨境附加费及退款不退费条款如何在 2–6 期拆单中逐步侵蚀订单毛利。',
  quickAnswerEn: 'Under standard 2.9% + $0.30 card pricing, percentage fees scale linearly with total order value, so splitting a payment only adds the extra fixed fee ($0.30 per additional installment). On a $2,400 order, 3 stages cost $70.50 versus $69.90 upfront—just $0.60 extra. However, on smaller $120 orders split 4 ways, extra fixed fees add $0.90 (0.75% of order value), and non-refundable base fees hurt sharply if stage 2 cancels.',
  quickAnswerZh: '在常规 2.9% + $0.30 刷卡费率下，百分比费率随总额线性变化，因此拆单多出来的纯增量主要来自每增加一笔的固定费（+$0.30/笔）。$2,400 大额订单分 3 笔仅多花 $0.60（$70.50 对比 $69.90）；但如果把 $120 的小额订单拆成 4 笔，额外固定费就高达 $0.90（占订单额 0.75%），叠加退款时手续费不退回，低客单拆单损耗会非常明显。',
  bodyEn: `
<h2>How Card Processing Pricing Actually Behaves Under Split Payments</h2>
<p>Many merchants avoid deposit schedules out of a vague fear that splitting a charge triples processing fees. Running exact arithmetic clears up the misconception immediately. Card processors such as <a href="https://stripe.com/pricing" target="_blank" rel="noopener">Stripe</a>, PayPal, and WooPayments apply a compound formula per settled transaction: a percentage of the gross amount plus a small flat fee (commonly 2.9% + $0.30 domestically in the US). When an order divides evenly across stages without changing currency or card rail, the percentage portion stays identical in total dollars—only the flat component multiplies.</p>
<p>That simple insight explains why order ticket size decides whether split billing makes economic sense. On a $4,800 event package broken into four payments, three extra $0.30 charges equal just $0.90—less than 0.02% of revenue. By contrast, breaking a $60 apparel bundle into four $15 charges adds $0.90 on top of $1.74 in percentage fees, lifting effective fee drag from 3.40% to 4.90%. When cross-border surcharges, currency conversion spreads, or manual invoicing add-ons enter the equation (commonly +0.4% to +1.5%), effective costs compound even faster.</p>

<div class="db-table-wrap"><table class="db-table">
<thead><tr><th>Order Total</th><th>Stages (Deposit + Balances)</th><th>Single-Tx Fee</th><th>Split Total Fee</th><th>Extra Fixed Drag</th><th>Effective Fee %</th></tr></thead>
<tbody>
<tr><td>$80</td><td>4 stages ($20 each)</td><td>$2.62</td><td>$3.52</td><td>+$0.90</td><td>4.40%</td></tr>
<tr><td>$250</td><td>4 stages ($62.50 each)</td><td>$7.55</td><td>$8.45</td><td>+$0.90</td><td>3.38%</td></tr>
<tr><td>$1,200</td><td>3 stages ($480 + $360 × 2)</td><td>$35.10</td><td>$35.70</td><td>+$0.60</td><td>2.98%</td></tr>
<tr><td>$2,400</td><td>3 stages ($960 + $720 × 2)</td><td>$69.90</td><td>$70.50</td><td>+$0.60</td><td>2.94%</td></tr>
<tr><td>$9,500</td><td>2 stages ($4,750 × 2)</td><td>$275.80</td><td>$276.10</td><td>+$0.30</td><td>2.91%</td></tr>
</tbody></table></div>

<h2>Comparing Card Rails Against ACH and Bank Transfer for High-Ticket Balances</h2>
<p>Once individual balance stages pass $1,500, merchants can unlock meaningful savings by switching milestone installments to lower-cap bank rails while leaving the initial checkout deposit on cards for instant buyer speed. Public pricing from <a href="https://stripe.com/pricing" target="_blank" rel="noopener">Stripe ACH Direct Debit</a> typically charges 0.8% capped at $5.00 per transaction. On a $9,500 B2B run paid 50% by card upfront and 50% by ACH pre-dispatch, the second $4,750 balance costs $5.00 instead of $138.05—saving $133.05 on a single order without adding friction for corporate accounting teams.</p>
<p>Always verify processing clearance windows when pairing bank transfers with shipping deadlines. Because ACH and SEPA transfers can take 3 to 5 business days to finalize—longer than instant card authorizations—build that settlement buffer directly into DP05. Dispatch carriers only after bank settlement transitions from pending to cleared. For UK and EU businesses, compare <a href="https://gocardless.com/pricing/" target="_blank" rel="noopener">GoCardless</a> or SEPA Direct Debit fee caps alongside card gateways before publishing installment options.</p>

<div class="db-table-wrap"><table class="db-table">
<thead><tr><th>Balance Amount</th><th>Card (2.9% + $0.30)</th><th>Intl Card (+1.5%)</th><th>ACH (0.8%, $5 Cap)</th><th>Savings vs US Card</th></tr></thead>
<tbody>
<tr><td>$750</td><td>$22.05</td><td>$33.30</td><td>$5.00</td><td>$17.05</td></tr>
<tr><td>$1,500</td><td>$43.80</td><td>$66.30</td><td>$5.00</td><td>$38.80</td></tr>
<tr><td>$3,000</td><td>$87.30</td><td>$132.30</td><td>$5.00</td><td>$82.30</td></tr>
<tr><td>$4,750</td><td>$138.05</td><td>$209.30</td><td>$5.00</td><td>$133.05</td></tr>
</tbody></table></div>

<h2>The Hidden Cost Most Calculators Miss: Non-Refundable Fees and Failed Retries</h2>
<p>Direct fixed fees represent only half the story. Major card processors rarely return original processing fees when a merchant refunds a canceled order—see official refund notes published by <a href="https://support.stripe.com/questions/understanding-fees-for-refunded-payments" target="_blank" rel="noopener">Stripe Support</a> and <a href="https://www.paypal.com/us/webapps/mpp/merchant-fees" target="_blank" rel="noopener">PayPal Merchant Fees</a>. Suppose a buyer places a $3,000 custom order with a $1,200 deposit, then requests cancellation inside the 48-hour grace window. Even though the merchant made zero profit and ordered zero timber, $35.10 in processing fees vanishes immediately unless disclosed carefully under lawful local terms.</p>
<p>Failed milestone retries introduce soft overhead too. When a scheduled auto-charge expires due to a replaced credit card or bank fraud flag, support staff spend 15 to 25 minutes tracking down the customer, updating cards, and adjusting fulfillment queues. At $40/hr blended support labor, a single manual retry costs $10 to $17—easily thirty times larger than the $0.30 fixed fee difference. That is why reducing stage count from six tiny payments to two or three clean milestones boosts real net margin far more reliably than hunting for a 0.1% lower card rate.</p>

<div class="db-table-wrap"><table class="db-table">
<thead><tr><th>Operational Drag Factor</th><th>Typical Cost per Event</th><th>How Often It Occurs</th><th>Practical Prevention</th></tr></thead>
<tbody>
<tr><td>Refunded $1,200 deposit</td><td>~$35.10 unrecovered fee</td><td>3% – 6% of custom orders</td><td>Clear 48-hr policy &amp; ACH option</td></tr>
<tr><td>Expired card on Stage 2</td><td>$10 – $17 support labor</td><td>5% – 9% of scheduled plans</td><td>Send 7-day advance reminder email</td></tr>
<tr><td>Chargeback dispute fee</td><td>$15.00 + lost item risk</td><td>&lt; 0.5% if well-documented</td><td>Timestamped &lt;2 KB schedule table</td></tr>
<tr><td>Extra invoice tool add-on</td><td>$0.4% – 0.5% Stripe Invoicing</td><td>Per paid hosted invoice</td><td>Include in DP06 effective fee cap</td></tr>
</tbody></table></div>

<h2>Setting DP06: Practical Thresholds for Effective Gateway Cost</h2>
<p>Inside DepositBench, rule DP06 warns whenever effective total processing fees climb above 4.5% of order value. For low-margin wholesale resellers operating near 18% gross margin, even a 4.0% processing drag absorbs over one-fifth of gross profit. Running a quick threshold check before enabling split options ensures high-ticket deposits stay firmly under budget.</p>
<p>Also avoid blindly surcharging buyers to recover payment fees without verifying regional law first. Rules regulating card surcharges differ strictly across US states, the UK, and the EU—refer to public guidance such as <a href="https://europa.eu/youreurope/citizens/consumers/shopping/pricing-payments/index_en.htm" target="_blank" rel="noopener">Your Europe pricing and payments rules</a> before passing any payment fee through to consumers. Most merchants achieve cleaner conversion by baking predictable 2.9%–3.1% fees into product pricing and rewarding ACH balance settlement with faster priority scheduling or free white-glove packaging instead.</p>

<div class="db-table-wrap"><table class="db-table">
<thead><tr><th>Strategy Option</th><th>Gross Margin Impact</th><th>Buyer Friction</th><th>Legal / Policy Complexity</th></tr></thead>
<tbody>
<tr><td>Absorb 2.9% + $0.30 in price</td><td>Predictable (~3%)</td><td>Lowest (clean pricing)</td><td>Low</td></tr>
<tr><td>Card deposit + ACH final balance</td><td>Saves $17–$133/order</td><td>Low for B2B buyers</td><td>Low (allow 3–5d settle)</td></tr>
<tr><td>Minimum $250 floor for splits</td><td>Caps extra fee &lt; 0.4%</td><td>Low</td><td>Low</td></tr>
<tr><td>6+ tiny installments</td><td>High retry &amp; fee drag</td><td>Medium</td><td>Higher (disclosure checks)</td></tr>
</tbody></table></div>

<h2>Worked Real-World Case: Comparing 2-Stage vs 4-Stage Fees Across 100 Orders</h2>
<p>Operational averages become far clearer when scaled across an entire quarter of real shipments. Imagine a boutique dining-table studio closing 100 custom orders per quarter at a $2,800 average ticket ($280,000 gross quarterly bookings). Under a classic 100% upfront card checkout at 2.9% + $0.30, total domestic card fees equal $8,150.00 ($81.50 per table). Moving all 100 buyers to a 4-stage card schedule (40% deposit plus three 20% installments) adds three extra $0.30 charges per order—just $90.00 total across the entire quarter ($8,240.00 in fees).</p>
<p>By contrast, moving the final 60% balance ($1,680 per table, $168,000 total) onto capped $5.00 ACH Direct Debit while collecting the 40% card deposit ($1,120) immediately drops quarterly processing fees sharply: $3,278.00 on card deposits plus $500.00 across 100 ACH balances equals $3,778.00—saving $4,372.00 every single quarter, or $17,488.00 per year! That concrete cash gain pays for years of disciplined ops tooling many times over.</p>
<p>Even for smaller giftware or home-decor stores with $160 average order tickets, testing exact numbers prevents costly surprises. Splitting 100 $160 orders into four $40 card payments adds $90.00 in extra fixed charges (0.56% of gross revenue), while failed retry emails across 7% of Stage-2 payments consume 2 to 3 hours of customer-support time per month. Keeping split billing exclusive to carts above $250 protects both margin and team bandwidth.</p>
<h2>Monthly Payout Reconciliation Checklist for Deposit Orders</h2>
<p>Because deposit income spans two or more calendar months, finance teams should tie gateway settlement batches back to order IDs every month-end before closing books. Separate gross collected deposits, pending second installments, refunded fees, and disputed amounts into clean columns so accountants spot unexpected fee spikes immediately.</p>
<ul>
<li>Verify your gateway domestic versus international blended card rate inside monthly PDF statements (many stores underestimate cross-border volume by 10%–20%).</li>
<li>Confirm whether hosted invoicing tools add an extra 0.4%–0.5% billing fee on top of standard card rates.</li>
<li>Check chargeback dispute fees ($15–$25 per event) and correlate any spike directly against missing customer schedule notices.</li>
<li>Evaluate ACH or SEPA bank-transfer eligibility for all individual balance stages exceeding $750 to $1,000.</li>
</ul>
<h2>Auditing Monthly Settlement Statements Quickly</h2>
<p>Once split orders go live, reconcile processor payout CSVs against expected schedule totals once a month. Check whether extra invoice-automation surcharges, international FX spreads, or partial refunds pushed actual net receipts below your modeled net cash line. Standardizing on clean two-to-four-stage plans and pairing DepositBench estimates with real payout records keeps margins protected across every quarter. For complete clarity, remember that all DepositBench figures serve strictly as local planning references and never replace official merchant processor quotes, tax filings, or legal reviews.</p>
`,
  bodyZh: `
<h2>拆单收款到底会多出多少手续费？先算清真实公式</h2>
<p>很多定制商家不敢开放分期尾款，是担心拆成两三笔以后手续费会翻倍。实际上只要代入真实费率公式就能看明白。以 <a href="https://stripe.com/pricing" target="_blank" rel="noopener">Stripe</a>、PayPal 与主流卡通道常见的 2.9% + $0.30 费率为例，百分比部分只和订单总额有关；在不换币种和卡通道的前提下，总价拆成几笔收，百分比手续费合计一分不少、一分不多，真正多出来的只是每增加一笔所产生的固定费（+$0.30/笔）。</p>
<p>因此，决定拆单是否划算的关键其实是客单价。一笔 $4,800 的活动订单拆成 4 笔，额外固定费一共只多出 $0.90（占总金额不到 0.02%），几乎可以忽略不计；但如果把 $80 的小额商品强行拆成 4 期每期 $20，仅固定费增量就会占掉 1.13%，让综合费率直接跳升到 4.40%。若再叠加跨境卡附加费或汇损（常见 +0.4%–1.5%），小额拆单很容易消耗大半利润。</p>

<div class="db-table-wrap"><table class="db-table">
<thead><tr><th>订单总额</th><th>拆分方式</th><th>一次付清手续费</th><th>拆单总手续费</th><th>固定费净增量</th><th>综合费率</th></tr></thead>
<tbody>
<tr><td>$80</td><td>4 期均分（$20/期）</td><td>$2.62</td><td>$3.52</td><td>+$0.90</td><td>4.40%</td></tr>
<tr><td>$250</td><td>4 期均分（$62.50/期）</td><td>$7.55</td><td>$8.45</td><td>+$0.90</td><td>3.38%</td></tr>
<tr><td>$1,200</td><td>3 期（$480 + $360×2）</td><td>$35.10</td><td>$35.70</td><td>+$0.60</td><td>2.98%</td></tr>
<tr><td>$2,400</td><td>3 期（$960 + $720×2）</td><td>$69.90</td><td>$70.50</td><td>+$0.60</td><td>2.94%</td></tr>
<tr><td>$9,500</td><td>2 期（$4,750×2）</td><td>$275.80</td><td>$276.10</td><td>+$0.30</td><td>2.91%</td></tr>
</tbody></table></div>

<h2>高客单尾款改走银行转账通道，单笔立省上百美元</h2>
<p>当单期尾款超过 $1,500 时，最划算的优化不是换另一家信用卡网关，而是“订金刷卡保速度、尾款走银行直扣省手续费”。例如美国 <a href="https://stripe.com/pricing" target="_blank" rel="noopener">Stripe ACH Direct Debit</a> 常见费率仅 0.8% 且单笔封顶 $5.00。一笔 $9,500 的批产订单，首笔 $4,750 订金支持刷卡立即排产，第二笔 $4,750 尾款走 ACH 只需 $5.00 手续费，对比刷卡的 $138.05 直接省下 $133.05。</p>
<p>使用银行直扣时必须把清算时间差纳入排期：ACH 或 SEPA 通常需要 3–5 个工作日才算真正到账，比即时授权的银行卡慢几天。请务必在发货前至少提前 5–7 天发起尾款账单，待银行状态显示结清后再安排提货。面向英欧客户的商家，也可参考 <a href="https://gocardless.com/pricing/" target="_blank" rel="noopener">GoCardless</a> 等直扣费率上限提前核算。</p>

<div class="db-table-wrap"><table class="db-table">
<thead><tr><th>单期尾款金额</th><th>美国境内卡（2.9%+$0.30）</th><th>跨境卡（+1.5%）</th><th>ACH 直扣（0.8%，$5 封顶）</th><th>较境内卡节省</th></tr></thead>
<tbody>
<tr><td>$750</td><td>$22.05</td><td>$33.30</td><td>$5.00</td><td>$17.05</td></tr>
<tr><td>$1,500</td><td>$43.80</td><td>$66.30</td><td>$5.00</td><td>$38.80</td></tr>
<tr><td>$3,000</td><td>$87.30</td><td>$132.30</td><td>$5.00</td><td>$82.30</td></tr>
<tr><td>$4,750</td><td>$138.05</td><td>$209.30</td><td>$5.00</td><td>$133.05</td></tr>
</tbody></table></div>

<h2>更容易被忽视的两项隐性成本：退款不退费与扣款失败</h2>
<p>大多数老板只盯着表层单笔 $0.30 差价，却忽略了更大的两项隐性成本。第一项是退款不退手续费——参考 <a href="https://support.stripe.com/questions/understanding-fees-for-refunded-payments" target="_blank" rel="noopener">Stripe 退款费用说明</a> 与 <a href="https://www.paypal.com/us/webapps/mpp/merchant-fees" target="_blank" rel="noopener">PayPal 商户费率政策</a>，多数通道在全额退款时不会返还原有的收单手续费。若一笔 $1,200 的订金在 48 小时内取消并全额退回，商家在零毛利情况下依然净亏约 $35.10 手续费。</p>
<p>第二项是失败扣款的人工追回成本。当期数过多（比如拆成 6 期）且碰到买家换卡或风控拦截时，客服往往要花 15–25 分钟发邮件提醒、重发账单和协调仓库暂缓。按每小时 $40 人力成本折算，一次人工补救就是 $10–$17，远远高于省那一点点费率差。把分期精简为清晰的 2–4 个阶段，才是降低综合成本最有效的方法。</p>

<div class="db-table-wrap"><table class="db-table">
<thead><tr><th>隐性损耗项</th><th>单次典型成本</th><th>常见发生比例</th><th>低成本预防措施</th></tr></thead>
<tbody>
<tr><td>$1,200 订金取消全退</td><td>约 $35.10 手续费不返</td><td>约 3%–6% 定制单</td><td>大额引导银行直扣与明确窗口</td></tr>
<tr><td>第 2 期扣款卡片过期</td><td>$10–$17 客服跟进工时</td><td>约 5%–9% 排期单</td><td>提前 7 天发送付款提醒邮件</td></tr>
<tr><td>拒付争议处理费</td><td>$15.00 争议费加货损</td><td>资料清晰时低于 0.5%</td><td>保留时间戳确认过的排期说明表</td></tr>
<tr><td>托管发票附加费</td><td>常见加收 0.4%–0.5%</td><td>按已付账单计提</td><td>计入综合费率检查上限</td></tr>
</tbody></table></div>

<h2>用 DP06 上限与合法定价保护毛利</h2>
<p>DepositBench 默认将 DP06 综合手续费率警戒线设为 4.5%。对毛利率只有 18%–25% 的批发或代工业务而言，一旦综合费率超过 4%，仅支付环节就会拿走近五分之一毛利。在开启分期选项前，建议先把商品最低支持拆单门槛设在 $250 以上，并将可预期的手续费成本合理计入报价体系。</p>
<p>不要在未核实法规前直接向消费者加收“刷卡附加费”。不同国家和州对附加费的规定差异很大，例如面向欧盟买家需遵循 <a href="https://europa.eu/youreurope/citizens/consumers/shopping/pricing-payments/index_en.htm" target="_blank" rel="noopener">Your Europe 定价与支付规则</a>。更稳妥的做法是统一含费报价，并对愿意采用银行转账结清尾款的客户提供优先排产或免木架费回馈。</p>

<div class="db-table-wrap"><table class="db-table">
<thead><tr><th>收费策略</th><th>毛利影响</th><th>客户阻力</th><th>合规复杂度</th></tr></thead>
<tbody>
<tr><td>将约 2.9%–3.1% 计入定价</td><td>稳定可预期</td><td>最低（报价干净）</td><td>低</td></tr>
<tr><td>订金刷卡 + 尾款银行直扣</td><td>大单省 $17–$133/单</td><td>B2B 客户接受度高</td><td>低（预留 3–5 天到账）</td></tr>
<tr><td>设置 $250 拆单最低门槛</td><td>固定费增量压在 0.4% 内</td><td>低</td><td>低</td></tr>
<tr><td>开放 6 期以上小额拆单</td><td>失败与客服成本明显上升</td><td>中等</td><td>较高（需查披露规则）</td></tr>
</tbody></table></div>

<h2>季度实测案例：100 笔定制餐桌订单的三种通道账单对比</h2>
<p>把费率放到一整个季度的真实订单量里，差距会非常直观。假设一家手工餐桌工作室每季度接 100 笔定制单，均价 $2,800（季度总金额 $280,000）：</p>
<ul>
<li><strong>方案 A（全款刷卡，2.9% + $0.30）</strong>：季度总手续费为 $8,150.00（平均每单 $81.50）。</li>
<li><strong>方案 B（4 期全刷卡：40% 订金 + 3 期 20%）</strong>：每单多 3 笔 $0.30 固定费，整季总手续费 $8,240.00，只比一次付清多 $90.00。</li>
<li><strong>方案 C（40% 刷卡订金 + 60% 尾款走 $5 封顶 ACH）</strong>：订金刷卡手续费 $3,278.00，100 笔 ACH 尾款手续费合计 $500.00，总计仅 $3,778.00——每季度直接省下 $4,372.00，全年省下 $17,488.00！</li>
</ul>
<p>相反，如果是客单价只有 $160 的家居装饰店，强行开放 4 期刷卡除了多付 $90 固定费（占营收 0.56%），还会带来约 7% 的换卡扣款失败率，每月额外多出 2–3 小时客服催款工时。因此，把分期入口限定在 $250 以上高客单商品，既保住了转化，也守住了净利润。</p>
<h2>月底核查收单账单的四步清单</h2>
<p>因为订金和尾款经常跨月到账，财务月底结账前应逐项核对：第一，查看跨境卡订单实际占比（许多商家会低估 10%–20% 的国际卡附加费）；第二，确认托管账单工具是否额外加收 0.4%–0.5% 费用；第三，把拒付处理费与缺少客户排期确认表的订单逐一对应；第四，对单笔尾款超过 $750 的 B2B 客户主动引导银行直扣。</p>
<h2>按月核查实际净入账与排期偏差</h2>
<p>建议财务或店长每月导出一份网关实付结算表，对照原排期模型检查是否存在额外的托管账单费、跨境汇差或未登记退款。所有 DepositBench 计算结果仅供规划参考，正式费率与税务处理请以收单服务商账单及持牌专业人士核定为准。</p>
`,
  faqEn: [
    { q: 'Does splitting an order into 3 payments triple processing fees?', a: 'No. Percentage fees apply to the same gross total; only the small fixed fee ($0.30/tx on standard US card rails) adds once per extra payment.' },
    { q: 'What is the minimum order total where split payments stay efficient?', a: 'Setting a $250 floor keeps extra fixed charges under 0.4% of order revenue for 3- to 4-stage schedules.' },
    { q: 'Why pair a card deposit with an ACH final balance?', a: 'Cards lock orders immediately while ACH (commonly capped at $5.00) saves $17 to $133+ per high-ticket balance above $750.' },
    { q: 'Are gateway fees refunded if a buyer cancels?', a: 'On most major processors, original processing fees are not returned upon refund—always check your processor terms before publishing full-refund text.' },
    { q: 'Why does DP06 flag effective fees above 4.5%?', a: 'Cross-border markups plus extra fixed charges above 4.5% erode net margin rapidly for low-margin custom goods and B2B wholesale orders.' },
    { q: 'Can merchants surcharge card payments automatically?', a: 'Check local laws carefully first; many regions restrict or cap card surcharges. Baking predictable costs into product pricing avoids friction.' },
  ],
  faqZh: [
    { q: '订单拆成 3 笔收款会让手续费翻三倍吗？', a: '不会。百分比费率按订单总额计算，真正多出来的只是每多收一笔的固定费（美国境内卡常规约 +$0.30/笔）。' },
    { q: '多高金额的订单才适合开放分期？', a: '建议至少设在 $250 以上，这样拆成 3–4 期增加的固定费占订单总额不到 0.4%。' },
    { q: '为什么推荐订金刷卡、尾款走银行直扣？', a: '刷卡能立刻锁定排产名额，而大额尾款走单笔封顶 $5 的直扣通道，单笔订单就能省下 $17–$133 以上。' },
    { q: '订单取消退款时，原来的手续费会退吗？', a: '多数主流收单通道在退款时不会返还原有的收单手续费，请在拟定退款条款前先查清所用通道政策。' },
    { q: '为什么 DP06 要提醒综合费率超过 4.5%？', a: '叠加跨境费与固定费超过 4.5% 后，毛利本来就不高的批发与定制订单利润会被迅速侵蚀。' },
    { q: '可以直接向买家加收刷卡手续费吗？', a: '需先核实当地法规，许多地区限制或禁止额外加收刷卡费；将稳定费率合理计入报价更稳妥。' },
  ],
};
