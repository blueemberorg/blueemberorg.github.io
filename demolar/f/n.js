(function(){
var A=EventTarget.prototype.addEventListener,H=new WeakSet();
EventTarget.prototype.addEventListener=function(t,f,o){if(t==='click'&&this instanceof Element&&f)H.add(this);return A.call(this,t,f,o)};
var C=window.DEMO||{tab:{},act:{},back:{}},cur=(location.pathname.split('/').pop()||'').replace('.html','');
function low(s){return s.toLocaleLowerCase('tr')}
function txt(b){return b.textContent.replace(/\s+/g,' ').trim()}
function go(n){location.href=n+'.html'}
window.alert=function(m){toast(String(m))};
/* sayfa içi geri tuşu: tarayıcı geçmişine değil, demodaki önceki ekrana gider */
try{history.back=function(){var t=C.back&&C.back[cur]||Object.values(C.tab||{})[0];if(t&&t!==cur)go(t)}}catch(_){}
C.tab=Object.assign({},(C.tabs||{})[cur],C.tab);
var tm;function toast(m,n){var d=document.getElementById('_t')||document.body.appendChild(Object.assign(document.createElement('div'),{id:'_t'}));
d.style.cssText='position:fixed;left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 40px);bottom:104px;background:var(--yo,#0F172A);color:var(--yp,#fff);font:600 14px/1.4 Inter,system-ui;padding:12px 18px;border-radius:14px;z-index:9999;text-align:center;box-shadow:0 14px 30px -10px #0008';
d.textContent=m;clearTimeout(tm);tm=setTimeout(function(){d.remove();if(n)go(n)},n?900:1600)}
function own(b){for(var e=b;e&&e!==document.body;e=e.parentElement)if(H.has(e)||e.getAttribute('onclick'))return true;return false}
function step(b,x){var up=/^(add|\+)$/.test(x),dn=/^(remove|-|−|–)$/.test(x);if(!up&&!dn)return false;
var p=b.parentElement,k=[].slice.call(p.querySelectorAll('input,span,div,p')).filter(function(e){return !b.contains(e)&&!e.children.length&&/^\d+([.,]\d+)?(\s*\S{0,6})?$/.test((e.value||e.textContent).trim())})[0];if(!k)return false;
var v=(k.value||k.textContent).trim(),m=v.match(/^(\d+)(.*)$/),q=Math.max(1,+m[1]+(up?1:-1))+m[2];if('value' in k&&k.tagName==='INPUT')k.value=q;else k.textContent=q;return true}
function chip(b){var g=[].slice.call(b.parentElement.children).filter(function(e){return e.tagName===b.tagName});if(g.length<2)return false;
var c={};g.forEach(function(e){(c[e.className]=c[e.className]||[]).push(e)});var k=Object.keys(c);if(k.length!==2)return false;
var on=c[k[0]].length===1?c[k[0]][0]:c[k[1]].length===1?c[k[1]][0]:null;if(!on)return false;if(on!==b){var t=on.className;on.className=b.className;b.className=t}return true}
document.addEventListener('click',function(e){
var av=C.avatar&&e.target.closest('header [class*="rounded-full"],header img');if(av&&!e.target.closest('#_y')&&(av.tagName==='IMG'||av.querySelector('img')&&!txt(av)||/^(person|account_circle|[A-ZÇĞİÖŞÜ]{2})$/.test(txt(av)))&&cur!==C.avatar&&cur.slice(0,2)!=='w_'&&cur.slice(0,2)!=='k_'){e.preventDefault();e.stopPropagation();return go(C.avatar)}
var b=e.target.closest('button,a,[role=button]')||e.target.closest('[class*=cursor-pointer]');if(!b||C.img&&C.img[cur]&&e.target.closest('img,h2,h3,h4')&&!e.target.closest('button,a')){if(C.img&&C.img[cur]&&e.target.closest('img,h2,h3,h4'))go(C.img[cur]);return}var x=txt(b),l=low(x),i,r;
var href=b.tagName==='A'&&b.getAttribute('href');
if(href&&/^(tel:|https?:|sms:|mailto:)/.test(href)){e.preventDefault()}
r=(C.act[cur]||[]).concat(C.act['*']||[]);
for(i=0;i<r.length;i++)if(l.indexOf(low(r[i][0]))>-1){e.preventDefault();e.stopPropagation();return r[i][1]?toast(r[i][1],r[i][2]):go(r[i][2])}
if(b.closest('nav,aside')||C.top&&b.closest('header'))for(i in C.tab)if(l.indexOf(low(i))>-1){e.preventDefault();e.stopPropagation();if(C.tab[i]!==cur)go(C.tab[i]);return}
if(/^(arrow_back\w*|close|chevron_left)( geri)?$/.test(l)&&C.back[cur]&&!own(b)){e.preventDefault();return go(C.back[cur])}
if(href==='#'||href==='')e.preventDefault();
if(own(b))return;
if(b.tagName==='LABEL'||b.querySelector('input,select'))return;
if(step(b,l))return;if(chip(b)){window.SUZ&&SUZ(b);return}
if(/^favorite(_border)?$/.test(l)){var s=b.querySelector('span')||b;s.style.fontVariationSettings=s._on?'':"'FILL' 1";s.style.color=s._on?'':'#E11D48';s._on=!s._on;return}
if(l.indexOf('kopyala')>-1||l==='content_copy')return toast('Kopyalandı');
if(l.indexOf('sepete ekle')>-1||l==='add')return toast('Sepete eklendi');
if(l.indexOf('yazdır')>-1||/excel|pdf|indir/.test(l))return toast('Belge hazırlandı');
if(/call|phone|ara$/.test(l))return toast('Arama başlatılır');
if(/whatsapp|sms|mesaj|paylaş|gönder/.test(l))return toast('Mesaj hazırlandı');
if(b.tagName==='BUTTON'||b.tagName==='A'||!b.closest('nav,aside'))window.YEDEK?YEDEK(b):toast('Tamam')
},true);
document.addEventListener('submit',function(e){e.preventDefault()},true);
function hi(){try{if(parent!==window)parent.postMessage({beDemo:cur},'*')}catch(_){}}
document.readyState==='loading'?A.call(document,'DOMContentLoaded',hi):hi();
})();
