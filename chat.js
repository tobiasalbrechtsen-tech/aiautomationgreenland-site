// AI-chatbot på hjemmesiden (n8n).
// Indsæt jeres n8n "Production URL" fra noden "Chat fra hjemmesiden" mellem anførselstegnene.
// Så længe den er tom, vises der ingen chat, og siden virker som før.
const CHAT_WEBHOOK = 'https://n8n.aiautomationgreenland.dk/webhook/f9127dd0-c37a-4251-b4fa-6fb72249a5db/chat';
// Testlås: false = chatten vises kun for testere, der åbner siden med ?chattest=1.
// true = chatten vises for alle (kræver founderens "læg det live" og opdateret privatlivspolitik).
const CHAT_LIVE = true;
const CHAT_TEST = new URLSearchParams(location.search).get('chattest') === '1';

if (CHAT_WEBHOOK && (CHAT_LIVE === true || CHAT_TEST)) {
  const en = document.documentElement.lang === 'en';
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = 'https://cdn.jsdelivr.net/npm/@n8n/chat@2.4.0/dist/style.css';
  document.head.appendChild(css);
  const theme = document.createElement('style');
  // Udseende "Udkast A · Nat" med logoet (retning 1, valgt af founderen december 2026). Kun brandfarver fra /brand/tokens.json.
  const note = en ? "Please don't share personal information in the chat." : 'Skriv ikke personoplysninger i chatten.';
  theme.textContent = `:root{--chat--font-family:Inter,system-ui,sans-serif;--chat--window--z-index:40;--chat--window--width:380px;--chat--window--height:560px;--chat--window--border:1px solid #6f8aa0;--chat--window--border-radius:14px;
--chat--color--primary:#d00c33;--chat--color--primary-shade-50:#b00a2b;--chat--color--secondary:#0a2a43;--chat--color-dark:#0a2a43;
--chat--header--background:#0a2a43;--chat--header--color:#fff;--chat--header--padding:14px 16px;--chat--heading--font-size:15px;--chat--subtitle--font-size:13px;--chat--subtitle--line-height:1.35;
--chat--body--background:#fff;--chat--message--font-size:14px;--chat--message--padding:10px 13px;--chat--message-line-height:1.45;
--chat--message--bot--background:#eaf5fb;--chat--message--bot--color:#0a2a43;--chat--message--bot--border:none;
--chat--message--user--background:#0a2a43;--chat--message--user--color:#fff;--chat--message--user--border:none;
--chat--footer--background:#fff;--chat--footer--padding:0;--chat--footer--border-top:1px solid #e1eaf0;
--chat--input--container--background:#fff;--chat--input--container--border:none;--chat--input--container--border-radius:0;--chat--input--container--padding:10px 12px;
--chat--input--background:#f4f8fb;--chat--input--border-radius:10px;--chat--input--font-size:14px;--chat--input--text-color:#0a2a43;
--chat--input--send--button--background:#d00c33;--chat--input--send--button--color:#fff;--chat--input--send--button--background-hover:#b00a2b;--chat--input--send--button--color-hover:#fff;--chat--input--button--border-radius:10px;
--chat--toggle--background:#d00c33;--chat--toggle--hover--background:#b00a2b;--chat--toggle--active--background:#b00a2b;--chat--toggle--color:#fff;--chat--toggle--border-radius:50%}
.chat-window-wrapper .chat-window{box-shadow:0 4px 10px rgba(6,27,46,.16),0 22px 48px rgba(6,27,46,.38);background:#fff}
.chat-window-wrapper .chat-header{display:grid;grid-template-columns:40px minmax(0,1fr);column-gap:12px;row-gap:2px;align-items:center}
.chat-window-wrapper .chat-header::before{content:"";grid-row:1 / span 2;width:40px;height:40px;border-radius:50%;background:#fff url(/logo.svg) center/100% no-repeat;box-shadow:0 0 0 2px #fff}
.chat-window-wrapper .chat-header h1{margin:0;font-weight:600;line-height:1.25}
.chat-window-wrapper .chat-header p{margin:0;opacity:.9;display:flex;align-items:center;gap:6px}
.chat-window-wrapper .chat-header p::before{content:"";flex:none;width:8px;height:8px;border-radius:50%;background:#7fe3b8}
.chat-window-wrapper .chat-window-toggle:has(path[d^="M12 3c5.5"]){background:#fff url(/logo.svg) center/100% no-repeat;border:3px solid #fff;box-shadow:0 4px 10px rgba(6,27,46,.18),0 10px 24px rgba(6,27,46,.28)}
.chat-window-wrapper .chat-window-toggle:has(path[d^="M12 3c5.5"]) svg{visibility:hidden}
.chat-window-wrapper .chat-window-toggle{position:relative}
.chat-window-wrapper .chat-window-toggle:has(path[d^="M12 3c5.5"])::after{content:"1";position:absolute;top:-6px;right:-6px;min-width:22px;height:22px;padding:0 5px;box-sizing:border-box;border-radius:11px;background:#d00c33;color:#fff;border:2px solid #fff;font:700 12px/18px Inter,system-ui,sans-serif;text-align:center;box-shadow:0 2px 6px rgba(6,27,46,.3)}
html.aiag-chat-seen .chat-window-wrapper .chat-window-toggle::after{display:none}
.chat-window-wrapper .chat-message.chat-message-from-bot{border-radius:4px 14px 14px 14px}
.chat-window-wrapper .chat-message.chat-message-from-user{border-radius:14px 4px 14px 14px}
.chat-window-wrapper .chat-footer::before{content:"${note}";display:block;background:#f4f8fb;color:#4a6378;font-size:13px;line-height:1.4;padding:8px 14px}
.chat-window-wrapper .chat-inputs textarea::placeholder{color:#4a6378;opacity:1}
.chat-window-wrapper .chat-input-send-button[disabled]{color:#fff;opacity:.55}`;
  document.head.appendChild(theme);
  try {
    const { createChat } = await import('https://cdn.jsdelivr.net/npm/@n8n/chat@2.4.0/dist/chat.bundle.es.js');
    createChat({
      webhookUrl: CHAT_WEBHOOK,
      mode: 'window',
      loadPreviousSession: false,
      showWelcomeScreen: false,
      defaultLanguage: 'en',
      initialMessages: en
        ? ['Hi! I am the AI assistant for AI Automation Greenland.', 'What takes up time in your business?']
        : ['Hej! Jeg er AI-assistenten for AI Automation Greenland.', 'Hvad tager tid i jeres hverdag?'],
      i18n: {
        en: en
          ? { title: 'AIAG assistant', subtitle: 'Usually replies right away', footer: '', getStarted: 'New conversation', inputPlaceholder: 'Type your question …', closeButtonTooltip: 'Close' }
          : { title: 'AIAG-assistent', subtitle: 'Svarer normalt med det samme', footer: '', getStarted: 'Ny samtale', inputPlaceholder: 'Skriv dit spørgsmål …', closeButtonTooltip: 'Luk' },
      },
    });
    // Den røde "1" på chatknappen viser, at der venter en besked. Den skjules, når chatten er åbnet (huskes i fanen).
    const seen = () => document.documentElement.classList.add('aiag-chat-seen');
    try { if (sessionStorage.getItem('aiagChatSeen')) seen(); } catch (e) {}
    document.addEventListener('click', (ev) => {
      if (!ev.target.closest || !ev.target.closest('.chat-window-toggle')) return;
      seen();
      try { sessionStorage.setItem('aiagChatSeen', '1'); } catch (e) {}
    });
    // Chatboblen erstatter knappen "Skriv til os" nederst på mobilen.
    document.querySelectorAll('.fab').forEach((f) => f.remove());
  } catch (e) {
    console.warn('Chatten kunne ikke indlæses', e);
  }
}
