# aia-site-assets

Public front-end code for Adventures In Astrology site tools (adventuresinastrology.com).

- `practitioner-center/pc.js`: the Practitioner Center app. Client files live in a private Supabase database protected by row-level security, and the interpretation library is stored there too, readable only by approved practitioners. Nothing private is in this repo.
- `practitioner-center/cds.js`: the Chart Design Station (chart calculation and chart designs). Fifteen chart types: birth, transits, progressions, solar arc, solar, lunar and planet returns, relocated, draconic, harmonic, heliocentric, synastry, composite, Davison and any moment. Six designs. Loaded by pc.js as the Chart Design tab after sign-in and approval; can also be embedded on its own with `<div id="cds-mount"></div>` and this script. Calculated in the browser; nothing is sent anywhere except optional place searches.
- `moon/aia-moon.js`: the Today's Moon widget (links back to Lunar Station). Anyone can embed it with `<div class="aia-moon"></div><script src="https://cdn.jsdelivr.net/gh/adventuresastrology-svg/aia-site-assets@main/moon/aia-moon.js" async></script>`. Optional `data-theme="dark"` and `data-size="wide"` on the div. Calculated in the visitor's browser; nothing is tracked.

- `vedic/vax.js`: Vedic center tools (Sade Sati and Transits, Divisional Charts, Compatibility, Today's Panchanga) for /vedic-classroom-hub.

- `account/aia-account.js`: My Charts, the free visitor accounts. Loaded site-wide from the header code injection. Adds the Sign Up Free / My Charts button to the site header, syncs each signed-in visitor's My Sky Passport charts, main chart, stamps and Rectification Station saved cases (table `aia_saves`) to their account, labels each sign-in spot, and renders the My Charts dashboard wherever `<div id="aia-mycharts"></div>` is placed (the /my-charts page). Same Supabase project and login as the Practitioner Center; charts live in the owner-only `charts` table. `account/my-charts.sql` is the database setup.

- `sky/eclipse-station.js`: Eclipse Station. Every solar and lunar eclipse from 1800 to 2200 with sign, degree, node and Saros number, the eclipses that touch a birth chart, prenatal eclipses and eclipse families. Embed with `<div id="aia-eclipse-station"></div>` and this script.
- `sky/activation-station.js`: Activation Station (impact charts). New and Full Moons, eclipses, retrogrades, planetary conjunctions or any degree, shown as the signs and degrees they activate or as contacts to a birth chart. Embed with `<div id="aia-activation-station"></div>` and this script.
- Both are built from `sky/skycore-source.js`, `sky/skyui-source.js` and their own source file with `sh sky/build.sh`. Calculated in the browser with Astronomy Engine; nothing is sent anywhere except optional city searches.
