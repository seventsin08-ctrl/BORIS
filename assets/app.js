(function () {
  "use strict";

  var MENU = window.BORIS_MENU || {};
  var tabsEl = document.querySelector(".tabs");
  var panel = document.getElementById("menu-panel");

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function tagHtml(tag) {
    if (tag === "best") return ' <span class="tag tag--best">Best Seller</span>';
    if (tag === "fave") return ' <span class="tag tag--fave">Barista’s Fave</span>';
    return "";
  }

  function renderGroup(g) {
    var hasCols = g.cols && g.cols.length;
    var html = '<div class="menu-group">';
    html += '<div class="menu-group__head"><h3>' + esc(g.name) + "</h3>";
    if (hasCols) {
      html += '<div class="cols" aria-hidden="true">' +
        g.cols.map(function (c) { return "<span>" + esc(c) + "</span>"; }).join("") + "</div>";
    }
    html += "</div>";
    if (g.note) html += '<p class="menu-note">' + esc(g.note) + "</p>";
    html += '<ul class="items">';
    g.items.forEach(function (it) {
      html += '<li class="item"><div class="item__text"><span class="item__name">' + esc(it.name) + "</span>" + tagHtml(it.tag);
      if (it.desc) html += '<span class="item__desc">' + esc(it.desc) + "</span>";
      html += "</div>";
      if (it.prices) {
        html += '<div class="cols">' + it.prices.map(function (p, i) {
          var label = g.cols[i] || "";
          return p == null
            ? '<span class="na" aria-label="' + esc(label) + ' not available">–</span>'
            : '<span><em class="mobile-label">' + esc(label) + "</em>" + p + "</span>";
        }).join("") + "</div>";
      } else if (it.price != null) {
        html += '<div class="price">₱' + it.price + "</div>";
      }
      html += "</li>";
    });
    html += "</ul></div>";
    return html;
  }

  function renderExtras(extras) {
    return '<div class="extras">' + extras.map(function (x) {
      return '<div class="extras__box"><h4>' + esc(x.name) + '</h4><ul class="price-list">' +
        x.items.map(function (r) {
          return "<li><span>" + esc(r[0]) + "</span><span>+" + r[1] + "</span></li>";
        }).join("") + "</ul></div>";
    }).join("") + "</div>";
  }

  function show(key) {
    var cat = MENU[key];
    if (!cat) return;
    Array.prototype.forEach.call(tabsEl.children, function (b) {
      var on = b.dataset.key === key;
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
    });
    var html = '<div class="menu__title"><h3>' + esc(cat.title) + "</h3><p>" + esc(cat.sub) + "</p></div>";
    html += '<div class="menu__grid">' + cat.groups.map(renderGroup).join("") + "</div>";
    if (cat.extras) html += renderExtras(cat.extras);
    panel.innerHTML = html;
    try { localStorage.setItem("boris-tab", key); } catch (e) { /* ignore */ }
  }

  var keys = Object.keys(MENU);
  keys.forEach(function (key) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "tab";
    b.setAttribute("role", "tab");
    b.dataset.key = key;
    b.textContent = MENU[key].label;
    b.addEventListener("click", function () { show(key); });
    tabsEl.appendChild(b);
  });

  tabsEl.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    var cur = keys.indexOf(document.activeElement.dataset.key);
    if (cur < 0) return;
    var next = (cur + (e.key === "ArrowRight" ? 1 : keys.length - 1)) % keys.length;
    show(keys[next]);
    tabsEl.children[next].focus();
  });

  var saved = null;
  try { saved = localStorage.getItem("boris-tab"); } catch (e) { /* ignore */ }
  show(MENU[saved] ? saved : keys[0]);

  // mobile nav
  var toggle = document.querySelector(".nav__toggle");
  var links = document.getElementById("nav-links");
  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
