// ===== Set PRODUCT_URL after your product is live on Payhip =====
// Example: window.PRODUCT_URL = "https://payhip.com/b/abc123";
window.PRODUCT_URL = "https://payhip.com/b/Qpz8r";
// ==============================================================

function showToolToast(message) {
  var t = document.createElement("div");
  t.textContent = message;
  t.style.cssText = "position:fixed;left:50%;bottom:32px;transform:translateX(-50%);background:#1f2937;color:#fff;padding:14px 22px;border-radius:10px;font:15px/1.4 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.2);z-index:9999;opacity:0;transition:opacity .2s ease;max-width:90vw;text-align:center";
  document.body.appendChild(t);
  requestAnimationFrame(function () { t.style.opacity = "1"; });
  setTimeout(function () {
    t.style.opacity = "0";
    setTimeout(function () { t.remove(); }, 250);
  }, 3200);
}

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-product]").forEach(function (a) {
    if (window.PRODUCT_URL) {
      a.href = window.PRODUCT_URL;
    } else {
      a.href = "#";
      a.setAttribute("aria-disabled", "true");
      a.textContent = "Coming soon";
      a.addEventListener("click", function (e) {
        e.preventDefault();
        showToolToast("The 2027 Budget Planner is coming soon. Check back shortly!");
      });
    }
  });
  var y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
});

window.money = function (n) {
  if (!isFinite(n)) return "–";
  var s = Math.abs(n).toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  return n < 0 ? "-" + s : s;
};
window.num = function (id) { var v = parseFloat(document.getElementById(id).value); return isFinite(v) ? v : 0; };
