
(function () {
  "use strict";
  if (window.AIAChartCompare) { return; }

  /* AIA CELEBRITY CHART COMPARE (cmw-) 1.0, 2026-12-19. ES5 syntax only.
     Adds a "Compare charts" button to the Celebrity Chart Lookup: synastry wheel (2 charts),
     tri-wheel (3) and quad wheel (4), with the visitor's own chart as an option.
     Uses the Lookup's own calculator (AIA_ACL.calc, AIA_ACLPF) so positions match its wheel. */

  var GL = { "Sun": "\u2609", "Moon": "\u263D", "Mercury": "\u263F", "Venus": "\u2640", "Mars": "\u2642", "Jupiter": "\u2643", "Saturn": "\u2644", "Uranus": "\u2645", "Neptune": "\u2646", "Pluto": "\u2647", "North Node": "\u260A" };
  var VS = "\uFE0E";
  var SIGNS = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
  var ELC = ["#F6D9C9", "#DCEAD3", "#E6DCF4", "#CFE7EA"];
  var RINGC = ["#2B2118", "#4E3F7A", "#0E6058", "#9A3E12"];
  var RINGT = ["#F3EEE4", "#EEE9F7", "#E3F1EE", "#F8E9DF"];
  var RINGN = ["Inner wheel", "Ring 2", "Ring 3", "Ring 4"];
  var ASPS = [{ k: "conjunct", a: 0, orb: 7, hard: true }, { k: "opposite", a: 180, orb: 7, hard: true }, { k: "square", a: 90, orb: 6, hard: true }, { k: "trine", a: 120, orb: 6, hard: false }, { k: "sextile", a: 60, orb: 4, hard: false }];
  var HARD = "#B5521D", SOFT = "#1E8C80", INK = "#2B2118";
  var FONT = "'Noto Sans Symbols','Noto Sans Symbols 2','Segoe UI Symbol','Apple Symbols','DejaVu Sans',sans-serif";
  var CX = 320, CY = 320;

  var S = { open: false, list: [], pair: [0, 1], zoom: false, hostName: null, picked: null, places: [], link: false };
  var WITH = (function () {
    var m = /[?&]with=([^&#]+)/.exec(location.search), out = [];
    if (m) { try { out = decodeURIComponent(m[1]).split("|"); } catch (e) { out = []; } }
    return out;
  })();

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function norm(x) { x = x % 360; return x < 0 ? x + 360 : x; }
  function gid(id) { return document.getElementById(id); }
  function trim(s) { return String(s).replace(/\s+/g, " ").replace(/^ | $/g, ""); }
  function fmt(lon) {
    var x = norm(lon), s = Math.floor(x / 30), d = x - s * 30, dd = Math.floor(d), mm = Math.floor((d - dd) * 60);
    return dd + "\u00B0" + (mm < 10 ? "0" : "") + mm + "' " + SIGNS[s];
  }
  function r2(x) { return Math.round(x * 100) / 100; }
  function pt(r, lon, base) {
    var t = (180 + (lon - base)) * Math.PI / 180;
    return [r2(CX + r * Math.cos(t)), r2(CY - r * Math.sin(t))];
  }

  /* ---- charts ---- */
  function calc(b) {
    var c = window.AIA_ACL.calc, P = window.AIA_ACLPF, r, ang, cusps, i, ok = true;
    if (b.timed) {
      r = c.natal({ y: b.y, m: b.m, d: b.d, hh: b.hh, mm: b.mm, off: b.off, lat: b.lat, lon: b.lon });
      ang = P.angles(r.ramc, r.lat, r.eps);
      cusps = P.placidus(r.ramc, r.lat, r.eps, ang) || [];
      for (i = 0; i < 12; i++) { if (typeof cusps[i] !== "number" || isNaN(cusps[i])) { ok = false; } }
      if (!ok) { cusps = []; for (i = 0; i < 12; i++) { cusps.push(norm(ang.asc + 30 * i)); } }
      return tune({ timed: true, bodies: r.bodies, asc: ang.asc, mc: ang.mc, cusps: cusps }, b, r);
    }
    r = c.untimed({ y: b.y, m: b.m, d: b.d, off: b.off });
    return tune({ timed: false, bodies: r.bodies, asc: null, mc: null, cusps: null }, b, null);
  }

  /* follow the Celebrity Chart Lookup Chart settings when they exist */
  function tune(ch, b, r) {
    var X = window.AIA_ACLX;
    try { return X && X.compare ? X.compare(ch, b, r) : ch; } catch (e) { return ch; }
  }
  if (window.addEventListener) {
    window.addEventListener("aia-acl-settings", function () {
      var i;
      for (i = 0; i < S.list.length; i++) { if (S.list[i].b) { try { S.list[i].chart = calc(S.list[i].b); } catch (e) {} } }
      try { draw(); } catch (e2) {}
    });
  }

  function recBirth(r) {
    var timed = !!r.t, p = timed ? String(r.t).split(":") : ["12", "0"];
    return { y: r.y, m: r.m, d: r.d, hh: parseInt(p[0], 10), mm: parseInt(p[1], 10) || 0, off: r.off || 0, lat: r.lat, lon: r.lon, timed: timed };
  }

  function personBirth(p) {
    var dm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(p.date || ""), tm = /^(\d{1,2}):(\d{2})/.exec(p.time || "");
    var lat = parseFloat(p.lat), lon = parseFloat(p.lon), timed, off = null;
    if (!dm) { return null; }
    timed = !!tm && !p.noTime && !isNaN(lat) && !isNaN(lon);
    try { off = window.AIAPassport ? window.AIAPassport.offsetFor(p) : null; } catch (e) { off = null; }
    if (off === null || off === undefined || isNaN(off)) { off = isNaN(lon) ? 0 : Math.round(lon / 15); }
    return { y: parseInt(dm[1], 10), m: parseInt(dm[2], 10), d: parseInt(dm[3], 10), hh: timed ? parseInt(tm[1], 10) : 12, mm: timed ? parseInt(tm[2], 10) : 0, off: off, lat: isNaN(lat) ? 0 : lat, lon: isNaN(lon) ? 0 : lon, timed: timed };
  }

  function findRec(name) {
    var d = window.AIA_ACL && window.AIA_ACL.data, i, n = trim(name).toLowerCase();
    if (!d) { return null; }
    for (i = 0; i < d.length; i++) { if (d[i].n.toLowerCase() === n) { return d[i]; } }
    return null;
  }

  function hostRec() {
    var h = document.querySelector("#acl-prof h2");
    return h ? findRec(h.textContent) : null;
  }

  function celebItem(r, host) {
    try { return { name: r.n, kind: "celeb", host: !!host, b: recBirth(r), chart: calc(recBirth(r)) }; } catch (e) { return null; }
  }

  function has(name) {
    var i;
    for (i = 0; i < S.list.length; i++) { if (S.list[i].name === name) { return true; } }
    return false;
  }

  function msg(t) { var m = gid("cmw-msg"); if (m) { m.textContent = t || ""; m.style.display = t ? "" : "none"; } }

  function add(item) {
    if (!item) { msg("That chart could not be calculated."); return false; }
    if (S.list.length >= 4) { msg("Four charts is the limit. Remove one to add another."); return false; }
    if (has(item.name)) { msg(item.name + " is already on the wheel."); return false; }
    S.list.push(item);
    S.pair = [0, S.list.length - 1];
    msg("");
    return true;
  }

  /* ---- aspects between two charts ---- */
  function points(ch) {
    var out = [], i, b;
    for (i = 0; i < ch.bodies.length; i++) {
      b = ch.bodies[i];
      if (!ch.timed && b.name === "Moon") { continue; }
      out.push({ name: b.name, lon: b.lon, ang: false });
    }
    if (ch.timed) {
      out.push({ name: "Ascendant", lon: ch.asc, ang: true });
      out.push({ name: "Midheaven", lon: ch.mc, ang: true });
    }
    return out;
  }

  function aspects(A, B) {
    var pa = points(A), pb = points(B), out = [], i, j, k, d, o, lim, x, y, asp;
    for (i = 0; i < pa.length; i++) {
      for (j = 0; j < pb.length; j++) {
        x = pa[i]; y = pb[j];
        if (x.ang && y.ang) { continue; }
        d = Math.abs(norm(x.lon - y.lon)); if (d > 180) { d = 360 - d; }
        for (k = 0; k < ASPS.length; k++) {
          asp = ASPS[k]; o = Math.abs(d - asp.a); lim = (window.AIA_ACLX && window.AIA_ACLX.orb) ? window.AIA_ACLX.orb(asp.k, asp.orb) : asp.orb;
          if (x.name === "Sun" || x.name === "Moon" || y.name === "Sun" || y.name === "Moon") { lim += 1; }
          if (x.ang || y.ang || x.name === "North Node" || y.name === "North Node") { lim = Math.min(lim, 3); }
          if (o <= lim) { out.push({ a: x, b: y, asp: asp, orb: o, lim: lim }); break; }
        }
      }
    }
    out.sort(function (p, q) { return p.orb - q.orb; });
    return out;
  }

  /* ---- wheel ---- */
  function spread(lons, sep) {
    var a = [], n = lons.length, i, k, d, u, v, push, moved, out = [];
    for (i = 0; i < n; i++) { a.push({ i: i, p: lons[i] }); }
    a.sort(function (x, y) { return x.p - y.p; });
    for (k = 0; k < 80 && n > 1; k++) {
      moved = false;
      for (i = 0; i < n; i++) {
        u = a[i]; v = a[(i + 1) % n];
        d = v.p - u.p; if (i === n - 1) { d += 360; }
        if (d < sep) { push = (sep - d) / 2; u.p -= push; v.p += push; moved = true; }
      }
      if (!moved) { break; }
    }
    for (i = 0; i < n; i++) { out[a[i].i] = a[i].p; }
    return out;
  }

  function sector(r1, r0, a, b, base, fill) {
    var p1 = pt(r1, a, base), p2 = pt(r1, b, base), p3 = pt(r0, b, base), p4 = pt(r0, a, base);
    return '<path d="M' + p1[0] + ' ' + p1[1] + ' A' + r1 + ' ' + r1 + ' 0 0 0 ' + p2[0] + ' ' + p2[1] + ' L' + p3[0] + ' ' + p3[1] + ' A' + r0 + ' ' + r0 + ' 0 0 1 ' + p4[0] + ' ' + p4[1] + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="0.8"/>';
  }

  function line(p, q, color, w, op) {
    return '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" stroke="' + color + '" stroke-width="' + w + '" stroke-opacity="' + op + '" stroke-linecap="round"/>';
  }

  function txt(p, s, size, color, extra) {
    return '<text x="' + p[0] + '" y="' + p[1] + '" font-size="' + size + '" fill="' + color + '" text-anchor="middle" dominant-baseline="central" ' + (extra || "") + '>' + s + '</text>';
  }

  function wheel() {
    var L = S.list, n = L.length, c0 = L[0].chart, base = c0.timed ? c0.asc : 0;
    var RO = 312, RZ = 278, RA = n <= 2 ? 150 : (n === 3 ? 132 : 118), w = (RZ - RA) / n, RI = RA - 22;
    var fs = n <= 2 ? 19 : (n === 3 ? 16 : 14), h = [], i, j, k, ch, r1, rg, lons, pos, b, p, q, tip, asp, A, B, x, op, mid, labels = ["AC", "", "", "IC", "", "", "DC", "", "", "MC", "", ""];
    h.push('<svg class="cmw-svg" viewBox="0 0 640 640" role="img" aria-label="' + esc(title()) + ' for ' + esc(names().join(", ")) + '">');
    h.push('<rect x="0" y="0" width="640" height="640" rx="18" fill="#FBF7EF"/>');
    for (i = 0; i < 12; i++) {
      h.push(sector(RO, RZ, i * 30, i * 30 + 30, base, ELC[i % 4]));
      h.push(txt(pt((RO + RZ) / 2, i * 30 + 15, base), String.fromCharCode(0x2648 + i) + VS, 19, INK, 'font-family="' + FONT + '"'));
    }
    for (i = 0; i < 360; i += 5) {
      h.push(line(pt(RZ, i, base), pt(RZ - (i % 30 === 0 ? 0 : (i % 10 === 0 ? 5 : 3)), i, base), INK, 0.7, 0.55));
    }
    for (j = n - 1; j >= 0; j--) {
      h.push('<circle cx="' + CX + '" cy="' + CY + '" r="' + r2(RA + w * (j + 1)) + '" fill="' + RINGT[j] + '" stroke="' + RINGC[j] + '" stroke-width="1" stroke-opacity="0.55"/>');
    }
    h.push('<circle cx="' + CX + '" cy="' + CY + '" r="' + RA + '" fill="#FFFFFF" stroke="' + INK + '" stroke-width="1"/>');
    if (c0.timed) {
      for (i = 0; i < 12; i++) {
        k = (i % 3 === 0);
        h.push(line(pt(RA, c0.cusps[i], base), pt(RZ, c0.cusps[i], base), INK, k ? 1.8 : 0.8, k ? 0.8 : 0.28));
        if (k) { h.push(txt(pt(RA - 11, c0.cusps[i] + 4, base), labels[i], 9.5, INK, 'font-weight="700"')); }
        mid = c0.cusps[i] + norm(c0.cusps[(i + 1) % 12] - c0.cusps[i]) / 2;
        h.push(txt(pt(RA - 11, mid, base), String(i + 1), 9, "#6B5E50", ""));
      }
    }
    /* aspect lines for the chosen pair */
    A = L[S.pair[0]]; B = L[S.pair[1]];
    if (A && B) {
      asp = aspects(A.chart, B.chart);
      for (i = 0; i < asp.length; i++) {
        x = asp[i]; if (x.a.ang || x.b.ang || x.orb > 4) { continue; }
        op = r2(0.3 + 0.65 * (1 - x.orb / x.lim));
        p = pt(RI, x.a.lon, base); q = pt(RI, x.b.lon, base);
        if (x.asp.a === 0) {
          mid = pt(RI, x.a.lon + (norm(x.b.lon - x.a.lon) > 180 ? norm(x.b.lon - x.a.lon) - 360 : norm(x.b.lon - x.a.lon)) / 2, base);
          h.push('<circle cx="' + mid[0] + '" cy="' + mid[1] + '" r="5" fill="none" stroke="' + HARD + '" stroke-width="2" stroke-opacity="' + op + '"/>');
        } else {
          h.push(line(p, q, x.asp.hard ? HARD : SOFT, 1.6, op));
        }
        h.push('<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.6" fill="' + RINGC[S.pair[0]] + '"/>');
        h.push('<circle cx="' + q[0] + '" cy="' + q[1] + '" r="2.6" fill="' + RINGC[S.pair[1]] + '"/>');
      }
    }
    /* planets, ring by ring */
    for (j = 0; j < n; j++) {
      ch = L[j].chart; r1 = RA + w * (j + 1); rg = r1 - fs * 0.75 - 6; lons = [];
      for (i = 0; i < ch.bodies.length; i++) { lons.push(norm(ch.bodies[i].lon)); }
      pos = spread(lons, (fs * 1.08) / rg * 180 / Math.PI);
      for (i = 0; i < ch.bodies.length; i++) {
        b = ch.bodies[i];
        tip = L[j].name + " | " + b.name + " " + fmt(b.lon) + (b.rx ? ", retrograde" : "") + (!ch.timed && b.name === "Moon" ? " (approximate, birth time unknown)" : "");
        p = pt(rg, pos[i], base);
        h.push('<g class="cmw-p" data-cmw-tip="' + esc(tip) + '"><title>' + esc(tip) + '</title>');
        h.push(line(pt(r1, b.lon, base), pt(r1 - 5, b.lon, base), RINGC[j], 1.6, 1));
        if (Math.abs(pos[i] - lons[i]) > 1.2) { h.push(line(pt(r1 - 5, b.lon, base), pt(rg + fs * 0.55, pos[i], base), RINGC[j], 0.6, 0.6)); }
        h.push('<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + r2(fs * 0.72) + '" fill="#FFFFFF" fill-opacity="0.01"/>');
        h.push(txt(p, (GL[b.name] || "?") + VS, fs, RINGC[j], 'font-family="' + FONT + '"'));
        if (b.rx) { h.push(txt([r2(p[0] + fs * 0.58), r2(p[1] + fs * 0.4)], "R", 8, "#B02A1B", 'font-weight="700"')); }
        if (n <= 3) { h.push(txt(pt(rg - fs * 0.95 - 2, pos[i], base), Math.floor(norm(b.lon) % 30) + "\u00B0", n <= 2 ? 10 : 9, RINGC[j], "")); }
        h.push('</g>');
      }
    }
    h.push('</svg>');
    return h.join("");
  }

  function names() { var out = [], i; for (i = 0; i < S.list.length; i++) { out.push(S.list[i].name); } return out; }
  function title() { var n = S.list.length; return n === 2 ? "Synastry Wheel" : (n === 3 ? "Tri-Wheel" : (n === 4 ? "Quad Wheel" : "Compare Charts")); }

  function pname(x, color) {
    return '<span style="color:' + color + '">' + (GL[x.name] ? '<span class="cmw-gl">' + GL[x.name] + VS + '</span> ' : '') + esc(x.name) + '</span>';
  }

  function shareLink() {
    var L = S.list, out = [], i;
    if (!L.length || L[0].kind !== "celeb") { return ""; }
    for (i = 1; i < L.length; i++) { if (L[i].kind === "celeb") { out.push(L[i].name); } }
    if (!out.length) { return ""; }
    return location.origin + "/chart-calculation-station?chart=" + encodeURIComponent(L[0].name) + "&with=" + encodeURIComponent(out.join("|")) + "#celebrity";
  }

  function draw() {
    var sec = gid("cmw"), btn = gid("cmw-open"), L = S.list, n = L.length, h = [], i, j, A, B, asp, x, untimed = [], link;
    if (btn) { btn.setAttribute("aria-pressed", S.open ? "true" : "false"); btn.textContent = S.open ? "Hide compare" : "Compare charts"; }
    if (!sec) { return; }
    sec.style.display = S.open ? "" : "none";
    if (!S.open) { return; }
    gid("cmw-title").textContent = n < 2 ? "Add a Chart to Compare" : title();
    for (i = 0; i < n; i++) {
      h.push('<span class="cmw-chip" style="border-color:' + RINGC[i] + '"><span class="cmw-ring" style="color:' + RINGC[i] + '">' + RINGN[i] + '</span><b>' + esc(L[i].name) + '</b>' + (L[i].chart.timed ? '' : '<span class="cmw-ring">no birth time</span>'));
      if (i > 0) { h.push('<button type="button" class="cmw-link" data-cmw-act="ctr" data-cmw-i="' + i + '">Move to center</button><button type="button" class="cmw-link" data-cmw-act="rm" data-cmw-i="' + i + '">Remove</button>'); }
      h.push('</span>');
      if (!L[i].chart.timed) { untimed.push(L[i].name); }
    }
    gid("cmw-chips").innerHTML = h.join("");
    gid("cmw-addrow").style.display = n >= 4 ? "none" : "";
    h = [];
    if (n < 2) {
      h.push('<p class="cmw-note">Search a famous name above, or add your own chart, to draw the synastry wheel.</p>');
    } else {
      if (S.pair[0] >= n || S.pair[1] >= n || S.pair[0] === S.pair[1]) { S.pair = [0, 1]; }
      h.push('<div class="cmw-ctl">');
      if (n > 2) {
        h.push('<span class="cmw-lab">Aspect lines between</span>');
        for (i = 0; i < n; i++) { for (j = i + 1; j < n; j++) {
          h.push('<button type="button" class="cmw-pill" data-cmw-act="pair" data-cmw-i="' + i + '" data-cmw-j="' + j + '" aria-pressed="' + (S.pair[0] === i && S.pair[1] === j ? "true" : "false") + '">' + esc(L[i].name) + ' + ' + esc(L[j].name) + '</button>');
        } }
      }
      h.push('<button type="button" class="cmw-pill" data-cmw-act="zoom" aria-pressed="' + (S.zoom ? "true" : "false") + '">' + (S.zoom ? "Zoom out" : "Zoom in") + '</button>');
      link = shareLink();
      if (link) { h.push('<button type="button" class="cmw-pill" data-cmw-act="copy">Copy link to this wheel</button>'); }
      h.push('</div>');
      if (S.link && link) { h.push('<input class="cmw-linkbox" id="cmw-linkbox" type="text" readonly value="' + esc(link) + '" aria-label="Link to this wheel">'); }
      h.push('<div class="cmw-wheelbox' + (S.zoom ? ' cmw-zoomed' : '') + '">' + wheel() + '</div>');
      h.push('<div class="cmw-tip" id="cmw-tip">Tap a planet to read its position. Copper lines are conjunctions, squares and oppositions. Teal lines are trines and sextiles. Lines are drawn for aspects within 4 degrees.</div>');
      if (untimed.length) {
        h.push('<p class="cmw-note">No birth time for ' + esc(untimed.join(", ")) + ': planets are shown at midday, the Moon is approximate and left out of the aspect list, and there are no houses or angles for that chart.' + (L[0].chart.timed ? '' : ' The inner wheel has no birth time, so the wheel is set with 0 degrees Aries on the left and no houses.') + '</p>');
      }
      A = L[S.pair[0]]; B = L[S.pair[1]]; asp = aspects(A.chart, B.chart);
      h.push('<div class="cmw-h3">Aspects between ' + esc(A.name) + ' and ' + esc(B.name) + '</div>');
      h.push('<p class="cmw-fine">' + asp.length + ' major aspects within orb, closest first. ' + esc(A.name) + ' is listed first on each line.</p>');
      h.push('<ul class="cmw-asp">');
      for (i = 0; i < asp.length && i < 60; i++) {
        x = asp[i];
        h.push('<li>' + pname(x.a, RINGC[S.pair[0]]) + ' <b style="color:' + (x.asp.hard ? HARD : "#0E6058") + '">' + x.asp.k + '</b> ' + pname(x.b, RINGC[S.pair[1]]) + ' <span class="cmw-orb">orb ' + x.orb.toFixed(1) + '\u00B0</span></li>');
      }
      h.push('</ul>');
      h.push('<p class="cmw-fine">Want the relationship read in plain words? <a href="/love">Open the Love and Compatibility Center</a>.</p>');
    }
    gid("cmw-out").innerHTML = h.join("");
    if (S.link) { var lb = gid("cmw-linkbox"); if (lb) { try { lb.focus(); lb.select(); } catch (e) {} } }
  }

  /* ---- own chart form ---- */
  function formHtml() {
    var h = [], people = [], i;
    try { people = window.AIAPassport ? window.AIAPassport.list() : []; } catch (e) { people = []; }
    if (people && people.length) {
      h.push('<div class="cmw-frow"><label class="cmw-f">Saved in My Sky Passport<select id="cmw-pp"><option value="">Choose a saved chart</option>');
      for (i = 0; i < people.length; i++) { h.push('<option value="' + i + '">' + esc(people[i].name || "Saved chart " + (i + 1)) + '</option>'); }
      h.push('</select></label><button type="button" class="acl-btn" data-cmw-act="ppadd">Add saved chart</button></div><div class="cmw-or">or enter a chart</div>');
    }
    h.push('<div class="cmw-frow">');
    h.push('<label class="cmw-f">Name<input id="cmw-f-name" type="text" maxlength="40" autocomplete="off"></label>');
    h.push('<label class="cmw-f">Birth date<input id="cmw-f-date" type="date"></label>');
    h.push('<label class="cmw-f">Birth time<input id="cmw-f-time" type="time"></label>');
    h.push('<label class="cmw-chk"><input id="cmw-f-unk" type="checkbox"> Time unknown</label>');
    h.push('</div><div class="cmw-frow">');
    h.push('<label class="cmw-f cmw-grow">Birth city<input id="cmw-f-city" type="text" autocomplete="off" placeholder="Type a city, then press Find"></label>');
    h.push('<button type="button" class="acl-btn" data-cmw-act="find">Find</button>');
    h.push('</div><div id="cmw-f-places" class="cmw-places"></div><div id="cmw-f-picked" class="cmw-fine"></div>');
    h.push('<div class="cmw-frow"><button type="button" class="acl-btn" data-cmw-act="addown">Add this chart</button><button type="button" class="cmw-link" data-cmw-act="cancel">Cancel</button></div>');
    h.push('<p class="cmw-fine">Your birth details stay in this browser. Only the city name is sent out, to look up its coordinates and time zone.</p>');
    return h.join("");
  }

  function placeLabel(p) { return [p.name, p.admin1, p.country].filter(function (x) { return !!x; }).join(", "); }

  function findPlace() {
    var q = trim(gid("cmw-f-city").value), box = gid("cmw-f-places");
    if (!q) { msg("Type a birth city first."); return; }
    if (!window.aiaPlaceSearch) { msg("The city lookup is not available right now."); return; }
    box.innerHTML = '<span class="cmw-fine">Looking up the city.</span>';
    window.aiaPlaceSearch(q).then(function (r) {
      var h = [], i;
      S.places = (r || []).slice(0, 6);
      if (!S.places.length) { box.innerHTML = '<span class="cmw-fine">No match. Try the city with its state or country.</span>'; return; }
      for (i = 0; i < S.places.length; i++) { h.push('<button type="button" class="cmw-pill" data-cmw-act="place" data-cmw-i="' + i + '">' + esc(placeLabel(S.places[i])) + '</button>'); }
      box.innerHTML = h.join("");
    }, function () { box.innerHTML = '<span class="cmw-fine">The city lookup did not answer. Please try again.</span>'; });
  }

  function addOwn() {
    var name = trim(gid("cmw-f-name").value) || "My chart", unk = gid("cmw-f-unk").checked, time = unk ? "" : gid("cmw-f-time").value;
    var p = { name: name, date: gid("cmw-f-date").value, time: time, noTime: unk || !time, lat: S.picked ? S.picked.latitude : "", lon: S.picked ? S.picked.longitude : "", tz: S.picked ? S.picked.timezone : "", manualOffset: "" };
    var b = personBirth(p);
    if (!b) { msg("Please enter a birth date."); return; }
    if (!p.noTime && !S.picked) { msg("Please find and choose the birth city, or tick Time unknown."); return; }
    addPerson(p, b);
  }

  function addPerson(p, b) {
    var item;
    try { item = { name: p.name || "My chart", kind: "own", host: false, b: b, chart: calc(b) }; } catch (e) { item = null; }
    if (add(item)) { closeForm(); draw(); }
  }

  function closeForm() { var f = gid("cmw-form"); if (f) { f.style.display = "none"; f.innerHTML = ""; } S.picked = null; S.places = []; }

  /* ---- search ---- */
  function suggest() {
    var q = trim(gid("cmw-q").value).toLowerCase(), box = gid("cmw-sug"), d = window.AIA_ACL.data, a = [], b = [], h = [], i, n, all;
    if (q.length < 2) { box.innerHTML = ""; return; }
    for (i = 0; i < d.length && a.length < 8; i++) {
      n = d[i].n.toLowerCase();
      if (n.indexOf(q) === 0) { a.push(i); } else if (b.length < 8 && n.indexOf(q) > 0) { b.push(i); }
    }
    all = a.concat(b).slice(0, 8);
    for (i = 0; i < all.length; i++) { h.push('<button type="button" class="cmw-sugb" data-cmw-act="pick" data-cmw-i="' + all[i] + '">' + esc(d[all[i]].n) + (d[all[i]].t ? '' : ' <span class="cmw-ring">no birth time</span>') + '</button>'); }
    box.innerHTML = h.length ? h.join("") : '<span class="cmw-fine">No famous chart by that name yet.</span>';
  }

  /* ---- events ---- */
  function up(node, attr, stop) {
    while (node && node !== stop && node.getAttribute) {
      if (node.getAttribute(attr) !== null) { return node; }
      node = node.parentNode;
    }
    return null;
  }

  function onClick(ev) {
    var sec = gid("cmw"), tg = ev.target || ev.srcElement, n = up(tg, "data-cmw-act", sec), act, i, j, it, f, people, p, b, tipn, link;
    if (!n) {
      tipn = up(tg, "data-cmw-tip", sec);
      if (tipn && gid("cmw-tip")) { gid("cmw-tip").textContent = tipn.getAttribute("data-cmw-tip"); }
      return;
    }
    act = n.getAttribute("data-cmw-act"); i = parseInt(n.getAttribute("data-cmw-i"), 10); j = parseInt(n.getAttribute("data-cmw-j"), 10);
    if (act === "pick") {
      if (add(celebItem(window.AIA_ACL.data[i], false))) { gid("cmw-q").value = ""; gid("cmw-sug").innerHTML = ""; }
      draw();
    } else if (act === "rm") {
      S.list.splice(i, 1); S.pair = [0, 1]; msg(""); draw();
    } else if (act === "ctr") {
      it = S.list.splice(i, 1)[0]; S.list.unshift(it); S.pair = [0, 1];
      if (it.kind === "celeb") {
        for (j = 0; j < S.list.length; j++) { S.list[j].host = false; }
        it.host = true; S.hostName = it.name;
        try { window.AIA_ACL.open(it.name); } catch (e) {}
      }
      draw();
    } else if (act === "pair") {
      S.pair = [i, j]; draw();
    } else if (act === "zoom") {
      S.zoom = !S.zoom; draw();
    } else if (act === "copy") {
      link = shareLink(); S.link = true;
      try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(link).then(function () { msg("Link copied."); }, function () {}); } } catch (e) {}
      draw();
    } else if (act === "own") {
      f = gid("cmw-form"); f.innerHTML = formHtml(); f.style.display = ""; msg("");
    } else if (act === "cancel") {
      closeForm(); msg("");
    } else if (act === "find") {
      findPlace();
    } else if (act === "place") {
      S.picked = S.places[i];
      gid("cmw-f-places").innerHTML = "";
      gid("cmw-f-picked").textContent = "Birth city set: " + placeLabel(S.picked) + ".";
      msg("");
    } else if (act === "addown") {
      addOwn();
    } else if (act === "ppadd") {
      try { people = window.AIAPassport.list(); } catch (e) { people = []; }
      p = people[parseInt(gid("cmw-pp").value, 10)];
      if (!p) { msg("Choose a saved chart first."); return; }
      b = personBirth(p);
      if (!b) { msg("That saved chart has no birth date."); return; }
      addPerson({ name: p.name || "My chart" }, b);
    }
  }

  /* ---- shell, styles, sync ---- */
  function shell(view) {
    var sec = document.createElement("section");
    sec.id = "cmw"; sec.style.display = "none";
    sec.innerHTML = '<div class="cmw-eyebrow">Compare Charts</div><div class="cmw-title" id="cmw-title"></div>' +
      '<div class="cmw-sub">Add up to three more charts around this one. Two charts make a synastry wheel, three a tri-wheel and four a quad wheel. The inner wheel supplies the houses.</div>' +
      '<div id="cmw-chips" class="cmw-chips"></div>' +
      '<div id="cmw-addrow" class="cmw-frow"><div class="cmw-search cmw-grow"><input id="cmw-q" type="text" autocomplete="off" placeholder="Search a famous name to add" aria-label="Search a famous name to add"><div id="cmw-sug" class="cmw-sug"></div></div><button type="button" class="acl-btn" data-cmw-act="own">Add my own chart</button></div>' +
      '<div id="cmw-form" class="cmw-form" style="display:none"></div><div id="cmw-msg" class="cmw-msg" style="display:none" role="status"></div><div id="cmw-out"></div>';
    sec.onclick = onClick;
    view.appendChild(sec);
    gid("cmw-q").oninput = suggest;
    gid("cmw-q").onkeydown = function (ev) { if ((ev.keyCode || ev.which) === 13) { var b = gid("cmw-sug").querySelector("button"); if (b) { b.click(); } } };
    return sec;
  }

  function css() {
    if (gid("cmw-css")) { return; }
    var s = document.createElement("style"), B = "#cmw:not(#cmw-0) ";
    s.id = "cmw-css";
    s.appendChild(document.createTextNode([
      "#cmw{box-sizing:border-box;padding:16px 18px;border:2px solid #D9CBB5;border-radius:16px;background:#FFFFFF;color:#2B2118;font-family:inherit;font-size:16px;line-height:1.5;text-align:left;scroll-margin-top:190px}",
      "#cmw *{box-sizing:border-box}",
      "#cmw .cmw-eyebrow{font-size:12px;letter-spacing:.14em;text-transform:uppercase;opacity:.8}",
      "#cmw .cmw-title{font-size:26px;line-height:1.2;font-weight:700;margin:2px 0 6px}",
      "#cmw .cmw-sub{margin:0 0 12px}",
      "#cmw .cmw-chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}",
      "#cmw .cmw-chip{display:inline-flex;flex-wrap:wrap;align-items:center;gap:4px 10px;padding:6px 12px;border:2px solid #2B2118;border-radius:12px;background:#FBF7EF}",
      "#cmw .cmw-ring{font-size:12px;letter-spacing:.06em;text-transform:uppercase;font-weight:700}",
      B + ".cmw-link{padding:0 !important;border:0 !important;background:transparent !important;color:#2B2118 !important;font:inherit !important;font-size:14px !important;text-decoration:underline !important;cursor:pointer;text-transform:none !important;letter-spacing:normal !important;box-shadow:none !important;min-height:0 !important}",
      "#cmw .cmw-frow{display:flex;flex-wrap:wrap;align-items:flex-end;gap:10px;margin:0 0 10px}",
      "#cmw .cmw-grow{flex:1 1 240px;min-width:0}",
      "#cmw .cmw-search{position:relative}",
      "#cmw input[type=text],#cmw input[type=date],#cmw input[type=time],#cmw select{display:block;width:100%;min-height:42px;padding:8px 12px;border:2px solid #2B2118;border-radius:12px;background:#FFFFFF;color:#2B2118;font-family:inherit;font-size:16px;line-height:1.3;margin:0}",
      "#cmw .cmw-f{display:block;flex:1 1 150px;font-size:13px;font-weight:700;letter-spacing:.04em}",
      "#cmw .cmw-f input,#cmw .cmw-f select{margin-top:4px;font-weight:400;letter-spacing:normal}",
      "#cmw .cmw-chk{display:inline-flex;align-items:center;gap:8px;min-height:42px;font-size:15px}",
      "#cmw .cmw-chk input{width:20px;height:20px;margin:0}",
      "#cmw .cmw-sug{display:flex;flex-direction:column;gap:0;margin:4px 0 0}",
      B + ".cmw-sugb{display:block;width:100%;padding:9px 12px !important;border:0 !important;border-bottom:1px solid #D9CBB5 !important;border-radius:0 !important;background:#FBF7EF !important;color:#2B2118 !important;font:inherit !important;font-size:16px !important;text-align:left !important;cursor:pointer;text-transform:none !important;letter-spacing:normal !important;box-shadow:none !important}",
      "#cmw .cmw-form{margin:0 0 12px;padding:14px;border:2px dashed #D9CBB5;border-radius:14px;background:#FBF7EF}",
      "#cmw .cmw-or{margin:2px 0 10px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;opacity:.8}",
      "#cmw .cmw-places,#cmw .cmw-ctl{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 10px}",
      "#cmw .cmw-lab{font-size:13px;font-weight:700;letter-spacing:.04em}",
      B + ".cmw-pill{padding:6px 14px !important;border:2px solid #2B2118 !important;border-radius:999px !important;background:#FFFFFF !important;color:#2B2118 !important;font:inherit !important;font-size:14px !important;line-height:1.3 !important;cursor:pointer;text-transform:none !important;letter-spacing:normal !important;box-shadow:none !important;min-height:0 !important}",
      B + ".cmw-pill[aria-pressed='true']{background:#0E6058 !important;border-color:#0E6058 !important;color:#FFFFFF !important}",
      "#cmw .cmw-msg{margin:0 0 10px;padding:8px 12px;border-left:4px solid #B5521D;background:#FBEFE6;font-size:15px}",
      "#cmw .cmw-note{margin:8px 0 10px;padding:8px 12px;border-left:4px solid #4E3F7A;background:#F1ECF8;font-size:15px}",
      "#cmw .cmw-fine{margin:6px 0;font-size:14px}",
      "#cmw .cmw-linkbox{margin:0 0 10px;font-size:14px}",
      "#cmw .cmw-wheelbox{max-width:100%;overflow:auto;-webkit-overflow-scrolling:touch;border-radius:18px}",
      "#cmw .cmw-svg{display:block;width:100%;max-width:700px;height:auto;margin:0 auto}",
      "#cmw .cmw-zoomed .cmw-svg{width:200%;max-width:none}",
      "#cmw .cmw-p{cursor:pointer}",
      "#cmw .cmw-tip{margin:10px 0;padding:9px 12px;border:2px solid #D9CBB5;border-radius:12px;background:#FBF7EF;font-size:15px}",
      "#cmw .cmw-h3{font-size:20px;font-weight:700;line-height:1.25;margin:16px 0 0}",
      "#cmw .cmw-asp{list-style:none;margin:8px 0 10px;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:0 18px}",
      "#cmw .cmw-asp li{margin:0;padding:6px 0;border-bottom:1px solid #EADFCB;font-size:15px;line-height:1.4}",
      "#cmw .cmw-gl{font-family:" + FONT + "}",
      "#cmw .cmw-orb{float:right;font-size:13px;opacity:.85}",
      "#cmw a{color:#0E6058;text-decoration:underline}"
    ].join("\n")));
    document.head.appendChild(s);
  }

  function sync() {
    var r = hostRec(), name = r ? r.n : "", i, k = -1, it;
    if (name === S.hostName) { return false; }
    S.hostName = name;
    if (!r) { return true; }
    for (i = 0; i < S.list.length; i++) { if (S.list[i].host) { k = i; } }
    it = celebItem(r, true);
    if (!it) { return true; }
    for (i = S.list.length - 1; i >= 0; i--) { if (S.list[i].name === name && i !== k) { S.list.splice(i, 1); if (i < k) { k--; } } }
    if (k >= 0) { S.list[k] = it; } else { S.list.unshift(it); }
    S.pair = [0, 1];
    return true;
  }

  function tick() {
    var bar = gid("acl-bar"), view = gid("acl-view"), btn, fresh = false, i, r, changed;
    if (!bar || !view || !window.AIA_ACL || !window.AIA_ACL.calc || !window.AIA_ACLPF) { return; }
    css();
    if (!gid("cmw-open")) {
      btn = document.createElement("button");
      btn.type = "button"; btn.id = "cmw-open"; btn.className = "acl-btn cmw-open";
      btn.setAttribute("aria-pressed", "false"); btn.textContent = "Compare charts";
      btn.onclick = function () { S.open = !S.open; draw(); };
      bar.appendChild(btn);
    }
    if (!gid("cmw")) { shell(view); fresh = true; }
    changed = sync();
    if (WITH.length && S.list.length) {
      for (i = 0; i < WITH.length; i++) { r = findRec(WITH[i]); if (r) { add(celebItem(r, false)); } }
      WITH = []; S.open = true; changed = true;
      setTimeout(function () { var s = gid("cmw"); if (s && s.scrollIntoView) { s.scrollIntoView({ behavior: "smooth", block: "start" }); } }, 900);
    }
    if (changed || fresh) { draw(); }
  }

  function boot() { try { tick(); } catch (e) {} setInterval(function () { try { tick(); } catch (e) {} }, 900); }

  window.AIAChartCompare = { version: "1.0", state: S };
  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", boot); } else { boot(); }
})();

