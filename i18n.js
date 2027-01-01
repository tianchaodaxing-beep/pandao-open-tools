(function(root){
  'use strict';
  const dictionary={
    "打开工具": "Open tool",
    "数据在本机处理": "Processed on your device",
    "结果": "Results",
    "币种": "Currency",
    "成本与利润测算器": "Cost and profit calculator",
    "测算结果": "Calculation results",
    "利润率": "Profit margin",
    "金额": "Amount",
    "售价": "Selling price",
    "数量": "Quantity",
    "报价单生成器": "Quote generator",
    "客户": "Customer",
    "报价项目": "Quote items",
    "单价": "Unit price",
    "报价单": "Quote",
    "折扣": "Discount",
    "税率": "Tax rate",
    "库存与补货助手": "Inventory and replenishment helper",
    "商品编号": "Product ID",
    "日均销量": "Average daily sales",
    "计算补货": "Calculate replenishment",
    "补货触发库存": "Reorder point",
    "建议补货": "Suggested replenishment",
    "充足": "Sufficient",
    "采购周期": "Lead time",
    "表格清洗与对账工具": "Spreadsheet cleanup and reconciliation",
    "那时候": "Told in Photos",
    "选几张老照片，录一段家人说的话，做成会动带字幕的短片。": "Pick old photos and a loved one's voice to make a short moving film.",
    "全球证件照工坊": "Passport & ID Photo Workshop",
    "各国护照、签证与考证照片本地制作，按官方规格校准头高，支持换底与 4×6 寸 300 DPI 冲印拼版。": "Make passport, visa and ID photos locally with head-height calibration, background change and 4×6 300 DPI print sheets.",
    "一致": "Match",
    "差额": "Difference",
    "会议与任务整理工具": "Meeting and task organizer",
    "负责人": "Owner",
    "截止日期": "Due date",
    "企业资料检索工具": "Local document search",
    "检索": "Search",
    "应收账款账龄助手": "Receivables aging helper",
    "统计日期": "As-of date",
    "应收账款": "Receivables",
    "未收金额": "Outstanding amount",
    "客户余额": "Customer balances",
    "按统计日期查看未收金额、逾期账龄和客户余额。": "Review unpaid amounts, overdue aging and customer balances as of a date.",
    "现金流预算工具": "Cash flow budget planner",
    "月底余额": "Month-end balance",
    "首次低于预留": "First reserve shortfall",
    "资金缺口": "Cash shortfall",
    "低于预留": "Below reserve",
    "月度收入": "Monthly receipts",
    "收入": "Receipts",
    "支出": "Payments",
    "编排月度收入和支出，查看月底余额与资金缺口。": "Plan monthly income and expenses, then review closing balances and shortfalls.",
    "供应商评分比较器": "Supplier score comparator",
    "供应商评分": "Supplier scores",
    "供应商": "Supplier name",
    "比较供应商": "Compare suppliers",
    "评分": "Score",
    "设置价格、质量、交期和服务权重，比较供应商评分。": "Set price, quality, delivery and service weights to compare suppliers.",
    "项目工期排程工具": "Project schedule planner",
    "项目工期": "Project schedule",
    "工作天数": "Working days",
    "前置任务": "Predecessor tasks",
    "项目排程": "Project schedule results",
    "工时与服务费用计算器": "Timesheet and service fee calculator",
    "日期": "Date",
    "人员": "Person",
    "项目": "Project",
    "工时": "Hours",
    "可计费工时": "Billable hours",
    "服务费用": "Service fees",
    "客户转化分析器": "Customer funnel analyzer",
    "客户转化": "Customer funnel results",
    "线索": "Leads",
    "成交": "Won",
    "阶段人数": "Stage count",
    "条": "Records",
    "件": "Units",
    "天": "Days",
    "工作天": "Working days",
    "项": "Items",
    "分": "Points",
    "人": "People",
    "名称": "Name",
    "订单号": "Order number",
    "文件": "File",
    "原文": "Original text",
    "检索本机资料，显示原文、文件名和行号。": "Search local documents and show the source text, file name and line numbers.",
    "提取会议行动项，编辑负责人和截止日期后导出。": "Extract meeting action items, edit owners and due dates, then export.",
    "清洗重复行，匹配两份表格并导出差异。": "Clean duplicate rows, match two spreadsheets and export differences.",
    "根据销量、库存和采购周期计算补货数量。": "Calculate replenishment quantities from sales, stock and lead times.",
    "编辑报价项目、折扣和税率，打印或导出报价单。": "Edit quote lines, discounts and tax, then print or export the quote.",
    "单品测算、批量表格计算与价格情景比较。": "Calculate individual or batch profitability and compare price scenarios.",
    "商品": "Product",
    "搜索工具名称或用途": "Search tool names or purposes",
    "工具总数": "Tools",
    "已按条件筛选": "Filtered",
    "浏览器即开": "Open in browser",
    "款": "tools",
    "匹配占比": "Match share",
    "筛选后仍显示的工具比例": "Share of tools still shown after filtering",
    "全部": "All",
    "主力推荐": "Featured",
    "高频使用的利润测算、报价、会议、排程、转化与工时主力工具": "The most-used profit, quote, meeting, schedule, funnel and timesheet tools",
    "更多业务工具": "More business tools",
    "同样在浏览器里直接打开，数据只在本机处理": "They also open straight in the browser and keep data on your device",
    "没有匹配的工具，请换一个关键词或分类。": "No tool matches. Try another keyword or category.",
    "主力": "Featured",
    "经营与财务": "Business & finance",
    "采购与销售": "Sourcing & sales",
    "项目与工时": "Delivery & time",
    "协作与资料": "Teamwork & docs",
    "12 款业务工具个人与非商用免费 · 商用授权联系": "The 12 business tools are free for personal and non-commercial use · Commercial licensing",
    "录入工作天数和前置任务，生成日期排程、关键路径与逾期风险。": "Enter working days and predecessors to get dated schedules, the critical path and overdue risk.",
    "按同一统计范围录入客户阶段人数，比较转化率、客单价与每条线索价值。": "Enter stage counts for one scope and compare conversion, average order value and value per lead.",
    "记录人员与项目工时，汇总可计费工时、利用率与服务费用。": "Log hours by person and project, then total billable hours, utilization and fees.",
    "经营决策与效率工具台": "Business Decision & Utility Workbench",
    "纯离线本机运算": "100% local offline",
    "总站概览": "Hub overview",
    "工具统计": "Tool summary",
    "经营决策总览台": "Business decision dashboard",
    "核心经营场景快捷切换": "Quick business scenario switcher",
    "核心折线图切换": "Core trend chart switcher",
    "经营决策链交互折线图": "Interactive decision trend chart",
    "三步串联经营工作流指南": "Three-step business workflow guide",
    "三步串联经营工作流": "Three-step business workflow",
    "按定价、补货、对账顺序推进，导出的本地表格按统一字段手动衔接，不跨页传账、不上传隐私": "Follow pricing, replenishment and reconciliation in sequence using local spreadsheets with shared columns and zero cloud upload.",
    "先定底价与广告红线": "Set floor price & ad cap",
    "测利润定底价": "Price & set floor",
    "算清每款商品的保本售价与广告可再花上限，导出带商品编号与币种的结果表。": "Calculate each item's break-even price and remaining ad cap, then export results with SKU and currency.",
    "衔接键：SKU · 币种": "Shared keys: SKU · Currency",
    "进入利润测算器 ↗": "Open profit calculator ↗",
    "再排到货批次防断货": "Plan arrivals & prevent stockouts",
    "排库存防断货": "Plan stock & reorder",
    "沿用同一批商品编号导入日均销量与在途到货日，标出首个缺货日与应加急补货数量。": "Reuse the same SKUs with daily sales and incoming dates to identify the first stockout day and urgent order quantity.",
    "衔接键：SKU · 日期": "Shared keys: SKU · Date",
    "进入库存补货助手 ↗": "Open inventory helper ↗",
    "最后逐行核对结算单": "Audit settlement rows",
    "对流水查少收": "Reconcile settlements",
    "按商品编号、订单号与结算日期核对两份表格，逐行追溯少收差额与原始表行号。": "Match two spreadsheets by SKU, order ID and settlement date to trace every missing amount back to its source row.",
    "衔接键：SKU · 币种 · 日期": "Shared keys: SKU · Currency · Date",
    "进入清洗对账工具 ↗": "Open reconciliation tool ↗",
    "工具间统一字段约定": "Shared column conventions",
    "跨工具统一字段约定": "Shared column conventions",
    "本地 CSV / Excel 手动衔接，零云端上传": "Manual local CSV / Excel handoff, zero upload",
    "如 SKU-1001，利润、报价、库存与对账唯一主键": "e.g. SKU-1001, unique key across profit, quotes, stock & audit",
    "如 CNY / USD / KRW，跨币种不直接相加": "e.g. CNY / USD / KRW; never sum mixed currencies",
    "标准日期": "ISO Date",
    "统一对齐到货日、结算周期与回款日": "Align arrival dates, settlement cycles & cash receipts",
    "工具矩阵筛选与分布": "Tool matrix filters and distribution",
    "套件场景分布": "Suite coverage",
    "从利润测算到项目排程，12 款业务工具都能在浏览器里直接使用。": "Use all 12 business tools in your browser, from profit calculations to project scheduling.",
    "PANDAO 业务工具": "PANDAO Business Tools",
    "PANDAO // 工具总站": "PANDAO // Tool Hub",
    "款业务工具": "business tools",
    "业务分类": "Categories",
    "类": "categories",
    "按工作场景筛选": "Filter by task"
};
  const reverse=Object.fromEntries(Object.entries(dictionary).map(([zh,en])=>[en,zh]));
  const sources=new WeakMap();
  let lang='zh';
  try{lang=new URLSearchParams(location.search).get('lang')||localStorage.getItem('pandao.language')||'zh';}catch{}
  if(lang!=='en')lang='zh';
  const rules=[
    [/^(.+) · 测算结果$/,(_,name)=>`${name} · Calculation results`],
    [/^(.+) · 补货建议$/,(_,sku)=>`${sku} · Replenishment suggestion`],
    [/^收支平衡销量：(.*)$/,(_,n)=>`Break-even quantity: ${translate(n)}`],
    [/^币种：(.*) · 有效期：(\d+)天$/,(_,currency,n)=>`Currency: ${currency} · Valid for ${n} days`],
    [/^项目合计：([\d,.]+)\s+折扣：([\d,.]+)\s+税额：([\d,.]+)$/,(_,a,b,c)=>`Subtotal: ${a} · Discount: ${b} · Tax: ${c}`],
    [/^报价合计 ([\d,.]+) (.*)$/,(_,amount,currency)=>`Quote total ${amount} ${currency}`],
    [/^(.+) · (\d+)行$/,(_,name,n)=>`${translate(name)} · ${n} rows`],
    [/^([\d.]+)\s*(件|天|小时|项|张|分)$/,(_,n,unit)=>`${n} ${{件:'units',天:'days',小时:'hours',项:'items',张:'images',分:'points'}[unit]}`],
    [/^(.+)，(\d{4}-\d{2}-\d{2})至(\d{4}-\d{2}-\d{2})(，关键任务)?$/,(_,name,start,end,critical)=>`${name}, ${start} to ${end}${critical?', critical task':''}`],
    [/^清单已保存：(.*)$/,(_,path)=>`Plan saved: ${path}`],
    [/^结果已保存：(.*)$/,(_,path)=>`Results saved: ${path}`],
    [/^编号 (.*)$/,(_,id)=>`ID ${id}`],
    [/^第(\d+) \/ (\d+)页 · 共(\d+)行$/,(_,p,total,count)=>`Page ${p} / ${total} · ${count} rows`],
    [/^第(\d+)行(.+)$/,(_,n,label)=>`Row ${n}: ${translate(label)}`],
    [/^已读取\s*(\d+)\s*行$/,(_,n)=>`Read ${n} rows`],
    [/^已保留\s*(\d+)\s*行，移除\s*(\d+)\s*个重复行$/,(_,n,d)=>`Kept ${n} rows; removed ${d} duplicate rows`],
    [/^已整理\s*(\d+)\s*个行动项，请核对后导出。$/,(_,n)=>`Extracted ${n} action items. Review them before exporting.`],
    [/^正在读取第 (\d+) 项查询，请保持本机程序运行。$/,(_,n)=>`Reading query ${n}. Keep the local program running.`],
    [/^已找到 (\d+) 个可用读取来源，请选择并填写查询清单。$/,(_,n)=>`Found ${n} sources. Choose one and enter your query list.`],
    [/^来源 (\d+) · (.+) · (\d+) 条$/,(_,n,host,count)=>`Source ${n} · ${host} · ${count} records`],
    [/^(.*) · (\d+) 条$/,(_,path,count)=>`${path} · ${count} records`],
    [/^可填写的列名：(.*)$/,(_,fields)=>`Available column names: ${fields}`],
    [/^(.+) · 第(\d+)至(\d+)行$/,(_,file,start,end)=>`${file} · lines ${start}–${end}`],
    [/^(.+) · (\d+)字\s*$/,(_,file,n)=>`${file} · ${n} characters `],
    [/^(\d+)条$/,(_,n)=>`${n} records`],
    [/^(\d+)分$/,(_,n)=>`${n} points`],
    [/^(\d+) 个商品$/,(_,n)=>`${n} products`],
    [/^(\d+) \/ (\d+) 已核对$/,(_,n,total)=>`${n} / ${total} checked`],
    [/^请填写(.+)$/,(_,label)=>`Enter ${translate(label)}`],
    [/^表格缺少列：(.*)。请使用输入模板。$/,(_,labels)=>`Missing columns: ${labels.split('、').map(translate).join(', ')}. Use the input template.`],
    [/^(.+)须为(.+)至(.+)之间的数字$/,(_,label,min,max)=>`${translate(label)} must be a number between ${min} and ${max}`],
    [/^(.+)须为有效数字$/,(_,label)=>`${translate(label)} must be a valid number`],
    [/^(.+)须为整数$/,(_,label)=>`${translate(label)} must be an integer`],
    [/^(.+)的阶段人数须逐级不增$/,(_,group)=>`Stage counts must not increase for ${group}`],
    [/^(.+)的合计工时超过24小时$/,(_,name)=>`Total hours exceed 24 for ${name}`],
    [/^(.+)引用了不存在的前置任务：(.*)$/,(_,task,id)=>`${task} references an unknown predecessor: ${id}`],
    [/^(.+)的前置任务重复$/,(_,task)=>`${task} contains duplicate predecessors`],
    [/^任务编号重复：(.*)$/,(_,id)=>`Duplicate task ID: ${id}`],
    [/^文件：(.*)$/,(_,name)=>`File: ${name}`],
    [/^资料包：(.*)$/,(_,name)=>`Document bundle: ${name}`],
    [/^本机资料库：(\d+)个文件$/,(_,n)=>`Local library: ${n} files`],
    [/^(.+)超过2 MB，请拆分文件$/,(_,name)=>`${name} exceeds 2 MB. Split the file.`],
    [/^(.+) · 有效期：(.*)$/,(_,date,until)=>`${date} · Valid until: ${until}`],
    [/^(\d+) 个独立工具，覆盖经营测算、资金、采购、销售、项目交付和团队协作。$/,(_,n)=>`${n} independent tools for business calculations, cash, purchasing, sales, project delivery and teamwork.`],
    [/^商品批量发布 · (.+) · 开源$/,(_,version)=>`Batch product publishing · ${version} · Open source`],
    [/^(\d+) \/ (\d+) 款本地工具$/, (_, ...args) => (`${args[0]} / ${args[1]} local tools`)],
  ];
  function translate(value){
    const text=String(value??'');
    if(lang!=='en')return text;
    if(dictionary[text]!==undefined)return dictionary[text];
    const stripped=text.trim();
    if(dictionary[stripped]!==undefined)return text.replace(stripped,dictionary[stripped]);
    for(const [pattern,replace] of rules)if(pattern.test(text))return text.replace(pattern,replace);
    if(text.endsWith(' · PANDAO'))return translate(text.slice(0,-9))+' · PANDAO';
    return text;
  }
  function skip(node){return node.parentElement?.closest('script,style,textarea,[data-user-content],.excerpt,#pandao-language');}
  function textNode(node){
    if(skip(node))return;
    const cached=sources.get(node);
    const source=cached&&node.nodeValue===cached.rendered?cached.source:node.nodeValue;
    const rendered=translate(source);
    sources.set(node,{source,rendered});
    if(node.nodeValue!==rendered)node.nodeValue=rendered;
  }
  function apply(element=document.body){
    if(!element)return;
    if(element.nodeType===3){textNode(element);return;}
    const walker=document.createTreeWalker(element,NodeFilter.SHOW_TEXT);
    while(walker.nextNode())textNode(walker.currentNode);
    for(const node of element.querySelectorAll?.('[placeholder],[aria-label],[title],[alt]')||[]){
      if(node.closest('[data-user-content],#pandao-language'))continue;
      for(const key of ['placeholder','aria-label','title','alt'])if(node.hasAttribute(key)){
        const marker='data-i18n-'+key;
        const original=node.getAttribute(marker)||node.getAttribute(key);
        node.setAttribute(marker,original);node.setAttribute(key,translate(original));
      }
    }
    document.documentElement.lang=lang==='en'?'en':'zh-CN';
  }
  function set(node,value){
    node.textContent=String(value??'');
    if(node.firstChild)textNode(node.firstChild);
  }
  function canonicalHeader(value,expected=[]){
    const preferred=expected.find(label=>label===value||dictionary[label]===value);
    if(preferred)return preferred;
    return reverse[value]||value;
  }
  function headers(rows){
    if(lang!=='en')return rows;
    return rows.map(row=>Object.fromEntries(Object.entries(row).map(([key,value])=>[translate(key),value])));
  }
  function installControl(){
    if(document.getElementById('pandao-language'))return;
    const host=document.querySelector('header')||document.body;
    const button=document.createElement('button');button.id='pandao-language';button.type='button';button.className='language-button';
    button.textContent=lang==='en'?'中文':'English';
    button.setAttribute('aria-label',lang==='en'?'切换到中文':'Switch to English');
    button.addEventListener('click',()=>{
      lang=lang==='en'?'zh':'en';
      try{localStorage.setItem('pandao.language',lang);}catch{}
      apply();apply(document.head);
      button.textContent=lang==='en'?'中文':'English';
      button.setAttribute('aria-label',lang==='en'?'切换到中文':'Switch to English');
      document.dispatchEvent(new CustomEvent('pandao-language',{detail:lang}));
    });host.append(button);
  }
  root.PandaoLang={t:translate,set,apply,headers,canonicalHeader,get language(){return lang;},dictionary};
  function start(){apply();apply(document.head);installControl();
    let pending=false;
    new MutationObserver(()=>{if(pending)return;pending=true;queueMicrotask(()=>{pending=false;apply();});}).observe(document.body,{childList:true,subtree:true,characterData:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})(globalThis);
