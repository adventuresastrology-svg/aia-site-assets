/* AIA sky core | skycore 1.1 | Shared calculations for Eclipse Station and Activation Station: positions, angles, houses, lunations, eclipses with Saros numbers, stations, conjunctions and impact bands. ES5. Requires Astronomy Engine (window.Astronomy). Exposes AIASKYCORE(A) -> api */
if (!window.AIASKYCORE) {
  window.AIASKYCORE = function (A) {
    var D2R = Math.PI / 180, R2D = 180 / Math.PI, DAY = 86400000, SYN = 29.530588853;
    var SIGNS = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
    var BODIES = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
    var ASPECT_BY_K = [0, 30, 60, 90, 120, 150, 180, 150, 120, 90, 60, 30];
    var ASPECT_NAME = { 0: 'conjunction', 30: 'semisextile', 60: 'sextile', 90: 'square', 120: 'trine', 150: 'quincunx', 180: 'opposition' };
    /* hybrid (annular-total) solar eclipses, which the ephemeris reports by their type at greatest eclipse */
    var HYBRID = { '1908-12-23': 1, '1909-06-17': 1, '1912-04-17': 1, '1930-04-28': 1, '1986-10-03': 1, '1987-03-29': 1, '2005-04-08': 1, '2013-11-03': 1, '2023-04-20': 1, '2031-11-14': 1, '2049-11-25': 1, '2050-05-20': 1, '2067-12-06': 1 };
    /* Saros reference members: every other eclipse is placed by counting lunations from these */
    var REF_S = { t: Date.UTC(2024, 3, 8, 18, 21), saros: 139 };
    var REF_L = { t: Date.UTC(2025, 2, 14, 6, 55), saros: 123 };

    function norm(x) { x = x % 360; return x < 0 ? x + 360 : x; }
    function diff(a, b) { var d = norm(a - b); return d > 180 ? d - 360 : d; }
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function jd(d) { return d.getTime() / DAY + 2440587.5; }
    function cent(d) { return (jd(d) - 2451545.0) / 36525; }
    function asDate(t) { return (typeof t === 'number') ? new Date(t) : t; }
    function meanNode(d) { var T = cent(d); return norm(125.04452 - 1934.136261 * T + 0.0020708 * T * T + T * T * T / 450000); }
    function obliq(d) { var T = cent(d); return 23.4392911 - 0.0130042 * T - 0.00000016 * T * T; }
    function lon(key, t) {
      var d = asDate(t);
      if (key === 'Sun') { return A.SunPosition(d).elon; }
      if (key === 'Moon') { return A.EclipticGeoMoon(d).lon; }
      if (key === 'North Node') { return meanNode(d); }
      if (key === 'South Node') { return norm(meanNode(d) + 180); }
      return A.Ecliptic(A.GeoVector(A.Body[key], d, true)).elon;
    }
    function speed(key, t) { var ms = (typeof t === 'number') ? t : t.getTime(); return diff(lon(key, ms + 1800000), lon(key, ms - 1800000)) * 24; }
    function signOf(l) { return Math.floor(norm(l) / 30) % 12; }
    function degIn(l) { return norm(l) % 30; }
    function dms(x) { var a = Math.floor(x + 1e-9), m = Math.floor((x - a) * 60 + 1e-6); if (m >= 60) { a += 1; m = 0; } return a + '\u00B0' + pad(m) + '\''; }
    function pos(l) { return dms(degIn(l)) + ' ' + SIGNS[signOf(l)]; }
    function ymd(ms) { var d = new Date(ms); return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); }

    /* ---------- time zones ---------- */
    function tzOffsetMin(tz, t) {
      if (!tz || !window.Intl) { return null; }
      try {
        var f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hour12: false, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
        var p = f.formatToParts(new Date(t)), o = {}, i;
        for (i = 0; i < p.length; i++) { o[p[i].type] = parseInt(p[i].value, 10); }
        var asUTC = Date.UTC(o.year, o.month - 1, o.day, o.hour === 24 ? 0 : o.hour, o.minute, o.second);
        return Math.round((asUTC - t) / 60000);
      } catch (e) { return null; }
    }
    function toUTC(dateStr, timeStr, tz) {
      var d = dateStr.split('-'), t = (timeStr || '12:00').split(':');
      var guess = Date.UTC(+d[0], +d[1] - 1, +d[2], +t[0], +t[1]);
      var off = tzOffsetMin(tz, guess);
      if (off === null || isNaN(off)) { off = 0; }
      var u = guess - off * 60000, off2 = tzOffsetMin(tz, u);
      if (off2 !== null && off2 !== off) { u = guess - off2 * 60000; }
      return new Date(u);
    }

    /* ---------- angles and houses ---------- */
    function eclFromRA(ra, e) { return norm(Math.atan2(Math.sin(ra), Math.cos(ra) * Math.cos(e)) * R2D); }
    function angles(d, lat, lonE) {
      var e = obliq(d) * D2R, ramc = norm(A.SiderealTime(d) * 15 + lonE) * D2R, phi = lat * D2R;
      var mc = eclFromRA(ramc, e);
      var asc = norm(Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(e) + Math.tan(phi) * Math.sin(e))) * R2D);
      return { asc: asc, mc: mc, ramc: ramc, eps: e, phi: phi };
    }
    function placCusp(a, frac, below) {
      /* frac of the semi-arc from the meridian; below = nocturnal side */
      var ra = a.ramc + (below ? Math.PI - frac * Math.PI / 2 : frac * Math.PI / 2), i, dec, ad, x;
      for (i = 0; i < 40; i++) {
        dec = Math.atan(Math.tan(a.eps) * Math.sin(ra));
        x = Math.tan(a.phi) * Math.tan(dec);
        if (x > 1 || x < -1) { return null; }
        ad = Math.asin(x);
        ra = below ? a.ramc + Math.PI - frac * (Math.PI / 2 - ad) : a.ramc + frac * (Math.PI / 2 + ad);
      }
      return eclFromRA(ra, a.eps);
    }
    function houses(a, lat) {
      var c = [], i, ok = Math.abs(lat) < 66, h11, h12, h2, h3;
      if (ok) {
        h11 = placCusp(a, 1 / 3, false); h12 = placCusp(a, 2 / 3, false); h2 = placCusp(a, 2 / 3, true); h3 = placCusp(a, 1 / 3, true);
        if (h11 === null || h12 === null || h2 === null || h3 === null) { ok = false; }
      }
      if (!ok) { for (i = 0; i < 12; i++) { c.push(norm(signOf(a.asc) * 30 + i * 30)); } return { cusps: c, system: 'Whole Sign' }; }
      c = [a.asc, h2, h3, norm(a.mc + 180), norm(h11 + 180), norm(h12 + 180), norm(a.asc + 180), norm(h2 + 180), norm(h3 + 180), a.mc, h11, h12];
      return { cusps: c, system: 'Placidus' };
    }
    function houseOf(l, cusps) {
      if (!cusps) { return null; }
      for (var i = 0; i < 12; i++) { var w = norm(cusps[(i + 1) % 12] - cusps[i]); if (norm(l - cusps[i]) < w) { return i + 1; } }
      return 1;
    }

    /* ---------- birth chart ---------- */
    function natal(o) {
      var noTime = !o.time, utc = toUTC(o.date, o.time || '12:00', o.tz), pts = [], i, k, a = null, h = null, extra;
      for (i = 0; i < BODIES.length; i++) {
        k = BODIES[i];
        pts.push({ key: k, lon: lon(k, utc), retro: (k !== 'Sun' && k !== 'Moon') ? speed(k, utc) < 0 : false, approx: noTime && k === 'Moon' });
      }
      pts.push({ key: 'North Node', lon: meanNode(utc), retro: false, approx: false });
      /* the site chart engine, when present, supplies Chiron */
      try {
        if (typeof window.aiaLocalChart === 'function') {
          extra = window.aiaLocalChart({ date: o.date, time: o.time || '12:00', timezone: o.tz, latitude: o.lat, longitude: o.lon, house_system: 'P' });
          if (extra && extra.bodies) { for (i = 0; i < extra.bodies.length; i++) { if (extra.bodies[i].name === 'Chiron' && typeof extra.bodies[i].longitude === 'number') { pts.push({ key: 'Chiron', lon: norm(extra.bodies[i].longitude), retro: false, approx: false }); } } }
        }
      } catch (e) {}
      if (!noTime && typeof o.lat === 'number' && typeof o.lon === 'number' && !isNaN(o.lat) && !isNaN(o.lon)) {
        a = angles(utc, o.lat, o.lon); h = houses(a, o.lat);
        pts.push({ key: 'Ascendant', lon: a.asc, retro: false, approx: false });
        pts.push({ key: 'Midheaven', lon: a.mc, retro: false, approx: false });
      }
      for (i = 0; i < pts.length; i++) { pts[i].house = h ? houseOf(pts[i].lon, h.cusps) : null; }
      return { utc: utc, noTime: noTime, points: pts, asc: a ? a.asc : null, mc: a ? a.mc : null, cusps: h ? h.cusps : null, system: h ? h.system : null };
    }

    /* ---------- eclipses ---------- */
    function sarosOf(ref, syz) {
      var N = Math.round((syz - ref.t) / (SYN * DAY));
      var b = ((38 * N) % 223 + 223) % 223, c = N / 358;
      while (b - c > 111.5) { b -= 223; }
      while (b - c < -111.5) { b += 223; }
      return ref.saros + b;
    }
    function nodeInfo(l, syz) {
      var n = meanNode(new Date(syz)), dn = Math.abs(diff(l, n)), ds = Math.abs(diff(l, n + 180));
      return dn <= ds ? { node: 'North', dist: dn } : { node: 'South', dist: ds };
    }
    function mkSolar(e) {
      var peak = e.peak.date.getTime(), syz = A.SearchMoonPhase(0, new Date(peak - DAY), 2).date.getTime();
      var l = lon('Sun', syz), ni = nodeInfo(l, syz), day = ymd(peak), type = e.kind;
      if (HYBRID[day]) { type = 'hybrid'; }
      return { kind: 'S', type: type, t: peak, syz: syz, lon: l, node: ni.node, nodeDist: ni.dist, saros: sarosOf(REF_S, syz), id: 'S' + day, day: day, obsc: e.obscuration };
    }
    function mkLunar(e) {
      var peak = e.peak.date.getTime(), syz = A.SearchMoonPhase(180, new Date(peak - DAY), 2).date.getTime();
      var l = norm(lon('Sun', syz) + 180), ni = nodeInfo(l, syz), day = ymd(peak);
      return { kind: 'L', type: e.kind, t: peak, syz: syz, lon: l, node: ni.node, nodeDist: ni.dist, saros: sarosOf(REF_L, syz), id: 'L' + day, day: day, sdTotal: e.sd_total, sdPartial: e.sd_partial, sdPenum: e.sd_penum };
    }
    var ECACHE = {};
    function yearStart(y) { var d = new Date(Date.UTC(2000, 0, 1)); d.setUTCFullYear(y); return d.getTime(); }
    function eclipsesInYear(y) {
      if (ECACHE[y]) { return ECACHE[y]; }
      var a = yearStart(y), b = yearStart(y + 1), out = [], e;
      e = A.SearchGlobalSolarEclipse(new Date(a - 12 * 3600000));
      while (e.peak.date.getTime() < b) { if (e.peak.date.getTime() >= a) { out.push(mkSolar(e)); } e = A.NextGlobalSolarEclipse(e.peak); }
      e = A.SearchLunarEclipse(new Date(a - 12 * 3600000));
      while (e.peak.date.getTime() < b) { if (e.peak.date.getTime() >= a) { out.push(mkLunar(e)); } e = A.NextLunarEclipse(e.peak); }
      out.sort(function (p, q) { return p.t - q.t; });
      ECACHE[y] = out;
      return out;
    }
    function eclipsesBetween(t0, t1) {
      var y0 = new Date(t0).getUTCFullYear(), y1 = new Date(t1).getUTCFullYear(), out = [], y, l, i;
      for (y = y0; y <= y1; y++) { l = eclipsesInYear(y); for (i = 0; i < l.length; i++) { if (l[i].t >= t0 && l[i].t <= t1) { out.push(l[i]); } } }
      return out;
    }
    function eclipseNear(kind, t, tolDays) {
      var e = kind === 'S' ? A.SearchGlobalSolarEclipse(new Date(t - tolDays * DAY)) : A.SearchLunarEclipse(new Date(t - tolDays * DAY));
      if (Math.abs(e.peak.date.getTime() - t) > tolDays * DAY) { return null; }
      return kind === 'S' ? mkSolar(e) : mkLunar(e);
    }
    function eclipseById(id) {
      var p = String(id || '').match(/^([SL])(\d{4})-(\d{2})-(\d{2})$/); if (!p) { return null; }
      var l = eclipsesInYear(+p[2]), i;
      for (i = 0; i < l.length; i++) { if (l[i].id === id) { return l[i]; } }
      return null;
    }
    function sarosFamily(ec, each) {
      /* members one Saros (223 lunations) apart, both directions */
      var step = 223 * SYN * DAY, out = [ec], n, m;
      for (n = 1; n <= each; n++) { m = eclipseNear(ec.kind, ec.t - n * step, 3); if (!m || m.saros !== ec.saros) { break; } out.unshift(m); }
      for (n = 1; n <= each; n++) { m = eclipseNear(ec.kind, ec.t + n * step, 3); if (!m || m.saros !== ec.saros) { break; } out.push(m); }
      return out;
    }
    function metonic(ec, each) {
      /* 235 lunations is 19 years to within hours: the eclipse returns on the same date and degree */
      var step = 235 * SYN * DAY, out = [], n, m;
      for (n = -each; n <= each; n++) { if (n === 0) { continue; } m = eclipseNear(ec.kind, ec.t + n * step, 3); if (m) { out.push(m); } }
      return out;
    }
    function prenatal(t) {
      var y = new Date(t).getUTCFullYear(), l = eclipsesInYear(y - 1).concat(eclipsesInYear(y)), i, s = null, m = null;
      for (i = 0; i < l.length; i++) { if (l[i].t <= t) { if (l[i].kind === 'S') { s = l[i]; } else { m = l[i]; } } }
      return { solar: s, lunar: m };
    }

    /* ---------- lunations ---------- */
    var LCACHE = {};
    function lunations(y) {
      if (LCACHE[y]) { return LCACHE[y]; }
      var a = yearStart(y), b = yearStart(y + 1), out = [], ph, t, r, ecl = eclipsesBetween(a - 2 * DAY, b + 2 * DAY), i, hit, l;
      for (ph = 0; ph <= 180; ph += 180) {
        t = a - 0.5 * DAY;
        while (true) {
          r = A.SearchMoonPhase(ph, new Date(t), 40); if (!r) { break; }
          t = r.date.getTime(); if (t >= b) { break; }
          if (t >= a) {
            hit = null;
            for (i = 0; i < ecl.length; i++) { if (Math.abs(ecl[i].syz - t) < DAY && ((ph === 0) === (ecl[i].kind === 'S'))) { hit = ecl[i]; } }
            l = ph === 0 ? lon('Sun', t) : norm(lon('Sun', t) + 180);
            out.push({ kind: ph === 0 ? 'N' : 'F', t: t, lon: l, eclipse: hit, id: (ph === 0 ? 'N' : 'F') + ymd(t) });
          }
          t += 20 * DAY;
        }
      }
      out.sort(function (p, q) { return p.t - q.t; });
      LCACHE[y] = out;
      return out;
    }

    /* ---------- stations and retrograde periods ---------- */
    var RX = ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
    var SCACHE = {};
    function stationsBetween(body, t0, t1) {
      var out = [], t, s0 = speed(body, t0), s1, lo, hi, m, sm, i;
      for (t = t0 + DAY; t <= t1; t += DAY) {
        s1 = speed(body, t);
        if ((s0 < 0) !== (s1 < 0)) {
          lo = t - DAY; hi = t;
          for (i = 0; i < 22; i++) { m = (lo + hi) / 2; sm = speed(body, m); if ((sm < 0) === (s0 < 0)) { lo = m; } else { hi = m; } }
          m = (lo + hi) / 2;
          out.push({ body: body, type: s1 < 0 ? 'R' : 'D', t: m, lon: lon(body, m) });
        }
        s0 = s1;
      }
      return out;
    }
    function retrogrades(y) {
      if (SCACHE[y]) { return SCACHE[y]; }
      var a = yearStart(y), b = yearStart(y + 1), out = [], i, j, st, p;
      for (i = 0; i < RX.length; i++) {
        st = stationsBetween(RX[i], a - 200 * DAY, b + 200 * DAY);
        for (j = 0; j < st.length - 1; j++) {
          if (st[j].type === 'R' && st[j + 1].type === 'D' && st[j].t < b && st[j + 1].t >= a) {
            p = { kind: 'R', body: RX[i], t: st[j].t, tR: st[j].t, tD: st[j + 1].t, lonR: st[j].lon, lonD: st[j + 1].lon, id: 'R' + RX[i] + ymd(st[j].t) };
            p.lo = p.lonD; p.width = norm(p.lonR - p.lonD); p.lon = p.lonR;
            out.push(p);
          }
        }
      }
      out.sort(function (p1, p2) { return p1.tR - p2.tR; });
      SCACHE[y] = out;
      return out;
    }

    /* ---------- retrograde shadow and exact passes ---------- */
    function crossTime(body, target, ta, tb) {
      var fa = diff(lon(body, ta), target), fb = diff(lon(body, tb), target), i, m, fm;
      if ((fa < 0) === (fb < 0)) { return null; }
      for (i = 0; i < 26; i++) { m = (ta + tb) / 2; fm = diff(lon(body, m), target); if ((fm < 0) === (fa < 0)) { ta = m; } else { tb = m; } }
      return (ta + tb) / 2;
    }
    function shadow(p) {
      /* tPre: the planet first reaches the degree of its coming direct station. tPost: it returns to the degree of its retrograde station. */
      if (p.tPre) { return p; }
      var t = p.tR, n = 0;
      while (n < 600 && diff(lon(p.body, t), p.lonD) > 0) { t -= DAY; n++; }
      p.tPre = crossTime(p.body, p.lonD, t, t + DAY) || t;
      t = p.tD; n = 0;
      while (n < 600 && diff(lon(p.body, t), p.lonR) < 0) { t += DAY; n++; }
      p.tPost = crossTime(p.body, p.lonR, t - DAY, t) || t;
      return p;
    }
    function passes(p, target) {
      shadow(p);
      return [crossTime(p.body, target, p.tPre, p.tR), crossTime(p.body, target, p.tR, p.tD), crossTime(p.body, target, p.tD, p.tPost)];
    }

    /* ---------- conjunctions between planets ---------- */
    var CJ = ['Sun', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
    var CCACHE = {};
    function conjunctions(y) {
      if (CCACHE[y]) { return CCACHE[y]; }
      var a = yearStart(y), b = yearStart(y + 1), days = Math.round((b - a) / DAY), tab = [], d, i, j, k, row, out = [], d0, d1, lo, hi, m, dm;
      for (d = 0; d <= days; d++) { row = []; for (i = 0; i < CJ.length; i++) { row.push(lon(CJ[i], a + d * DAY)); } tab.push(row); }
      for (i = 0; i < CJ.length; i++) {
        for (j = i + 1; j < CJ.length; j++) {
          for (d = 1; d <= days; d++) {
            d0 = diff(tab[d - 1][i], tab[d - 1][j]); d1 = diff(tab[d][i], tab[d][j]);
            if ((d0 < 0) !== (d1 < 0) && Math.abs(d0) < 20 && Math.abs(d1) < 20) {
              lo = a + (d - 1) * DAY; hi = a + d * DAY;
              for (k = 0; k < 18; k++) { m = (lo + hi) / 2; dm = diff(lon(CJ[i], m), lon(CJ[j], m)); if ((dm < 0) === (d0 < 0)) { lo = m; } else { hi = m; } }
              m = (lo + hi) / 2;
              out.push({ kind: 'C', a: CJ[i], b: CJ[j], t: m, lon: lon(CJ[j], m), id: 'C' + CJ[i] + CJ[j] + ymd(m) });
            }
          }
        }
      }
      out.sort(function (p, q) { return p.t - q.t; });
      CCACHE[y] = out;
      return out;
    }

    /* ---------- impact bands and hits ---------- */
    function bands(ev, orb) {
      /* twelve bands, one for each 30 degree step from the event. A point event gets its degree plus or minus the orb; a retrograde gets its whole range. */
      var out = [], k, lo, width, center;
      for (k = 0; k < 12; k++) {
        if (ev.width !== undefined) { lo = norm(ev.lo + 30 * k); width = ev.width; center = null; }
        else { center = norm(ev.lon + 30 * k); lo = norm(center - orb); width = 2 * orb; }
        out.push({ k: k, aspect: ASPECT_BY_K[k], lo: lo, width: width, hi: norm(lo + width), center: center });
      }
      return out;
    }
    function hits(ev, points, orb, majorOnly) {
      var bs = bands(ev, orb), out = [], i, k, b, p, rel, o, edge;
      for (i = 0; i < points.length; i++) {
        p = points[i];
        for (k = 0; k < 12; k++) {
          b = bs[k];
          if (majorOnly && b.aspect !== 0 && b.aspect !== 90 && b.aspect !== 180) { continue; }
          if (b.center !== null) {
            o = Math.abs(diff(p.lon, b.center));
            if (o <= orb) { out.push({ point: p, aspect: b.aspect, orb: o, k: k, station: null }); }
          } else {
            rel = norm(p.lon - b.lo);
            if (rel <= b.width) {
              edge = rel <= 1 ? 'D' : (b.width - rel <= 1 ? 'R' : null);
              out.push({ point: p, aspect: b.aspect, orb: Math.min(rel, b.width - rel), k: k, station: edge, passes: 3 });
            } else if (rel > 360 - 1) { out.push({ point: p, aspect: b.aspect, orb: 360 - rel, k: k, station: 'D', passes: 1 }); }
            else if (rel - b.width <= 1) { out.push({ point: p, aspect: b.aspect, orb: rel - b.width, k: k, station: 'R', passes: 1 }); }
          }
        }
      }
      out.sort(function (x, y) { return x.orb - y.orb; });
      return out;
    }

    return {
      SIGNS: SIGNS, BODIES: BODIES, ASPECT_BY_K: ASPECT_BY_K, ASPECT_NAME: ASPECT_NAME, DAY: DAY, SYN: SYN,
      norm: norm, diff: diff, pad: pad, lon: lon, speed: speed, meanNode: meanNode, signOf: signOf, degIn: degIn, dms: dms, pos: pos, ymd: ymd,
      tzOffsetMin: tzOffsetMin, toUTC: toUTC, angles: angles, houses: houses, houseOf: houseOf, natal: natal, yearStart: yearStart,
      eclipsesInYear: eclipsesInYear, eclipsesBetween: eclipsesBetween, eclipseNear: eclipseNear, eclipseById: eclipseById, sarosFamily: sarosFamily, metonic: metonic, prenatal: prenatal,
      lunations: lunations, retrogrades: retrogrades, shadow: shadow, passes: passes, conjunctions: conjunctions, bands: bands, hits: hits
    };
  };
}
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
