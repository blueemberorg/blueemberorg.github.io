/* dealer basket: quantity, delete, empty, and every total that follows */
(function(){'use strict';
var L=function(r,s){return[].slice.call((r||document).querySelectorAll(s))},duz=function(e){return e.textContent.replace(/\s+/g,' ').trim()};
var uc=function(re){return L(document,'*').filter(function(e){return re.test(duz(e))&&!e.children.length})[0]};
var metin=function(e,re,t){for(var i=0;i<e.childNodes.length;i++){var c=e.childNodes[i];if(c.nodeType===3&&re.test(c.data)){c.data=c.data.replace(re,t);return true}}for(i=0;i<e.children.length;i++)if(metin(e.children[i],re,t))return true;return false};
var ikon=function(b){var s=b.querySelector('.material-symbols-outlined');return s&&duz(b)===duz(s)?duz(s):''},tl=function(n){return Math.round(n).toLocaleString('tr-TR')+' ₺'};
var S=L(document,'button').filter(function(b){return ikon(b)==='delete'}).map(function(d){var k=d.parentElement;while(k&&!L(k,'button').some(function(b){return ikon(b)==='add'}))k=k.parentElement;var a=L(k,'button').filter(function(b){return ikon(b)==='add'})[0];
 return{k:k,d:d,a:a,e:L(k,'button').filter(function(b){return ikon(b)==='remove'})[0],q:a.previousElementSibling,f:+duz(k).match(/([\d.]+,\d\d) ₺\/koli/)[1].replace(/\./g,'').replace(',','.'),t:L(k,'span').filter(function(x){return/^[\d.]+ ₺$/.test(duz(x))})[0]}});
var liste=S[0].k.parentElement,ozet=uc(/^4 Çeşit · 96 Koli$/),ara=uc(/^70\.908 ₺$/),isk=uc(/^.3\.545 ₺$/),kdv=uc(/^\+674 ₺$/),gen=uc(/^68\.037 ₺$/),alt=uc(/^96 Koli · KDV Dahil$/),gon=L(document,'button').filter(function(b){return/Siparişi Gönder/.test(duz(b))})[0],roz=L(document,'nav *').filter(function(e){return duz(e)==='4'&&!e.children.length})[0],bos;
function yaz(){var V=S.filter(function(x){return!x.y}),n=0,g=0;V.forEach(function(x){var q=+duz(x.q);n+=q;g+=q*x.f;x.t.textContent=tl(q*x.f)});var i=g*.05,k=(g-i)*.01,z=tl(Math.round(g)-Math.round(i)+Math.round(k));
 ozet&&(ozet.textContent=V.length+' Çeşit · '+n+' Koli');ara&&(ara.textContent=tl(g));isk&&(isk.textContent=(i?'−':'')+tl(i));kdv&&(kdv.textContent=(k?'+':'')+tl(k));gen&&(gen.textContent=z);alt&&(alt.textContent=n+' Koli · KDV Dahil');gon&&metin(gon,/\([\d.]+ ₺\)/,'('+z+')');if(roz){roz.textContent=V.length;roz.style.visibility=V.length?'':'hidden'}
 if(!V.length&&!bos){bos=document.createElement('p');bos.textContent='Sepetiniz boş. Ürünler ekranından ekleyebilirsiniz.';bos.style.cssText='padding:28px 16px;text-align:center;font-size:14px;color:#6B5B52';liste.append(bos)}else if(V.length&&bos){bos.remove();bos=null}}
function sil(X){X.forEach(function(x){x.y=1;x.k.style.display='none'});yaz()}
window.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button,a');if(!b||b.closest('#_y'))return;var dur=function(){e.preventDefault();e.stopImmediatePropagation()},x=S.filter(function(s){return s.a===b||s.e===b||s.d===b})[0];
 if(x){dur();if(x.d===b){sil([x]);return window.SAY('Ürün sepetten çıkarıldı')}var n=+duz(x.q)+(x.a===b?1:-1);if(n<1){sil([x]);return window.SAY('Ürün sepetten çıkarıldı')}x.q.textContent=n;return yaz()}
 if(/Listeyi Boşalt/.test(duz(b))){dur();sil(S);return window.SAY('Sepet boşaltıldı')}
 if(b===gon&&S.every(function(s){return s.y})){dur();window.SAY('Önce sepete ürün ekleyin')}},true)})();
