/* AIA Moon Phase Station | Personal Moon | pms 1.0 | Birth lunar day, birth Moon phase, a personal Moon calendar (the Moon through your houses and over your planets), lunar returns, lunar phase returns and a private period and notes log, all in one research calendar. Mount with <div id="aia-personal-moon"></div>. ES5. Uses AIASKYCORE, AIASKYUI and Astronomy Engine. Period dates and notes stay in this browser only. */
(function () {
  if (window.__aiaPersonalMoon) { return; }
  window.__aiaPersonalMoon = true;
  var AE = 'https://cdn.jsdelivr.net/npm/astronomy-engine@2.1.19/astronomy.browser.min.js';
  var STORE = 'aia-moon-research-v1';
  var HOUR = 3600000, DAY = 86400000, STEP = 2 * HOUR;
  var ROOT = null, C = null, U = null, BF = null, NAT = null, VIEW = null, SELDAY = null, showTab = null;
  var WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var LAYERS = { ret: true, pret: true, conj: true, house: true, sign: false, lday: false, period: true };

  /* Rudhyar's eight lunation types, by the angle of the Moon ahead of the Sun */
  var PHASES = [
    { name: 'New Moon', range: '0\u00B0 to 45\u00B0', key: 'Instinct and emergence', txt: 'Born within the first 45 degrees after the New Moon, you meet life directly and act from instinct. Your way of growing is to start things, try them and learn from what happens. You may begin far more than you finish, and that is part of the design: the New Moon type releases fresh energy into the world before it is fully formed or explained.' },
    { name: 'Crescent', range: '45\u00B0 to 90\u00B0', key: 'Pushing forward', txt: 'The first sliver of light has separated from the Sun. The Crescent type works to establish something new against the pull of the familiar, whether that is family expectation, habit or self-doubt. Growth comes through persistence and through building confidence in your own direction.' },
    { name: 'First Quarter', range: '90\u00B0 to 135\u00B0', key: 'Crisis in action', txt: 'The Moon stands square to the Sun, and the First Quarter type builds through challenge. You tend to clear away what no longer works so that something sturdier can be built, and you often learn by making decisions under pressure. Strong will, a need for action and a talent for construction mark this phase.' },
    { name: 'Gibbous', range: '135\u00B0 to 180\u00B0', key: 'Refining and perfecting', txt: 'Nearly full, the Gibbous Moon is about analysis, improvement and the question of purpose. You are drawn to study a thing until it works properly, to refine a skill or a method, and to ask what it is all for. Growth comes through technique, mentorship and careful preparation.' },
    { name: 'Full Moon', range: '180\u00B0 to 225\u00B0', key: 'Fulfillment through relationship', txt: 'Born when the Moon was opposite the Sun or just past it, you see life through relationship and contrast. Other people act as mirrors, and meaning becomes clear when it is shared. This phase brings objectivity, awareness of both sides and a search for what is complete and whole.' },
    { name: 'Disseminating', range: '225\u00B0 to 270\u00B0', key: 'Sharing what is learned', txt: 'The light has begun to wane, and the Disseminating type distributes what the cycle has produced. You are a natural teacher, communicator or popularizer who needs to pass on ideas and experience. Conviction and a sense of mission are common, along with a need to find the right audience.' },
    { name: 'Last Quarter', range: '270\u00B0 to 315\u00B0', key: 'Crisis in consciousness', txt: 'The Moon is square to the Sun again, but this time the pressure is inward. The Last Quarter type questions established forms and turns toward new principles, often stepping away from structures that others still rely on. Reorientation, integrity and a long view of the future shape this phase.' },
    { name: 'Balsamic', range: '315\u00B0 to 360\u00B0', key: 'Completion and the seed', txt: 'The last crescent before the New Moon. The Balsamic type carries the close of one cycle and the seed of the next, and often feels oriented toward the future or toward a sense of destiny. Release, reflection and the willingness to let something end so that something new can begin are the gifts of this phase.' }
  ];
  /* the thirty lunar days (tithis), each 12 degrees of the Moon's lead over the Sun */
  var SKY = ['New Moon', 'Waxing Crescent', 'First Quarter', 'Waxing Gibbous', 'Full Moon', 'Waning Gibbous', 'Last Quarter', 'Waning Crescent'];
  var TITHI = ['Pratipada', 'Dvitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami', 'Ekadashi', 'Dvadashi', 'Trayodashi', 'Chaturdashi'];
  var LDAY = [
    'Beginnings. The first light of an intention, a day for planting rather than harvesting.',
    'Gathering. Collecting resources, support and information for what has begun.',
    'Confidence. The first visible growth, when a new start begins to feel real.',
    'Testing. Small obstacles check your commitment and show what needs clearing.',
    'Learning. Skill, study and creative play strengthen what is growing.',
    'Effort. Steady, practical work and service move things forward.',
    'Connection. Movement, travel and meeting people widen the field.',
    'Decision. The half Moon brings tension that asks for clear, decisive action.',
    'Courage. Endurance and finishing difficult tasks.',
    'Achievement. Effort starts to show results and earn recognition.',
    'Focus. Devotion, simplicity and concentration on what matters most.',
    'Generosity. Nourishing others and sharing what you have.',
    'Enjoyment. Celebrating and appreciating what has grown.',
    'Intensity. The last preparation before the Full Moon, when energy runs high.',
    'Culmination. The Full Moon: what has grown becomes visible and complete.',
    'Release. The first step after fullness, with gratitude and sharing.',
    'Expression. Communicating and explaining what has been gained.',
    'Digestion. Settling into experience and absorbing its lessons.',
    'Review. An honest look at what did not work.',
    'Teaching. Passing on skills and knowledge to others.',
    'Adjustment. Refining habits, routines and daily structure.',
    'Negotiation. Partnership, agreements and finding balance with others.',
    'Reorientation. The Last Quarter: a change of direction from the inside.',
    'Persistence. Keeping going as the light grows thin.',
    'Letting go. Releasing what is complete or outgrown.',
    'Clearing. Cleaning, simplifying and making space.',
    'Reflection. Inner work, journaling and quiet study.',
    'Rest. Recovery and quiet preparation for the next cycle.',
    'Surrender. The dark of the Moon, before renewal.',
    'Seed. Amavasya, the final lunar day, ending at the exact New Moon when the next cycle begins.'
  ];
  var HOUSE_MOON = ['', 'your body, mood and personal needs', 'money, comfort and what you value', 'conversations, errands and nearby people', 'home, family and private feelings', 'creativity, play, romance and children', 'work, health and daily routines', 'partners and one-to-one relationships', 'shared resources, intimacy and emotional depth', 'travel, study and the bigger picture', 'career, reputation and public life', 'friends, groups and future plans', 'rest, solitude and what stays behind the scenes'];

  function $(id) { return document.getElementById(id); }
  function loadAE() {
    if (window.Astronomy || $('aia-ae-lib')) { return; }
    var s = document.createElement('script'); s.id = 'aia-ae-lib'; s.src = AE; s.async = true; document.head.appendChild(s);
  }

  /* ---------- small calculations ---------- */
  function elong(t) { return C.norm(C.lon('Moon', t) - C.lon('Sun', t)); }
  function lunarDay(e) { return Math.min(30, Math.floor(C.norm(e) / 12) + 1); }
  function phaseOf(e) { return Math.min(7, Math.floor(C.norm(e) / 45)); }
  function skyName(e) { return SKY[Math.floor(C.norm(e + 22.5) / 45) % 8]; }
  function illum(e) { return (1 - Math.cos(e * Math.PI / 180)) / 2; }
  function tithiName(n) { if (n === 15) { return 'Purnima'; } if (n === 30) { return 'Amavasya'; } return TITHI[(n - 1) % 15]; }
  function paksha(n) { return n <= 15 ? 'waxing half (Shukla Paksha)' : 'waning half (Krishna Paksha)'; }
  function keyOf(d) { return d.getFullYear() + '-' + U.pad(d.getMonth() + 1) + '-' + U.pad(d.getDate()); }
  function dayFromKey(k) { var p = k.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function noonOf(k) { var d = dayFromKey(k); d.setHours(12, 0, 0, 0); return d.getTime(); }
  function niceDay(k) { var d = dayFromKey(k); return WEEK[d.getDay()] + ', ' + U.MONTHS[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function clock(t) { var d = new Date(t), h = d.getHours(), ap = h < 12 ? 'AM' : 'PM', h12 = h % 12 === 0 ? 12 : h % 12; return h12 + ':' + U.pad(d.getMinutes()) + ' ' + ap; }
  function signName(l) { return C.SIGNS[C.signOf(l)]; }
  function signHTML(l) { return '<span class="asx-g" aria-hidden="true">' + U.signGlyph(C.signOf(l)) + '</span> ' + signName(l); }
  function round1(x) { return Math.round(x * 10) / 10; }
  function crossing(fn, target, ta, tb) {
    var i, m;
    for (i = 0; i < 22; i++) { m = (ta + tb) / 2; if (C.diff(fn(m), target) < 0) { ta = m; } else { tb = m; } }
    return (ta + tb) / 2;
  }
  function moonLon(t) { return C.lon('Moon', t); }
  function lastPhase(ph, t) {
    var A = window.Astronomy, r = A.SearchMoonPhase(ph, new Date(t - 32 * DAY), 40), last = null;
    while (r && r.date.getTime() <= t) { last = r.date.getTime(); r = A.SearchMoonPhase(ph, new Date(last + DAY), 40); }
    return last;
  }

  /* moon picture: lit fraction and waxing or waning, drawn as an SVG */
  function moonSVG(e, size) {
    var r = 10, k = illum(e), wax = C.norm(e) < 180, rx = Math.abs(1 - 2 * k) * r, s1 = wax ? 1 : 0, s2, p;
    s2 = wax ? (k < 0.5 ? 0 : 1) : (k < 0.5 ? 1 : 0);
    p = 'M12 2 A10 10 0 0 ' + s1 + ' 12 22 A' + round1(rx) + ' 10 0 0 ' + s2 + ' 12 2 Z';
    return '<svg class="pms-moon" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#33473F"/>' + (k > 0.005 ? '<path d="' + p + '" fill="#F4E9C8"/>' : '') + '<circle cx="12" cy="12" r="10" fill="none" stroke="#16302A" stroke-width="1"/></svg>';
  }

  /* ---------- private research log (this browser only) ---------- */
  function loadLog() {
    var o = null;
    try { o = JSON.parse(window.localStorage.getItem(STORE) || 'null'); } catch (e) { o = null; }
    if (!o || typeof o !== 'object') { o = {}; }
    if (!o.starts) { o.starts = {}; } if (!o.days) { o.days = {}; } if (!o.notes) { o.notes = {}; }
    return o;
  }
  var LOG = null;
  function saveLog() { try { window.localStorage.setItem(STORE, JSON.stringify(LOG)); return true; } catch (e) { return false; } }
  function startKeys() { var k, out = []; for (k in LOG.starts) { if (LOG.starts.hasOwnProperty(k) && LOG.starts[k]) { out.push(k); } } out.sort(); return out; }

  /* ---------- the birth Moon ---------- */
  function birthMoon(n) {
    var t = n.utc.getTime(), e = elong(t), ld = lunarDay(e), ph = phaseOf(e), moon = null, i, lo, hi, alt = null;
    for (i = 0; i < n.points.length; i++) { if (n.points[i].key === 'Moon') { moon = n.points[i]; } }
    /* the time is unknown: check the whole birth day for a change of lunar day or phase */
    if (n.noTime) {
      lo = elong(t - 12 * HOUR); hi = elong(t + 12 * HOUR);
      if (lunarDay(lo) !== lunarDay(hi)) { alt = { ld: [lunarDay(lo), lunarDay(hi)] }; }
      if (phaseOf(lo) !== phaseOf(hi)) { alt = alt || {}; alt.ph = [phaseOf(lo), phaseOf(hi)]; }
    }
    var lastNew = lastPhase(0, t), lastFull = lastPhase(180, t), pre;
    pre = (lastNew && (!lastFull || lastNew > lastFull)) ? { kind: 'New Moon', t: lastNew, lon: C.lon('Sun', lastNew) } : (lastFull ? { kind: 'Full Moon', t: lastFull, lon: C.norm(C.lon('Sun', lastFull) + 180) } : null);
    return { e: e, ld: ld, ph: ph, illum: illum(e), moon: moon, alt: alt, pre: pre, ageDays: lastNew ? (t - lastNew) / DAY : e / 12.19 };
  }
  function birthHTML() {
    if (!NAT) { return '<div class="asx-card"><p>Enter your birth details above and choose <b>Show my Moon</b> to see the lunar day and Moon phase you were born under.</p></div>'; }
    var b = NAT.bm, n = NAT.chart, P = PHASES[b.ph], h = '', mh = b.moon && b.moon.house;
    h += '<div class="pms-hero">' + moonSVG(b.e, 92) + '<div><p class="pms-kicker">You were born under</p><p class="pms-big">' + P.name + ' phase | lunar day ' + b.ld + ' of 30</p><p class="asx-note">' + Math.round(b.illum * 100) + '% of the Moon was lit, and it was ' + (b.e < 180 ? 'waxing (growing)' : 'waning (shrinking)') + '. The Moon was ' + Math.round(b.e) + '\u00B0 ahead of the Sun, about ' + round1(b.ageDays) + ' days after the New Moon.</p></div></div>';
    h += '<div class="asx-grid">';
    h += '<div class="asx-stat"><b>Birth lunar day</b><span>' + b.ld + ' of 30 | ' + tithiName(b.ld) + '</span><small>Lunar day ' + b.ld + ' covers ' + ((b.ld - 1) * 12) + '\u00B0 to ' + (b.ld * 12) + '\u00B0 of the Moon\'s lead over the Sun, in the ' + paksha(b.ld) + '.</small></div>';
    h += '<div class="asx-stat"><b>Birth Moon phase</b><span>' + P.name + '</span><small>' + P.range + ' | ' + P.key + '</small></div>';
    h += '<div class="asx-stat"><b>Natal Moon</b><span>' + U.posHTML(b.moon.lon) + '</span><small>' + (mh ? U.ordinal(mh) + ' house' : 'House needs a birth time') + (b.moon.approx ? ' | approximate, birth time unknown' : '') + '</small></div>';
    if (b.pre) { h += '<div class="asx-stat"><b>Prenatal lunation</b><span>' + b.pre.kind + ' in ' + signHTML(b.pre.lon) + '</span><small>' + U.fmtDay(b.pre.t) + ' at ' + C.pos(b.pre.lon) + ', the last New or Full Moon before birth</small></div>'; }
    h += '</div>';
    if (b.alt) {
      h += '<p class="asx-who">The birth time is unknown, and the Moon changed ';
      if (b.alt.ld) { h += 'from lunar day ' + b.alt.ld[0] + ' to lunar day ' + b.alt.ld[1]; }
      if (b.alt.ld && b.alt.ph) { h += ' and '; }
      if (b.alt.ph) { h += 'from the ' + PHASES[b.alt.ph[0]].name + ' to the ' + PHASES[b.alt.ph[1]].name + ' phase'; }
      h += ' during the birth day, so either could be yours. The results below use noon.</p>';
    } else if (n.noTime) {
      h += '<p class="asx-note">The birth time is unknown, so noon is used. The lunar day and phase stayed the same all day, so these results hold.</p>';
    }
    h += '<h4>Your phase type: ' + P.name + '</h4><div class="asx-read">' + P.txt + '</div>';
    h += '<h4>Your lunar day: ' + b.ld + ', ' + tithiName(b.ld) + '</h4><div class="asx-read asx-k0">' + U.esc(LDAY[b.ld - 1]) + ' Each month the Moon returns to this same distance from the Sun. That moment is your <b>lunar phase return</b>, marked on the Moon Calendar.</div>';
    if (mh) { h += '<h4>Your Moon in the ' + U.ordinal(mh) + ' house</h4><div class="asx-read asx-k3">The natal Moon in the ' + U.ordinal(mh) + ' house places emotional needs and instinctive reactions in the area of ' + HOUSE_MOON[mh] + '. Each month the transiting Moon returns here at your lunar return.</div>'; }
    h += '<div class="asx-row"><button type="button" class="asx-ghost" data-go="cal">Open my Moon Calendar</button><button type="button" class="asx-ghost" data-go="ret">See my returns</button></div>';
    return h;
  }

  /* ---------- month scan: every crossing in the month ---------- */
  function targets() {
    var out = [], i, p;
    for (i = 0; i < 12; i++) { out.push({ kind: 'sign', on: 'm', at: i * 30, n: i }); }
    for (i = 0; i < 30; i++) { out.push({ kind: 'lday', on: 'e', at: i * 12, n: i + 1 }); }
    out.push({ kind: 'q', on: 'e', at: 90, n: 1 }); out.push({ kind: 'q', on: 'e', at: 270, n: 3 });
    if (NAT) {
      out.push({ kind: 'ret', on: 'm', at: NAT.bm.moon.lon });
      out.push({ kind: 'pret', on: 'e', at: NAT.bm.e });
      for (i = 0; i < NAT.chart.points.length; i++) { p = NAT.chart.points[i]; if (p.key !== 'Moon') { out.push({ kind: 'conj', on: 'm', at: p.lon, key: p.key }); } }
      if (NAT.chart.cusps) { for (i = 0; i < 12; i++) { out.push({ kind: 'house', on: 'm', at: NAT.chart.cusps[i], n: i + 1 }); } }
    }
    return out;
  }
  function scanMonth(y, m) {
    var t0 = new Date(y, m, 1).getTime() - DAY, t1 = new Date(y, m + 1, 1).getTime() + DAY, T = targets(), ev = [], t, a, b, i, tg, va, vb, x;
    var prevM = moonLon(t0), prevE = C.norm(prevM - C.lon('Sun', t0)), curM, curE;
    for (t = t0; t < t1; t += STEP) {
      curM = moonLon(t + STEP); curE = C.norm(curM - C.lon('Sun', t + STEP));
      for (i = 0; i < T.length; i++) {
        tg = T[i]; va = tg.on === 'm' ? prevM : prevE; vb = tg.on === 'm' ? curM : curE;
        a = C.diff(va, tg.at); b = C.diff(vb, tg.at);
        if (a < 0 && b >= 0 && b - a < 60) {
          x = crossing(tg.on === 'm' ? moonLon : elong, tg.at, t, t + STEP);
          ev.push({ kind: tg.kind, t: x, n: tg.n, key: tg.key, lon: moonLon(x) });
        }
      }
      prevM = curM; prevE = curE;
    }
    ev.sort(function (p, q) { return p.t - q.t; });
    return ev;
  }
  function evLabel(v) {
    if (v.kind === 'sign') { return 'Moon enters ' + C.SIGNS[v.n]; }
    if (v.kind === 'lday') { return v.n === 1 ? 'New Moon | lunar day 1 begins' : (v.n === 16 ? 'Full Moon | lunar day 16 begins' : 'Lunar day ' + v.n + ' begins'); }
    if (v.kind === 'q') { return v.n === 1 ? 'First Quarter Moon' : 'Last Quarter Moon'; }
    if (v.kind === 'ret') { return 'Your lunar return'; }
    if (v.kind === 'pret') { return 'Your lunar phase return'; }
    if (v.kind === 'conj') { return 'Moon over natal ' + v.key; }
    if (v.kind === 'house') { return 'Moon enters your ' + U.ordinal(v.n) + ' house'; }
    return '';
  }
  function evShown(v) {
    if (v.kind === 'lday') { return v.n === 1 || v.n === 16 || LAYERS.lday; }
    if (v.kind === 'q') { return true; }
    if (v.kind === 'conj') { return LAYERS.conj; }
    return !!LAYERS[v.kind];
  }

  /* ---------- the calendar ---------- */
  function calHTML() {
    var lay = [['ret', 'Lunar returns'], ['pret', 'Phase returns'], ['conj', 'Moon over your planets'], ['house', 'House changes'], ['sign', 'Sign changes'], ['lday', 'Every lunar day'], ['period', 'Period dates']], i, h = '';
    for (i = 0; i < lay.length; i++) { h += '<button type="button" class="asx-ghost" data-layer="' + lay[i][0] + '" aria-pressed="' + (LAYERS[lay[i][0]] ? 'true' : 'false') + '">' + lay[i][1] + '</button>'; }
    return '<div class="pms-nav"><button type="button" class="asx-ghost" data-mon="-1" aria-label="Previous month">Previous</button><h3 id="pms-mtitle" aria-live="polite"></h3><button type="button" class="asx-ghost" data-mon="1" aria-label="Next month">Next</button><button type="button" class="asx-ghost" data-mon="0">Today</button></div>' +
      '<div class="asx-row" role="group" aria-label="Show on the calendar">' + h + '</div>' +
      '<p class="asx-note" id="pms-calnote"></p>' +
      '<div class="pms-cal" id="pms-cal"></div>' +
      '<div class="pms-key"><span><i class="pms-b pms-ret"></i>Lunar return</span><span><i class="pms-b pms-pret"></i>Phase return</span><span><i class="pms-b pms-conj"></i>Moon over a planet</span><span><i class="pms-b pms-house"></i>House change</span><span><i class="pms-b pms-per"></i>Period</span><span><i class="pms-b pms-perx"></i>Expected period</span><span><i class="pms-b pms-ld"></i>Your birth lunar day</span></div>' +
      '<div id="pms-day" class="asx-card" aria-live="polite"></div>' +
      '<p class="asx-note">Days and times follow the time zone of this device. The Moon sign, house and lunar day in each square are for noon.</p>';
  }
  function dayInfo(k) {
    var t = noonOf(k), m = moonLon(t), e = C.norm(m - C.lon('Sun', t));
    return { t: t, m: m, e: e, ld: lunarDay(e), house: (NAT && NAT.chart.cusps) ? C.houseOf(m, NAT.chart.cusps) : null };
  }
  var CYC = null, CYPH = { menstrual: 'Menstrual', follicular: 'Follicular', ovulation: 'Ovulation', luteal: 'Luteal', pms: 'Premenstrual' };
  function readCyc() { try { var c = JSON.parse(window.localStorage.getItem('aia-cycle-cal-v1') || 'null'); CYC = (c && c.days) ? c : null; } catch (e) { CYC = null; } }
  function cycTxt(c) {
    var out = [];
    if (c.s) { out.push('period started'); } else if (c.f && c.f !== 'spot') { out.push(c.f + ' flow'); } else if (c.f === 'spot') { out.push('spotting'); }
    if (c.p && !c.f) { out.push('expected period'); }
    if (c.cd) { out.push((c.e ? 'about ' : '') + 'cycle day ' + c.cd + (CYPH[c.ph] ? ', ' + CYPH[c.ph].toLowerCase() + ' phase' : '')); }
    return out.join(', ');
  }
  function renderCal() {
    readCyc();
    var y = VIEW.y, m = VIEW.m, first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate(), ev = scanMonth(y, m), byDay = {}, i, k, d, info, h = '', cls, list, today = keyOf(new Date()), badges, v, shown;
    $('pms-mtitle').textContent = MONTHS_LONG[m] + ' ' + y;
    $('pms-calnote').textContent = NAT ? 'Personal Moon calendar for ' + (NAT.name || 'your chart') + '. Tap a day for details and to log period dates or notes.' : 'Showing the Moon for everyone. Add birth details above to see your returns, houses and the Moon over your planets.';
    for (i = 0; i < ev.length; i++) { k = keyOf(new Date(ev[i].t)); (byDay[k] = byDay[k] || []).push(ev[i]); }
    VIEW.ev = byDay;
    for (i = 0; i < 7; i++) { h += '<div class="pms-wd" aria-hidden="true">' + WEEK[i] + '</div>'; }
    for (i = 0; i < first.getDay(); i++) { h += '<div class="pms-cell pms-empty" aria-hidden="true"></div>'; }
    for (d = 1; d <= days; d++) {
      k = keyOf(new Date(y, m, d)); info = dayInfo(k); list = byDay[k] || []; badges = ''; shown = [];
      for (i = 0; i < list.length; i++) {
        v = list[i];
        if (v.kind === 'ret' && LAYERS.ret) { badges += '<span class="pms-b pms-ret" title="Lunar return"></span>'; shown.push('lunar return'); }
        if (v.kind === 'pret' && LAYERS.pret) { badges += '<span class="pms-b pms-pret" title="Phase return"></span>'; shown.push('phase return'); }
        if (v.kind === 'conj' && LAYERS.conj) { badges += '<span class="pms-b pms-conj" title="Moon over natal ' + U.esc(v.key) + '"></span>'; shown.push('Moon over ' + v.key); }
        if (v.kind === 'house' && LAYERS.house) { badges += '<span class="pms-b pms-house" title="Enters the ' + U.ordinal(v.n) + ' house"></span>'; shown.push('house ' + v.n); }
        if ((v.kind === 'lday' && (v.n === 1 || v.n === 16)) || v.kind === 'q') { shown.push(evLabel(v)); }
      }
      if (LAYERS.period && (LOG.starts[k] || LOG.days[k])) { badges += '<span class="pms-b pms-per" title="' + (LOG.starts[k] ? 'Period started' : 'Period day') + '"></span>'; shown.push(LOG.starts[k] ? 'period started' : 'period day'); }
      var cy = (CYC && CYC.days[k]) || null;
      if (LAYERS.period && cy && !(LOG.starts[k] || LOG.days[k])) {
        if (cy.f && cy.f !== 'spot') { badges += '<span class="pms-b pms-per" title="' + (cy.s ? 'Period started' : 'Period day') + ' (Adventures in Your Cycle)"></span>'; shown.push(cy.s ? 'period started' : 'period day'); }
        else if (cy.p) { badges += '<span class="pms-b pms-perx" title="Expected period (Adventures in Your Cycle)"></span>'; shown.push('expected period'); }
      }
      if (LOG.notes[k]) { shown.push('note'); }
      cls = 'pms-cell' + (k === today ? ' pms-today' : '') + (k === SELDAY ? ' pms-sel' : '') + (NAT && info.ld === NAT.bm.ld ? ' pms-myld' : '') + ((LOG.starts[k] || (LAYERS.period && cy && cy.s)) ? ' pms-start' : '');
      h += '<button type="button" class="' + cls + '" data-day="' + k + '" aria-label="' + U.esc(niceDay(k) + ', Moon in ' + signName(info.m) + (info.house ? ', ' + U.ordinal(info.house) + ' house' : '') + ', lunar day ' + info.ld + (shown.length ? ', ' + shown.join(', ') : '')) + '">' +
        '<span class="pms-dn">' + d + '</span>' + moonSVG(info.e, 22) +
        '<span class="pms-sg"><span class="asx-g">' + U.signGlyph(C.signOf(info.m)) + '</span> <span class="pms-sn">' + signName(info.m).slice(0, 3) + '</span></span>' +
        '<span class="pms-sm">' + (info.house ? 'H' + info.house + ' | ' : '') + 'LD ' + info.ld + '</span>' +
        (LOG.notes[k] ? '<span class="pms-nt">note</span>' : '') +
        '<span class="pms-bs">' + badges + '</span></button>';
    }
    $('pms-cal').innerHTML = h;
    if (!SELDAY || SELDAY.slice(0, 7) !== y + '-' + U.pad(m + 1)) { SELDAY = (today.slice(0, 7) === y + '-' + U.pad(m + 1)) ? today : keyOf(first); }
    renderDay(SELDAY);
  }
  function renderDay(k) {
    SELDAY = k;
    var cells = ROOT.querySelectorAll('.pms-cell'), i, info = dayInfo(k), list = (VIEW.ev && VIEW.ev[k]) || [], h = '', v, P = PHASES[phaseOf(info.e)];
    for (i = 0; i < cells.length; i++) { cells[i].className = cells[i].className.replace(/ ?pms-sel/g, '') + (cells[i].getAttribute('data-day') === k ? ' pms-sel' : ''); }
    h += '<div class="pms-dayhead">' + moonSVG(info.e, 48) + '<div><h3>' + niceDay(k) + '</h3><p class="asx-note">At noon the Moon is at ' + U.posHTML(info.m) + (info.house ? ' in your ' + U.ordinal(info.house) + ' house' : '') + ' | ' + skyName(info.e) + ', ' + Math.round(illum(info.e) * 100) + '% lit (Rudhyar\'s ' + P.name + ' phase) | lunar day ' + info.ld + ', ' + tithiName(info.ld) + '</p></div></div>';
    var rows = '';
    for (i = 0; i < list.length; i++) { v = list[i]; if (evShown(v) || v.kind === 'ret' || v.kind === 'pret') { rows += '<li><b>' + clock(v.t) + '</b> ' + U.esc(evLabel(v)) + (v.kind === 'conj' || v.kind === 'ret' ? ' (' + C.pos(v.lon) + ')' : '') + '</li>'; } }
    if (rows) { h += '<h4>Today in the calendar</h4><ul>' + rows + '</ul>'; }
    h += '<div class="asx-read asx-k0"><b>Lunar day ' + info.ld + ':</b> ' + U.esc(LDAY[info.ld - 1]) + '</div>';
    if (info.house) { h += '<div class="asx-read asx-k3"><b>Moon in your ' + U.ordinal(info.house) + ' house:</b> feelings and daily attention turn toward ' + HOUSE_MOON[info.house] + '.</div>'; }
    for (i = 0; i < list.length; i++) {
      v = list[i];
      if (v.kind === 'ret') { h += '<div class="asx-read"><b>Lunar return:</b> the Moon is back at its birth degree. Astrologers read the lunar return as the start of your personal emotional month, and a chart cast for this moment describes the month ahead.</div>'; }
      if (v.kind === 'pret') { h += '<div class="asx-read"><b>Lunar phase return:</b> the Sun and Moon are the same distance apart as when you were born, ' + Math.round(NAT.bm.e) + '\u00B0. This is your personal point in the monthly cycle of light.</div>'; }
      if (v.kind === 'conj' && U.P[v.key]) { h += '<div class="asx-read asx-k3"><b>Moon over natal ' + U.esc(v.key) + ':</b> a brief emotional emphasis on ' + U.P[v.key].theme + '.</div>'; }
    }
    var cy = CYC && CYC.days[k];
    if (cy) { h += '<div class="asx-read asx-k3"><b>Your cycle:</b> ' + U.esc(cycTxt(cy)) + '. <a href="/adventures-in-your-cycle">Open Adventures in Your Cycle</a> to log symptoms and see your patterns on your chart.</div>'; }
    else if (!CYC) { h += '<p class="asx-note">Tracking your cycle? Days you log in <a href="/adventures-in-your-cycle">Adventures in Your Cycle</a> show on this calendar too.</p>'; }
    h += '<h4>Your research log</h4><div class="asx-row">' +
      '<button type="button" class="asx-ghost" data-log="start" aria-pressed="' + (LOG.starts[k] ? 'true' : 'false') + '">Period started</button>' +
      '<button type="button" class="asx-ghost" data-log="day" aria-pressed="' + (LOG.days[k] ? 'true' : 'false') + '">Period day</button></div>' +
      '<label for="pms-note">Note for this day</label><textarea id="pms-note" rows="3" placeholder="Mood, sleep, dreams, energy, events">' + U.esc(LOG.notes[k] || '') + '</textarea>' +
      '<div class="asx-row"><button type="button" class="asx-mini" data-log="note">Save note</button><span class="asx-note" id="pms-saved" aria-live="polite"></span></div>';
    $('pms-day').innerHTML = h;
  }

  /* ---------- returns ---------- */
  function retHTML() {
    if (!NAT) { return '<div class="asx-card"><p>Enter your birth details above to list your lunar returns and lunar phase returns.</p></div>'; }
    var now = Date.now(), t = now, out = [], i, x, a, b, lr = [], pr = [], fm, h = '';
    /* scan thirteen months in two-hour steps for the two kinds of return */
    var pm = moonLon(t), pe = elong(t), cm, ce;
    for (i = 0; i < 13 * 30 * 12 && (lr.length < 13 || pr.length < 13); i++) {
      cm = moonLon(t + STEP); ce = C.norm(cm - C.lon('Sun', t + STEP));
      a = C.diff(pm, NAT.bm.moon.lon); b = C.diff(cm, NAT.bm.moon.lon);
      if (a < 0 && b >= 0 && lr.length < 13) { x = crossing(moonLon, NAT.bm.moon.lon, t, t + STEP); lr.push(x); }
      a = C.diff(pe, NAT.bm.e); b = C.diff(ce, NAT.bm.e);
      if (a < 0 && b >= 0 && pr.length < 13) { x = crossing(elong, NAT.bm.e, t, t + STEP); pr.push(x); }
      pm = cm; pe = ce; t += STEP;
    }
    h += '<div class="asx-two pms-two"><div><h3>Lunar returns</h3><p class="asx-note">The Moon returns to ' + C.pos(NAT.bm.moon.lon) + ' about every 27.3 days.</p><div class="asx-scroll"><table class="asx-table"><thead><tr><th>Date</th><th>Moon phase that month</th></tr></thead><tbody>';
    for (i = 0; i < lr.length; i++) { fm = elong(lr[i]); h += '<tr><td><b>' + U.fmtDay(lr[i] - new Date(lr[i]).getTimezoneOffset() * 60000) + '</b><small>' + clock(lr[i]) + ' your time</small></td><td>' + moonSVG(fm, 18) + ' ' + PHASES[phaseOf(fm)].name + '<small>lunar day ' + lunarDay(fm) + '</small></td></tr>'; }
    h += '</tbody></table></div></div><div><h3>Lunar phase returns</h3><p class="asx-note">The Moon returns to ' + Math.round(NAT.bm.e) + '\u00B0 from the Sun, your birth phase, about every 29.5 days.</p><div class="asx-scroll"><table class="asx-table"><thead><tr><th>Date</th><th>Moon sign</th></tr></thead><tbody>';
    for (i = 0; i < pr.length; i++) { h += '<tr><td><b>' + U.fmtDay(pr[i] - new Date(pr[i]).getTimezoneOffset() * 60000) + '</b><small>' + clock(pr[i]) + ' your time</small></td><td>' + signHTML(moonLon(pr[i])) + (NAT.chart.cusps ? '<small>' + U.ordinal(C.houseOf(moonLon(pr[i]), NAT.chart.cusps)) + ' house</small>' : '') + '</td></tr>'; }
    h += '</tbody></table></div></div></div>';
    h += '<p class="asx-note">A full lunar return chart, with its Ascendant and houses for where you are, can be cast on the <a href="/chart-calculation-station">Chart Calculation Station</a>.</p>';
    return h;
  }

  /* ---------- research ---------- */
  function researchRows() {
    var ks = startKeys(), rows = [], i, k, t, m, e, prev = null, r;
    for (i = 0; i < ks.length; i++) {
      k = ks[i]; t = noonOf(k); m = moonLon(t); e = C.norm(m - C.lon('Sun', t));
      r = { k: k, m: m, e: e, ld: lunarDay(e), ph: phaseOf(e), len: prev ? Math.round((t - noonOf(prev)) / DAY) : null };
      if (NAT) {
        r.fromP = C.diff(e, NAT.bm.e) / 12.19;
        r.fromR = C.diff(m, NAT.bm.moon.lon) / 13.18;
        r.house = NAT.chart.cusps ? C.houseOf(m, NAT.chart.cusps) : null;
      }
      rows.push(r); prev = k;
    }
    return rows;
  }
  function signedDays(x) { var v = Math.round(x); return v === 0 ? 'same day' : (v > 0 ? v + ' day' + (v === 1 ? '' : 's') + ' after' : (-v) + ' day' + (v === -1 ? '' : 's') + ' before'); }
  function renderResearch() {
    var rows = researchRows(), h = '', i, r, lens = [], sum = 0, byPh = [0, 0, 0, 0, 0, 0, 0, 0], nearP = 0, nearR = 0, best = 0, notes = 0, k;
    for (k in LOG.notes) { if (LOG.notes.hasOwnProperty(k) && LOG.notes[k]) { notes++; } }
    if (!rows.length) {
      $('pms-res').innerHTML = '<div class="asx-card"><p>No period start dates logged yet. Open the <b>Moon Calendar</b>, tap a day and choose <b>Period started</b>. As dates build up, this page compares each start with the Moon phase, the lunar day, your lunar phase return and your lunar return.</p>' + (notes ? '<p class="asx-note">' + notes + ' day note' + (notes === 1 ? '' : 's') + ' saved so far.</p>' : '') + '</div>';
      return;
    }
    for (i = 0; i < rows.length; i++) {
      r = rows[i]; byPh[r.ph]++;
      if (r.len !== null && r.len >= 15 && r.len <= 60) { lens.push(r.len); sum += r.len; }
      if (NAT && Math.abs(r.fromP) <= 2) { nearP++; }
      if (NAT && Math.abs(r.fromR) <= 2) { nearR++; }
    }
    for (i = 1; i < 8; i++) { if (byPh[i] > byPh[best]) { best = i; } }
    h += '<div class="asx-grid">';
    h += '<div class="asx-stat"><b>Starts logged</b><span>' + rows.length + '</span><small>' + rows[0].k + ' to ' + rows[rows.length - 1].k + '</small></div>';
    h += '<div class="asx-stat"><b>Average cycle</b><span>' + (lens.length ? round1(sum / lens.length) + ' days' : 'Needs two starts') + '</span><small>The Moon\'s phase cycle is 29.5 days' + (lens.length ? ' | ' + lens.length + ' cycle' + (lens.length === 1 ? '' : 's') + ' measured' : '') + '</small></div>';
    h += '<div class="asx-stat"><b>Most common phase</b><span>' + PHASES[best].name + '</span><small>' + byPh[best] + ' of ' + rows.length + ' starts</small></div>';
    if (NAT) { h += '<div class="asx-stat"><b>Near your returns</b><span>' + nearP + ' phase | ' + nearR + ' lunar</span><small>Starts within 2 days of a lunar phase return or a lunar return</small></div>'; }
    h += '</div>';
    h += '<h4>Starts by Moon phase</h4><div class="pms-bars">';
    for (i = 0; i < 8; i++) { h += '<div class="pms-bar"><span class="pms-bl">' + PHASES[i].name + '</span><span class="pms-bt"><i style="width:' + Math.round(byPh[i] / rows.length * 100) + '%"></i></span><span class="pms-bn">' + byPh[i] + '</span></div>'; }
    h += '</div>';
    h += '<h4>Every start</h4><div class="asx-scroll asx-tall"><table class="asx-table"><thead><tr><th>Start</th><th>Moon</th><th>Phase type and lunar day</th>' + (NAT ? '<th>Phase return</th><th>Lunar return</th>' : '') + '<th>Cycle</th><th>Note</th></tr></thead><tbody>';
    for (i = rows.length - 1; i >= 0; i--) {
      r = rows[i];
      h += '<tr><td><b>' + niceDay(r.k) + '</b></td><td>' + signHTML(r.m) + (r.house ? '<small>' + U.ordinal(r.house) + ' house</small>' : '') + '</td><td>' + moonSVG(r.e, 16) + ' ' + PHASES[r.ph].name + '<small>lunar day ' + r.ld + '</small></td>' +
        (NAT ? '<td>' + signedDays(r.fromP) + '</td><td>' + signedDays(r.fromR) + '</td>' : '') +
        '<td>' + (r.len !== null ? r.len + ' days' : 'first') + '</td><td>' + U.esc(LOG.notes[r.k] || '') + '</td></tr>';
    }
    h += '</tbody></table></div>';
    h += '<p class="asx-note">Distances from the returns are approximate to within about half a day, measured from noon on the start date. ' + (NAT ? '' : 'Add birth details above to compare starts with your own returns and houses. ') + 'This is a personal astrology research log, not a medical, fertility or contraception tool.</p>';
    h += '<div class="asx-row"><button type="button" class="asx-ghost" data-act="csv">Download my log (CSV)</button><button type="button" class="asx-ghost" data-act="clear">Clear my log</button><span class="asx-note" id="pms-clr" aria-live="polite"></span></div>';
    $('pms-res').innerHTML = h;
  }
  function csv() {
    var rows = researchRows(), lines = ['start_date,moon_sign,moon_degree,natal_house,moon_phase,lunar_day,days_from_phase_return,days_from_lunar_return,cycle_days,note'], i, r, all = {}, k, out;
    for (i = 0; i < rows.length; i++) {
      r = rows[i];
      lines.push([r.k, signName(r.m), round1(C.degIn(r.m)), r.house || '', PHASES[r.ph].name, r.ld, NAT ? round1(r.fromP) : '', NAT ? round1(r.fromR) : '', r.len === null ? '' : r.len, '"' + String(LOG.notes[r.k] || '').replace(/"/g, '""') + '"'].join(','));
    }
    lines.push(''); lines.push('date,period_day,note');
    for (k in LOG.days) { if (LOG.days.hasOwnProperty(k) && LOG.days[k]) { all[k] = 1; } }
    for (k in LOG.notes) { if (LOG.notes.hasOwnProperty(k) && LOG.notes[k]) { all[k] = 1; } }
    out = []; for (k in all) { if (all.hasOwnProperty(k)) { out.push(k); } } out.sort();
    for (i = 0; i < out.length; i++) { lines.push(out[i] + ',' + (LOG.days[out[i]] ? 'yes' : '') + ',"' + String(LOG.notes[out[i]] || '').replace(/"/g, '""') + '"'); }
    try {
      var blob = new Blob([lines.join('\n')], { type: 'text/csv' }), a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'moon-research-log.csv'; document.body.appendChild(a); a.click();
      setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(a.href); }, 1500);
    } catch (e) { $('pms-clr').textContent = 'Download is not available in this browser.'; }
  }

  /* ---------- learn ---------- */
  function learnHTML() {
    var i, h = '<div class="asx-card"><h3>How the personal Moon works</h3>';
    h += '<details open><summary>Lunar days</summary><p>The Moon gains about 12 degrees on the Sun each day. Dividing its 360 degree lead into thirty parts of 12 degrees gives the thirty lunar days, called tithis in Vedic astrology. Lunar day 1 begins at the exact New Moon and lunar day 16 at the exact Full Moon. Because the Moon\'s speed varies, a lunar day lasts anywhere from about 19 to 26 hours and does not line up with calendar days. Some Western and Slavic Moon calendars count lunar days from moonrise instead, so their numbers can differ by one.</p></details>';
    h += '<details><summary>The eight phase types</summary><p>Dane Rudhyar described eight lunation types by the Moon\'s distance ahead of the Sun at birth, each 45 degrees wide. The phase you were born in describes how you tend to approach growth, beginnings and completion.</p><ul>';
    for (i = 0; i < 8; i++) { h += '<li><b>' + PHASES[i].name + '</b> (' + PHASES[i].range + '): ' + PHASES[i].key.toLowerCase() + '</li>'; }
    h += '</ul></details>';
    h += '<details><summary>Lunar return and lunar phase return</summary><p>The <b>lunar return</b> is the moment the Moon comes back to its exact birth degree, about every 27.3 days (the sidereal month). The <b>lunar phase return</b> is the moment the Sun and Moon return to the angle they formed at birth, about every 29.5 days (the synodic month). Because these two months have different lengths, the two returns drift apart and come back together over the year.</p></details>';
    h += '<details><summary>The Moon through your houses</summary><p>With a birth time, the transiting Moon can be followed through the twelve houses of the birth chart. It spends about two to three days in each house, and the area of life that house describes tends to draw your daily attention and feelings while it is there. When it crosses a natal planet, that planet\'s themes are briefly highlighted.</p></details>';
    h += '<details><summary>Research with the calendar</summary><p>The calendar keeps a private log of period start dates, period days and daily notes. The Research tab compares each start with the Moon phase, lunar day, sign and house, and with your returns. In the 1950s and 1960s the Czech physician Eugen Jonas proposed a link between the lunar phase return and fertility. Research on it has been mixed, and nothing here is a medical, fertility or contraception tool. The log is for observing your own patterns.</p><p>Your log stays in this browser on this device. It is not sent to Adventures In Astrology or anyone else, and it does not sync to My Charts. Download it from the Research tab to keep a copy.</p></details>';
    h += '</div>';
    return h;
  }

  /* ---------- styles ---------- */
  var EXTRA = [
    '%R .asx-stat span span{display:inline !important;font-size:inherit}',
    '%R .pms-hero{display:flex;gap:18px;align-items:center;margin:0 0 12px}',
    '%R .pms-kicker{font-family:Cinzel,Georgia,serif !important;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#0E6058 !important;margin:0}',
    '%R .pms-big{font-family:Cinzel,Georgia,serif !important;font-size:23px;line-height:1.25;color:#16302A !important;margin:2px 0 4px}',
    '%R .pms-moon{display:inline-block;vertical-align:middle;flex:0 0 auto}',
    '%R .pms-nav{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 6px}',
    '%R .pms-nav h3{margin:0 8px;min-width:180px;text-align:center}',
    '%R .pms-cal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;margin:8px 0}',
    '%R .pms-wd{font-family:Cinzel,Georgia,serif !important;font-size:12px;letter-spacing:.06em;color:#0E6058 !important;text-align:center;padding:2px 0}',
    '%R .pms-cell{position:relative;display:flex;flex-direction:column;align-items:center;gap:1px;min-height:104px;padding:5px 3px 6px;background:#FFFDF8 !important;border:1px solid #D9CFBB;border-radius:7px;cursor:pointer;font-family:"EB Garamond",Georgia,serif !important;color:#16302A !important;text-align:center;line-height:1.15}',
    '%R .pms-cell:hover{border-color:#0E6058}',
    '%R .pms-empty{background:transparent !important;border:0;cursor:default}',
    '%R .pms-myld{background:#ECE7F3 !important}',
    '%R .pms-start{box-shadow:inset 0 0 0 2px #8A3B4A}',
    '%R .pms-today{border:2px solid #0E6058}',
    '%R .pms-sel{outline:3px solid #4E3F7A;outline-offset:1px}',
    '%R .pms-dn{font-family:Cinzel,Georgia,serif !important;font-size:14px;font-weight:600;align-self:flex-start;margin-left:3px}',
    '%R .pms-sg{font-size:14px;white-space:nowrap}',
    '%R .pms-sm{font-size:12.5px;color:#33473F !important;white-space:nowrap}',
    '%R .pms-nt{font-size:11.5px;color:#4E3F7A !important;font-style:italic}',
    '%R .pms-bs{display:flex;flex-wrap:wrap;justify-content:center;gap:3px;margin-top:2px}',
    '%R .pms-b{display:inline-block;width:10px;height:10px;border-radius:50%}',
    '%R .pms-ret{background:#0E6058}%R .pms-pret{background:#4E3F7A}%R .pms-conj{background:#7A5B1E}%R .pms-house{background:#A99C80;border-radius:2px}%R .pms-per{background:#8A3B4A}%R .pms-perx{background:transparent;border:2px solid #8A3B4A;box-sizing:border-box}%R .pms-ld{background:#ECE7F3;border:1px solid #4E3F7A;border-radius:2px}',
    '%R .pms-key{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:14.5px;color:#33473F !important;margin:6px 0 14px}',
    '%R .pms-key i{margin-right:5px;vertical-align:-1px}',
    '%R .pms-dayhead{display:flex;gap:12px;align-items:center;margin:0 0 6px}',
    '%R .pms-dayhead h3{margin:0}',
    '%R textarea{width:100%;font-family:"EB Garamond",Georgia,serif !important;font-size:16px;color:#16302A !important;background:#FFFDF8 !important;border:1px solid #A99C80;border-radius:6px;padding:8px 9px;margin:0}',
    '%R .pms-bars{margin:4px 0 10px}',
    '%R .pms-bar{display:grid;grid-template-columns:130px 1fr 32px;gap:8px;align-items:center;margin:0 0 5px;font-size:15.5px}',
    '%R .pms-bt{background:#E9E2D0;border-radius:4px;height:14px;overflow:hidden;display:block}',
    '%R .pms-bt i{display:block;height:100%;background:#4E3F7A}',
    '%R .pms-bn{text-align:right}',
    '%R .pms-two{grid-template-columns:1fr 1fr}',
    '@media (max-width:780px){%R .pms-cell{min-height:78px;padding:4px 1px}%R .pms-sn,%R .pms-sm{display:none}%R .pms-sg{font-size:15px}%R .pms-two{grid-template-columns:1fr}%R .pms-hero{align-items:flex-start}%R .pms-big{font-size:20px}%R .pms-nav h3{min-width:0;flex:1 1 100%;order:-1;text-align:left;margin:0}}'
  ].join('\n');

  /* ---------- run ---------- */
  function show() {
    BF.get(function (r) {
      if (!r || r.err || !r.chart) { return; }
      NAT = { chart: r.chart, name: r.name, bm: null };
      NAT.bm = birthMoon(r.chart);
      $('pms-who').innerHTML = U.whoLine(r);
      $('pms-birth').innerHTML = birthHTML();
      $('pms-ret').innerHTML = retHTML();
      renderCal(); renderResearch();
      showTab('birth');
    });
  }
  function build() {
    ROOT = $('aia-personal-moon');
    if (!ROOT) { return false; }
    if (ROOT.getAttribute('data-ready')) { return true; }
    loadAE();
    if (!window.Astronomy || !window.AIASKYCORE || !window.AIASKYUI) { if (!ROOT.innerHTML) { ROOT.innerHTML = '<p style="font-family:Georgia,serif;padding:20px">Loading your Moon...</p>'; } return false; }
    C = window.AIASKYCORE(window.Astronomy); U = window.AIASKYUI(C);
    ROOT.setAttribute('data-ready', '1');
    LOG = loadLog();
    U.addStyle('#aia-personal-moon', 'pms-style');
    if (!$('pms-style2')) { var st = document.createElement('style'); st.id = 'pms-style2'; st.textContent = EXTRA.replace(/%R/g, '#aia-personal-moon'); document.head.appendChild(st); }
    var now = new Date(); VIEW = { y: now.getFullYear(), m: now.getMonth(), ev: {} };
    ROOT.innerHTML = '<h2 class="asx-title">Your Personal Moon</h2><p class="asx-sub">The lunar day and Moon phase you were born under, a Moon calendar for your own chart, your lunar returns and phase returns, and a private log for tracking your cycle and notes against the Moon.</p>' +
      '<div class="asx-card"><h3>Your birth details</h3>' + U.birthFormHTML('pmsb') +
      '<div class="asx-row"><button type="button" class="asx-btn" id="pms-go">Show my Moon</button><button type="button" class="asx-ghost" id="pms-pass" hidden>Use my Passport</button></div><div id="pms-who"></div></div>' +
      '<div class="asx-tabs" role="tablist"><button type="button" class="asx-tab" role="tab" data-tab="birth" aria-selected="true">Your Birth Moon</button><button type="button" class="asx-tab" role="tab" data-tab="cal" aria-selected="false">Moon Calendar</button><button type="button" class="asx-tab" role="tab" data-tab="ret" aria-selected="false">Returns</button><button type="button" class="asx-tab" role="tab" data-tab="res" aria-selected="false">Research</button><button type="button" class="asx-tab" role="tab" data-tab="learn" aria-selected="false">Learn</button></div>' +
      '<div class="asx-panel asx-on" data-panel="birth" id="pms-birth"></div><div class="asx-panel" data-panel="cal">' + calHTML() + '</div><div class="asx-panel" data-panel="ret" id="pms-ret"></div><div class="asx-panel" data-panel="res" id="pms-res"></div><div class="asx-panel" data-panel="learn">' + learnHTML() + '</div>';
    showTab = U.tabs(ROOT, function (id) { if (id === 'res') { renderResearch(); } });
    BF = U.birthForm('pmsb');
    if (BF.hasPassport()) { $('pms-pass').hidden = false; }
    $('pms-pass').onclick = function () { BF.usePassport(show); };
    $('pms-go').onclick = show;
    $('pms-birth').innerHTML = birthHTML(); $('pms-ret').innerHTML = retHTML();
    renderCal(); renderResearch();
    ROOT.addEventListener('click', function (ev) {
      var t = ev.target && ev.target.closest ? ev.target.closest('[data-day],[data-mon],[data-layer],[data-log],[data-go],[data-act]') : null, a, k;
      if (!t || !ROOT.contains(t)) { return; }
      if (t.getAttribute('data-day')) { renderDay(t.getAttribute('data-day')); return; }
      if (t.getAttribute('data-go')) { showTab(t.getAttribute('data-go')); return; }
      if (t.getAttribute('data-mon') !== null) {
        a = +t.getAttribute('data-mon');
        if (a === 0) { now = new Date(); VIEW.y = now.getFullYear(); VIEW.m = now.getMonth(); SELDAY = null; }
        else { VIEW.m += a; if (VIEW.m < 0) { VIEW.m = 11; VIEW.y--; } if (VIEW.m > 11) { VIEW.m = 0; VIEW.y++; } }
        renderCal(); return;
      }
      if (t.getAttribute('data-layer')) { a = t.getAttribute('data-layer'); LAYERS[a] = !LAYERS[a]; t.setAttribute('aria-pressed', LAYERS[a] ? 'true' : 'false'); renderCal(); return; }
      if (t.getAttribute('data-log')) {
        a = t.getAttribute('data-log'); k = SELDAY;
        if (a === 'start') { if (LOG.starts[k]) { delete LOG.starts[k]; } else { LOG.starts[k] = 1; LOG.days[k] = 1; } }
        if (a === 'day') { if (LOG.days[k]) { delete LOG.days[k]; delete LOG.starts[k]; } else { LOG.days[k] = 1; } }
        if (a === 'note') { var v = U.trim($('pms-note').value); if (v) { LOG.notes[k] = v.slice(0, 2000); } else { delete LOG.notes[k]; } }
        var ok = saveLog();
        renderCal(); renderDay(k);
        if (a === 'note') { $('pms-saved').textContent = ok ? 'Saved on this device.' : 'This browser would not save the note. Private browsing can block saving.'; }
        return;
      }
      if (t.getAttribute('data-act') === 'csv') { csv(); return; }
      if (t.getAttribute('data-act') === 'clear') {
        if (t.getAttribute('data-sure')) { LOG = { starts: {}, days: {}, notes: {} }; saveLog(); renderResearch(); renderCal(); return; }
        t.setAttribute('data-sure', '1'); t.textContent = 'Tap again to erase every date and note'; $('pms-clr').textContent = 'This cannot be undone. Download your log first if you want a copy.';
      }
    });
    return true;
  }
  var tries = 0;
  function boot() { tries++; var ok = false; try { ok = build(); } catch (e) { if (window.console) { console.log('Personal Moon: ' + e.message); } } if (ok) { return; } if (tries < 160) { setTimeout(boot, 250); } }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', boot); } else { boot(); }
  window.addEventListener('mercury:load', function () { tries = 0; boot(); });
})();
