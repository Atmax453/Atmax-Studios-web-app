/* Makes every GH₵ amount stand out: bold, a little bigger, gold on dark places and green on light ones. Buttons keep their own colour. */
(function () {
  if (window.ATMAX_MONEY) return;
  window.ATMAX_MONEY = 1;
  var CSS = ".ghm{font-weight:800;font-size:1.1em;white-space:nowrap;line-height:inherit;font-style:normal;letter-spacing:0;opacity:1}.ghm.d{color:#ffd76a}.ghm.l{color:#0a7236}.ghm.big{font-size:1em}.ghw{display:inline}.btn.opt .ghm{background:#fff;color:#141012;border-radius:99px;padding:.1em .6em;font-size:1em}.cst>div,.revg>div{min-width:0}@media(max-width:480px){.cst .ghm.big,.revg .ghm.big{font-size:.74em}}";
  var RE = /GH\u20B5\s?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?/g, SKIP = /^(SCRIPT|STYLE|TEXTAREA|OPTION|SELECT|TITLE|NOSCRIPT|svg|text|tspan|CANVAS)$/;
  /* on dark places the words are light */
  function tone(el) {
    var m = getComputedStyle(el).color.match(/[\d.]+/g) || [0, 0, 0];
    return (m[0] * 0.3 + m[1] * 0.59 + m[2] * 0.11) > 140 ? "d" : "l";
  }
  function mark(n) {
    var p = n.parentElement, t = n.nodeValue;
    if (!p || t.indexOf("\u20B5") < 0 || SKIP.test(p.nodeName) || p.classList.contains("ghm") || p.isContentEditable || (p.closest && p.closest("svg"))) return;
    RE.lastIndex = 0;
    if (!RE.test(t)) return;
    var btn = p.closest && p.closest("button.btn,a.btn,.don,.stv,[data-q],[aria-pressed=true]"), cs = getComputedStyle(p);
    var cls = "ghm " + (btn ? "" : tone(p)) + (parseFloat(cs.fontSize) >= 20 ? " big" : "");
    var f = document.createDocumentFragment(), i = 0;
    t.replace(RE, function (a, k) {
      if (k > i) f.appendChild(document.createTextNode(t.slice(i, k)));
      var b = document.createElement("data");
      b.className = cls;
      b.textContent = a;
      f.appendChild(b);
      i = k + a.length;
      return a;
    });
    if (i < t.length) f.appendChild(document.createTextNode(t.slice(i)));
    /* in a flex or grid box, loose pieces would become separate columns */
    if (/flex|grid/.test(cs.display) && f.childNodes.length > 1) {
      var w = document.createElement("span");
      w.className = "ghw";
      w.appendChild(f);
      f = w;
    }
    p.replaceChild(f, n);
  }
  function scan(r) {
    if (r.nodeType === 3) return mark(r);
    if (r.nodeType !== 1 || SKIP.test(r.nodeName) || (r.textContent || "").indexOf("\u20B5") < 0) return;
    var w = document.createTreeWalker(r, 4, null, false), L = [];
    while (w.nextNode()) if (w.currentNode.nodeValue.indexOf("\u20B5") >= 0) L.push(w.currentNode);
    L.forEach(mark);
  }
  function go() {
    var s = document.createElement("style");
    s.textContent = CSS;
    document.head.appendChild(s);
    scan(document.body);
    if (window.MutationObserver) new MutationObserver(function (M) {
      M.forEach(function (m) {
        if (m.type === "characterData") mark(m.target);
        else [].forEach.call(m.addedNodes, function (n) { if (n.parentNode) scan(n); });
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
    /* light or dark screen chosen in the dashboard, or a new look: check the colours again */
    if (window.MutationObserver) {
      var o = new MutationObserver(function () {
        [].forEach.call(document.querySelectorAll(".ghm.d,.ghm.l"), function (e) {
          var t = tone(e.parentElement);
          if (!e.classList.contains(t)) { e.classList.remove("d", "l"); e.classList.add(t); }
        });
      }), a = { attributes: true, attributeFilter: ["class", "style", "data-theme"] };
      o.observe(document.documentElement, a);
      o.observe(document.body, a);
    }
  }
  if (document.body) go(); else document.addEventListener("DOMContentLoaded", go);
})();
