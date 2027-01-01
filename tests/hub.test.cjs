const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), crypto = require("node:crypto");
const hub = require("../hub.js");
const rootDir = path.join(__dirname, "..");
const readFile = (f) => fs.readFileSync(path.join(rootDir, f), "utf8");
const PANDA_SHA = "fd8d593e7527d7b0e12e492ad7e389a3257b41caca16b1ee7453a062fd3971b2";

const sections = (html) => {
  const at = html.search(/<section class="[^"]*\bres\b/);
  assert.ok(at > 0, "缺少搜索结果区");
  return [html.slice(0, at), html.slice(at)];
};

test("许可表述准确", () => {
  for (const f of ["index.html", "README.md", "README.en.md"]) {
    const text = readFile(f);
    assert.ok(!/开源业务工具/.test(text), f + " 仍把所有工具称为开源业务工具");
    assert.ok(!/open-source tools/i.test(text), f + " 仍把所有工具称为 open-source tools");
    assert.ok(!/open-source business tools/i.test(text), f + " 仍把所有工具称为 open-source business tools");
    assert.match(text, /tianchaodaxing@gmail\.com/);
  }
  assert.match(readFile("index.html"), /个人与非商用免费/);
  assert.match(readFile("README.en.md"), /Personal & Non-Commercial/i);
});

test("3D 熊猫内联且与官定原图一致", () => {
  const panda = require("../panda.js");
  const bytes = Buffer.from(panda.dataUri.replace(/^data:image\/png;base64,/, ""), "base64");
  assert.equal(crypto.createHash("sha256").update(bytes).digest("hex"), PANDA_SHA);
  assert.equal(panda.sha256, PANDA_SHA);
});

test("零远程资源引用与 A4 打印", () => {
  const remote = /(?:<script[^>]+src|<link[^>]+href|<img[^>]+src)\s*=\s*["']https?:|url\(\s*["']?https?:|@import|fonts\.googleapis|cdn\./i;
  for (const f of ["index.html", "style.css", "hub.js", "i18n.js", "panda.js"])
    assert.ok(!remote.test(readFile(f)), f + " 含远程资源引用");
  const css = readFile("index.html");
  assert.match(css, /@media print/);
  assert.match(css, /@page\s*\{\s*size:\s*A4/);
  assert.match(css, /print-color-adjust:\s*exact/);
});

test("本地资源零坏链", () => {
  const html = readFile("index.html");
  const refs = [...html.matchAll(/(?:src|href)="([^"#]+)"/g)].map((m) => m[1]).filter((u) => !/^(https?:|mailto:|data:)/.test(u));
  for (const ref of refs) assert.ok(fs.existsSync(path.join(rootDir, ref)), "缺少本地文件 " + ref);
});

test("目录完整性", () => {
  assert.equal(hub.CATALOG.length, 14);
  assert.equal(new Set(hub.CATALOG.map((t) => t.id)).size, 14);
  assert.equal(new Set(hub.CATALOG.map((t) => t.open)).size, 14);
  const html = readFile("index.html");
  const links = [...html.matchAll(/<a [^>]*href="(https:[^"]+)"[^>]*target="_blank" rel="noopener"/g)];
  const [browse, results] = sections(html);
  for (const tool of hub.CATALOG) {
    assert.equal(browse.split('href="' + tool.open + '"').length - 1, 1, tool.id + " 在桌面上应出现一次");
    assert.equal(results.split('href="' + tool.open + '"').length - 1, 1, tool.id + " 在搜索结果里应出现一次");
  }
  assert.equal(links.length, 28);
  assert.doesNotMatch(html, /specialist|本机批处理|专业修复|媒体与批处理/);
  assert.deepEqual(hub.CATALOG.filter((t) => t.featured).map((t) => t.id), [
    "pandao-profit", "pandao-quote", "pandao-meeting", "pandao-schedule", "pandao-funnel", "pandao-timesheet",
  ]);
});

test("搜索与分类筛选", () => {
  const counts = hub.categoryCounts(hub.CATALOG);
  assert.equal(Object.values(counts).reduce((a, b) => a + b, 0), 14);
  assert.deepEqual(hub.filterTools(hub.CATALOG, { query: "利润" }).map((t) => t.id), ["pandao-profit"]);
  assert.deepEqual(hub.filterTools(hub.CATALOG, { query: "老照片" }).map((t) => t.id), ["pandao-family-film"]);
  assert.deepEqual(hub.filterTools(hub.CATALOG, { query: "证件照" }).map((t) => t.id), ["pandao-id-photo"]);
  assert.deepEqual(hub.filterTools(hub.CATALOG, { query: "passport" }).map((t) => t.id), ["pandao-id-photo"]);
  assert.deepEqual(hub.filterTools(hub.CATALOG, { query: "工时" }).map((t) => t.id), ["pandao-timesheet"]);
  assert.deepEqual(hub.filterTools(hub.CATALOG, { query: "funnel" }).map((t) => t.id), ["pandao-funnel"]);
  assert.deepEqual(hub.filterTools(hub.CATALOG, { query: "schedule" }).map((t) => t.id), ["pandao-schedule"]);
  assert.equal(hub.filterTools(hub.CATALOG, { category: "finance" }).length, 4);
  assert.deepEqual({ ...counts }, { finance: 4, sales: 3, delivery: 2, team: 5 });
  assert.equal(hub.filterTools(hub.CATALOG, { category: "all" }).length, 14);
  assert.equal(hub.filterTools(hub.CATALOG, { query: "不存在的关键词" }).length, 0);
  assert.deepEqual(hub.summary(hub.CATALOG), { total: 14, browser: 14, local: 0 });
  const radar = hub.radarCounts(hub.CATALOG);
  assert.equal(Object.values(radar).reduce((a, b) => a + b, 0), 14);
});

test("语言参数透传", () => {
  assert.equal(
    hub.withLang("https://tianchaodaxing-beep.github.io/pandao-inventory/#demo", "en"),
    "https://tianchaodaxing-beep.github.io/pandao-inventory/?lang=en#demo",
  );
  assert.equal(
    hub.withLang("https://tianchaodaxing-beep.github.io/pandao-profit/", "en"),
    "https://tianchaodaxing-beep.github.io/pandao-profit/?lang=en",
  );
  assert.equal(
    hub.withLang("https://tianchaodaxing-beep.github.io/pandao-profit/?lang=en", "zh"),
    "https://tianchaodaxing-beep.github.io/pandao-profit/",
  );
  assert.equal(
    hub.withLang("https://tianchaodaxing-beep.github.io/pandao-inventory/?lang=en#demo", "zh"),
    "https://tianchaodaxing-beep.github.io/pandao-inventory/#demo",
  );
  const html = readFile("index.html");
  assert.ok(html.includes('searchParams.set("lang","en")'));
  assert.ok(html.includes('localStorage.getItem("pandao.language")'));
  assert.ok(html.includes('new URLSearchParams(location.search).get("lang")'));
});

test("六大经营场景切换与目标工具绑定完整", () => {
  assert.equal(hub.SCENARIOS.length, 6);
  const expectedIds = ["profit", "inventory", "reconcile", "cashflow", "quote", "funnel"];
  assert.deepEqual(hub.SCENARIOS.map((s) => s.id), expectedIds);
  const catalogIds = new Set(hub.CATALOG.map((t) => t.id));
  for (const sc of hub.SCENARIOS) {
    assert.ok(catalogIds.has(sc.toolId), "场景绑定了不存在的工具: " + sc.toolId);
    assert.ok(hub.PREVIEW_CHARTS[sc.chartId], "场景绑定了不存在的折线图: " + sc.chartId);
    assert.ok(sc.label && sc.labelEn && sc.headline && sc.headlineEn, "场景缺双语文本: " + sc.id);
    assert.equal(sc.kpis.length, 3, "场景 KPI 应为 3 项: " + sc.id);
    const chart = hub.getPreviewChart(sc.chartId);
    assert.ok(sc.defaultIndex >= 0 && sc.defaultIndex < chart.points.length, "默认焦点越界: " + sc.id);
    assert.equal(hub.getScenario(sc.id).id, sc.id);
  }
  assert.equal(hub.getScenario("unknown").id, "profit");
});

test("四类预览折线交互数据与几何计算严谨", () => {
  const chartIds = ["profit", "inventory", "reconcile", "cashflow"];
  assert.deepEqual(Object.keys(hub.PREVIEW_CHARTS), chartIds);
  const catalogIds = new Set(hub.CATALOG.map((t) => t.id));
  for (const id of chartIds) {
    const ch = hub.getPreviewChart(id);
    assert.ok(catalogIds.has(ch.toolId), "折线图绑定工具无效: " + id);
    assert.equal(ch.points.length, 8, id + " 应有 8 个采样点");
    const geom = hub.computeChartGeometry(ch, 1000, 300);
    assert.equal(geom.coords.length, 8);
    assert.match(geom.linePath, /^M[\d.]+ [\d.]+( L[\d.]+ [\d.]+){7}$/);
    assert.ok(geom.areaPath.endsWith(" Z"));
    for (const c of geom.coords) {
      assert.ok(Number.isFinite(c.x) && Number.isFinite(c.y));
      assert.ok(c.xPct >= 0 && c.xPct <= 100 && c.yPct >= 0 && c.yPct <= 100);
      assert.ok(c.point.x && c.point.xEn && c.point.tag && c.point.tagEn && c.point.detail && c.point.detailEn);
    }
  }

  // 核心算例口径校验
  const profitPts = hub.PREVIEW_CHARTS.profit.points;
  assert.equal(profitPts.find((p) => p.x === "¥53.3").primary, 0);
  assert.equal(profitPts.find((p) => p.x === "¥108").primary, 4920);
  assert.equal(profitPts.find((p) => p.x === "¥120").primary, 6000);
  assert.equal(profitPts.find((p) => p.x === "¥132").primary, 7080);

  const reconcileGap = hub.PREVIEW_CHARTS.reconcile.points.reduce((sum, p) => sum + (p.primary - p.secondary), 0);
  assert.equal(reconcileGap, -3360);

  const invDelayMin = Math.min(...hub.PREVIEW_CHARTS.inventory.points.map((p) => p.secondary));
  assert.equal(invDelayMin, -40);

  const cashMin = Math.min(...hub.PREVIEW_CHARTS.cashflow.points.map((p) => p.secondary));
  assert.equal(cashMin, 6.4);
});

test("三步串联工作流与统一字段约定", () => {
  assert.deepEqual(
    hub.WORKFLOW_STEPS.map((s) => s.toolId),
    ["pandao-profit", "pandao-inventory", "pandao-reconcile"],
  );
  assert.deepEqual(
    hub.FIELD_CONVENTIONS.map((f) => f.code),
    ["SKU", "Currency", "YYYY-MM-DD"],
  );
});

test("12 张卡片双语、线上链接与零沙盒相对路径及零多余备注", () => {
  const html = readFile("index.html");
  const i18nSrc = readFile("i18n.js");
  for (const tool of hub.CATALOG) {
    assert.ok(tool.name && tool.nameEn && tool.desc && tool.descEn, tool.id + " 缺少双语元数据");
    assert.equal(tool.open, "https://tianchaodaxing-beep.github.io/" + tool.id + "/");
    assert.ok(html.includes('href="' + tool.open + '"'), "index.html 缺少工具线上链接: " + tool.open);
    if (/[\u4e00-\u9fff]/.test(tool.name)) {
      assert.ok(i18nSrc.includes('"' + tool.name + '"'), "i18n.js 缺少中文工具名映射: " + tool.name);
    }
  }

  assert.ok(!/(\.\.\/|file:\/\/|localhost|127\.0\.0\.1|_ai_scratch|repos\/)/i.test(html), "发现沙盒路径泄露");

  // 红线：页面可见文案不含多余备注与演示数据角标
  assert.ok(!/(演示数据|假设示例|不是真实截图|内容由\s*AI\s*生成|请仔细甄别)/.test(html), "index.html 含违禁多余备注");
  assert.ok(!/(演示数据|假设示例|不是真实截图|内容由\s*AI\s*生成|请仔细甄别)/.test(readFile("hub.js")), "hub.js 含违禁多余备注");
});

test("目录、分类徽章和分布与业务清单一致", () => {
  assert.doesNotMatch(readFile("index.html"), /https:\/\/github\.com\//);
  assert.doesNotMatch(readFile("style.css"), /#047857/i);
  const ids = "profit inventory reconcile cashflow quote funnel suppliers timesheet receivables schedule meeting knowledge family-film id-photo".split(" ").map(s => "pandao-" + s);
  assert.deepEqual(hub.CATALOG.map(t => t.id).sort(), ids.sort());
  const counts = hub.categoryCounts(hub.CATALOG);
  assert.deepEqual({ ...hub.radarCounts(hub.CATALOG) }, { ...counts });
  const [browse] = sections(readFile("index.html"));
  for (const tool of hub.CATALOG) {
    const before = browse.slice(0, browse.indexOf('href="' + tool.open + '"'));
    assert.match(before.match(/.*(class="[^"]*\bc-[^"]*")/s)[1], new RegExp("\\bc-" + tool.category + "\\b"), tool.id + " 分类颜色不对");
  }
});

test("分类按钮与工具目录一致", () => {
  const html = readFile("index.html");
  const buttons = [...html.matchAll(/<button [^>]*class="([^"]+)" data-cat="([^"]*)" aria-pressed="(true|false)">.*?<span data-en="([^"]+)">([^<]+)<\/span><\/button>/gs)];
  assert.deepEqual(buttons.map((m) => m[2]), ["", "finance", "sales", "delivery", "team"]);
  assert.deepEqual(buttons.map((m) => m[3]), ["true", "false", "false", "false", "false"]);
  const [browse, results] = sections(html);
  for (const [, cls, cat] of buttons.slice(1)) {
    assert.equal(cls, "c-" + cat);
    const count = hub.filterTools(hub.CATALOG, { category: cat }).length;
    assert.ok(count > 0, cat + " 是空分类");
    const inDesk = new RegExp('<(?:a|section) class="(?:wd w\\d|app) c-' + cat + '"', "g");
    const inRows = new RegExp('<a class="row c-' + cat + '"', "g");
    assert.equal(browse.match(inDesk).length, count, cat + " 桌面上的数量不对");
    assert.equal(results.match(inRows).length, count, cat + " 搜索结果里的数量不对");
  }
});

test("标签页标题与图标", () => {
  const html = readFile("index.html");
  assert.equal(html.match(/<title[^>]*>([^<]*)<\/title>/)[1], "PANDAO 业务工具");
  assert.equal(html.match(/<link rel="icon" type="image\/png" href="data:image\/png;base64,/g).length, 1);
});
