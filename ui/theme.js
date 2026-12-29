{ // Theme: the person's saved choice wins, then the viewer's theme, then the system's.
const r=document.documentElement,mq=matchMedia('(prefers-color-scheme: dark)');
let saved=null;try{saved=localStorage.getItem('notes-theme')}catch{}
if(saved!=='light'&&saved!=='dark')saved=null;
const apply=()=>{const m=saved||r.dataset.theme||(mq.matches?'dark':'light');if(r.dataset.mode!==m)r.dataset.mode=m;document.querySelectorAll('[data-set-theme]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.setTheme===(saved||'system')))};
window.setTheme=m=>{saved=m==='system'?null:m;try{saved?localStorage.setItem('notes-theme',saved):localStorage.removeItem('notes-theme')}catch{}apply()};
window.toggleTheme=()=>setTheme(r.dataset.mode==='dark'?'light':'dark');
window.applyTheme=apply;
new MutationObserver(apply).observe(r,{attributes:true,attributeFilter:['data-theme']});mq.addEventListener('change',apply);apply();
}
