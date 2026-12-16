// Cookie-samtykke og Facebook-pixel (Meta Pixel).
//
// Indsæt jeres Pixel-ID fra Meta Events Manager mellem anførselstegnene.
// Så længe den er tom, vises der intet cookie-banner, og der sættes ingen cookies,
// fordi hjemmesiden så ikke bruger nogen.
const META_PIXEL_ID = '';

(() => {
  const KEY = 'ag-cookie-samtykke';
  const MAX_ALDER_DAGE = 365; // Spørg igen efter et år.
  const en = document.documentElement.lang === 'en';
  const T = en
    ? {
        title: 'Cookies',
        text: 'We would like to use cookies from Meta (Facebook) to measure whether our ads work. They are only set if you accept. You can change your choice at any time.',
        accept: 'Accept',
        reject: 'Reject',
        more: 'Read more',
      }
    : {
        title: 'Cookies',
        text: 'Vi vil gerne bruge cookies fra Meta (Facebook) til at måle, om vores annoncer virker. De sættes kun, hvis du siger ja. Du kan altid ændre dit valg.',
        accept: 'Accepter',
        reject: 'Afvis',
        more: 'Læs mere',
      };

  const read = () => {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!v || !v.at) return null;
      if (Date.now() - v.at > MAX_ALDER_DAGE * 864e5) return null;
      return v;
    } catch { return null; }
  };
  const save = (ja) => {
    try { localStorage.setItem(KEY, JSON.stringify({ marketing: ja, at: Date.now() })); } catch {}
  };

  let pixelLoaded = false;
  const loadPixel = () => {
    if (pixelLoaded || !META_PIXEL_ID) return;
    pixelLoaded = true;
    /* Metas standardkode for pixlen */
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', META_PIXEL_ID);
    window.fbq('track', 'PageView');
  };

  // Bruges af kontaktformularerne, når en besked er sendt.
  window.agTrack = (event) => { if (pixelLoaded && window.fbq) window.fbq('track', event); };

  const css = `
.ag-cc{position:fixed;left:16px;right:16px;bottom:16px;z-index:60;max-width:560px;margin:0 auto;background:#0a2a43;color:#fff;border-radius:18px;border:1px solid rgba(143,208,238,.5);padding:18px 20px;box-shadow:0 12px 40px rgba(10,42,67,.35);font:15px/1.5 Inter,system-ui,sans-serif}
.ag-cc b{display:block;font-size:16px;margin-bottom:4px}
.ag-cc p{margin:0;color:#cfe3f1}
.ag-cc a{color:#8fd0ee}
.ag-cc .row{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px;align-items:center}
.ag-cc button{font:600 15px Inter,system-ui,sans-serif;min-height:44px;padding:0 22px;border-radius:999px;cursor:pointer;flex:1 1 140px}
.ag-cc .yes{background:#fff;color:#0a2a43;border:2px solid #fff}
.ag-cc .no{background:transparent;color:#fff;border:2px solid #fff}
.ag-cc button:focus-visible{outline:3px solid #8fd0ee;outline-offset:2px}
@media print{.ag-cc{display:none}}`;

  let box = null;
  const close = () => { if (box) { box.remove(); box = null; } };
  const show = () => {
    if (box || !META_PIXEL_ID) return;
    if (!document.getElementById('ag-cc-style')) {
      const st = document.createElement('style'); st.id = 'ag-cc-style'; st.textContent = css; document.head.appendChild(st);
    }
    box = document.createElement('div');
    box.className = 'ag-cc';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-labelledby', 'ag-cc-t');
    const b = document.createElement('b'); b.id = 'ag-cc-t'; b.textContent = T.title;
    const p = document.createElement('p'); p.textContent = T.text + ' ';
    const a = document.createElement('a'); a.href = en ? '/privacy.html#cookies' : '/privatliv.html#cookies'; a.textContent = T.more; p.appendChild(a);
    const row = document.createElement('div'); row.className = 'row';
    const no = document.createElement('button'); no.type = 'button'; no.className = 'no'; no.textContent = T.reject;
    const yes = document.createElement('button'); yes.type = 'button'; yes.className = 'yes'; yes.textContent = T.accept;
    no.addEventListener('click', () => {
      const hadAccepted = pixelLoaded;
      save(false); close();
      if (hadAccepted) location.reload(); // Fjerner en allerede indlæst pixel.
    });
    yes.addEventListener('click', () => { save(true); close(); loadPixel(); });
    row.append(no, yes);
    box.append(b, p, row);
    document.body.appendChild(box);
  };

  // Links med data-cookie-indstillinger åbner banneret igen.
  document.addEventListener('click', (e) => {
    const l = e.target.closest('[data-cookie-indstillinger]');
    if (!l) return;
    e.preventDefault();
    if (!META_PIXEL_ID) return;
    show();
  });

  // Skjul linket til cookie-indstillinger, så længe der ingen cookies er.
  if (!META_PIXEL_ID) {
    document.querySelectorAll('[data-cookie-indstillinger]').forEach((el) => {
      const wrap = el.closest('.cc-link'); (wrap || el).hidden = true;
    });
  }

  const v = read();
  if (v && v.marketing) loadPixel();
  else if (!v) show();
})();

/* Besøgsstatistik (Umami): før et besøg sendes, fjernes alt i linket undtagen
   utm-kampagnemærker (fx fbclid og gclid), og den henvisende sides "?…" fjernes. */
window.aiagStats = function (type, p) {
  var clean = function (s, keepUtm) {
    try {
      var u = new URL(s, location.href);
      Array.from(u.searchParams.keys()).forEach(function (k) {
        if (!(keepUtm && /^utm_(source|medium|campaign|content|term)$/.test(k))) u.searchParams.delete(k);
      });
      u.hash = '';
      return u.toString();
    } catch (e) { return String(s).split(/[?#]/)[0]; }
  };
  if (p && p.url) p.url = clean(p.url, true);
  if (p && p.referrer) p.referrer = clean(p.referrer, false);
  return p;
};
