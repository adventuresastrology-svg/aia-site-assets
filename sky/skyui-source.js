/* AIA sky UI | skyui 1.0 | Shared interface pieces for Eclipse Station and Activation Station: styles, birth form with city search and My Sky Passport, the impact wheel and the reading text. ES5. Exposes AIASKYUI(C) -> api */
if (!window.AIASKYUI) {
  window.AIASKYUI = function (C) {
    var D2R = Math.PI / 180;
    var GEO = 'https://geocoding-api.open-meteo.com/v1/search?count=8&language=en&format=json&name=';
    var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var VS = '\uFE0E';
    var SIGN_GLYPH = ['\u2648', '\u2649', '\u264A', '\u264B', '\u264C', '\u264D', '\u264E', '\u264F', '\u2650', '\u2651', '\u2652', '\u2653'];
    var P = {
      'Sun': { g: '\u2609', theme: 'identity, vitality and life direction' },
      'Moon': { g: '\u263D', theme: 'emotional needs, home and daily rhythms' },
      'Mercury': { g: '\u263F', theme: 'thinking, communication and decisions' },
      'Venus': { g: '\u2640', theme: 'relationships, values and money' },
      'Mars': { g: '\u2642', theme: 'drive, conflict and physical energy' },
      'Jupiter': { g: '\u2643', theme: 'growth, opportunity and belief' },
      'Saturn': { g: '\u2644', theme: 'responsibility, structure and long-term commitments' },
      'Uranus': { g: '\u2645', theme: 'independence, change and sudden developments' },
      'Neptune': { g: '\u2646', theme: 'ideals, imagination and uncertainty' },
      'Pluto': { g: '\u2647', theme: 'power, deep change and what is being transformed' },
      'North Node': { g: '\u260A', theme: 'direction of growth and significant connections' },
      'Chiron': { g: '\u26B7', theme: 'a sensitive area and the skill that grows from it' },
      'Ascendant': { g: 'AC', theme: 'the body, appearance and personal approach to life' },
      'Midheaven': { g: 'MC', theme: 'career, reputation and public role' }
    };
    var HOUSE = ['', 'self, body and personal approach', 'income, possessions and self-worth', 'communication, siblings and learning', 'home, family and roots', 'creativity, romance and children', 'work, health and daily routines', 'partnership and one-to-one relationships', 'shared resources, intimacy and major change', 'travel, higher learning and beliefs', 'career, reputation and public role', 'friends, groups and long-term hopes', 'rest, retreat and what stays private'];
    var ASPECT_TXT = {
      0: 'A conjunction is the most direct contact: the event lands on this point and its themes move to the front.',
      180: 'An opposition brings these themes forward through other people, outside events or a pull between two areas of life.',
      90: 'A square creates friction that asks for a decision or an action.',
      120: 'A trine supports this point with ease. The opening is there, and it helps to use it on purpose.',
      60: 'A sextile offers an opportunity that responds to effort.',
      30: 'A semisextile is a minor aspect that asks for a small adjustment.',
      150: 'A quincunx links areas that have little in common, so it calls for adjustment.'
    };
    var ASPECT_VERB = { 0: 'conjunct', 180: 'opposite', 90: 'square', 120: 'trine', 60: 'sextile', 30: 'semisextile', 150: 'quincunx' };
    var ASPECT_COL = { 0: '#4E3F7A', 180: '#4E3F7A', 90: '#7A2A2A', 120: '#0E6058', 60: '#0E6058', 30: '#7A5B1E', 150: '#7A5B1E' };
    var ASPECT_GROUP = { 0: 'Strongest', 180: 'Strongest', 90: 'Challenging', 120: 'Supportive', 60: 'Supportive', 30: 'Minor', 150: 'Minor' };
    var TYPE_TXT = {
      S: { total: 'Total Solar Eclipse', annular: 'Annular Solar Eclipse', partial: 'Partial Solar Eclipse', hybrid: 'Hybrid Solar Eclipse' },
      L: { total: 'Total Lunar Eclipse', partial: 'Partial Lunar Eclipse', penumbral: 'Penumbral Lunar Eclipse' }
    };

    function $(id) { return document.getElementById(id); }
    function esc(s) { return String(s === null || s === undefined ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
    function trim(s) { return String(s || '').replace(/^\s+|\s+$/g, ''); }
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function fmtDay(ms) { var d = new Date(ms); return MONTHS[d.getUTCMonth()] + ' ' + d.getUTCDate() + ', ' + d.getUTCFullYear(); }
    function fmtUT(ms) { var d = new Date(ms); return pad(d.getUTCHours()) + ':' + pad(d.getUTCMinutes()) + ' UT'; }
    function fmtLocal(ms) {
      var d = new Date(ms), h = d.getHours(), ap = h < 12 ? 'AM' : 'PM', h12 = h % 12 === 0 ? 12 : h % 12;
      var same = d.getDate() === d.getUTCDate();
      return (same ? '' : MONTHS[d.getMonth()] + ' ' + d.getDate() + ', ') + h12 + ':' + pad(d.getMinutes()) + ' ' + ap + ' your time';
    }
    function glyph(key) { var p = P[key]; if (!p) { return ''; } return p.g.length === 1 ? p.g + VS : p.g; }
    function signGlyph(i) { return SIGN_GLYPH[i] + VS; }
    function posHTML(l) { return C.dms(C.degIn(l)) + ' <span class="asx-g" aria-hidden="true">' + signGlyph(C.signOf(l)) + '</span> ' + C.SIGNS[C.signOf(l)]; }
    function strength(o) { return o <= 1 ? 'Exact' : (o <= 3 ? 'Close' : 'Wide'); }
    function ordinal(n) { var s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }

    /* ---------- event wording ---------- */
    function evTitle(ev) {
      if (ev.kind === 'S' || ev.kind === 'L') { return TYPE_TXT[ev.kind][ev.type] || 'Eclipse'; }
      if (ev.kind === 'N') { return ev.eclipse ? evTitle(ev.eclipse) + ' (New Moon)' : 'New Moon'; }
      if (ev.kind === 'F') { return ev.eclipse ? evTitle(ev.eclipse) + ' (Full Moon)' : 'Full Moon'; }
      if (ev.kind === 'R') { return ev.body + ' retrograde'; }
      if (ev.kind === 'C') { return ev.a + ' conjunct ' + ev.b; }
      return ev.title || 'Chosen degree';
    }
    function evWhere(ev) {
      if (ev.kind === 'R') { return C.pos(ev.lonR) + ' back to ' + C.pos(ev.lonD); }
      return C.pos(ev.lon);
    }
    function evWhen(ev) {
      if (ev.kind === 'R') { return fmtDay(ev.tR) + ' to ' + fmtDay(ev.tD); }
      if (ev.kind === 'X') { return ''; }
      return fmtDay(ev.t) + ', ' + fmtUT(ev.t);
    }
    function evMeaning(ev) {
      var k = ev.kind, e = ev;
      if ((k === 'N' || k === 'F') && ev.eclipse) { e = ev.eclipse; k = e.kind; }
      if (k === 'N') { return 'A New Moon marks a beginning. Its themes develop over the following month.'; }
      if (k === 'F') { return 'A Full Moon marks a culmination, when something becomes visible or reaches completion.'; }
      if (k === 'S') { return 'A solar eclipse is a New Moon close to the lunar nodes. Astrologers read it as a stronger beginning or change of direction whose themes unfold over about six months.'; }
      if (k === 'L') { return 'A lunar eclipse is a Full Moon close to the lunar nodes. Astrologers read it as a stronger culmination or turning point whose themes unfold over about six months.'; }
      if (k === 'R') { return 'While ' + e.body + ' is retrograde it travels back over degrees it has already crossed, so matters of ' + P[e.body].theme + ' are reviewed and revised. Each degree in the range is crossed three times: direct, retrograde and direct again.'; }
      if (k === 'C') { return e.a + ' and ' + e.b + ' meet at one degree and begin a new cycle together, combining ' + P[e.a].theme + ' with ' + P[e.b].theme + '.'; }
      return 'Any degree can be tested: the chart shows every degree that forms an aspect to it.';
    }
    function hitReading(ev, h) {
      var p = h.point, s = '<b>' + esc(evTitle(ev)) + ' ' + ASPECT_VERB[h.aspect] + ' natal ' + esc(p.key) + '</b> (' + C.pos(p.lon) + (p.house ? ', ' + ordinal(p.house) + ' house' : '') + '). ';
      s += 'Natal ' + esc(p.key) + ' describes ' + P[p.key].theme + '. ' + ASPECT_TXT[h.aspect];
      if (ev.kind === 'R') {
        s += h.passes === 1 ? ' This point sits within one degree of the station degree, where ' + ev.body + ' slows to a stop and its themes are concentrated, so the contact is made once and held for longer.' : ' ' + ev.body + ' makes this aspect three times across the retrograde period.';
        if (h.station && h.passes !== 1) { s += ' It is also within one degree of the station ' + (h.station === 'R' ? 'retrograde' : 'direct') + ' degree, which adds emphasis.'; }
      }
      if (p.approx) { s += ' The birth time is unknown, so the natal Moon could be several degrees from this position.'; }
      return s;
    }

    /* ---------- styles ---------- */
    var CSS_SRC = [
      '%R{font-family:"EB Garamond",Georgia,serif !important;color:#16302A !important;background:#F4EFE4 !important;border:1px solid #D9CFBB;border-radius:12px;padding:22px 22px 26px;max-width:1180px;margin:0 auto;box-sizing:border-box;font-size:17px;line-height:1.5;text-align:left}',
      '%R *{box-sizing:border-box}',
      '%R [hidden]{display:none !important}',
      '%R .asx-title{font-family:Cinzel,Georgia,serif !important;font-size:30px;line-height:1.15;letter-spacing:.03em;color:#16302A !important;margin:0 0 6px;font-weight:600}',
      '%R .asx-sub{font-size:18px;color:#33473F !important;margin:0 0 16px;max-width:60em}',
      '%R h3{font-family:Cinzel,Georgia,serif !important;font-size:19px;letter-spacing:.03em;color:#16302A !important;margin:0 0 8px;font-weight:600}',
      '%R h4{font-family:Cinzel,Georgia,serif !important;font-size:15px;letter-spacing:.05em;color:#0E6058 !important;margin:16px 0 6px;font-weight:600;text-transform:uppercase}',
      '%R p{font-family:"EB Garamond",Georgia,serif !important;color:#16302A !important;font-size:17px;margin:0 0 10px}',
      '%R a{color:#0E6058 !important;text-decoration:underline}',
      '%R .asx-tabs{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 14px;border-bottom:2px solid #D9CFBB;padding-bottom:10px}',
      '%R .asx-tab{font-family:Cinzel,Georgia,serif !important;font-size:14px;letter-spacing:.04em;background:#FFFDF8 !important;color:#0E6058 !important;border:1px solid #0E6058;border-radius:999px;padding:9px 16px;cursor:pointer;min-height:40px}',
      '%R .asx-tab[aria-selected=true]{background:#0E6058 !important;color:#FFFDF8 !important}',
      '%R .asx-panel{display:none}%R .asx-panel.asx-on{display:block}',
      '%R .asx-card{background:#FFFDF8 !important;border:1px solid #D9CFBB;border-radius:10px;padding:16px 18px;margin:0 0 14px}',
      '%R .asx-form{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px 14px;margin:0 0 10px}',
      '%R label{display:block;font-family:"EB Garamond",Georgia,serif !important;font-size:15.5px;color:#33473F !important;margin:0 0 3px}',
      '%R input[type=text],%R input[type=date],%R input[type=time],%R input[type=number],%R input[type=search],%R select{width:100%;font-family:"EB Garamond",Georgia,serif !important;font-size:16px;color:#16302A !important;background:#FFFDF8 !important;border:1px solid #A99C80;border-radius:6px;padding:8px 9px;min-height:40px;margin:0}',
      '%R .asx-check{display:flex;align-items:center;gap:7px;font-size:15.5px;color:#33473F !important;margin-top:6px}',
      '%R .asx-check input{width:auto;min-height:0;margin:0}',
      '%R .asx-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:6px 0 8px}',
      '%R .asx-btn{font-family:Cinzel,Georgia,serif !important;font-size:14px;letter-spacing:.04em;background:#0E6058 !important;color:#FFFDF8 !important;border:1px solid #0E6058;border-radius:6px;padding:10px 18px;cursor:pointer;min-height:42px}',
      '%R .asx-btn:hover{background:#0A4A44 !important}',
      '%R .asx-ghost{font-family:Cinzel,Georgia,serif !important;font-size:13px;letter-spacing:.03em;background:#FFFDF8 !important;color:#4E3F7A !important;border:1px solid #4E3F7A;border-radius:6px;padding:8px 13px;cursor:pointer;min-height:38px;text-decoration:none !important;display:inline-block}',
      '%R .asx-ghost:hover{background:#ECE7F3 !important}',
      '%R .asx-ghost[aria-pressed=true]{background:#4E3F7A !important;color:#FFFDF8 !important}',
      '%R .asx-mini{font-family:Cinzel,Georgia,serif !important;font-size:12px;letter-spacing:.03em;background:#FFFDF8 !important;color:#0E6058 !important;border:1px solid #0E6058;border-radius:5px;padding:5px 9px;cursor:pointer;margin:2px 4px 2px 0;text-decoration:none !important;display:inline-block;white-space:nowrap}',
      '%R .asx-mini:hover{background:#C9E1DD !important}',
      '%R .asx-msg{font-size:15.5px;color:#7A2A2A !important;margin:4px 0 0;min-height:1em}',
      '%R .asx-note{font-size:15.5px;color:#33473F !important;margin:6px 0 0}',
      '%R .asx-who{font-size:16px;color:#16302A !important;background:#C9E1DD !important;border-radius:6px;padding:9px 13px;margin:0 0 12px}',
      '%R .asx-scroll{overflow-x:auto;-webkit-overflow-scrolling:touch;border:1px solid #D9CFBB;border-radius:8px;background:#FFFDF8 !important}',
      '%R .asx-scroll.asx-tall{max-height:430px;overflow-y:auto}',
      '%R table.asx-table{width:100%;border-collapse:collapse;font-size:16px;margin:0;background:#FFFDF8 !important}',
      '%R .asx-table th,%R .asx-table td{text-align:left;padding:8px 10px;border-bottom:1px solid #E9E2D0;color:#16302A !important;vertical-align:top;font-family:"EB Garamond",Georgia,serif !important}',
      '%R .asx-table th{font-family:Cinzel,Georgia,serif !important;font-size:12.5px;letter-spacing:.06em;color:#0E6058 !important;font-weight:600;background:#F4EFE4 !important;position:sticky;top:0;white-space:nowrap}',
      '%R .asx-table tr.asx-next td{background:#E3F0ED !important}',
      '%R .asx-table tr.asx-sel td{background:#ECE7F3 !important}',
      '%R .asx-table small{display:block;font-size:14px;color:#33473F !important}',
      '%R .asx-table td b{white-space:nowrap}',
      '%R .asx-g{font-family:"Apple Symbols","Segoe UI Symbol","Noto Sans Symbols2","DejaVu Sans",sans-serif !important;font-variant-emoji:text}',
      '%R .asx-tag{display:inline-block;font-family:Cinzel,Georgia,serif !important;font-size:11.5px;letter-spacing:.05em;border-radius:4px;padding:2px 7px;color:#FFFDF8 !important;background:#4E3F7A;white-space:nowrap}',
      '%R .asx-tag.asx-lunar{background:#0E6058}',
      '%R .asx-tag.asx-s0{background:#4E3F7A}%R .asx-tag.asx-s1{background:#7A2A2A}%R .asx-tag.asx-s2{background:#0E6058}%R .asx-tag.asx-s3{background:#7A5B1E}',
      '%R .asx-two{display:grid;grid-template-columns:minmax(280px,440px) 1fr;gap:18px;align-items:start}',
      '%R .asx-wheel{width:100%;max-width:440px;height:auto;display:block;margin:0 auto}',
      '%R .asx-legend{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:14.5px;color:#33473F !important;margin:8px 0 0;justify-content:center}',
      '%R .asx-legend i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:5px;vertical-align:-1px}',
      '%R .asx-read{border-left:4px solid #0E6058;background:#FFFDF8 !important;padding:10px 14px;margin:0 0 10px;border-radius:0 8px 8px 0;font-size:16.5px;color:#16302A !important}',
      '%R .asx-read.asx-k1{border-left-color:#7A2A2A}%R .asx-read.asx-k0{border-left-color:#4E3F7A}%R .asx-read.asx-k3{border-left-color:#7A5B1E}',
      '%R .asx-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px;margin:8px 0}',
      '%R .asx-stat{background:#FFFDF8 !important;border:1px solid #D9CFBB;border-radius:8px;padding:12px 14px}',
      '%R .asx-stat b{display:block;font-family:Cinzel,Georgia,serif !important;font-size:12.5px;letter-spacing:.07em;text-transform:uppercase;color:#0E6058 !important;margin:0 0 4px;font-weight:600}',
      '%R .asx-stat span{display:block;font-size:18px;color:#16302A !important;line-height:1.3}',
      '%R .asx-stat small{display:block;font-size:14.5px;color:#33473F !important;margin-top:3px}',
      '%R details{background:#FFFDF8 !important;border:1px solid #D9CFBB;border-radius:8px;padding:10px 14px;margin:0 0 8px}',
      '%R summary{font-family:Cinzel,Georgia,serif !important;font-size:15px;letter-spacing:.03em;color:#16302A !important;cursor:pointer}',
      '%R details p{margin:8px 0 4px}',
      '%R ul{margin:4px 0 10px 20px;padding:0}%R li{font-size:17px;color:#16302A !important;margin:0 0 5px}',
      '@media (max-width:780px){%R{padding:16px 12px 20px;font-size:16.5px}%R .asx-title{font-size:24px}%R .asx-two{grid-template-columns:1fr}%R table.asx-table{font-size:15px;min-width:540px}%R .asx-table th,%R .asx-table td{padding:7px 7px}}',
      '@media print{%R .asx-tabs,%R .asx-btn,%R .asx-ghost,%R .asx-mini{display:none !important}}'
    ].join('\n');
    function addStyle(rootSel, id) {
      if ($(id)) { return; }
      var st = document.createElement('style'); st.id = id; st.textContent = CSS_SRC.replace(/%R/g, rootSel); document.head.appendChild(st);
      var links = document.getElementsByTagName('link'), i, has = false;
      for (i = 0; i < links.length; i++) { if (/Cinzel/.test(links[i].href || '') && /Garamond/.test(links[i].href || '')) { has = true; } }
      if (!has && !$('asx-fonts')) { var l = document.createElement('link'); l.id = 'asx-fonts'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600&family=EB+Garamond:ital,wght@0,400;0,600;1,400&display=swap'; document.head.appendChild(l); }
    }

    /* ---------- tabs ---------- */
    function tabs(root, onShow) {
      function show(id) {
        var bs = root.querySelectorAll('.asx-tab'), ps = root.querySelectorAll('.asx-panel'), i;
        for (i = 0; i < bs.length; i++) { bs[i].setAttribute('aria-selected', bs[i].getAttribute('data-tab') === id ? 'true' : 'false'); }
        for (i = 0; i < ps.length; i++) { ps[i].className = 'asx-panel' + (ps[i].getAttribute('data-panel') === id ? ' asx-on' : ''); }
        if (onShow) { onShow(id); }
      }
      root.addEventListener('click', function (e) {
        var t = e.target && e.target.closest ? e.target.closest('.asx-tab') : null;
        if (t && root.contains(t)) { show(t.getAttribute('data-tab')); }
      });
      return show;
    }

    /* ---------- birth form ---------- */
    function birthFormHTML(p) {
      return '<div class="asx-form">' +
        '<div><label for="' + p + '-name">Name (optional)</label><input id="' + p + '-name" type="text" autocomplete="off"></div>' +
        '<div><label for="' + p + '-date">Birth date</label><input id="' + p + '-date" type="date" min="1800-01-01" max="2100-12-31"></div>' +
        '<div><label for="' + p + '-time">Birth time</label><input id="' + p + '-time" type="time"><label class="asx-check"><input id="' + p + '-notime" type="checkbox"> Birth time unknown</label></div>' +
        '<div><label for="' + p + '-city">Birth place (city)</label><input id="' + p + '-city" type="text" autocomplete="off" placeholder="Type a city, then pick the match"><select id="' + p + '-pick" hidden aria-label="Choose the matching city" style="margin-top:6px"></select></div>' +
        '</div><p class="asx-msg" id="' + p + '-msg" aria-live="polite"></p>';
    }
    function birthForm(p) {
      var place = null, results = [], last = '';
      var inp = $(p + '-city'), sel = $(p + '-pick'), msg = $(p + '-msg');
      function label(r) { return r.name + (r.admin1 ? ', ' + r.admin1 : '') + (r.country ? ', ' + r.country : ''); }
      function pick(i) {
        var r = results[i]; if (!r) { return; }
        place = { place: label(r), lat: r.latitude, lon: r.longitude, tz: r.timezone || 'UTC' };
        inp.value = place.place; last = place.place; msg.textContent = '';
      }
      function search(then) {
        var q = trim(inp.value), parts = q.split(','), want = trim(parts.slice(1).join(' ')).toLowerCase();
        if (!q) { return; }
        msg.textContent = 'Searching for ' + trim(parts[0]) + '...';
        var x = new XMLHttpRequest();
        x.open('GET', GEO + encodeURIComponent(trim(parts[0])));
        x.onload = function () {
          var i, h = '', best = 0;
          try { results = JSON.parse(x.responseText).results || []; } catch (e) { results = []; }
          if (!results.length) { sel.hidden = true; place = null; msg.textContent = 'No match found. Check the spelling or try the nearest larger city.'; return; }
          for (i = 0; i < results.length; i++) {
            h += '<option value="' + i + '">' + esc(label(results[i])) + '</option>';
            if (want && best === 0 && label(results[i]).toLowerCase().indexOf(want.split(' ')[0]) > -1 && i > 0 && label(results[0]).toLowerCase().indexOf(want.split(' ')[0]) < 0) { best = i; }
          }
          sel.innerHTML = h; sel.hidden = results.length < 2; sel.selectedIndex = best; pick(best);
          if (results.length > 1) { msg.textContent = 'Using ' + place.place + '. Choose another match from the list if this is not right.'; }
          if (then) { then(); }
        };
        x.onerror = function () { msg.textContent = 'City search is unavailable right now. Please try again in a moment.'; };
        x.send();
      }
      inp.addEventListener('change', function () { if (trim(inp.value) !== last) { place = null; search(); } });
      inp.addEventListener('keydown', function (e) { if (e.keyCode === 13) { e.preventDefault(); place = null; search(); } });
      sel.addEventListener('change', function () { pick(sel.selectedIndex); });
      $(p + '-notime').addEventListener('change', function () { $(p + '-time').disabled = this.checked; if (this.checked) { $(p + '-time').value = ''; } });
      function read() {
        var date = $(p + '-date').value, noTime = $(p + '-notime').checked, time = noTime ? '' : $(p + '-time').value;
        if (!date) { return { err: 'Please enter a birth date.' }; }
        if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || +date.slice(0, 4) < 1800 || +date.slice(0, 4) > 2100) { return { err: 'Please enter a birth year between 1800 and 2100.' }; }
        if (!noTime && !time) { return { err: 'Please enter a birth time, or tick Birth time unknown.' }; }
        if (!place && trim(inp.value)) { return { wait: true }; }
        if (!place && !noTime) { return { err: 'Please enter the birth place so the time zone, Ascendant and houses can be worked out.' }; }
        var pl = place || { place: '', lat: NaN, lon: NaN, tz: 'UTC' };
        var chart;
        try { chart = C.natal({ date: date, time: time, tz: pl.tz, lat: pl.lat, lon: pl.lon }); } catch (e) { return { err: 'Something went wrong with those birth details. Please check them and try again.' }; }
        return { chart: chart, name: trim($(p + '-name').value), date: date, time: time, noTime: noTime, place: pl.place };
      }
      function get(cb) {
        var r = read();
        if (r.wait) { search(function () { var r2 = read(); if (r2.wait) { r2 = { err: 'Please pick the birth place from the list.' }; } msg.textContent = r2.err || ''; cb(r2); }); return; }
        msg.textContent = r.err || '';
        cb(r);
      }
      function usePassport(cb) {
        var d = window.AIAPassport && window.AIAPassport.get ? window.AIAPassport.get() : null;
        if (!d) { msg.textContent = 'No saved Passport yet. Tap My Sky in the corner of the page to save birth details once.'; return; }
        $(p + '-name').value = d.name || '';
        if (d.date) { $(p + '-date').value = d.date; }
        $(p + '-notime').checked = !!d.noTime; $(p + '-time').disabled = !!d.noTime; $(p + '-time').value = d.noTime ? '' : (d.time || '');
        inp.value = d.place || ''; last = inp.value; sel.hidden = true;
        if (d.lat !== '' && d.lon !== '' && d.lat !== undefined && d.lat !== null && d.tz) { place = { place: d.place || '', lat: +d.lat, lon: +d.lon, tz: d.tz }; msg.textContent = ''; if (cb) { cb(); } }
        else { place = null; if (d.place) { search(cb); } else if (cb) { cb(); } }
      }
      return { get: get, usePassport: usePassport, hasPassport: function () { return !!(window.AIAPassport && window.AIAPassport.get && window.AIAPassport.get()); } };
    }
    function whoLine(r) {
      var c = r.chart, s = '<b>' + esc(r.name || 'This chart') + '</b> | born ' + esc(r.date) + (r.noTime ? ', time unknown' : ' at ' + esc(r.time)) + (r.place ? ' | ' + esc(r.place) : '');
      if (c.asc !== null) { s += ' | Ascendant ' + C.pos(c.asc) + ', Midheaven ' + C.pos(c.mc) + ' | ' + c.system + ' houses'; }
      else { s += ' | no birth time, so the Ascendant, Midheaven and houses are left out and the Moon is approximate'; }
      return '<p class="asx-who">' + s + '</p>';
    }

    /* ---------- wheel ---------- */
    function wheel(o) {
      var cx = 220, cy = 220, R1 = 214, R2 = 184, R3 = 160, rot = o.rot || 0, h = '', i, a, b, m, l, pts, col;
      function xy(lon, r) { var th = (180 + (lon - rot)) * D2R; return [cx + r * Math.cos(th), cy - r * Math.sin(th)]; }
      function f(n) { return Math.round(n * 10) / 10; }
      function sector(l0, w, ra, rb, fill, op, stroke) {
        var p1 = xy(l0, ra), p2 = xy(l0 + w, ra), p3 = xy(l0 + w, rb), p4 = xy(l0, rb), big = w > 180 ? 1 : 0;
        return '<path d="M' + f(p1[0]) + ' ' + f(p1[1]) + ' A' + ra + ' ' + ra + ' 0 ' + big + ' 0 ' + f(p2[0]) + ' ' + f(p2[1]) + ' L' + f(p3[0]) + ' ' + f(p3[1]) + ' A' + rb + ' ' + rb + ' 0 ' + big + ' 1 ' + f(p4[0]) + ' ' + f(p4[1]) + ' Z" fill="' + fill + '" fill-opacity="' + op + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="1"' : '') + '/>';
      }
      h += '<svg class="asx-wheel" viewBox="0 0 440 440" role="img" aria-label="' + esc(o.label || 'Impact chart wheel') + '">';
      h += '<circle cx="220" cy="220" r="' + R1 + '" fill="#FFFDF8" stroke="#A99C80" stroke-width="1.5"/>';
      for (i = 0; i < 12; i++) {
        h += sector(i * 30, 30, R1, R2, i % 2 ? '#E9E2D0' : '#F4EFE4', 1, '#A99C80');
        m = xy(i * 30 + 15, (R1 + R2) / 2);
        h += '<text x="' + f(m[0]) + '" y="' + f(m[1] + 6) + '" text-anchor="middle" font-size="18" fill="#16302A" style="font-family:\'Apple Symbols\',\'Segoe UI Symbol\',\'Noto Sans Symbols2\',\'DejaVu Sans\',sans-serif">' + signGlyph(i) + '</text>';
      }
      h += '<circle cx="220" cy="220" r="' + R3 + '" fill="#FFFDF8" stroke="#A99C80" stroke-width="1"/>';
      for (i = 0; i < 36; i++) { a = xy(i * 10, R2); b = xy(i * 10, R2 - (i % 3 === 0 ? 24 : 5)); h += '<line x1="' + f(a[0]) + '" y1="' + f(a[1]) + '" x2="' + f(b[0]) + '" y2="' + f(b[1]) + '" stroke="#C9BFA8" stroke-width="' + (i % 3 === 0 ? 1 : .7) + '"/>'; }
      for (i = 0; i < (o.bands || []).length; i++) { l = o.bands[i]; h += sector(l.lo, Math.max(l.width, 1.2), R2 - 1, R3 + 1, ASPECT_COL[l.aspect], l.aspect === 0 ? .95 : .8); }
      if (o.cusps) {
        for (i = 0; i < 12; i++) {
          a = xy(o.cusps[i], R3); b = xy(o.cusps[i], 52);
          h += '<line x1="' + f(a[0]) + '" y1="' + f(a[1]) + '" x2="' + f(b[0]) + '" y2="' + f(b[1]) + '" stroke="' + (i % 3 === 0 ? '#16302A' : '#B9AE96') + '" stroke-width="' + (i % 3 === 0 ? 1.4 : .8) + '"/>';
          m = xy(o.cusps[i] + C.norm(o.cusps[(i + 1) % 12] - o.cusps[i]) / 2, 64);
          h += '<text x="' + f(m[0]) + '" y="' + f(m[1] + 4) + '" text-anchor="middle" font-size="11" fill="#33473F" style="font-family:Cinzel,Georgia,serif">' + (i + 1) + '</text>';
        }
      }
      for (i = 0; i < (o.marks || []).length; i++) {
        l = o.marks[i]; a = xy(l.lon, (R2 + R3) / 2);
        h += '<circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="7" fill="#FFFDF8" stroke="#16302A" stroke-width="2"/><circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="2.6" fill="#16302A"/>';
      }
      pts = (o.points || []).slice(0).sort(function (x, y) { return x.lon - y.lon; });
      var lab = [], pass, d;
      for (i = 0; i < pts.length; i++) { lab.push(pts[i].lon); }
      for (pass = 0; pass < 30; pass++) {
        for (i = 0; i < lab.length; i++) {
          var j = (i + 1) % lab.length; if (lab.length < 2) { break; }
          d = C.norm(lab[j] - lab[i]);
          if (d < 9 && d >= 0) { lab[i] = lab[i] - (9 - d) / 2; lab[j] = lab[j] + (9 - d) / 2; }
        }
      }
      for (i = 0; i < pts.length; i++) {
        l = pts[i]; col = l.hit !== undefined && l.hit !== null ? ASPECT_COL[l.hit] : '#16302A';
        a = xy(l.lon, R3); b = xy(l.lon, R3 - 9); m = xy(lab[i], 128);
        h += '<line x1="' + f(a[0]) + '" y1="' + f(a[1]) + '" x2="' + f(b[0]) + '" y2="' + f(b[1]) + '" stroke="' + col + '" stroke-width="' + (l.hit !== undefined && l.hit !== null ? 2.4 : 1) + '"/>';
        h += '<line x1="' + f(b[0]) + '" y1="' + f(b[1]) + '" x2="' + f(m[0] + (b[0] - m[0]) * .45) + '" y2="' + f(m[1] + (b[1] - m[1]) * .45) + '" stroke="' + col + '" stroke-width=".7"/>';
        if (l.hit !== undefined && l.hit !== null) { h += '<circle cx="' + f(m[0]) + '" cy="' + f(m[1]) + '" r="13" fill="' + col + '"/>'; }
        var g = glyph(l.key), small = g.length > 1 && g.charAt(1) !== VS;
        h += '<text x="' + f(m[0]) + '" y="' + f(m[1] + (small ? 4 : 6)) + '" text-anchor="middle" font-size="' + (small ? 11 : 17) + '" fill="' + (l.hit !== undefined && l.hit !== null ? '#FFFDF8' : '#16302A') + '" style="font-family:' + (small ? 'Cinzel,Georgia,serif' : '\'Apple Symbols\',\'Segoe UI Symbol\',\'Noto Sans Symbols2\',\'DejaVu Sans\',sans-serif') + '">' + g + '<title>' + esc(l.key + ' ' + C.pos(l.lon)) + '</title></text>';
      }
      if (o.center && !o.cusps) {
        for (i = 0; i < o.center.length; i++) { h += '<text x="220" y="' + (220 - (o.center.length - 1) * 11 + i * 22 + 5) + '" text-anchor="middle" font-size="' + (i === 0 ? 15 : 14) + '" fill="#16302A" style="font-family:' + (i === 0 ? 'Cinzel,Georgia,serif' : '\'EB Garamond\',Georgia,serif') + '">' + esc(o.center[i]) + '</text>'; }
      }
      h += '</svg>';
      h += '<div class="asx-legend"><span><i style="background:#4E3F7A"></i>Conjunction, opposition</span><span><i style="background:#7A2A2A"></i>Square</span><span><i style="background:#0E6058"></i>Trine, sextile</span><span><i style="background:#7A5B1E"></i>Semisextile, quincunx</span></div>';
      return h;
    }

    return {
      $: $, esc: esc, trim: trim, pad: pad, P: P, HOUSE: HOUSE, ASPECT_TXT: ASPECT_TXT, ASPECT_VERB: ASPECT_VERB, ASPECT_COL: ASPECT_COL, ASPECT_GROUP: ASPECT_GROUP, TYPE_TXT: TYPE_TXT, MONTHS: MONTHS,
      fmtDay: fmtDay, fmtUT: fmtUT, fmtLocal: fmtLocal, glyph: glyph, signGlyph: signGlyph, posHTML: posHTML, strength: strength, ordinal: ordinal,
      evTitle: evTitle, evWhere: evWhere, evWhen: evWhen, evMeaning: evMeaning, hitReading: hitReading,
      addStyle: addStyle, tabs: tabs, birthFormHTML: birthFormHTML, birthForm: birthForm, whoLine: whoLine, wheel: wheel
    };
  };
}
