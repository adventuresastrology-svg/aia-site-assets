/* Adventures In Astrology | Every Chart Station | aia-ecs 1.2
   Loaded by the Transit Center (/transit-study-center). Put <div id="ecs-host"></div> where it should appear.
   Also adds My Sky Passport pickers to My Transits, the Transit chart, the three-month preview and Transits for Two.
   Everything is calculated in the visitor's browser. Nothing typed is saved or sent. */
(function(){
  "use strict";

  var ECS_CSS = "\n#ecs-root{\n  --ecs-bg:#F4EFE4; --ecs-card:#FBF8F1; --ecs-ink:#16302A; --ecs-dim:#4A5F58; --ecs-ln:#CFC6B0;\n  --ecs-turq:#0E6058; --ecs-turqbg:#DCEBE7; --ecs-ame:#4E3F7A; --ecs-amebg:#E7E2F1;\n  --ecs-ox:#7C2B2B; --ecs-oxbg:#F3E1DC; --ecs-brass:#7A5A1E; --ecs-brassbg:#F1E6CB;\n  --ecs-head:\"Cinzel\",Georgia,serif; --ecs-body:\"EB Garamond\",Georgia,\"Times New Roman\",serif;\n  box-sizing:border-box; width:100%; max-width:1180px; margin:0 auto; padding:22px 18px 28px;\n  background:var(--ecs-bg)!important; color:var(--ecs-ink)!important;\n  font-family:var(--ecs-body)!important; font-size:18px; line-height:1.55;\n  border:1px solid var(--ecs-ln); border-radius:14px; text-align:left;\n}\n#ecs-root.tsx-off{display:none!important}\n#ecs-root *{box-sizing:border-box}\n#ecs-root h2,#ecs-root h3,#ecs-root h4{font-family:var(--ecs-head)!important; color:var(--ecs-ink)!important; letter-spacing:.03em; margin:0 0 8px; line-height:1.25; text-transform:none!important}\n#ecs-root h2{font-size:28px; font-weight:700}\n#ecs-root h3{font-size:19px; font-weight:700}\n#ecs-root h4{font-size:15px; font-weight:700; color:var(--ecs-turq)!important}\n#ecs-root p{font-family:var(--ecs-body)!important; color:var(--ecs-ink)!important; font-size:18px; margin:0 0 10px}\n#ecs-root .ecs-kick{font-family:var(--ecs-head)!important; font-size:12px; letter-spacing:.16em; color:var(--ecs-turq)!important; text-transform:uppercase; margin:0 0 4px}\n#ecs-root .ecs-dim{color:var(--ecs-dim)!important; font-size:16px}\n#ecs-root .ecs-grid{display:grid; grid-template-columns:repeat(auto-fit,minmax(280px,1fr)); gap:14px; margin:14px 0}\n#ecs-root .ecs-card{background:var(--ecs-card)!important; border:1px solid var(--ecs-ln); border-radius:12px; padding:14px 16px}\n#ecs-root label{display:block; font-family:var(--ecs-head)!important; font-size:12px; letter-spacing:.08em; color:var(--ecs-dim)!important; margin:8px 0 3px}\n#ecs-root input[type=text],#ecs-root input[type=date],#ecs-root input[type=time],#ecs-root input[type=number],#ecs-root select{\n  width:100%; min-height:44px; padding:8px 10px; font-family:var(--ecs-body)!important; font-size:17px;\n  color:var(--ecs-ink)!important; background:#FFFFFF!important; border:1px solid #9C947E; border-radius:8px; -webkit-appearance:none; appearance:none}\n#ecs-root select{background-image:linear-gradient(45deg,transparent 50%,#16302A 50%),linear-gradient(135deg,#16302A 50%,transparent 50%)!important; background-position:calc(100% - 18px) 19px,calc(100% - 12px) 19px!important; background-size:6px 6px,6px 6px!important; background-repeat:no-repeat!important; padding-right:32px}\n#ecs-root .ecs-row{display:flex; gap:8px; flex-wrap:wrap; align-items:center}\n#ecs-root .ecs-row > *{flex:1 1 120px}\n#ecs-root .ecs-check{display:flex; align-items:center; gap:8px; font-family:var(--ecs-body)!important; font-size:16px; letter-spacing:0; color:var(--ecs-ink)!important; margin:8px 0 0}\n#ecs-root .ecs-check input{width:20px; height:20px; flex:0 0 20px}\n#ecs-root button{font-family:var(--ecs-head)!important; cursor:pointer}\n#ecs-root .ecs-btn{min-height:44px; padding:8px 14px; font-size:13px; letter-spacing:.06em; color:var(--ecs-ink)!important; background:var(--ecs-card)!important; border:1px solid #9C947E; border-radius:8px}\n#ecs-root .ecs-btn:hover{background:var(--ecs-turqbg)!important}\n#ecs-root .ecs-go{color:#FFFFFF!important; background:var(--ecs-turq)!important; border-color:var(--ecs-turq); font-size:15px; padding:10px 22px}\n#ecs-root .ecs-go:hover{background:#0A4A44!important}\n#ecs-root .ecs-places{display:flex; flex-direction:column; gap:5px; margin-top:6px}\n#ecs-root .ecs-places button{text-align:left; min-height:40px; padding:6px 10px; font-family:var(--ecs-body)!important; font-size:16px; color:var(--ecs-ink)!important; background:#FFFFFF!important; border:1px solid var(--ecs-ln); border-radius:8px}\n#ecs-root .ecs-places button.ecs-on{background:var(--ecs-turqbg)!important; border-color:var(--ecs-turq); font-weight:600}\n#ecs-root .ecs-ok{font-size:15px; color:var(--ecs-turq)!important; margin:6px 0 0}\n#ecs-root .ecs-err{background:var(--ecs-oxbg)!important; color:var(--ecs-ox)!important; border:1px solid var(--ecs-ox); border-radius:8px; padding:8px 12px; font-size:17px}\n#ecs-root details.ecs-more{margin-top:8px}\n#ecs-root details.ecs-more > summary{cursor:pointer; font-size:15px; color:var(--ecs-ame)!important; font-family:var(--ecs-body)!important}\n#ecs-root .ecs-types{display:flex; flex-wrap:wrap; gap:8px; margin:6px 0 4px}\n#ecs-root .ecs-type{min-height:44px; padding:8px 14px; font-size:13px; letter-spacing:.05em; color:var(--ecs-ink)!important; background:var(--ecs-card)!important; border:1px solid #9C947E; border-radius:22px}\n#ecs-root .ecs-type[aria-pressed=true]{background:var(--ecs-ame)!important; color:#FFFFFF!important; border-color:var(--ecs-ame)}\n#ecs-root .ecs-type.ecs-two:after{content:\" | 2\"; opacity:.75}\n#ecs-root .ecs-out{margin-top:18px}\n#ecs-root .ecs-top{display:grid; grid-template-columns:minmax(0,1.05fr) minmax(0,1fr); gap:18px; align-items:start}\n@media (max-width:860px){#ecs-root .ecs-top{grid-template-columns:1fr} #ecs-root{padding:16px 12px 22px}}\n#ecs-root .ecs-wheel{background:var(--ecs-card)!important; border:1px solid var(--ecs-ln); border-radius:12px; padding:8px}\n#ecs-root .ecs-wheel svg{display:block; width:100%; height:auto}\n#ecs-root .ecs-key{display:flex; flex-wrap:wrap; gap:6px 14px; font-size:14px; color:var(--ecs-dim)!important; padding:6px 6px 2px}\n#ecs-root .ecs-key i{display:inline-block; width:14px; height:3px; vertical-align:middle; margin-right:5px}\n#ecs-root .ecs-views{display:flex; flex-wrap:wrap; gap:6px; margin:0 0 10px}\n#ecs-root .ecs-view{min-height:40px; padding:6px 12px; font-size:12px; letter-spacing:.06em; color:var(--ecs-ink)!important; background:var(--ecs-card)!important; border:1px solid #9C947E; border-radius:8px}\n#ecs-root .ecs-view[aria-pressed=true]{background:var(--ecs-turq)!important; color:#FFFFFF!important; border-color:var(--ecs-turq)}\n#ecs-root .ecs-over{background:var(--ecs-brassbg)!important; border:1px solid #C9B37C; border-radius:12px; padding:12px 14px; margin:0 0 12px}\n#ecs-root .ecs-over p{font-size:17px; margin:0 0 7px}\n#ecs-root .ecs-over p:last-child{margin-bottom:0}\n#ecs-root details.ecs-asp{background:var(--ecs-card)!important; border:1px solid var(--ecs-ln); border-left:5px solid var(--ecs-c,#7A5A1E); border-radius:8px; margin:0 0 8px}\n#ecs-root details.ecs-asp > summary{cursor:pointer; padding:9px 12px; font-size:17px; color:var(--ecs-ink)!important}\n#ecs-root details.ecs-asp > summary b{font-weight:600}\n#ecs-root details.ecs-asp .ecs-meta{display:block; padding-left:20px; font-size:14px; color:var(--ecs-dim)!important}\n#ecs-root details.ecs-asp .ecs-read{padding:2px 14px 10px 14px; border-top:1px dashed var(--ecs-ln)}\n#ecs-root details.ecs-asp .ecs-read p{font-size:17px; margin:8px 0 0}\n#ecs-root details.ecs-asp .ecs-read p b{font-family:var(--ecs-head)!important; font-size:12px; letter-spacing:.08em; color:var(--ecs-turq)!important; display:block; font-weight:700}\n#ecs-root .ecs-g{font-family:\"Segoe UI Symbol\",\"Noto Sans Symbols 2\",\"Noto Sans Symbols\",\"Apple Symbols\",serif!important; font-size:19px}\n#ecs-root .ecs-month{font-family:var(--ecs-head)!important; font-size:14px; letter-spacing:.1em; color:var(--ecs-ame)!important; margin:14px 0 6px; border-bottom:1px solid var(--ecs-ln); padding-bottom:3px}\n#ecs-root table{width:100%; border-collapse:collapse; font-size:16px; margin:0 0 12px; background:var(--ecs-card)!important}\n#ecs-root th{font-family:var(--ecs-head)!important; font-size:11px; letter-spacing:.08em; text-align:left; color:var(--ecs-dim)!important; border-bottom:1px solid #9C947E; padding:5px 6px; background:transparent!important}\n#ecs-root td{padding:5px 6px; border-bottom:1px solid var(--ecs-ln); color:var(--ecs-ink)!important; background:transparent!important; font-family:var(--ecs-body)!important}\n#ecs-root .ecs-filt{display:flex; flex-wrap:wrap; gap:6px; margin:0 0 8px}\n#ecs-root .ecs-filt button{min-height:36px; padding:4px 10px; font-size:11px; letter-spacing:.05em; color:var(--ecs-ink)!important; background:var(--ecs-card)!important; border:1px solid #9C947E; border-radius:18px}\n#ecs-root .ecs-filt button[aria-pressed=true]{background:var(--ecs-brass)!important; color:#FFFFFF!important; border-color:var(--ecs-brass)}\n#ecs-root .ecs-step{display:flex; flex-wrap:wrap; gap:6px; margin-top:8px}\n#ecs-root .ecs-step button{flex:1 1 54px; padding:6px 4px; min-height:40px; font-size:11px}\n#ecs-root a{color:var(--ecs-turq)!important; text-decoration:underline}\n#ecs-root [hidden]{display:none!important}\n";
  var ECS_HTML = "\n  <p class=\"ecs-kick\">Adventures in Transits | Chart Calculator</p>\n  <h2>Every Chart Station</h2>\n  <p>Enter a birth once and move between every timing and relationship chart: transits, progressions, solar arc, returns, the draconic chart, synastry, composite and Davison. Each chart is drawn as a wheel with a written reading for every contact.</p>\n\n  <div class=\"ecs-grid\">\n    <div class=\"ecs-card\" id=\"ecs-p1\">\n      <h3>1 | Birth details</h3>\n      <div id=\"ecs-a-passwrap\" hidden><label for=\"ecs-a-pass\">Saved in My Sky Passport</label><select name=\"ecs-transit-station\" id=\"ecs-a-pass\"></select></div>\n      <label for=\"ecs-a-name\">Name (optional)</label><input name=\"ecs-transit-station\" type=\"text\" id=\"ecs-a-name\" maxlength=\"60\" autocomplete=\"off\">\n      <div class=\"ecs-row\">\n        <div><label for=\"ecs-a-date\">Birth date</label><input name=\"ecs-transit-station\" type=\"date\" id=\"ecs-a-date\"></div>\n        <div><label for=\"ecs-a-time\">Birth time</label><input name=\"ecs-transit-station\" type=\"time\" id=\"ecs-a-time\"></div>\n      </div>\n      <label class=\"ecs-check\"><input name=\"ecs-transit-station\" type=\"checkbox\" id=\"ecs-a-notime\"> Birth time unknown</label>\n      <label for=\"ecs-a-place\">Birth place</label>\n      <div class=\"ecs-row\"><input name=\"ecs-transit-station\" type=\"text\" id=\"ecs-a-place\" placeholder=\"Town, state or country\" autocomplete=\"off\" style=\"flex:3 1 180px\"><button type=\"button\" class=\"ecs-btn\" id=\"ecs-a-find\" style=\"flex:1 1 90px\">Find</button></div>\n      <div class=\"ecs-places\" id=\"ecs-a-places\"></div>\n      <p class=\"ecs-ok\" id=\"ecs-a-ok\"></p>\n      <details class=\"ecs-more\"><summary>Enter coordinates by hand</summary>\n        <div class=\"ecs-row\">\n          <div><label for=\"ecs-a-lat\">Latitude (north +)</label><input name=\"ecs-transit-station\" type=\"number\" step=\"any\" id=\"ecs-a-lat\"></div>\n          <div><label for=\"ecs-a-lon\">Longitude (east +)</label><input name=\"ecs-transit-station\" type=\"number\" step=\"any\" id=\"ecs-a-lon\"></div>\n        </div>\n        <label for=\"ecs-a-tz\">Time zone name, for example America/Los_Angeles</label><input name=\"ecs-transit-station\" type=\"text\" id=\"ecs-a-tz\" autocomplete=\"off\">\n      </details>\n    </div>\n\n    <div class=\"ecs-card\" id=\"ecs-p2\">\n      <h3>2 | Second person</h3>\n      <p class=\"ecs-dim\">Only needed for Synastry, Composite and Davison.</p>\n      <div id=\"ecs-b-passwrap\" hidden><label for=\"ecs-b-pass\">Saved in My Sky Passport</label><select name=\"ecs-transit-station\" id=\"ecs-b-pass\"></select></div>\n      <label for=\"ecs-b-name\">Name (optional)</label><input name=\"ecs-transit-station\" type=\"text\" id=\"ecs-b-name\" maxlength=\"60\" autocomplete=\"off\">\n      <div class=\"ecs-row\">\n        <div><label for=\"ecs-b-date\">Birth date</label><input name=\"ecs-transit-station\" type=\"date\" id=\"ecs-b-date\"></div>\n        <div><label for=\"ecs-b-time\">Birth time</label><input name=\"ecs-transit-station\" type=\"time\" id=\"ecs-b-time\"></div>\n      </div>\n      <label class=\"ecs-check\"><input name=\"ecs-transit-station\" type=\"checkbox\" id=\"ecs-b-notime\"> Birth time unknown</label>\n      <label for=\"ecs-b-place\">Birth place</label>\n      <div class=\"ecs-row\"><input name=\"ecs-transit-station\" type=\"text\" id=\"ecs-b-place\" placeholder=\"Town, state or country\" autocomplete=\"off\" style=\"flex:3 1 180px\"><button type=\"button\" class=\"ecs-btn\" id=\"ecs-b-find\" style=\"flex:1 1 90px\">Find</button></div>\n      <div class=\"ecs-places\" id=\"ecs-b-places\"></div>\n      <p class=\"ecs-ok\" id=\"ecs-b-ok\"></p>\n      <details class=\"ecs-more\"><summary>Enter coordinates by hand</summary>\n        <div class=\"ecs-row\">\n          <div><label for=\"ecs-b-lat\">Latitude (north +)</label><input name=\"ecs-transit-station\" type=\"number\" step=\"any\" id=\"ecs-b-lat\"></div>\n          <div><label for=\"ecs-b-lon\">Longitude (east +)</label><input name=\"ecs-transit-station\" type=\"number\" step=\"any\" id=\"ecs-b-lon\"></div>\n        </div>\n        <label for=\"ecs-b-tz\">Time zone name</label><input name=\"ecs-transit-station\" type=\"text\" id=\"ecs-b-tz\" autocomplete=\"off\">\n      </details>\n    </div>\n\n    <div class=\"ecs-card\">\n      <h3>3 | Date and houses</h3>\n      <p class=\"ecs-dim\">The date the timing charts are read for. It starts on today.</p>\n      <div class=\"ecs-row\">\n        <div><label for=\"ecs-t-date\">Date</label><input name=\"ecs-transit-station\" type=\"date\" id=\"ecs-t-date\"></div>\n        <div><label for=\"ecs-t-time\">Time (your clock)</label><input name=\"ecs-transit-station\" type=\"time\" id=\"ecs-t-time\"></div>\n      </div>\n      <div class=\"ecs-step\">\n        <button type=\"button\" class=\"ecs-btn\" data-ecs-step=\"-365\">-1 year</button>\n        <button type=\"button\" class=\"ecs-btn\" data-ecs-step=\"-30\">-1 month</button>\n        <button type=\"button\" class=\"ecs-btn\" data-ecs-step=\"0\">Now</button>\n        <button type=\"button\" class=\"ecs-btn\" data-ecs-step=\"30\">+1 month</button>\n        <button type=\"button\" class=\"ecs-btn\" data-ecs-step=\"365\">+1 year</button>\n      </div>\n      <label for=\"ecs-hs\">House system</label>\n      <select name=\"ecs-transit-station\" id=\"ecs-hs\"><option value=\"P\">Placidus</option><option value=\"W\">Whole Sign</option><option value=\"E\">Equal</option></select>\n    </div>\n  </div>\n\n  <h3>4 | Choose a chart</h3>\n  <div class=\"ecs-types\" id=\"ecs-types\"></div>\n  <p class=\"ecs-dim\" id=\"ecs-typenote\"></p>\n  <div class=\"ecs-row\" style=\"margin-top:8px\"><button type=\"button\" class=\"ecs-btn ecs-go\" id=\"ecs-go\" style=\"flex:0 0 auto\">Calculate chart</button><button type=\"button\" class=\"ecs-btn\" id=\"ecs-clear\" style=\"flex:0 0 auto\">Clear</button></div>\n  <div id=\"ecs-msg\" style=\"margin-top:10px\" aria-live=\"polite\"></div>\n  <div class=\"ecs-out\" id=\"ecs-out\"></div>\n";
  function mount(){
    if (document.getElementById('ecs-root')) return true;
    var host = document.getElementById('ecs-host');
    if (!host) return false;
    if (!document.getElementById('ecs-fonts')){
      var l = document.createElement('link'); l.id = 'ecs-fonts'; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=EB+Garamond:ital,wght@0,400;0,600;1,400&display=swap';
      document.head.appendChild(l);
    }
    if (!document.getElementById('ecs-style')){
      var st = document.createElement('style'); st.id = 'ecs-style';
      st.appendChild(document.createTextNode(ECS_CSS)); document.head.appendChild(st);
    }
    var root = document.createElement('div'); root.id = 'ecs-root'; root.innerHTML = ECS_HTML;
    host.appendChild(root);
    return true;
  }
  /* ================= reading library ================= */
  var SIGNS = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
  var SG = ['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];
  var VS = '︎';
  var ELEM = ['Fire','Earth','Air','Water'], MODE = ['Cardinal','Fixed','Mutable'];
  var RULER = ['Mars','Venus','Mercury','Moon','Sun','Mercury','Venus','Mars','Jupiter','Saturn','Saturn','Jupiter'];
  var SIGNK = [
    'direct, pioneering and quick to act',
    'steady, sensual and focused on what lasts',
    'curious, talkative and versatile',
    'protective, feeling-led and attached to home and family',
    'warm, expressive and proud of what it creates',
    'observant, skilful and devoted to getting things right',
    'relational, fair-minded and drawn to harmony',
    'intense, private and committed to depth',
    'adventurous, candid and hungry for meaning',
    'ambitious, disciplined and built for the long game',
    'independent, inventive and community-minded',
    'compassionate, imaginative and open to what cannot be measured'
  ];
  var HOUSE = ['',
    'self, body and first impressions',
    'money, possessions and self-worth',
    'communication, learning, siblings and daily surroundings',
    'home, family and roots',
    'creativity, romance, children and joy',
    'work, health and daily routines',
    'partnership, marriage and close one-to-one relationships',
    'shared resources, intimacy, loss and renewal',
    'travel, higher learning, beliefs and meaning',
    'career, reputation and public life',
    'friends, groups, community and hopes for the future',
    'rest, retreat, the inner life and what is hidden'
  ];

  var PL = {
    Sun:{g:'☉', kw:'Vitality and self-expression', nat:'the core of identity, vitality and sense of purpose',
      tr:'The transiting Sun acts like a spotlight. For a day or two it draws attention and energy to whatever it touches.',
      prog:'The progressed Sun moves about one degree a year. It shows the main chapter of your development and what you are growing into.',
      dur:'A Sun transit is in effect for about two days.', tip:'Notice what is being lit up and give it conscious attention.'},
    Moon:{g:'☽', kw:'Emotional needs and instinct', nat:'emotional needs, habits, home life and sense of safety',
      tr:'The transiting Moon sets the mood of the hour. Its contacts pass within a few hours and colour feelings, appetite and instinct.',
      prog:'The progressed Moon moves about one degree a month and spends around two and a half years in each sign and house. It shows where your emotional focus is right now.',
      dur:'A Moon transit lasts only a few hours.', tip:'Check in with how you feel before reacting. It will pass quickly.'},
    Mercury:{g:'☿', kw:'Thinking and communication', nat:'the way a person thinks, learns and communicates',
      tr:'Transiting Mercury brings conversations, messages, errands and decisions to the point it touches.',
      prog:'Progressed Mercury shows how your thinking and way of communicating are maturing.',
      dur:'A Mercury transit lasts two to four days, or a few weeks when Mercury is retrograde over the same degree.', tip:'Have the conversation, send the message or write it down.'},
    Venus:{g:'♀', kw:'Affection, pleasure and values', nat:'the way a person loves, what is valued and what is found beautiful',
      tr:'Transiting Venus brings ease, attraction, enjoyment and matters of love or money.',
      prog:'Progressed Venus shows how your style of loving and your values are evolving.',
      dur:'A Venus transit lasts two to four days, or several weeks when Venus is retrograde over the same degree.', tip:'Make room for pleasure, connection and appreciation.'},
    Mars:{g:'♂', kw:'Drive and assertiveness', nat:'drive, desire, courage and the way a person asserts themselves',
      tr:'Transiting Mars adds heat and urgency. It energises, provokes and pushes for action.',
      prog:'Progressed Mars shows how your drive and your way of going after things are developing.',
      dur:'A Mars transit lasts about a week, or up to two months when Mars is retrograde over the same degree.', tip:'Give the energy a physical outlet and one clear target.'},
    Jupiter:{g:'♃', kw:'Growth, optimism and opportunity', nat:'faith, optimism and the way a person grows',
      tr:'Transiting Jupiter expands whatever it touches. It brings growth, opportunity, confidence and sometimes excess.',
      prog:'Progressed Jupiter moves very little in a lifetime, so its contacts are slow background developments.',
      dur:'A Jupiter transit lasts a week or two per pass. When Jupiter turns retrograde it can make three passes across about nine months.', tip:'Say yes to growth, and pursue one opportunity fully instead of five halfway.'},
    Saturn:{g:'♄', kw:'Responsibility, limits and maturity', nat:'the sense of responsibility, boundaries and the fears being mastered over time',
      tr:'Transiting Saturn slows things down and asks for structure. It tests what is solid, rewards honest effort and removes what cannot hold weight.',
      prog:'Progressed Saturn moves very little in a lifetime, so its contacts are slow background developments.',
      dur:'A Saturn transit lasts about a month per pass. With the retrograde it usually makes three passes across nine to ten months.', tip:'Make a realistic plan, keep commitments small and consistent, and release what no longer earns its place.'},
    Uranus:{g:'♅', kw:'Change, freedom and awakening', nat:'the need for freedom and individuality',
      tr:'Transiting Uranus wakes things up. It brings change, surprise and the need for more freedom and authenticity.',
      prog:'Progressed Uranus barely moves in a lifetime, so its contacts are subtle background developments.',
      dur:'A Uranus transit unfolds over a year to eighteen months, with several exact passes.', tip:'Leave room for the unexpected and experiment in small ways before making moves that cannot be undone.'},
    Neptune:{g:'♆', kw:'Imagination, sensitivity and ideals', nat:'ideals, imagination and spiritual sensitivity',
      tr:'Transiting Neptune softens and dissolves. It heightens sensitivity, imagination and longing, and can blur what used to feel certain.',
      prog:'Progressed Neptune barely moves in a lifetime, so its contacts are subtle background developments.',
      dur:'A Neptune transit unfolds over about two years, with several exact passes.', tip:'Protect rest and boundaries, feed the imagination, and delay major commitments until the picture is clear.'},
    Pluto:{g:'♇', kw:'Intensity and deep transformation', nat:'the deepest drive to transform and the relationship to power',
      tr:'Transiting Pluto works slowly and deeply. It brings what is buried to the surface so that it can be released and rebuilt.',
      prog:'Progressed Pluto barely moves in a lifetime, so its contacts are subtle background developments.',
      dur:'A Pluto transit unfolds over two to three years, with several exact passes.', tip:'Be honest about what is ending, get support, and put your energy into what you want to rebuild.'},
    Chiron:{g:'⚷', kw:'Healing and hard-won wisdom', nat:'a tender spot that becomes a source of wisdom',
      tr:'Transiting Chiron touches sensitive places. It brings old hurts into view so they can be tended and turned into skill.',
      prog:'Progressed Chiron barely moves in a lifetime, so its contacts are subtle background developments.',
      dur:'A Chiron transit unfolds over a year or more, with several exact passes.', tip:'Treat the sore spot with patience. Seek a mentor, or become one.'},
    Node:{g:'☊', kw:'The path of growth', nat:'the direction of growth in this life',
      tr:'The transiting North Node points toward growth. Its contacts bring meetings, openings and course corrections that feel significant.',
      prog:'The progressed North Node moves very little, so its contacts are slow background developments.',
      dur:'A North Node transit lasts about two months.', tip:'Lean toward what stretches you, even when the familiar feels safer.'},
    Asc:{g:'AC', kw:'Outlook and self-presentation', nat:'the way a person meets the world, the body and the general approach to life',
      prog:'The progressed Ascendant shows how your outlook and the way you present yourself are changing.'},
    MC:{g:'MC', kw:'Career and public direction', nat:'career, calling and public reputation',
      prog:'The progressed Midheaven shows how your direction, career and public role are developing.'}
  };
  var NAME = {Node:'North Node', Asc:'Ascendant', MC:'Midheaven'};

  var ASPS = [
    {a:0, n:'conjunct', name:'Conjunction', g:'☌', kind:'c', col:'#7A5A1E',
      feel:'The two are joined, so the effect is direct and hard to miss.',
      syn:'The two of you meet at the same point, which gives a strong sense of recognition and emphasis.'},
    {a:60, n:'sextile', name:'Sextile', g:'⚹', kind:'s', col:'#0E6058',
      feel:'This is an opening. It works best when you take a small step toward it.',
      syn:'A friendly, cooperative link that grows with a little effort.'},
    {a:90, n:'square', name:'Square', g:'□', kind:'h', col:'#7C2B2B',
      feel:'This is friction that asks for action and adjustment, and it often builds something real.',
      syn:'A point of friction and attraction that keeps the relationship active and asks for compromise.'},
    {a:120, n:'trine', name:'Trine', g:'△', kind:'s', col:'#0E6058',
      feel:'This is ease and support. Things flow, so use it on purpose before it passes.',
      syn:'A natural, easy understanding that needs no explaining.'},
    {a:180, n:'opposite', name:'Opposition', g:'☍', kind:'h', col:'#7C2B2B',
      feel:'This is a pull between two sides, often met through other people. Balance is the task.',
      syn:'A magnetic pull of opposites, where each shows the other a missing half.'}
  ];

  /* pair themes: t = theme, e = the flowing expression, h = the pressure point */
  var PAIR = {
    'Sun|Sun':['identity meeting identity','Purpose is easy to see and confidence comes naturally. It is a good moment to recommit to what matters.','Pride and willfulness can clash, so it helps to ask what is actually worth standing firm on.'],
    'Sun|Moon':['what is wanted and what is needed','Will and feeling pull in the same direction, which brings a sense of being at home in yourself and at ease with others.','Wants and needs pull apart, so choices can feel emotionally costly until both sides get a hearing.'],
    'Sun|Mercury':['identity and voice','Thoughts are clear and it is easy to say what you mean. This favours decisions, writing and important conversations.','Opinions harden and the mind runs busy. Slow down before treating a point of view as a fact about who you are.'],
    'Sun|Venus':['identity and affection','Warmth, charm and enjoyment come forward. Relationships, creativity and self-worth all get a lift.','The wish to be liked can lead to overspending, overindulging or smoothing over something that needs saying.'],
    'Sun|Mars':['will and drive','Energy and courage run high, and it is easier to start things, compete fairly and act on what you want.','Impatience and temper run close to the surface. A physical outlet and a clear target keep the drive from turning into conflict.'],
    'Sun|Jupiter':['confidence and growth','Optimism, generosity and opportunity expand. Doors open for people who step forward.','Confidence can outrun reality through overpromising or overdoing, so growth works best with a realistic plan.'],
    'Sun|Saturn':['identity and responsibility','Steady effort is recognised and long-term goals take a solid shape. Discipline feels like self-respect.','Energy and confidence can dip under duty, delay or criticism. This tests commitment and asks you to put down what is not truly yours to carry.'],
    'Sun|Uranus':['identity and freedom','A fresh, authentic side of the self wakes up, bringing exciting changes and the nerve to try something new.','Restlessness and sudden shifts unsettle routines. The urge to break free is real, but it is wiser to choose the change than to simply react.'],
    'Sun|Neptune':['identity and imagination','Compassion, creativity and spiritual sensitivity deepen, and life feels more meaningful and connected.','Direction can blur and energy can run low. Guard against wishful thinking, loose boundaries and anyone selling a fantasy.'],
    'Sun|Pluto':['identity and transformation','Focus and inner strength intensify, giving the power to rebuild part of life on a truer foundation.','Power struggles and pressure to control or be controlled bring up what must change. Something outgrown is being cleared out.'],
    'Moon|Moon':['emotional rhythm','Feelings settle and instincts can be trusted. Comfort, family and home routines are well supported.','Moods swing more than usual and old emotional habits get triggered. Extra rest and gentleness go a long way.'],
    'Moon|Mercury':['feeling and thinking','It is easy to put feelings into words and to listen well, which favours heart-to-heart conversations.','Head and heart talk past each other, and worry or a nervous reaction can be mistaken for fact.'],
    'Moon|Venus':['comfort and affection','Tenderness, pleasure and closeness flow. This is a kind period for love, home and self-care.','Comfort-seeking can tip into indulgence or neediness, and it is tempting to keep the peace at a cost to honesty.'],
    'Moon|Mars':['feelings and action','Emotional courage rises. It is easier to act on instinct, protect what you love and clear the air.','Irritability and quick reactions are likely, especially at home. Move the body and pause before answering.'],
    'Moon|Jupiter':['emotional generosity','Mood, faith and goodwill expand. Home, family and emotional life benefit from warmth and good fortune.','Feelings are larger than life and it is easy to overdo food, spending or promises. Enjoy the warmth with a little moderation.'],
    'Moon|Saturn':['emotional security and maturity','Emotions steady and mature, and it becomes possible to build reliable support, routines and commitments.','Loneliness, heaviness or a sense of emotional duty can surface. It is a time to look after yourself wisely and to ask what real security requires.'],
    'Moon|Uranus':['emotional freedom and change','Emotional life gets a breath of fresh air. New people, a new living situation or new habits bring relief.','Sudden changes in mood, home or family routines feel unsettling. The need for space is real and is better named than acted out.'],
    'Moon|Neptune':['sensitivity and empathy','Intuition, dreams and compassion are heightened, which favours creative, spiritual and caring pursuits.','Feelings are porous, and it is easy to absorb other people\'s moods or drift into escapism. Rest, boundaries and reality checks help.'],
    'Moon|Pluto':['emotional depth and renewal','Deep feelings come up to be healed, bringing emotional honesty and a stronger inner core.','Intense emotions, old family patterns or control issues surface. What is felt fully can finally be released.'],
    'Mercury|Mercury':['ideas and conversation','Thinking is quick and communication flows. This favours learning, planning, paperwork and short trips.','Mixed messages, hurry and information overload are likely. Double-check details and say things once, plainly.'],
    'Mercury|Venus':['words and affection','Kind words, social ease and good taste support agreements, writing and warm conversations.','Politeness can hide the point, or pleasant talk can replace substance. Be gracious and still say the true thing.'],
    'Mercury|Mars':['mind and drive','The mind is sharp and decisive. Debate, problem solving and direct talk come easily.','Words come out fast and hot. Arguments and hasty decisions are the risk, so let the first draft cool.'],
    'Mercury|Jupiter':['ideas and vision','Big-picture thinking, learning, teaching, publishing and travel plans all open up.','It is easy to promise too much, gloss over details or talk past the facts. Keep the vision and check the fine print.'],
    'Mercury|Saturn':['thought and discipline','Concentration deepens. Serious study, careful planning and lasting decisions are well made.','Thinking turns cautious or self-critical and communication can meet delays. Patience and precise wording carry it.'],
    'Mercury|Uranus':['mind and insight','Flashes of insight, original ideas and new perspectives or technology arrive.','Nerves are wired and plans change without notice. Write the ideas down and avoid snap announcements.'],
    'Mercury|Neptune':['mind and imagination','Imagination, intuition and poetic thinking are strong. This is excellent for art, music and reading between the lines.','Facts get foggy and misunderstandings or deception are possible. Confirm in writing and postpone binding decisions while things are unclear.'],
    'Mercury|Pluto':['mind and depth','The mind goes deep. Research, honest conversations and persuasive speech are powerful.','Obsessive thinking or battles of will through words can take over. Look for the truth and let go of the need to win.'],
    'Venus|Venus':['love and values','Affection, pleasure and beauty are highlighted. It is a sweet time for relationships and for enjoying what you value.','Tastes and wants clash, or comfort wins over effort. Notice what you truly value and what is merely pleasant.'],
    'Venus|Mars':['affection and desire','Attraction, passion and creative spark are lively, and giving and taking are in balance.','Desire and affection want different things, which brings friction, jealousy or impulsive attraction. Honesty about what is wanted settles it.'],
    'Venus|Jupiter':['love and abundance','Generosity, good fortune in love and money, celebration and social warmth are all favoured.','There can be too much of a good thing: overspending, overindulgence or expecting more than a person can give.'],
    'Venus|Saturn':['love and commitment','Relationships and finances become more serious and stable, with loyalty, commitment and lasting value.','Affection can feel restricted or tested by distance, duty or doubt. Relationships and budgets show what they are really made of.'],
    'Venus|Uranus':['love and freedom','Fresh attraction, new friends and a taste for something different bring excitement to love and style.','Sudden attractions or a need for space disrupt relationships and spending. Ask whether it is the person or the freedom that is wanted.'],
    'Venus|Neptune':['love and ideals','Romance, compassion and artistic inspiration are heightened, and love feels soulful.','Idealising people, unclear boundaries or money that slips away are the risks. Love the real person, not the dream.'],
    'Venus|Pluto':['love and intensity','Relationships deepen and passion transforms. Values and finances can be powerfully renewed.','Jealousy, possessiveness or all-or-nothing attachment can surface. A relationship or a set of values is being remade from the root.'],
    'Mars|Mars':['energy and initiative','Physical energy and motivation peak. It is a strong time to begin projects and push forward.','Anger and competition are quick to flare. Channel the charge into exercise or hard work.'],
    'Mars|Jupiter':['action and opportunity','Bold moves pay off. Enthusiasm, courage and good timing support ventures and physical effort.','Overreach and risk-taking are the hazards: doing too much, too fast, or fighting for a principle past the point of sense.'],
    'Mars|Saturn':['drive and discipline','Sustained, patient effort gets real work done. Endurance and strategy are strong.','Action meets a brake. Frustration and blocked effort are common, so work steadily and avoid forcing.'],
    'Mars|Uranus':['action and disruption','There is courage to break a stale pattern and act independently, with inventive solutions.','Impulsive, accident-prone energy and sudden conflict are possible. Slow down with vehicles, tools and tempers.'],
    'Mars|Neptune':['action and inspiration','Action is inspired by ideals, compassion, art or spiritual practice.','Energy scatters or motives blur. Avoid passive resentment, and choose aims that can be stated plainly.'],
    'Mars|Pluto':['willpower and force','There is tremendous stamina and determination to transform something for good.','Power struggles and compulsive drive can take over. Do not force outcomes, and stay well clear of ruthless tactics.'],
    'Jupiter|Jupiter':['growth and faith','A new cycle of opportunity, learning and confidence opens. The Jupiter return comes about every twelve years.','Growth needs adjusting, and beliefs and plans are checked against results.'],
    'Jupiter|Saturn':['expansion and structure','Vision and realism cooperate, supporting practical growth, career progress and sound long-term plans.','Hope and caution pull against each other. Decide what to grow and what to consolidate.'],
    'Jupiter|Uranus':['breakthrough and opportunity','Lucky breaks, sudden openings and the freedom to explore a new path are favoured.','Restless leaps and over-optimistic gambles are the risk. Take the opening and keep a foot on the ground.'],
    'Jupiter|Neptune':['faith and vision','Idealism, generosity, spiritual growth and creative inspiration expand.','Inflated hopes and vague promises can mislead. Faith without facts leads to disappointment.'],
    'Jupiter|Pluto':['ambition and power','Large-scale success, influence and the capacity to make far-reaching improvements are available.','A hunger for more power or certainty can take hold. Ambition needs an ethical compass.'],
    'Saturn|Saturn':['maturity and accountability','Past effort is consolidated and responsibility is rewarded. The Saturn return, near ages 29 and 58, opens a new chapter of adulthood.','Structures are tested. What was built carelessly needs repair, and what is real gets stronger.'],
    'Saturn|Uranus':['structure and change','Old and new are integrated through careful reform and practical innovation.','There is tension between security and freedom. A structure must bend or it will break.'],
    'Saturn|Neptune':['reality and dreams','Dreams are given form through disciplined creativity, service and grounded spirituality.','Doubt, disillusion or tiredness arrive as an illusion meets reality. Rebuild faith on what is true.'],
    'Saturn|Pluto':['endurance and deep restructuring','There is great resilience and the ability to rebuild from the foundation up.','Heavy pressure and hard endings are possible. Face what must be faced and conserve strength.'],
    'Uranus|Uranus':['freedom and individuality','This is a turning point in becoming more authentically yourself. The Uranus opposition falls near ages 40 to 42.','Rebellion and restlessness mark a change of life stage. Change what truly needs changing and keep what still fits.'],
    'Uranus|Neptune':['awakening and vision','New ideals and inspired, original thinking emerge.','It can be hard to tell liberation from escape.'],
    'Uranus|Pluto':['radical change','There is courage for deep, freeing change.','Upheaval and urgency are in the air. Change is coming, so steer it.'],
    'Neptune|Neptune':['ideals and faith','Dreams and spiritual values are refined.','Disenchantment clears the way for wiser ideals. The Neptune square falls near age 41.'],
    'Neptune|Pluto':['spiritual depth','A slow, deep spiritual renewal is under way.','Old beliefs are quietly dissolving.'],
    'Pluto|Pluto':['power and regeneration','There is a deep reclaiming of personal power.','A confrontation with control, loss and what must be released is under way. The Pluto square arrives in midlife.']
  };
  var ORDER = ['Sun','Moon','Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto'];
  function lc1(s){ return s.charAt(0).toLowerCase() + s.slice(1); }
  function pairTheme(a, b){
    var ia = ORDER.indexOf(a), ib = ORDER.indexOf(b);
    if (ia >= 0 && ib >= 0){ return PAIR[(ia <= ib ? a + '|' + b : b + '|' + a)]; }
    var pt = ia < 0 ? a : b, other = ia < 0 ? b : a;
    var k = PL[other].kw, kl = lc1(k);
    if (pt === 'Chiron') return ['a sensitive place meeting ' + kl, k + ' can help heal an old sore spot and turn experience into wisdom worth sharing.', 'A tender place is pressed here by ' + kl + '. Treat it as a signal for care and mentoring, not as failure.'];
    if (pt === 'Node') return ['the path of growth meeting ' + kl, k + ' lines up with the direction of growth, so people and openings that fit the path tend to appear.', 'There is a crossroads between familiar habits and the path of growth, stirred by ' + kl + '.'];
    if (pt === 'Asc') return ['outlook and self-presentation meeting ' + kl, k + ' shows up easily in the way the world is met, in the body and in first impressions.', k + ' pushes on self-presentation and on close partnerships, and asks for adjustment.'];
    return ['career and public direction meeting ' + kl, k + ' supports career, reputation and long-term direction.', k + ' presses on career, public role and the balance between work and home.'];
  }

  var PHASES = [
    ['New Moon phase','A beginning. A new cycle of about 29 years is seeding, so act on instinct and start things, even without a full plan.'],
    ['Crescent phase','Momentum builds against the pull of the past. Persistence matters more than speed.'],
    ['First Quarter phase','A crisis of action. This is a time of decisions, visible building and committing to a direction.'],
    ['Gibbous phase','Refinement and preparation. Perfect the skill and the plan before the results show.'],
    ['Full Moon phase','Culmination and visibility. What began at the progressed New Moon about fourteen years ago bears fruit, and relationships take centre stage.'],
    ['Disseminating phase','A time to share, teach and pass on what has been learned.'],
    ['Last Quarter phase','A crisis of meaning. Old structures are questioned and life is reoriented from the inside.'],
    ['Balsamic phase','Release, closure and quiet preparation before the next progressed New Moon.']
  ];

  var TYPES = [
    {k:'natal', n:'Birth Chart', two:false, info:'The birth chart is the map of the sky at the moment of birth. Every other chart here is read against it.'},
    {k:'transit', n:'Transits', two:false, info:'Transits compare where the planets are on the chosen date (outer ring) with the birth chart (inner ring). They describe what is active now and for how long.'},
    {k:'prog', n:'Progressed', two:false, info:'Secondary progressions move the chart forward one day for every year of life. They describe inner development: the slow change in who you are becoming.'},
    {k:'sarc', n:'Solar Arc', two:false, info:'Solar arc directions move every point forward by the same distance the progressed Sun has travelled, about one degree per year. Contacts within one degree often coincide with concrete events.'},
    {k:'sret', n:'Solar Return', two:false, info:'The solar return is the chart for the exact moment the Sun returns to its birth position each year. It describes the year from one birthday to the next. This one is cast for the birth place.'},
    {k:'lret', n:'Lunar Return', two:false, info:'The lunar return is the chart for the moment the Moon returns to its birth position, about every 27 days. It describes the emotional tone of the coming month. This one is cast for the birth place.'},
    {k:'drac', n:'Draconic', two:false, info:'The draconic chart resets the zodiac so that the North Node sits at 0 degrees Aries. It is read as a chart of deeper motivation. The outer ring shows the draconic positions against the birth chart.'},
    {k:'syn', n:'Synastry', two:true, info:'Synastry places the second person (outer ring) around the first person\'s birth chart (inner ring) to show how two people affect each other.'},
    {k:'comp', n:'Composite', two:true, info:'The composite chart is built from the midpoints between two charts. It describes the relationship itself as a third entity.'},
    {k:'dav', n:'Davison', two:true, info:'The Davison chart is cast for the midpoint in time and place between two births. Like the composite it describes the relationship, but it is a real moment in the sky.'}
  ];
  /* ================= helpers ================= */
  var A = null, BODIES = [], state = {type:'transit', view:'read', filt:'all', place:{a:null, b:null}, last:null};
  function $(id){ return document.getElementById(id); }
  function rad(x){ return x * Math.PI / 180; }
  function deg(x){ return x * 180 / Math.PI; }
  function norm(x){ x = x % 360; return x < 0 ? x + 360 : x; }
  function d180(a, b){ return ((a - b + 540) % 360 + 360) % 360 - 180; }
  function sep(a, b){ return Math.abs(d180(a, b)); }
  function pad(n){ n = String(n); return n.length < 2 ? '0' + n : n; }
  function esc(s){ return String(s === null || s === undefined ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function trim(s){ return String(s || '').replace(/^\s+|\s+$/g, ''); }
  function cap(s){ return s.charAt(0).toUpperCase() + s.slice(1); }
  function pn(k){ return NAME[k] || k; }
  function ord(n){ var s = ['th','st','nd','rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
  function sIdx(l){ return Math.floor(norm(l) / 30); }
  function dm(l){ var x = norm(l) % 30, d = Math.floor(x), m = Math.floor((x - d) * 60); return d + '°' + pad(m) + '′'; }
  function where(l){ return dm(l) + ' ' + SIGNS[sIdx(l)]; }
  function orbTxt(o){ var d = Math.floor(o), m = Math.round((o - d) * 60); if (m === 60){ d++; m = 0; } return d + '°' + pad(m) + '′'; }
  function fmtDay(d){ return d.toLocaleDateString(undefined, {year:'numeric', month:'short', day:'numeric'}); }
  function fmtFull(d){ return d.toLocaleString(undefined, {year:'numeric', month:'long', day:'numeric', hour:'numeric', minute:'2-digit'}); }
  function gl(k){ var g = PL[k].g; return g.length > 1 ? '<b style="font-size:12px">' + g + '</b>' : '<span class="ecs-g">' + g + VS + '</span>'; }
  function isLum(k){ return k === 'Sun' || k === 'Moon'; }
  function isPt(k){ return k === 'Asc' || k === 'MC' || k === 'Node' || k === 'Chiron'; }
  function isAng(k){ return k === 'Asc' || k === 'MC'; }

  /* ================= ephemeris ================= */
  function lonOf(b, d){
    var t = A.MakeTime(d);
    if (b === 'Sun') return A.SunPosition(t).elon;
    if (b === 'Moon') return A.EclipticGeoMoon(t).lon;
    if (b === 'Node'){
      var T = t.tt / 36525;
      return norm(125.04452 - 1934.136261 * T + 0.0020708 * T * T + T * T * T / 450000);
    }
    if (b === 'Chiron'){
      var c = window.aiaChironAt ? window.aiaChironAt(d.getTime() / 864e5 + 2440587.5) : null;
      return c ? norm(c.lon) : null;
    }
    var v = A.GeoVector(A.Body[b], t, true);
    var r = A.RotateVector(A.Rotation_EQJ_ECT(t), v);
    return norm(A.SphereFromVector(r).lon);
  }
  function bodiesAt(d){
    var p = {}, i, b, l, sp;
    for (i = 0; i < BODIES.length; i++){
      b = BODIES[i]; l = lonOf(b, d);
      if (l === null) continue;
      sp = d180(lonOf(b, new Date(d.getTime() + 432e5)), lonOf(b, new Date(d.getTime() - 432e5)));
      p[b] = {lon:l, sp:sp, rx:(sp < 0 && b !== 'Node' && b !== 'Sun' && b !== 'Moon')};
    }
    return p;
  }
  function obliq(d){ return A.e_tilt(A.MakeTime(d)).tobl; }
  function ascFrom(ramc, eps, lat){
    var r = rad(ramc), e = rad(eps), f = rad(lat);
    return norm(deg(Math.atan2(Math.cos(r), -(Math.sin(r) * Math.cos(e) + Math.tan(f) * Math.sin(e)))));
  }
  function angles(d, lat, lon){
    var t = A.MakeTime(d), eps = obliq(d);
    var ramc = norm(A.SiderealTime(t) * 15 + lon), r = rad(ramc), e = rad(eps);
    var mc = norm(deg(Math.atan2(Math.sin(r), Math.cos(r) * Math.cos(e))));
    return {asc:ascFrom(ramc, eps, lat), mc:mc, ramc:ramc, eps:eps};
  }
  function raToLon(ra, eps){ var r = rad(ra), e = rad(eps); return norm(deg(Math.atan2(Math.sin(r), Math.cos(r) * Math.cos(e)))); }
  function placidus(an, lat){
    var e = rad(an.eps), f = rad(lat), cus = [];
    function cusp(fr, upper){
      var ra = upper ? an.ramc + fr * 90 : an.ramc + 180 - fr * 90, lam = 0, i, dec, x, ad;
      for (i = 0; i < 30; i++){
        lam = raToLon(ra, an.eps);
        dec = Math.asin(Math.sin(e) * Math.sin(rad(lam)));
        x = Math.tan(f) * Math.tan(dec);
        if (Math.abs(x) >= 1) return null;
        ad = deg(Math.asin(x));
        ra = upper ? an.ramc + fr * (90 + ad) : an.ramc + 180 - fr * (90 - ad);
      }
      return raToLon(ra, an.eps);
    }
    var c11 = cusp(1 / 3, true), c12 = cusp(2 / 3, true), c2 = cusp(2 / 3, false), c3 = cusp(1 / 3, false);
    if (c11 === null || c12 === null || c2 === null || c3 === null) return null;
    cus[1] = an.asc; cus[10] = an.mc; cus[11] = c11; cus[12] = c12; cus[2] = c2; cus[3] = c3;
    cus[4] = norm(an.mc + 180); cus[5] = norm(c11 + 180); cus[6] = norm(c12 + 180);
    cus[7] = norm(an.asc + 180); cus[8] = norm(c2 + 180); cus[9] = norm(c3 + 180);
    return cus;
  }
  function equalFrom(start){ var c = [], i; for (i = 1; i <= 12; i++) c[i] = norm(start + (i - 1) * 30); return c; }
  function housesFor(an, lat, hs){
    if (hs === 'W') return {cus:equalFrom(Math.floor(an.asc / 30) * 30), label:'Whole Sign'};
    if (hs === 'E') return {cus:equalFrom(an.asc), label:'Equal'};
    var c = placidus(an, lat);
    if (!c) return {cus:equalFrom(an.asc), label:'Equal (Placidus cannot be drawn this far north or south)'};
    return {cus:c, label:'Placidus'};
  }
  function houseOf(l, cus){
    for (var i = 1; i <= 12; i++){
      var a = cus[i], b = cus[i === 12 ? 1 : i + 1], span = norm(b - a);
      if (norm(l - a) < span) return i;
    }
    return 1;
  }
  function makeChart(utc, lat, lon, hs, notime){
    var pos = bodiesAt(utc), an = null, H;
    if (notime){
      H = {cus:equalFrom(Math.floor(pos.Sun.lon / 30) * 30), label:'Solar houses (the Sun sign as the 1st house)'};
    } else {
      an = angles(utc, lat, lon);
      pos.Asc = {lon:an.asc}; pos.MC = {lon:an.mc};
      H = housesFor(an, lat, hs);
    }
    return {utc:utc, pos:pos, cus:H.cus, an:an, notime:!!notime, hs:H.label, lat:lat, lon:lon};
  }
  function bisect(fn, t0, t1){
    var f0 = fn(t0), i, m, fm;
    for (i = 0; i < 42; i++){
      m = (t0 + t1) / 2; fm = fn(m);
      if ((f0 < 0) === (fm < 0)){ t0 = m; f0 = fm; } else { t1 = m; }
    }
    return (t0 + t1) / 2;
  }

  /* ================= time zones ================= */
  function tzOffsetMs(ms, tz){
    var dtf = new Intl.DateTimeFormat('en-US', {timeZone:tz, hourCycle:'h23', year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', second:'2-digit'});
    var p = {}, parts = dtf.formatToParts(new Date(ms)), i;
    for (i = 0; i < parts.length; i++) p[parts[i].type] = parts[i].value;
    var h = +p.hour; if (h === 24) h = 0;
    return Date.UTC(+p.year, +p.month - 1, +p.day, h, +p.minute, +p.second) - Math.floor(ms / 1000) * 1000;
  }
  function validTz(tz){ try { new Intl.DateTimeFormat('en-US', {timeZone:tz}); return !!tz; } catch (e){ return false; } }
  function zonedToUtc(y, m, d, hh, mi, pl){
    var local = Date.UTC(y, m - 1, d, hh, mi, 0), g = local, i;
    if (typeof pl.off === 'number') return new Date(local - pl.off * 36e5);
    for (i = 0; i < 3; i++) g = local - tzOffsetMs(g, pl.tz);
    return new Date(g);
  }

  /* ================= aspects ================= */
  function orbTransit(o){ return ({Moon:1, Sun:2, Mercury:2, Venus:2, Mars:2, Node:2, Chiron:2})[o] || 3; }
  function orbNatal(o, i, asp){
    var lum = isLum(o) || isLum(i), pt = isPt(o) || isPt(i);
    if (asp.a === 60) return pt ? 3 : (lum ? 5 : 4);
    return pt ? 4 : (lum ? 8 : 6);
  }
  function orbSyn(o, i, asp){
    var lum = isLum(o) || isLum(i), pt = isPt(o) || isPt(i);
    if (asp.a === 60) return pt ? 2.5 : (lum ? 4 : 3);
    return pt ? 3.5 : (lum ? 6 : 5);
  }
  function orbOne(){ return 1; }
  function orbTwo(){ return 2; }
  function findAsp(l1, l2, o, i, orbFn){
    var s = sep(l1, l2), k, x;
    for (k = 0; k < ASPS.length; k++){
      x = Math.abs(s - ASPS[k].a);
      if (x <= orbFn(o, i, ASPS[k])) return {asp:ASPS[k], orb:x};
    }
    return null;
  }
  function keysOf(pos){
    var out = [], all = BODIES.concat(['Asc','MC']), i;
    for (i = 0; i < all.length; i++) if (pos[all[i]]) out.push(all[i]);
    return out;
  }
  function cross(outer, inner, orbFn, skipSame, outerPlanetsOnly){
    var ko = keysOf(outer), ki = keysOf(inner), out = [], a, b, f, l2, f2;
    for (a = 0; a < ko.length; a++){
      if (outerPlanetsOnly && isAng(ko[a])) continue;
      for (b = 0; b < ki.length; b++){
        if (skipSame && ko[a] === ki[b]) continue;
        f = findAsp(outer[ko[a]].lon, inner[ki[b]].lon, ko[a], ki[b], orbFn);
        if (!f) continue;
        f.o = ko[a]; f.i = ki[b]; f.app = null;
        if (typeof outer[ko[a]].sp === 'number'){
          l2 = outer[ko[a]].lon + outer[ko[a]].sp * 0.2;
          f2 = Math.abs(sep(l2, inner[ki[b]].lon) - f.asp.a);
          f.app = f2 < f.orb;
        }
        out.push(f);
      }
    }
    out.sort(function(x, y){ return x.orb - y.orb; });
    return out;
  }
  function within(pos, orbFn){
    var k = keysOf(pos), out = [], a, b, f;
    for (a = 0; a < k.length; a++) for (b = a + 1; b < k.length; b++){
      if (isAng(k[a]) && isAng(k[b])) continue;
      f = findAsp(pos[k[a]].lon, pos[k[b]].lon, k[a], k[b], orbFn);
      if (f){ f.o = k[a]; f.i = k[b]; f.app = null; out.push(f); }
    }
    out.sort(function(x, y){ return x.orb - y.orb; });
    return out;
  }

  /* ================= chart builders ================= */
  function progressed(N, d){
    var pd = new Date(N.utc.getTime() + (d.getTime() - N.utc.getTime()) / 365.2422);
    var p = bodiesAt(pd), arc = norm(p.Sun.lon - N.pos.Sun.lon);
    if (N.an){
      var mc = norm(N.an.mc + arc), eps = obliq(pd);
      var ramc = norm(deg(Math.atan2(Math.sin(rad(mc)) * Math.cos(rad(eps)), Math.cos(rad(mc)))));
      p.Asc = {lon:ascFrom(ramc, eps, N.lat)}; p.MC = {lon:mc};
    }
    return {pos:p, date:pd, arc:arc};
  }
  function progMoonIngress(N, P){
    var cur = P.pos.Moon.lon, target = (sIdx(cur) + 1) * 30 % 360, t0 = P.date.getTime(), step = 36e5 * 2, t = t0, k;
    function f(ms){ return d180(lonOf('Moon', new Date(ms)), target); }
    for (k = 0; k < 40; k++){
      if (f(t) < 0 && f(t + step) >= 0){
        var hit = bisect(f, t, t + step);
        return {date:new Date(N.utc.getTime() + (hit - N.utc.getTime()) * 365.2422), sign:sIdx(target)};
      }
      t += step;
    }
    return null;
  }
  function solarReturn(N, d){
    var t = A.SearchSunLongitude(N.pos.Sun.lon, A.MakeTime(new Date(d.getTime() - 366 * 864e5)), 368);
    return t ? t.date : null;
  }
  function nextSolarReturn(N, d){
    var t = A.SearchSunLongitude(N.pos.Sun.lon, A.MakeTime(new Date(d.getTime() + 6e4)), 368);
    return t ? t.date : null;
  }
  function lunarReturn(N, d){
    var target = N.pos.Moon.lon, step = 2 * 36e5, t = d.getTime() - 28.6 * 864e5, end = d.getTime(), best = null;
    function f(ms){ return d180(lonOf('Moon', new Date(ms)), target); }
    var a = f(t), b;
    while (t < end){
      b = f(t + step);
      if (a < 0 && b >= 0 && Math.abs(a) < 30){ var hit = bisect(f, t, t + step); if (hit <= end) best = hit; }
      a = b; t += step;
    }
    return best ? new Date(best) : null;
  }
  function shifted(pos, by){
    var out = {}, k;
    for (k in pos) if (pos.hasOwnProperty(k)) out[k] = {lon:norm(pos[k].lon + by)};
    return out;
  }
  function mid(a, b){ return norm(a + d180(b, a) / 2); }
  function composite(Na, Nb, hs){
    var pos = {}, k = keysOf(Na.pos), i, cus, label, hasAng = !!(Na.an && Nb.an);
    for (i = 0; i < k.length; i++){
      if (!Nb.pos[k[i]]) continue;
      if (isAng(k[i]) && !hasAng) continue;
      pos[k[i]] = {lon:mid(Na.pos[k[i]].lon, Nb.pos[k[i]].lon)};
    }
    if (hasAng){
      if (norm(pos.Asc.lon - pos.MC.lon) > 180) pos.MC.lon = norm(pos.MC.lon + 180);
      if (hs === 'W'){ cus = equalFrom(Math.floor(pos.Asc.lon / 30) * 30); label = 'Whole Sign'; }
      else if (hs === 'E'){ cus = equalFrom(pos.Asc.lon); label = 'Equal'; }
      else {
        cus = []; label = 'Midpoint houses';
        for (i = 1; i <= 12; i++){
          var c = mid(Na.cus[i], Nb.cus[i]), want = norm(pos.Asc.lon + (i - 1) * 30);
          if (Math.abs(d180(c, want)) > 90) c = norm(c + 180);
          cus[i] = c;
        }
        cus[1] = pos.Asc.lon; cus[7] = norm(pos.Asc.lon + 180); cus[10] = pos.MC.lon; cus[4] = norm(pos.MC.lon + 180);
      }
    } else { cus = equalFrom(Math.floor(pos.Sun.lon / 30) * 30); label = 'Solar houses (the Sun sign as the 1st house)'; }
    return {pos:pos, cus:cus, an:hasAng ? {asc:pos.Asc.lon, mc:pos.MC.lon} : null, notime:!hasAng, hs:label};
  }
  function transitEvents(N, d, hasDays, aheadDays){
    var slow = ['Jupiter','Saturn','Uranus','Neptune','Pluto','Chiron','Node'], offs = [0, 60, -60, 90, -90, 120, -120, 180];
    var t0 = d.getTime() - hasDays * 864e5, n = hasDays + aheadDays, ev = [], keys = keysOf(N.pos), b, i, j, o, k, L, target, a, c;
    for (b = 0; b < slow.length; b++){
      if (BODIES.indexOf(slow[b]) < 0) continue;
      L = [];
      for (i = 0; i <= n; i++) L.push(lonOf(slow[b], new Date(t0 + i * 864e5)));
      for (j = 0; j < keys.length; j++){
        for (o = 0; o < offs.length; o++){
          target = norm(N.pos[keys[j]].lon + offs[o]);
          for (i = 0; i < n; i++){
            a = d180(L[i], target); c = d180(L[i + 1], target);
            if (Math.abs(a) > 4 || Math.abs(c) > 4) continue;
            if ((a < 0) === (c < 0) && a !== 0) continue;
            (function(body, tgt, lo){
              var hit = bisect(function(ms){ return d180(lonOf(body, new Date(ms)), tgt); }, lo, lo + 864e5);
              ev.push({date:new Date(hit), o:body, i:keys[j], a:Math.abs(offs[o])});
            })(slow[b], target, t0 + i * 864e5);
          }
        }
      }
    }
    ev.sort(function(x, y){ return x.date - y.date; });
    var count = {}, seen = {};
    for (k = 0; k < ev.length; k++){ var id = ev[k].o + '|' + ev[k].i + '|' + ev[k].a; count[id] = (count[id] || 0) + 1; }
    for (k = 0; k < ev.length; k++){
      var id2 = ev[k].o + '|' + ev[k].i + '|' + ev[k].a;
      seen[id2] = (seen[id2] || 0) + 1; ev[k].pass = seen[id2]; ev[k].passes = count[id2];
      for (i = 0; i < ASPS.length; i++) if (ASPS[i].a === ev[k].a) ev[k].asp = ASPS[i];
    }
    return ev;
  }

  /* ================= readings ================= */
  function para(label, html){ return '<p><b>' + label + '</b>' + html + '</p>'; }
  function themeParas(o, i, asp, syn){
    var T = pairTheme(o, i), h = para('The theme', esc(cap(T[0])) + '. ' + esc(syn ? asp.syn : asp.feel));
    if (asp.kind === 'c') h += para('At its best', esc(T[1])) + para('The pressure point', esc(T[2]));
    else if (asp.kind === 's') h += para('How it tends to show up', esc(T[1]));
    else h += para('The pressure point', esc(T[2])) + para('The growth on offer', esc(T[1]));
    return h;
  }
  function yourPoint(i){ return 'your ' + (isAng(i) ? '' : 'natal ') + pn(i); }
  function landing(o, oLon, i, N, lead){
    var th = houseOf(oLon, N.cus), nh = i === 'Asc' ? 1 : (i === 'MC' && N.an ? houseOf(N.pos.MC.lon, N.cus) : houseOf(N.pos[i].lon, N.cus));
    var s = lead + ' ' + pn(o) + ' is in your ' + ord(th) + ' house of ' + HOUSE[th] + '. ';
    if (th === nh) s += cap(yourPoint(i)) + ' is in the same house, so this area of life carries the whole story.';
    else s += cap(yourPoint(i)) + ' belongs to your ' + ord(nh) + ' house of ' + HOUSE[nh] + ', so the story tends to play out between these two areas of life.';
    if (N.notime) s += ' Houses here are counted from the Sun sign because the birth time is unknown.';
    return s;
  }
  function transitRead(x, N, T, exact){
    var h = para('What is happening', esc(PL[x.o].tr + ' Here it reaches ' + yourPoint(x.i) + ', which describes ' + PL[x.i].nat + '.'));
    h += themeParas(x.o, x.i, x.asp, false);
    if (T && T[x.o]) h += para('Where it lands', esc(landing(x.o, T[x.o].lon, x.i, N, 'Transiting')));
    var t = PL[x.o].dur;
    if (x.app === true) t += ' Right now it is still building toward exact.';
    if (x.app === false) t += ' Right now it has passed exact and is easing.';
    if (exact) t += ' Exact ' + (exact.passes > 1 ? 'pass ' + exact.pass + ' of ' + exact.passes + ' in this window' : 'hit') + ': ' + fmtDay(exact.date) + '.';
    if (T && T[x.o] && T[x.o].rx) t += ' ' + pn(x.o) + ' is retrograde, which often means a review of something already begun.';
    h += para('Timing', esc(t)) + para('Working with it', esc(PL[x.o].tip));
    return h;
  }
  function progRead(x, N, P){
    var h = para('What is happening', esc(PL[x.o].prog + ' It is now ' + orbTxt(x.orb) + ' from an exact ' + x.asp.name.toLowerCase() + ' to ' + yourPoint(x.i) + ', which describes ' + PL[x.i].nat + '.'));
    h += themeParas(x.o, x.i, x.asp, false);
    h += para('Where it lands', esc(landing(x.o, P.pos[x.o].lon, x.i, N, 'Progressed')));
    h += para('Timing', esc(x.o === 'Moon' ? 'A progressed Moon contact is felt for about a month either side of exact, and it often times the mood and focus of that month.' : 'Progressed contacts are slow. This one is felt for roughly a year either side of exact and marks a real stage in your development.'));
    return h;
  }
  function sarcRead(x, N){
    var h = para('What is happening', esc('Solar arc ' + pn(x.o) + ' carries ' + lc1(PL[x.o].kw) + ' to ' + yourPoint(x.i) + ', which describes ' + PL[x.i].nat + '.'));
    h += themeParas(x.o, x.i, x.asp, false);
    h += para('Timing', esc('This contact is ' + orbTxt(x.orb) + ' from exact. Solar arcs stay within orb for about a year either side, and they often line up with a clear event or decision.'));
    return h;
  }
  function dracRead(x, D){
    var h = para('What is happening', esc('Your draconic ' + pn(x.o) + ' at ' + where(D[x.o].lon) + ' falls on ' + yourPoint(x.i) + '. The draconic chart describes deeper motivation, so this shows ' + lc1(PL[x.o].kw) + ' at that level feeding directly into ' + PL[x.i].nat + '.'));
    h += themeParas(x.o, x.i, x.asp, false);
    h += para('Reading it', esc(x.asp.a === 0 ? 'A draconic conjunction to a birth chart point is the strongest link. What this part of you does in daily life is in line with a much older motive.' : 'This is a supporting link between everyday personality and deeper motive. The conjunctions and oppositions in this list carry the most weight.'));
    return h;
  }
  function synRead(x, Na, Nb, an, bn){
    var h = para('What is happening', esc(bn + '’s ' + pn(x.o) + ' (' + lc1(PL[x.o].kw) + ') meets ' + an + '’s ' + pn(x.i) + ', which describes ' + PL[x.i].nat + '.'));
    h += themeParas(x.o, x.i, x.asp, true);
    var th = houseOf(Nb.pos[x.o].lon, Na.cus);
    if (!Na.notime) h += para('Where it lands', esc(bn + '’s ' + pn(x.o) + ' falls in ' + an + '’s ' + ord(th) + ' house of ' + HOUSE[th] + ', so that is the area of ' + an + '’s life this contact touches most.'));
    return h;
  }
  function natalRead(x, C, rel){
    var h = para('What is happening', esc(pn(x.o) + ' at ' + where(C.pos[x.o].lon) + ' and ' + pn(x.i) + ' at ' + where(C.pos[x.i].lon) + ' are linked by a ' + x.asp.name.toLowerCase() + (rel ? ' in the relationship chart' : '') + '. This joins ' + PL[x.o].nat + ' with ' + PL[x.i].nat + '.'));
    h += themeParas(x.o, x.i, x.asp, !!rel);
    return h;
  }
  function aspBlock(x, labO, labI, meta, body, open){
    return '<details class="ecs-asp" style="--ecs-c:' + x.asp.col + '"' + (open ? ' open' : '') + '><summary><b>' + gl(x.o) + ' ' + esc(labO) + pn(x.o) + ' ' + x.asp.n + ' ' + esc(labI) + pn(x.i) + ' ' + gl(x.i) + '</b><span class="ecs-meta">' + esc(meta) + '</span></summary><div class="ecs-read">' + body + '</div></details>';
  }
  function placeLine(k, C, label){
    var l = C.pos[k].lon, s = (label || pn(k)) + ' in ' + SIGNS[sIdx(l)];
    if (!isAng(k)) s += ', ' + ord(houseOf(l, C.cus)) + ' house';
    return s;
  }

  /* ================= people ================= */
  function setPlace(w, p){
    state.place[w] = p;
    $('ecs-' + w + '-ok').textContent = p ? ('Using ' + p.label + ' (' + (+p.lat).toFixed(2) + ', ' + (+p.lon).toFixed(2) + ', ' + (typeof p.off === 'number' ? 'UTC offset ' + p.off : p.tz) + ')') : '';
  }
  function findPlace(w){
    var q = trim($('ecs-' + w + '-place').value), box = $('ecs-' + w + '-places');
    if (q.length < 2){ box.innerHTML = '<p class="ecs-dim">Type at least two letters of the town.</p>'; return; }
    var name = trim(q.split(',')[0]), rest = trim(q.toLowerCase().split(',').slice(1).join(' '));
    box.innerHTML = '<p class="ecs-dim">Searching...</p>';
    var xhr = new XMLHttpRequest();
    xhr.open('GET', 'https://geocoding-api.open-meteo.com/v1/search?count=10&language=en&format=json&name=' + encodeURIComponent(name), true);
    xhr.onreadystatechange = function(){
      if (xhr.readyState !== 4) return;
      var res = [];
      try { res = JSON.parse(xhr.responseText).results || []; } catch (e){ res = []; }
      if (rest){
        var f = [], i;
        for (i = 0; i < res.length; i++) if (((res[i].admin1 || '') + ' ' + (res[i].country || '') + ' ' + (res[i].country_code || '')).toLowerCase().indexOf(rest) >= 0) f.push(res[i]);
        if (f.length) res = f;
      }
      if (!res.length){ box.innerHTML = '<p class="ecs-dim">No match found. Try the nearest larger town, or enter coordinates by hand.</p>'; return; }
      box.innerHTML = '';
      res = res.slice(0, 6);
      for (var k = 0; k < res.length; k++) (function(r, first){
        var b = document.createElement('button'); b.type = 'button';
        var label = r.name + (r.admin1 ? ', ' + r.admin1 : '') + (r.country ? ', ' + r.country : '');
        b.textContent = label;
        b.onclick = function(){
          var all = box.getElementsByTagName('button'), i2;
          for (i2 = 0; i2 < all.length; i2++) all[i2].className = '';
          b.className = 'ecs-on';
          $('ecs-' + w + '-lat').value = r.latitude; $('ecs-' + w + '-lon').value = r.longitude; $('ecs-' + w + '-tz').value = r.timezone || '';
          setPlace(w, {label:label, lat:r.latitude, lon:r.longitude, tz:r.timezone || 'UTC'});
        };
        box.appendChild(b);
        if (first) b.onclick();
      })(res[k], k === 0);
    };
    xhr.onerror = function(){ box.innerHTML = '<p class="ecs-dim">The town search could not be reached. Enter coordinates by hand instead.</p>'; };
    xhr.send();
  }
  function manualSync(w){
    var la = parseFloat($('ecs-' + w + '-lat').value), lo = parseFloat($('ecs-' + w + '-lon').value), tz = trim($('ecs-' + w + '-tz').value), cur = state.place[w];
    if (isNaN(la) || isNaN(lo)) return;
    if (cur && Math.abs(cur.lat - la) < 1e-6 && Math.abs(cur.lon - lo) < 1e-6 && (cur.tz === tz || typeof cur.off === 'number')) return;
    if (!validTz(tz)) return;
    setPlace(w, {label:trim($('ecs-' + w + '-place').value) || 'Entered coordinates', lat:la, lon:lo, tz:tz});
  }
  function readPerson(w, who){
    var dv = $('ecs-' + w + '-date').value;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dv)) return {err:'Please enter ' + who + ' birth date.'};
    manualSync(w);
    var pl = state.place[w];
    if (!pl) return {err:'Please find ' + who + ' birth place (or enter coordinates and a time zone by hand) so the time zone and houses are correct.'};
    var notime = $('ecs-' + w + '-notime').checked || !$('ecs-' + w + '-time').value;
    var tm = notime ? '12:00' : $('ecs-' + w + '-time').value, p = dv.split('-'), q = tm.split(':');
    var utc = zonedToUtc(+p[0], +p[1], +p[2], +q[0], +q[1], pl);
    var C = makeChart(utc, +pl.lat, +pl.lon, $('ecs-hs').value, notime);
    C.name = trim($('ecs-' + w + '-name').value); C.place = pl; C.local = dv + (notime ? '' : ' ' + tm);
    return {chart:C};
  }
  function targetDate(){
    var dv = $('ecs-t-date').value, tv = $('ecs-t-time').value || '12:00';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dv)) return new Date();
    var p = dv.split('-'), q = tv.split(':');
    return new Date(+p[0], +p[1] - 1, +p[2], +q[0], +q[1], 0);
  }
  function setTarget(d){
    $('ecs-t-date').value = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    $('ecs-t-time').value = pad(d.getHours()) + ':' + pad(d.getMinutes());
  }
  function fillPassport(){
    var list = [], w, ws = ['a','b'], i, j;
    try { list = (window.AIAPassport && window.AIAPassport.list()) || []; } catch (e){ list = []; }
    for (j = 0; j < 2; j++){
      w = ws[j];
      var sel = $('ecs-' + w + '-pass'), wrap = $('ecs-' + w + '-passwrap');
      if (!sel) continue;
      wrap.hidden = !list.length;
      sel.innerHTML = '<option value="">Choose a saved chart</option>';
      for (i = 0; i < list.length; i++){
        var o = document.createElement('option'); o.value = String(i); o.textContent = list[i].name || ('Saved chart ' + (i + 1)); sel.appendChild(o);
      }
      sel.onchange = (function(w2, s2){ return function(){
        var p = list[+s2.value]; if (s2.value === '' || !p) return;
        $('ecs-' + w2 + '-name').value = p.name || ''; $('ecs-' + w2 + '-date').value = p.date || '';
        $('ecs-' + w2 + '-time').value = p.noTime ? '' : (p.time || ''); $('ecs-' + w2 + '-notime').checked = !!p.noTime;
        $('ecs-' + w2 + '-place').value = p.place || ''; $('ecs-' + w2 + '-lat').value = p.lat; $('ecs-' + w2 + '-lon').value = p.lon; $('ecs-' + w2 + '-tz').value = p.tz || '';
        $('ecs-' + w2 + '-places').innerHTML = '';
        if (p.lat === '' || p.lon === '' || p.lat === undefined){ setPlace(w2, null); return; }
        var pl = {label:p.place || 'Saved place', lat:+p.lat, lon:+p.lon, tz:p.tz};
        if (!validTz(p.tz)){ var off = parseFloat(p.manualOffset); if (isNaN(off)){ setPlace(w2, null); return; } pl.off = off; }
        setPlace(w2, pl);
      }; })(w, sel);
    }
  }

  /* ================= wheel ================= */
  function spread(list, gap){
    list.sort(function(a, b){ return a.lon - b.lon; });
    var n = list.length, it, k, j, g, p, moved;
    for (k = 0; k < n; k++) list[k].d = list[k].lon;
    if (n < 2) return list;
    for (it = 0; it < 80; it++){
      moved = false;
      for (k = 0; k < n; k++){
        j = (k + 1) % n; g = norm(list[j].d - list[k].d);
        if (g < gap || g > 360 - 0.001){ if (g > 180) g = g - 360; p = (gap - g) / 2; list[k].d = norm(list[k].d - p); list[j].d = norm(list[j].d + p); moved = true; }
      }
      if (!moved) break;
    }
    return list;
  }
  function wheel(inner, outer, asps, title){
    var S = 640, c = 320, R0 = 312, R1 = 278, bi = !!outer;
    var R2 = bi ? 226 : R1, R3 = bi ? 172 : 206, R4 = bi ? 150 : 184;
    var base = inner.cus[1];
    function ang(l){ return rad(180 + norm(l) - base); }
    function X(l, r){ return (c + r * Math.cos(ang(l))).toFixed(1); }
    function Y(l, r){ return (c - r * Math.sin(ang(l))).toFixed(1); }
    var INK = '#16302A', DIM = '#4A5F58', LN = '#CFC6B0', CARD = '#FBF8F1', BG = '#F4EFE4', AME = '#4E3F7A';
    var EC = ['#9A3B1E','#3F6B2A','#7A5A1E','#2B5C8A'];
    var SF = 'font-family="Segoe UI Symbol,Noto Sans Symbols 2,Noto Sans Symbols,Apple Symbols,serif"', TF = 'font-family="Georgia,serif"';
    var g = [], i, t;
    g.push('<svg viewBox="0 0 ' + S + ' ' + S + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(title) + '">');
    g.push('<circle cx="320" cy="320" r="' + R0 + '" fill="' + BG + '" stroke="' + INK + '" stroke-width="1.5"/>');
    g.push('<circle cx="320" cy="320" r="' + R1 + '" fill="' + (bi ? '#EFEAF6' : CARD) + '" stroke="' + INK + '" stroke-width="1"/>');
    if (bi) g.push('<circle cx="320" cy="320" r="' + R2 + '" fill="' + CARD + '" stroke="' + INK + '" stroke-width="1"/>');
    g.push('<circle cx="320" cy="320" r="' + R3 + '" fill="' + BG + '" stroke="' + LN + '" stroke-width="1"/>');
    g.push('<circle cx="320" cy="320" r="' + R4 + '" fill="' + CARD + '" stroke="' + INK + '" stroke-width="1"/>');
    for (i = 0; i < 12; i++){
      var a = i * 30;
      g.push('<line x1="' + X(a, R1) + '" y1="' + Y(a, R1) + '" x2="' + X(a, R0) + '" y2="' + Y(a, R0) + '" stroke="' + INK + '" stroke-width="1"/>');
      g.push('<text x="' + X(a + 15, (R0 + R1) / 2) + '" y="' + Y(a + 15, (R0 + R1) / 2) + '" text-anchor="middle" dominant-baseline="central" font-size="19" fill="' + EC[i % 4] + '" ' + SF + '>' + SG[i] + VS + '</text>');
      for (t = 1; t < 30; t++){
        var tl = t % 10 === 0 ? 8 : (t % 5 === 0 ? 6 : 3);
        g.push('<line x1="' + X(a + t, R1) + '" y1="' + Y(a + t, R1) + '" x2="' + X(a + t, R1 + tl) + '" y2="' + Y(a + t, R1 + tl) + '" stroke="' + DIM + '" stroke-width=".6"/>');
      }
    }
    for (i = 1; i <= 12; i++){
      var cu = inner.cus[i], big = (i === 1 || i === 4 || i === 7 || i === 10) && inner.an;
      g.push('<line x1="' + X(cu, R4) + '" y1="' + Y(cu, R4) + '" x2="' + X(cu, big ? R1 : R3) + '" y2="' + Y(cu, big ? R1 : R3) + '" stroke="' + (big ? INK : DIM) + '" stroke-width="' + (big ? 2 : 0.8) + '"/>');
      var nx = inner.cus[i === 12 ? 1 : i + 1], md = norm(cu + norm(nx - cu) / 2);
      g.push('<text x="' + X(md, (R3 + R4) / 2) + '" y="' + Y(md, (R3 + R4) / 2) + '" text-anchor="middle" dominant-baseline="central" font-size="12" fill="' + DIM + '" ' + TF + '>' + i + '</text>');
    }
    if (inner.an){
      var lab = [['AC', inner.cus[1]], ['DC', norm(inner.cus[1] + 180)], ['MC', inner.an.mc], ['IC', norm(inner.an.mc + 180)]];
      for (i = 0; i < 4; i++) g.push('<text x="' + X(lab[i][1] + 2.2, R4 + 11) + '" y="' + Y(lab[i][1] + 2.2, R4 + 11) + '" text-anchor="middle" dominant-baseline="central" font-size="10" font-weight="700" fill="' + INK + '" ' + TF + '>' + lab[i][0] + '</text>');
    }
    for (i = 0; i < asps.length; i++){
      var q = asps[i], l1 = bi ? outer[q.o].lon : inner.pos[q.o].lon, l2 = inner.pos[q.i].lon;
      g.push('<line x1="' + X(l1, R4) + '" y1="' + Y(l1, R4) + '" x2="' + X(l2, R4) + '" y2="' + Y(l2, R4) + '" stroke="' + q.asp.col + '" stroke-width="' + (q.orb < 1 ? 2 : 1.1) + '" stroke-opacity="' + (q.orb < 1 ? 0.95 : 0.6) + '"/>');
    }
    function ring(pos, rg, rd, rt, col, gap, skipAng){
      var list = [], ks = keysOf(pos), k, p;
      for (k = 0; k < ks.length; k++){ if (skipAng && isAng(ks[k])) continue; list.push({k:ks[k], lon:pos[ks[k]].lon, rx:pos[ks[k]].rx}); }
      spread(list, gap);
      for (k = 0; k < list.length; k++){
        p = list[k];
        g.push('<line x1="' + X(p.lon, rt) + '" y1="' + Y(p.lon, rt) + '" x2="' + X(p.lon, rt - 7) + '" y2="' + Y(p.lon, rt - 7) + '" stroke="' + col + '" stroke-width="1.4"/>');
        g.push('<line x1="' + X(p.lon, rt - 7) + '" y1="' + Y(p.lon, rt - 7) + '" x2="' + X(p.d, rg + 11) + '" y2="' + Y(p.d, rg + 11) + '" stroke="' + col + '" stroke-width=".5" stroke-opacity=".6"/>');
        if (PL[p.k].g.length > 1) g.push('<text x="' + X(p.d, rg) + '" y="' + Y(p.d, rg) + '" text-anchor="middle" dominant-baseline="central" font-size="11" font-weight="700" fill="' + col + '" ' + TF + '>' + PL[p.k].g + '</text>');
        else g.push('<text x="' + X(p.d, rg) + '" y="' + Y(p.d, rg) + '" text-anchor="middle" dominant-baseline="central" font-size="19" fill="' + col + '" ' + SF + '>' + PL[p.k].g + VS + '</text>');
        g.push('<text x="' + X(p.d, rd) + '" y="' + Y(p.d, rd) + '" text-anchor="middle" dominant-baseline="central" font-size="11" fill="' + col + '" ' + TF + '>' + Math.floor(norm(p.lon) % 30) + '°' + (p.rx ? ' R' : '') + '</text>');
      }
    }
    if (bi){ ring(outer, 257, 237, R1, AME, 6.5, false); ring(inner.pos, 205, 185, R2, INK, 8, true); }
    else ring(inner.pos, 250, 226, R1, INK, 7, true);
    g.push('</svg>');
    return g.join('');
  }

  /* ================= tables ================= */
  function posTable(title, pos, cus, showHouse){
    var k = keysOf(pos), h = '<h4>' + esc(title) + '</h4><table><tr><th>Point</th><th>Position</th>' + (showHouse ? '<th>House</th>' : '') + '</tr>', i;
    for (i = 0; i < k.length; i++){
      h += '<tr><td>' + gl(k[i]) + ' ' + pn(k[i]) + (pos[k[i]].rx ? ' (R)' : '') + '</td><td><span class="ecs-g">' + SG[sIdx(pos[k[i]].lon)] + VS + '</span> ' + where(pos[k[i]].lon) + '</td>' + (showHouse ? '<td>' + (isAng(k[i]) ? '' : houseOf(pos[k[i]].lon, cus)) + '</td>' : '') + '</tr>';
    }
    return h + '</table>';
  }
  function cuspTable(C){
    var h = '<h4>House cusps | ' + esc(C.hs) + '</h4><table><tr><th>House</th><th>Cusp</th><th>Topics</th></tr>', i;
    for (i = 1; i <= 12; i++) h += '<tr><td>' + i + '</td><td>' + where(C.cus[i]) + '</td><td>' + HOUSE[i] + '</td></tr>';
    return h + '</table>';
  }

  /* ================= build one chart view ================= */
  function overP(s){ return '<p>' + s + '</p>'; }
  function tally(C){
    var e = [0, 0, 0, 0], m = [0, 0, 0], i, s;
    for (i = 0; i < ORDER.length; i++){ s = sIdx(C.pos[ORDER[i]].lon); e[s % 4]++; m[s % 3]++; }
    var ei = 0, mi = 0;
    for (i = 1; i < 4; i++) if (e[i] > e[ei]) ei = i;
    for (i = 1; i < 3; i++) if (m[i] > m[mi]) mi = i;
    return 'Of the ten planets, ' + e[0] + ' are in Fire, ' + e[1] + ' in Earth, ' + e[2] + ' in Air and ' + e[3] + ' in Water. The strongest element is ' + ELEM[ei] + ' and the strongest mode is ' + MODE[mi] + '.';
  }
  function bigThree(C, lead){
    var o = '';
    o += overP('<b>' + esc(placeLine('Sun', C, lead + 'Sun')) + '.</b> The core character is ' + SIGNK[sIdx(C.pos.Sun.lon)] + ', expressed most through ' + HOUSE[houseOf(C.pos.Sun.lon, C.cus)] + '.');
    o += overP('<b>' + esc(placeLine('Moon', C, lead + 'Moon')) + '.</b> The emotional nature is ' + SIGNK[sIdx(C.pos.Moon.lon)] + ', and comfort is found through ' + HOUSE[houseOf(C.pos.Moon.lon, C.cus)] + '.' + (C.notime ? ' Without a birth time the Moon could be up to six degrees from this position.' : ''));
    if (C.pos.Asc) o += overP('<b>' + esc(lead + 'Ascendant in ' + SIGNS[sIdx(C.pos.Asc.lon)]) + '.</b> The approach to life and the first impression are ' + SIGNK[sIdx(C.pos.Asc.lon)] + '.');
    return o;
  }
  function build(type, Na, Nb, d){
    var hs = $('ecs-hs').value, an = esc(Na.name || 'Person 1'), bn = Nb ? esc(Nb.name || 'Person 2') : '';
    var who = Na.name ? Na.name + '’s ' : 'Your ';
    var V = {type:type, inner:Na, outer:null, asps:[], over:'', title:'', note:[], rows:[], tables:'', key:null, events:null};
    var i, x, o = '', P, C, ev, near;
    function born(N){ return 'Born ' + N.local + ' in ' + N.place.label + (N.notime ? ', birth time unknown' : '') + '.'; }

    if (type === 'natal'){
      V.title = who + 'birth chart'; V.note = [born(Na), 'Houses: ' + Na.hs + '.'];
      V.asps = within(Na.pos, orbNatal);
      o = bigThree(Na, '') + overP(tally(Na));
      for (i = 0; i < V.asps.length; i++){ x = V.asps[i]; V.rows.push(aspBlock(x, '', '', 'orb ' + orbTxt(x.orb), natalRead(x, Na, false), i === 0)); }
      V.tables = posTable('Birth chart', Na.pos, Na.cus, true) + cuspTable(Na);
    }

    else if (type === 'transit'){
      var T = bodiesAt(d);
      V.outer = T; V.title = who + 'transits for ' + fmtFull(d); V.note = [born(Na), 'Houses: ' + Na.hs + '.'];
      V.key = ['Outer ring: transits', 'Inner ring: birth chart'];
      V.asps = cross(T, Na.pos, orbTransit, false, true);
      ev = transitEvents(Na, d, 60, 365); V.events = ev; V.T = T;
      function nearest(q){
        var best = null, k2;
        for (k2 = 0; k2 < ev.length; k2++) if (ev[k2].o === q.o && ev[k2].i === q.i && ev[k2].a === q.asp.a){ if (!best || Math.abs(ev[k2].date - d) < Math.abs(best.date - d)) best = ev[k2]; }
        return best;
      }
      var slowNow = [];
      for (i = 0; i < V.asps.length; i++) if (['Jupiter','Saturn','Uranus','Neptune','Pluto','Chiron'].indexOf(V.asps[i].o) >= 0) slowNow.push(V.asps[i]);
      if (slowNow.length){
        o += overP('<b>The headline.</b> The long-lasting transits closest to exact are: ' + slowNow.slice(0, 3).map(function(q){ return pn(q.o) + ' ' + q.asp.n + ' ' + pn(q.i) + ' (' + orbTxt(q.orb) + ')'; }).join(' | ') + '. These set the main themes of this period. The faster contacts below add the day-to-day detail.');
      } else o += overP('<b>The headline.</b> No slow planet is within orb of a birth chart point on this date, so this is a quieter stretch. Check the Timeline for what is coming.');
      if (Na.an){
        var age = Math.floor((d.getTime() - Na.utc.getTime()) / (365.2422 * 864e5));
        if (age >= 0){
          var ph = age % 12 + 1, ps = (sIdx(Na.an.asc) + age) % 12;
          o += overP('<b>Annual profection.</b> At age ' + age + ' this is a ' + ord(ph) + ' house year, which puts the focus on ' + HOUSE[ph] + '. The sign of the year is ' + SIGNS[ps] + ', so ' + RULER[ps] + ' is the planet to watch: transits to natal ' + RULER[ps] + ', and transits made by ' + RULER[ps] + ', count for more this year.');
        }
      }
      var upcoming = [];
      for (i = 0; i < ev.length && upcoming.length < 3; i++) if (ev[i].date > d && ev[i].o !== 'Node') upcoming.push(ev[i]);
      if (upcoming.length) o += overP('<b>Next exact dates.</b> ' + upcoming.map(function(q){ return fmtDay(q.date) + ': ' + pn(q.o) + ' ' + q.asp.n + ' ' + pn(q.i); }).join(' | ') + '. The Timeline lists the full year.');
      for (i = 0; i < V.asps.length; i++){
        x = V.asps[i]; near = nearest(x);
        V.rows.push(aspBlock(x, 'Transiting ', 'natal ', 'orb ' + orbTxt(x.orb) + (x.app === null ? '' : (x.app ? ' | applying' : ' | separating')) + (near ? ' | exact ' + fmtDay(near.date) : ''), transitRead(x, Na, T, near), i === 0));
      }
      V.tables = posTable('Transits', T, Na.cus, true) + posTable('Birth chart', Na.pos, Na.cus, true) + cuspTable(Na);
    }

    else if (type === 'prog'){
      P = progressed(Na, d);
      V.outer = P.pos; V.title = who + 'secondary progressions for ' + fmtDay(d); V.key = ['Outer ring: progressed', 'Inner ring: birth chart'];
      V.note = [born(Na), 'Progressed positions are those of ' + fmtDay(P.date) + ', one day for each year of life. Progressed angles use the solar arc method.'];
      V.asps = cross(P.pos, Na.pos, orbOne, false, false);
      var ps2 = sIdx(P.pos.Sun.lon), pm = sIdx(P.pos.Moon.lon), ing = progMoonIngress(Na, P);
      o += overP('<b>Progressed Sun in ' + SIGNS[ps2] + ', ' + ord(houseOf(P.pos.Sun.lon, Na.cus)) + ' house.</b> ' + (ps2 === sIdx(Na.pos.Sun.lon) ? 'It is still in your birth sign, so the task is to deepen what you already are.' : 'It has moved on from your birth sign of ' + SIGNS[sIdx(Na.pos.Sun.lon)] + ', so this chapter asks you to grow into qualities that are ' + SIGNK[ps2] + '.') + ' Its house shows where that growth is centred: ' + HOUSE[houseOf(P.pos.Sun.lon, Na.cus)] + '.');
      o += overP('<b>Progressed Moon in ' + SIGNS[pm] + ', ' + ord(houseOf(P.pos.Moon.lon, Na.cus)) + ' house.</b> For now your emotional focus is ' + SIGNK[pm] + ', and it is drawn toward ' + HOUSE[houseOf(P.pos.Moon.lon, Na.cus)] + '.' + (ing ? ' It moves into ' + SIGNS[ing.sign] + ' around ' + ing.date.toLocaleDateString(undefined, {year:'numeric', month:'long'}) + ', when the mood shifts.' : ''));
      var phx = Math.floor(norm(P.pos.Moon.lon - P.pos.Sun.lon) / 45);
      o += overP('<b>Progressed ' + PHASES[phx][0] + '.</b> ' + PHASES[phx][1]);
      if (P.pos.Asc) o += overP('<b>Progressed Ascendant in ' + SIGNS[sIdx(P.pos.Asc.lon)] + ' | Progressed Midheaven in ' + SIGNS[sIdx(P.pos.MC.lon)] + '.</b> Your outlook is taking on a tone that is ' + SIGNK[sIdx(P.pos.Asc.lon)] + '.');
      for (i = 0; i < V.asps.length; i++){ x = V.asps[i]; V.rows.push(aspBlock(x, 'Progressed ', 'natal ', 'orb ' + orbTxt(x.orb), progRead(x, Na, P), i === 0)); }
      V.tables = posTable('Progressed', P.pos, Na.cus, true) + posTable('Birth chart', Na.pos, Na.cus, true);
    }

    else if (type === 'sarc'){
      P = progressed(Na, d);
      var SA = shifted(Na.pos, P.arc);
      V.outer = SA; V.title = who + 'solar arc directions for ' + fmtDay(d); V.key = ['Outer ring: solar arc', 'Inner ring: birth chart'];
      V.note = [born(Na), 'Solar arc: ' + orbTxt(P.arc) + '. Every point has moved forward by this amount.'];
      V.asps = cross(SA, Na.pos, orbOne, true, false);
      o += overP('<b>The solar arc is ' + orbTxt(P.arc) + '.</b> Every point in the birth chart has been moved forward by that distance. Only contacts within one degree are listed, because solar arcs are read tightly.');
      o += overP(V.asps.length ? 'There ' + (V.asps.length === 1 ? 'is 1 solar arc contact' : 'are ' + V.asps.length + ' solar arc contacts') + ' within one degree on this date. Each one is a candidate for a notable development within about a year.' : 'No solar arc contact is within one degree on this date. Step the date forward by a year to see what forms next.');
      for (i = 0; i < V.asps.length; i++){ x = V.asps[i]; V.rows.push(aspBlock(x, 'Solar arc ', 'natal ', 'orb ' + orbTxt(x.orb), sarcRead(x, Na), i === 0)); }
      V.tables = posTable('Solar arc', SA, Na.cus, true) + posTable('Birth chart', Na.pos, Na.cus, true);
    }

    else if (type === 'sret' || type === 'lret'){
      var sr = type === 'sret', when = sr ? solarReturn(Na, d) : lunarReturn(Na, d);
      if (!when) return {err:'That return could not be found for this date.'};
      C = makeChart(when, Na.lat, Na.lon, hs, Na.notime);
      V.inner = C; V.outer = Na.pos; V.key = ['Outer ring: birth chart', 'Inner ring: ' + (sr ? 'solar' : 'lunar') + ' return'];
      V.title = who + (sr ? 'solar return' : 'lunar return') + ' of ' + fmtFull(when);
      V.note = [born(Na), 'Cast for ' + Na.place.label + '. The time is shown in your own clock. Houses: ' + C.hs + '.'];
      if (sr){ var nxs = nextSolarReturn(Na, d); if (nxs) V.note.push('This chart covers the year up to the next solar return on ' + fmtDay(nxs) + '.'); }
      else V.note.push('This chart covers about 27 days from that moment.');
      V.asps = cross(Na.pos, C.pos, orbTwo, false, true);
      if (C.pos.Asc){
        o += overP('<b>Return Ascendant in ' + SIGNS[sIdx(C.pos.Asc.lon)] + '.</b> The approach to this ' + (sr ? 'year' : 'month') + ' is ' + SIGNK[sIdx(C.pos.Asc.lon)] + '.');
        var su = houseOf(C.pos.Sun.lon, C.cus), mo = houseOf(C.pos.Moon.lon, C.cus);
        if (sr) o += overP('<b>Sun in the ' + ord(su) + ' house.</b> The centre of gravity for the year is ' + HOUSE[su] + '. This is where effort and attention naturally go.');
        o += overP('<b>Moon in ' + SIGNS[sIdx(C.pos.Moon.lon)] + ', ' + ord(mo) + ' house.</b> ' + (sr ? 'The emotional tone of the year is ' + SIGNK[sIdx(C.pos.Moon.lon)] + ', and feelings are most engaged by ' + HOUSE[mo] + '.' : 'The emotional focus of the month is ' + HOUSE[mo] + '. This is where feelings are stirred and where care is needed.'));
        var onAng = [], ks = keysOf(C.pos), axes = [[C.pos.Asc.lon, 'Ascendant'], [norm(C.pos.Asc.lon + 180), 'Descendant'], [C.pos.MC.lon, 'Midheaven'], [norm(C.pos.MC.lon + 180), 'IC']], j;
        for (i = 0; i < ks.length; i++){ if (isAng(ks[i])) continue; for (j = 0; j < 4; j++) if (sep(C.pos[ks[i]].lon, axes[j][0]) <= 5) onAng.push(pn(ks[i]) + ' on the ' + axes[j][1] + ' (' + lc1(PL[ks[i]].kw) + ')'); }
        if (onAng.length) o += overP('<b>Planets on the angles.</b> ' + onAng.join(' | ') + '. A planet within five degrees of an angle is a headline for the ' + (sr ? 'year' : 'month') + '.');
      } else {
        o += overP('<b>Birth time unknown.</b> The moment of the return depends on the exact birth time, so the angles and houses of this chart cannot be trusted. The sign positions below are still valid.');
        o += overP('<b>Return Moon in ' + SIGNS[sIdx(C.pos.Moon.lon)] + '.</b> ' + (sr ? 'The emotional tone of the year is ' + SIGNK[sIdx(C.pos.Moon.lon)] + '.' : 'The Moon is back in its birth sign, which resets the emotional month.'));
      }
      o += overP('The contacts below show birth chart planets within two degrees of a return planet or angle. These are the parts of you the ' + (sr ? 'year' : 'month') + ' draws on most.');
      for (i = 0; i < V.asps.length; i++){
        x = V.asps[i];
        V.rows.push(aspBlock(x, 'Natal ', 'return ', 'orb ' + orbTxt(x.orb), para('What is happening', esc('Your natal ' + pn(x.o) + ' is tied to the return chart’s ' + pn(x.i) + (isAng(x.i) ? '' : ' in the return ' + ord(houseOf(C.pos[x.i].lon, C.cus)) + ' house of ' + HOUSE[houseOf(C.pos[x.i].lon, C.cus)]) + '. For this ' + (sr ? 'year' : 'month') + ', ' + lc1(PL[x.o].kw) + ' in your nature is switched on.')) + themeParas(x.o, x.i, x.asp, false), i === 0));
      }
      V.tables = posTable(sr ? 'Solar return' : 'Lunar return', C.pos, C.cus, true) + cuspTable(C) + posTable('Birth chart', Na.pos, C.cus, true);
    }

    else if (type === 'drac'){
      var D = shifted(Na.pos, -Na.pos.Node.lon);
      V.outer = D; V.title = who + 'draconic chart'; V.key = ['Outer ring: draconic', 'Inner ring: birth chart'];
      V.note = [born(Na), 'Draconic positions use the mean North Node as 0 degrees Aries.'];
      V.asps = cross(D, Na.pos, orbTwo, true, false);
      o += overP('<b>Draconic Sun in ' + SIGNS[sIdx(D.Sun.lon)] + '.</b> Underneath the ' + SIGNS[sIdx(Na.pos.Sun.lon)] + ' personality, the deeper sense of purpose is ' + SIGNK[sIdx(D.Sun.lon)] + '.');
      o += overP('<b>Draconic Moon in ' + SIGNS[sIdx(D.Moon.lon)] + '.</b> The deepest emotional need is ' + SIGNK[sIdx(D.Moon.lon)] + '.' + (sIdx(D.Moon.lon) === sIdx(Na.pos.Moon.lon) ? ' It matches the birth chart Moon sign, so feeling and deeper motive agree.' : ''));
      if (D.Asc) o += overP('<b>Draconic Ascendant in ' + SIGNS[sIdx(D.Asc.lon)] + '.</b> The approach brought into this life is ' + SIGNK[sIdx(D.Asc.lon)] + '.');
      o += overP('The list below shows where draconic points fall within two degrees of birth chart points. Conjunctions come first in importance: they show where everyday personality and deeper motive are the same thing.');
      for (i = 0; i < V.asps.length; i++){ x = V.asps[i]; V.rows.push(aspBlock(x, 'Draconic ', 'natal ', 'orb ' + orbTxt(x.orb), dracRead(x, D), i === 0)); }
      V.tables = posTable('Draconic', D, Na.cus, true) + posTable('Birth chart', Na.pos, Na.cus, true);
    }

    else if (type === 'syn'){
      V.outer = Nb.pos; V.title = 'Synastry | ' + (Na.name || 'Person 1') + ' and ' + (Nb.name || 'Person 2'); V.key = ['Outer ring: ' + (Nb.name || 'Person 2'), 'Inner ring: ' + (Na.name || 'Person 1')];
      V.note = [(Na.name || 'Person 1') + ': ' + born(Na), (Nb.name || 'Person 2') + ': ' + born(Nb), 'Houses are ' + (Na.name || 'Person 1') + '’s (' + Na.hs + ').'];
      V.asps = cross(Nb.pos, Na.pos, orbSyn, false, false);
      var soft = 0, hard = 0, cj = 0;
      for (i = 0; i < V.asps.length; i++){ if (V.asps[i].asp.kind === 's') soft++; else if (V.asps[i].asp.kind === 'h') hard++; else cj++; }
      o += overP('<b>The shape of the connection.</b> There are ' + V.asps.length + ' contacts between the two charts: ' + cj + ' conjunctions, ' + soft + ' flowing (trines and sextiles) and ' + hard + ' dynamic (squares and oppositions). ' + (soft > hard + 2 ? 'Ease outweighs friction, so the relationship feels comfortable and may need a shared challenge to keep growing.' : (hard > soft + 2 ? 'Friction outweighs ease, so there is strong chemistry and plenty to work through. Dynamic contacts keep people engaged.' : 'Ease and friction are fairly balanced, which is a workable mix of comfort and spark.')));
      if (V.asps.length) o += overP('<b>Closest contacts.</b> ' + V.asps.slice(0, 3).map(function(q){ return bn + '’s ' + pn(q.o) + ' ' + q.asp.n + ' ' + an + '’s ' + pn(q.i) + ' (' + orbTxt(q.orb) + ')'; }).join(' | ') + '. The tightest contacts are felt first and most often.');
      if (!Na.notime){
        var ov = ['Sun','Moon','Venus','Mars'], parts = [];
        for (i = 0; i < ov.length; i++){ var hh = houseOf(Nb.pos[ov[i]].lon, Na.cus); parts.push(pn(ov[i]) + ' in the ' + ord(hh) + ' (' + HOUSE[hh].split(',')[0].replace(' and', ',').split(',')[0] + ')'); }
        o += overP('<b>Where ' + bn + ' lands in ' + an + '’s houses.</b> ' + parts.join(' | ') + '. A house overlay shows the area of life where one person is most felt by the other.');
      }
      for (i = 0; i < V.asps.length; i++){ x = V.asps[i]; V.rows.push(aspBlock(x, (Nb.name || 'Person 2') + '’s ', (Na.name || 'Person 1') + '’s ', 'orb ' + orbTxt(x.orb), synRead(x, Na, Nb, Na.name || 'Person 1', Nb.name || 'Person 2'), i === 0)); }
      V.tables = posTable(Nb.name || 'Person 2', Nb.pos, Na.cus, !Na.notime) + posTable(Na.name || 'Person 1', Na.pos, Na.cus, true);
    }

    else if (type === 'comp' || type === 'dav'){
      if (type === 'comp') C = composite(Na, Nb, hs);
      else {
        var mt = new Date((Na.utc.getTime() + Nb.utc.getTime()) / 2), mlon = Na.lon + d180(Nb.lon, Na.lon) / 2;
        if (mlon > 180) mlon -= 360; if (mlon < -180) mlon += 360;
        C = makeChart(mt, (Na.lat + Nb.lat) / 2, mlon, hs, Na.notime || Nb.notime);
        C.when = mt;
      }
      V.inner = C; V.title = (type === 'comp' ? 'Composite chart | ' : 'Davison chart | ') + (Na.name || 'Person 1') + ' and ' + (Nb.name || 'Person 2');
      V.note = [(Na.name || 'Person 1') + ': ' + born(Na), (Nb.name || 'Person 2') + ': ' + born(Nb), 'Houses: ' + C.hs + '.'];
      if (type === 'dav') V.note.push('Davison moment: ' + fmtFull(C.when) + ' (your clock), at latitude ' + C.lat.toFixed(2) + ', longitude ' + C.lon.toFixed(2) + '.');
      V.asps = within(C.pos, orbNatal);
      o += overP('<b>' + esc(placeLine('Sun', C, 'Relationship Sun')) + '.</b> The purpose of the relationship is ' + SIGNK[sIdx(C.pos.Sun.lon)] + (C.notime ? '.' : ', and it shines most through ' + HOUSE[houseOf(C.pos.Sun.lon, C.cus)] + '.'));
      o += overP('<b>' + esc(placeLine('Moon', C, 'Relationship Moon')) + '.</b> What makes the two of you feel at home together is ' + SIGNK[sIdx(C.pos.Moon.lon)] + (C.notime ? '.' : ', and the relationship is fed through ' + HOUSE[houseOf(C.pos.Moon.lon, C.cus)] + '.'));
      o += overP('<b>' + esc(placeLine('Venus', C, 'Relationship Venus')) + '.</b> Affection between you is shown in a way that is ' + SIGNK[sIdx(C.pos.Venus.lon)] + '.');
      if (C.pos.Asc) o += overP('<b>Relationship Ascendant in ' + SIGNS[sIdx(C.pos.Asc.lon)] + '.</b> The way the two of you come across as a pair is ' + SIGNK[sIdx(C.pos.Asc.lon)] + '.');
      else o += overP('A birth time is missing for at least one person, so this chart has no Ascendant and its houses are counted from the Sun sign.');
      for (i = 0; i < V.asps.length; i++){ x = V.asps[i]; V.rows.push(aspBlock(x, '', '', 'orb ' + orbTxt(x.orb), natalRead(x, C, true), i === 0)); }
      V.tables = posTable(type === 'comp' ? 'Composite' : 'Davison', C.pos, C.cus, true) + cuspTable(C);
    }
    V.over = o;
    return V;
  }

  /* ================= render ================= */
  function msg(t){ $('ecs-msg').innerHTML = t ? '<p class="ecs-err">' + esc(t) + '</p>' : ''; }
  function typeOf(k){ for (var i = 0; i < TYPES.length; i++) if (TYPES[i].k === k) return TYPES[i]; return TYPES[0]; }
  function paintTypes(){
    var h = '', i;
    for (i = 0; i < TYPES.length; i++) h += '<button type="button" class="ecs-type' + (TYPES[i].two ? ' ecs-two' : '') + '" data-ecs-type="' + TYPES[i].k + '" aria-pressed="' + (state.type === TYPES[i].k) + '">' + TYPES[i].n + '</button>';
    $('ecs-types').innerHTML = h;
    $('ecs-typenote').textContent = typeOf(state.type).info + (typeOf(state.type).two ? ' Needs the second person.' : '');
  }
  function timelineHtml(V){
    var ev = V.events, h = '', i, last = '', bodies = ['all'], b, list = [];
    for (i = 0; i < ev.length; i++) if (bodies.indexOf(ev[i].o) < 0) bodies.push(ev[i].o);
    h += '<p class="ecs-dim">Every exact contact from the slow planets to the birth chart, from two months before the chosen date to twelve months after. Planets that turn retrograde cross the same point up to three times.</p><div class="ecs-filt">';
    for (b = 0; b < bodies.length; b++) h += '<button type="button" data-ecs-filt="' + bodies[b] + '" aria-pressed="' + (state.filt === bodies[b]) + '">' + (bodies[b] === 'all' ? 'All' : pn(bodies[b])) + '</button>';
    h += '</div>';
    for (i = 0; i < ev.length; i++) if (state.filt === 'all' || ev[i].o === state.filt) list.push(ev[i]);
    if (!list.length) return h + '<p>No exact contacts in this window.</p>';
    for (i = 0; i < list.length; i++){
      var e = list[i], mth = e.date.toLocaleDateString(undefined, {year:'numeric', month:'long'});
      if (mth !== last){ h += '<div class="ecs-month">' + esc(mth) + '</div>'; last = mth; }
      h += aspBlock({o:e.o, i:e.i, asp:e.asp}, 'Transiting ', 'natal ', fmtDay(e.date) + (e.passes > 1 ? ' | pass ' + e.pass + ' of ' + e.passes : ' | single pass in this window'), transitRead({o:e.o, i:e.i, asp:e.asp, app:null}, V.inner, null, null), false);
    }
    return h;
  }
  function paint(){
    var V = state.last; if (!V) return;
    var h = [], i, views = [['read','Reading']];
    if (V.events) views.push(['time','Timeline']);
    views.push(['pos','Positions']);
    if (state.view === 'time' && !V.events) state.view = 'read';
    h.push('<h3>' + esc(V.title) + '</h3>');
    for (i = 0; i < V.note.length; i++) h.push('<p class="ecs-dim" style="margin:0 0 2px">' + esc(V.note[i]) + '</p>');
    h.push('<div class="ecs-top" style="margin-top:12px"><div class="ecs-wheel">' + wheel(V.inner, V.outer, V.asps, V.title) + '<div class="ecs-key">');
    if (V.key) h.push('<span><b style="color:#4E3F7A">' + esc(V.key[0]) + '</b></span><span><b>' + esc(V.key[1]) + '</b></span>');
    h.push('<span><i style="background:#7A5A1E"></i>conjunction</span><span><i style="background:#7C2B2B"></i>square, opposition</span><span><i style="background:#0E6058"></i>trine, sextile</span></div></div><div><div class="ecs-views">');
    for (i = 0; i < views.length; i++) h.push('<button type="button" class="ecs-view" data-ecs-view="' + views[i][0] + '" aria-pressed="' + (state.view === views[i][0]) + '">' + views[i][1] + '</button>');
    h.push('</div>');
    if (state.view === 'read'){
      h.push('<div class="ecs-over">' + V.over + '</div>');
      if (V.rows.length) h.push('<h4>' + V.rows.length + ' contact' + (V.rows.length === 1 ? '' : 's') + ', closest first | tap one to read it</h4>' + V.rows.join(''));
    } else if (state.view === 'time') h.push(timelineHtml(V));
    else h.push(V.tables);
    h.push('</div></div>');
    $('ecs-out').innerHTML = h.join('');
  }
  function run(scroll){
    msg('');
    var t = typeOf(state.type), a = readPerson('a', t.two ? 'the first person’s' : 'the'), b = null;
    if (a.err){ msg(a.err); return; }
    if (t.two){ b = readPerson('b', 'the second person’s'); if (b.err){ msg(b.err); return; } }
    var V;
    try { V = build(state.type, a.chart, b ? b.chart : null, targetDate()); }
    catch (e){ msg('That chart could not be calculated. Please check the dates and try again.'); if (window.console) console.error(e); return; }
    if (V.err){ msg(V.err); return; }
    state.last = V; paint();
    if (scroll && $('ecs-out').scrollIntoView) $('ecs-out').scrollIntoView({behavior:'smooth', block:'start'});
    try { if (window.AIAPassport && window.AIAPassport.stamp) window.AIAPassport.stamp('every-chart-station', 'Every Chart Station'); } catch (e2){}
  }
  function up(el, attr){ while (el && el !== document.body){ if (el.getAttribute && el.getAttribute(attr) !== null) return el; el = el.parentNode; } return null; }

  /* plain-text reading other tools on the page can borrow */
  function transitText(o, angle, i, th, nh){
    var asp = null, k; for (k = 0; k < ASPS.length; k++) if (ASPS[k].a === angle) asp = ASPS[k];
    if (!asp || !PL[o] || !PL[i] || !PL[o].tr) return '';
    var T = pairTheme(o, i), s = PL[o].tr + ' Here it reaches ' + yourPoint(i) + ', which describes ' + PL[i].nat + '. The theme is ' + T[0] + '. ' + asp.feel + ' ';
    s += asp.kind === 's' ? T[1] : (asp.kind === 'h' ? T[2] + ' The growth on offer: ' + lc1(T[1]) : T[1] + ' The pressure point: ' + lc1(T[2]));
    if (th && nh) s += ' Transiting ' + pn(o) + ' is in your ' + ord(th) + ' house of ' + HOUSE[th] + (th === nh ? ', the same house as ' + yourPoint(i) + '.' : ', and ' + yourPoint(i) + ' belongs to your ' + ord(nh) + ' house of ' + HOUSE[nh] + '.');
    return s + ' ' + PL[o].dur + ' ' + PL[o].tip;
  }

  function init(){
    if (!mount()) return false;
    var root = $('ecs-root');
    if (!root || !window.Astronomy) return false;
    if (root.getAttribute('data-ecs-ready') === '1') return true;
    root.setAttribute('data-ecs-ready', '1');
    A = window.Astronomy;
    BODIES = ['Sun','Moon','Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto'];
    if (typeof window.aiaChironAt === 'function' && window.aiaChironAt(2451545)) BODIES.push('Chiron');
    BODIES.push('Node');
    setTarget(new Date()); paintTypes(); fillPassport();
    window.addEventListener('aia-passport-change', fillPassport);
    $('ecs-a-find').onclick = function(){ findPlace('a'); };
    $('ecs-b-find').onclick = function(){ findPlace('b'); };
    $('ecs-a-place').onkeydown = function(e){ if (e.keyCode === 13){ e.preventDefault(); findPlace('a'); } };
    $('ecs-b-place').onkeydown = function(e){ if (e.keyCode === 13){ e.preventDefault(); findPlace('b'); } };
    $('ecs-go').onclick = function(){ run(true); };
    $('ecs-clear').onclick = function(){
      var ids = ['name','date','time','place','lat','lon','tz'], w = ['a','b'], i, j;
      for (j = 0; j < 2; j++){ for (i = 0; i < ids.length; i++) $('ecs-' + w[j] + '-' + ids[i]).value = ''; $('ecs-' + w[j] + '-notime').checked = false; $('ecs-' + w[j] + '-places').innerHTML = ''; setPlace(w[j], null); if ($('ecs-' + w[j] + '-pass')) $('ecs-' + w[j] + '-pass').value = ''; }
      state.last = null; $('ecs-out').innerHTML = ''; msg(''); setTarget(new Date());
    };
    root.addEventListener('click', function(e){
      var el = up(e.target, 'data-ecs-type');
      if (el){ state.type = el.getAttribute('data-ecs-type'); state.view = 'read'; paintTypes(); if (state.last || $('ecs-a-date').value) run(false); return; }
      el = up(e.target, 'data-ecs-view');
      if (el){ state.view = el.getAttribute('data-ecs-view'); paint(); return; }
      el = up(e.target, 'data-ecs-filt');
      if (el){ state.filt = el.getAttribute('data-ecs-filt'); paint(); return; }
      el = up(e.target, 'data-ecs-step');
      if (el){
        var n = +el.getAttribute('data-ecs-step'), d = n === 0 ? new Date() : targetDate();
        if (n === 30 || n === -30) d.setMonth(d.getMonth() + (n > 0 ? 1 : -1));
        else if (n !== 0) d.setFullYear(d.getFullYear() + (n > 0 ? 1 : -1));
        setTarget(d); if (state.last) run(false);
      }
    });
    $('ecs-hs').onchange = function(){ if (state.last) run(false); };
    window.AIAEveryChart = {version:'1.2', transitText:transitText};
    return true;
  }

  /* ================= My Sky Passport pickers for the older Transit Center forms ================= */
  function ppFire(el, name){
    var ev;
    try { ev = new Event(name, {bubbles:true}); } catch (e){ ev = document.createEvent('HTMLEvents'); ev.initEvent(name, true, false); }
    el.dispatchEvent(ev);
  }
  function ppPut(id, v){ var el = document.getElementById(id); if (el) el.value = (v === undefined || v === null) ? '' : v; return el; }
  function ppZone(p){
    var tz = p.tz || '', off = parseFloat(p.manualOffset);
    if (!tz && !isNaN(off) && off === Math.round(off)) tz = off === 0 ? 'UTC' : 'Etc/GMT' + (off < 0 ? '+' : '-') + Math.abs(off);
    return tz;
  }
  function ppHasPlace(p){ return !(p.lat === '' || p.lon === '' || p.lat === undefined || p.lon === undefined || p.lat === null || p.lon === null); }
  function ppPicker(id, anchor, list, onPick){
    var wrap = document.getElementById(id), sel, i, o;
    if (!anchor || !anchor.parentNode) return;
    if (!wrap){
      wrap = document.createElement('label'); wrap.id = id;
      wrap.style.cssText = 'display:block;margin:0 0 8px;font-size:.92em;text-align:left;flex:1 1 100%';
      wrap.appendChild(document.createTextNode('Saved in My Sky Passport'));
      sel = document.createElement('select'); sel.name = 'ecs-transit-station-pass';
      sel.style.cssText = 'display:block;width:100%;max-width:420px;min-height:44px;font-size:16px;padding:8px 10px;border:1px solid #9C947E;border-radius:8px;background:#FFFFFF;color:#16302A;margin-top:4px';
      wrap.appendChild(sel);
      anchor.parentNode.insertBefore(wrap, anchor);
    }
    sel = wrap.getElementsByTagName('select')[0];
    var sig = '';
    for (i = 0; i < list.length; i++) sig += (list[i].id || i) + ':' + (list[i].name || '') + ':' + (list[i].date || '') + ';';
    sel.onchange = function(){ var p = list[+sel.value]; if (sel.value !== '' && p) onPick(p); };
    if (wrap.getAttribute('data-sig') === sig && sel.options.length === list.length + 1) return;
    wrap.setAttribute('data-sig', sig);
    wrap.style.display = list.length ? 'block' : 'none';
    sel.innerHTML = '';
    o = document.createElement('option'); o.value = ''; o.textContent = 'Choose a saved chart'; sel.appendChild(o);
    for (i = 0; i < list.length; i++){ o = document.createElement('option'); o.value = String(i); o.textContent = list[i].name || ('Saved chart ' + (i + 1)); sel.appendChild(o); }
  }
  function ppPickCity(p){
    var box = document.getElementById('ya-city-list'), city = document.getElementById('ya-city'), picked = document.getElementById('ya-city-picked');
    var want = String(p.place || '').toLowerCase().split(','), n = 0, k;
    for (k = 0; k < want.length; k++) want[k] = trim(want[k]);
    if (!box || !city || want[0].length < 2) return;
    var timer = setInterval(function(){
      n++;
      var bs = box.getElementsByTagName('button'), i, j, t, parts, score, best = -1, bestScore = -1, same = 0;
      if (picked && picked.textContent){ clearInterval(timer); return; }
      for (i = 0; i < bs.length; i++){
        t = bs[i].textContent.toLowerCase(); parts = t.split(',');
        if (trim(parts[0]) !== want[0]) continue;
        score = 0;
        for (j = 1; j < want.length; j++) if (want[j] && t.indexOf(want[j]) >= 0) score++;
        if (score > bestScore){ bestScore = score; best = i; same = 1; } else if (score === bestScore) same++;
      }
      if (best >= 0 && (same === 1 || bestScore === want.length - 1)){ clearInterval(timer); bs[best].click(); return; }
      if (bs.length){ if (n > 10){ clearInterval(timer); } return; }
      if (n === 12 && !box.textContent) ppFire(city, 'input');
      if (n > 75) clearInterval(timer);
    }, 200);
  }
  function passportPickers(){
    if (!window.AIAPassport || !window.AIAPassport.list) return false;
    var list = [], done = 0, el;
    try { list = window.AIAPassport.list() || []; } catch (e){ list = []; }

    /* Transits for Two */
    if (document.getElementById('t2-root')){
      done++;
      var ws = ['a','b'], j;
      for (j = 0; j < 2; j++) (function(w){
        var nameEl = document.getElementById('t2-' + w + 'n');
        if (!nameEl) return;
        ppPicker('t2-' + w + '-sp', nameEl.parentNode, list, function(p){
          var tz = ppZone(p), has = ppHasPlace(p), res = document.getElementById('t2-' + w + 'r');
          ppPut('t2-' + w + 'n', p.name || ''); ppPut('t2-' + w + 'd', p.date || ''); ppPut('t2-' + w + 't', p.noTime ? '' : (p.time || '')); ppPut('t2-' + w + 'p', p.place || '');
          ppPut('t2-' + w + 'la', has ? p.lat : ''); ppPut('t2-' + w + 'lo', has ? p.lon : ''); ppPut('t2-' + w + 'tz', has ? tz : '');
          if (res) res.textContent = has ? ('Set: ' + (p.place || 'saved place') + (tz ? ' | ' + tz : '')) : 'This saved chart has no birth place. Use Find to add one.';
        });
      })(ws[j]);
    }

    /* My Transits (birthday only) */
    el = document.getElementById('trc-bday');
    if (el){
      done++;
      ppPicker('trc-mine-sp', el.parentNode, list, function(p){ ppPut('trc-bday', p.date || ''); });
    }

    /* Full transit chart */
    el = document.getElementById('trc-tc-name');
    if (el){
      done++;
      ppPicker('trc-tc-sp', el.parentNode, list, function(p){
        var tz = ppZone(p), has = ppHasPlace(p), nt = document.getElementById('trc-tc-notime'), ok = document.getElementById('trc-tc-placeok'), pl = document.getElementById('trc-tc-places'), z;
        ppPut('trc-tc-name', p.name || ''); ppPut('trc-tc-bdate', p.date || '');
        if (nt){ nt.checked = !!p.noTime; if (typeof nt.onchange === 'function') nt.onchange(); }
        ppPut('trc-tc-btime', p.noTime ? '12:00' : (p.time || '12:00'));
        ppPut('trc-tc-place', p.place || ''); if (pl) pl.innerHTML = '';
        ppPut('trc-tc-lat', has ? p.lat : ''); ppPut('trc-tc-lon', has ? p.lon : ''); z = ppPut('trc-tc-tz', has ? tz : '');
        if (z) ppFire(z, 'change');
        if (ok) ok.textContent = has && tz ? ('Using ' + (p.place || 'your saved place') + ' (' + (+p.lat).toFixed(2) + ', ' + (+p.lon).toFixed(2) + ', ' + tz + ')') : 'This saved chart has no birth place. Use Find place to add one.';
      });
    }

    /* Your next three months preview (My Year) */
    el = document.getElementById('ya-name');
    if (el){
      done++;
      ppPicker('ya-sp', el.parentNode, list, function(p){
        var city;
        ppPut('ya-name', p.name || ''); ppPut('ya-date', p.date || ''); ppPut('ya-time', p.noTime ? '' : (p.time || ''));
        city = ppPut('ya-city', String(p.place || '').split(',')[0]);
        if (city && p.place){ ppFire(city, 'input'); ppPickCity(p); }
      });
    }
    return done >= 4;
  }
  function t2Boot(){
    var n = 0, timer;
    if (passportPickers()) return;
    timer = setInterval(function(){ n++; if (passportPickers() || n > 120) clearInterval(timer); }, 250);
  }
  window.addEventListener('aia-passport-change', function(){ passportPickers(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', t2Boot); else t2Boot();
  window.addEventListener('mercury:load', t2Boot);

  function boot(){
    if (init()) return;
    if (!window.Astronomy && !document.getElementById('ecs-astro')){
      var s = document.createElement('script'); s.id = 'ecs-astro';
      s.src = 'https://cdn.jsdelivr.net/npm/astronomy-engine@2.1.19/astronomy.browser.min.js';
      document.head.appendChild(s);
    }
    var n = 0, timer = setInterval(function(){ n++; if (init() || n > 120) clearInterval(timer); }, 250);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  window.addEventListener('mercury:load', boot);
})();
