/* telefon ile panelin ortak kaydı: ikisi de buradan okur, buraya yazar, biri değiştirince öbürü hemen görür */
const SUR=9,AN='firma_panel_v9',HAT='firma_hat';
const oku=(k,b)=>{try{return JSON.parse(localStorage.getItem(k))||b}catch(e){return b}},yaz=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let S=oku(AN,null);if(!S||S.v!==SUR)S=TOHUM();
const nf=n=>Math.round(n).toLocaleString('tr-TR'),tl=n=>nf(n)+' TL',low=s=>String(s).toLocaleLowerCase('tr');
const bul=(L,i)=>L.find(x=>x.id===i),ESK=k=>(S.esk=S.esk||{pr:[],mu:[],ek:[]})[k],/* silinenler: eski siparişlerde adı ve fotoğrafı görünmeye devam eder */C=i=>bul(S.mu,i)||bul(ESK('mu'),i),P=i=>bul(S.pr,i)||bul(ESK('pr'),i)||EKP(i),F=i=>bul(S.fm,i),O=n=>S.sip.find(o=>o.no===n),K=n=>S.ek.find(e=>e.n===n);
const bas=n=>n.split(' ').filter(w=>/[A-ZÇĞİÖŞÜ]/.test(w[0])).map(w=>w[0]).slice(0,2).join('');
const saat=()=>new Date().toTimeString().slice(0,5);
const ciro=()=>S.sip.filter(o=>o.bg&&o.d&&o.d<4).reduce((a,o)=>a+o.t,0);
const musteri=t=>{const w=low(t);return S.mu.find(c=>w.startsWith(low(c.n)))||S.mu.find(c=>w.startsWith(low(c.n).split(' ').slice(0,2).join(' ')))||S.mu.find(c=>w.startsWith(low(c.n).split(' ')[0]))};
const kayit=()=>{yaz(AN,S);const m={};S.sip.forEach(o=>m[o.no]=DURUM[o.d]);yaz('firma_durum',{sip:m,renk:S.renk,ad:S.firma})};
const tazele=()=>{const n=oku(AN,null);if(n&&n.v===SUR)S=n;return S};
const hat=(t,k='panel')=>{const L=oku(HAT,[]);L.push({i:Date.now()+Math.random(),k,t,z:saat()});yaz(HAT,L.slice(-60))};
const bildir=(i,b,a,y)=>{S.bil.unshift([i,b,a,saat(),y,1]);S.bil=S.bil.slice(0,30)};
const yeniNo=()=>'SP-'+(1+Math.max(...S.sip.map(o=>+o.no.slice(3))));
/* işlemler: hangi ekrandan gelirse gelsin aynı sonucu verir */
const sipAc=(c,it,kn,on=0,t=0,ko=0)=>{const no=yeniNo();if(it){t=Math.round(it.reduce((a,[i,q,f])=>a+q*f,0)*1.2);ko=it.reduce((a,x)=>a+x[1],0);it.forEach(x=>{const p=P(x[0]);p.st=Math.max(0,p.st-x[1])})}const as=c.b+t>c.l,d=as||on?0:1,o={no,c:c.id,ko,t,d,z:saat(),kn,kl:it?it.length:3,bg:1,it:it||null,nt:''};S.sip.unshift(o);c.son='Bugün';if(!d)S.ony.unshift(['a'+Date.now(),as?'limit':'siparis',as?'Cari limit aşımı':'Yeni sipariş',c.n,`${no} · ${ko} koli · ${tl(t)}`,no]);else c.b+=t;return o};
const stokGeri=o=>(o.it||[]).forEach(x=>{const p=P(x[0]);if(p)p.st+=x[1]});
const sipIptal=o=>{if(o.d>2)return;const c=C(o.c);if(o.d)c.b=Math.max(0,c.b-o.t);if(!c.b)c.g=0;stokGeri(o);o.d=4;S.ony=S.ony.filter(a=>a[5]!==o.no)};
/* tekstil modeli ve teklif kalemi de siparişte ürün gibi görünür */
const EKP=i=>{const v=S.vr.find(v=>v.id===i);if(v)return {id:i,n:v.n,g:v.g,b:'adet',sku:v.k,kat:'Tekstil',p:v.f,l:v.f,st:0,min:0};if(/^TKF/.test(i||'')){const [n,j]=i.split('/'),t=S.tk.find(t=>t.no===n),k=t&&t.kl[+j];return {id:i,n:k?k[0]:'Teklif kalemi',g:k&&k[5]||BOSF,b:k?k[4]:'adet',sku:n,kat:'Proje',p:k?k[3]:0,st:0,min:0}}};
const kats=()=>[...new Set(S.pr.map(p=>p.kat))];
const yeniSku=()=>'TR-'+(1+Math.max(800,...[...S.pr,...ESK('pr')].map(p=>+(/^TR-(\d+)$/.exec(p.sku)||[0,0])[1])));
const urunEkle=x=>{const p=Object.assign({id:'u'+Date.now(),sku:yeniSku(),kat:'Genel',min:10,b:'koli',g:BOSF,on:1,st:0},x);p.l=p.l||Math.round(p.p*1.12);S.pr.unshift(p);return p};
const urunSil=i=>{const p=bul(S.pr,i);if(!p||S.pr.length<2)return;S.pr=S.pr.filter(x=>x!==p);ESK('pr').unshift(p);S.ony=S.ony.filter(a=>!(a[1]==='fiyat'&&a[5]===i));return p};
const bayiSil=i=>{const m=bul(S.mu,i);if(!m||S.mu.length<2)return;S.mu=S.mu.filter(x=>x!==m);ESK('mu').unshift(m);return m};
const persSil=(i,dv)=>{const e=bul(S.ek,i);if(!e||S.ek.length<2)return;S.ek=S.ek.filter(x=>x!==e);ESK('ek').unshift(e);S.ony=S.ony.filter(a=>!(a[1]==='izin'&&a[3]===e.n));S.fm.forEach(f=>f.kisi=f.kisi.filter(n=>n!==e.n));if(dv)S.mu.forEach(m=>{if(m.rep===e.n)m.rep=dv});return e};
const persAd=(e,n)=>{const o=e.n;if(!n||n===o)return;e.n=n;S.mu.forEach(m=>{if(m.rep===o)m.rep=n});S.fm.forEach(f=>f.kisi=f.kisi.map(x=>x===o?n:x));S.ony.forEach(a=>{if(a[1]==='izin'&&a[3]===o)a[3]=n});S.ky.forEach(k=>{if(k.k===o)k.k=n});S.th.forEach(t=>{if(t[4]===o)t[4]=n})};
const saha=()=>(bul(S.ek,'e2')||bul(ESK('ek'),'e2')||{n:'Elif Kaya'}).n;
/* fotoğraf: telefondan çekilen büyük resim küçültülür, kayıtla birlikte durur */
const BOSF="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'%3E%3Crect width='80' height='80' fill='%23eef2f7'/%3E%3Cpath d='M24 29h7l4-5h10l4 5h7a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4V33a4 4 0 0 1 4-4z' fill='none' stroke='%2394a3b8' stroke-width='3'/%3E%3Ccircle cx='40' cy='42' r='8' fill='none' stroke='%2394a3b8' stroke-width='3'/%3E%3C/svg%3E";
const kucult=(f,cb,kare)=>{const u=URL.createObjectURL(f),m=new Image();m.onload=()=>{const k=Math.min(1,420/Math.max(m.width,m.height)),n=Math.min(m.width,m.height),w=kare?200:Math.round(m.width*k),h=kare?200:Math.round(m.height*k),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);kare?x.drawImage(m,(m.width-n)/2,(m.height-n)/3,n,n,0,0,w,h):x.drawImage(m,0,0,w,h);URL.revokeObjectURL(u);cb(c.toDataURL('image/jpeg',.82))};m.onerror=()=>{URL.revokeObjectURL(u);cb(null)};m.src=u};
const sipKarar=(o,ev)=>{if(o&&!o.d){const x=S.ony.find(a=>a[5]===o.no);if(!x)S.kg.unshift([saat(),'Sipariş',C(o.c).n,o.no+' · '+tl(o.t),ev?1:0]);o.d=ev?1:4;if(ev)C(o.c).b+=o.t;else stokGeri(o)}S.ony=S.ony.filter(a=>!o||a[5]!==o.no)};
const onyKarar=(a,ev)=>{const o=O(a[5]);if(o)sipKarar(o,ev);S.ony=S.ony.filter(x=>x[0]!==a[0]);if(ev&&a[1]==='fiyat'){const p=P(a[5]);p.p=Math.round(p.p*.92)}if(a[1]==='iade'){const m=C(a[5]),x=S.ia.find(i=>i.no===a[6]);if(x)x.d=ev?1:2;if(ev&&m&&x)m.b=Math.max(0,m.b-x.t)}S.kg.unshift([saat(),a[2],a[3],a[4],ev?1:0]);S.kg=S.kg.slice(0,40);return `${a[3]}: ${low(a[2])} ${ev?'onaylandı':'reddedildi'}`};
const tahAl=(c,n,tur='Nakit',kim='Murat Kaya')=>{n=Math.min(n,c.b);S.tahs+=n;S.th.unshift([c.n,n,tur,saat(),kim]);c.b-=n;if(!c.b)c.g=0;(c.h=c.h||[]).unshift([tur+' tahsilat','Bugün '+saat(),n]);return n};
/* telefondaki resim ekranlardan gelen cümlenin veride karşılığı */
function isle(t){let m;
 if(m=/^(.+?) siparişi (onaya gönderildi|oluşturuldu)(.*)$/.exec(t)){const k=+(/(\d+) koli/.exec(m[3])||[0,0])[1],f=+((/([\d.]+)(?:,\d+)? TL/.exec(m[3])||[0,'0'])[1].replace(/\./g,''));const ko=k||(f?Math.round(f/545):34);const o=sipAc(musteri(m[1])||C('c1'),null,'Bayi uygulaması',/oluş/.test(m[2])?0:1,f||(k?k*545:18450),ko);bildir('shopping_cart',C(o.c).n+' sipariş verdi',`${ko} koli, ${tl(o.t)}`,'siparis/'+o.no)}
 else if(m=/(onaylandı|reddedildi|iptal edildi)/i.exec(t)){const ev=low(m[1])==='onaylandı',no=(/SP-\d+/.exec(t)||[])[0],a=S.ony.find(a=>no?a[5]===no:low(t).startsWith(low(a[3]).split(' ').slice(0,2).join(' ')))||S.ony.find(a=>low(t).includes(low(a[3]).split(' ')[0]));if(a)onyKarar(a,ev);else if(no&&O(no)){if(O(no).d)O(no).d=ev?1:4;else sipKarar(O(no),ev)}bildir(ev?'task_alt':'cancel',t,'Telefondan','siparis')}
 else if((m=/^(.+?)(?: tahsilatı kaydedildi)?: ([\d.]+)(?:,\d+)? TL/.exec(t))&&/tahsil/.test(t)){const c=musteri(m[1]);if(c){const n=tahAl(c,+m[2].replace(/\./g,''),'Nakit','Elif Kaya');bildir('payments',c.n+' ödeme yaptı',tl(n)+', telefondan','bayi/'+c.id)}}
 else if(m=/^(.+?) stoğuna (\d+) eklendi/.exec(t)){const p=S.pr.find(p=>low(m[1]).startsWith(low(p.n).slice(0,12)));if(p)p.st+=+m[2];bildir('inventory_2',t,'Depodan','urun')}
 else if(/izin talebi/i.test(t)){S.ony.unshift(['a'+Date.now(),'izin','İzin talebi','Elif Kaya','Yıllık izin, 1 gün','']);bildir('event',t,'Telefondan','ekip')}
 else if(/form.*gönder|kayıt gönder/i.test(t)){const n=Math.max(...S.ky.map(k=>+k.no.slice(-2)).filter(n=>n<60))+1;S.ky.unshift({no:'LOT-2611-'+String(n).padStart(2,'0'),f:'mk',k:'Ahmet Yılmaz',z:'Bugün '+saat(),s:0,u:'',c:[['Tedarikçi','Ege Lojistik A.Ş.'],['Kabul miktarı','1.450 kg'],['Nem oranı','%6,2']],d:1});const f=F('mk');if(f)f.s++;bildir('fact_check',t,'Fabrikadan','formlar/kayit')}
 else bildir(/form|Nem|kural/i.test(t)?'fact_check':'smartphone',t,'Telefondan',/form|Nem/i.test(t)?'formlar/kayit':'genel')}
/* sonunda \u200b varsa veri zaten değişti, yalnız haber verilir */
const tel=t=>{const h=t.endsWith('\u200b');t=t.replace('\u200b','');if(!h){tazele();isle(t)}kayit();hat(t,'tel')};
