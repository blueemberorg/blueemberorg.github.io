(function(){
function toast(msg){var t=document.getElementById('__toast');if(!t){t=document.createElement('div');t.id='__toast';t.style.cssText='position:fixed;left:50%;bottom:28px;transform:translateX(-50%) translateY(20px);background:#0F172A;color:#fff;font:600 13px "Plus Jakarta Sans",sans-serif;padding:12px 18px;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.25);z-index:9999;opacity:0;transition:all .25s;max-width:90vw;text-align:center;pointer-events:none';document.body.appendChild(t)}t.textContent=msg;t.style.opacity='1';t.style.transform='translateX(-50%) translateY(0)';clearTimeout(t._h);t._h=setTimeout(function(){t.style.opacity='0';t.style.transform='translateX(-50%) translateY(20px)'},2200)}
window.navToast=toast;
function go(p){location.href=p+'.html'}
window.navGo=go;
document.addEventListener('click',function(e){var el;
if(el=e.target.closest('[data-save]')){e.preventDefault();toast(el.getAttribute('data-save')||'Kaydedildi');var a=el.getAttribute('data-go-after');if(a)setTimeout(function(){go(a)},900);return}
if(el=e.target.closest('[data-cycle]')){var o=el.getAttribute('data-cycle').split('|'),l=el.querySelector('[data-cycle-label]')||el,i=(o.indexOf(l.textContent.trim())+1)%o.length;l.textContent=o[i];return}
if(el=e.target.closest('[data-toast]')){e.preventDefault();toast(el.getAttribute('data-toast'));return}
if(el=e.target.closest('[data-back]')){e.preventDefault();history.length>1?history.back():go(el.getAttribute('data-back')||'giris');return}
if(el=e.target.closest('[data-web]')){e.preventDefault();var w=el.getAttribute('data-web');if(window.top!==window){try{window.top.location.href=new URL('../w/'+w+'.html',location.href).href;return}catch(_){}}location.href='../w/'+w+'.html';return}
if(el=e.target.closest('[data-mobile]')){e.preventDefault();window.navMobile&&navMobile(el.getAttribute('data-mobile'));return}
if(el=e.target.closest('[data-go]')){e.preventDefault();go(el.getAttribute('data-go'));return}
if(el=e.target.closest('[data-seg]>button')){[].forEach.call(el.parentNode.children,function(b){b.className=b.className.replace('bg-surface text-on-surface shadow-xs font-semibold','').replace(/\s+/g,' ')+' text-on-surface-variant'});el.className=el.className.replace('text-on-surface-variant','')+' bg-surface text-on-surface shadow-xs font-semibold';return}
if(el=e.target.closest('a[href="#"]')){e.preventDefault()}
});
})();
