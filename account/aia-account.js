/* Adventures In Astrology | My Charts accounts (aiamc 1.2, 2026-12-11)
   Free visitor accounts that keep My Sky Passport charts on every device.
   - Adds a "Sign Up Free" / "My Charts" button to the site header on every page.
   - When a visitor is signed in, their Passport charts, main chart and stamps sync to their account.
   - Keeps Rectification Station saved cases and work in progress in the account too (table aia_saves).
   - Labels every sign-in spot so it is clear what is saved on this device and what is saved to the account.
   - Renders the My Charts dashboard wherever <div id="aia-mycharts"></div> is on the page (the /my-charts page).
   Uses the same Supabase project and sign-in as the Practitioner Center (one login for both).
   ES5 only. Loaded site-wide from Settings > Advanced > Code Injection > Header. */
(function () {
  if (window.AIAMyCharts) { return; }
  var SB_URL = 'https://jjuwodjpcujxiatpictt.supabase.co';
  var SB_KEY = 'sb_publishable_MgkVRFRyMv-EcRPHlwbspw_tZpE85ji';
  var SB_LIB = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js';
  var AE_LIB = 'https://cdn.jsdelivr.net/npm/astronomy-engine@2.1.19/astronomy.browser.js';
  var AUTH_KEY = 'pc-auth';
  var PKEY = 'aia-sky-passport-v1';
  var SKEY = 'aia-sky-stamps-v1';
  var MKEY = 'aia-mc-sync-v1';
  var OPEN_FLAG = 'aia-mc-open';
  var PAGE = '/my-charts';
  var TOOL = '/chart-calculation-station';
  var FONT = '"EB Garamond", Georgia, "Times New Roman", serif';
  var HEAD = 'Cinzel, "EB Garamond", Georgia, serif';
  var path = String(location.pathname || '/').toLowerCase().replace(/\/+$/, '') || '/';
  if (/^\/config(\/|$)/.test(path)) { return; }
  var onPC = /^\/practitioner-center/.test(path);
  var onPage = path === PAGE;

  /* ---------- small helpers ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function pad(n) { n = String(n); return n.length < 2 ? '0' + n : n; }
  function trim(s) { return String(s == null ? '' : s).replace(/^\s+|\s+$/g, ''); }
  function getLS(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function setLS(k, v) { try { window.localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function delLS(k) { try { window.localStorage.removeItem(k); } catch (e) {} }
  function parse(s, dflt) { try { var v = JSON.parse(s); return v == null ? dflt : v; } catch (e) { return dflt; } }
  function isUuid(s) { return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(s || '')); }
  function fire(name, detail) {
    var ev;
    try { ev = new CustomEvent(name, { detail: detail || {} }); }
    catch (e) { ev = document.createEvent('CustomEvent'); ev.initCustomEvent(name, false, false, detail || {}); }
    window.dispatchEvent(ev);
  }
  function loadScript(src, test, cb) {
    if (test()) { cb(); return; }
    var id = 'aiamc-s-' + src.length;
    var s = document.getElementById(id);
    if (!s) {
      s = document.createElement('script');
      s.id = id; s.src = src; s.async = true;
      document.head.appendChild(s);
    }
    var n = 0;
    var t = setInterval(function () {
      n++;
      if (test()) { clearInterval(t); cb(); }
      else if (n > 150) { clearInterval(t); cb(new Error('load')); }
    }, 100);
  }

  /* ---------- session (read without loading the library) ---------- */
  function session() {
    var s = parse(getLS(AUTH_KEY), null);
    if (s && s.currentSession) { s = s.currentSession; }
    if (!s || !s.user || !s.refresh_token) { return null; }
    return s;
  }
  function who() {
    var s = session();
    if (!s) { return null; }
    var md = s.user.user_metadata || {};
    return { id: s.user.id, email: s.user.email || '', name: md.display_name || md.name || String(s.user.email || '').split('@')[0] };
  }

  var sbClient = null;
  function withClient(cb) {
    if (sbClient) { cb(sbClient); return; }
    loadScript(SB_LIB, function () { return !!(window.supabase && window.supabase.createClient); }, function (err) {
      if (err) { cb(null); return; }
      if (!sbClient) {
        sbClient = window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, storageKey: AUTH_KEY, autoRefreshToken: true, detectSessionInUrl: onPage } });
        sbClient.auth.onAuthStateChange(function (ev) {
          if (ev === 'SIGNED_OUT') { refreshHeader(); }
          else if (ev === 'PASSWORD_RECOVERY') { recovery = true; renderPage(); }
          else { refreshHeader(); }
        });
      }
      cb(sbClient);
    });
  }

  /* ---------- Passport data ---------- */
  function loadP() { var d = parse(getLS(PKEY), null); return (d && d.people) ? d : { active: null, people: [] }; }
  function saveP(d) { var ok = setLS(PKEY, JSON.stringify(d)); fire('aia-passport-change', { person: activeOf(d) }); return ok; }
  function activeOf(d) {
    for (var i = 0; i < d.people.length; i++) { if (d.people[i].id === d.active) { return d.people[i]; } }
    return d.people[0] || null;
  }
  function norm(p) {
    var noTime = !!(p.noTime || !p.time);
    return {
      id: p.id,
      name: trim(p.name).slice(0, 60),
      date: p.date || '',
      time: noTime ? '' : String(p.time || '').slice(0, 5),
      noTime: noTime,
      place: p.place || '',
      lat: (p.lat === '' || p.lat == null || isNaN(parseFloat(p.lat))) ? '' : parseFloat(p.lat),
      lon: (p.lon === '' || p.lon == null || isNaN(parseFloat(p.lon))) ? '' : parseFloat(p.lon),
      tz: p.tz || '',
      manualOffset: (p.manualOffset == null) ? '' : String(p.manualOffset)
    };
  }
  function hashP(p) { var n = norm(p); delete n.id; return JSON.stringify(n); }
  function fromRow(r) {
    return norm({
      id: r.id, name: r.name, date: r.birth_date || '', time: r.time_unknown ? '' : (r.birth_time || ''),
      noTime: !!r.time_unknown, place: r.birth_place || '', lat: r.latitude, lon: r.longitude,
      tz: r.timezone || '', manualOffset: r.utc_offset || ''
    });
  }
  function toRow(p, cat) {
    var n = norm(p);
    var r = {
      name: n.name || 'My chart', category: cat || 'other', birth_date: n.date || null,
      birth_time: n.noTime ? null : n.time, time_unknown: n.noTime, birth_place: n.place || null,
      latitude: n.lat === '' ? null : n.lat, longitude: n.lon === '' ? null : n.lon,
      timezone: n.tz || null, utc_offset: n.manualOffset === '' ? null : n.manualOffset,
      updated_at: new Date().toISOString()
    };
    if (isUuid(n.id)) { r.id = n.id; }
    return r;
  }
  function loadM(uid) {
    var m = parse(getLS(MKEY), null);
    if (!m || m.uid !== uid) { m = { uid: uid, h: {}, cats: {}, active: null }; }
    if (!m.h) { m.h = {}; } if (!m.cats) { m.cats = {}; }
    return m;
  }
  function saveM(m) { setLS(MKEY, JSON.stringify(m)); }

  /* ---------- sync ---------- */
  var syncing = false, lastRaw = null, lastStampRaw = null, lastActive = null, syncState = '', watchTimer = null;
  var cloudRows = {};
  function setState(s) { syncState = s; fire('aia-mycharts-sync', { state: s }); }

  function mergeStamps(a, b) {
    a = a || {}; b = b || {};
    var out = { visits: {}, classes: [], off: !!a.off, certName: a.certName || b.certName || '' };
    var k;
    var av = a.visits || {}, bv = b.visits || {};
    for (k in bv) { if (bv.hasOwnProperty(k)) { out.visits[k] = bv[k]; } }
    for (k in av) { if (av.hasOwnProperty(k)) { out.visits[k] = (out.visits[k] && out.visits[k] < av[k]) ? out.visits[k] : av[k]; } }
    var seen = {}, all = (a.classes || []).concat(b.classes || []);
    for (var i = 0; i < all.length; i++) { var key = JSON.stringify(all[i]); if (!seen[key]) { seen[key] = 1; out.classes.push(all[i]); } }
    return out;
  }

  function fullSync(done) {
    var me = who();
    if (!me || onPC) { if (done) { done(); } return; }
    if (syncing) { if (done) { setTimeout(function () { fullSync(done); }, 600); } return; }
    syncing = true; setState('syncing');
    withClient(function (sb) {
      if (!sb) { syncing = false; setState('offline'); if (done) { done(); } return; }
      sb.from('charts').select('*').eq('owner_id', me.id).order('created_at', { ascending: true }).then(function (res) {
        if (res.error) { throw res.error; }
        return sb.from('aia_sky').select('*').eq('user_id', me.id).maybeSingle().then(function (r2) { return { rows: res.data || [], sky: r2.error ? null : r2.data }; });
      }).then(function (got) {
        var m = loadM(me.id);
        var local = loadP();
        var byId = {}, i, r;
        cloudRows = {};
        for (i = 0; i < got.rows.length; i++) { r = got.rows[i]; byId[r.id] = r; cloudRows[r.id] = r; m.cats[r.id] = r.category; }
        var people = [], pushes = [], inLocal = {};
        for (i = 0; i < local.people.length; i++) {
          var p = local.people[i];
          inLocal[p.id] = 1;
          if (byId[p.id]) {
            if (m.h[p.id] && hashP(p) !== m.h[p.id]) { people.push(norm(p)); pushes.push(p.id); }
            else { people.push(fromRow(byId[p.id])); m.h[p.id] = hashP(fromRow(byId[p.id])); }
          } else if (m.h[p.id] && isUuid(p.id)) {
            delete m.h[p.id]; /* removed on another device */
          } else {
            people.push(norm(p)); pushes.push(p.id);
          }
        }
        for (i = 0; i < got.rows.length; i++) {
          r = got.rows[i];
          if (!inLocal[r.id]) { var q = fromRow(r); people.push(q); m.h[r.id] = hashP(q); }
        }
        /* main chart: take the account's choice unless it was changed in this browser since the last save */
        var active = local.active;
        var localChanged = local.active && local.active !== m.active;
        if (got.sky && got.sky.active_id && byId[got.sky.active_id] && !localChanged) { active = got.sky.active_id; }
        var d = { active: active, people: people };
        if (!activeOf(d) || (d.active && !findIn(d, d.active))) { d.active = people[0] ? people[0].id : null; }
        setLS(PKEY, JSON.stringify(d));
        saveM(m);
        lastRaw = getLS(PKEY);
        /* stamps */
        var localSt = parse(getLS(SKEY), null);
        var merged = mergeStamps(localSt, got.sky && got.sky.stamps);
        setLS(SKEY, JSON.stringify(merged));
        lastStampRaw = getLS(SKEY);
        return pushAll(sb, me, pushes).then(function () {
          var d2 = loadP();
          lastActive = d2.active;
          var m3 = loadM(me.id); m3.active = d2.active; saveM(m3);
          return sb.from('aia_sky').upsert({ user_id: me.id, active_id: isUuid(d2.active) ? d2.active : null, stamps: merged, updated_at: new Date().toISOString() }, { onConflict: 'user_id' });
        });
      }).then(function () {
        syncing = false; setState('saved');
        fire('aia-passport-change', { person: activeOf(loadP()) });
        if (done) { done(); }
      }, function (err) {
        syncing = false; setState('error');
        if (window.console) { console.log('[aiamc] sync', err && err.message); }
        if (done) { done(err); }
      });
    });
  }
  function findIn(d, id) { for (var i = 0; i < d.people.length; i++) { if (d.people[i].id === id) { return d.people[i]; } } return null; }

  /* push local people by id (insert new ones, update changed ones) */
  function pushAll(sb, me, ids) {
    var chain = Promise.resolve();
    for (var i = 0; i < ids.length; i++) {
      (function (pid) { chain = chain.then(function () { return pushOne(sb, me, pid); }); })(ids[i]);
    }
    return chain;
  }
  function defaultCat(m, d, pid) {
    if (m.cats[pid]) { return m.cats[pid]; }
    for (var k in m.cats) { if (m.cats.hasOwnProperty(k) && m.cats[k] === 'self') { return 'other'; } }
    return 'self';
  }
  function pushOne(sb, me, pid) {
    var d = loadP(), p = findIn(d, pid);
    if (!p) { return Promise.resolve(); }
    var m = loadM(me.id);
    var row = toRow(p, defaultCat(m, d, pid));
    var q = isUuid(pid) && cloudRows[pid]
      ? sb.from('charts').update(row).eq('id', pid).eq('owner_id', me.id).select().single()
      : sb.from('charts').insert(row).select().single();
    return q.then(function (res) {
      if (res.error) { throw res.error; }
      var saved = res.data;
      cloudRows[saved.id] = saved;
      var d2 = loadP(), p2 = findIn(d2, pid), m2 = loadM(me.id);
      if (p2 && saved.id !== pid) {
        p2.id = saved.id;
        if (d2.active === pid) { d2.active = saved.id; }
        setLS(PKEY, JSON.stringify(d2));
        lastRaw = getLS(PKEY);
      }
      m2.cats[saved.id] = saved.category;
      if (p2) { m2.h[saved.id] = hashP(p2); }
      if (pid !== saved.id) { delete m2.h[pid]; if (m2.active === pid) { m2.active = saved.id; } }
      saveM(m2);
    });
  }

  /* watch this browser's Passport for changes made by the Passport window or tools */
  function watch() {
    if (watchTimer || onPC) { return; }
    lastRaw = getLS(PKEY); lastStampRaw = getLS(SKEY); lastActive = loadP().active;
    watchTimer = setInterval(function () { tick(); svTick(); }, 2500);
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') { svFlush(); } });
    window.addEventListener('pagehide', svFlush);
    window.addEventListener('aia-passport-change', function () { setTimeout(tick, 60); });
    window.addEventListener('storage', function (e) { if (e.key === PKEY || e.key === SKEY) { setTimeout(tick, 60); } });
  }
  var pendingStamp = null;
  function tick() {
    var me = who();
    if (!me || syncing) { return; }
    var raw = getLS(PKEY);
    if (raw !== lastRaw) {
      var prevIds = {}, prev = parse(lastRaw, { people: [] }), i;
      for (i = 0; i < (prev.people || []).length; i++) { prevIds[prev.people[i].id] = 1; }
      lastRaw = raw;
      var d = loadP(), m = loadM(me.id), changed = [], removed = [], now = {};
      for (i = 0; i < d.people.length; i++) {
        var p = d.people[i]; now[p.id] = 1;
        if (!m.h[p.id] || m.h[p.id] !== hashP(p)) { changed.push(p.id); }
      }
      if (raw !== null) { for (var k in prevIds) { if (prevIds.hasOwnProperty(k) && !now[k] && isUuid(k) && cloudRows[k]) { removed.push(k); } } }
      if (changed.length || removed.length || d.active !== lastActive) {
        syncing = true; setState('syncing');
        withClient(function (sb) {
          if (!sb) { syncing = false; setState('offline'); return; }
          var chain = pushAll(sb, me, changed);
          for (var j = 0; j < removed.length; j++) {
            (function (rid) {
              chain = chain.then(function () {
                return sb.from('charts').delete().eq('id', rid).eq('owner_id', me.id).then(function (r) {
                  if (r.error) { throw r.error; }
                  delete cloudRows[rid]; var mm = loadM(me.id); delete mm.h[rid]; delete mm.cats[rid]; saveM(mm);
                });
              });
            })(removed[j]);
          }
          chain.then(function () {
            var d3 = loadP(); lastActive = d3.active;
            var m4 = loadM(me.id); m4.active = d3.active; saveM(m4);
            return sb.from('aia_sky').upsert({ user_id: me.id, active_id: isUuid(d3.active) ? d3.active : null, updated_at: new Date().toISOString() }, { onConflict: 'user_id' });
          }).then(function () { syncing = false; setState('saved'); renderPage(); }, function (err) {
            syncing = false; setState('error'); renderPage();
            if (window.console) { console.log('[aiamc] save', err && err.message); }
          });
        });
      }
    }
    var sraw = getLS(SKEY);
    if (sraw !== lastStampRaw && sraw) {
      lastStampRaw = sraw;
      clearTimeout(pendingStamp);
      pendingStamp = setTimeout(function () {
        withClient(function (sb) {
          if (!sb || !who()) { return; }
          sb.from('aia_sky').upsert({ user_id: me.id, stamps: parse(getLS(SKEY), null), updated_at: new Date().toISOString() }, { onConflict: 'user_id' }).then(function () {});
        });
      }, 4000);
    }
  }

  /* ---------- saved work: Rectification Station cases and work in progress ---------- */
  var RKEY = 'rtsCases', RDKEY = 'rtsDraft', SVKEY = 'rts-cases', SVMAX = 1200000;
  var svBusy = false, svAgain = false, svState = '', svLast = null, svCases = null, svTimer = null, svIncoming = false;
  function isObj(x) { return !!x && typeof x === 'object' && !(x instanceof Array); }
  function loadCases() { var c = parse(getLS(RKEY), null); return isObj(c) ? c : {}; }
  function loadDraft() { var d = parse(getLS(RDKEY), null); return isObj(d) ? d : null; }
  function stampOf(x) { var n = x ? +x.savedAt : 0; return isNaN(n) ? 0 : n; }
  function mergeCases(local, cloud) {
    var out = {}, k;
    for (k in cloud) { if (cloud.hasOwnProperty(k) && isObj(cloud[k])) { out[k] = cloud[k]; } }
    for (k in local) { if (local.hasOwnProperty(k) && isObj(local[k]) && (!out[k] || stampOf(local[k]) >= stampOf(out[k]))) { out[k] = local[k]; } }
    return out;
  }
  function svPrint() {
    var d = loadDraft(), dd = '';
    if (d) { delete d.savedAt; dd = JSON.stringify(d); }
    return (getLS(RKEY) || '') + '|' + dd;
  }
  function stationEmpty() { var f = document.getElementById('rts-date'); return !f || !f.value; }
  function refreshCaseList() {
    var sel = document.getElementById('rts-cases');
    if (!sel) { return; }
    var keep = sel.value, c = loadCases(), k, o;
    while (sel.firstChild) { sel.removeChild(sel.firstChild); }
    o = document.createElement('option'); o.value = ''; o.textContent = 'Saved cases...'; sel.appendChild(o);
    for (k in c) { if (c.hasOwnProperty(k)) { o = document.createElement('option'); o.value = k; o.textContent = k; sel.appendChild(o); } }
    sel.value = c[keep] ? keep : '';
  }
  function savesSync(done) {
    var me = who();
    if (!me || onPC) { rtsNote(); if (done) { done(); } return; }
    if (svBusy) { if (done) { setTimeout(function () { savesSync(done); }, 700); } else { svAgain = true; } return; }
    svBusy = true; svState = 'syncing'; rtsNote();
    withClient(function (sb) {
      if (!sb) { svBusy = false; svState = 'offline'; rtsNote(); if (done) { done(); } return; }
      var big = false;
      sb.from('aia_saves').select('data').eq('user_id', me.id).eq('skey', SVKEY).maybeSingle().then(function (res) {
        if (res.error) { throw res.error; }
        var cloud = (res.data && isObj(res.data.data)) ? res.data.data : {};
        var cc = isObj(cloud.cases) ? cloud.cases : {};
        var cd = isObj(cloud.draft) ? cloud.draft : null;
        var local = loadCases();
        var merged = mergeCases(local, cc);
        var k, grew = false, push = false;
        for (k in merged) {
          if (!merged.hasOwnProperty(k)) { continue; }
          if (!local[k] || stampOf(merged[k]) > stampOf(local[k])) { grew = true; }
          if (!cc[k] || stampOf(merged[k]) > stampOf(cc[k])) { push = true; }
        }
        if (grew) { setLS(RKEY, JSON.stringify(merged)); refreshCaseList(); }
        var ld = loadDraft(), draft = ld;
        if (cd && stampOf(cd) > stampOf(ld)) {
          if (stationEmpty()) { setLS(RDKEY, JSON.stringify(cd)); draft = cd; svIncoming = !!document.getElementById('rts-date'); }
          else { draft = ld || cd; }
        }
        if (draft && stampOf(draft) > stampOf(cd)) { push = true; }
        if (!push) { return null; }
        var payload = { cases: merged, draft: draft || null };
        if (JSON.stringify(payload).length > SVMAX) { big = true; return null; }
        return sb.from('aia_saves').upsert({ user_id: me.id, skey: SVKEY, data: payload, updated_at: new Date().toISOString() }, { onConflict: 'user_id,skey' }).then(function (r) { if (r.error) { throw r.error; } });
      }).then(function () {
        svBusy = false; svState = big ? 'big' : 'saved'; svLast = svPrint(); svCases = getLS(RKEY); rtsNote();
        if (svAgain) { svAgain = false; savesSync(); }
        if (done) { done(); }
      }, function (err) {
        svBusy = false; svState = 'error'; rtsNote();
        if (window.console) { console.log('[aiamc] saves', err && err.message); }
        if (done) { done(err); }
      });
    });
  }
  function svTick() {
    if (!who() || onPC || svBusy) { return; }
    var fp = svPrint();
    if (svLast === null) { svLast = fp; svCases = getLS(RKEY); return; }
    if (fp === svLast) { return; }
    svLast = fp;
    var quick = getLS(RKEY) !== svCases;
    svCases = getLS(RKEY);
    clearTimeout(svTimer);
    svTimer = setTimeout(function () { svTimer = null; savesSync(); }, quick ? 1200 : 15000);
  }
  function svFlush() { if (svTimer) { clearTimeout(svTimer); svTimer = null; savesSync(); } }
  /* the line under Save case on the Rectification Station: where the work is kept */
  function rtsNote() {
    var anchor = document.getElementById('rts-caseMsg');
    if (!anchor || !anchor.parentNode) { return; }
    var n = document.getElementById('aiamc-rts-note');
    if (!n) {
      n = document.createElement('p');
      n.id = 'aiamc-rts-note'; n.className = 'rts-note'; n.setAttribute('aria-live', 'polite');
      n.style.cssText = 'margin-top:8px;padding:8px 10px;border:1px solid rgba(14,96,88,.35);border-radius:8px;background:rgba(14,96,88,.06)';
      anchor.parentNode.insertBefore(n, anchor.nextSibling);
      n.addEventListener('click', function (e) {
        if (e.target && e.target.getAttribute && e.target.getAttribute('data-aiamc-reload')) { e.preventDefault(); location.reload(); }
      });
    }
    var me = who(), h;
    if (!me) {
      h = '<b>Saved on this device only.</b> Saved cases and work in progress stay in this browser. <a href="' + PAGE + '" style="color:inherit;font-weight:700">Sign in to My Charts (free)</a> to keep them in your account and open them on any device.';
    } else if (svState === 'error' || svState === 'offline') {
      h = '<b>Signed in as ' + esc(me.email) + '.</b> Could not reach your account just now. Your cases are safe on this device and will save to your account when the connection is back.';
    } else if (svState === 'big') {
      h = '<b>Signed in as ' + esc(me.email) + '.</b> Your saved cases have grown too large for the account. They are safe on this device; use Download case file to back them up.';
    } else if (svState === 'syncing') {
      h = '<b>Signed in as ' + esc(me.email) + '.</b> Saving your cases to your account...';
    } else {
      h = '<b>Signed in as ' + esc(me.email) + '.</b> Saved cases and work in progress are kept in your My Charts account and open on any device you sign in on.';
    }
    if (me && svIncoming && stationEmpty()) {
      h += ' <b>Work in progress from another device is ready.</b> <button type="button" data-aiamc-reload="1">Open it</button>';
    }
    if (n.__h !== h) { n.__h = h; n.innerHTML = h; }
  }
  /* the floating Member Zone button: say plainly which login it is */
  function patchPill() {
    var pill = document.getElementById('aimp-pill');
    if (pill && !pill.__aiamc) { pill.__aiamc = 1; pill.textContent = 'Member Login'; pill.setAttribute('aria-label', 'Member Login for classes'); }
    var pop = document.getElementById('aimp-pop');
    if (pop && !pop.querySelector('[data-aiamc-two]')) {
      var p = document.createElement('p');
      p.setAttribute('data-aiamc-two', '1');
      p.style.cssText = 'margin:10px 0 0;font-size:14px;line-height:1.35';
      p.innerHTML = 'The Member Login opens classes and the Member Zone. Saved charts and saved work use a separate free account, <a href="' + PAGE + '" style="color:inherit;font-weight:700;text-decoration:underline">My Charts</a>.';
      pop.appendChild(p);
    }
  }

  /* ---------- header button (every page) ---------- */
  function hdrCss() {
    if (document.getElementById('aiamc-hcss')) { return; }
    var st = document.createElement('style');
    st.id = 'aiamc-hcss';
    st.textContent =
      '.aiamc-hb{display:inline-flex !important;align-items:center;gap:6px;font-family:' + HEAD + ' !important;font-size:13px !important;letter-spacing:.06em;text-transform:uppercase;line-height:1.1 !important;text-decoration:none !important;' +
      'background:#0E6058 !important;color:#F4EFE4 !important;border:2px solid #E0A526 !important;border-radius:999px;padding:9px 16px !important;white-space:nowrap;box-shadow:0 2px 8px rgba(22,48,42,.25);cursor:pointer}' +
      '.aiamc-hb:hover,.aiamc-hb:focus-visible{background:#4E3F7A !important;color:#FFFFFF !important;outline:none}' +
      '.aiamc-hb small{font-family:' + FONT + ' !important;font-size:12px;text-transform:none;letter-spacing:0;opacity:.92}' +
      '.aiamc-hwrap{display:flex;align-items:center;margin:0 10px}' +
      '.header-display-mobile .aiamc-hwrap{margin:0 0 0 auto;order:99;z-index:5}' +
      '.header-display-mobile .aiamc-hb{font-size:11.5px !important;padding:7px 11px !important}' +
      '.header-display-mobile .aiamc-hb small{display:none}' +
      '.aiamc-mwrap{display:flex;justify-content:center;margin:0 0 14px}' +
      /* beside the Adventures Shop button, which is the header layout shown on every screen size */
      '.header-display-mobile .aiashop-wrap{gap:8px;position:absolute;right:0;top:50%;transform:translateY(-50%);margin:0}' +
      '.aiamc-swrap{display:flex;align-items:center}' +
      '.header-display-mobile .aiamc-swrap .aiamc-hb{font-size:12px !important;padding:7px 14px !important;box-shadow:none}' +
      '.header-display-mobile .aiamc-swrap .aiamc-hb small{display:inline;font-size:12.5px}' +
      '@media (max-width:1100px){.header-display-mobile .aiamc-swrap .aiamc-hb .aiamc-x{display:none}}' +
      /* tablets and phones: the two buttons stack at the right */
      '@media (max-width:900px){.header-display-mobile .aiashop-wrap{flex-direction:column;align-items:flex-end;gap:4px}' +
      '.header-display-mobile .aiamc-swrap .aiamc-hb{font-size:10.5px !important;letter-spacing:.04em;padding:4px 9px !important;border-width:1px !important}' +
      '.header-display-mobile .aiamc-swrap .aiamc-hb small{font-size:11px}' +
      '.header-display-mobile .aiashop-wrap .aiashop-hb{font-size:10.5px !important;padding:4px 9px !important;letter-spacing:.04em}}' +
      /* phones: the logo sits beside the menu button and shrinks a little so nothing overlaps */
      '@media (max-width:480px){html body .header .header-display-mobile .header-title-logo{text-align:left !important;padding-right:0 !important}}' +
      '@media (max-width:400px){html body .header .header-display-mobile .header-title-logo a{transform:scale(.8);transform-origin:left center}}' +
      '@media (max-width:345px){html body .header .header-display-mobile .header-title-logo a{transform:scale(.6)}}' +
      '.aiamc-mwrap .aiamc-hb{font-size:15px !important;padding:12px 22px !important}';
    document.head.appendChild(st);
  }
  function hdrHTML(cls) {
    var me = who();
    return me ? '<a class="aiamc-hb ' + cls + '" href="' + PAGE + '" data-aiamc-h="in">My Charts <small>| Signed in</small></a>'
      : '<a class="aiamc-hb ' + cls + '" href="' + PAGE + '" data-aiamc-h="out">My Charts <small>| Sign in<span class="aiamc-x"> to save your work</span></small></a>';
  }
  function placeHeader() {
    hdrCss();
    var want = who() ? 'in' : 'out';
    var spots = [
      { sel: '.header-display-desktop .header-actions--right', before: '.header-actions-action--cta', cls: 'aiamc-hwrap' },
      { sel: '.header-display-mobile .aiashop-wrap', before: '.aiashop-hb', cls: 'aiamc-swrap' },
      { sel: '.header-display-mobile', before: null, cls: 'aiamc-hwrap', unless: '.aiashop-wrap' },
      { sel: '.header-menu .header-menu-cta', before: null, cls: 'aiamc-mwrap', prepend: true }
    ];
    var placed = 0;
    for (var i = 0; i < spots.length; i++) {
      var hosts = document.querySelectorAll(spots[i].sel);
      for (var j = 0; j < hosts.length; j++) {
        var h = hosts[j];
        if (spots[i].unless && h.querySelector(spots[i].unless)) { continue; }
        var ex = h.querySelector(':scope > .aiamc-hwrap, :scope > .aiamc-mwrap, :scope > .aiamc-swrap');
        if (ex) {
          var a = ex.querySelector('[data-aiamc-h]');
          if (a && a.getAttribute('data-aiamc-h') === want) { placed++; continue; }
          ex.parentNode.removeChild(ex);
        }
        var w = document.createElement('div');
        w.className = spots[i].cls;
        w.innerHTML = hdrHTML('');
        var ref = spots[i].before ? h.querySelector(spots[i].before) : null;
        if (ref && ref.parentNode === h) { h.insertBefore(w, ref); }
        else if (spots[i].prepend) { h.insertBefore(w, h.firstChild); }
        else { h.appendChild(w); }
        placed++;
      }
    }
    return placed;
  }
  function refreshHeader() { try { placeHeader(); } catch (e) {} try { patchPassport(); } catch (e2) {} try { rtsNote(); patchPill(); } catch (e3) {} renderPage(); }

  /* ---------- Passport window and tool chips ---------- */
  function patchShadow(root) {
    if (!root) { return; }
    var me = who();
    var note = root.querySelector('.aia-sp-note');
    if (note && !note.getAttribute('data-aiamc')) {
      note.setAttribute('data-aiamc', '1');
      if (me) {
        note.innerHTML = 'Signed in. Your charts are saved to your My Charts account (' + esc(me.email) + ') and ready on every device you sign in on. <a href="' + PAGE + '" style="color:inherit;font-weight:600">Open My Charts</a>';
        var wipe = root.querySelector('[data-act="wipe"]');
        if (wipe) { wipe.style.display = 'none'; }
      } else {
        note.innerHTML = 'Saved on this device only. Right now these charts live in this browser. <a href="' + PAGE + '" style="color:inherit;font-weight:700">Sign in to My Charts (free)</a> to keep them on every device and never lose them.';
      }
    }
    var chip = root.querySelector('.c');
    if (chip && !chip.querySelector('[data-aiamc-chip]')) {
      var a = document.createElement('a');
      a.setAttribute('data-aiamc-chip', '1');
      a.href = PAGE;
      a.style.cssText = 'color:inherit;font-size:14.5px;margin-left:auto';
      a.textContent = me ? 'Signed in | My Charts' : 'On this device only | Sign in to save';
      chip.appendChild(a);
    }
  }
  var spObs = null;
  function patchPassport() {
    var host = document.getElementById('aia-sp-host');
    if (host && host.shadowRoot) {
      patchShadow(host.shadowRoot);
      if (!host.__aiamc && window.MutationObserver) {
        host.__aiamc = 1;
        new MutationObserver(function () { patchShadow(host.shadowRoot); }).observe(host.shadowRoot, { childList: true, subtree: true });
      }
    }
    var chips = document.querySelectorAll('[data-aia-sp-chip]');
    for (var i = 0; i < chips.length; i++) { if (chips[i].shadowRoot) { patchShadow(chips[i].shadowRoot); } }
  }

  /* open a saved chart on the Birth Chart Calculator */
  function arriveOpen() {
    var want = null;
    try { want = window.sessionStorage.getItem(OPEN_FLAG); } catch (e) {}
    if (!want) { return; }
    var n = 0;
    var t = setInterval(function () {
      n++;
      var ok = 0;
      if (window.AIAPassport && window.AIAPassport.fill) { try { ok = window.AIAPassport.fill(); } catch (e2) { ok = 0; } }
      if (ok || n > 40) {
        clearInterval(t);
        try { window.sessionStorage.removeItem(OPEN_FLAG); } catch (e3) {}
        if (ok) { toast('Filled in ' + want + '. Check the details, then calculate.'); }
      }
    }, 400);
  }
  function toast(text) {
    var d = document.createElement('div');
    d.setAttribute('role', 'status');
    d.style.cssText = 'position:fixed;left:50%;top:84px;transform:translateX(-50%);z-index:99999;max-width:92vw;font-family:' + FONT + ';font-size:16px;background:#F4EFE4;color:#16302A;border:2px solid #0E6058;border-radius:12px;padding:10px 16px;box-shadow:0 6px 20px rgba(0,0,0,.2)';
    d.textContent = text;
    document.body.appendChild(d);
    setTimeout(function () { if (d.parentNode) { d.parentNode.removeChild(d); } }, 5000);
  }

  /* ---------- Big Three (Astronomy Engine, in the browser) ---------- */
  var SIGNS = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
  var GLYPH = ['\u2648', '\u2649', '\u264A', '\u264B', '\u264C', '\u264D', '\u264E', '\u264F', '\u2650', '\u2651', '\u2652', '\u2653'];
  for (var gi = 0; gi < GLYPH.length; gi++) { GLYPH[gi] += '\uFE0E'; }
  function signOf(lon) { lon = ((lon % 360) + 360) % 360; return { i: Math.floor(lon / 30), deg: Math.floor(lon % 30) }; }
  function offsetFor(p) {
    if (window.AIAPassport && window.AIAPassport.offsetFor) { try { return window.AIAPassport.offsetFor(p); } catch (e) {} }
    if (p.manualOffset !== '' && !isNaN(parseFloat(p.manualOffset))) { return parseFloat(p.manualOffset); }
    return null;
  }
  var b3cache = {};
  function bigThree(p) {
    var A = window.Astronomy;
    if (!A || !p.date) { return null; }
    var key = hashP(p);
    if (b3cache[key]) { return b3cache[key]; }
    var off = offsetFor(p);
    var timed = !p.noTime && p.time && off !== null;
    var b = p.date.split('-'), t = timed ? p.time.split(':') : ['12', '00'];
    var ms = Date.UTC(+b[0], +b[1] - 1, +b[2], +t[0], +t[1]) - (off === null ? 0 : off) * 3600000;
    try {
      var at = A.MakeTime(new Date(ms));
      var out = { sun: signOf(A.SunPosition(at).elon), moon: signOf(A.EclipticGeoMoon(at).lon), asc: null, moonSure: true };
      if (!timed) {
        var m0 = signOf(A.EclipticGeoMoon(A.MakeTime(new Date(ms - 12 * 3600000))).lon).i;
        var m1 = signOf(A.EclipticGeoMoon(A.MakeTime(new Date(ms + 12 * 3600000))).lon).i;
        out.moonSure = (m0 === m1);
      }
      if (timed && p.lat !== '' && p.lon !== '') {
        var lst = ((A.SiderealTime(at) * 15 + p.lon) % 360 + 360) % 360;
        var eps = (A.e_tilt ? A.e_tilt(at).tobl : 23.4393) * Math.PI / 180;
        var th = lst * Math.PI / 180, phi = p.lat * Math.PI / 180;
        var asc = Math.atan2(Math.cos(th), -(Math.sin(th) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps))) * 180 / Math.PI;
        out.asc = signOf(asc);
      }
      b3cache[key] = out;
      return out;
    } catch (e) { return null; }
  }

  /* ---------- My Charts page ---------- */
  var CATS = [['all', 'All charts'], ['self', 'Me'], ['family', 'Family'], ['friend', 'Friends'], ['partner', 'Partners'], ['client', 'Clients'], ['other', 'Other']];
  var view = { tab: 'up', filter: 'all', q: '', msg: null, busy: false, sure: null };
  var recovery = /type=recovery/.test(String(location.hash || ''));
  function pageCss() {
    return '' +
      '#aia-mycharts{all:initial;display:block}' +
      '.aiamc{font-family:' + FONT + ' !important;color:#16302A !important;background:#F4EFE4 !important;border:1px solid #C9B98F;border-radius:18px;padding:26px clamp(16px,4vw,40px) 30px;max-width:1180px;margin:0 auto;box-sizing:border-box;font-size:18px;line-height:1.5}' +
      '.aiamc *{box-sizing:border-box}' +
      '.aiamc h1,.aiamc h2,.aiamc h3{font-family:' + HEAD + ' !important;color:#16302A !important;font-weight:600;letter-spacing:.03em;margin:0 0 8px;line-height:1.2}' +
      '.aiamc h1{font-size:clamp(26px,4vw,38px)}.aiamc h2{font-size:22px}.aiamc h3{font-size:18px}' +
      '.aiamc p{margin:0 0 10px;color:#16302A !important;font-family:' + FONT + ' !important}' +
      '.aiamc a{color:#0E6058 !important}' +
      '.aiamc-kick{font-family:' + HEAD + ' !important;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:#4E3F7A !important;margin:0 0 6px}' +
      '.aiamc-grid2{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:28px;align-items:start}' +
      '@media (max-width:820px){.aiamc-grid2{grid-template-columns:1fr}}' +
      '.aiamc-list{list-style:none;padding:0;margin:14px 0}.aiamc-list li{padding:8px 0 8px 30px;position:relative;border-bottom:1px dashed #C9B98F}' +
      '.aiamc-list li:before{content:"";position:absolute;left:6px;top:15px;width:12px;height:12px;border-radius:50%;background:#0E6058;box-shadow:0 0 0 3px #C9E1DD}' +
      '.aiamc-card{background:#FFFDF8 !important;border:1px solid #C9B98F;border-radius:14px;padding:18px}' +
      '.aiamc-tabs{display:flex;gap:6px;margin:0 0 14px}' +
      '.aiamc-tab{flex:1;font-family:' + HEAD + ' !important;font-size:14px;letter-spacing:.05em;padding:10px;border-radius:10px;border:1px solid #0E6058;background:transparent;color:#0E6058;cursor:pointer}' +
      '.aiamc-tab.on{background:#0E6058;color:#F4EFE4}' +
      '.aiamc label{display:block;margin:0 0 10px;font-size:16px}' +
      '.aiamc input,.aiamc select{display:block;width:100%;font-family:' + FONT + ' !important;font-size:17px;color:#16302A !important;background:#FFFFFF !important;border:1.5px solid #8C8270;border-radius:9px;padding:10px 12px;margin-top:4px}' +
      '.aiamc input:focus,.aiamc select:focus,.aiamc button:focus-visible,.aiamc a:focus-visible{outline:3px solid #4E3F7A;outline-offset:2px}' +
      '.aiamc-btn{font-family:' + HEAD + ' !important;font-size:14px;letter-spacing:.05em;border-radius:999px;padding:10px 18px;border:1.5px solid #0E6058;background:#0E6058;color:#F4EFE4 !important;cursor:pointer;text-decoration:none !important;display:inline-block;line-height:1.2}' +
      '.aiamc-btn.big{width:100%;font-size:16px;padding:13px}' +
      '.aiamc-btn.q{background:transparent;color:#0E6058 !important}' +
      '.aiamc-btn.w{background:transparent;color:#8A2F2F !important;border-color:#8A2F2F}' +
      '.aiamc-btn.sm{font-size:12.5px;padding:7px 12px}' +
      '.aiamc-btn[disabled]{opacity:.6;cursor:wait}' +
      '.aiamc-link{background:none;border:0;padding:0;color:#0E6058;text-decoration:underline;cursor:pointer;font-family:' + FONT + ' !important;font-size:16px}' +
      '.aiamc-msg{border-radius:10px;padding:10px 12px;margin:0 0 12px;font-size:16px}' +
      '.aiamc-msg.ok{background:#E3F0EC;border:1px solid #0E6058}.aiamc-msg.err{background:#F6E4E1;border:1px solid #8A2F2F}' +
      '.aiamc-top{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end;justify-content:space-between;margin:0 0 16px}' +
      '.aiamc-sync{font-size:14px;color:#4E3F7A !important}' +
      '.aiamc-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 14px}' +
      '.aiamc-bar input{width:auto;flex:1 1 200px;margin:0}' +
      '.aiamc-chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 16px}' +
      '.aiamc-chip{font-family:' + FONT + ' !important;font-size:15px;padding:6px 12px;border-radius:999px;border:1px solid #8C8270;background:#FFFDF8;color:#16302A;cursor:pointer}' +
      '.aiamc-chip.on{background:#4E3F7A;border-color:#4E3F7A;color:#FFFFFF}' +
      '.aiamc-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:14px}' +
      '.aiamc-c{background:#FFFDF8 !important;border:1px solid #C9B98F;border-radius:14px;padding:14px 16px;display:flex;flex-direction:column;gap:6px}' +
      '.aiamc-c.main{border:2px solid #0E6058}' +
      '.aiamc-cn{font-family:' + HEAD + ' !important;font-size:18px;font-weight:600;display:flex;gap:8px;align-items:center;flex-wrap:wrap}' +
      '.aiamc-tag{font-family:' + FONT + ' !important;font-size:12.5px;letter-spacing:.04em;background:#0E6058;color:#F4EFE4;border-radius:999px;padding:2px 9px;font-weight:400}' +
      '.aiamc-meta{font-size:15.5px;color:#3B4A44 !important}' +
      '.aiamc-b3{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0}' +
      '.aiamc-b3 span{font-size:15px;background:#E8F1EE;border:1px solid #9FC7BF;border-radius:8px;padding:3px 8px}' +
      '.aiamc-b3 b{font-family:' + HEAD + ' !important;font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;color:#0E6058;margin-right:4px;font-weight:600}' +
      '.aiamc-acts{display:flex;flex-wrap:wrap;gap:6px;margin-top:auto;padding-top:6px}' +
      '.aiamc-c select{font-size:14.5px;padding:5px 8px;width:auto;display:inline-block;margin:0}' +
      '.aiamc-empty{text-align:center;padding:28px 14px;border:2px dashed #C9B98F;border-radius:14px}' +
      '.aiamc-tools{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;margin:8px 0 0}' +
      '.aiamc-tools a{display:block;text-decoration:none !important;background:#FFFDF8;border:1px solid #C9B98F;border-radius:12px;padding:12px 14px;color:#16302A !important}' +
      '.aiamc-tools a b{display:block;font-family:' + HEAD + ' !important;font-size:14.5px;letter-spacing:.03em;color:#0E6058;font-weight:600}' +
      '.aiamc-tools a span{font-size:15px}' +
      '.aiamc-sec{margin:28px 0 0;padding:20px 0 0;border-top:1px solid #C9B98F}' +
      '.aiamc details{background:#FFFDF8;border:1px solid #C9B98F;border-radius:12px;padding:10px 14px;margin:0 0 10px}' +
      '.aiamc summary{cursor:pointer;font-family:' + HEAD + ' !important;font-size:15px;letter-spacing:.03em}' +
      '.aiamc-small{font-size:15px;color:#3B4A44 !important}' +
      'html.aia-rc-dark .aiamc{background:#1C2B27 !important;color:#EDE6D6 !important;border-color:#4C625A}' +
      'html.aia-rc-dark .aiamc h1,html.aia-rc-dark .aiamc h2,html.aia-rc-dark .aiamc h3,html.aia-rc-dark .aiamc p,html.aia-rc-dark .aiamc-meta,html.aia-rc-dark .aiamc-small{color:#EDE6D6 !important}' +
      'html.aia-rc-dark .aiamc-card,html.aia-rc-dark .aiamc-c,html.aia-rc-dark .aiamc-tools a,html.aia-rc-dark .aiamc details,html.aia-rc-dark .aiamc-chip{background:#22342F !important;color:#EDE6D6 !important;border-color:#4C625A}' +
      'html.aia-rc-dark .aiamc a,html.aia-rc-dark .aiamc-tools a b,html.aia-rc-dark .aiamc-b3 b,html.aia-rc-dark .aiamc-link{color:#8FD3C6 !important}' +
      'html.aia-rc-dark .aiamc-b3 span{background:#24382F;border-color:#4C625A}' +
      'html.aia-rc-dark .aiamc-kick,html.aia-rc-dark .aiamc-sync{color:#C9B8F0 !important}';
  }
  var TOOLS = [
    ['/chart-calculation-station', 'Birth Chart Calculator', 'Your full chart wheel, positions and aspects'],
    ['/adventures-in-chart-themes', 'Chart Themes', 'The archetypes and themes in your chart'],
    ['/love', 'Adventures in Love', 'Compare two saved charts for love or friendship'],
    ['/transit-study-center', 'Adventures in Transits', 'What the sky is doing to your chart now'],
    ['/progressions-center', 'Progression Station', 'How your chart has grown up'],
    ['/astrocartography', 'Destination Station', 'Your astrocartography map and relocation chart'],
    ['/rising-signs', 'Adventures in Rising Signs', 'Your Ascendant up close'],
    ['/human-design', 'Adventures in Human Design', 'Your Human Design bodygraph'],
    ['/numerology', 'Adventures in Numerology', 'Your numbers from your birth date and name'],
    ['/vedic-classroom-hub', 'Adventures in Vedic Astrology', 'Your sidereal chart and nakshatras'],
    ['/rectification-station', 'Rectification Station', 'Not sure of your birth time? Start here'],
    ['/adventures-in-astro-ancestry', 'Adventures in Astro Ancestry', 'Your family tree in astrology']
  ];
  function msgHTML() { return view.msg ? '<div class="aiamc-msg ' + (view.msg.ok ? 'ok' : 'err') + '" role="status">' + esc(view.msg.ok || view.msg.err) + '</div>' : ''; }
  function prettyDate(iso) {
    if (!iso) { return ''; }
    var b = iso.split('-'), M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return M[+b[1] - 1] + ' ' + (+b[2]) + ', ' + b[0];
  }
  function prettyTime(p) {
    if (p.noTime || !p.time) { return 'Birth time unknown'; }
    var t = p.time.split(':'), h = +t[0];
    return (h % 12 === 0 ? 12 : h % 12) + ':' + t[1] + ' ' + (h >= 12 ? 'PM' : 'AM');
  }

  function signedOutHTML() {
    var local = loadP().people.length;
    var h = '<div class="aiamc-grid2"><div>' +
      '<p class="aiamc-kick">Free account</p><h1>My Charts</h1>' +
      '<p>Save your birth chart and the charts of everyone you care about, then open any of them on any chart tool with one tap. Free, private, and ready on your phone, tablet and computer.</p>' +
      '<ul class="aiamc-list">' +
      '<li><b>Save up to 300 charts</b> | you, family, friends, partners and clients, sorted into groups</li>' +
      '<li><b>One tap to fill in any tool</b> | no more retyping birth dates, times and cities</li>' +
      '<li><b>Your Big Three at a glance</b> | Sun, Moon and Rising for every saved chart</li>' +
      '<li><b>Your Adventure Passport stamps</b> | kept safe in your account as you explore</li>' +
      '<li><b>Your Rectification Station cases</b> | saved cases and work in progress, ready on any device</li>' +
      '<li><b>The same login</b> works for the Practitioner Center</li>' +
      '</ul>' +
      (local ? '<p class="aiamc-small">You have ' + local + ' chart' + (local === 1 ? '' : 's') + ' saved in this browser. Sign up or log in and ' + (local === 1 ? 'it moves' : 'they move') + ' into your account automatically.</p>' : '') +
      '</div><div class="aiamc-card">';
    if (recovery) {
      h += '<h2>Choose a new password</h2>' + msgHTML() +
        '<label>New password (8 or more characters)<input id="aiamc-npw" type="password" autocomplete="new-password"></label>' +
        '<button class="aiamc-btn big" data-mc="setpw"' + (view.busy ? ' disabled' : '') + '>Save new password</button>';
      return h + '</div></div>';
    }
    h += '<div class="aiamc-tabs" role="tablist">' +
      '<button class="aiamc-tab' + (view.tab === 'up' ? ' on' : '') + '" role="tab" aria-selected="' + (view.tab === 'up') + '" data-mc="tab-up">Sign Up Free</button>' +
      '<button class="aiamc-tab' + (view.tab === 'in' ? ' on' : '') + '" role="tab" aria-selected="' + (view.tab === 'in') + '" data-mc="tab-in">Log In</button></div>' + msgHTML();
    if (view.tab === 'up') {
      h += '<label>Your first name<input id="aiamc-name" type="text" autocomplete="given-name" maxlength="60"></label>' +
        '<label>Email<input id="aiamc-email" type="email" autocomplete="email" inputmode="email"></label>' +
        '<label>Create a password (8 or more characters)<input id="aiamc-pw" type="password" autocomplete="new-password"></label>' +
        '<button class="aiamc-btn big" data-mc="signup"' + (view.busy ? ' disabled' : '') + '>' + (view.busy ? 'One moment...' : 'Create my free account') + '</button>' +
        '<p class="aiamc-small" style="margin-top:10px">Already have an account? <button class="aiamc-link" data-mc="tab-in">Log in</button></p>';
    } else if (view.tab === 'in') {
      h += '<label>Email<input id="aiamc-email" type="email" autocomplete="email" inputmode="email"></label>' +
        '<label>Password<input id="aiamc-pw" type="password" autocomplete="current-password"></label>' +
        '<button class="aiamc-btn big" data-mc="signin"' + (view.busy ? ' disabled' : '') + '>' + (view.busy ? 'One moment...' : 'Log in') + '</button>' +
        '<p class="aiamc-small" style="margin-top:10px"><button class="aiamc-link" data-mc="tab-forgot">Forgot your password?</button></p>';
    } else {
      h += '<label>Email<input id="aiamc-email" type="email" autocomplete="email" inputmode="email"></label>' +
        '<button class="aiamc-btn big" data-mc="forgot"' + (view.busy ? ' disabled' : '') + '>Email me a reset link</button>' +
        '<p class="aiamc-small" style="margin-top:10px"><button class="aiamc-link" data-mc="tab-in">Back to log in</button></p>';
    }
    h += '<p class="aiamc-small" style="margin-top:12px"><b>Two logins, two jobs.</b> My Charts keeps your saved charts and saved work. The Member Login opens classes and the Member Zone. They are separate accounts; you can use the same email for both.</p>';
    h += '<p class="aiamc-small" style="margin-top:12px">Only you can see your saved charts. The one chart you mark as your own (Me) is visible to Adventures In Astrology so Rev. Marisa can help you with readings. We never sell or share your details.</p>';
    return h + '</div></div>';
  }

  function signedInHTML(me) {
    var d = loadP(), m = loadM(me.id), act = activeOf(d);
    var st = syncState === 'syncing' ? 'Saving to your account...' : syncState === 'error' ? 'Could not reach your account just now. Your charts are safe in this browser and will save when the connection is back.' : syncState === 'offline' ? 'Offline. Changes will save when you are back online.' : 'All charts saved to your account.';
    var h = '<div class="aiamc-top"><div><p class="aiamc-kick">My Charts</p><h1>Welcome, ' + esc(me.name) + '</h1>' +
      '<p class="aiamc-sync" aria-live="polite">' + esc(st) + '</p>' +
      '<p class="aiamc-small">Signed in as ' + esc(me.email) + '. Your Rectification Station cases are kept here too. Classes use the separate <a href="/aia-meetup-member-portal" style="color:inherit">Member Login</a>.</p></div>' +
      '<div class="aiamc-bar" style="margin:0"><button class="aiamc-btn" data-mc="add">Add a chart</button><button class="aiamc-btn q" data-mc="stamps">My Stamps</button><button class="aiamc-btn q" data-mc="signout">Log out</button></div></div>' + msgHTML();
    var counts = { all: d.people.length };
    var i, p, c;
    for (i = 0; i < d.people.length; i++) { c = m.cats[d.people[i].id] || 'other'; counts[c] = (counts[c] || 0) + 1; }
    if (d.people.length > 4) {
      h += '<div class="aiamc-bar"><input id="aiamc-q" type="search" placeholder="Search your charts by name or city" value="' + esc(view.q) + '" aria-label="Search your charts"></div>';
    }
    h += '<div class="aiamc-chips" role="group" aria-label="Chart groups">';
    for (i = 0; i < CATS.length; i++) {
      if (CATS[i][0] !== 'all' && !counts[CATS[i][0]]) { continue; }
      h += '<button class="aiamc-chip' + (view.filter === CATS[i][0] ? ' on' : '') + '" data-mc="filter" data-v="' + CATS[i][0] + '">' + CATS[i][1] + ' (' + (counts[CATS[i][0]] || 0) + ')</button>';
    }
    h += '</div>';
    if (!d.people.length) {
      h += '<div class="aiamc-empty"><h2>Start with your own chart</h2><p>Add your birth date, time and city once. After that, every chart tool on the site can fill it in for you.</p><button class="aiamc-btn" data-mc="add">Add my chart</button></div>';
    } else {
      var q = view.q.toLowerCase(), shown = 0;
      h += '<div class="aiamc-cards">';
      for (i = 0; i < d.people.length; i++) {
        p = d.people[i]; c = m.cats[p.id] || 'other';
        if (view.filter !== 'all' && c !== view.filter) { continue; }
        if (q && (String(p.name) + ' ' + String(p.place)).toLowerCase().indexOf(q) === -1) { continue; }
        shown++;
        var isMain = act && act.id === p.id;
        var b3 = bigThree(p);
        h += '<div class="aiamc-c' + (isMain ? ' main' : '') + '">' +
          '<div class="aiamc-cn">' + esc(p.name || 'My chart') + (isMain ? '<span class="aiamc-tag">Main</span>' : '') + '</div>' +
          '<div class="aiamc-meta">' + esc(prettyDate(p.date)) + ' | ' + esc(prettyTime(p)) + (p.place ? '<br>' + esc(p.place) : '') + '</div>';
        if (b3) {
          h += '<div class="aiamc-b3"><span><b>Sun</b>' + GLYPH[b3.sun.i] + ' ' + SIGNS[b3.sun.i] + '</span>' +
            '<span><b>Moon</b>' + GLYPH[b3.moon.i] + ' ' + SIGNS[b3.moon.i] + (b3.moonSure ? '' : '?') + '</span>' +
            (b3.asc ? '<span><b>Rising</b>' + GLYPH[b3.asc.i] + ' ' + SIGNS[b3.asc.i] + '</span>' : '') + '</div>';
        }
        h += '<label class="aiamc-small" style="margin:2px 0 0">Group <select data-mc="cat" data-id="' + esc(p.id) + '" aria-label="Group for ' + esc(p.name || 'this chart') + '">';
        for (var k = 1; k < CATS.length; k++) { h += '<option value="' + CATS[k][0] + '"' + (c === CATS[k][0] ? ' selected' : '') + '>' + CATS[k][1] + '</option>'; }
        h += '</select></label><div class="aiamc-acts">' +
          '<button class="aiamc-btn sm" data-mc="open" data-id="' + esc(p.id) + '">Open chart</button>' +
          (isMain ? '' : '<button class="aiamc-btn sm q" data-mc="main" data-id="' + esc(p.id) + '">Make main</button>') +
          '<button class="aiamc-btn sm q" data-mc="edit" data-id="' + esc(p.id) + '">Edit</button>' +
          '<button class="aiamc-btn sm w" data-mc="del" data-id="' + esc(p.id) + '">' + (view.sure === 'del:' + p.id ? 'Tap again to remove' : 'Remove') + '</button>' +
          '</div></div>';
      }
      h += '</div>';
      if (!shown) { h += '<p class="aiamc-small" style="margin-top:10px">No charts match. <button class="aiamc-link" data-mc="clearq">Show all charts</button></p>'; }
    }
    h += '<div class="aiamc-sec"><h2>Use your charts</h2><p class="aiamc-small">On every tool, tap <b>Use my Passport</b> and pick a saved chart. Your main chart is filled in first.</p><div class="aiamc-tools">';
    for (i = 0; i < TOOLS.length; i++) { h += '<a href="' + TOOLS[i][0] + '"><b>' + esc(TOOLS[i][1]) + '</b><span>' + esc(TOOLS[i][2]) + '</span></a>'; }
    h += '</div></div>';
    h += '<div class="aiamc-sec"><h2>Your account</h2>' +
      '<p class="aiamc-small">Signed in as ' + esc(me.email) + '. The same login opens the <a href="/practitioner-center">Practitioner Center</a>.</p>' +
      '<details><summary>Change your name</summary><label>Name<input id="aiamc-rename" type="text" maxlength="60" value="' + esc(me.name) + '"></label><button class="aiamc-btn sm" data-mc="rename">Save name</button></details>' +
      '<details><summary>Change your password</summary><label>New password (8 or more characters)<input id="aiamc-npw" type="password" autocomplete="new-password"></label><button class="aiamc-btn sm" data-mc="setpw">Save new password</button></details>' +
      '<details><summary>Delete my account</summary><p class="aiamc-small">This deletes your account and every chart saved in it. Charts in this browser are cleared too. This cannot be undone.</p><button class="aiamc-btn sm w" data-mc="delme">' + (view.sure === 'delme' ? 'Tap again to delete everything' : 'Delete my account') + '</button></details>' +
      '<p class="aiamc-small">Only you can see your saved charts. The chart in the Me group is visible to Adventures In Astrology so Rev. Marisa can help you with readings. We never sell or share your details.</p></div>';
    return h;
  }

  var aeWanted = false;
  function loadAE() {
    if (aeWanted || window.Astronomy) { return; }
    aeWanted = true;
    loadScript(AE_LIB, function () { return !!(window.Astronomy && window.Astronomy.MakeTime); }, function () { renderPage(); });
  }

  var rendering = false;
  function renderPage() {
    var mount = document.getElementById('aia-mycharts');
    if (!mount || rendering) { return; }
    var ae = document.activeElement, focusId = ae && ae.id && mount.contains(ae) ? ae.id : null;
    var caret = focusId && ae.selectionStart != null ? ae.selectionStart : null;
    var keep = {};
    var ins = mount.querySelectorAll('input');
    for (var i = 0; i < ins.length; i++) { if (ins[i].id) { keep[ins[i].id] = ins[i].value; } }
    var openD = [];
    var ds = mount.querySelectorAll('details');
    for (var j = 0; j < ds.length; j++) { openD.push(ds[j].open); }
    rendering = true;
    var me = who();
    if (!window.Astronomy) { loadAE(); }
    mount.innerHTML = '<style>' + pageCss() + '</style><div class="aiamc">' + ((me && !recovery) ? signedInHTML(me) : signedOutHTML()) + '</div>';
    for (var id in keep) { if (keep.hasOwnProperty(id)) { var el = document.getElementById(id); if (el && id !== 'aiamc-rename') { el.value = keep[id]; } } }
    var ds2 = mount.querySelectorAll('details');
    for (var k = 0; k < ds2.length && k < openD.length; k++) { ds2[k].open = openD[k]; }
    if (focusId) { var f = document.getElementById(focusId); if (f) { f.focus(); if (caret != null && f.setSelectionRange) { try { f.setSelectionRange(caret, caret); } catch (e) {} } } }
    rendering = false;
  }

  function val(id) { var el = document.getElementById(id); return el ? trim(el.value) : ''; }
  function fail(err) {
    view.busy = false;
    var t = String((err && err.message) || err || 'Something went wrong.');
    if (/invalid login/i.test(t)) { t = 'That email and password do not match. Check them, or tap Forgot your password.'; }
    else if (/already registered|already exists/i.test(t)) { t = 'That email already has an account. Tap Log In instead.'; view.tab = 'in'; }
    else if (/password/i.test(t) && /6|8|short|weak/i.test(t)) { t = 'Please use a password with at least 8 characters.'; }
    else if (/practitioner account/i.test(t)) { t = 'This login also holds a Practitioner Center account with client files, so it cannot be deleted here. Please email adventuresastrology@gmail.com and Rev. Marisa will help.'; }
    else if (/chart limit/i.test(t)) { t = 'Your account is full (300 charts). Remove a chart to add another.'; }
    view.msg = { err: t };
    renderPage();
  }
  function afterSignIn() {
    view.busy = false; view.msg = null; recovery = false;
    refreshHeader();
    fullSync(function () { renderPage(); refreshHeader(); });
    savesSync();
    watch();
  }
  function clickPage(e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-mc]') : null;
    if (!b || b.tagName === 'SELECT') { return; }
    var act = b.getAttribute('data-mc'), id = b.getAttribute('data-id');
    e.preventDefault();
    if (act !== 'del' && act !== 'delme') { view.sure = null; }
    if (act === 'tab-up' || act === 'tab-in' || act === 'tab-forgot') { view.tab = act.slice(4); view.msg = null; renderPage(); return; }
    if (act === 'filter') { view.filter = b.getAttribute('data-v'); renderPage(); return; }
    if (act === 'clearq') { view.q = ''; view.filter = 'all'; renderPage(); return; }
    if (act === 'signup') {
      var nm = val('aiamc-name'), em = val('aiamc-email'), pw = document.getElementById('aiamc-pw').value;
      if (!nm) { fail('Please add your first name.'); return; }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { fail('Please enter a valid email address.'); return; }
      if (pw.length < 8) { fail('Please use a password with at least 8 characters.'); return; }
      view.busy = true; view.msg = null; renderPage();
      withClient(function (sb) {
        if (!sb) { fail('The sign-up service could not be reached. Please try again in a moment.'); return; }
        sb.auth.signUp({ email: em, password: pw, options: { data: { display_name: nm }, emailRedirectTo: location.origin + PAGE } }).then(function (r) {
          if (r.error) { throw r.error; }
          if (r.data && r.data.session) { afterSignIn(); }
          else { view.busy = false; view.tab = 'in'; view.msg = { ok: 'Almost there. Check your email to confirm your account, then log in here.' }; renderPage(); }
        }).catch(fail);
      });
      return;
    }
    if (act === 'signin') {
      var em2 = val('aiamc-email'), pw2 = document.getElementById('aiamc-pw').value;
      if (!em2 || !pw2) { fail('Please enter your email and password.'); return; }
      view.busy = true; view.msg = null; renderPage();
      withClient(function (sb) {
        if (!sb) { fail('The login service could not be reached. Please try again in a moment.'); return; }
        sb.auth.signInWithPassword({ email: em2, password: pw2 }).then(function (r) { if (r.error) { throw r.error; } afterSignIn(); }).catch(fail);
      });
      return;
    }
    if (act === 'forgot') {
      var em3 = val('aiamc-email');
      if (!em3) { fail('Please enter your email.'); return; }
      view.busy = true; renderPage();
      withClient(function (sb) {
        if (!sb) { fail('The service could not be reached. Please try again in a moment.'); return; }
        sb.auth.resetPasswordForEmail(em3, { redirectTo: location.origin + PAGE }).then(function (r) {
          if (r.error) { throw r.error; }
          view.busy = false; view.msg = { ok: 'If that email has an account, a reset link is on its way. Open it on this device.' }; renderPage();
        }).catch(fail);
      });
      return;
    }
    if (act === 'setpw') {
      var np = document.getElementById('aiamc-npw').value;
      if (np.length < 8) { fail('Please use a password with at least 8 characters.'); return; }
      view.busy = true; renderPage();
      withClient(function (sb) {
        sb.auth.updateUser({ password: np }).then(function (r) {
          if (r.error) { throw r.error; }
          view.busy = false; var wasRec = recovery; recovery = false;
          try { history.replaceState(null, '', PAGE); } catch (e2) {}
          view.msg = { ok: 'Your new password is saved.' };
          if (wasRec) { afterSignIn(); } else { renderPage(); }
        }).catch(fail);
      });
      return;
    }
    if (act === 'signout') {
      withClient(function (sb) {
        var casesSafe = false;
        var finish = function () {
          delLS(PKEY); delLS(SKEY); delLS(MKEY); delLS(AUTH_KEY);
          /* saved cases leave this browser only when the account copy is confirmed */
          if (casesSafe) { delLS(RKEY); delLS(RDKEY); refreshCaseList(); }
          lastRaw = null; lastStampRaw = null; cloudRows = {}; svLast = null; svCases = null; svState = ''; svIncoming = false;
          fire('aia-passport-change', { person: null });
          view.tab = 'in'; view.msg = { ok: 'You are logged out. Your charts' + (casesSafe ? ' and saved cases' : '') + ' are safe in your account and were cleared from this browser.' };
          refreshHeader();
        };
        if (sb) { savesSync(function (err) { casesSafe = !err && svState === 'saved'; sb.auth.signOut().then(finish, finish); }); } else { finish(); }
      });
      return;
    }
    if (act === 'rename') {
      var nn = val('aiamc-rename');
      if (!nn) { return; }
      withClient(function (sb) {
        sb.auth.updateUser({ data: { display_name: nn } }).then(function (r) { if (r.error) { throw r.error; } view.msg = { ok: 'Name saved.' }; refreshHeader(); }).catch(fail);
      });
      return;
    }
    if (act === 'delme') {
      if (view.sure !== 'delme') { view.sure = 'delme'; renderPage(); return; }
      view.sure = null;
      withClient(function (sb) {
        sb.rpc('aia_delete_me').then(function (r) {
          if (r.error) { throw r.error; }
          delLS(PKEY); delLS(SKEY); delLS(MKEY);
          return sb.auth.signOut();
        }).then(function () {
          delLS(AUTH_KEY);
          view.tab = 'up'; view.msg = { ok: 'Your account and saved charts have been deleted.' }; refreshHeader();
        }).catch(fail);
      });
      return;
    }
    if (act === 'stamps') { if (window.AIAPassport) { window.AIAPassport.openStamps(); } return; }
    if (act === 'add') { openPassportAt('new'); return; }
    if (act === 'edit') { openPassportAt('edit', id); return; }
    if (act === 'main') {
      var d = loadP(); d.active = id; saveP(d); renderPage(); setTimeout(tick, 50); return;
    }
    if (act === 'del') {
      if (view.sure !== 'del:' + id) { view.sure = 'del:' + id; renderPage(); return; }
      view.sure = null;
      var d2 = loadP(), keepP = [];
      for (var i = 0; i < d2.people.length; i++) { if (d2.people[i].id !== id) { keepP.push(d2.people[i]); } }
      d2.people = keepP;
      if (d2.active === id) { d2.active = keepP[0] ? keepP[0].id : null; }
      saveP(d2); renderPage(); setTimeout(tick, 50); return;
    }
    if (act === 'open') {
      var d3 = loadP(), who3 = findIn(d3, id);
      if (!who3) { return; }
      d3.active = id; saveP(d3);
      try { window.sessionStorage.setItem(OPEN_FLAG, who3.name || 'your chart'); } catch (e3) {}
      setTimeout(function () { location.href = TOOL; }, 150);
      return;
    }
  }
  function changePage(e) {
    var t = e.target;
    if (t && t.getAttribute && t.getAttribute('data-mc') === 'cat') {
      var me = who(); if (!me) { return; }
      var id = t.getAttribute('data-id'), cat = t.value;
      var m = loadM(me.id); m.cats[id] = cat; saveM(m);
      renderPage();
      if (isUuid(id)) {
        withClient(function (sb) {
          sb.from('charts').update({ category: cat }).eq('id', id).eq('owner_id', me.id).then(function (r) { if (r.error && window.console) { console.log('[aiamc] cat', r.error.message); } });
        });
      }
    }
  }
  function inputPage(e) {
    if (e.target && e.target.id === 'aiamc-q') { view.q = e.target.value; renderPage(); }
  }
  function keyPage(e) {
    if ((e.key === 'Enter' || e.keyCode === 13) && e.target && e.target.tagName === 'INPUT') {
      var card = e.target.closest ? e.target.closest('.aiamc-card, details') : null;
      var btn = card ? card.querySelector('.aiamc-btn') : null;
      if (btn) { e.preventDefault(); btn.click(); }
    }
  }
  /* open the Passport window straight to the add or edit form */
  function openPassportAt(mode, id) {
    if (!window.AIAPassport) { return; }
    window.AIAPassport.open();
    var n = 0;
    var t = setInterval(function () {
      n++;
      var host = document.getElementById('aia-sp-host'), root = host && host.shadowRoot;
      var b = root ? root.querySelector(mode === 'new' ? '[data-act="new"]' : '[data-act="edit"][data-id="' + id + '"]') : null;
      if (b) { clearInterval(t); b.click(); }
      else if (root && mode === 'new' && root.querySelector('#aia-sp-date')) { clearInterval(t); }
      else if (n > 20) { clearInterval(t); }
    }, 60);
  }

  function mountPage() {
    var mount = document.getElementById('aia-mycharts');
    if (!mount || mount.__aiamc) { return; }
    mount.__aiamc = 1;
    /* let the dashboard use the full page width inside Squarespace's block grid */
    var fe = mount.closest ? mount.closest('.fe-block') : null;
    if (fe) { fe.style.setProperty('grid-column', '2 / -2', 'important'); }
    var sec = mount.closest ? mount.closest('section') : null;
    if (sec) {
      var cw = sec.querySelector('.content-wrapper');
      if (cw) { cw.style.setProperty('padding-top', '2vmax', 'important'); cw.style.setProperty('padding-bottom', '3vmax', 'important'); }
    }
    mount.addEventListener('click', clickPage);
    mount.addEventListener('change', changePage);
    mount.addEventListener('input', inputPage);
    mount.addEventListener('keydown', keyPage);
    renderPage();
    if (recovery) { withClient(function () { renderPage(); }); }
    window.addEventListener('aia-passport-change', function () { setTimeout(renderPage, 80); });
    window.addEventListener('aia-mycharts-sync', function () { renderPage(); });
  }

  /* ---------- public API ---------- */
  window.AIAMyCharts = {
    version: '1.0',
    signedIn: function () { return !!who(); },
    user: who,
    sync: function (cb) { fullSync(cb); },
    page: PAGE
  };

  /* ---------- start ---------- */
  function start() {
    if (!document.body) { return; }
    var n = 0;
    var t = setInterval(function () {
      n++;
      try { placeHeader(); } catch (e) {}
      try { patchPassport(); } catch (e2) {}
      try { mountPage(); } catch (e3) {}
      try { rtsNote(); patchPill(); } catch (e4) {}
      if (n > 24) { clearInterval(t); }
    }, 500);
    document.addEventListener('click', function () { setTimeout(function () { try { patchPassport(); } catch (e) {} }, 150); }, true);
    window.addEventListener('aia-passport-change', function () { setTimeout(function () { try { patchPassport(); } catch (e) {} }, 200); });
    if (who() && !onPC) { fullSync(function () { renderPage(); }); savesSync(); watch(); }
    if (path === TOOL) { arriveOpen(); }
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', start); } else { start(); }
  window.addEventListener('mercury:load', function () { try { placeHeader(); patchPassport(); mountPage(); rtsNote(); patchPill(); } catch (e) {} });
})();
