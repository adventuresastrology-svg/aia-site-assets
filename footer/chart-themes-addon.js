
(function () {
  "use strict";
  if (window.AIAChartThemes) { return; }

  /* AIA CHART THEMES ADD-ON (cth-) 1.0, 2026-12-19. ES5 only.
     A compact version of the Chart Calculator and Theme Builder that other tools can show.
     The theme engine is not copied here. It is borrowed, on demand, from the Theme Builder
     page, so there is one engine to maintain. Placements: Celebrity Chart Lookup,
     famous chart pages, Adventures in Right Now (transit version), Read the Sky You Were Born Under. */

  var SRC = "/adventures-in-chart-themes";
  var loading = false, queue = [], failed = false;
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var LEVELS = [["b", "Beginner"], ["i", "Intermediate"], ["a", "Advanced"]];
  var SLOW = { jupiter: "growth and opportunity", saturn: "tests, structure and accountability", uranus: "sudden change and breaking free", neptune: "softening, dissolving and imagination", pluto: "deep and lasting transformation", chiron: "tender places and healing" };
  var FAST = { mars: "drive, heat and friction", sun: "attention and vitality", venus: "ease, pleasure and connection", mercury: "conversation and new thinking" };
  var ASPW = { conjunction: ["conjunct", "joining forces with this theme"], opposition: ["opposite", "pulling against this theme"], square: ["square", "putting pressure on this theme"], trine: ["trine", "supporting this theme"], sextile: ["sextile", "opening a door for this theme"] };

  function ready() { return !!(window.ATB_CORE && window.ATB_ENGINE && window.ATB_THEMES); }

  function load(cb) {
    if (ready()) { cb(true); return; }
    if (failed) { cb(false); return; }
    queue.push(cb);
    if (loading) { return; }
    loading = true;
    function done(ok) {
      var q = queue, i;
      loading = false; queue = [];
      if (!ok) { failed = true; }
      for (i = 0; i < q.length; i++) { q[i](ok); }
    }
    var x = new XMLHttpRequest();
    x.open("GET", SRC, true);
    x.onreadystatechange = function () {
      var html, a, b, end, s;
      if (x.readyState !== 4) { return; }
      if (x.status < 200 || x.status >= 300) { done(false); return; }
      try {
        html = x.responseText;
        a = html.indexOf("var ATB_CORE");
        if (a < 0) { done(false); return; }
        end = html.indexOf("<" + "/script>", a);
        b = html.indexOf("Theme Builder : interface", a);
        if (b > 0) { b = html.lastIndexOf("/*", b); }
        if (b < 0 || b > end) { b = end; }
        s = document.createElement("script");
        s.text = html.slice(a, b);
        document.head.appendChild(s);
        done(ready());
      } catch (e) { done(false); }
    };
    x.send();
  }

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function cap(s) { s = String(s); return s.charAt(0).toUpperCase() + s.slice(1); }
  function val(id) { var e = document.getElementById(id); return e ? String(e.value || "") : ""; }

  /* Hours east of UT for a local clock time in an IANA zone. */
  function tzOffset(tz, y, m, d, hh, mi) {
    try {
      var f = new Intl.DateTimeFormat("en-US", { timeZone: tz, hour12: false, year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric" });
      var wall = Date.UTC(y, m - 1, d, hh, mi), off = 0, i, k, p, o, inst;
      if (y < 100) { return null; }
      for (i = 0; i < 3; i++) {
        inst = wall - off * 3600000;
        p = f.formatToParts(new Date(inst)); o = {};
        for (k = 0; k < p.length; k++) { o[p[k].type] = parseInt(p[k].value, 10); }
        if (o.hour === 24) { o.hour = 0; }
        off = (Date.UTC(o.year, o.month - 1, o.day, o.hour, o.minute) - inst) / 3600000;
      }
      return isNaN(off) ? null : off;
    } catch (e) { return null; }
  }

  function bodyLon(ch, key) {
    var i;
    for (i = 0; i < ch.bodies.length; i++) { if (ch.bodies[i].key === key) { return ch.bodies[i].lon; } }
    return 0;
  }

  /* Without a birth time the houses and angles are unknown, so that evidence is set aside. */
  function untimed(list, moonShaky) {
    var out = [], i, j, t, e, keep, sum;
    for (i = 0; i < list.length; i++) {
      t = list[i]; keep = []; sum = 0;
      for (j = 0; j < t.evidence.length; j++) {
        e = t.evidence[j];
        if (e.kind === "angle" || e.kind === "house" || e.kind === "ruler") { continue; }
        if (/house|ascendant|midheaven|rising|angle|fortune/i.test(e.text)) { continue; }
        if (/moon/i.test(e.text) && (e.kind !== "sign" || moonShaky)) { continue; }
        keep.push(e); sum += e.weight;
      }
      if (keep.length) { out.push({ key: t.key, name: t.name, also: t.also, claim: t.claim, theme: t.theme, evidence: keep, score: sum }); }
    }
    out.sort(function (p, q) { return q.score - p.score; });
    return out;
  }

  function read(b, level, when, acl) {
    var C = window.ATB_CORE, E = window.ATB_ENGINE, TH = window.ATB_THEMES;
    var hour = b.timed ? (b.hh + b.mi / 60) : 12;
    var natal = C.computeChart(b.y, b.m, b.d, hour - b.off, b.lat, b.lon, "placidus");
    var sky = when ? C.computeChart(when.y, when.m, when.d, when.h, b.lat, b.lon, "placidus") : natal;
    /* Celebrity Chart Lookup only: follow its Chart settings (zodiac and house system) */
    var X = acl && window.AIA_ACLX && window.AIA_ACLX.themes ? window.AIA_ACLX : null, ay = 0;
    if (X) { try { ay = X.themes(natal, b, C) || 0; } catch (eX) { ay = 0; } }
    var rep = E.buildReport(natal, sky, { minor: false });
    var themes = TH.build(natal, rep.aspects, level);
    var shaky = false, m0, m1;
    if (!b.timed) {
      m0 = bodyLon(C.computeChart(b.y, b.m, b.d, 0 - b.off, b.lat, b.lon, "placidus"), "moon");
      m1 = bodyLon(C.computeChart(b.y, b.m, b.d, 24 - b.off, b.lat, b.lon, "placidus"), "moon");
      shaky = Math.floor(C.norm360(m0 - ay) / 30) !== Math.floor(C.norm360(m1 - ay) / 30);
      themes = untimed(themes, shaky);
    }
    return { natal: natal, rep: rep, themes: themes, timed: b.timed, shaky: shaky };
  }

  /* The natal points that carry a theme: its planets, plus anything placed in its signs or houses. */
  function carriers(theme, natal, timed) {
    var E = window.ATB_ENGINE, c = {}, i, b;
    for (i = 0; i < natal.bodies.length; i++) {
      b = natal.bodies[i];
      if (E.MAJORS.indexOf(b.key) < 0 && b.key !== "chiron") { continue; }
      if (theme.planets && theme.planets[b.key]) { c[b.key] = 1; }
      if (theme.signs && theme.signs[E.signIndex(b.lon)]) { c[b.key] = 1; }
      if (timed && theme.houses && theme.houses[b.house]) { c[b.key] = 1; }
    }
    if (timed && theme.houses) {
      if (theme.houses[1]) { c.asc = 1; }
      if (theme.houses[10]) { c.mc = 1; }
    }
    return c;
  }

  function hitsFor(t, r) {
    var c = carriers(t.theme, r.natal, r.timed), tr = r.rep.transits, slow = [], fast = [], i, x;
    for (i = 0; i < tr.length; i++) {
      x = tr[i];
      if (x.type !== "major" || !c[x.n] || !ASPW[x.asp]) { continue; }
      if (SLOW[x.t] && x.orb <= 2) { slow.push(x); }
      else if (FAST[x.t] && x.orb <= 1.5) { fast.push(x); }
    }
    function byOrb(p, q) { return p.orb - q.orb; }
    slow.sort(byOrb); fast.sort(byOrb);
    return { slow: slow.slice(0, 3), fast: slow.length ? [] : fast.slice(0, 2) };
  }

  function activeNames(a) {
    var out = [], i;
    a = a.slice(0).sort(function (p, q) { return p.o - q.o; }).slice(0, 3);
    for (i = 0; i < a.length; i++) { out.push(a[i].n); }
    return out.join(", ");
  }

  function hitLine(x, brief) {
    var E = window.ATB_ENGINE, w = ASPW[x.asp];
    return "<li><b>" + esc(E.pname(x.t)) + (x.retro ? " (retrograde)" : "") + " " + w[0] + " your natal " + esc(E.pname(x.n)) + "</b> | orb " + x.orb.toFixed(1) + "\u00B0 | brings " + (SLOW[x.t] || FAST[x.t]) + ", " + w[1] + (brief ? " (brief, a few days)" : "") + "</li>";
  }

  function render(st) {
    var r = st.reading, list = r.themes, shown = [], faint = [], h = [], i, j, t, open, w, band, hits, active = [], paras, ev;
    for (i = 0; i < list.length; i++) {
      t = list[i];
      if (shown.length < 3 || (shown.length < 6 && (r.timed ? t.band !== "a trace" : t.score >= list[0].score * 0.45))) { shown.push(t); }
      else { faint.push(t.name); }
    }
    h.push('<div class="cth-eyebrow">Chart Themes</div>');
    h.push('<div class="cth-title">' + esc(st.title) + '</div>');
    h.push('<div class="cth-sub">' + esc(st.sub) + '</div>');
    h.push('<div class="cth-levels" role="group" aria-label="Reading level">');
    for (i = 0; i < LEVELS.length; i++) {
      h.push('<button type="button" class="cth-lv" data-cth-lv="' + LEVELS[i][0] + '" aria-pressed="' + (st.level === LEVELS[i][0] ? "true" : "false") + '">' + LEVELS[i][1] + '</button>');
    }
    h.push('</div>');
    if (!r.timed) {
      h.push('<div class="cth-note">Birth time unknown. This reading uses signs and aspects only. Houses, the Rising sign and the Midheaven are left out, so a confirmed birth time could change the order.' + (r.shaky ? ' The Moon changes sign on this date, so it is left out as well.' : '') + '</div>');
    }
    if (!shown.length) {
      h.push('<div class="cth-note">No theme repeats clearly enough to report for this chart.</div>');
    }
    if (st.when) {
      for (i = 0; i < shown.length; i++) {
        shown[i].hits = hitsFor(shown[i], r);
        if (shown[i].hits.slow.length) { active.push({ n: shown[i].name, o: shown[i].hits.slow[0].orb }); }
      }
      h.push('<div class="cth-note">' + (active.length ? 'Most active on ' + esc(st.whenText) + ': <b>' + esc(activeNames(active)) + '</b>.' : 'No slow planet is in close contact with your leading themes on ' + esc(st.whenText) + '.') + ' Slow planets (Jupiter through Pluto, and Chiron) are counted within 2 degrees of exact.</div>');
    }
    h.push('<div class="cth-list">');
    for (i = 0; i < shown.length; i++) {
      t = shown[i]; open = !!st.open[t.key];
      w = r.timed ? Math.max(4, Math.min(100, Math.round(t.pct))) : Math.max(4, Math.round(100 * t.score / list[0].score));
      band = r.timed ? cap(t.band) + " | " + Math.round(t.pct) + "%" : (i === 0 ? "Leading" : "");
      h.push('<div class="cth-item">');
      h.push('<button type="button" class="cth-row" data-cth-key="' + esc(t.key) + '" aria-expanded="' + (open ? "true" : "false") + '">');
      h.push('<span class="cth-nm"><span class="cth-name">' + esc(t.name) + '</span><span class="cth-also">' + esc(t.also) + '</span></span>');
      h.push('<span class="cth-band">' + esc(band) + '</span>');
      h.push('<span class="cth-meter"><span style="width:' + w + '%"></span></span>');
      h.push('<span class="cth-claim">In short: ' + esc(t.claim) + '.</span>');
      h.push('<span class="cth-tog">' + (open ? "Hide the reading" : "Show the reading") + '</span>');
      h.push('</button>');
      if (st.when) {
        hits = t.hits;
        if (hits.slow.length || hits.fast.length) {
          h.push('<div class="cth-now"><span class="cth-tag' + (hits.slow.length ? ' cth-on' : '') + '">' + (hits.slow.length ? "Active now" : "Lightly touched") + '</span><ul>');
          for (j = 0; j < hits.slow.length; j++) { h.push(hitLine(hits.slow[j], false)); }
          for (j = 0; j < hits.fast.length; j++) { h.push(hitLine(hits.fast[j], true)); }
          h.push('</ul></div>');
        } else {
          h.push('<div class="cth-now"><span class="cth-tag">Quiet for now</span> Nothing in the sky is in close contact with the parts of your chart that carry this theme.</div>');
        }
      }
      if (open) {
        paras = r.timed && t.detail ? t.detail : [t.theme[st.level] || t.theme.b, "What it gives you: " + t.theme.gift + ". What to watch: " + t.theme.watch + "."];
        h.push('<div class="cth-body">');
        for (j = 0; j < paras.length; j++) { h.push('<p>' + esc(paras[j]) + '</p>'); }
        ev = t.evidence.slice(0, 8);
        h.push('<div class="cth-evh">Where it shows up in this chart</div><ul class="cth-ev">');
        for (j = 0; j < ev.length; j++) { h.push('<li>' + esc(cap(ev[j].text)) + '</li>'); }
        h.push('</ul></div>');
      }
      h.push('</div>');
    }
    h.push('</div>');
    if (faint.length) { h.push('<div class="cth-faint">Also present, more faintly: ' + esc(faint.join(", ")) + '.</div>'); }
    h.push('<div class="cth-foot"><a href="' + SRC + '">Open the full Chart Calculator and Theme Builder</a> | the wheel, positions, aspect grid and the complete theme reading for any chart.</div>');
    st.el.innerHTML = h.join("");
  }

  function compute(st) {
    try { st.reading = read(st.birth, st.level, st.when, st.acl); render(st); }
    catch (e) { st.el.innerHTML = '<div class="cth-note">The theme reading could not be worked out for this chart. <a href="' + SRC + '">Open the full Chart Calculator and Theme Builder</a>.</div>'; }
  }

  function up(node, attr, stop) {
    while (node && node !== stop) {
      if (node.getAttribute && node.getAttribute(attr) !== null) { return node; }
      node = node.parentNode;
    }
    return null;
  }

  /* cfg: { birth, title, sub, when, whenText } */
  function mount(el, cfg) {
    var st = { el: el, acl: !!cfg.acl, birth: cfg.birth, title: cfg.title, sub: cfg.sub, when: cfg.when || null, whenText: cfg.whenText || "", level: "b", open: {}, reading: null };
    if (!/(^| )cth-wrap( |$)/.test(el.className)) { el.className = (el.className ? el.className + " " : "") + "cth-wrap"; }
    el.innerHTML = '<div class="cth-note">Reading the chart for repeating themes.</div>';
    el.onclick = function (ev) {
      var tg = ev.target || ev.srcElement, n = up(tg, "data-cth-lv", el), k;
      if (n) { st.level = n.getAttribute("data-cth-lv"); compute(st); return; }
      n = up(tg, "data-cth-key", el);
      if (n && st.reading) { k = n.getAttribute("data-cth-key"); st.open[k] = !st.open[k]; render(st); }
    };
    load(function (ok) {
      if (!ok) { el.innerHTML = '<div class="cth-note">The theme reading could not load just now. <a href="' + SRC + '">Open the full Chart Calculator and Theme Builder</a>.</div>'; return; }
      compute(st);
    });
    return st;
  }

  function css() {
    if (document.getElementById("cth-css")) { return; }
    var s = document.createElement("style");
    s.id = "cth-css";
    s.appendChild(document.createTextNode([
      ".cth-wrap{box-sizing:border-box;margin:18px 0 0;padding:18px;border:2px solid rgba(127,127,127,.4);border-radius:16px;background:rgba(127,127,127,.06);color:inherit;font-family:inherit;font-size:17px;line-height:1.5;text-align:left;text-transform:none;letter-spacing:normal;scroll-margin-top:190px}",
      ".cth-wrap *{box-sizing:border-box}",
      ".cth-wrap [hidden]{display:none !important}",
      ".cth-wrap .cth-eyebrow{font-size:12px;letter-spacing:.14em;text-transform:uppercase;opacity:.8}",
      ".cth-wrap .cth-title{font-size:24px;line-height:1.2;font-weight:700;margin:4px 0 6px}",
      ".cth-wrap .cth-sub{margin:0 0 12px}",
      ".cth-wrap .cth-levels{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}",
      ".cth-wrap:not(#cth-0):not(#cth-2) button:not(#cth-1){background:transparent !important;font-variant:normal !important;font-family:inherit !important;color:inherit !important;cursor:pointer;margin:0 !important;text-transform:none !important;letter-spacing:normal !important;font-weight:400 !important;min-height:0 !important;height:auto !important;box-shadow:none !important;text-shadow:none !important}",
      ".cth-wrap:not(#cth-0):not(#cth-2) .cth-lv:not(#cth-1){padding:6px 14px !important;border:2px solid currentColor !important;border-radius:999px !important;background:transparent !important;font-size:14px !important;line-height:1.3 !important;width:auto !important}",
      ".cth-wrap:not(#cth-0):not(#cth-2) .cth-lv[aria-pressed='true']:not(#cth-1){background:#0E6058 !important;border-color:#0E6058 !important;color:#fff !important}",
      ".cth-wrap .cth-note{margin:0 0 12px;padding:9px 12px;border-left:4px solid #1E8C80;background:rgba(30,140,128,.12);font-size:16px}",
      ".cth-wrap .cth-item{border-top:1px solid rgba(127,127,127,.4);padding:0 0 4px}",
      ".cth-wrap:not(#cth-0):not(#cth-2) .cth-row:not(#cth-1){display:grid !important;grid-template-columns:minmax(0,1fr) auto;gap:6px 12px;align-items:end;width:100% !important;padding:12px 0 8px !important;border:0 !important;border-radius:0 !important;background:transparent !important;text-align:left !important;font-size:17px !important;line-height:1.4 !important}",
      ".cth-wrap .cth-name{display:block;font-size:20px;font-weight:700;line-height:1.25}",
      ".cth-wrap .cth-also{display:block;font-size:15px;opacity:.85}",
      ".cth-wrap .cth-band{font-size:14px;white-space:nowrap;font-weight:700}",
      ".cth-wrap .cth-meter{grid-column:1/-1;display:block;height:9px;border-radius:999px;background:rgba(127,127,127,.28);overflow:hidden}",
      ".cth-wrap .cth-meter span{display:block;height:100%;border-radius:999px;background:#1E8C80}",
      ".cth-wrap .cth-claim{font-style:italic;font-size:16px}",
      ".cth-wrap .cth-tog{font-size:14px;text-decoration:underline;white-space:nowrap}",
      ".cth-wrap .cth-now{margin:0 0 10px;font-size:16px}",
      ".cth-wrap .cth-now ul,.cth-wrap .cth-ev{margin:6px 0 0;padding:0 0 0 1.2em;list-style:disc}",
      ".cth-wrap .cth-now li,.cth-wrap .cth-ev li{margin:0 0 4px;font-size:16px;line-height:1.45}",
      ".cth-wrap .cth-tag{display:inline-block;padding:2px 10px;margin:0 6px 0 0;border:2px solid currentColor;border-radius:999px;font-size:13px;font-weight:700}",
      ".cth-wrap .cth-tag.cth-on{background:#0E6058;border-color:#0E6058;color:#fff}",
      ".cth-wrap .cth-body{padding:2px 0 10px}",
      ".cth-wrap .cth-body p{margin:0 0 10px;font-size:17px;line-height:1.55}",
      ".cth-wrap .cth-evh{font-weight:700;font-size:15px;margin:4px 0 0}",
      ".cth-wrap .cth-faint{border-top:1px solid rgba(127,127,127,.4);padding:10px 0 0;font-size:16px}",
      ".cth-wrap .cth-foot{margin:10px 0 0;font-size:15px}",
      ".cth-wrap a{color:inherit;text-decoration:underline}",
      "@media (max-width:520px){.cth-wrap{padding:14px}.cth-wrap .cth-row{grid-template-columns:minmax(0,1fr)}.cth-wrap .cth-title{font-size:21px}}"
    ].join("\n")));
    document.head.appendChild(s);
  }

  /* ---- Placement 1: Celebrity Chart Lookup ---- */
  var aclName = null, aclOpen = false, aclAuto = /[?&]themes=1/.test(location.search);

  function aclRec() {
    var h = document.querySelector("#acl-prof h2"), d, n, i;
    if (!h || !window.AIA_ACL || !window.AIA_ACL.data) { return null; }
    n = h.textContent.replace(/\s+/g, " ").replace(/^ | $/g, ""); d = window.AIA_ACL.data;
    for (i = 0; i < d.length; i++) { if (d[i].n === n) { return d[i]; } }
    return null;
  }

  function recBirth(r) {
    var timed = !!r.t, p = timed ? String(r.t).split(":") : ["12", "0"];
    return { y: r.y, m: r.m, d: r.d, hh: parseInt(p[0], 10), mi: parseInt(p[1], 10) || 0, off: r.off || 0, lat: r.lat, lon: r.lon, timed: timed };
  }

  function aclDraw() {
    var sec = document.getElementById("cth-acl"), btn = document.getElementById("cth-open"), r = aclRec();
    if (!sec || !btn) { return; }
    btn.setAttribute("aria-pressed", aclOpen ? "true" : "false");
    btn.textContent = aclOpen ? "Hide themes" : "See themes";
    if (!aclOpen || !r) { sec.style.display = "none"; sec.innerHTML = ""; return; }
    sec.style.display = "";
    mount(sec, { acl: true, birth: recBirth(r), title: "The Themes in " + r.n + "'s Chart", sub: "A theme is an archetype that shows up in several separate places in the same chart. The more places it repeats, the more strongly it runs through the life. The reading is worded as if speaking to the person whose chart it is." });
  }

  if (window.addEventListener) { window.addEventListener("aia-acl-settings", function () { if (aclOpen) { aclDraw(); } }); }

  function tickAcl() {
    var bar = document.getElementById("acl-bar"), view = document.getElementById("acl-view"), btn, sec, r;
    if (!bar || !view) { return; }
    if (!document.getElementById("cth-open")) {
      btn = document.createElement("button");
      btn.type = "button"; btn.id = "cth-open"; btn.className = "acl-btn cth-open";
      btn.setAttribute("aria-pressed", "false");
      btn.textContent = "See themes";
      btn.onclick = function () { aclOpen = !aclOpen; aclDraw(); };
      bar.appendChild(btn);
    }
    if (!document.getElementById("cth-acl")) {
      sec = document.createElement("section");
      sec.id = "cth-acl"; sec.style.display = "none";
      view.appendChild(sec);
      aclName = null;
    }
    r = aclRec();
    if ((r ? r.n : "") !== aclName) {
      aclName = r ? r.n : "";
      if (aclAuto && r) { aclAuto = false; aclOpen = true; aclDraw(); setTimeout(function () { var s = document.getElementById("cth-acl"); if (s && s.scrollIntoView) { s.scrollIntoView({ behavior: "smooth", block: "start" }); } }, 900); }
      else { aclDraw(); }
    }
  }

  /* ---- Placement 2: famous chart pages get a link into the Lookup with themes open ---- */
  function tickPost() {
    var links, base = null, last, i, href, p, np, a, h1, name;
    if (!/^\/famous-charts\/[^\/]+/.test(location.pathname) || document.getElementById("cth-post-link")) { return; }
    links = document.querySelectorAll('article a[href*="/chart-calculation-station?chart="]');
    if (!links.length) { return; }
    for (i = 0; i < links.length; i++) {
      href = links[i].getAttribute("href");
      if (href.indexOf("transits=1") < 0 && href.indexOf("themes=1") < 0) { base = links[i]; break; }
    }
    if (!base) { return; }
    last = links[links.length - 1];
    href = base.getAttribute("href");
    href = href.indexOf("#") >= 0 ? href.replace("#", "&themes=1#") : href + "&themes=1";
    h1 = document.querySelector("article h1");
    name = h1 ? h1.textContent.replace(/\s+/g, " ").replace(/^ | $/g, "").replace(/ Birth Chart$/i, "") : "";
    a = document.createElement("a");
    a.id = "cth-post-link"; a.href = href;
    a.textContent = "See the chart themes for " + (name || "this chart");
    p = last.parentNode;
    if (p && p.tagName === "P" && p.parentNode) {
      np = document.createElement("p"); np.className = p.className; np.appendChild(a);
      p.parentNode.insertBefore(np, p.nextSibling);
    } else if (last.parentNode) {
      last.parentNode.insertBefore(a, last.nextSibling);
      last.parentNode.insertBefore(document.createTextNode(" | "), a);
    }
  }

  /* ---- Placements 3 and 4: tools with a birth form (date, time, latitude, longitude, zone) ---- */
  var FORMS = [
    { id: "cth-arn", res: "arn-res", inside: true, date: "arn-date", time: "arn-time", unk: "arn-unk", lat: "arn-b-lat", lon: "arn-b-lon", tz: "arn-b-tz", when: "arn-when", min: 1 },
    { id: "cth-aa", res: "aa-output", inside: false, date: "aa-b-date", time: "aa-b-time", unk: "aa-no-time", lat: "aa-b-lat", lon: "aa-b-lon", tz: "aa-b-tz", when: null, min: 120 }
  ];

  function formBirth(f) {
    var dm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(val(f.date)), tm = /^(\d{1,2}):(\d{2})/.exec(val(f.time));
    var unk = document.getElementById(f.unk), lat = parseFloat(val(f.lat)), lon = parseFloat(val(f.lon));
    var timed, y, m, d, hh, mi, tz, off;
    if (!dm) { return null; }
    timed = !!tm && !(unk && unk.checked);
    if (isNaN(lat) || isNaN(lon)) { if (timed) { return null; } lat = 0; lon = 0; }
    y = parseInt(dm[1], 10); m = parseInt(dm[2], 10); d = parseInt(dm[3], 10);
    hh = timed ? parseInt(tm[1], 10) : 12; mi = timed ? parseInt(tm[2], 10) : 0;
    tz = val(f.tz).replace(/\s+/g, "");
    off = tz ? tzOffset(tz, y, m, d, hh, mi) : null;
    if (off === null) { off = Math.round(lon / 15); }
    return { y: y, m: m, d: d, hh: hh, mi: mi, off: off, lat: lat, lon: lon, timed: timed };
  }

  function formWhen(f) {
    var wm = f.when ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(val(f.when)) : null, now = new Date(), y, m, d;
    if (!f.when) { return null; }
    if (!wm) { y = now.getFullYear(); m = now.getMonth() + 1; d = now.getDate(); }
    else { y = parseInt(wm[1], 10); m = parseInt(wm[2], 10); d = parseInt(wm[3], 10); }
    if (y === now.getFullYear() && m === now.getMonth() + 1 && d === now.getDate()) {
      return { y: now.getUTCFullYear(), m: now.getUTCMonth() + 1, d: now.getUTCDate(), h: now.getUTCHours() + now.getUTCMinutes() / 60, text: MONTHS[m - 1] + " " + d + ", " + y };
    }
    return { y: y, m: m, d: d, h: 12, text: MONTHS[m - 1] + " " + d + ", " + y };
  }

  function tickForm(f) {
    var res = document.getElementById(f.res), mine = document.getElementById(f.id), n = 0, i, b, w, stamp;
    if (!res) { return; }
    if (f.inside) {
      for (i = 0; i < res.children.length; i++) { if (res.children[i].id !== f.id) { n++; } }
      stamp = "in";
    } else {
      n = res.textContent.replace(/\s+/g, " ").length;
      stamp = String(n) + "|" + val(f.date) + "|" + val(f.time);
    }
    b = n >= f.min ? formBirth(f) : null;
    if (!b) { if (mine && mine.parentNode) { mine.parentNode.removeChild(mine); } return; }
    if (mine && mine.getAttribute("data-cth-stamp") === stamp) { return; }
    if (!mine) {
      mine = document.createElement("div"); mine.id = f.id;
      if (f.inside) { res.appendChild(mine); } else { res.parentNode.insertBefore(mine, res.nextSibling); }
    }
    mine.setAttribute("data-cth-stamp", stamp);
    w = formWhen(f);
    if (w) {
      mount(mine, { birth: b, when: w, whenText: w.text, title: "Your Chart Themes | What Is Touching Them Now", sub: "These are the archetypes built into your birth chart. Under each one you can see which planets in the sky are in contact with it on this date, in plain words." });
    } else {
      mount(mine, { birth: b, title: "The Themes in This Chart", sub: "A theme is an archetype that shows up in several separate places in the same chart. The more places it repeats, the more strongly it runs through the life." });
    }
  }

  function tick() {
    var i;
    try { tickAcl(); } catch (e1) {}
    try { tickPost(); } catch (e2) {}
    for (i = 0; i < FORMS.length; i++) { try { tickForm(FORMS[i]); } catch (e3) {} }
  }

  function boot() { css(); tick(); setInterval(tick, 900); }

  window.AIAChartThemes = { version: "1.0", load: load, mount: mount };
  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", boot); } else { boot(); }
})();

