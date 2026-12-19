/* AIA Activation Station | aas 1.1 | Impact charts: choose a New Moon, Full Moon, eclipse, retrograde, planetary conjunction or any degree and see every sign and degree it activates, or the natal points it touches in a birth chart. Mount with <div id="aia-activation-station"></div>. ES5. Uses AIASKYCORE, AIASKYUI and Astronomy Engine. */
(function () {
  if (window.__aiaActivationStation) { return; }
  window.__aiaActivationStation = true;
  var AE = 'https://cdn.jsdelivr.net/npm/astronomy-engine@2.1.19/astronomy.browser.min.js';
  var ROOT = null, C = null, U = null, BF = null, NAT = null, KIND = 'moons', YEAR = new Date().getFullYear(), EVENTS = [], EV = null, MODE = 'signs', ECLIPSE_URL = '/eclipse-station';
  var MINY = 1800, MAXY = 2200;
  function $(id) { return document.getElementById(id); }
  function loadAE() {
    if (window.Astronomy || $('aia-ae-lib')) { return; }
    var s = document.createElement('script'); s.id = 'aia-ae-lib'; s.src = AE; s.async = true; document.head.appendChild(s);
  }
  function aspCls(a) { return a === 0 || a === 180 ? 0 : (a === 90 ? 1 : (a === 30 || a === 150 ? 3 : 2)); }
  function aspTag(a) { return '<span class="asx-tag asx-s' + aspCls(a) + '">' + C.ASPECT_NAME[a] + '</span>'; }
  function orbNow() { return +$('aas-orb').value; }

  /* ---------- step 1: events ---------- */
  function loadEvents() {
    var l = [];
    if (KIND === 'moons') { l = C.lunations(YEAR); }
    else if (KIND === 'eclipses') { l = C.eclipsesInYear(YEAR); }
    else if (KIND === 'retro') { l = C.retrogrades(YEAR); }
    else if (KIND === 'conj') { l = C.conjunctions(YEAR); }
    EVENTS = l;
  }
  function drawEvents() {
    var h = '', i, e, now = Date.now(), chips = ROOT.querySelectorAll('[data-kind]');
    for (i = 0; i < chips.length; i++) { chips[i].setAttribute('aria-pressed', chips[i].getAttribute('data-kind') === KIND ? 'true' : 'false'); }
    $('aas-yearbox').hidden = KIND === 'custom'; $('aas-custom').hidden = KIND !== 'custom'; $('aas-listwrap').hidden = KIND === 'custom';
    $('aas-year').value = YEAR;
    if (KIND === 'custom') { return; }
    for (i = 0; i < EVENTS.length; i++) {
      e = EVENTS[i];
      h += '<tr' + (EV && EV.id === e.id ? ' class="asx-sel"' : '') + '><td><b>' + (e.kind === 'R' ? U.fmtDay(e.tR) + ' to ' + U.fmtDay(e.tD) : U.fmtDay(e.t)) + '</b>' + (e.kind === 'R' ? '' : '<small>' + U.fmtUT(e.t) + ' | ' + U.fmtLocal(e.t) + '</small>') + '</td><td>' + U.esc(U.evTitle(e)) + '</td><td>' + (e.kind === 'R' ? C.pos(e.lonR) + '<small>back to ' + C.pos(e.lonD) + '</small>' : U.posHTML(e.lon)) + '</td><td><button type="button" class="asx-mini" data-ev="' + i + '">Impact chart</button></td></tr>';
    }
    $('aas-gantt').innerHTML = (KIND === 'retro' && EVENTS.length) ? retroYearChart() : '';
    $('aas-rows').innerHTML = h || '<tr><td colspan="4">No events of this kind in ' + YEAR + '.</td></tr>';
    $('aas-listnote').innerHTML = KIND === 'eclipses' ? 'For 400 years of eclipses, Saros families and prenatal eclipses, visit the <a href="' + ECLIPSE_URL + '">Eclipse Station</a>.' : (KIND === 'retro' ? 'Retrogrades are listed when any part of the retrograde period falls in ' + YEAR + '.' : (KIND === 'conj' ? 'Conjunctions between the Sun and the planets, Mercury through Pluto.' : 'New Moons and Full Moons that are also eclipses are marked.'));
  }
  function pickDefault() {
    var i, now = Date.now();
    EV = null;
    for (i = 0; i < EVENTS.length; i++) { if ((EVENTS[i].kind === 'R' ? EVENTS[i].tD : EVENTS[i].t) >= now) { EV = EVENTS[i]; break; } }
    if (!EV && EVENTS.length) { EV = EVENTS[0]; }
  }
  function setKind(k) { KIND = k; if (k !== 'custom') { loadEvents(); pickDefault(); } else { customEvent(); } drawEvents(); render(); }
  function setYear(y) { y = parseInt(y, 10); if (isNaN(y)) { y = new Date().getFullYear(); } YEAR = Math.max(MINY, Math.min(MAXY, y)); loadEvents(); pickDefault(); drawEvents(); render(); }
  function customEvent() {
    var d = parseFloat($('aas-cdeg').value), m = parseFloat($('aas-cmin').value), s = +$('aas-csign').value;
    if (isNaN(d)) { d = 0; } if (isNaN(m)) { m = 0; }
    d = Math.max(0, Math.min(29, Math.floor(d))); m = Math.max(0, Math.min(59, Math.floor(m)));
    $('aas-cdeg').value = d; $('aas-cmin').value = m;
    EV = { kind: 'X', lon: s * 30 + d + m / 60, id: 'X', title: 'Chosen degree' };
  }

  /* ---------- retrograde timelines ---------- */
  var RXORDER = ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
  function fx(n) { return Math.round(n * 10) / 10; }
  function svgText(x, y, txt, anchor, size, bold, fill) { return '<text x="' + fx(x) + '" y="' + fx(y) + '" text-anchor="' + (anchor || 'start') + '" font-size="' + (size || 15) + '" fill="' + (fill || '#16302A') + '"' + (bold ? ' font-weight="600"' : '') + ' style="font-family:\'EB Garamond\',Georgia,serif">' + U.esc(txt) + '</text>'; }
  function retroYearChart() {
    var a = C.yearStart(YEAR), b = C.yearStart(YEAR + 1), W = 1000, L = 100, R = 12, rowH = 28, top = 34, H = top + RXORDER.length * rowH + 10, h, i, e, y, x0, x1, m, mt, now = Date.now(), sel;
    function X(t) { return L + (Math.max(a, Math.min(b, t)) - a) / (b - a) * (W - L - R); }
    h = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Retrograde timeline for ' + YEAR + '" style="display:block;width:100%;min-width:680px;height:auto">';
    for (m = 0; m < 12; m++) {
      mt = new Date(a); mt.setUTCMonth(m);
      h += '<line x1="' + fx(X(mt.getTime())) + '" y1="' + (top - 6) + '" x2="' + fx(X(mt.getTime())) + '" y2="' + (H - 6) + '" stroke="#D9CFBB" stroke-width="1"/>' + svgText(X(mt.getTime()) + 5, 20, U.MONTHS[m], 'start', 15, false, '#33473F');
    }
    for (i = 0; i < RXORDER.length; i++) {
      y = top + i * rowH;
      h += svgText(8, y + 18, RXORDER[i], 'start', 16, true) + '<rect x="' + L + '" y="' + (y + 4) + '" width="' + (W - L - R) + '" height="' + (rowH - 10) + '" fill="#F4EFE4" rx="3"/>';
    }
    for (i = 0; i < EVENTS.length; i++) {
      e = C.shadow(EVENTS[i]); y = top + RXORDER.indexOf(e.body) * rowH; sel = EV && EV.id === e.id;
      x0 = X(e.tPre); x1 = X(e.tPost);
      h += '<rect data-ev="' + i + '" x="' + fx(x0) + '" y="' + (y + 4) + '" width="' + fx(Math.max(2, x1 - x0)) + '" height="' + (rowH - 10) + '" fill="#C9E1DD" stroke="#0E6058" stroke-width="' + (sel ? 2 : .8) + '" rx="3" style="cursor:pointer"><title>' + U.esc(e.body + ' shadow period: ' + U.fmtDay(e.tPre) + ' to ' + U.fmtDay(e.tPost)) + '</title></rect>';
      x0 = X(e.tR); x1 = X(e.tD);
      h += '<rect data-ev="' + i + '" x="' + fx(x0) + '" y="' + (y + 4) + '" width="' + fx(Math.max(2, x1 - x0)) + '" height="' + (rowH - 10) + '" fill="' + (sel ? '#7A2A2A' : '#4E3F7A') + '" rx="3" style="cursor:pointer"><title>' + U.esc(e.body + ' retrograde: ' + U.fmtDay(e.tR) + ' to ' + U.fmtDay(e.tD) + ', ' + C.pos(e.lonR) + ' back to ' + C.pos(e.lonD)) + '</title></rect>';
    }
    if (now > a && now < b) { h += '<line x1="' + fx(X(now)) + '" y1="' + (top - 8) + '" x2="' + fx(X(now)) + '" y2="' + (H - 4) + '" stroke="#16302A" stroke-width="1.6" stroke-dasharray="4 3"/>' + svgText(X(now) + 4, H - 2, 'Today', 'start', 12, false, '#16302A'); }
    h += '</svg>';
    return '<h4>Retrograde timeline for ' + YEAR + '</h4><div class="asx-scroll">' + h + '</div><div class="asx-legend" style="justify-content:flex-start"><span><i style="background:#4E3F7A"></i>Retrograde</span><span><i style="background:#7A2A2A"></i>Chosen retrograde</span><span><i style="background:#C9E1DD;border:1px solid #0E6058"></i>Shadow before and after</span></div><p class="asx-note">Choose any bar to draw its impact chart.</p>';
  }
  function retroTimeline(e, hs) {
    C.shadow(e);
    var rows = [], seen = {}, i, j, W = 1000, L, R = 24, top = 62, barH = 24, rowH = 28, H, t0 = e.tPre, t1 = e.tPost, h, keys, y, ps, col, now = Date.now(), tbl = '', lab, anchors = ['start', 'middle', 'middle', 'end'], names = ['First', 'Second', 'Third'];
    for (i = 0; i < (hs || []).length; i++) { if (!seen[hs[i].point.key]) { seen[hs[i].point.key] = 1; rows.push(hs[i]); } }
    L = rows.length ? 200 : 24; H = top + barH + 48 + rows.length * rowH + (rows.length ? 10 : 0);
    function X(t) { return L + (t - t0) / (t1 - t0) * (W - L - R); }
    keys = [{ t: e.tPre, a: 'Enters the shadow', s: 'Shadow begins', l: e.lonD }, { t: e.tR, a: 'Stations retrograde', s: 'Retrograde', l: e.lonR }, { t: e.tD, a: 'Stations direct', s: 'Direct', l: e.lonD }, { t: e.tPost, a: 'Leaves the shadow', s: 'Shadow ends', l: e.lonR }];
    h = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Timeline of ' + U.esc(e.body) + ' retrograde with its shadow periods" style="display:block;width:100%;min-width:680px;height:auto">';
    h += '<rect x="' + fx(X(e.tPre)) + '" y="' + top + '" width="' + fx(X(e.tR) - X(e.tPre)) + '" height="' + barH + '" fill="#C9E1DD" stroke="#0E6058" stroke-width=".8"/>';
    h += '<rect x="' + fx(X(e.tR)) + '" y="' + top + '" width="' + fx(X(e.tD) - X(e.tR)) + '" height="' + barH + '" fill="#4E3F7A"/>';
    h += '<rect x="' + fx(X(e.tD)) + '" y="' + top + '" width="' + fx(X(e.tPost) - X(e.tD)) + '" height="' + barH + '" fill="#C9E1DD" stroke="#0E6058" stroke-width=".8"/>';
    h += svgText((X(e.tR) + X(e.tD)) / 2, top + 17, 'Retrograde', 'middle', 14, false, '#FFFDF8');
    for (i = 0; i < 4; i++) {
      h += '<line x1="' + fx(X(keys[i].t)) + '" y1="' + (top - 8) + '" x2="' + fx(X(keys[i].t)) + '" y2="' + (H - 6) + '" stroke="#16302A" stroke-width="1"' + (rows.length ? ' stroke-dasharray="3 3"' : '') + '/>';
      h += svgText(X(keys[i].t), i % 2 ? 46 : 22, U.fmtDay(keys[i].t), anchors[i], 15, true);
      h += svgText(X(keys[i].t), top + barH + (i % 2 ? 40 : 20), keys[i].s + ', ' + C.pos(keys[i].l), anchors[i], 14, false, '#33473F');
      tbl += '<tr><td>' + keys[i].a + '</td><td><b>' + U.fmtDay(keys[i].t) + '</b><small>' + U.fmtUT(keys[i].t) + '</small></td><td>' + C.pos(keys[i].l) + '</td></tr>';
    }
    if (now > t0 && now < t1) { h += '<line x1="' + fx(X(now)) + '" y1="' + (top - 4) + '" x2="' + fx(X(now)) + '" y2="' + (top + barH + 4) + '" stroke="#7A2A2A" stroke-width="2.4"/>'; }
    var ptbl = '';
    for (i = 0; i < rows.length; i++) {
      y = top + barH + 48 + i * rowH; col = U.ASPECT_COL[rows[i].aspect];
      lab = rows[i].point.key + ', ' + C.ASPECT_NAME[rows[i].aspect];
      h += svgText(8, y + 16, lab, 'start', 15, true) + '<line x1="' + L + '" y1="' + (y + 11) + '" x2="' + (W - R) + '" y2="' + (y + 11) + '" stroke="#D9CFBB" stroke-width="1"/>';
      ptbl += '<tr><td>' + U.esc(rows[i].point.key) + '<small>' + C.pos(rows[i].point.lon) + '</small></td><td>' + aspTag(rows[i].aspect) + '</td>';
      if (rows[i].passes === 1) {
        var st = rows[i].station === 'R' ? e.tR : e.tD;
        h += '<circle cx="' + fx(X(st)) + '" cy="' + (y + 11) + '" r="7" fill="#FFFDF8" stroke="' + col + '" stroke-width="2.4"/>';
        ptbl += '<td colspan="3">Closest at the station ' + (rows[i].station === 'R' ? 'retrograde' : 'direct') + ', <b>' + U.fmtDay(st) + '</b>, ' + C.dms(rows[i].orb) + ' from exact. The aspect does not perfect, but the planet holds this degree for a long time.</td></tr>';
      } else {
        ps = C.passes(e, C.norm(rows[i].point.lon - 30 * rows[i].k));
        for (j = 0; j < 3; j++) {
          if (ps[j]) { h += '<circle cx="' + fx(X(ps[j])) + '" cy="' + (y + 11) + '" r="7" fill="' + col + '"><title>' + U.esc(names[j] + ' pass: ' + U.fmtDay(ps[j])) + '</title></circle>'; }
          ptbl += '<td>' + (ps[j] ? '<b>' + U.fmtDay(ps[j]) + '</b><small>' + (j === 1 ? 'retrograde' : 'direct') + '</small>' : 'n/a') + '</td>';
        }
        ptbl += '</tr>';
      }
    }
    h += '</svg>';
    var out = '<div class="asx-card" style="margin-top:14px"><h3>' + U.esc(e.body) + ' retrograde timeline</h3><p>The shadow is the stretch of the zodiac that ' + e.body + ' crosses three times. It enters the shadow when it first reaches the degree where it will later station direct, and it leaves the shadow when it returns to the degree where it stationed retrograde. The whole process runs from ' + U.fmtDay(e.tPre) + ' to ' + U.fmtDay(e.tPost) + '.</p><div class="asx-scroll">' + h + '</div>' +
      '<h4>Key dates</h4><div class="asx-scroll"><table class="asx-table"><thead><tr><th>Phase</th><th>Date</th><th>Degree</th></tr></thead><tbody>' + tbl + '</tbody></table></div>';
    if (rows.length) { out += '<h4>The three passes over this chart</h4><p>Each dot on the timeline is a date when ' + e.body + ' makes the aspect exactly. The first pass raises the matter, the retrograde pass reviews it, and the third pass settles it.</p><div class="asx-scroll"><table class="asx-table"><thead><tr><th>Natal point</th><th>Aspect</th><th>First pass</th><th>Second pass</th><th>Third pass</th></tr></thead><tbody>' + ptbl + '</tbody></table></div>'; }
    else if (hs) { out += '<p class="asx-note">No natal point in this chart falls inside the retrograde range, so there are no three-pass dates to show.</p>'; }
    return out + '</div>';
  }

  /* ---------- step 3: output ---------- */
  function bandRange(b) {
    var a = C.signOf(b.lo), z = C.signOf(b.hi);
    if (a === z) { return C.dms(C.degIn(b.lo)) + ' to ' + C.dms(C.degIn(b.hi)) + ' ' + C.SIGNS[a]; }
    return C.dms(C.degIn(b.lo)) + ' ' + C.SIGNS[a] + ' to ' + C.dms(C.degIn(b.hi)) + ' ' + C.SIGNS[z];
  }
  function head() {
    var e = EV, h = '<h3>' + U.esc(U.evTitle(e)) + '</h3><p><b>' + U.evWhere(e) + '</b>' + (U.evWhen(e) ? ' | ' + U.evWhen(e) : '') + '</p><p>' + U.evMeaning(e) + '</p>';
    return h;
  }
  function marksFor(e) { return e.kind === 'R' ? [{ lon: e.lonR }, { lon: e.lonD }] : (e.kind === 'F' || e.kind === 'L' ? [{ lon: e.lon }, { lon: e.lon + 180 }] : [{ lon: e.lon }]); }
  function renderSigns() {
    var e = EV, orb = orbNow(), bs = C.bands(e, orb), rows = '', i, b, order, es = C.signOf(e.lon), mid, rs, hs;
    order = bs.slice(0).sort(function (x, y) { return C.norm(x.lo + x.width / 2) - C.norm(y.lo + y.width / 2); });
    for (i = 0; i < order.length; i++) {
      b = order[i]; mid = C.norm(b.lo + b.width / 2); rs = C.signOf(mid); hs = ((es - rs) % 12 + 12) % 12 + 1;
      rows += '<tr><td><span class="asx-g" aria-hidden="true">' + U.signGlyph(rs) + '</span> <b>' + C.SIGNS[rs] + '</b></td><td>' + bandRange(b) + '</td><td>' + aspTag(b.aspect) + '<small>' + U.ASPECT_GROUP[b.aspect] + '</small></td><td>' + U.ordinal(hs) + ' house<small>' + U.HOUSE[hs] + '</small></td></tr>';
    }
    var left = U.wheel({ rot: 0, bands: bs, marks: marksFor(e), center: [U.evTitle(e), U.evWhere(e).split(' back to ')[0], e.kind === 'X' ? '' : U.fmtDay(e.t)], label: 'Impact chart for ' + U.evTitle(e) });
    var right = head() + '<h4>Signs and degrees activated</h4><p>Find the signs where the chart has planets or angles. Anything between the listed degrees is activated by this event' + (e.kind === 'R' ? ' (the whole retrograde range is used).' : ', within ' + orb + (orb === 1 ? ' degree' : ' degrees') + ' either side.') + ' No chart to hand? Use the last column: it shows the house the event falls in for each Rising sign, using whole sign houses.</p>' +
      '<div class="asx-scroll"><table class="asx-table"><thead><tr><th>Sign</th><th>Degrees activated</th><th>Aspect</th><th>If this is the Rising sign</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
    $('aas-out').innerHTML = '<div class="asx-two"><div>' + left + '</div><div>' + right + '</div></div>' + (e.kind === 'R' ? retroTimeline(e, null) : '');
  }
  function renderChart() {
    var e = EV, orb = orbNow(), ch = NAT.chart, hs = C.hits(e, ch.points, orb, false), byKey = {}, i, p, pts = [], reads = '', rows = '', house = C.houseOf(e.lon, ch.cusps), h, n = 0;
    for (i = 0; i < hs.length; i++) { if (!byKey[hs[i].point.key]) { byKey[hs[i].point.key] = hs[i]; n++; } }
    for (i = 0; i < ch.points.length; i++) { p = ch.points[i]; pts.push({ key: p.key, lon: p.lon, hit: byKey[p.key] ? byKey[p.key].aspect : null }); }
    for (i = 0; i < hs.length; i++) { if (byKey[hs[i].point.key] !== hs[i]) { continue; } reads += '<div class="asx-read asx-k' + aspCls(hs[i].aspect) + '">' + U.hitReading(e, hs[i]) + (e.kind === 'R' && hs[i].passes !== 1 ? '' : ' <i>Orb ' + C.dms(hs[i].orb) + ' (' + U.strength(hs[i].orb) + ').</i>') + '</div>'; }
    for (i = 0; i < ch.points.length; i++) {
      p = ch.points[i]; h = byKey[p.key];
      rows += '<tr><td><span class="asx-g" aria-hidden="true">' + U.glyph(p.key) + '</span> ' + U.esc(p.key) + (p.retro ? ' <small style="display:inline">R</small>' : '') + '</td><td>' + C.pos(p.lon) + (p.approx ? '<small>approximate</small>' : '') + '</td><td>' + (p.house ? U.ordinal(p.house) : 'n/a') + '</td><td>' + (h ? aspTag(h.aspect) + (e.kind === 'R' && h.passes !== 1 ? '<small>Three passes</small>' : ' ' + C.dms(h.orb) + '<small>' + U.strength(h.orb) + '</small>') : 'Not activated') + '</td></tr>';
    }
    var left = U.wheel({ rot: ch.asc !== null ? ch.asc : 0, bands: C.bands(e, orb), marks: marksFor(e), points: pts, cusps: ch.cusps, center: ch.cusps ? null : ['', '', ''], label: 'Impact chart for ' + U.evTitle(e) + ' on the birth chart' });
    var right = head();
    if (e.kind === 'R') { right += '<p>' + (house ? 'The retrograde begins in the <b>' + U.ordinal(house) + ' house</b> of this chart: ' + U.HOUSE[house] + '.' : '') + '</p>'; }
    else if (house) { right += '<p>In this chart it falls in the <b>' + U.ordinal(house) + ' house</b>: ' + U.HOUSE[house] + '. That is the area of life where its themes are most likely to show.</p>'; }
    right += '<h4>Natal points activated: ' + n + ' of ' + ch.points.length + '</h4>' + (reads || '<p>Nothing in this chart sits within ' + (e.kind === 'R' ? 'the retrograde range' : orb + (orb === 1 ? ' degree' : ' degrees')) + ' of an aspect to this event.' + (house ? ' The house it falls in is the way to read it.' : '') + '</p>');
    $('aas-out').innerHTML = U.whoLine(NAT) + '<div class="asx-two"><div>' + left + '</div><div>' + right + '</div></div>' + (e.kind === 'R' ? retroTimeline(e, hs) : '') +
      '<h4>Every natal point</h4><div class="asx-scroll"><table class="asx-table"><thead><tr><th>Natal point</th><th>Position</th><th>House</th><th>Contact from this event</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<p class="asx-note">Strength: Exact is within 1 degree, Close within 3, Wide beyond that. Conjunctions and oppositions are the strongest contacts, squares ask for action, trines and sextiles support, and semisextiles and quincunxes are minor.</p>';
  }
  function render() {
    var m = ROOT.querySelectorAll('[data-mode]'), i;
    for (i = 0; i < m.length; i++) { m[i].setAttribute('aria-pressed', m[i].getAttribute('data-mode') === MODE ? 'true' : 'false'); }
    $('aas-birth').hidden = MODE !== 'chart';
    if (MODE === 'chart' && BF.hasPassport()) { $('aas-pass').hidden = false; }
    if (!EV) { $('aas-out').innerHTML = '<p class="asx-note">Choose an event above to draw its impact chart.</p>'; return; }
    if (MODE === 'chart') {
      if (!NAT) { $('aas-out').innerHTML = '<div class="asx-card">' + head() + '<p class="asx-note">Enter birth details above and choose Draw on my chart to see what this event touches.</p></div>'; return; }
      renderChart();
    } else { renderSigns(); }
  }

  /* ---------- build ---------- */
  function build() {
    ROOT = $('aia-activation-station');
    if (!ROOT) { return false; }
    if (ROOT.getAttribute('data-ready')) { return true; }
    loadAE();
    if (!window.Astronomy || !window.AIASKYCORE || !window.AIASKYUI) { if (!ROOT.innerHTML) { ROOT.innerHTML = '<p style="font-family:Georgia,serif;padding:20px">Loading Activation Station...</p>'; } return false; }
    C = window.AIASKYCORE(window.Astronomy); U = window.AIASKYUI(C);
    ROOT.setAttribute('data-ready', '1');
    if (ROOT.getAttribute('data-eclipse-url')) { ECLIPSE_URL = ROOT.getAttribute('data-eclipse-url'); }
    U.addStyle('#aia-activation-station', 'aas-style');
    var s = '', i;
    for (i = 0; i < 12; i++) { s += '<option value="' + i + '">' + C.SIGNS[i] + '</option>'; }
    ROOT.innerHTML = '<h2 class="asx-title">Activation Station</h2><p class="asx-sub">Impact charts for the events of the year. Choose a New Moon, Full Moon, eclipse, retrograde or conjunction and see every sign and degree it activates, or exactly what it touches in a birth chart.</p>' +
      '<div class="asx-card"><h3>1. Choose an event</h3><div class="asx-row"><button type="button" class="asx-ghost" data-kind="moons">New and Full Moons</button><button type="button" class="asx-ghost" data-kind="eclipses">Eclipses</button><button type="button" class="asx-ghost" data-kind="retro">Retrogrades</button><button type="button" class="asx-ghost" data-kind="conj">Conjunctions</button><button type="button" class="asx-ghost" data-kind="custom">Any degree</button></div>' +
      '<div class="asx-row" id="aas-yearbox"><button type="button" class="asx-mini" id="aas-prev" aria-label="Previous year">Earlier</button><label for="aas-year" style="margin:0">Year</label><input id="aas-year" type="number" min="' + MINY + '" max="' + MAXY + '" style="width:110px"><button type="button" class="asx-mini" id="aas-nexty" aria-label="Next year">Later</button></div>' +
      '<div class="asx-form" id="aas-custom" hidden><div><label for="aas-cdeg">Degree (0 to 29)</label><input id="aas-cdeg" type="number" min="0" max="29" value="15"></div><div><label for="aas-cmin">Minutes (0 to 59)</label><input id="aas-cmin" type="number" min="0" max="59" value="0"></div><div><label for="aas-csign">Sign</label><select id="aas-csign">' + s + '</select></div></div>' +
      '<div id="aas-listwrap"><div id="aas-gantt"></div><div class="asx-scroll asx-tall" style="max-height:300px"><table class="asx-table"><thead><tr><th>Date</th><th>Event</th><th>Position</th><th></th></tr></thead><tbody id="aas-rows"></tbody></table></div><p class="asx-note" id="aas-listnote"></p></div></div>' +
      '<div class="asx-card"><h3>2. Choose a view</h3><div class="asx-row"><button type="button" class="asx-ghost" data-mode="signs">Signs and degrees</button><button type="button" class="asx-ghost" data-mode="chart">On a birth chart</button><label for="aas-orb" style="margin:0 0 0 8px">Orb</label><select id="aas-orb" style="width:130px"><option value="1">1 degree</option><option value="2">2 degrees</option><option value="3">3 degrees</option><option value="5" selected>5 degrees</option></select></div>' +
      '<div id="aas-birth" hidden>' + U.birthFormHTML('aasb') + '<div class="asx-row"><button type="button" class="asx-btn" id="aas-go">Draw on my chart</button><button type="button" class="asx-ghost" id="aas-pass" hidden>Use my Passport</button></div></div></div>' +
      '<div id="aas-out" aria-live="polite"></div>' +
      '<details style="margin-top:14px"><summary>How an impact chart works</summary><p>An event in the sky happens at one degree of the zodiac. Every other degree that sits a multiple of 30 degrees away forms an aspect to it: the conjunction (0), semisextile (30), sextile (60), square (90), trine (120), quincunx (150) and opposition (180). An impact chart colors those degrees in all twelve signs, so it is easy to see whether a planet in a birth chart is touched and by which aspect.</p><p>For New Moons, Full Moons, eclipses and conjunctions the chart uses the exact degree of the event with the orb chosen above. For a retrograde it uses the whole stretch of the zodiac the planet travels back over, from the degree where it stations retrograde to the degree where it stations direct. Each retrograde also has its own timeline with the shadow periods before and after, and on a birth chart it lists the dates of all three passes over each natal point.</p><p>Everything is calculated in the browser with Astronomy Engine. The node is the mean node and houses are Placidus, with whole sign houses at very high latitudes. Birth details are not sent anywhere except the city search.</p></details>';
    BF = U.birthForm('aasb');
    $('aas-go').onclick = function () { BF.get(function (r) { if (r.err) { return; } NAT = r; render(); }); };
    $('aas-pass').onclick = function () { BF.usePassport(function () { BF.get(function (r) { if (r.err) { return; } NAT = r; render(); }); }); };
    $('aas-prev').onclick = function () { setYear(YEAR - 1); };
    $('aas-nexty').onclick = function () { setYear(YEAR + 1); };
    $('aas-year').onchange = function () { setYear(this.value); };
    $('aas-orb').onchange = render;
    $('aas-cdeg').onchange = function () { customEvent(); render(); };
    $('aas-cmin').onchange = function () { customEvent(); render(); };
    $('aas-csign').onchange = function () { customEvent(); render(); };
    ROOT.addEventListener('click', function (ev) {
      var t = ev.target && ev.target.closest ? ev.target.closest('[data-kind],[data-mode],[data-ev]') : null;
      if (!t) { return; }
      if (t.getAttribute('data-kind')) { setKind(t.getAttribute('data-kind')); return; }
      if (t.getAttribute('data-mode')) { MODE = t.getAttribute('data-mode'); render(); return; }
      if (t.getAttribute('data-ev')) { EV = EVENTS[+t.getAttribute('data-ev')]; drawEvents(); render(); var o = $('aas-out'); if (o && o.scrollIntoView) { o.scrollIntoView({ block: 'start' }); } }
    });
    var m = (location.hash || '').match(/event=([SLNF])(\d{4})-(\d{2})-(\d{2})/), found = null, j;
    if (m && +m[2] >= MINY && +m[2] <= MAXY) {
      KIND = (m[1] === 'S' || m[1] === 'L') ? 'eclipses' : 'moons'; YEAR = +m[2]; loadEvents();
      for (j = 0; j < EVENTS.length; j++) { if (EVENTS[j].id === m[0].replace('event=', '')) { found = EVENTS[j]; } }
    }
    if (found) { EV = found; } else { KIND = 'moons'; YEAR = new Date().getFullYear(); loadEvents(); pickDefault(); }
    drawEvents(); render();
    return true;
  }
  var tries = 0;
  function boot() { tries++; var ok = false; try { ok = build(); } catch (e) { if (window.console) { console.log('Activation Station: ' + e.message); } } if (ok) { return; } if (tries < 160) { setTimeout(boot, 250); } }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', boot); } else { boot(); }
  window.addEventListener('mercury:load', function () { tries = 0; boot(); });
})();
