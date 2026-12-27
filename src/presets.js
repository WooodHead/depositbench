/**
 * DepositBench 行业预设与示例订金台账 CSV。
 */
export const PRESETS = [
  {
    id: 'custom-furniture',
    labelEn: 'Custom Sofa ($2,400 · 40% + 2×)',
    labelZh: '定制沙发（$2,400 · 40% 订金 + 2 期）',
    orderTotal: 2400,
    depositPct: 40,
    installments: 2,
    intervalDays: 21,
    shipDay: 45,
    feePct: 2.9,
    feeFixed: 0.3,
    hasLatePolicy: true,
    hasRefundRule: true,
    hasBoundaryNotice: true,
  },
  {
    id: 'wedding-event',
    labelEn: 'Event Package ($4,800 · 30% + 3×)',
    labelZh: '活动策划（$4,800 · 30% 订金 + 3 期）',
    orderTotal: 4800,
    depositPct: 30,
    installments: 3,
    intervalDays: 30,
    shipDay: 90,
    feePct: 2.9,
    feeFixed: 0.3,
    hasLatePolicy: true,
    hasRefundRule: true,
    hasBoundaryNotice: true,
  },
  {
    id: 'b2b-wholesale',
    labelEn: 'Wholesale Run ($9,500 · 50% + 1×)',
    labelZh: 'B2B 批产订单（$9,500 · 50% 订金 + 尾款）',
    orderTotal: 9500,
    depositPct: 50,
    installments: 1,
    intervalDays: 30,
    shipDay: 30,
    feePct: 2.9,
    feeFixed: 0.3,
    hasLatePolicy: true,
    hasRefundRule: false,
    hasBoundaryNotice: true,
  },
];

export const SAMPLE_CSV = `order_id,customer_email,order_total,deposit_paid,balance_due,due_date,status
DB-1001,alice@harborhome.example,2400.00,960.00,1440.00,2027-01-15,pending
DB-1002,ben@oakstudio.example,3200.00,1280.00,1920.00,2026-12-10,pending
DB-1003,carol@northloft.example,1800.00,100.00,1700.00,2027-01-20,pending
DB-1001,alice@harborhome.example,2400.00,960.00,1440.00,2027-01-15,pending
DB-1004,invalid-email,2100.00,840.00,1200.00,2027-02-01,pending
DB-1005,eva@pineworks.example,4500.00,2250.00,2250.00,2026-12-20,paid
DB-1006,=CMD|'calc'!A0,1500.00,600.00,900.00,2027-01-28,pending
DB-1007,grace@ridgecraft.example,2800.00,1120.00,1680.00,,pending`;
