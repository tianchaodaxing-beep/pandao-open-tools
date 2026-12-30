(function (root) {
  "use strict";

  const CATEGORIES = [
    { id: "finance", label: "经营与财务", labelEn: "Business & finance", radar: "finance" },
    { id: "sales", label: "采购与销售", labelEn: "Sourcing & sales", radar: "sales" },
    { id: "delivery", label: "项目与工时", labelEn: "Delivery & time", radar: "team" },
    { id: "team", label: "协作与资料", labelEn: "Teamwork & docs", radar: "team" },
    { id: "rescue", label: "专业修复", labelEn: "Specialist rescue", radar: "specialist" },
    { id: "batch", label: "媒体与批处理", labelEn: "Media & batch", radar: "specialist" },
  ];

  const RADAR_SEGMENTS = [
    { id: "finance", label: "经营与财务", labelEn: "Business & finance", tone: "gold" },
    { id: "sales", label: "采购与销售", labelEn: "Sourcing & sales", tone: "blue" },
    { id: "team", label: "协作与资料", labelEn: "Teamwork & docs", tone: "green" },
    { id: "specialist", label: "专业修复与批处理", labelEn: "Specialist & batch", tone: "violet" },
  ];

  const CATALOG = [
    { id: "pandao-profit", name: "成本与利润测算器", nameEn: "Cost and profit calculator", desc: "单品测算、批量表格计算与价格情景比较。", descEn: "Calculate individual or batch profitability and compare price scenarios.", category: "finance", kind: "browser", symbol: "¥", featured: true, open: "https://tianchaodaxing-beep.github.io/pandao-profit/", repo: "https://github.com/tianchaodaxing-beep/pandao-profit" },
    { id: "pandao-quote", name: "报价单生成器", nameEn: "Quote generator", desc: "编辑报价项目、折扣和税率，打印或导出报价单。", descEn: "Edit quote lines, discounts and tax, then print or export the quote.", category: "finance", kind: "browser", symbol: "▤", featured: true, open: "https://tianchaodaxing-beep.github.io/pandao-quote/", repo: "https://github.com/tianchaodaxing-beep/pandao-quote" },
    { id: "pandao-meeting", name: "会议与任务整理工具", nameEn: "Meeting and task organizer", desc: "提取会议行动项，编辑负责人和截止日期后导出。", descEn: "Extract meeting action items, edit owners and due dates, then export.", category: "team", kind: "browser", symbol: "▣", featured: true, open: "https://tianchaodaxing-beep.github.io/pandao-meeting/", repo: "https://github.com/tianchaodaxing-beep/pandao-meeting" },
    { id: "pandao-schedule", name: "项目工期排程工具", nameEn: "Project schedule planner", desc: "录入工作天数和前置任务，生成日期排程、关键路径与逾期风险。", descEn: "Enter working days and predecessors to get dated schedules, the critical path and overdue risk.", category: "delivery", kind: "browser", symbol: "▥", featured: true, open: "https://tianchaodaxing-beep.github.io/pandao-schedule/", repo: "https://github.com/tianchaodaxing-beep/pandao-schedule" },
    { id: "pandao-funnel", name: "客户转化分析器", nameEn: "Customer funnel analyzer", desc: "按同一统计范围录入客户阶段人数，比较转化率、客单价与每条线索价值。", descEn: "Enter stage counts for one scope and compare conversion, average order value and value per lead.", category: "sales", kind: "browser", symbol: "▽", featured: true, open: "https://tianchaodaxing-beep.github.io/pandao-funnel/", repo: "https://github.com/tianchaodaxing-beep/pandao-funnel" },
    { id: "pandao-timesheet", name: "工时与服务费用计算器", nameEn: "Timesheet and service fee calculator", desc: "记录人员与项目工时，汇总可计费工时、利用率与服务费用。", descEn: "Log hours by person and project, then total billable hours, utilization and fees.", category: "delivery", kind: "browser", symbol: "◴", featured: true, open: "https://tianchaodaxing-beep.github.io/pandao-timesheet/", repo: "https://github.com/tianchaodaxing-beep/pandao-timesheet" },
    { id: "pandao-cashflow", name: "现金流预算工具", nameEn: "Cash flow budget planner", desc: "编排月度收入和支出，查看月底余额与资金缺口。", descEn: "Plan monthly income and expenses, then review closing balances and shortfalls.", category: "finance", kind: "browser", symbol: "◈", open: "https://tianchaodaxing-beep.github.io/pandao-cashflow/", repo: "https://github.com/tianchaodaxing-beep/pandao-cashflow" },
    { id: "pandao-receivables", name: "应收账款账龄助手", nameEn: "Receivables aging helper", desc: "按统计日期查看未收金额、逾期账龄和客户余额。", descEn: "Review unpaid amounts, overdue aging and customer balances as of a date.", category: "finance", kind: "browser", symbol: "◷", open: "https://tianchaodaxing-beep.github.io/pandao-receivables/", repo: "https://github.com/tianchaodaxing-beep/pandao-receivables" },
    { id: "pandao-inventory", name: "库存与补货助手", nameEn: "Inventory and replenishment helper", desc: "根据销量、库存和采购周期计算补货数量。", descEn: "Calculate replenishment quantities from sales, stock and lead times.", category: "sales", kind: "browser", symbol: "▦", open: "https://tianchaodaxing-beep.github.io/pandao-inventory/", repo: "https://github.com/tianchaodaxing-beep/pandao-inventory" },
    { id: "pandao-suppliers", name: "供应商评分比较器", nameEn: "Supplier score comparator", desc: "设置价格、质量、交期和服务权重，比较供应商评分。", descEn: "Set price, quality, delivery and service weights to compare suppliers.", category: "sales", kind: "browser", symbol: "◫", open: "https://tianchaodaxing-beep.github.io/pandao-suppliers/", repo: "https://github.com/tianchaodaxing-beep/pandao-suppliers" },
    { id: "pandao-knowledge", name: "企业资料检索工具", nameEn: "Local document search", desc: "检索本机资料，显示原文、文件名和行号。", descEn: "Search local documents and show the source text, file name and line numbers.", category: "team", kind: "browser", symbol: "◪", open: "https://tianchaodaxing-beep.github.io/pandao-knowledge/", repo: "https://github.com/tianchaodaxing-beep/pandao-knowledge" },
    { id: "pandao-reconcile", name: "表格清洗与对账工具", nameEn: "Spreadsheet cleanup and reconciliation", desc: "清洗重复行，匹配两份表格并导出差异。", descEn: "Clean duplicate rows, match two spreadsheets and export differences.", category: "team", kind: "browser", symbol: "◧", open: "https://tianchaodaxing-beep.github.io/pandao-reconcile/", repo: "https://github.com/tianchaodaxing-beep/pandao-reconcile" },
    { id: "pandao-drill-origin-rescue", name: "Drill Origin Rescue", nameEn: "Drill Origin Rescue", desc: "Find a distinct drill origin offset against Gerber copper, keep hole sizes, and export an offline visual review draft.", descEn: "Find a distinct drill origin offset against Gerber copper, keep hole sizes, and export an offline visual review draft.", category: "rescue", kind: "browser", symbol: "DR", open: "https://tianchaodaxing-beep.github.io/pandao-drill-origin-rescue/#demo", repo: "https://github.com/tianchaodaxing-beep/pandao-drill-origin-rescue" },
    { id: "pandao-bcf-link-rescue", name: "BCF Link Rescue", nameEn: "BCF Link Rescue", desc: "Recover component references after IFC reexports, preserve the original issue history, and export a local BCF review draft.", descEn: "Recover component references after IFC reexports, preserve the original issue history, and export a local BCF review draft.", category: "rescue", kind: "browser", symbol: "BC", open: "https://tianchaodaxing-beep.github.io/pandao-bcf-link-rescue/#demo", repo: "https://github.com/tianchaodaxing-beep/pandao-bcf-link-rescue" },
    { id: "pandao-artwork-code-audit", name: "Artwork Code Audit", nameEn: "Artwork Code Audit", desc: "Check packaging proofs against approved GTINs, find wrong-product codes and missing pages, then export an annotated review packet locally.", descEn: "Check packaging proofs against approved GTINs, find wrong-product codes and missing pages, then export an annotated review packet locally.", category: "rescue", kind: "browser", symbol: "AC", open: "https://tianchaodaxing-beep.github.io/pandao-artwork-code-audit/", repo: "https://github.com/tianchaodaxing-beep/pandao-artwork-code-audit" },
    { id: "pandao-backup-audio-rescue", name: "Backup Audio Rescue", nameEn: "Backup Audio Rescue", desc: "Recover missing speech from a backup WAV, align start times and clock drift, compare repairs and export the selected sections locally.", descEn: "Recover missing speech from a backup WAV, align start times and clock drift, compare repairs and export the selected sections locally.", category: "rescue", kind: "browser", symbol: "AR", open: "https://tianchaodaxing-beep.github.io/pandao-backup-audio-rescue/", repo: "https://github.com/tianchaodaxing-beep/pandao-backup-audio-rescue" },
    { id: "pandao-route-photo-pack", name: "Route Photo Pack", nameEn: "Route Photo Pack", desc: "Turn inspection photos into station-named copies, a printable photo register and a list of route intervals without photos.", descEn: "Turn inspection photos into station-named copies, a printable photo register and a list of route intervals without photos.", category: "batch", kind: "browser", symbol: "RP", open: "https://tianchaodaxing-beep.github.io/pandao-route-photo-pack/", repo: "https://github.com/tianchaodaxing-beep/pandao-route-photo-pack" },
    { id: "pandao-caption-conform", name: "Caption Conform", nameEn: "Caption Conform", desc: "Move reviewed subtitles to a revised video edit. Keep approved wording, review cut sentences and download all caption files together.", descEn: "Move reviewed subtitles to a revised video edit. Keep approved wording, review cut sentences and download all caption files together.", category: "batch", kind: "browser", symbol: "CC", open: "https://tianchaodaxing-beep.github.io/pandao-caption-conform/", repo: "https://github.com/tianchaodaxing-beep/pandao-caption-conform" },
    { id: "pandao-revision-inbox", name: "Revision Inbox", nameEn: "Revision Inbox", desc: "Match PDF pages across renamed files and reordered releases. Review visual changes, additions and removals in one packet.", descEn: "Match PDF pages across renamed files and reordered releases. Review visual changes, additions and removals in one packet.", category: "team", kind: "browser", symbol: "▱", open: "https://tianchaodaxing-beep.github.io/pandao-revision-inbox/", repo: "https://github.com/tianchaodaxing-beep/pandao-revision-inbox" },
    { id: "pandao-delivery-pack", name: "交付包自动组装", nameEn: "Delivery pack assembler", desc: "按交付清单挑选最新资料、检查缺件与版本冲突，为齐全项目生成独立交付包。", descEn: "Pick the latest files from a delivery list, check missing items and version conflicts, then build per-project delivery packs.", category: "delivery", kind: "browser", symbol: "▰", open: "https://tianchaodaxing-beep.github.io/pandao-delivery-pack/", repo: "https://github.com/tianchaodaxing-beep/pandao-delivery-pack" },
    { id: "pandao-request-batch", name: "网页批量查询", nameEn: "Batch web queries", desc: "将网页读取请求转为参数表驱动的批量查询，支持分页、续跑、去重及导出核对，提供本机中文页面。", descEn: "Turn web read requests into parameter-driven batch queries with paging, resume, de-duplication and export checks.", category: "batch", kind: "local", symbol: "↗", open: "https://github.com/tianchaodaxing-beep/pandao-request-batch/releases/latest", repo: "https://github.com/tianchaodaxing-beep/pandao-request-batch" },
    { id: "pandao-fault-locator", name: "故障定位工具", nameEn: "Fault locator", desc: "自动缩减复现故障所需的记录和字段，支持文本、CSV、JSON、Excel，生成可重复核对的样本与中文结论。", descEn: "Shrink the records and fields needed to reproduce a fault across text, CSV, JSON and Excel, then export a repeatable sample.", category: "batch", kind: "local", symbol: "↗", open: "https://github.com/tianchaodaxing-beep/pandao-fault-locator/releases/latest", repo: "https://github.com/tianchaodaxing-beep/pandao-fault-locator" },
    { id: "pandao-reprokit", name: "故障缩减工具", nameEn: "Fault reducer", desc: "基于 Picire 二次开发：保留文件结构，自动缩减故障样本，核对同一错误并生成中文复现结论。", descEn: "Built on Picire: keep the file structure, shrink the failing sample, verify the same error and write the reproduction notes.", category: "batch", kind: "local", symbol: "↗", open: "https://github.com/tianchaodaxing-beep/pandao-reprokit/releases/latest", repo: "https://github.com/tianchaodaxing-beep/pandao-reprokit" },
    { id: "pandao-product-publisher", name: "商品发布工具", nameEn: "Product publisher", desc: "读取商品资料，自动上传图片、填写商品与规格，批量发布并核对平台结果。支持 Coupang 与 WooCommerce。", descEn: "Read product data, upload images, fill products and variants, publish in batches and verify platform results for Coupang and WooCommerce.", category: "sales", kind: "local", symbol: "↗", open: "https://github.com/tianchaodaxing-beep/pandao-product-publisher/releases/latest", repo: "https://github.com/tianchaodaxing-beep/pandao-product-publisher" },
  ];

  const BUSINESS_IDS = new Set([
    "pandao-profit", "pandao-quote", "pandao-meeting", "pandao-schedule", "pandao-funnel", "pandao-timesheet",
    "pandao-cashflow", "pandao-receivables", "pandao-inventory", "pandao-suppliers", "pandao-knowledge", "pandao-reconcile",
  ]);
  for (const tool of CATALOG) tool.suite = BUSINESS_IDS.has(tool.id) ? "business" : "specialist";

  const TOOL_MAP = Object.fromEntries(CATALOG.map((t) => [t.id, t]));

  const SCENARIOS = [
    {
      id: "profit",
      label: "算利润定价",
      labelEn: "Pricing & profit",
      short: "保本价与广告余量",
      shortEn: "Break-even & ad cap",
      toolId: "pandao-profit",
      chartId: "profit",
      defaultIndex: 5,
      category: "finance",
      eyebrow: "场景 01 · 利润与广告边界",
      eyebrowEn: "SCENARIO 01 · PROFIT & AD CAP",
      headline: "降价促销后，广告还能花多少才不亏？",
      headlineEn: "After a price cut, how much ad spend stays profitable?",
      summary: "把采购、物流、平台佣金与固定费放进同一条盈亏曲线，直接标出保本售价和广告可再花上限。",
      summaryEn: "Put purchase, shipping, platform fees and fixed costs on one profit curve to read break-even price and remaining ad cap.",
      kpis: [
        { label: "当前净利润", labelEn: "Net profit", value: "¥6,000", valueEn: "¥6,000", tone: "blue" },
        { label: "保本售价线", labelEn: "Break-even price", value: "¥53.3", valueEn: "¥53.3", tone: "neutral" },
        { label: "广告可再花", labelEn: "Ad headroom", value: "¥6,000", valueEn: "¥6,000", tone: "positive" },
      ],
    },
    {
      id: "inventory",
      label: "防断货补货",
      labelEn: "Stock & reorder",
      short: "在途批次与断货日",
      shortEn: "Batches & stockout",
      toolId: "pandao-inventory",
      chartId: "inventory",
      defaultIndex: 4,
      category: "sales",
      eyebrow: "场景 02 · 到货排程与风控",
      eyebrowEn: "SCENARIO 02 · STOCKOUT GUARD",
      headline: "在途货没到之前，会不会断货、断几天？",
      headlineEn: "Will stock run out before incoming batches arrive?",
      summary: "按批次导入到货日与数量并逐日扣减销量，对比按期与延迟到货曲线，提前锁定首个缺货日与应加急件数。",
      summaryEn: "Track incoming batches day by day against sales, comparing on-time vs. delayed arrivals to catch stockout days early.",
      kpis: [
        { label: "首个缺货日", labelEn: "First stockout", value: "第 10 天", valueEn: "Day 10", tone: "risk" },
        { label: "延迟断货天数", labelEn: "Delayed gap", value: "3 天", valueEn: "3 days", tone: "warn" },
        { label: "建议加急补货", labelEn: "Urgent order", value: "120 件", valueEn: "120 units", tone: "blue" },
      ],
    },
    {
      id: "reconcile",
      label: "查少收款对账",
      labelEn: "Reconcile gaps",
      short: "原表行号与少收差额",
      shortEn: "Row-level shortfall",
      toolId: "pandao-reconcile",
      chartId: "reconcile",
      defaultIndex: 3,
      category: "team",
      eyebrow: "场景 03 · 流水核对与差额追溯",
      eyebrowEn: "SCENARIO 03 · SETTLEMENT AUDIT",
      headline: "平台结算单少收的钱，具体藏在哪几行？",
      headlineEn: "Which exact rows hide the missing settlement amount?",
      summary: "保留源表名与原行号逐期核对账单应收与实收，直接定位拆单漏结、手续费差异与未核销退款。",
      summaryEn: "Keep source file names and row numbers while matching billed vs. settled totals to isolate split orders and fee gaps.",
      kpis: [
        { label: "累计少收差额", labelEn: "Unexplained gap", value: "-¥3,360", valueEn: "-¥3,360", tone: "risk" },
        { label: "待核异常原行", labelEn: "Flagged rows", value: "9 行", valueEn: "9 rows", tone: "warn" },
        { label: "最大单期缺口", labelEn: "Peak shortfall", value: "-¥1,860", valueEn: "-¥1,860", tone: "blue" },
      ],
    },
    {
      id: "cashflow",
      label: "管现金流",
      labelEn: "Cash flow",
      short: "月中余额与预留线",
      shortEn: "Reserve floor check",
      toolId: "pandao-cashflow",
      chartId: "cashflow",
      defaultIndex: 3,
      category: "finance",
      eyebrow: "场景 04 · 资金安全与回款节奏",
      eyebrowEn: "SCENARIO 04 · CASH RUNWAY",
      headline: "月底看似有钱，月中哪一天会先跌破预留？",
      headlineEn: "Which mid-month date dips below the cash reserve first?",
      summary: "对比按时回款与延期回款的余额走势，在跌破最低预留红线前标出最大资金缺口与安排付款节点。",
      summaryEn: "Compare on-time vs. delayed collections against your minimum cash reserve to spot funding gaps before payables hit.",
      kpis: [
        { label: "最低安全余额", labelEn: "Lowest balance", value: "¥6.4万", valueEn: "¥64k", tone: "risk" },
        { label: "首次低于预留", labelEn: "First dip", value: "2 月中旬", valueEn: "Mid-Feb", tone: "warn" },
        { label: "最大资金缺口", labelEn: "Max shortfall", value: "¥1.6万", valueEn: "¥16k", tone: "blue" },
      ],
    },
    {
      id: "quote",
      label: "做防亏报价",
      labelEn: "Safe quoting",
      short: "阶梯折扣与内部底价",
      shortEn: "Tiered floor guard",
      toolId: "pandao-quote",
      chartId: "profit",
      defaultIndex: 4,
      category: "finance",
      eyebrow: "场景 05 · 客户报价与底价防线",
      eyebrowEn: "SCENARIO 05 · MARGIN-SAFE QUOTES",
      headline: "客户要求阶梯折扣时，哪几行已逼近内部底价？",
      headlineEn: "Which discounted quote lines cross your internal floor?",
      summary: "按商品编号校对阶梯折扣后的盈亏余量，导出客户报价单、表格与 PDF 时自动剥离内部底价字段。",
      summaryEn: "Verify tiered discounts against internal unit floors by SKU while keeping all internal cost columns out of customer exports.",
      kpis: [
        { label: "九折试算净利", labelEn: "10%-off profit", value: "¥4,920", valueEn: "¥4,920", tone: "blue" },
        { label: "内部底价护栏", labelEn: "Floor price", value: "¥53.3", valueEn: "¥53.3", tone: "neutral" },
        { label: "对外导出边界", labelEn: "Client output", value: "零底价露出", valueEn: "Costs hidden", tone: "positive" },
      ],
    },
    {
      id: "funnel",
      label: "看获客转化",
      labelEn: "Funnel & CAC",
      short: "三段转化与获客上限",
      shortEn: "Stage drop & CAC",
      toolId: "pandao-funnel",
      chartId: "profit",
      defaultIndex: 5,
      category: "sales",
      eyebrow: "场景 06 · 转化率与获客成本复查",
      eyebrowEn: "SCENARIO 06 · FUNNEL EFFICIENCY",
      headline: "成交多不代表获客便宜，哪段漏斗最先拖后腿？",
      headlineEn: "Where does funnel drop-off inflate acquisition cost?",
      summary: "按渠道统计线索到成交三段转化率、客单价与每条线索价值，并对照单品广告余量筛出优先复查渠道。",
      summaryEn: "Track stage-by-stage conversion, AOV and value per lead against unit ad headroom to prioritize channel reviews.",
      kpis: [
        { label: "整体成交转化", labelEn: "Win rate", value: "8.5%", valueEn: "8.5%", tone: "blue" },
        { label: "单条线索价值", labelEn: "Value / lead", value: "¥102", valueEn: "¥102", tone: "positive" },
        { label: "优先复查环节", labelEn: "Key bottleneck", value: "报价→成交", valueEn: "Quote → Win", tone: "warn" },
      ],
    },
  ];

  const PREVIEW_CHARTS = {
    profit: {
      id: "profit",
      toolId: "pandao-profit",
      tabLabel: "定价盈亏趋势",
      tabLabelEn: "Pricing P&L",
      title: "定价盈亏趋势 · 单品 100 件标准测算曲线",
      titleEn: "Pricing P&L Curve · 100-Unit Profit & Break-Even View",
      primaryName: "预计净利润",
      primaryNameEn: "Projected net profit",
      secondaryName: null,
      secondaryNameEn: null,
      yMin: -2000,
      yMax: 10000,
      yTicks: [10000, 6000, 2000, 0, -2000],
      yFormat: (v, lang) => (v === 0 ? "¥0" : (v > 0 ? "¥" : "-¥") + Math.abs(v).toLocaleString("en-US")),
      threshold: { value: 0, label: "盈亏平衡线 ¥0", labelEn: "Break-even ¥0", tone: "risk" },
      defaultIndex: 5,
      caption: "移动光标查看各定价档位的净利润、利润率与广告可再花上限；点击下方按钮直接进入测算器调参。",
      captionEn: "Hover across price tiers to inspect net profit, margin and remaining ad headroom, or jump straight into the calculator.",
      points: [
        { x: "¥40", xEn: "¥40", primary: -1200, status: "risk", tag: "低于保本价", tagEn: "Below floor", detail: "利润率 -30.0% · 广告余量 ¥0", detailEn: "Margin -30.0% · Ad headroom ¥0" },
        { x: "¥53.3", xEn: "¥53.3", primary: 0, status: "warn", tag: "保本临界点", tagEn: "Break-even", detail: "收支平衡 · 覆盖采购物流与固定费", detailEn: "Zero profit · Covers all unit & fixed costs" },
        { x: "¥70", xEn: "¥70", primary: 1500, status: "normal", tag: "引流低价档", tagEn: "Entry tier", detail: "利润率 21.4% · 广告可再花 ¥1,500", detailEn: "Margin 21.4% · Ad headroom ¥1,500" },
        { x: "¥90", xEn: "¥90", primary: 3300, status: "normal", tag: "常规促销档", tagEn: "Promo tier", detail: "利润率 36.7% · 广告可再花 ¥3,300", detailEn: "Margin 36.7% · Ad headroom ¥3,300" },
        { x: "¥108", xEn: "¥108", primary: 4920, status: "normal", tag: "九折活动价", tagEn: "-10% price", detail: "利润率 45.6% · 广告可再花 ¥4,920", detailEn: "Margin 45.6% · Ad headroom ¥4,920" },
        { x: "¥120", xEn: "¥120", primary: 6000, status: "focus", tag: "当前基准定价", tagEn: "Current price", detail: "利润率 50.0% · 广告可再花 ¥6,000", detailEn: "Margin 50.0% · Ad headroom ¥6,000" },
        { x: "¥132", xEn: "¥132", primary: 7080, status: "positive", tag: "上调 10% 档", tagEn: "+10% price", detail: "利润率 53.6% · 广告可再花 ¥7,080", detailEn: "Margin 53.6% · Ad headroom ¥7,080" },
        { x: "¥150", xEn: "¥150", primary: 8700, status: "positive", tag: "高溢价试探", tagEn: "Premium tier", detail: "利润率 58.0% · 广告可再花 ¥8,700", detailEn: "Margin 58.0% · Ad headroom ¥8,700" },
      ],
      formatPrimary: (v) => (v < 0 ? "-¥" : "¥") + Math.abs(v).toLocaleString("en-US"),
    },
    inventory: {
      id: "inventory",
      toolId: "pandao-inventory",
      tabLabel: "库存到货曲线",
      tabLabelEn: "Stock trajectory",
      title: "库存到货曲线 · 21 天正常到货 vs 延迟到货推演",
      titleEn: "21-Day Stock Curve · On-Time vs. Delayed Arrival",
      primaryName: "按期到货结存",
      primaryNameEn: "On-time stock",
      secondaryName: "延迟 4 天结存",
      secondaryNameEn: "Delayed (+4d) stock",
      secondaryTone: "risk",
      yMin: -80,
      yMax: 320,
      yTicks: [300, 200, 100, 0, -80],
      yFormat: (v, lang) => (lang === "en" ? v + " u" : v + " 件"),
      threshold: { value: 100, label: "安全库存 100 件", labelEn: "Safety 100 u", tone: "warn" },
      zeroLine: true,
      defaultIndex: 4,
      caption: "蓝线为在途按期到仓走势，红虚线为延迟 4 天情形；迟到的货无法抹掉第 10–12 天缺货缺口。",
      captionEn: "Blue shows on-time replenishment; dashed coral shows a 4-day delay where late arrivals cannot erase prior stockout days.",
      points: [
        { x: "第1天", xEn: "Day 1", primary: 210, secondary: 210, status: "normal", tag: "期初现货充足", tagEn: "Opening stock", detail: "日均消耗 25 件 · 可售约 8.4 天", detailEn: "25 u/day sales · ~8.4 days cover" },
        { x: "第4天", xEn: "Day 4", primary: 135, secondary: 135, status: "normal", tag: "正常消耗中", tagEn: "Normal draw", detail: "高于安全库存 100 件", detailEn: "Above 100-unit safety threshold" },
        { x: "第7天", xEn: "Day 7", primary: 60, secondary: 60, status: "warn", tag: "跌破安全线", tagEn: "Below safety", detail: "需确认首批在途 260 件物流节点", detailEn: "Verify batch #1 (260 u) transit status" },
        { x: "第9天", xEn: "Day 9", primary: 270, secondary: 10, status: "warn", tag: "按期到仓分叉点", tagEn: "Arrival split", detail: "按期 +260 到仓 · 若延期次日即断货", detailEn: "On-time +260 lands; delay runs dry next day" },
        { x: "第11天", xEn: "Day 11", primary: 220, secondary: -40, status: "risk", tag: "延迟场景断货第 2 天", tagEn: "Delay stockout", detail: "缺口 40 件 · 建议提前加急 120 件", detailEn: "40 u short · Expedite 120 units ahead" },
        { x: "第13天", xEn: "Day 13", primary: 170, secondary: 170, status: "normal", tag: "延迟批补货入仓", tagEn: "Delayed arrival", detail: "库存回正 · 但已发生 3 天缺货损失", detailEn: "Stock recovers after 3 lost stockout days" },
        { x: "第17天", xEn: "Day 17", primary: 70, secondary: 70, status: "warn", tag: "触发下轮补货", tagEn: "Next reorder", detail: "接近下一周期补货触发库存", detailEn: "Approaching next reorder trigger point" },
        { x: "第21天", xEn: "Day 21", primary: 190, secondary: 190, status: "positive", tag: "二批到仓企稳", tagEn: "Batch #2 landed", detail: "二批 +220 到仓 · 可售回升至 7.6 天", detailEn: "Batch #2 (+220) restores 7.6 days cover" },
      ],
      formatPrimary: (v, lang) => (lang === "en" ? v + " units" : v + " 件"),
      formatSecondary: (v, lang) => (lang === "en" ? v + " units" : v + " 件"),
    },
    reconcile: {
      id: "reconcile",
      toolId: "pandao-reconcile",
      tabLabel: "对账收支差额",
      tabLabelEn: "Settlement gaps",
      title: "对账收支差额 · 连续 8 期账单应收 vs 平台实收",
      titleEn: "Settlement Audit · 8-Period Billed vs. Received",
      primaryName: "平台实收金额",
      primaryNameEn: "Actual settled",
      secondaryName: "账单应收金额",
      secondaryNameEn: "Billed expected",
      secondaryTone: "slate",
      showGapBars: true,
      yMin: 16000,
      yMax: 29000,
      yTicks: [28000, 24000, 20000, 16000],
      yFormat: (v, lang) => (lang === "en" ? "¥" + (v / 1000).toFixed(0) + "k" : "¥" + (v / 10000).toFixed(1) + "万"),
      threshold: null,
      defaultIndex: 3,
      caption: "灰蓝虚线为账单应收，蓝实线为平台实收；红点与竖条标出少收差额，可在对账工具展开原表行号。",
      captionEn: "Dashed slate shows billed totals; blue shows settled cash. Coral markers highlight gaps traceable to exact source rows.",
      points: [
        { x: "W1", xEn: "W1", primary: 18400, secondary: 18400, status: "positive", tag: "核对一致", tagEn: "Matched", detail: "差额 ¥0 · 0 条异常行", detailEn: "Gap ¥0 · 0 flagged rows" },
        { x: "W2", xEn: "W2", primary: 21280, secondary: 21600, status: "warn", tag: "手续费偏差", tagEn: "Fee variance", detail: "少收 -¥320 · 对应源表 2 行", detailEn: "Short -¥320 · 2 source rows" },
        { x: "W3", xEn: "W3", primary: 19800, secondary: 19800, status: "positive", tag: "核对一致", tagEn: "Matched", detail: "差额 ¥0 · 0 条异常行", detailEn: "Gap ¥0 · 0 flagged rows" },
        { x: "W4", xEn: "W4", primary: 22640, secondary: 24500, status: "risk", tag: "拆单漏结异常", tagEn: "Split-order gap", detail: "少收 -¥1,860 · 对应源表 4 行待追回", detailEn: "Short -¥1,860 · 4 rows to recover" },
        { x: "W5", xEn: "W5", primary: 21540, secondary: 22100, status: "warn", tag: "退款未核销", tagEn: "Unmatched refund", detail: "少收 -¥560 · 对应源表 1 行", detailEn: "Short -¥560 · 1 source row" },
        { x: "W6", xEn: "W6", primary: 26200, secondary: 26200, status: "positive", tag: "核对一致", tagEn: "Matched", detail: "差额 ¥0 · 0 条异常行", detailEn: "Gap ¥0 · 0 flagged rows" },
        { x: "W7", xEn: "W7", primary: 23280, secondary: 23900, status: "warn", tag: "运费扣回差异", tagEn: "Shipping clawback", detail: "少收 -¥620 · 对应源表 2 行", detailEn: "Short -¥620 · 2 source rows" },
        { x: "W8", xEn: "W8", primary: 27400, secondary: 27400, status: "positive", tag: "核对一致", tagEn: "Matched", detail: "差额 ¥0 · 累计待追回 ¥3,360", detailEn: "Gap ¥0 · Total to recover ¥3,360" },
      ],
      formatPrimary: (v) => "¥" + v.toLocaleString("en-US"),
      formatSecondary: (v) => "¥" + v.toLocaleString("en-US"),
    },
    cashflow: {
      id: "cashflow",
      toolId: "pandao-cashflow",
      tabLabel: "现金流余额",
      tabLabelEn: "Cash balance",
      title: "现金流余额 · 按时回款 vs 延期回款资金水位（单位：万）",
      titleEn: "Cash Balance · On-Time vs. Delayed Collections",
      primaryName: "按时回款余额",
      primaryNameEn: "On-time balance",
      secondaryName: "延期回款余额",
      secondaryNameEn: "Delayed balance",
      secondaryTone: "risk",
      yMin: 4,
      yMax: 20,
      yTicks: [20, 16, 12, 8, 4],
      yFormat: (v, lang) => (lang === "en" ? "¥" + (v * 10).toFixed(0) + "k" : "¥" + v.toFixed(0) + "万"),
      threshold: { value: 8, label: "最低预留线 ¥8.0万", labelEn: "Reserve floor ¥80k", tone: "risk" },
      defaultIndex: 3,
      caption: "对比回款按期与延期 10 天的资金水位，提前识别 2 月中旬跌破 8 万安全预留线的付款压力。",
      captionEn: "Compare on-time vs. 10-day delayed receipts to spot the mid-February dip below your cash reserve line early.",
      points: [
        { x: "1月初", xEn: "Early Jan", primary: 16.0, secondary: 16.0, status: "normal", tag: "期初资金充裕", tagEn: "Opening cash", detail: "高于预留线 ¥8.0万 · 收支平衡", detailEn: "¥80k above reserve · Balanced" },
        { x: "1月中", xEn: "Mid Jan", primary: 13.2, secondary: 10.5, status: "normal", tag: "集中支付货款", tagEn: "Supplier payout", detail: "延期场景余量缩窄至 ¥2.5万", detailEn: "Delayed cushion narrows to ¥25k" },
        { x: "2月初", xEn: "Early Feb", primary: 14.8, secondary: 11.8, status: "normal", tag: "阶段回款入账", tagEn: "Receipts in", detail: "两套路径均处于预留线之上", detailEn: "Both scenarios stay above reserve" },
        { x: "2月中", xEn: "Mid Feb", primary: 10.6, secondary: 6.4, status: "risk", tag: "延期跌破预留线", tagEn: "Reserve breach", detail: "低于预留 ¥1.6万 · 需顺延非急付款", detailEn: "¥16k under floor · Defer non-urgent bills" },
        { x: "3月初", xEn: "Early Mar", primary: 12.4, secondary: 9.8, status: "normal", tag: "大额回款回升", tagEn: "Balance lifts", detail: "重回安全线之上 ¥1.8万", detailEn: "Back ¥18k above reserve line" },
        { x: "3月中", xEn: "Mid Mar", primary: 11.2, secondary: 7.2, status: "warn", tag: "二次触及预留线", tagEn: "Second dip", detail: "延期缺口 ¥0.8万 · 预留备付金", detailEn: "¥8k shortfall if collections slip" },
        { x: "4月初", xEn: "Early Apr", primary: 15.5, secondary: 13.4, status: "positive", tag: "回款企稳回升", tagEn: "Recovering", detail: "安全垫扩大至 ¥5.4万以上", detailEn: "Cushion expands above ¥54k" },
        { x: "4月末", xEn: "Late Apr", primary: 18.6, secondary: 16.8, status: "positive", tag: "期末水位健康", tagEn: "Healthy close", detail: "净增现金 ¥2.6万 · 无缺口风险", detailEn: "+¥26k net cash · No shortfall risk" },
      ],
      formatPrimary: (v, lang) => (lang === "en" ? "¥" + Math.round(v * 10) + "k" : "¥" + v.toFixed(1) + "万"),
      formatSecondary: (v, lang) => (lang === "en" ? "¥" + Math.round(v * 10) + "k" : "¥" + v.toFixed(1) + "万"),
    },
  };

  const WORKFLOW_STEPS = [
    {
      step: "01",
      toolId: "pandao-profit",
      title: "测利润定底价",
      titleEn: "Price & floor",
      question: "先算清每款商品的保本售价与广告上限，导出带 SKU 与币种的测算结果表。",
      questionEn: "Lock down break-even price and ad headroom per SKU, then export your local sheet.",
      output: "产出：SKU · 保本价 · 广告上限",
      outputEn: "Output: SKU · Floor price · Ad cap",
    },
    {
      step: "02",
      toolId: "pandao-inventory",
      title: "排库存防断货",
      titleEn: "Plan stock & batches",
      question: "沿用同一批 SKU 导入日销与在途到货日，找出首个缺货日与应加急补货数量。",
      questionEn: "Reuse the same SKU list with daily sales and incoming dates to flag stockout days.",
      output: "产出：SKU · 首个缺货日 · 建议补货量",
      outputEn: "Output: SKU · Stockout date · Order qty",
    },
    {
      step: "03",
      toolId: "pandao-reconcile",
      title: "对流水查少收",
      titleEn: "Audit settlements",
      question: "按 SKU / 订单号与日期核对账单和平台结算表，定位少收差额与原始行号。",
      questionEn: "Match orders against platform payouts by SKU and date to isolate every missing row.",
      output: "产出：源表行号 · 未解释差额 · 待核明细",
      outputEn: "Output: Source row · Variance · Audit list",
    },
  ];

  const FIELD_CONVENTIONS = [
    {
      code: "SKU",
      label: "商品编号",
      labelEn: "Product SKU",
      example: "SKU-1001",
      desc: "利润、报价、库存与对账表的唯一关联主键，避免同名商品串行。",
      descEn: "Unique join key across profit, quote, stock and reconciliation sheets.",
    },
    {
      code: "Currency",
      label: "币种与汇率",
      labelEn: "Currency & FX",
      example: "CNY / USD / KRW",
      desc: "显式标注报告币与手填汇率，跨币种账目不直接相加。",
      descEn: "Record reporting currency and manual FX rate explicitly; never mix currencies.",
    },
    {
      code: "YYYY-MM-DD",
      label: "标准日期",
      labelEn: "ISO Date",
      example: "2026-12-30",
      desc: "统一对齐到货日、结算周期与现金流回款日，导入零歧义。",
      descEn: "Align arrival dates, settlement windows and cash flow schedules cleanly.",
    },
  ];

  function normalize(value) {
    return String(value ?? "").normalize("NFKC").toLowerCase();
  }

  function searchText(tool) {
    return normalize([tool.name, tool.nameEn, tool.desc, tool.descEn, tool.id, tool.symbol].join(" "));
  }

  function matches(tool, query) {
    const text = searchText(tool);
    const terms = normalize(query).split(/\s+/).filter(Boolean);
    return terms.every((term) => text.includes(term));
  }

  function filterTools(tools, state = {}) {
    const category = state.category || "all";
    const query = state.query || "";
    return tools.filter((tool) => (category === "all" || tool.category === category) && matches(tool, query));
  }

  function categoryCounts(tools) {
    const counts = Object.fromEntries(CATEGORIES.map((c) => [c.id, 0]));
    for (const tool of tools) counts[tool.category] = (counts[tool.category] || 0) + 1;
    return counts;
  }

  function radarCounts(tools) {
    const counts = Object.fromEntries(RADAR_SEGMENTS.map((s) => [s.id, 0]));
    for (const tool of tools) {
      const category = CATEGORIES.find((c) => c.id === tool.category);
      if (category) counts[category.radar]++;
    }
    return counts;
  }

  function summary(tools) {
    return {
      total: tools.length,
      browser: tools.filter((t) => t.kind === "browser").length,
      local: tools.filter((t) => t.kind === "local").length,
    };
  }

  function withLang(href, lang) {
    const url = new URL(href, "https://tianchaodaxing-beep.github.io/");
    if (lang === "en") url.searchParams.set("lang", "en");
    else url.searchParams.delete("lang");
    return url.href;
  }

  function getScenario(id) {
    return SCENARIOS.find((s) => s.id === id) || SCENARIOS[0];
  }

  function getPreviewChart(id) {
    return PREVIEW_CHARTS[id] || PREVIEW_CHARTS.profit;
  }

  function computeChartGeometry(chart, width = 1000, height = 300) {
    const pad = { top: 22, right: 24, bottom: 22, left: 24 };
    const innerW = width - pad.left - pad.right;
    const innerH = height - pad.top - pad.bottom;
    const range = chart.yMax - chart.yMin || 1;
    const count = chart.points.length;

    const toX = (i) => pad.left + (count > 1 ? (i / (count - 1)) * innerW : innerW / 2);
    const toY = (val) => pad.top + ((chart.yMax - val) / range) * innerH;

    const coords = chart.points.map((pt, i) => ({
      index: i,
      x: toX(i),
      xPct: (toX(i) / width) * 100,
      y: toY(pt.primary),
      yPct: (toY(pt.primary) / height) * 100,
      y2: typeof pt.secondary === "number" ? toY(pt.secondary) : null,
      y2Pct: typeof pt.secondary === "number" ? (toY(pt.secondary) / height) * 100 : null,
      point: pt,
    }));

    const linePath = coords.map((c, i) => (i === 0 ? "M" : "L") + c.x.toFixed(1) + " " + c.y.toFixed(1)).join(" ");
    const baseVal = chart.threshold && chart.threshold.value === 0 ? 0 : chart.yMin;
    const baseY = toY(baseVal);
    const areaPath =
      coords.length > 0
        ? linePath + " L" + coords[coords.length - 1].x.toFixed(1) + " " + baseY.toFixed(1) + " L" + coords[0].x.toFixed(1) + " " + baseY.toFixed(1) + " Z"
        : "";

    const hasSecondary = coords.some((c) => c.y2 !== null);
    const secondaryPath = hasSecondary
      ? coords.map((c, i) => (i === 0 ? "M" : "L") + c.x.toFixed(1) + " " + c.y2.toFixed(1)).join(" ")
      : "";

    const ticks = chart.yTicks.map((val) => ({
      value: val,
      y: toY(val),
      yPct: (toY(val) / height) * 100,
    }));

    const thresholdY = chart.threshold ? toY(chart.threshold.value) : null;
    const thresholdPct = thresholdY !== null ? (thresholdY / height) * 100 : null;
    const zeroY = chart.zeroLine ? toY(0) : null;

    return {
      width,
      height,
      pad,
      coords,
      linePath,
      areaPath,
      secondaryPath,
      hasSecondary,
      ticks,
      thresholdY,
      thresholdPct,
      zeroY,
      baseY,
    };
  }

  const api = {
    CATEGORIES,
    RADAR_SEGMENTS,
    CATALOG,
    SCENARIOS,
    PREVIEW_CHARTS,
    WORKFLOW_STEPS,
    FIELD_CONVENTIONS,
    normalize,
    matches,
    filterTools,
    categoryCounts,
    radarCounts,
    summary,
    withLang,
    getScenario,
    getPreviewChart,
    computeChartGeometry,
  };

  if (typeof module === "object" && module.exports) module.exports = api;
  else root.PandaoHub = api;

  if (typeof document === "undefined") return;

  function currentLang() {
    return document.documentElement.lang && document.documentElement.lang.startsWith("en") ? "en" : "zh";
  }

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    return el;
  }

  function mount() {
    const tools = api.CATALOG;
    const state = {
      query: "",
      category: "all",
      scenarioId: "profit",
      chartId: "profit",
      activePoint: PREVIEW_CHARTS.profit.defaultIndex,
      hovering: false,
    };

    const cards = Array.from(document.querySelectorAll("article[data-tool]"));
    const search = document.querySelector("#hub-search");
    const pills = Array.from(document.querySelectorAll("[data-category-pill]"));
    const empty = document.querySelector("#hub-empty");
    const kpiTotal = document.querySelector("#kpi-total");
    const kpiNote = document.querySelector("#kpi-note");
    const dialValue = document.querySelector("#dial-value");
    const dialText = document.querySelector("#dial-text");
    const radarBar = document.querySelector("#radar-bar");
    const radarLegend = document.querySelector("#radar-legend");
    const panda = document.querySelector("#hub-panda");

    const scenarioBtns = Array.from(document.querySelectorAll("[data-scenario]"));
    const chartTabs = Array.from(document.querySelectorAll("[data-chart]"));
    const dashEyebrow = document.querySelector("#dash-eyebrow");
    const dashTitle = document.querySelector("#dash-title");
    const dashSummary = document.querySelector("#dash-summary");
    const dashKpis = document.querySelector("#dash-kpis");
    const dashOpenBtn = document.querySelector("#dash-open-btn");
    const dashRepoBtn = document.querySelector("#dash-repo-btn");
    const dashFilterBtn = document.querySelector("#dash-filter-btn");

    const chartHeadTitle = document.querySelector("#chart-head-title");
    const chartLegend = document.querySelector("#chart-legend");
    const chartStage = document.querySelector("#chart-stage");
    const chartSvg = document.querySelector("#chart-svg");
    const chartYAxis = document.querySelector("#chart-y-axis");
    const chartXAxis = document.querySelector("#chart-x-axis");
    const chartMarkers = document.querySelector("#chart-markers");
    const chartGuide = document.querySelector("#chart-guide");
    const chartTooltip = document.querySelector("#chart-tooltip");
    const chartCaption = document.querySelector("#chart-caption");
    const chartJumpBtn = document.querySelector("#chart-jump-btn");

    if (panda && root.PandaoPanda) panda.src = root.PandaoPanda.dataUri;

    function renderDial(percent) {
      if (!dialValue) return;
      const radius = 42, circumference = 2 * Math.PI * radius;
      dialValue.setAttribute("stroke-dasharray", ((percent / 100) * circumference).toFixed(2) + " " + circumference.toFixed(2));
      if (dialText) dialText.textContent = percent.toFixed(1) + "%";
    }

    function renderRadar(visible) {
      if (!radarBar || !radarLegend) return;
      const lang = currentLang();
      const counts = api.radarCounts(visible);
      radarBar.replaceChildren();
      radarLegend.replaceChildren();
      for (const segment of api.RADAR_SEGMENTS) {
        const value = counts[segment.id] || 0;
        const segLabel = lang === "en" ? segment.labelEn : segment.label;
        if (value > 0) {
          const bar = document.createElement("span");
          bar.className = "radar-seg tone-" + segment.tone;
          bar.style.flex = value + " 1 0";
          bar.title = segLabel + (lang === "en" ? ": " : "：") + value;
          radarBar.append(bar);
        }
        const item = document.createElement("li");
        const dot = document.createElement("i");
        dot.className = "dot tone-" + segment.tone;
        const label = document.createElement("span");
        label.textContent = segLabel;
        const strong = document.createElement("strong");
        strong.textContent = String(value);
        item.append(dot, label, strong);
        radarLegend.append(item);
      }
    }

    function syncHubLinks(lang) {
      for (const link of document.querySelectorAll("a[data-open][data-bilingual]")) {
        link.href = api.withLang(link.dataset.open, lang);
      }
      for (const link of document.querySelectorAll("a[data-hub-open]")) {
        link.href = api.withLang(link.dataset.hubOpen, lang);
      }
    }

    function renderScenarioPanel() {
      const lang = currentLang();
      const sc = api.getScenario(state.scenarioId);
      const tool = TOOL_MAP[sc.toolId];

      for (const btn of scenarioBtns) {
        const active = btn.dataset.scenario === sc.id;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
        const scObj = api.getScenario(btn.dataset.scenario);
        const mainSpan = btn.querySelector(".sc-label");
        const subSpan = btn.querySelector(".sc-sub");
        if (mainSpan) mainSpan.textContent = lang === "en" ? scObj.labelEn : scObj.label;
        if (subSpan) subSpan.textContent = lang === "en" ? scObj.shortEn : scObj.short;
      }

      if (dashEyebrow) dashEyebrow.textContent = lang === "en" ? sc.eyebrowEn : sc.eyebrow;
      if (dashTitle) dashTitle.textContent = lang === "en" ? sc.headlineEn : sc.headline;
      if (dashSummary) dashSummary.textContent = lang === "en" ? sc.summaryEn : sc.summary;

      if (dashKpis) {
        dashKpis.replaceChildren();
        for (const kpi of sc.kpis) {
          const box = document.createElement("div");
          box.className = "dash-kpi tone-" + kpi.tone;
          const lbl = document.createElement("span");
          lbl.className = "dash-kpi-label";
          lbl.textContent = lang === "en" ? kpi.labelEn : kpi.label;
          const val = document.createElement("strong");
          val.className = "dash-kpi-val";
          val.textContent = lang === "en" ? kpi.valueEn : kpi.value;
          box.append(lbl, val);
          dashKpis.append(box);
        }
      }

      if (dashOpenBtn && tool) {
        dashOpenBtn.dataset.hubOpen = tool.open;
        dashOpenBtn.href = api.withLang(tool.open, lang);
        dashOpenBtn.textContent = lang === "en" ? "Open " + tool.nameEn + " ↗" : "进入" + tool.name + " ↗";
      }
      if (dashRepoBtn && tool) {
        dashRepoBtn.href = tool.repo;
        dashRepoBtn.textContent = lang === "en" ? "Source" : "查看源码";
      }
      if (dashFilterBtn) {
        const cat = api.CATEGORIES.find((c) => c.id === sc.category);
        dashFilterBtn.textContent =
          lang === "en"
            ? "Filter " + (cat ? cat.labelEn : "tools")
            : "查看" + (cat ? cat.label : "同类") + "工具";
      }
    }

    let currentGeom = null;

    function updateTooltip(index) {
      const lang = currentLang();
      const chart = api.getPreviewChart(state.chartId);
      const geom = currentGeom;
      if (!geom || !geom.coords.length) return;
      const safeIndex = Math.max(0, Math.min(geom.coords.length - 1, index));
      state.activePoint = safeIndex;
      const c = geom.coords[safeIndex];
      const pt = c.point;

      if (chartGuide) {
        chartGuide.style.left = c.xPct.toFixed(2) + "%";
        chartGuide.hidden = false;
      }

      if (chartMarkers) {
        for (const dot of chartMarkers.querySelectorAll(".chart-dot")) {
          const isAct = Number(dot.dataset.idx) === safeIndex;
          dot.classList.toggle("active", isAct);
        }
      }

      if (chartTooltip) {
        const xLabel = lang === "en" ? pt.xEn : pt.x;
        const tag = lang === "en" ? pt.tagEn : pt.tag;
        const detail = lang === "en" ? pt.detailEn : pt.detail;
        const primaryStr = chart.formatPrimary(pt.primary, lang);
        const primaryLbl = lang === "en" ? chart.primaryNameEn : chart.primaryName;
        const secondaryLine =
          typeof pt.secondary === "number" && chart.formatSecondary
            ? `<div class="tt-row"><span>${lang === "en" ? chart.secondaryNameEn : chart.secondaryName}</span><strong>${chart.formatSecondary(pt.secondary, lang)}</strong></div>`
            : "";

        chartTooltip.innerHTML =
          `<div class="tt-head"><span class="tt-x">${xLabel}</span><span class="tt-tag tone-${pt.status}">${tag}</span></div>` +
          `<div class="tt-row"><span>${primaryLbl}</span><strong>${primaryStr}</strong></div>` +
          secondaryLine +
          `<div class="tt-detail">${detail}</div>`;

        const anchorY = c.y2 !== null && c.point.status === "risk" ? Math.min(c.yPct, c.y2Pct) : c.yPct;
        const placeBelow = anchorY < 46;
        const stageW = chartStage ? chartStage.clientWidth : 640;
        const narrow = stageW > 0 && stageW < 420;
        let shiftPx = 0;
        if (c.xPct < 22) shiftPx = narrow ? 56 : 72;
        else if (c.xPct > 78) shiftPx = narrow ? -56 : -72;
        else if (narrow && c.xPct > 60) shiftPx = -32;
        else if (narrow && c.xPct < 40) shiftPx = 28;
        chartTooltip.style.left = c.xPct.toFixed(2) + "%";
        chartTooltip.style.top = anchorY.toFixed(2) + "%";
        chartTooltip.style.setProperty("--shift", shiftPx + "px");
        chartTooltip.classList.toggle("below", placeBelow);
        chartTooltip.hidden = false;
      }
    }

    function renderChart() {
      const lang = currentLang();
      const chart = api.getPreviewChart(state.chartId);
      const geom = api.computeChartGeometry(chart, 1000, 300);
      currentGeom = geom;

      for (const tab of chartTabs) {
        const ch = api.getPreviewChart(tab.dataset.chart);
        const active = tab.dataset.chart === chart.id;
        tab.classList.toggle("active", active);
        tab.setAttribute("aria-selected", active ? "true" : "false");
        tab.textContent = lang === "en" ? ch.tabLabelEn : ch.tabLabel;
      }

      if (chartHeadTitle) chartHeadTitle.textContent = lang === "en" ? chart.titleEn : chart.title;
      if (chartCaption) chartCaption.textContent = lang === "en" ? chart.captionEn : chart.caption;

      if (chartLegend) {
        chartLegend.replaceChildren();
        const addItem = (text, cls) => {
          const span = document.createElement("span");
          span.className = "lg-item";
          const i = document.createElement("i");
          i.className = "lg-swatch " + cls;
          span.append(i, document.createTextNode(text));
          chartLegend.append(span);
        };
        addItem(lang === "en" ? chart.primaryNameEn : chart.primaryName, "primary");
        if (chart.secondaryName) {
          addItem(lang === "en" ? chart.secondaryNameEn : chart.secondaryName, "secondary-" + (chart.secondaryTone || "risk"));
        }
        if (chart.threshold) {
          addItem(lang === "en" ? chart.threshold.labelEn : chart.threshold.label, "threshold-" + chart.threshold.tone);
        }
      }

      if (chartJumpBtn) {
        const chartTool = TOOL_MAP[chart.toolId];
        if (chartTool) {
          chartJumpBtn.dataset.hubOpen = chartTool.open;
          chartJumpBtn.href = api.withLang(chartTool.open, lang);
          chartJumpBtn.textContent = lang === "en" ? "Open " + chartTool.nameEn + " ↗" : "打开" + chartTool.name + " ↗";
        }
      }

      if (chartSvg) {
        chartSvg.replaceChildren();
        const defs = svgEl("defs");
        const grad = svgEl("linearGradient", { id: "hubAreaGrad", x1: "0", y1: "0", x2: "0", y2: "1" });
        grad.append(
          svgEl("stop", { offset: "0%", "stop-color": "#2563eb", "stop-opacity": "0.18" }),
          svgEl("stop", { offset: "100%", "stop-color": "#2563eb", "stop-opacity": "0.01" }),
        );
        defs.append(grad);

        if (chart.id === "profit") {
          const clipLoss = svgEl("clipPath", { id: "hubLossClip" });
          clipLoss.append(svgEl("rect", { x: 0, y: geom.baseY.toFixed(1), width: geom.width, height: (geom.height - geom.baseY).toFixed(1) }));
          defs.append(clipLoss);
        }
        chartSvg.append(defs);

        for (const t of geom.ticks) {
          chartSvg.append(
            svgEl("line", {
              x1: geom.pad.left,
              x2: geom.width - geom.pad.right,
              y1: t.y.toFixed(1),
              y2: t.y.toFixed(1),
              class: "svg-grid",
            }),
          );
        }

        if (geom.zeroY !== null) {
          chartSvg.append(
            svgEl("line", {
              x1: geom.pad.left,
              x2: geom.width - geom.pad.right,
              y1: geom.zeroY.toFixed(1),
              y2: geom.zeroY.toFixed(1),
              class: "svg-zero",
            }),
          );
        }

        if (geom.thresholdY !== null) {
          chartSvg.append(
            svgEl("line", {
              x1: geom.pad.left,
              x2: geom.width - geom.pad.right,
              y1: geom.thresholdY.toFixed(1),
              y2: geom.thresholdY.toFixed(1),
              class: "svg-threshold tone-" + chart.threshold.tone,
            }),
          );
        }

        if (chart.showGapBars) {
          for (const c of geom.coords) {
            if (c.y2 !== null && c.point.secondary > c.point.primary) {
              chartSvg.append(
                svgEl("rect", {
                  x: (c.x - 14).toFixed(1),
                  y: c.y2.toFixed(1),
                  width: 28,
                  height: Math.max(4, c.y - c.y2).toFixed(1),
                  rx: 4,
                  class: "svg-gap-bar",
                }),
              );
            }
          }
        }

        if (geom.areaPath) {
          chartSvg.append(svgEl("path", { d: geom.areaPath, fill: "url(#hubAreaGrad)" }));
          if (chart.id === "profit") {
            chartSvg.append(svgEl("path", { d: geom.areaPath, fill: "rgba(229, 72, 77, 0.16)", "clip-path": "url(#hubLossClip)" }));
          }
        }

        if (geom.hasSecondary) {
          chartSvg.append(
            svgEl("path", {
              d: geom.secondaryPath,
              class: "svg-secondary tone-" + (chart.secondaryTone || "risk"),
              fill: "none",
            }),
          );
        }

        chartSvg.append(svgEl("path", { d: geom.linePath, class: "svg-primary", fill: "none" }));
        if (chart.id === "profit") {
          chartSvg.append(svgEl("path", { d: geom.linePath, class: "svg-loss", fill: "none", "clip-path": "url(#hubLossClip)" }));
        }
      }

      if (chartYAxis) {
        chartYAxis.replaceChildren();
        for (const t of geom.ticks) {
          const span = document.createElement("span");
          span.style.top = t.yPct.toFixed(2) + "%";
          span.textContent = chart.yFormat(t.value, lang);
          chartYAxis.append(span);
        }
      }

      if (chartXAxis) {
        chartXAxis.replaceChildren();
        geom.coords.forEach((c, idx) => {
          const span = document.createElement("span");
          span.style.left = c.xPct.toFixed(2) + "%";
          if (idx === 0) span.className = "first";
          else if (idx === geom.coords.length - 1) span.className = "last";
          span.textContent = lang === "en" ? c.point.xEn : c.point.x;
          chartXAxis.append(span);
        });
      }

      if (chartMarkers) {
        chartMarkers.replaceChildren();
        if (geom.thresholdPct !== null) {
          const tag = document.createElement("span");
          tag.className = "threshold-pill tone-" + chart.threshold.tone;
          tag.style.top = geom.thresholdPct.toFixed(2) + "%";
          tag.textContent = lang === "en" ? chart.threshold.labelEn : chart.threshold.label;
          chartMarkers.append(tag);
        }
        geom.coords.forEach((c, idx) => {
          const dot = document.createElement("button");
          dot.type = "button";
          dot.className = "chart-dot tone-" + c.point.status;
          dot.dataset.idx = String(idx);
          dot.style.left = c.xPct.toFixed(2) + "%";
          dot.style.top = c.yPct.toFixed(2) + "%";
          dot.setAttribute("aria-label", (lang === "en" ? c.point.xEn : c.point.x) + " " + chart.formatPrimary(c.point.primary, lang));
          dot.addEventListener("mouseenter", () => updateTooltip(idx));
          dot.addEventListener("focus", () => updateTooltip(idx));
          dot.addEventListener("click", () => updateTooltip(idx));
          chartMarkers.append(dot);

          if (c.y2Pct !== null && (c.point.status === "risk" || (chart.id === "inventory" && c.point.secondary <= 10))) {
            const subDot = document.createElement("span");
            subDot.className = "chart-subdot tone-" + (chart.secondaryTone || "risk");
            subDot.style.left = c.xPct.toFixed(2) + "%";
            subDot.style.top = c.y2Pct.toFixed(2) + "%";
            chartMarkers.append(subDot);
          }
        });
      }

      updateTooltip(state.activePoint);
    }

    function selectScenario(scenarioId) {
      const sc = api.getScenario(scenarioId);
      state.scenarioId = sc.id;
      state.chartId = sc.chartId;
      state.activePoint = sc.defaultIndex;
      renderScenarioPanel();
      renderChart();
    }

    function selectChart(chartId) {
      const ch = api.getPreviewChart(chartId);
      state.chartId = ch.id;
      state.activePoint = ch.defaultIndex;
      const matchingScenario = api.SCENARIOS.find((s) => s.id === ch.id);
      if (matchingScenario) state.scenarioId = matchingScenario.id;
      renderScenarioPanel();
      renderChart();
    }

    function apply() {
      const lang = currentLang();
      const visible = api.filterTools(tools, state);
      const visibleIds = new Set(visible.map((t) => t.id));
      for (const card of cards) card.hidden = !visibleIds.has(card.dataset.tool);
      for (const section of document.querySelectorAll("section[data-section]")) {
        section.hidden = !Array.from(section.querySelectorAll("article[data-tool]")).some((card) => !card.hidden);
      }
      const filtering = state.query.trim() !== "" || state.category !== "all";
      if (kpiTotal) kpiTotal.textContent = filtering ? visible.length + " / " + tools.length : String(tools.length);
      if (kpiNote) {
        kpiNote.textContent = filtering
          ? lang === "en"
            ? "Filtered"
            : "已按条件筛选"
          : lang === "en"
            ? "Open in browser or run locally"
            : "浏览器直接打开或下载到本机";
      }
      const percent = tools.length ? (visible.length / tools.length) * 100 : 0;
      renderDial(percent);
      renderRadar(visible);
      if (empty) empty.hidden = visible.length > 0;
      for (const pill of pills) pill.classList.toggle("active", pill.dataset.categoryPill === state.category);
      syncHubLinks(lang);
      renderScenarioPanel();
      renderChart();
    }

    if (search) {
      search.addEventListener("input", () => {
        state.query = search.value;
        apply();
      });
    }
    for (const pill of pills) {
      pill.addEventListener("click", () => {
        state.category = pill.dataset.categoryPill;
        apply();
      });
    }
    for (const btn of scenarioBtns) {
      btn.addEventListener("click", () => selectScenario(btn.dataset.scenario));
    }
    for (const tab of chartTabs) {
      tab.addEventListener("click", () => selectChart(tab.dataset.chart));
    }
    if (dashFilterBtn) {
      dashFilterBtn.addEventListener("click", () => {
        const sc = api.getScenario(state.scenarioId);
        state.category = sc.category;
        state.query = "";
        if (search) search.value = "";
        apply();
        const catalogNav = document.querySelector(".pills");
        if (catalogNav && typeof catalogNav.scrollIntoView === "function") {
          catalogNav.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }

    if (chartStage) {
      const pickByClientX = (clientX) => {
        if (!currentGeom || !currentGeom.coords.length) return;
        const rect = chartStage.getBoundingClientRect();
        if (!rect.width) return;
        const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
        const pct = ratio * 100;
        let bestIdx = 0;
        let bestDist = Infinity;
        for (const c of currentGeom.coords) {
          const d = Math.abs(c.xPct - pct);
          if (d < bestDist) {
            bestDist = d;
            bestIdx = c.index;
          }
        }
        updateTooltip(bestIdx);
      };

      chartStage.addEventListener("pointermove", (e) => {
        state.hovering = true;
        pickByClientX(e.clientX);
      });
      chartStage.addEventListener("pointerdown", (e) => {
        pickByClientX(e.clientX);
      });
      chartStage.addEventListener("pointerleave", () => {
        state.hovering = false;
      });
      chartStage.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          updateTooltip(state.activePoint - 1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          updateTooltip(state.activePoint + 1);
        }
      });
    }

    document.addEventListener("pandao-language", apply);
    apply();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})(globalThis);
