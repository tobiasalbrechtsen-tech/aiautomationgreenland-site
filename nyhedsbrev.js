// Pop-up til tilmelding af nyhedsbrev (Brevo).
//
// Indsæt adressen fra jeres Brevo-formular mellem anførselstegnene.
// Brevo: Kontakter > Formularer > opret tilmeldingsformular > Del > Embed.
// Adressen står i formularens action="..." og ligner https://xxxx.sibforms.com/serve/MUIF...
// Så længe den er tom, vises der ingen pop-up.
const BREVO_FORM_ACTION = '';

(() => {
  const KEY = 'ag-nyhedsbrev';
  const PAUSE_DAGE = 30;      // Vis ikke igen i så mange dage, efter den er lukket.
  const MIN_SEKUNDER = 15;    // Aldrig før dette.
  const EFTER_SEKUNDER = 40;  // Vis efter dette, hvis intet andet har udløst den.
  const SCROLL_ANDEL = 0.6;   // Eller når 60 % af siden er læst.
  const SKJUL_PAA = ['privatliv.html'];

  const en = document.documentElement.lang === 'en';
  const T = en
    ? {
        title: 'Not ready to book yet?',
        text: 'Get one email a month with practical AI tips for small businesses in Greenland and Denmark. No spam. Unsubscribe any time.',
        email: 'Your email',
        consent: 'Yes please, send me the newsletter. I can unsubscribe in every email.',
        privacy: 'Privacy policy',
        submit: 'Sign up',
        close: 'Close',
        sending: 'Sending …',
        done: 'Thank you! Check your inbox and confirm your sign-up.',
        error: 'That did not work. Please try again, or write to kontakt@aiautomationgreenland.dk.',
        invalid: 'Please enter a valid email and tick the box.',
      }
    : {
        title: 'Ikke klar til at booke endnu?',
        text: 'Få én mail om måneden med konkrete AI-tips til små virksomheder i Grønland og Danmark. Ingen spam. Afmeld når som helst.',
        email: 'Din e-mail',
        consent: 'Ja tak, send mig nyhedsbrevet. Jeg kan afmelde mig i hver mail.',
        privacy: 'Privatlivspolitik',
        submit: 'Tilmeld',
        close: 'Luk',
        sending: 'Sender …',
        done: 'Tak! Tjek din indbakke, og bekræft tilmeldingen.',
        error: 'Det lykkedes ikke. Prøv igen, eller skriv til kontakt@aiautomationgreenland.dk.',
        invalid: 'Skriv en gyldig e-mail, og sæt hak i feltet.',
      };

  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { return null; } };
  const save = (state) => { try { localStorage.setItem(KEY, JSON.stringify({ state, at: Date.now() })); } catch {} };

  const css = `
.ag-nb-bg{position:fixed;inset:0;z-index:70;background:rgba(10,42,67,.45);display:flex;align-items:center;justify-content:center;padding:16px;opacity:0;transition:opacity .25s}
.ag-nb-bg.on{opacity:1}
.ag-nb{position:relative;background:#fff;color:#0a2a43;border-radius:22px;max-width:440px;width:100%;padding:28px 26px 24px;box-shadow:0 20px 60px rgba(10,42,67,.35);font:16px/1.5 Inter,system-ui,sans-serif;border-top:6px solid #d00c33;transform:translateY(12px);transition:transform .25s}
.ag-nb-bg.on .ag-nb{transform:none}
.ag-nb h2{font:800 24px/1.15 Archivo,Inter,system-ui,sans-serif;margin:0 36px 8px 0}
.ag-nb p{margin:0 0 16px;color:#3d5568}
.ag-nb form{display:block;background:none;padding:0;border-radius:0;gap:0;margin:0}
.ag-nb input[type=email]{display:block;margin:0 0 12px;width:100%;box-sizing:border-box;font:inherit;font-size:16px;padding:12px 14px;border:1.5px solid #c9dbe6;border-radius:12px;margin-bottom:12px}
.ag-nb input[type=email]:focus{outline:3px solid #8fd0ee;outline-offset:1px}
.ag-nb label{display:flex;gap:10px;align-items:flex-start;font-weight:400;font-size:14px;color:#3d5568;margin-bottom:6px;cursor:pointer}
.ag-nb label input{margin-top:3px;width:18px;height:18px;flex:none}
.ag-nb .pv{font-size:13px;margin:0 0 16px 28px}
.ag-nb .pv a{color:#0a2a43}
.ag-nb button[type=submit]{width:100%;min-height:48px;border:0;border-radius:999px;background:#d00c33;color:#fff;font:700 16px Inter,system-ui,sans-serif;cursor:pointer}
.ag-nb button[type=submit]:disabled{opacity:.6}
.ag-nb .x{position:absolute;top:12px;right:12px;width:44px;height:44px;border:0;background:none;font-size:26px;line-height:1;color:#3d5568;cursor:pointer;border-radius:50%}
.ag-nb .x:hover,.ag-nb .x:focus-visible{background:#eaf5fb;outline:none}
.ag-nb .msg{font-size:14px;margin:10px 0 0;min-height:1.2em}
.ag-nb .msg.err{color:#d00c33}
.ag-nb .hp{position:absolute;left:-5000px}
@media (max-width:600px){.ag-nb-bg{align-items:flex-end;padding:0}.ag-nb{border-radius:22px 22px 0 0;max-width:none}}
@media (prefers-reduced-motion:reduce){.ag-nb-bg,.ag-nb{transition:none}}
@media print{.ag-nb-bg{display:none}}`;

  let open = false, lastFocus = null, done = false;

  const close = (bg, remember) => {
    done = true;
    if (remember && (read() || {}).state !== 'tilmeldt') save('lukket');
    bg.classList.remove('on');
    setTimeout(() => bg.remove(), 250);
    open = false;
    document.removeEventListener('keydown', onKey);
    if (lastFocus) lastFocus.focus();
  };
  let onKey = () => {};

  const show = (manual) => {
    if (open || !BREVO_FORM_ACTION || (!manual && done)) return;
    if (!manual && document.querySelector('.ag-cc')) return; // Vent på cookie-banneret.
    open = true;
    lastFocus = document.activeElement;
    if (!document.getElementById('ag-nb-style')) {
      const st = document.createElement('style'); st.id = 'ag-nb-style'; st.textContent = css; document.head.appendChild(st);
    }
    const bg = document.createElement('div'); bg.className = 'ag-nb-bg';
    const box = document.createElement('div'); box.className = 'ag-nb';
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'ag-nb-t');
    const x = document.createElement('button'); x.type = 'button'; x.className = 'x'; x.setAttribute('aria-label', T.close); x.textContent = '×';
    const h = document.createElement('h2'); h.id = 'ag-nb-t'; h.textContent = T.title;
    const p = document.createElement('p'); p.textContent = T.text;
    const f = document.createElement('form'); f.noValidate = true;
    const em = document.createElement('input'); em.type = 'email'; em.name = 'EMAIL'; em.required = true; em.placeholder = T.email; em.setAttribute('aria-label', T.email); em.autocomplete = 'email';
    const lab = document.createElement('label');
    const cb = document.createElement('input'); cb.type = 'checkbox'; cb.name = 'OPT_IN'; cb.value = '1'; cb.required = true;
    const ct = document.createElement('span'); ct.textContent = T.consent;
    lab.append(cb, ct);
    const pv = document.createElement('p'); pv.className = 'pv';
    const pa = document.createElement('a'); pa.href = 'privatliv.html#nyhedsbrev'; pa.textContent = T.privacy; pv.appendChild(pa);
    const hp = document.createElement('input'); hp.type = 'text'; hp.name = 'email_address_check'; hp.tabIndex = -1; hp.autocomplete = 'off'; hp.className = 'hp'; hp.setAttribute('aria-hidden', 'true');
    const btn = document.createElement('button'); btn.type = 'submit'; btn.textContent = T.submit;
    const msg = document.createElement('p'); msg.className = 'msg'; msg.setAttribute('role', 'status');
    f.append(em, lab, pv, hp, btn, msg);
    box.append(x, h, p, f);
    bg.appendChild(box);
    document.body.appendChild(bg);
    requestAnimationFrame(() => bg.classList.add('on'));
    setTimeout(() => em.focus(), 50);

    x.addEventListener('click', () => close(bg, true));
    bg.addEventListener('click', (e) => { if (e.target === bg) close(bg, true); });
    onKey = (e) => {
      if (e.key === 'Escape') close(bg, true);
      if (e.key === 'Tab') { // Hold fokus inde i pop-up'en.
        const els = box.querySelectorAll('button, input:not(.hp), a');
        const first = els[0], last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);

    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      msg.className = 'msg';
      if (!em.value || !em.checkValidity() || !cb.checked) { msg.className = 'msg err'; msg.textContent = T.invalid; return; }
      if (hp.value) return; // Robot.
      btn.disabled = true; msg.textContent = T.sending;
      const data = new URLSearchParams({ EMAIL: em.value.trim(), OPT_IN: '1', email_address_check: '', locale: en ? 'en' : 'da' });
      try {
        await fetch(BREVO_FORM_ACTION, { method: 'POST', mode: 'no-cors', body: data });
        save('tilmeldt');
        f.replaceChildren(); const ok = document.createElement('p'); ok.textContent = T.done; f.appendChild(ok);
        if (window.agTrack) window.agTrack('Subscribe');
      } catch {
        btn.disabled = false; msg.className = 'msg err'; msg.textContent = T.error;
      }
    });
  };

  // Links med data-nyhedsbrev åbner pop-up'en med det samme.
  document.addEventListener('click', (e) => {
    const l = e.target.closest('[data-nyhedsbrev]');
    if (!l || !BREVO_FORM_ACTION) return;
    e.preventDefault(); show(true);
  });
  if (!BREVO_FORM_ACTION) {
    document.querySelectorAll('[data-nyhedsbrev]').forEach((el) => { (el.closest('.nb-link') || el).hidden = true; });
    return;
  }

  // Automatisk visning.
  const side = location.pathname.split('/').pop() || 'index.html';
  if (SKJUL_PAA.includes(side)) return;
  const v = read();
  if (v && (v.state === 'tilmeldt' || Date.now() - v.at < PAUSE_DAGE * 864e5)) return;

  const start = Date.now();
  const tryShow = () => { if (Date.now() - start >= MIN_SEKUNDER * 1000) show(false); };
  setTimeout(tryShow, EFTER_SEKUNDER * 1000);
  setInterval(() => { if (!open && Date.now() - start >= EFTER_SEKUNDER * 1000) show(false); }, 5000); // Prøv igen, hvis cookie-banneret var fremme.
  addEventListener('scroll', () => {
    const h = document.documentElement;
    if ((h.scrollTop + innerHeight) / h.scrollHeight >= SCROLL_ANDEL) tryShow();
  }, { passive: true });
  document.addEventListener('mouseout', (e) => { if (!e.relatedTarget && e.clientY <= 0) tryShow(); });
})();
