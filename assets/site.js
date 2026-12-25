// ===== Product links: paste the Payhip link once a product is live =====
// Leave a link empty ("") and its buttons show "Coming soon" instead.
window.PRODUCT_URL = "https://payhip.com/b/Qpz8r";   // 2027 Personal Budget Planner
window.ANALYZER_URL = "https://payhip.com/b/DzHg0";  // Rental Property Analyzer
window.DEBT_URL = "https://payhip.com/b/hof9M";      // Debt Payoff Planner
window.BOOKS_URL = "https://payhip.com/b/sRU7j";     // Rental Property Bookkeeper
window.GOALS_URL = "https://payhip.com/b/cIHtE";     // 2027 One-Page Goal Planner
window.TOOLKIT_URL = "https://payhip.com/b/2PvGW";   // Rental Property Toolkit (Analyzer + Bookkeeper)
// =======================================================================

function showToolToast(message) {
  var t = document.createElement("div");
  t.textContent = message;
  t.style.cssText = "position:fixed;left:50%;bottom:32px;transform:translateX(-50%);background:#1f2937;color:#fff;padding:14px 22px;border-radius:10px;font:15px/1.4 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.2);z-index:9999;opacity:0;transition:opacity .2s ease;max-width:90vw;text-align:center";
  document.body.appendChild(t);
  requestAnimationFrame(function () { t.style.opacity = "1"; });
  setTimeout(function () { t.style.opacity = "0"; setTimeout(function () { t.remove(); }, 250); }, 3200);
}

document.addEventListener("DOMContentLoaded", function () {
  var products = {
    planner: { url: window.PRODUCT_URL, name: "The 2027 Budget Planner" },
    analyzer: { url: window.ANALYZER_URL, name: "The Rental Property Analyzer" },
    debt: { url: window.DEBT_URL, name: "The Debt Payoff Planner" },
    books: { url: window.BOOKS_URL, name: "The Rental Property Bookkeeper" },
    goals: { url: window.GOALS_URL, name: "The 2027 Goal Planner" },
    toolkit: { url: window.TOOLKIT_URL, name: "The Rental Property Toolkit" }
  };
  document.querySelectorAll("[data-product]").forEach(function (a) {
    var p = products[a.getAttribute("data-product") || "planner"] || products.planner;
    if (p.url) { a.href = p.url; return; }
    a.href = "#"; a.setAttribute("aria-disabled", "true"); a.textContent = "Coming soon";
    a.addEventListener("click", function (e) { e.preventDefault(); showToolToast(p.name + " is coming soon. Check back shortly!"); });
  });
  // Real screenshot of the spreadsheet under each product box
  var shots = { goals: [1280, 823, "Both pages of the 2027 One-Page Goal Planner"], planner: [1280, 682, "Monthly tab of the 2027 Personal Budget Planner"], debt: [1280, 605, "Payoff plan tab of the Debt Payoff Planner"], books: [1280, 591, "Dashboard of the Rental Property Bookkeeper"], analyzer: [1280, 918, "Analysis tab of the Rental Property Analyzer"] };
  var base = document.querySelector('script[src$="assets/site.js"]').src.replace("site.js", "img/");
  if (!document.documentElement.classList.contains("embed")) document.querySelectorAll(".cta").forEach(function (box) {
    var b = box.querySelector("[data-product]"), k = b && b.getAttribute("data-product"), s = shots[k];
    if (!s) return;
    var a = document.createElement("a"), i = document.createElement("img"), c = document.createElement("span");
    a.className = "shot"; a.href = b.href;
    i.loading = "lazy"; i.width = s[0]; i.height = s[1]; i.alt = s[2]; i.src = base + k + ".webp";
    c.textContent = k === "goals" ? "Both pages, US Letter version" : "Real screenshot with example numbers";
    a.append(i, c); box.appendChild(a);
  });
  var y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
});

window.money = function (n) {
  if (!isFinite(n)) return "–";
  if (Math.round(n) === 0) n = 0;
  var s = Math.abs(n).toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  return n < 0 ? "-" + s : s;
};
window.num = function (id) { var v = parseFloat(document.getElementById(id).value); return isFinite(v) ? v : 0; };

// Embedded version for other websites: any calculator URL + "?embed=1" shows only the tool.
if (/[?&]embed=1(&|$)/.test(location.search)) {
  document.documentElement.classList.add("embed");
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("main a[href]").forEach(function (a) { a.target = "_blank"; a.rel = "noopener"; });
    var p = document.createElement("p"), a = document.createElement("a");
    p.className = "credit"; a.href = location.origin + location.pathname; a.target = "_blank"; a.rel = "noopener"; a.textContent = "DollarWorksheet";
    p.append("Free calculator by ", a); document.querySelector("main").appendChild(p);
  });
}
