// ===== Edit this one line after the product is live on Payhip =====
window.PRODUCT_URL = "https://payhip.com/YOUR-PRODUCT-LINK";
// ==================================================================

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-product]").forEach(function (a) { a.href = window.PRODUCT_URL; });
  var y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
});

window.money = function (n) {
  if (!isFinite(n)) return "–";
  var s = Math.abs(n).toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  return n < 0 ? "-" + s : s;
};
window.num = function (id) { var v = parseFloat(document.getElementById(id).value); return isFinite(v) ? v : 0; };
