/**
 * 指南 1：定制订单订金比例与现金流排期实务指南。
 */
export default {
  slug: 'custom-order-deposit-percentage-and-cash-flow-guide',
  titleEn: 'Custom Order Deposit Percentages and Milestone Cash-Flow Guide (2026)',
  titleZh: '定制订单订金比例与分阶段回款排期实务指南（2026）',
  descEn: 'Set practical deposit percentages (20%–50%), balance milestones before fulfillment, and late-payment pause windows for custom furniture, jewelry, events, and B2B runs.',
  descZh: '面向定制家具、珠宝、活动策划与 B2B 批产商户，系统说明 20%–50% 订金比例设定、发货前结清节点与逾期暂停制作规则。',
  quickAnswerEn: 'Most custom-order merchants cover upfront material and fabrication risk with a 30% to 50% initial deposit, collect intermediate milestones tied to concrete shop events, and require 100% balance settlement 3 to 7 days before shipping or event delivery. Splitting a $2,400 order into 40% upfront ($960) plus two 30% installments ($720 each) keeps post-ship balance exposure at $0 while raising conversion compared with 100% upfront checkout.',
  quickAnswerZh: '多数高客单定制商户采用 30%–50% 首笔订金覆盖备料与排产风险，中期节点绑定具体生产里程碑，并要求在发货或活动交付前 3–7 天结清全部尾款。以 $2,400 定制沙发订单为例，40% 订金（$960）加两期 30% 尾款（各 $720）可将发货后坏账敞口压到 $0，同时比要求全款预付更有利于下单转化。',
  bodyEn: `
<h2>Why Upfront Deposit Structure Drives Both Conversion and Solvency</h2>
<p>Selling made-to-order furniture, architectural fixtures, bridal jewelry, event packages, or short-run wholesale goods creates an uncomfortable cash-flow timing gap. Suppliers, mills, venues, and contract labor demand payment weeks before the finished item reaches the buyer. Charging 100% upfront protects cash flow on paper, yet high checkout totals above $1,500 frequently stall undecided buyers during comparison shopping. Conversely, collecting only 10% upfront or deferring full invoices until post-delivery leaves a small brand exposed to sudden cancellations, raw-material losses, and expensive dispute recovery.</p>
<p>A well-calibrated deposit and milestone schedule bridges those two competing priorities without introducing consumer-lending complexity. Instead of acting as a bank or financing company, the merchant simply aligns cash inflows with verifiable production costs: procurement of materials on day zero, workshop fabrication at the midpoint, and final inspection plus crating immediately prior to carrier pickup. Public e-commerce marketplace demand underscores how seriously store owners treat this workflow, including listings such as <a href="https://woocommerce.com/products/woocommerce-deposits/" target="_blank" rel="noopener">WooCommerce Deposits</a> ($219/yr) and <a href="https://woocommerce.com/products/ultimate-payment-plans/" target="_blank" rel="noopener">Ultimate Payment Plans</a> ($59/yr), alongside general scheduling guidance from the <a href="https://www.sba.gov/" target="_blank" rel="noopener">U.S. Small Business Administration</a>.</p>
<p>Before publishing any payment plan, verify that every figure remains a straightforward planning estimate tied to clear written terms. Merchants should never represent internal milestone reminders as licensed credit underwriting or interest-bearing consumer loans. Review local consumer-protection disclosure expectations such as <a href="https://www.consumerfinance.gov/rules-policy/regulations/1026/" target="_blank" rel="noopener">CFPB Regulation Z (12 CFR Part 1026)</a> when offering more than four installments or charging any finance fee.</p>

<div class="db-table-wrap"><table class="db-table">
<thead><tr><th>Merchant Vertical</th><th>Typical Order Value</th><th>Upfront Deposit</th><th>Midpoint Stage</th><th>Final Settlement</th><th>Primary Risk Covered</th></tr></thead>
<tbody>
<tr><td>Custom Furniture & Cabinetry</td><td>$1,800 – $6,500</td><td>40% – 50%</td><td>25% – 30% at frame build</td><td>20% – 35% pre-ship</td><td>Hardwood, fabric & freight</td></tr>
<tr><td>Bespoke Jewelry & Watches</td><td>$1,200 – $8,000</td><td>50%</td><td>25% after CAD approval</td><td>25% prior to courier</td><td>Precious metals & stones</td></tr>
<tr><td>Wedding & Corporate Events</td><td>$3,500 – $15,000</td><td>30%</td><td>35% at 60 days out</td><td>35% at 14–30 days out</td><td>Venue & staff lock-in</td></tr>
<tr><td>B2B Private-Label Runs</td><td>$5,000 – $25,000</td><td>50%</td><td>Optional 20% pre-pack</td><td>30% – 50% pre-dispatch</td><td>MOQ tooling & packaging</td></tr>
<tr><td>Local Sign & Fabrication Shops</td><td>$900 – $4,000</td><td>50%</td><td>None (2-stage simple)</td><td>50% prior to install</td><td>Sheet aluminum & acrylic</td></tr>
</tbody></table></div>

<h2>Matching Deposit Floors to Actual Direct Cost Outlays</h2>
<p>Arbitrary deposit numbers like "25% because everyone else uses it" frequently break down when cost structures differ sharply across product lines. A cleaner rule sets the minimum deposit floor at 105% to 115% of non-recoverable day-one outlays: specialized fabric cuts, custom molds, non-refundable venue retainers, and dedicated graphic proofs. If a custom sofa carries $840 in direct timber and textile commitments on a $2,400 retail ticket, a 25% deposit ($600) forces the shop to self-fund $240 per canceled order before cutting a single cushion. Raising the floor to 40% ($960) immediately turns day-one cash positive against raw materials.</p>
<p>Conversely, pushing initial deposits above 75% to 80% often erases the conversion benefit of offering split payments at all. Shoppers facing $1,900 upfront on a $2,400 order rarely view the remaining $500 balance as meaningful relief. Whenever a business requires 80% or more upfront due to thin margins or volatile commodity costs, testing a clean full-payment price with transparent lead-time milestones typically outperforms a heavily skewed split schedule.</p>
<p>Use consistent calendar discipline across every stage. Anchor each due date either to days after order placement (Day 0, Day 21, Day 42) or days before confirmed dispatch (T minus 14, T minus 3). Avoid vague phrases such as "payable midway through production" or "due upon completion," which trigger customer disputes whenever supply chains shift by two weeks. Pair clear dates with concrete <a href="https://stripe.com/docs/disputes" target="_blank" rel="noopener">chargeback prevention documentation</a> showing timestamped customer acceptance of the stage calendar.</p>

<div class="db-table-wrap"><table class="db-table">
<thead><tr><th>Order Total</th><th>Split Pattern</th><th>Day 0 Deposit</th><th>Stage 2 Payment</th><th>Final Pre-Ship</th><th>Post-Ship Exposure</th></tr></thead>
<tbody>
<tr><td>$2,400</td><td>50% + 50% (2-stage)</td><td>$1,200.00</td><td>$1,200.00 (Day 42)</td><td>Cleared Day 42</td><td>$0.00</td></tr>
<tr><td>$2,400</td><td>40% + 30% + 30%</td><td>$960.00</td><td>$720.00 (Day 21)</td><td>$720.00 (Day 42)</td><td>$0.00</td></tr>
<tr><td>$2,400</td><td>30% + 35% + 35%</td><td>$720.00</td><td>$840.00 (Day 21)</td><td>$840.00 (Day 42)</td><td>$0.00</td></tr>
<tr><td>$2,400</td><td>20% + 26.6% × 3</td><td>$480.00</td><td>$640.00 (Day 30)</td><td>$640.00 (Day 90)</td><td>$1,280.00 (ship Day 45)</td></tr>
</tbody></table></div>

<h2>Eliminating Post-Ship Balance Exposure Before Carrier Pickup</h2>
<p>The single costliest mistake in manual deposit plans occurs when installment intervals run past the promised shipment date. Consider the fourth row in the table above: a customer orders a custom sofa scheduled to ship on Day 45 under a 20% deposit plus three monthly installments. When the carrier picks up the crate on Day 45, $1,280—more than half of total order revenue—remains uncollected. If a buyer closes a card, delays payment, or contests quality months later, small merchants rarely possess legal recovery budgets proportional to a $1,280 receivable.</p>
<p>Set rule DP05 as a strict release gate inside fulfillment checklists: warehouse teams print carrier labels only after the remaining order balance reads $0.00. When a custom buyer needs extra calendar time to complete the final milestone, simply pause fabrication scheduling or offer climate-controlled storage hold dates rather than shipping unpaid merchandise. Clear, calm written timelines prevent surprises for both customer service teams and buyers.</p>

<div class="db-table-wrap"><table class="db-table">
<thead><tr><th>Timing Rule</th><th>Recommended Window</th><th>Operational Trigger</th><th>Exception Policy</th></tr></thead>
<tbody>
<tr><td>Order Deposit</td><td>Day 0 (at checkout)</td><td>Releases SKU to procurement queue</td><td>No material purchase before clearance</td></tr>
<tr><td>Automated Reminder 1</td><td>5–7 days before due date</td><td>Email notice with schedule snapshot</td><td>Include direct invoice support contact</td></tr>
<tr><td>Grace Window</td><td>3–5 business days overdue</td><td>Hold production move to next bay</td><td>Notify buyer of shifted ship date</td></tr>
<tr><td>Final Release Gate</td><td>3–7 days prior to pickup</td><td>Confirm $0.00 remaining ledger</td><td>Carrier label blocked until cleared</td></tr>
</tbody></table></div>

<h2>Handling Cancellations, Reschedules, and Lead-Time Shifts Fairly</h2>
<p>Transparent refund and pause rules matter just as much as exact dollar math. Buyers hesitate to pay a $960 deposit if they cannot find answers to two basic questions: what happens if I cancel within 48 hours, and what happens if production materials run two weeks late? Offering a brief 24-to-48-hour cooling-off cancellation window before raw materials are ordered sharply reduces buyer friction without exposing the workshop to sunk costs. After procurement begins, explain clearly in plain language how verified direct material outlays may be retained from the initial deposit if a buyer cancels voluntarily.</p>
<p>Equally important, document what happens when delays originate on the merchant side. Extending payment milestone dates proportionally whenever supplier shipments slip preserves goodwill and keeps documentation consistent if a payment dispute ever arises. Reference clear accounting guidance on unearned customer deposits—such as liability tracking principles outlined in the <a href="https://www.irs.gov/publications/p538" target="_blank" rel="noopener">IRS Publication 538</a>—so your bookkeeper records upfront deposits separately from earned product revenue until fulfillment completes. For international shoppers, confirm local consumer cooling-off rights using official portals such as <a href="https://europa.eu/youreurope/citizens/consumers/shopping/guarantees-returns/index_en.htm" target="_blank" rel="noopener">Your Europe consumer rights</a> before finalizing contract copy.</p>

<div class="db-table-wrap"><table class="db-table">
<thead><tr><th>Cancellation Phase</th><th>Typical Shop Cost Incurred</th><th>Suggested Customer Policy</th><th>Ledger Status</th></tr></thead>
<tbody>
<tr><td>0–48 hrs post-order</td><td>Admin & payment fee only</td><td>Full deposit refund minus stated notice</td><td>Refunded / Closed</td></tr>
<tr><td>Materials ordered, uncut</td><td>Wholesale restock & freight</td><td>Refund less documented supplier fee</td><td>Partial Refund</td></tr>
<tr><td>Active fabrication</td><td>Labor + bespoke materials</td><td>Deposit retained per signed schedule</td><td>Retained / Completed</td></tr>
<tr><td>Merchant delay &gt; 21 days</td><td>Internal scheduling lag</td><td>Option to shift due dates or full refund</td><td>Rescheduled</td></tr>
</tbody></table></div>

<h2>Running Deposit Planning Without Bloating Your Tech Stack</h2>
<p>Merchants often jump straight to installing heavyweight checkout extensions before validating whether split payments genuinely lift completed order volume on their catalog. Starting with a deterministic browser-local calculator lets operations teams test three candidate schedules side by side—say 50/50, 40/30/30, and 30/35/35—measure exact gateway fee drag, review DP01–DP10 policy readiness, and audit existing open order spreadsheets cleanly in minutes. Only after proving buyer appetite on five to ten real high-ticket inquiries should stores decide whether to add automated WooCommerce recurring billing hooks or manage milestone links manually through clean <a href="https://stripe.com/invoicing" target="_blank" rel="noopener">hosted invoice notices</a>.</p>
<p>For practical financial oversight, pair every schedule with a monthly review comparing average time-to-ship against final payment settlement date, overdue balance percentage, and cancellation timing. Remember that DepositBench supplies planning estimates and spreadsheet hygiene checks strictly inside browser memory; confirm formal revenue-recognition treatment, tax liability timing, and buyer contract clauses with a licensed accountant or attorney in your jurisdiction.</p>
`,
  bodyZh: `
<h2>为什么订金比例同时影响成交转化与现金流安全</h2>
<p>经营定制家具、灯具装置、婚庆珠宝、活动策划或 B2B 小批量代工的商户，天然面临一段尴尬的现金流错配期。木材商、面料厂、场地与外包师傅往往要求在交付前数周就先付款，而买家在面对超过 $1,500 的高客单结账页时，如果要求一次性全款预付，很容易在比价阶段流失。反过来，如果只收 10%象征性订金，或者等发货后再催缴全款，一旦遇到临时取消、退货或拒付，小团队立刻承受原料与人工双重亏损。</p>
<p>科学的订金与分阶段回款排期，本质上是把买家的付款节奏与商家真实的备料节点配合好，而不是去做放贷或分期融资。这也是海外独立站生态中订金类工具长期保持高需求的原因，例如 <a href="https://woocommerce.com/products/woocommerce-deposits/" target="_blank" rel="noopener">WooCommerce Deposits</a>（$219/年）与 <a href="https://woocommerce.com/products/ultimate-payment-plans/" target="_blank" rel="noopener">Ultimate Payment Plans</a>（$59/年）均拥有稳定商业受众，而美国小企业管理局 <a href="https://www.sba.gov/" target="_blank" rel="noopener">SBA</a> 也建议在定制业务中优先把回款与阶段成本挂钩。</p>
<p>在向客户公示任何付款排期前，请先确认所有数字仅为订单规划估算参考，不含利息或信贷审批含义。若方案拆分超过 4 期或涉及任何额外融资费率，务必先对照当地消费披露规定，例如 <a href="https://www.consumerfinance.gov/rules-policy/regulations/1026/" target="_blank" rel="noopener">CFPB Regulation Z</a>，避免无意间触碰分期信贷监管要求。</p>

<div class="db-table-wrap"><table class="db-table">
<thead><tr><th>典型行业</th><th>常见客单价</th><th>首笔订金</th><th>中期阶段</th><th>发货前尾款</th><th>主要覆盖风险</th></tr></thead>
<tbody>
<tr><td>定制家具与橱柜</td><td>$1,800 – $6,500</td><td>40% – 50%</td><td>木架完成收 25%–30%</td><td>发货前收 20%–35%</td><td>硬木、布料与干线运费</td></tr>
<tr><td>定制珠宝与腕表</td><td>$1,200 – $8,000</td><td>50%</td><td>图纸确认收 25%</td><td>寄送前收 25%</td><td>贵金属与宝石采购</td></tr>
<tr><td>婚礼与企业活动</td><td>$3,500 – $15,000</td><td>30%</td><td>活动前 60 天收 35%</td><td>前 14–30 天收 35%</td><td>场地与人员档期占用</td></tr>
<tr><td>B2B 贴牌小批产</td><td>$5,000 – $25,000</td><td>50%</td><td>可选包装前收 20%</td><td>出厂前收 30%–50%</td><td>起订量耗材与模具</td></tr>
<tr><td>广告灯箱与门头制作</td><td>$900 – $4,000</td><td>50%</td><td>两段式无需中期</td><td>安装前结清 50%</td><td>铝板、亚克力与喷绘</td></tr>
</tbody></table></div>

<h2>把最低订金底线绑定在不可退回的首日硬成本</h2>
<p>拍脑袋写下“大家都收 25%”往往会埋下隐患，因为不同品类的首日硬成本差距极大。更稳妥的计算法，是把首笔订金下限设为首日不可退回支出的 105%–115%，包括裁剪面料、定制开模、不可退场地费及打样工时。假如一张售价 $2,400 的定制沙发首日需要投入 $840 的木料和布料采购，只收 25%（$600）意味着每取消一单，店铺都要先倒贴 $240；把比例提到 40%（$960），首日现金就能覆盖直接物料。</p>
<p>同时也要注意订金上限。一旦首笔比例超过 75%–80%，分阶段付款对买家的缓解作用基本消失。如果一笔 $2,400 的订单下单就要先付 $1,900，多数客户并不会觉得剩下 $500 有多大吸引力。此时与其保留复杂的拆单流程，不如直接测试清晰工期的全款价格，反而能减少后续催款沟通。</p>
<p>每一个阶段节点都应该写清具体天数，例如下单当日（Day 0）、第 21 天、第 42 天，或预计发货前 7 天，避免使用“做到一半再付”等模糊说法。配合 <a href="https://stripe.com/docs/disputes" target="_blank" rel="noopener">Stripe 拒付证据规范</a> 留存买家确认过的时间表，一旦后续出现争议会清晰很多。</p>

<div class="db-table-wrap"><table class="db-table">
<thead><tr><th>订单总额</th><th>拆分方案</th><th>首笔订金（Day 0）</th><th>中期付款</th><th>发货前尾款</th><th>发货后敞口（假设 Day 45 发货）</th></tr></thead>
<tbody>
<tr><td>$2,400</td><td>50% + 50%（两段）</td><td>$1,200.00</td><td>$1,200.00（第 42 天）</td><td>第 42 天结清</td><td>$0.00</td></tr>
<tr><td>$2,400</td><td>40% + 30% + 30%</td><td>$960.00</td><td>$720.00（第 21 天）</td><td>$720.00（第 42 天）</td><td>$0.00</td></tr>
<tr><td>$2,400</td><td>30% + 35% + 35%</td><td>$720.00</td><td>$840.00（第 21 天）</td><td>$840.00（第 42 天）</td><td>$0.00</td></tr>
<tr><td>$2,400</td><td>20% + 3 期月付</td><td>$480.00</td><td>$640.00（第 30 天）</td><td>$640.00（第 90 天）</td><td>$1,280.00（高风险）</td></tr>
</tbody></table></div>

<h2>把“发货前结清”设为不可绕过的出库条件</h2>
<p>手工管理订金排期时，最容易导致亏损的失误就是让尾款日期拖过发货日期。就像上表第四行那样，订单在第 45 天就交给物流提货，但客户还有 $1,280（超过总价一半）未付。只要客户后续换卡、拖延或借故扣款，中小商家很难投入与金额相匹配的追讨精力。</p>
<p>建议在仓管与客服交接表中把 DP05 设为硬性出库检查项：只有剩余尾款显示为 $0.00 才打印物流面单。若客户临时需要延长尾款时间，礼貌地顺延排产或约定短暂暂存期限，远比先发货再追款安全得多。</p>

<div class="db-table-wrap"><table class="db-table">
<thead><tr><th>时间节点</th><th>推荐窗口</th><th>内部执行动作</th><th>异常处理建议</th></tr></thead>
<tbody>
<tr><td>首笔订金</td><td>下单当日（Day 0）</td><td>到账后转入备料排产队列</td><td>未到账前不锁面料或外采</td></tr>
<tr><td>到期前提醒</td><td>到期前 5–7 天</td><td>邮件附清晰阶段排期表</td><td>写明人工客服联系邮箱</td></tr>
<tr><td>宽限期</td><td>逾期 3–5 个工作日</td><td>暂停流转至下一加工工位</td><td>同步告知发货日相应顺延</td></tr>
<tr><td>出库检查</td><td>预计提货前 3–7 天</td><td>核实尾款余额为 $0.00</td><td>余额未清暂缓打印运单</td></tr>
</tbody></table></div>

<h2>清晰说明取消、顺延与会计归属边界</h2>
<p>如果买家在页面上找不到“下单后反悔怎么办”和“工期延误怎么办”的答案，哪怕订金只收 30% 也会犹豫。开放 24–48 小时的未采购冷静期，能明显降低首单心理负担；进入实际裁剪与外采后，则用直白文字说明可核实的直接材料成本将按约定扣除。反过来，若因商家供应链原因延迟超过约定天数，应同步顺延客户尾款节点，保持公平清楚。</p>
<p>财务记账方面，预收订金在货物交付前属于待履行负债，不应提前计为已完成销售收入，可参考 <a href="https://www.irs.gov/publications/p538" target="_blank" rel="noopener">IRS 第 538 号出版物</a> 的记账原则与会计师核对入账时点。若面向欧盟消费者销售，也应提前核查 <a href="https://europa.eu/youreurope/citizens/consumers/shopping/guarantees-returns/index_en.htm" target="_blank" rel="noopener">Your Europe 消费者权益页</a> 中关于定制商品退换货的法定例外说明。</p>

<div class="db-table-wrap"><table class="db-table">
<thead><tr><th>取消阶段</th><th>商家实际发生成本</th><th>推荐客户处理说明</th><th>台账状态</th></tr></thead>
<tbody>
<tr><td>下单 0–48 小时</td><td>仅人工登记与手续费</td><td>未备料前全额退回订金</td><td>已退款关闭</td></tr>
<tr><td>已外采但未裁剪</td><td>供应商退料与往返运费</td><td>扣除可核实退料费后退还</td><td>部分退款</td></tr>
<tr><td>已进入定制加工</td><td>工时投入与专属切割材料</td><td>按约定保留对应阶段订金</td><td>已核销完成</td></tr>
<tr><td>商家延误超 21 天</td><td>内部排期顺延</td><td>允许顺延付款或全额退还</td><td>排期已顺延</td></tr>
</tbody></table></div>

<h2>先用本地工具算清模型，再决定是否买年费插件</h2>
<p>很多独立站还没验证分期到底能不能提高成交率，就急着装上每年 $59–$219 的结账插件，反而拖慢网站速度并增加版本升级冲突。更理性的顺序是先在本地浏览器把 50/50、40/30/30 与 30/35/35 三组方案并排跑一遍，核算多笔固定手续费损耗、做完 DP01–DP10 检查并把现有订单表审核干净，再用 <a href="https://stripe.com/invoicing" target="_blank" rel="noopener">分阶段账单链接</a> 小规模验证需求，确认订单量足够大再决定是否升级自动化插件。DepositBench 所有计算均仅作规划估算参考，不构成持牌理财、税务或法律合同意见。</p>
`,
  faqEn: [
    { q: 'What is the safest standard deposit percentage for custom goods?', a: 'Between 30% and 50% covers most non-recoverable upfront materials while keeping checkout friction meaningfully lower than 100% upfront payment.' },
    { q: 'Should final balance payments ever fall after the ship date?', a: 'For small custom brands, avoid shipping with open balances whenever possible. Collect final settlement 3 to 7 days before carrier pickup.' },
    { q: 'How many milestone stages should a custom order use?', a: 'Two to four stages (deposit plus 1 to 3 balances) keep bookkeeping clean and minimize extra fixed gateway charges and reminder overhead.' },
    { q: 'Does charging a deposit create consumer-lending compliance duties?', a: 'Plain milestone prepayments with zero interest or finance fees differ from loans, yet offering over four installments or finance charges can trigger disclosures like Regulation Z in the US—verify locally with counsel.' },
    { q: 'Should merchants offer a 48-hour cancellation window?', a: 'Yes, before materials are purchased or cut. A brief cooling-off notice raises buyer trust without exposing the workshop to sunk costs.' },
    { q: 'Can DepositBench process customer payments directly?', a: 'No. DepositBench runs 100% in browser memory for schedule planning, policy checks, CSV audits, and <2 KB customer schedule tables.' },
  ],
  faqZh: [
    { q: '定制商品最稳妥的订金比例是多少？', a: '通常建议 30%–50%，既能覆盖前期不可退回的备料支出，也比全款预付更容易促进高客单下单。' },
    { q: '尾款可以安排在发货之后再收吗？', a: '对中小定制品牌来说不建议。尽量把全部尾款安排在物流提货前 3–7 天结清，避免货权转移后的追款风险。' },
    { q: '一个订单拆成几期最合适？', a: '通常拆成 2–4 个阶段（首笔订金加 1–3 期尾款）最清晰，也能避免过多固定单笔手续费和催款负担。' },
    { q: '收订金会涉及消费信贷监管吗？', a: '无息且不收融资费的预付排期通常不同于放贷，但若超过 4 期或加收分期费可能触发本地披露规定，请提前向当地专业人士核实。' },
    { q: '是否需要给买家留 48 小时冷静期？', a: '在尚未外采和裁剪前提供简短的 24–48 小时无责取消窗口，通常能显著提高客户下单信心且零材料损失。' },
    { q: 'DepositBench 会代收客户订金吗？', a: '不会。所有运算与表格审核均在本地浏览器完成，不代收资金、不托管款项，也不连接支付网关扣款。' },
  ],
};
