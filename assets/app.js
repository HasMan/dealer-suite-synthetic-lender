// Keystone Practice Floorplan (test): all data below is invented. No network calls.
(function () {
  "use strict";
  var UNITS = [
  { floorDate: "06/12/26", days: 171, vehicle: "2021 Pinecrest Ridge LX", vin: "1TKLB2K56MT700100", stock: "TK-1001", principal: 2189500, interest: 23026, fees: 2500, nextDue: "09/04/26", nextAmount: 2215026 },
  { floorDate: "06/26/26", days: 157, vehicle: "2022 Harborline Cruiser SE", vin: "2TKPA7D36NT700137", stock: "TK-1002", principal: 2575000, interest: 24863, fees: 2500, nextDue: "09/18/26", nextAmount: 128800 },
  { floorDate: "07/08/26", days: 145, vehicle: "2023 Maplewood Trail XL", vin: "1TKRC4F97PT700174", stock: "TK-1003", principal: 3140000, interest: 28001, fees: 5000, nextDue: "09/25/26", nextAmount: 157000 },
  { floorDate: "07/21/26", days: 132, vehicle: "2022 Copperfield Sedan S", vin: "2TKHD8G19NT700211", stock: "TK-1004", principal: 1745000, interest: 14166, fees: 2500, nextDue: "10/02/26", nextAmount: 87300 },
  { floorDate: "08/03/26", days: 119, vehicle: "2024 Redwater Utility 4x4", vin: "1TKNE6J28RT700248", stock: "TK-1005", principal: 3680000, interest: 26932, fees: 0, nextDue: "10/09/26", nextAmount: 184000 },
  { floorDate: "08/14/26", days: 108, vehicle: "2021 Larkspur Hatch GT", vin: "2TKKF3L70MT700285", stock: "TK-1006", principal: 1398000, interest: 9286, fees: 5000, nextDue: "10/12/26", nextAmount: 69900 },
  { floorDate: "08/28/26", days: 94, vehicle: "2023 Stonebridge Wagon LE", vin: "1TKSG9M44PT700322", stock: "TK-1007", principal: 2260000, interest: 13065, fees: 2500, nextDue: "10/20/26", nextAmount: 113000 },
  { floorDate: "09/09/26", days: 82, vehicle: "2024 Quillfeather Coupe", vin: "2TKTH2N68RT700359", stock: "TK-1008", principal: 2895000, interest: 14599, fees: 2500, nextDue: "10/27/26", nextAmount: 144800 },
  { floorDate: "09/23/26", days: 68, vehicle: "2025 Ironwood Crew Truck", vin: "1TKVJ5P82ST700396", stock: "TK-1009", principal: 4125000, interest: 17251, fees: 5000, nextDue: "11/03/26", nextAmount: 206300 },
  { floorDate: "10/06/26", days: 55, vehicle: "2022 Driftmoor Crossover", vin: "2TKWK1R31NT700433", stock: "TK-1010", principal: 2450000, interest: 8287, fees: 0, nextDue: "11/10/26", nextAmount: 122500 },
  { floorDate: "10/20/26", days: 41, vehicle: "2023 Foxglove Minivan EX", vin: "1TKXL7S56PT700470", stock: "TK-1011", principal: 2715000, interest: 6846, fees: 2500, nextDue: "11/17/26", nextAmount: 135800 },
  { floorDate: "11/04/26", days: 26, vehicle: "2021 Brindle Compact Eco", vin: "2TKYM4T94MT700507", stock: "TK-1012", principal: 1182500, interest: 1891, fees: 7500, nextDue: "11/24/26", nextAmount: 59100 }

  ];
  var PER_PAGE = 10;
  var root = document.body.getAttribute("data-root") || "";
  var page = document.body.getAttribute("data-page");
  var moved = window.SITE_STATE === "moved";

  function money(c) {
    var s = String(Math.round(c)), neg = "";
    while (s.length < 3) s = "0" + s;
    var d = s.slice(0, -2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return neg + "$" + d + "." + s.slice(-2);
  }
  function td(text, num) {
    var c = document.createElement("td");
    if (num) c.className = "num";
    c.textContent = text;
    return c;
  }

  function renderMoved(app) {
    app.innerHTML = "";
    var h = document.createElement("h1");
    h.textContent = "This page has moved";
    var p = document.createElement("p");
    p.textContent = "Units on floor plan are now under Inventory.";
    var a = document.createElement("a");
    a.href = root + "inventory/units/";
    a.textContent = "Inventory → Units on floor plan";
    var p2 = document.createElement("p");
    p2.appendChild(a);
    app.appendChild(h); app.appendChild(p); app.appendChild(p2);
  }

  function renderList(app) {
    var host = document.getElementById("units-root");
    var total = UNITS.reduce(function (s, u) { return s + u.principal; }, 0);
    host.innerHTML = "";
    var sum = document.createElement("div");
    sum.className = "summary";
    var s1 = document.createElement("span"); s1.textContent = "Units on floor plan: " + UNITS.length;
    var s2 = document.createElement("span"); s2.textContent = "Total principal: " + money(total);
    sum.appendChild(s1); sum.appendChild(s2);

    var wrap = document.createElement("div");
    wrap.className = "table-wrap"; wrap.tabIndex = 0;
    wrap.setAttribute("role", "region"); wrap.setAttribute("aria-label", "Units on floor plan table");
    var table = document.createElement("table");
    var cap = document.createElement("caption");
    cap.textContent = "Units on floor plan (made-up test data)";
    table.appendChild(cap);
    var heads = ["Floor Date", "Days", "Vehicle", "VIN", "Stock #", "Principal Balance", "Interest", "Fees", "Payoff", "Next Payment Due", "Next Payment Amount"];
    var numCols = { 1: 1, 5: 1, 6: 1, 7: 1, 8: 1, 10: 1 };
    var thead = document.createElement("thead"), hr = document.createElement("tr");
    heads.forEach(function (t, i) {
      var th = document.createElement("th"); th.scope = "col"; th.textContent = t;
      if (numCols[i]) th.className = "num";
      hr.appendChild(th);
    });
    thead.appendChild(hr); table.appendChild(thead);
    var tbody = document.createElement("tbody"); table.appendChild(tbody);
    wrap.appendChild(table);

    var nav = document.createElement("nav");
    nav.className = "pager"; nav.setAttribute("aria-label", "Pagination");
    var prev = document.createElement("button"); prev.type = "button"; prev.textContent = "Previous";
    var status = document.createElement("span"); status.setAttribute("role", "status");
    var next = document.createElement("button"); next.type = "button"; next.textContent = "Next";
    nav.appendChild(prev); nav.appendChild(status); nav.appendChild(next);

    var pageNo = 0, pages = Math.ceil(UNITS.length / PER_PAGE);
    function draw() {
      tbody.innerHTML = "";
      var from = pageNo * PER_PAGE, to = Math.min(from + PER_PAGE, UNITS.length);
      UNITS.slice(from, to).forEach(function (u) {
        var tr = document.createElement("tr");
        tr.appendChild(td(u.floorDate)); tr.appendChild(td(String(u.days), true));
        tr.appendChild(td(u.vehicle)); tr.appendChild(td(u.vin)); tr.appendChild(td(u.stock));
        tr.appendChild(td(money(u.principal), true)); tr.appendChild(td(money(u.interest), true));
        tr.appendChild(td(money(u.fees), true));
        tr.appendChild(td(money(u.principal + u.interest + u.fees), true));
        tr.appendChild(td(u.nextDue)); tr.appendChild(td(money(u.nextAmount), true));
        tbody.appendChild(tr);
      });
      status.textContent = (from + 1) + " – " + to + " of " + UNITS.length;
      prev.disabled = pageNo === 0;
      next.disabled = pageNo >= pages - 1;
    }
    prev.addEventListener("click", function () { if (pageNo > 0) { pageNo--; draw(); } });
    next.addEventListener("click", function () { if (pageNo < pages - 1) { pageNo++; draw(); } });
    host.appendChild(sum); host.appendChild(wrap); host.appendChild(nav);
    draw();
  }

  if (page === "units-accounts" && moved) {
    renderMoved(document.getElementById("app"));
  } else if (page === "units-accounts" || page === "units-inventory") {
    renderList(document.getElementById("app"));
  } else if (page === "accounts" && moved) {
    var ul = document.getElementById("account-links");
    ul.innerHTML = '<li><a href="' + root + 'inventory/units/">Inventory → Units on floor plan</a></li>' +
      '<li><a href="rates/">Rates and terms</a></li>';
  }
  if (typeof module !== "undefined") module.exports = { UNITS: UNITS };
})();
