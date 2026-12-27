/* KendiGelsin: müşteri ve kurye uygulaması */
window.DEMO={avatar:"hesap",bil:["Kuryen yolda, 9 dakika","2. menüye %50 indirim başladı","Siparişini değerlendir"],
tab:{"Ana Sayfa":"home","Keşfet":"kesfet","Siparişlerim":"siparis","Profil":"hesap","Hesabım":"hesap"},
back:{restoran:"home",urun:"restoran",sepet:"restoran",odeme:"sepet",basarili:"home",takip:"siparis",favori:"hesap",kupon:"hesap",k_talep:"kurye",k_restoran:"kurye",k_musteri:"k_restoran",k_kod:"k_musteri"},
img:{home:"restoran",kesfet:"restoran",favori:"restoran",restoran:"urun"},
act:{home:[["Teslimat Konumu","",""],["Sepete Git","","sepet"],["Fırsatı Yakala","","kesfet"],["Tümü","","kesfet"],["Restoran","","kesfet"],["Tatlı","","kesfet"],["Usta Dürüm","","restoran"],["Kale Kebap","","restoran"],["Pizza Bahçe","","restoran"]],
restoran:[["Sepete Git","","sepet"]],urun:[["Sepete ekle","Sepete eklendi","sepet"]],sepet:[["Ödemeye Geç","","odeme"]],odeme:[["Ödemeyi Tamamla","","basarili"]],basarili:[["Siparişi Takip Et","","takip"],["Ana Sayfaya Dön","","home"]],
siparis:[["Canlı Takip Et","","takip"],["Tekrarla","Sepete eklendi","sepet"]],favori:[["Sipariş Ver","","restoran"]],
hesap:[["Sipariş Geçmişim","","siparis"],["Favorilerim","","favori"],["Kuponlarım","","kupon"],["Çıkış Yap","Çıkış yapıldı","home"]],
k_talep:[["Kabul Et","Teslimat sizde","k_restoran"],["Reddet","Talep reddedildi","kurye"]],k_restoran:[["Doğrula ve Yola Çık","Paket alındı","k_musteri"]],k_musteri:[["Navigasyonu Aç","Kapıdasınız, teslimat kodunu isteyin","k_kod"]],k_kod:[["Teslimatı Tamamla","Teslim edildi, ₺52,00 kazandınız","k_kazanc"]]}};
(function(){var R=document.documentElement.style,sy=(location.pathname.split('/').pop()||'').replace('.html','');R.setProperty('--yo','#D4500F');
if(sy==='kurye'||sy.slice(0,2)==='k_'){DEMO.tab={"Ana Sayfa":"kurye","Kazanç":"k_kazanc"};delete DEMO.avatar}
document.addEventListener('DOMContentLoaded',function(){var tik=function(re,f,s){[].filter.call(document.querySelectorAll(s||'button,a'),function(e){return re.test(e.textContent.replace(/\s+/g,' ').trim())}).forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();e.stopImmediatePropagation();f(b)})})};
 if(sy==='home')DEMO.act.home.shift();
 if(sy==='kurye'){var k=document.querySelector('[class*="bottom-3"][class*="inset-x-3"]');if(k){k.style.cursor='pointer';k.addEventListener('click',function(){location.href='k_talep.html'})}
  setTimeout(function(){if(!document.getElementById('_y'))PEN('Yeni teslimat talebi',LISTE([['Usta Dürüm','0,6 km'],['Şehitkamil (Ev)','1,8 km'],['Kazanç','₺52,00']]),'Talebi aç',function(){location.href='k_talep.html'})},2600)}
 tik(/(^| )Geçmiş$/,function(){PEN('Bugünkü teslimatlar',LISTE([['#10528 · Usta Dürüm','₺52,00'],['#10519 · Kale Kebap','₺46,00'],['#10507 · Pizza Bahçe','₺61,00'],['#10498 · Fıstıklı Baklava Evi','₺44,00']]))},'nav a');
 if(sy==='kurye'||sy==='k_kazanc')tik(/(^| )Profil$/,function(){PEN('Mehmet Yılmaz',LISTE([['Araç','Honda Activa 125'],['Bölge','Şehitkamil'],['Puan','4,9'],['Toplam teslimat','1.420']]))},'nav a');
})})();

/* seçimi: ödeme ve onay kutuları, favoriden çıkarma */
document.addEventListener('DOMContentLoaded',function(){var sy=(location.pathname.split('/').pop()||'').replace('.html','');
if(sy==='odeme'){var say=function(k,on){var d=k.querySelector('div>div');if(!d)return;d.className=d.className.replace(/bg-(primary|surface-variant)/,on?'bg-primary':'bg-surface-variant');var i=d.querySelector('span');if(i)i.style.background=on?'#fff':'transparent';var o=[].slice.call(k.querySelectorAll('.material-symbols-outlined')).filter(function(x){return x.textContent.trim()==='check_circle'})[0];if(o)o.style.visibility=on?'':'hidden'};
[].forEach.call(document.querySelectorAll('main [class*="cursor-pointer"]'),function(k){var r=k.querySelector('div>div.rounded-full.w-5'),t=k.textContent.trim();if(r){k.addEventListener('click',function(){[].forEach.call(k.parentElement.children,function(x){if(x.querySelector('div>div.rounded-full.w-5'))say(x,x===k)})})}
else{var on=1;k.addEventListener('click',function(e){if(e.target.closest('button'))return;on^=1;var g=k.querySelector('.material-symbols-outlined'),h=k.querySelector('.w-5.h-5.rounded-md');if(h){h.style.opacity=on?1:.35}SAY(on?'Seçildi':'Kaldırıldı')})}})}
if(sy==='favori'||sy==='home')[].forEach.call(document.querySelectorAll('main button'),function(b){if(b.textContent.trim()==='favorite')b.addEventListener('click',function(e){e.stopPropagation();var o=b.dataset.k==='1';b.dataset.k=o?'':'1';b.style.opacity=o?1:.45;SAY(o?'Favorilere eklendi':'Favorilerden çıkarıldı')})})});
