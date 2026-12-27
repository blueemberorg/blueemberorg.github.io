/* plus and minus on the picking and van sale screens, with the totals that depend on them */
(function(){'use strict';
var A=function(r){return[].slice.call(r.querySelectorAll('*'))},duz=function(e){return e.textContent.replace(/\s+/g,' ').trim()};
var uc=function(r,re){return A(r).filter(function(e){return!e.children.length&&re.test(duz(e))})[0]};
var tl=function(n){return n.toLocaleString('tr-TR')+' ₺'},tl2=function(n){return n.toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2})+' ₺'};
var son=function(e,t){for(var i=e.childNodes.length-1;i>=0;i--)if(e.childNodes[i].nodeType===3&&e.childNodes[i].data.trim()){e.childNodes[i].data=' '+t+' ';return}};
var ikon=function(b){var s=b.querySelector('.material-symbols-outlined');return s&&b.children.length===1&&duz(b)===duz(s)?duz(s):''};
var satirlar=function(){return[].slice.call(document.querySelectorAll('button')).filter(function(b){return ikon(b)==='add'&&b.previousElementSibling&&/^\d+$/.test(duz(b.previousElementSibling))}).map(function(b){return{q:b.previousElementSibling,k:b.parentElement.parentElement.parentElement}})};
var depo=/a06/.test(location.pathname),S=satirlar(),sayi=function(x){return+duz(x.q)};
var chip=function(k){return A(k).filter(function(e){return/rounded-full/.test(e.className)&&/Tamamlandı|eksik|Toplanacak|Toplanıyor/.test(duz(e))})[0]};
var ist=S.map(function(x){var m=duz(x.k).match(/İstenen:\s*(\d+)/);return m?+m[1]:0}),arac=S.map(function(x){var m=duz(x.k).match(/(?:Araçta|Stokta) (\d+) koli/);return m?+m[1]:Infinity});
var fiyat=S.map(function(x){var m=duz(x.k).match(/([\d.]+) ₺ \/ koli/);return m?+m[1].replace(/\./g,''):0});
var top=depo&&A(document).filter(function(e){return/^(DIV|SPAN|P|H\d|STRONG)$/.test(e.tagName)&&[].some.call(e.childNodes,function(c){return c.nodeType===3&&c.data.trim()==='88'})})[0],yuz=depo&&A(document).filter(function(e){return/^%\d+ tamamlandı$/.test(duz(e))&&!e.children.length})[0];
var rev=depo?[uc(document,/^179 koli olarak/),A(document).filter(function(e){return/^7 koli$/.test(duz(e))||/kaleminde 7 koli/.test(duz(e))&&!e.children.length})[0],A(document).filter(function(e){return/^179 Koli$/i.test(duz(e))&&!e.children.length})[0]]:[];
var ara=uc(document,/^15\.689,11 ₺$/),kdv=uc(document,/^156,89 ₺$/),net=uc(document,/^15\.846,00 ₺$/),kay=[].slice.call(document.querySelectorAll('button')).filter(function(b){return/Satışı Kaydet/.test(duz(b))})[0],tah=[].slice.call(document.querySelectorAll('input')).filter(function(i){return/15\.?846/.test(i.value)})[0];
var bar=yuz&&A(document).filter(function(e){return/width:\s*47/.test(e.getAttribute('style')||'')||/w-\[47/.test(e.className)})[0];
function yaz(i){var x=S[i],n=sayi(x);
 if(depo){var c=chip(x.k),e=ist[i]-n;if(c){var ic=c.querySelector('.material-symbols-outlined'),d=e<=0?'ok':arac[i]<ist[i]?'eksik':n?'ara':'bos';ic.textContent={ok:'check_circle',eksik:'warning',ara:'pending',bos:'pending'}[d];son(c,{ok:'Tamamlandı ('+n+'/'+ist[i]+')',eksik:e+' eksik · Stokta '+arac[i]+' koli var',ara:'Toplanıyor ('+n+'/'+ist[i]+')',bos:'Toplanacak'}[d])}
  var t=S.reduce(function(a,y){return a+sayi(y)},0);top&&son(top,String(t));yuz&&(yuz.textContent='%'+Math.round(t/186*100)+' tamamlandı');bar&&(bar.style.width=t/186*100+'%');
  if(arac[i]<ist[i]){rev[0]&&(rev[0].textContent=(186-e)+' koli olarak yeni irsaliye hazırlanır.');rev[2]&&(rev[2].textContent=(186-e)+' Koli');rev[1]&&(rev[1].textContent=duz(rev[1]).replace(/\d+ koli/,e+' koli'))}}
 else{var f=A(x.k).filter(function(q){return!q.children.length&&/^[\d.]+ ₺$/.test(duz(q))})[0];f&&(f.textContent=tl(n*fiyat[i]));var g=S.reduce(function(a,y,j){return a+sayi(y)*fiyat[j]},0),h=Math.round(g/1.01*100)/100;ara&&(ara.textContent=tl2(h));kdv&&(kdv.textContent=tl2(g-h));net&&(net.textContent=tl2(g));kay&&son(kay,'Satışı Kaydet ve Fiş Yazdır ('+tl(g)+')');tah&&(tah.value=g.toLocaleString('tr-TR'))}}
window.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button');if(!b)return;var t=ikon(b);
 if(t==='add'||t==='remove'){var i=S.findIndex(function(x){return x.q===(t==='add'?b.previousElementSibling:b.nextElementSibling)});if(i<0)return;e.preventDefault();e.stopImmediatePropagation();var n=sayi(S[i])+(t==='add'?1:-1),enc=depo?Math.min(ist[i],arac[i]):arac[i];if(n<0)return window.SAY('Adet sıfırın altına inmez');if(n>enc)return window.SAY(depo&&enc===ist[i]?'İstenen miktar '+enc+' koli':(depo?'Stokta ':'Araçta ')+enc+' koli var');S[i].q.textContent=n;yaz(i);return}
 if(!depo&&/Tadım yapıldı|Numune bırakıldı|Raf düzenlendi/.test(duz(b))){e.preventDefault();e.stopImmediatePropagation();var s=b.querySelector('.material-symbols-outlined'),B=[].slice.call(b.parentElement.children),A1=window._ac||(window._ac=B[0].className),P=window._pa||(window._pa=B[2]&&B[2].className),ac=duz(s)==='check_circle';s.textContent=ac?'radio_button_unchecked':'check_circle';if(P)b.className=ac?P:A1}
},true)})();
