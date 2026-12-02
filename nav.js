// Mobilmenu: "Menu"-knappen åbner og lukker panelet #mnav (kun synlig op til 1080 px).
{
const b=document.querySelector('.menu'),p=document.getElementById('mnav');
if(b&&p){
const set=o=>{b.setAttribute('aria-expanded',String(o));p.hidden=!o};
b.addEventListener('click',()=>set(p.hidden));
p.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!p.hidden){set(false);b.focus()}});
matchMedia('(min-width:1081px)').addEventListener('change',e=>{if(e.matches)set(false)});
}
}
