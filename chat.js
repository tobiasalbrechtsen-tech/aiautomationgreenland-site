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
  theme.textContent = `:root{--chat--color-primary:#d00c33;--chat--color-primary-shade-50:#b00a2b;--chat--color-secondary:#0a2a43;--chat--header--background:#0a2a43;--chat--header--color:#fff;--chat--toggle--background:#d00c33;--chat--toggle--hover--background:#b00a2b;--chat--message--bot--background:#eaf5fb;--chat--message--user--background:#d00c33;--chat--message--user--color:#fff;--chat--font-family:Inter,system-ui,sans-serif;--chat--window--z-index:40}`;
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
        ? ['Hi! I am the AI assistant for AI Automation Greenland.', 'Please do not share personal information such as names, email addresses or phone numbers in this chat.', 'What takes up time in your business?']
        : ['Hej! Jeg er AI-assistenten for AI Automation Greenland.', 'Skriv venligst ikke personoplysninger som navne, mailadresser eller telefonnumre her i chatten.', 'Hvad tager tid i jeres hverdag?'],
      i18n: {
        en: en
          ? { title: 'AI Automation Greenland', subtitle: 'AI assistant · answers right away', footer: '', getStarted: 'New conversation', inputPlaceholder: 'Write a message …', closeButtonTooltip: 'Close' }
          : { title: 'AI Automation Greenland', subtitle: 'AI-assistent · svarer med det samme', footer: '', getStarted: 'Ny samtale', inputPlaceholder: 'Skriv en besked …', closeButtonTooltip: 'Luk' },
      },
    });
    // Chatboblen erstatter knappen "Skriv til os" nederst på mobilen.
    document.querySelectorAll('.fab').forEach((f) => f.remove());
  } catch (e) {
    console.warn('Chatten kunne ikke indlæses', e);
  }
}
