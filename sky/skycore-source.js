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
