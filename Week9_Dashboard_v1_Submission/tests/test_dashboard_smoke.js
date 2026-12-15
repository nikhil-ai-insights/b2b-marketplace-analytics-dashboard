// Dashboard v1 smoke test - runs with Node.js, no external packages required.
const fs = require("fs");
const vm = require("vm");
const assert = require("assert");
const path = require("path");

const htmlPath = path.resolve(__dirname, "../dashboard/index.html");
const html = fs.readFileSync(htmlPath, "utf8");
const jsonMatch = html.match(/<script id="dashboardData" type="application\/json">([\s\S]*?)<\/script>/);
const scripts = [...html.matchAll(/<script(?: [^>]*)?>([\s\S]*?)<\/script>/g)];
assert(jsonMatch, "embedded dashboard data exists");
assert(scripts.length === 2, "expected data and app scripts");
const appScript = scripts[1][1];

class El {
  constructor(id) {
    this.id = id; this.value = id === "yearFilter" || id === "categoryFilter" ? "all" : "";
    this.innerHTML = ""; this.textContent = ""; this.listeners = {}; this.children = [];
  }
  addEventListener(event, fn) { this.listeners[event] = fn; }
  appendChild(child) { this.children.push(child); }
}
const ids = ["dashboardData","yearFilter","categoryFilter","resetBtn","kpiGrid","filterCaption",
 "monthlyChart","categoryChart","rfmChart","cohortTable","paymentTable","inventorySummary",
 "statCards","statTable","qualitySummary","baselineTable","deepKpiTable"];
const elements = Object.fromEntries(ids.map(id => [id,new El(id)]));
elements.dashboardData.textContent = jsonMatch[1];
const document = {
  getElementById(id) { if (!elements[id]) elements[id] = new El(id); return elements[id]; },
  createElement() { return new El("option"); }
};
vm.runInNewContext(appScript, { document, console, Set, Math, Number, String, Object, Array, JSON });

function orderCountFromHtml() {
  const m = elements.kpiGrid.innerHTML.match(/<div class="kpi-label">Orders<\/div><div class="kpi-value">([\d,]+)<\/div>/);
  assert(m, "orders KPI rendered");
  return Number(m[1].replaceAll(",",""));
}
assert.equal(orderCountFromHtml(), 600, "all order KPI");
assert(elements.monthlyChart.innerHTML.includes("<svg"), "monthly trend rendered");
assert(elements.categoryChart.innerHTML.includes("<svg"), "category chart rendered");
assert(elements.cohortTable.innerHTML.includes("2024Q4"), "cohort table rendered");
assert(elements.statTable.innerHTML.includes("Not significant"), "statistical table rendered");

elements.yearFilter.value = "2024";
elements.yearFilter.listeners.change();
assert.equal(orderCountFromHtml(), 289, "2024 filter recalculates order count");
elements.categoryFilter.value = "Chemicals";
elements.categoryFilter.listeners.change();
assert.equal(orderCountFromHtml(), 22, "year + category filters recalculate order count");
assert(elements.filterCaption.textContent.includes("2024"), "filter caption updates");

elements.resetBtn.listeners.click();
assert.equal(orderCountFromHtml(), 600, "reset restores complete dataset");
assert.equal(elements.yearFilter.value, "all");
assert.equal(elements.categoryFilter.value, "all");

console.log("PASS: dashboard renders and filters correctly (600 all-time, 289 in 2024, 22 in 2024 Chemicals).");
