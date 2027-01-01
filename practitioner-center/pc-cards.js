/* Practitioner Center cards (pcx-) | Adventures In Astrology | ES5. Adds one small card for practitioners to the pages listed in CARDS. Loaded from the site header on those pages only. */
(function () {
  'use strict';
  var me = document.currentScript && document.currentScript.src || '', BASE = me ? me.replace(/pc-cards\.js.*$/, 'showcase/') : 'https://cdn.jsdelivr.net/gh/adventuresastrology-svg/aia-site-assets@main/practitioner-center/showcase/';
  var END = 'main .sqs-code-container', CARDS = {
    '/human-design': { pic: 'hd', at: END, how: 'end', h: 'Do you read Human Design for clients?', p: 'The Human Design Studio draws the bodygraph, explains all 64 gates and 36 channels, and turns any chart into a PDF reading with your practice name on it.', alt: 'Two bodygraphs from the Human Design Studio' },
    '/numerology': { pic: 'num', at: END, how: 'end', h: 'Do you read numbers for clients?', p: 'The Numerology Studio works out the full chart, the years ahead and compatibility, then writes eight kinds of client readings with your practice name on them.', alt: 'A number chart and a year chart from the Numerology Studio' },
    '/tarot-center': { pic: 'tarot', at: END, how: 'end', h: 'Do you read tarot for clients?', p: 'In the Tarot Studio you can use our original deck or lay your own cards, link each card to the client\u2019s birth chart, and turn the spread into a written reading.', alt: 'Ten cards from the original Adventures In Astrology tarot deck' },
    '/chart-calculation-station': { pic: 'chart', at: END, how: 'end', h: 'Making a chart for a client?', p: 'Chart Design in the Practitioner Center has thirty chart types and full control of the colors. Save your charts to each client\u2019s file and print them with your practice name.', alt: 'A color wheel birth chart and a three-ring chart from Chart Design' },
    '/': { pic: 'home', at: '#cya-paths .more', how: 'after', drop: 'a[href*="practitioner-"]', h: 'Do you read for clients?', p: 'The Practitioner Center keeps your client files, draws your charts and writes readings in astrology, Human Design, numerology and tarot, all with your practice name on them.', alt: 'A bodygraph, a color wheel birth chart and tarot cards from the Practitioner Center' },
    '/directory': { pic: 'dir', at: '#aia-dir .aia-dir-pcnote', how: 'swap', h: 'Tools for your own practice', p: 'The Practitioner Center keeps your client files private, draws thirty kinds of charts and builds PDF readings with your practice name on the cover. $23 a month, and you can cancel any time.', alt: 'The reading builder and a finished reading cover from the Practitioner Center' }
  };
  var path = location.pathname.replace(/\/+$/, '') || '/', c = CARDS[path], tries = 0;
  if (!c || window.top !== window.self && /squarespace\.com$/.test(location.hostname)) { return; }
  var I = ' !important;', CSS = '.pcx-card{display:grid' + I + 'grid-template-columns:minmax(0,300px) minmax(0,1fr)' + I + 'gap:26px' + I + 'align-items:center' + I + 'max-width:980px' + I + 'box-sizing:border-box' + I + 'width:calc(100% - 24px)' + I + 'margin:30px auto' + I + 'padding:22px' + I + 'background:#FBF8F0' + I + 'border:2px solid #B08D57' + I + 'border-radius:14px' + I + 'text-align:left' + I + 'font-family:"EB Garamond",Garamond,Georgia,serif' + I + 'color:#16302A' + I + 'letter-spacing:0' + I + 'box-shadow:0 8px 26px rgba(22,48,42,.14)' + I + '}' +
    '.pcx-card img{width:100%' + I + 'height:auto' + I + 'aspect-ratio:3/2;border-radius:9px' + I + 'display:block' + I + 'margin:0' + I + '}' +
    '.pcx-k{font-size:16px' + I + 'line-height:1.3' + I + 'color:#0E6058' + I + 'margin:0 0 4px' + I + 'font-weight:600' + I + '}.pcx-h{font-family:Cinzel,Georgia,serif' + I + 'font-size:25px' + I + 'line-height:1.25' + I + 'font-weight:600' + I + 'color:#4E3F7A' + I + 'margin:0 0 8px' + I + 'letter-spacing:0' + I + 'text-transform:none' + I + '}' +
    '.pcx-p{font-size:19px' + I + 'line-height:1.45' + I + 'color:#16302A' + I + 'margin:0 0 16px' + I + 'letter-spacing:0' + I + '}.pcx-b{display:flex' + I + 'flex-wrap:wrap' + I + 'gap:10px' + I + '}' +
    '.pcx-b a{display:inline-flex' + I + 'align-items:center' + I + 'min-height:46px' + I + 'box-sizing:border-box' + I + 'padding:8px 22px' + I + 'border-radius:99px' + I + 'font-size:18px' + I + 'line-height:1.2' + I + 'text-decoration:none' + I + 'border:2px solid #0E6058' + I + 'background:#FBF8F0' + I + 'color:#0E6058' + I + 'letter-spacing:0' + I + '}.pcx-b a.pcx-go{background:#0E6058' + I + 'color:#fff' + I + '}.pcx-b a:hover,.pcx-b a:focus-visible{background:#16302A' + I + 'color:#fff' + I + '}' +
    '@media (max-width:700px){.pcx-card{grid-template-columns:1fr' + I + 'gap:16px' + I + 'margin:22px auto' + I + 'padding:16px' + I + '}.pcx-h{font-size:22px' + I + '}.pcx-p{font-size:18px' + I + '}}';
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;'); }
  function place() {
    if (document.querySelector('.pcx-card')) { return; }
    var at = document.querySelector(c.at);
    if (!at) { if (++tries < 40) { setTimeout(place, 300); } return; }
    if (!document.getElementById('pcx-style')) { var st = document.createElement('style'); st.id = 'pcx-style'; st.textContent = CSS; document.head.appendChild(st); }
    var el = document.createElement('aside'); el.className = 'pcx-card'; el.setAttribute('aria-label', 'For practitioners');
    el.innerHTML = '<img src="' + BASE + 'card-' + c.pic + '.jpg" width="720" height="480" loading="lazy" alt="' + esc(c.alt) + '"><div><p class="pcx-k">For practitioners</p><h2 class="pcx-h">' + esc(c.h) + '</h2><p class="pcx-p">' + esc(c.p) + '</p><div class="pcx-b"><a class="pcx-go" href="/practitioner-center-demo">Try the free demo</a><a href="/practitioner-reports">See what is inside</a></div></div>';
    if (c.how === 'end') { at.appendChild(el); } else if (c.how === 'after') { if (c.drop) { var old = at.querySelector(c.drop); if (old) { old.style.display = 'none'; } } at.parentNode.insertBefore(el, at.nextSibling); } else { at.parentNode.replaceChild(el, at); }
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', place); } else { place(); }
})();
