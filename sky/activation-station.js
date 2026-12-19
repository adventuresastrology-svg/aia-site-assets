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
