// Klassen "js" på <html> slår mobilmenuen og den flydende knaps animation til.
// Den sættes også af et lille script i <head>, så der ikke er blink; her er den en sikkerhed.
document.documentElement.classList.add('js');

// Mobilmenu: "Menu"-knappen åbner og lukker panelet #mnav (kun synlig op til 1080 px).
// Panelet lukker ved klik på et link, klik uden for panelet, Escape og når fokus tabber ud af det.
{
const b=document.querySelector('.menu'),p=document.getElementById('mnav');
if(b&&p){
const set=o=>{b.setAttribute('aria-expanded',String(o));p.hidden=!o};
b.addEventListener('click',()=>set(p.hidden));
p.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
document.addEventListener('click',e=>{if(!p.hidden&&!p.contains(e.target)&&!b.contains(e.target))set(false)});
p.addEventListener('focusout',e=>{const t=e.relatedTarget;if(!p.hidden&&t&&!p.contains(t)&&t!==b)set(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!p.hidden){set(false);b.focus()}});
matchMedia('(min-width:1081px)').addEventListener('change',e=>{if(e.matches)set(false)});
}
}

// Flydende knap (.fab): vises først, når heroens knapper er scrollet ud af skærmen,
// og skjules igen, når kontaktformularen (#kontakt) er synlig.
{
const fab=document.querySelector('.fab');
if(fab){
const cta=document.querySelector('.hero .cta,.khero .cta,.ihero .cta'),k=document.getElementById('kontakt');
let past=false,atK=false;
const upd=()=>fab.classList.toggle('show',past&&!atK);
if(!('IntersectionObserver' in window)){fab.classList.add('show')}else{
if(cta)new IntersectionObserver(([e])=>{past=!e.isIntersecting&&e.boundingClientRect.top<0;upd()}).observe(cta);
else{const s=()=>{past=scrollY>innerHeight;upd()};addEventListener('scroll',s,{passive:true});s()}
if(k)new IntersectionObserver(([e])=>{atK=e.isIntersecting;upd()}).observe(k);
}
}
}

// Kilde på henvendelser (godkendt af founderen december 2026): formularerne sender skjult med,
// hvilken side de er udfyldt på, og evt. utm_source/utm_campaign fra det link, den besøgende kom ind via.
// Kun disse tre felter; ingen klik-ID'er, ingen IP. UTM huskes i fanen (sessionStorage), så den følger med til formularen.
{
// Samme format som CRM'ets Post.utm_campaign: kun a-z, 0-9 og _ (punktum og bindestreg bliver til _).
const clean=v=>(v||'').toLowerCase().replace(/[.\s-]+/g,'_').replace(/[^a-z0-9_]/g,'').slice(0,60);
const q=new URLSearchParams(location.search);let utm={source:clean(q.get('utm_source')),campaign:clean(q.get('utm_campaign'))};
try{if(utm.source||utm.campaign)sessionStorage.setItem('aiagUtm',JSON.stringify(utm));else utm=JSON.parse(sessionStorage.getItem('aiagUtm')||'{}')}catch(e){}
const side=location.pathname.replace(/^\/+/,'').replace(/\.html$/,'')||'index';
document.querySelectorAll('form[action*="formspree.io"]').forEach(f=>{
const add=(n,v)=>{if(!v)return;let i=f.querySelector(`input[name="${n}"]`);if(!i){i=document.createElement('input');i.type='hidden';i.name=n;f.appendChild(i)}i.value=v};
add('kilde_side',side);add('utm_source',clean(utm.source));add('utm_campaign',clean(utm.campaign));
});
}
