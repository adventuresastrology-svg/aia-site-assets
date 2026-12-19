/* AIA Eclipse Station | aes 1.0 | Every solar and lunar eclipse from 1800 to 2200 with sign, degree, node and Saros family, the eclipses that touch a birth chart, prenatal eclipses and eclipse families. Mount with <div id="aia-eclipse-station"></div>. ES5. Uses AIASKYCORE, AIASKYUI and Astronomy Engine. */
(function () {
  if (window.__aiaEclipseStation) { return; }
  window.__aiaEclipseStation = true;
  var AE = 'https://cdn.jsdelivr.net/npm/astronomy-engine@2.1.19/astronomy.browser.min.js';
  var ROOT = null, C = null, U = null, BF = null, NAT = null, SEL = null, PENDING = null, RUN = 0, ROWS = [], IMPACT_URL = '/activation-station', showTab = null;
  var MINY = 1800, MAXY = 2200;
  function $(id) { return document.getElementById(id); }

  function loadAE() {
    if (window.Astronomy || $('aia-ae-lib')) { return; }
    var s = document.createElement('script'); s.id = 'aia-ae-lib'; s.src = AE; s.async = true; document.head.appendChild(s);
  }
  function typeTag(e) { return '<span class="asx-tag' + (e.kind === 'L' ? ' asx-lunar' : '') + '">' + (e.kind === 'S' ? 'Solar' : 'Lunar') + '</span> ' + U.esc(U.TYPE_TXT[e.kind][e.type].replace(/ (Solar|Lunar) Eclipse/, '')); }
  function nodeTxt(e) { return e.node + ' Node<small>' + Math.round(e.nodeDist) + '\u00B0 from the node</small>'; }
  function whenCell(e) { return '<b>' + U.fmtDay(e.t) + '</b><small>' + U.fmtUT(e.t) + ' | ' + U.fmtLocal(e.t) + '</small>'; }
  function hay(e) {
    var d = new Date(e.t);
    return (U.fmtDay(e.t) + ' ' + e.day + ' ' + U.TYPE_TXT[e.kind][e.type] + ' ' + C.SIGNS[C.signOf(e.lon)] + ' saros ' + e.saros + ' ' + e.node + ' node ' + ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'][d.getUTCMonth()]).toLowerCase();
  }

  /* ---------- Dates tab ---------- */
  function datesHTML() {
    var y = new Date().getFullYear(), i, s = '<option value="">Any sign</option>';
    for (i = 0; i < 12; i++) { s += '<option value="' + i + '">' + C.SIGNS[i] + '</option>'; }
    return '<div class="asx-card"><h3>Find eclipses</h3><div class="asx-form">' +
      '<div><label for="aes-from">From year</label><input id="aes-from" type="number" min="' + MINY + '" max="' + MAXY + '" value="' + (y - 1) + '"></div>' +
      '<div><label for="aes-to">To year</label><input id="aes-to" type="number" min="' + MINY + '" max="' + MAXY + '" value="' + (y + 4) + '"></div>' +
      '<div><label for="aes-kind">Kind of eclipse</label><select id="aes-kind"><option value="">All eclipses</option><option value="S">Solar eclipses</option><option value="L">Lunar eclipses</option><option value="total">Total</option><option value="annular">Annular</option><option value="hybrid">Hybrid</option><option value="partial">Partial</option><option value="penumbral">Penumbral</option></select></div>' +
      '<div><label for="aes-sign">Sign</label><select id="aes-sign">' + s + '</select></div>' +
      '<div><label for="aes-q">Search</label><input id="aes-q" type="search" placeholder="Leo, total, August, Saros 136"></div></div>' +
      '<div class="asx-row"><button type="button" class="asx-ghost" data-range="-1,4">This year and the next four</button><button type="button" class="asx-ghost" data-range="0,20">Next 20 years</button><button type="button" class="asx-ghost" data-abs="1900,2100">1900 to 2100</button><button type="button" class="asx-ghost" data-abs="' + MINY + ',' + MAXY + '">All 400 years</button></div>' +
      '<p class="asx-note" id="aes-count" aria-live="polite"></p></div>' +
      '<div class="asx-scroll asx-tall"><table class="asx-table"><thead><tr><th>Date</th><th>Eclipse</th><th>Sign and degree</th><th>Node</th><th>Saros</th><th>Explore</th></tr></thead><tbody id="aes-rows"></tbody></table></div>' +
      '<p class="asx-note">Dates and times are for the moment of greatest eclipse in Universal Time, with the same moment in the time zone of this device. The sign and degree are measured at the exact New Moon or Full Moon in the tropical zodiac.</p>';
  }
  function clampY(v, d) { v = parseInt(v, 10); if (isNaN(v)) { v = d; } return Math.max(MINY, Math.min(MAXY, v)); }
  function loadRange() {
    var a = clampY($('aes-from').value, 2025), b = clampY($('aes-to').value, 2030), t, my = ++RUN, y, all = [];
    if (b < a) { t = a; a = b; b = t; }
    $('aes-from').value = a; $('aes-to').value = b;
    y = a;
    function step() {
      if (my !== RUN) { return; }
      var end = Math.min(b, y + 24);
      for (; y <= end; y++) { all = all.concat(C.eclipsesInYear(y)); }
      if (y <= b) { $('aes-count').textContent = 'Calculating eclipses: ' + (y - 1) + ' of ' + b + '...'; setTimeout(step, 10); return; }
      ROWS = all; drawRows(); fillFamilyPick();
    }
    if (b - a > 40) { $('aes-count').textContent = 'Calculating eclipses...'; setTimeout(step, 30); } else { step(); }
  }
  function drawRows() {
    var kind = $('aes-kind').value, sign = $('aes-sign').value, q = U.trim($('aes-q').value).toLowerCase().split(/\s+/), h = '', n = 0, i, j, e, ok, hs, now = Date.now(), next = null;
    for (i = 0; i < ROWS.length; i++) { if (ROWS[i].t >= now) { next = ROWS[i]; break; } }
    for (i = 0; i < ROWS.length; i++) {
      e = ROWS[i];
      if (kind && !(kind === e.kind || kind === e.type)) { continue; }
      if (sign !== '' && C.signOf(e.lon) !== +sign) { continue; }
      if (q[0]) { hs = hay(e); ok = true; for (j = 0; j < q.length; j++) { if (hs.indexOf(q[j]) < 0) { ok = false; } } if (!ok) { continue; } }
      n++;
      h += '<tr' + (e === next ? ' class="asx-next"' : '') + '><td>' + whenCell(e) + (e === next ? '<small><b>Next eclipse</b></small>' : '') + '</td><td>' + typeTag(e) + '</td><td>' + U.posHTML(e.lon) + '</td><td>' + nodeTxt(e) + '</td><td>' + e.saros + '</td>' +
        '<td><button type="button" class="asx-mini" data-fam="' + e.id + '">Family</button><button type="button" class="asx-mini" data-mine="' + e.id + '">In my chart</button><a class="asx-mini" href="' + IMPACT_URL + '#event=' + e.id + '">Impact chart</a></td></tr>';
    }
    $('aes-rows').innerHTML = h || '<tr><td colspan="6">No eclipses match. Try a wider range of years or clear the search.</td></tr>';
    $('aes-count').textContent = 'Showing ' + n + ' of ' + ROWS.length + ' eclipses from ' + $('aes-from').value + ' to ' + $('aes-to').value + '.';
  }

  /* ---------- In Your Chart tab ---------- */
  function chartHTML() {
    return '<div class="asx-card"><h3>Eclipses in a birth chart</h3><p>Enter birth details to see which eclipses touch the chart, the house each one falls in, and the two eclipses that came before the birth.</p>' + U.birthFormHTML('aesb') +
      '<div class="asx-form"><div><label for="aes-period">Period</label><select id="aes-period"><option value="near">Last 2 years to the next 3 years</option><option value="decade">Next 10 years</option><option value="life">Whole life, birth to age 90</option></select></div>' +
      '<div><label for="aes-asp">Contacts to include</label><select id="aes-asp"><option value="co">Conjunctions and oppositions</option><option value="hard">Conjunctions, oppositions and squares</option><option value="all">All seven aspects</option></select></div>' +
      '<div><label for="aes-orb">Orb</label><select id="aes-orb"><option value="1">1 degree</option><option value="2">2 degrees</option><option value="3" selected>3 degrees</option><option value="5">5 degrees</option></select></div></div>' +
      '<div class="asx-row"><button type="button" class="asx-btn" id="aes-go">Show the eclipses</button><button type="button" class="asx-ghost" id="aes-pass" hidden>Use my Passport</button></div></div><div id="aes-chart-out"></div>';
  }
  function hitFilter(hs, mode) {
    var out = [], i;
    for (i = 0; i < hs.length; i++) { if (mode === 'all' || hs[i].aspect === 0 || hs[i].aspect === 180 || (mode === 'hard' && hs[i].aspect === 90)) { out.push(hs[i]); } }
    return out;
  }
  function hitTags(hs) {
    var h = '', i, cls;
    for (i = 0; i < hs.length; i++) {
      cls = hs[i].aspect === 0 || hs[i].aspect === 180 ? 0 : (hs[i].aspect === 90 ? 1 : (hs[i].aspect === 30 || hs[i].aspect === 150 ? 3 : 2));
      h += '<span class="asx-tag asx-s' + cls + '">' + U.ASPECT_VERB[hs[i].aspect] + ' ' + U.esc(hs[i].point.key) + ' ' + C.dms(hs[i].orb) + '</span> ';
    }
    return h;
  }
  function eclipseReading(e, orb, mode) {
    var hs = hitFilter(C.hits(e, NAT.chart.points, orb, false), mode), house = C.houseOf(e.lon, NAT.chart.cusps), i, cls;
    var h = '<div class="asx-card" id="aes-reading"><h3>' + U.esc(U.evTitle(e)) + ' | ' + U.fmtDay(e.t) + '</h3><p><b>' + C.pos(e.lon) + '</b> | ' + e.node + ' Node eclipse | Saros ' + e.saros + '</p><p>' + U.evMeaning(e) + '</p>';
    if (house) { h += '<p>In this chart it falls in the <b>' + U.ordinal(house) + ' house</b>: ' + U.HOUSE[house] + '. That is the area of life where its themes are most likely to show.</p>'; }
    else { h += '<p>Without a birth time the house cannot be worked out, so the contacts below are the way to read it.</p>'; }
    if (!hs.length) { h += '<p>It makes none of the chosen contacts within ' + orb + ' degrees of a natal point' + (house ? ', so the house is the main way to read it.' : '.') + '</p>'; }
    for (i = 0; i < hs.length; i++) {
      cls = hs[i].aspect === 0 || hs[i].aspect === 180 ? 0 : (hs[i].aspect === 90 ? 1 : (hs[i].aspect === 30 || hs[i].aspect === 150 ? 3 : 2));
      h += '<div class="asx-read asx-k' + cls + '">' + U.hitReading(e, hs[i]) + ' <i>Orb ' + C.dms(hs[i].orb) + ' (' + U.strength(hs[i].orb) + ').</i></div>';
    }
    h += '<div class="asx-row"><a class="asx-ghost" href="' + IMPACT_URL + '#event=' + e.id + '">Open the impact chart</a><button type="button" class="asx-ghost" data-fam="' + e.id + '">See its Saros family</button></div></div>';
    return h;
  }
  function prenatalCard(e, label, birthT) {
    if (!e) { return ''; }
    var fam = C.sarosFamily(e, 6), i, yrs = [], house = C.houseOf(e.lon, NAT.chart.cusps), age;
    for (i = 0; i < fam.length; i++) { age = (fam[i].t - birthT) / (365.2425 * C.DAY); if (age > 0 && age < 95) { yrs.push(U.fmtDay(fam[i].t) + ' (age ' + Math.floor(age) + ')'); } }
    return '<div class="asx-stat"><b>' + label + '</b><span>' + U.esc(U.evTitle(e)) + '</span><small>' + U.fmtDay(e.t) + ' | ' + C.pos(e.lon) + (house ? ' | ' + U.ordinal(house) + ' house' : '') + ' | ' + e.node + ' Node | Saros ' + e.saros + '</small>' +
      (yrs.length ? '<small>This Saros family returns: ' + yrs.join(', ') + '</small>' : '') +
      '<small><button type="button" class="asx-mini" data-fam="' + e.id + '">See the family</button></small></div>';
  }
  function renderChart(focusId) {
    BF.get(function (r) {
      if (r.err) { return; }
      NAT = r;
      var orb = +$('aes-orb').value, mode = $('aes-asp').value, per = $('aes-period').value, now = Date.now(), bt = r.chart.utc.getTime(), t0, t1, list, i, e, hs, rows = '', n = 0, pre, h, house, focus = null, yr = 365.2425 * C.DAY, nextUp = '', k = 0;
      if (per === 'near') { t0 = now - 2 * yr; t1 = now + 3 * yr; } else if (per === 'decade') { t0 = now; t1 = now + 10 * yr; } else { t0 = bt; t1 = bt + 90 * yr; }
      t0 = Math.max(t0, C.yearStart(MINY)); t1 = Math.min(t1, C.yearStart(MAXY + 1) - 1);
      list = C.eclipsesBetween(t0, t1);
      for (i = 0; i < list.length; i++) {
        e = list[i]; hs = hitFilter(C.hits(e, r.chart.points, orb, false), mode);
        if (!hs.length) { continue; }
        n++; house = C.houseOf(e.lon, r.chart.cusps);
        rows += '<tr' + (e.t < now ? '' : ' class="asx-next"') + '><td>' + whenCell(e) + (per === 'life' ? '<small>Age ' + Math.floor((e.t - bt) / yr) + '</small>' : '') + '</td><td>' + typeTag(e) + '</td><td>' + U.posHTML(e.lon) + '</td><td>' + (house ? U.ordinal(house) : 'n/a') + '</td><td>' + hitTags(hs) + '</td><td><button type="button" class="asx-mini" data-read="' + e.id + '">Reading</button></td></tr>';
      }
      if (focusId) { focus = C.eclipseById(focusId); }
      pre = C.prenatal(bt);
      h = U.whoLine(r);
      if (focus) { h += eclipseReading(focus, orb, mode); } else { h += '<div id="aes-reading"></div>'; }
      h += '<h4>Eclipses that touch this chart</h4><p>' + n + ' of the ' + list.length + ' eclipses in this period make one of the chosen contacts within ' + orb + (orb === 1 ? ' degree' : ' degrees') + '. Upcoming eclipses are shaded. Choose Reading on any row for the interpretation.</p>';
      h += '<div class="asx-scroll asx-tall"><table class="asx-table"><thead><tr><th>Date</th><th>Eclipse</th><th>Sign and degree</th><th>House</th><th>Touches</th><th></th></tr></thead><tbody>' + (rows || '<tr><td colspan="6">No eclipse in this period makes one of the chosen contacts. Try a wider orb, more aspects or a longer period.</td></tr>') + '</tbody></table></div>';
      if (r.chart.cusps) {
        list = C.eclipsesBetween(now, now + 3 * yr);
        for (i = 0; i < list.length && k < 6; i++) { e = list[i]; house = C.houseOf(e.lon, r.chart.cusps); k++; nextUp += '<div class="asx-stat"><b>' + U.fmtDay(e.t) + '</b><span>' + U.ordinal(house) + ' house</span><small>' + U.esc(U.evTitle(e)) + ' at ' + C.pos(e.lon) + '</small><small>' + U.HOUSE[house] + '</small></div>'; }
        h += '<h4>Where the next eclipses land</h4><p>Even with no close contact, an eclipse brings attention to the house it falls in.</p><div class="asx-grid">' + nextUp + '</div>';
      }
      h += '<h4>Prenatal eclipses</h4><p>The solar eclipse and the lunar eclipse that came before a birth are called the prenatal eclipses. Many astrologers treat their degrees as sensitive points for life, and note the years when the same Saros family returns, about every 18 years.</p><div class="asx-grid">' + prenatalCard(pre.solar, 'Prenatal solar eclipse', bt) + prenatalCard(pre.lunar, 'Prenatal lunar eclipse', bt) + '</div>';
      if (r.chart.asc !== null) { h += '<p class="asx-note">Working on a birth time? Eclipses within a degree or two of the Ascendant or Midheaven are useful timing evidence. Take the dates to the <a href="/rectification-station">Rectification Station</a>.</p>'; }
      $('aes-chart-out').innerHTML = h;
      if (SEL) { renderFamily(); }
      if (focus) { var el = $('aes-reading'); if (el && el.scrollIntoView) { el.scrollIntoView({ block: 'start' }); } }
    });
  }

  /* ---------- Families tab ---------- */
  function familyHTML() {
    return '<div class="asx-card"><h3>Eclipse families</h3><p>Every eclipse belongs to a Saros series: a family whose members arrive 18 years and about 11 days apart, each one roughly 10 degrees further along the zodiac. Choose an eclipse to meet its relatives.</p>' +
      '<div class="asx-form"><div><label for="aes-fpick">Choose an eclipse</label><select id="aes-fpick"></select></div><div><label for="aes-fdate">Or find the eclipse nearest to a date</label><input id="aes-fdate" type="date" min="1800-01-01" max="2200-12-31"></div></div>' +
      '<p class="asx-msg" id="aes-fmsg" aria-live="polite"></p></div><div id="aes-fam-out"></div>';
  }
  function fillFamilyPick() {
    var h = '', i, e, now = Date.now(), pick = null;
    for (i = 0; i < ROWS.length; i++) { e = ROWS[i]; if (!pick && e.t >= now) { pick = e; } h += '<option value="' + e.id + '">' + U.fmtDay(e.t) + ' | ' + U.esc(U.evTitle(e)) + ' | ' + C.pos(e.lon) + '</option>'; }
    $('aes-fpick').innerHTML = h;
    if (SEL) { $('aes-fpick').value = SEL.id; } else if (pick) { $('aes-fpick').value = pick.id; }
  }
  function miniTable(list, withAge) {
    var h = '', i, e, bt = NAT ? NAT.chart.utc.getTime() : null, age;
    for (i = 0; i < list.length; i++) {
      e = list[i]; age = bt !== null ? (e.t - bt) / (365.2425 * C.DAY) : null;
      h += '<tr' + (SEL && e.id === SEL.id ? ' class="asx-sel"' : '') + '><td>' + whenCell(e) + '</td><td>' + typeTag(e) + '</td><td>' + U.posHTML(e.lon) + '</td><td>' + e.saros + '</td>' + (withAge ? '<td>' + (age !== null && age >= 0 && age < 110 ? Math.floor(age) : '') + '</td>' : '') +
        '<td>' + (SEL && e.id === SEL.id ? 'Chosen eclipse ' : '<button type="button" class="asx-mini" data-fam="' + e.id + '">Choose</button>') + '<a class="asx-mini" href="' + IMPACT_URL + '#event=' + e.id + '">Impact chart</a></td></tr>';
    }
    return '<div class="asx-scroll"><table class="asx-table"><thead><tr><th>Date</th><th>Eclipse</th><th>Sign and degree</th><th>Saros</th>' + (withAge ? '<th>Age</th>' : '') + '<th></th></tr></thead><tbody>' + h + '</tbody></table></div>';
  }
  function renderFamily() {
    var e = SEL, yr = 365.2425 * C.DAY, fam, met, season = [], axis = [], near, i, s = C.signOf(e.lon), h, withAge = !!NAT, x;
    fam = C.sarosFamily(e, 8); met = C.metonic(e, 2);
    near = C.eclipsesBetween(e.t - 2.6 * yr, e.t + 2.6 * yr);
    for (i = 0; i < near.length; i++) {
      x = near[i];
      if (x.id !== e.id && Math.abs(x.t - e.t) < 40 * C.DAY) { season.push(x); }
      if (C.signOf(x.lon) === s || C.signOf(x.lon) === (s + 6) % 12) { axis.push(x); }
    }
    h = '<div class="asx-grid"><div class="asx-stat"><b>Chosen eclipse</b><span>' + U.esc(U.evTitle(e)) + '</span><small>' + U.fmtDay(e.t) + ', ' + U.fmtUT(e.t) + '</small><small>' + C.pos(e.lon) + ' | ' + e.node + ' Node</small></div>' +
      '<div class="asx-stat"><b>Saros series</b><span>' + e.saros + '</span><small>' + (e.kind === 'S' ? 'Solar' : 'Lunar') + ' series. Member ' + (fam.indexOf(e) + 1) + ' of the ' + fam.length + ' shown here.</small></div>' +
      '<div class="asx-stat"><b>Sign pair</b><span>' + C.SIGNS[s] + ' and ' + C.SIGNS[(s + 6) % 12] + '</span><small>' + axis.length + ' eclipses on this pair of signs within about two and a half years.</small></div></div>';
    h += '<h4>Saros series ' + e.saros + '</h4><p>Members of one Saros series share the same node, the same kind of geometry and a similar character. Looking back 18 years (and 36, and 54) to the earlier members is a classic way to study what an eclipse family brings.' + (withAge ? ' The Age column uses the birth details from the In Your Chart tab.' : ' Enter birth details on the In Your Chart tab to add an Age column.') + '</p>' + miniTable(fam, withAge);
    h += '<h4>Same degree, 19 years apart</h4><p>The Metonic cycle returns an eclipse to nearly the same calendar date and the same degree after 19 years. These are not always in the same Saros series, but they light up the same part of a chart.</p>' + (met.length ? miniTable(met, withAge) : '<p class="asx-note">No eclipse falls on this degree 19 or 38 years before or after.</p>');
    h += '<h4>Same eclipse season</h4><p>Eclipses arrive in pairs or threes about two weeks apart.</p>' + (season.length ? miniTable(season, false) : '<p class="asx-note">No partner eclipse found.</p>');
    h += '<h4>' + C.SIGNS[s] + ' and ' + C.SIGNS[(s + 6) % 12] + ' eclipses</h4><p>The lunar nodes spend about a year and a half in each pair of opposite signs, so eclipses keep returning to the same two houses of a chart for that long.</p>' + miniTable(axis, false);
    $('aes-fam-out').innerHTML = h;
  }
  function chooseFamily(id) {
    var e = C.eclipseById(id); if (!e) { return; }
    SEL = e; showTab('fam');
    var sel = $('aes-fpick'), i, has = false;
    for (i = 0; i < sel.options.length; i++) { if (sel.options[i].value === id) { has = true; } }
    if (!has) { var o = document.createElement('option'); o.value = id; o.text = U.fmtDay(e.t) + ' | ' + U.evTitle(e) + ' | ' + C.pos(e.lon); sel.appendChild(o); }
    sel.value = id; renderFamily();
    if (ROOT.scrollIntoView) { ROOT.scrollIntoView({ block: 'start' }); }
  }

  /* ---------- Learn tab ---------- */
  function learnHTML() {
    return '<div class="asx-card"><h3>How to read eclipses</h3><p>Short answers to the questions that come up most. Open any heading.</p></div>' +
      '<details open><summary>What an eclipse is</summary><p>A solar eclipse is a New Moon that happens close to one of the lunar nodes, so the Moon passes in front of the Sun. A lunar eclipse is a Full Moon close to a node, so the Moon passes through the shadow of the Earth. The nodes are the two points where the path of the Moon crosses the path of the Sun. Eclipses come in seasons about six months apart, with two or three eclipses in each season.</p></details>' +
      '<details><summary>The kinds of eclipse</summary><p><b>Solar:</b> total (the Sun is fully covered), annular (a ring of the Sun stays visible), hybrid (annular along part of the path and total along the rest) and partial. <b>Lunar:</b> total (the Moon is fully inside the dark shadow), partial, and penumbral (the Moon passes only through the faint outer shadow). Many astrologers give more weight to total and annular eclipses and less to penumbral ones.</p></details>' +
      '<details><summary>North Node and South Node eclipses</summary><p>Each eclipse happens near either the North Node or the South Node. A common reading is that North Node eclipses lean toward growth, arrivals and what is being built, while South Node eclipses lean toward release, completion and what is being left behind. The table shows which node each eclipse is near and how many degrees away it is: the closer to the node, the more complete the eclipse.</p></details>' +
      '<details><summary>Sign, degree and house</summary><p>The sign and degree of an eclipse is the position of the New Moon or Full Moon in the tropical zodiac. In a birth chart, the house that holds that degree shows the area of life involved. A natal planet or angle close to that degree, or opposite it, is touched directly. Conjunctions and oppositions within about 3 degrees are the contacts most astrologers watch; squares come next.</p></details>' +
      '<details><summary>How long an eclipse lasts in a chart</summary><p>An eclipse is usually read as active for about six months, until the next eclipse season, and its themes can begin to show a few weeks before the date. Later transits to the eclipse degree, especially from Mars or Saturn, are often treated as triggers.</p></details>' +
      '<details><summary>Saros series and the 19 year cycle</summary><p>A Saros is 223 lunar months, or 18 years and about 11 days. After one Saros the Sun, Moon and node return to nearly the same arrangement, so a very similar eclipse happens again about 10 degrees further along the zodiac. Each series runs for more than a thousand years and has its own number. The Metonic cycle is different: after 19 years an eclipse can fall on almost the same date and degree, which makes it easy to compare two periods of a life.</p></details>' +
      '<details><summary>Prenatal eclipses</summary><p>The last solar eclipse and the last lunar eclipse before a birth are the prenatal eclipses. Their degrees are treated as sensitive points in the chart, and the return of the same Saros family at about ages 18, 36, 54 and 72 marks chapters worth noting.</p></details>' +
      '<details><summary>How this station calculates</summary><p>Everything is calculated in the browser with Astronomy Engine; birth details are not sent anywhere except the city search. Times are the moment of greatest eclipse in Universal Time. The node is the mean node. Houses are Placidus, with whole sign houses at very high latitudes. Saros numbers follow the standard numbering used in the NASA eclipse catalogs. Coverage is 1800 to 2200.</p></details>';
  }

  /* ---------- build ---------- */
  function build() {
    ROOT = $('aia-eclipse-station');
    if (!ROOT) { return false; }
    if (ROOT.getAttribute('data-ready')) { return true; }
    loadAE();
    if (!window.Astronomy || !window.AIASKYCORE || !window.AIASKYUI) { if (!ROOT.innerHTML) { ROOT.innerHTML = '<p style="font-family:Georgia,serif;padding:20px">Loading Eclipse Station...</p>'; } return false; }
    C = window.AIASKYCORE(window.Astronomy); U = window.AIASKYUI(C);
    ROOT.setAttribute('data-ready', '1');
    if (ROOT.getAttribute('data-impact-url')) { IMPACT_URL = ROOT.getAttribute('data-impact-url'); }
    U.addStyle('#aia-eclipse-station', 'aes-style');
    ROOT.innerHTML = '<h2 class="asx-title">Eclipse Station</h2><p class="asx-sub">Every solar and lunar eclipse from 1800 to 2200: the date, kind, sign and degree, the node and the Saros family, plus the eclipses that touch a birth chart.</p>' +
      '<div class="asx-tabs" role="tablist"><button type="button" class="asx-tab" role="tab" data-tab="dates" aria-selected="true">Eclipse Dates</button><button type="button" class="asx-tab" role="tab" data-tab="chart" aria-selected="false">In Your Chart</button><button type="button" class="asx-tab" role="tab" data-tab="fam" aria-selected="false">Eclipse Families</button><button type="button" class="asx-tab" role="tab" data-tab="learn" aria-selected="false">Learn</button></div>' +
      '<div class="asx-panel asx-on" data-panel="dates">' + datesHTML() + '</div><div class="asx-panel" data-panel="chart">' + chartHTML() + '</div><div class="asx-panel" data-panel="fam">' + familyHTML() + '</div><div class="asx-panel" data-panel="learn">' + learnHTML() + '</div>';
    showTab = U.tabs(ROOT, function (id) {
      if (id === 'fam' && !SEL) { var v = $('aes-fpick').value; if (v) { SEL = C.eclipseById(v); if (SEL) { renderFamily(); } } }
      if (id === 'chart' && BF.hasPassport()) { $('aes-pass').hidden = false; }
    });
    BF = U.birthForm('aesb');
    if (BF.hasPassport()) { $('aes-pass').hidden = false; }
    $('aes-pass').onclick = function () { BF.usePassport(function () { renderChart(PENDING); PENDING = null; }); };
    $('aes-go').onclick = function () { renderChart(PENDING); PENDING = null; };
    $('aes-from').onchange = loadRange; $('aes-to').onchange = loadRange;
    $('aes-kind').onchange = drawRows; $('aes-sign').onchange = drawRows; $('aes-q').oninput = drawRows;
    $('aes-period').onchange = function () { if (NAT) { renderChart(); } };
    $('aes-asp').onchange = function () { if (NAT) { renderChart(); } };
    $('aes-orb').onchange = function () { if (NAT) { renderChart(); } };
    $('aes-fpick').onchange = function () { chooseFamily(this.value); };
    $('aes-fdate').onchange = function () {
      var v = this.value, t, l, i, best = null;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(v) || +v.slice(0, 4) < MINY || +v.slice(0, 4) > MAXY) { $('aes-fmsg').textContent = 'Please choose a date between ' + MINY + ' and ' + MAXY + '.'; return; }
      $('aes-fmsg').textContent = '';
      t = Date.UTC(+v.slice(0, 4), +v.slice(5, 7) - 1, +v.slice(8, 10), 12);
      l = C.eclipsesBetween(t - 200 * C.DAY, t + 200 * C.DAY);
      for (i = 0; i < l.length; i++) { if (!best || Math.abs(l[i].t - t) < Math.abs(best.t - t)) { best = l[i]; } }
      if (best) { chooseFamily(best.id); }
    };
    ROOT.addEventListener('click', function (ev) {
      var t = ev.target && ev.target.closest ? ev.target.closest('[data-fam],[data-mine],[data-read],[data-range],[data-abs]') : null, y, p;
      if (!t) { return; }
      if (t.getAttribute('data-fam')) { chooseFamily(t.getAttribute('data-fam')); return; }
      if (t.getAttribute('data-read')) { renderChart(t.getAttribute('data-read')); return; }
      if (t.getAttribute('data-mine')) {
        showTab('chart');
        if (NAT) { renderChart(t.getAttribute('data-mine')); }
        else { PENDING = t.getAttribute('data-mine'); $('aesb-msg').textContent = 'Enter birth details, then choose Show the eclipses to read this eclipse in the chart.'; if (ROOT.scrollIntoView) { ROOT.scrollIntoView({ block: 'start' }); } }
        return;
      }
      y = new Date().getFullYear();
      if (t.getAttribute('data-range')) { p = t.getAttribute('data-range').split(','); $('aes-from').value = y + (+p[0]); $('aes-to').value = y + (+p[1]); loadRange(); }
      if (t.getAttribute('data-abs')) { p = t.getAttribute('data-abs').split(','); $('aes-from').value = p[0]; $('aes-to').value = p[1]; loadRange(); }
    });
    loadRange();
    var m = (location.hash || '').match(/eclipse=([SL]\d{4}-\d{2}-\d{2})/);
    if (m && C.eclipseById(m[1])) { chooseFamily(m[1]); }
    return true;
  }
  var tries = 0;
  function boot() { tries++; var ok = false; try { ok = build(); } catch (e) { if (window.console) { console.log('Eclipse Station: ' + e.message); } } if (ok) { return; } if (tries < 160) { setTimeout(boot, 250); } }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', boot); } else { boot(); }
  window.addEventListener('mercury:load', function () { tries = 0; boot(); });
})();
