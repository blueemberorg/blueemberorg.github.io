/* Yemek ve market demosu: ortak veri. Telefon ve panel aynı kaydı okur, biri değişince diğeri yenilenir. */
(function(){
var A='bm_yemek_3',DK=60000,K=null;try{K=new BroadcastChannel('bm_yemek')}catch(e){}
var simdi=function(){return Date.now()};
// ürünler: ad, fiyat, bölüm, işletme(ler), açıklama
var U={
et:['Et Dürüm',230,'Dürümler','usta','Zırh kıyması, sumaklı soğan, közlenmiş domates'],
adana:['Adana Dürüm',210,'Dürümler','usta','Odun ateşinde acılı kebap'],
tavuk:['Tavuk Şiş Dürüm',170,'Dürümler','usta','Marine tavuk, köz biber'],
patlican:['Patlıcanlı Dürüm',180,'Dürümler','usta','Közlenmiş patlıcan, süzme yoğurt'],
ciger:['Ciğer Dürüm',190,'Dürümler','usta','Yaprak ciğer, soğan, maydanoz'],
mega:['Mega Dürüm',320,'Dürümler','usta','İki kişilik, karışık et, kaşar'],
lahmacun:['Lahmacun',90,'Lahmacun','usta','İnce hamur, zırh kıyması, limon'],
menu:['Dürüm Menü',310,'Menüler','usta','Et dürüm, patates ve ayran'],
lmenu:['Lahmacun Menü',230,'Menüler','usta','2 lahmacun, ayran ve salata'],
adanak:['Adana Kebap',340,'Kebaplar','kale','Közlenmiş domates, biber ve lavaş'],
karisik:['Karışık Izgara',480,'Kebaplar','kale','Adana, kuzu şiş, tavuk, köfte'],
kuzu:['Kuzu Şiş',390,'Kebaplar','kale','Marine kuzu eti, bulgur pilavı'],
kofte:['Izgara Köfte',290,'Kebaplar','kale','200 gram, patates ve domates'],
karisikp:['Karışık Pizza',320,'Pizzalar','pizza','Sucuk, mantar, zeytin, biber, mısır'],
margarita:['Margarita Pizza',260,'Pizzalar','pizza','Mozzarella, domates sos, fesleğen'],
sucuklu:['Sucuklu Pizza',290,'Pizzalar','pizza','Dana sucuk, bol kaşar'],
patates:['Patates Kızartması',95,'Yanına','kale,pizza','Çıtır, acılı sos ile'],
mercimek:['Mercimek Çorbası',85,'Yanına','kale','Tereyağlı, limonlu'],
coban:['Çoban Salata',95,'Yanına','kale,pizza','Domates, salatalık, biber'],
ayran:['Ayran',25,'İçecek','usta,kale,pizza','Yayık, soğuk, 300 ml'],
salgam:['Şalgam',25,'İçecek','usta,kale','Acılı ya da acısız, 300 ml'],
kola:['Kola',45,'İçecek','usta,kale,pizza','Kutu, 330 ml'],
limonata:['Ev Limonatası',60,'İçecek','pizza,usta','Taze sıkılmış, naneli'],
katmer:['Katmer',160,'Tatlı','usta,kale','Antep fıstıklı, kaymaklı'],
kunefe:['Künefe',140,'Tatlı','usta,kale','Sıcak, bol peynirli'],
baklava:['Baklava',150,'Tatlı','usta,kale','4 dilim, Antep fıstıklı'],
sutlac:['Fırın Sütlaç',90,'Tatlı','usta,pizza','Toprak kapta']
},
// market: ad, fiyat, bölüm, gramaj, raf, stok, alt bölüm, eski fiyat
M={
domates:['Domates',34,'Meyve Sebze','1 kg','A1',64,'Sebze',42],salatalik:['Salatalık',39,'Meyve Sebze','1 kg','A1',41,'Sebze'],muz:['Muz',69,'Meyve Sebze','1 kg','A2',0,'Meyve'],limon:['Limon',45,'Meyve Sebze','1 kg','A2',38,'Meyve'],elma:['Elma',42,'Meyve Sebze','1 kg','A3',52,'Meyve'],
sut:['Günlük Süt',29,'Süt Kahvaltı','1 litre','Dolap 2',48,'Süt'],yumurta:['Yumurta',89,'Süt Kahvaltı',"15'li",'Dolap 1',9,'Yumurta'],bpeynir:['Beyaz Peynir',139,'Süt Kahvaltı','500 g','Dolap 3',26,'Peynir',164],kasar:['Kaşar Peyniri',165,'Süt Kahvaltı','400 g','Dolap 3',17,'Peynir'],tereyagi:['Tereyağı',145,'Süt Kahvaltı','250 g','Dolap 3',21,'Süt'],zeytin:['Yeşil Zeytin',95,'Süt Kahvaltı','400 g','B4',30,'Zeytin'],bal:['Bal',210,'Süt Kahvaltı','450 g','B5',14,'Reçel',247],recel:['Çilek Reçeli',68,'Süt Kahvaltı','380 g','B5',36,'Reçel'],yogurt:['Yoğurt',55,'Süt Kahvaltı','1 kg','Dolap 2',33,'Süt'],
ekmek:['Köy Ekmeği',10,'Fırın','500 g','Raf F3',22,'Ekmek'],simit:['Simit',15,'Fırın','1 adet','Raf F1',40,'Simit'],pogaca:['Poğaça',20,'Fırın','1 adet','Raf F1',35,'Poğaça'],
su:['Su',35,'İçecek','5 litre','C1',70,'Su'],maden:['Maden Suyu',60,'İçecek',"6'lı",'C1',44,'Su'],portakal:['Portakal Suyu',75,'İçecek','1 litre','C2',19,'Meyve suyu'],
cips:['Patates Cipsi',55,'Atıştırmalık','150 g','C4',62,'Cips'],cikolata:['Sütlü Çikolata',45,'Atıştırmalık','80 g','C5',80,'Çikolata'],kuruyemis:['Karışık Kuruyemiş',120,'Atıştırmalık','250 g','C5',27,'Kuruyemiş'],biskuvi:['Bisküvi',30,'Atıştırmalık','200 g','C4',90,'Bisküvi'],
kiyma:['Dana Kıyma',320,'Et Tavuk','500 g','Dolap 5',12,'Et'],tavukg:['Tavuk Göğsü',210,'Et Tavuk','1 kg','Dolap 5',18,'Tavuk'],sucuk:['Dana Sucuk',190,'Et Tavuk','250 g','Dolap 4',24,'Et'],
camasir:['Çamaşır Deterjanı',240,'Temizlik','3 litre','D1',28,'Çamaşır'],bulasik:['Bulaşık Deterjanı',85,'Temizlik','750 ml','D1',47,'Bulaşık'],kagit:['Kağıt Havlu',130,'Temizlik',"6'lı",'D2',33,'Kağıt'],sprey:['Yüzey Temizleyici',75,'Temizlik','750 ml','D2',29,'Yüzey'],cop:['Çöp Torbası',60,'Temizlik','20 adet','D3',55,'Kağıt'],
sampuan:['Şampuan',110,'Kişisel Bakım','500 ml','D5',31,'Saç'],dis:['Diş Macunu',65,'Kişisel Bakım','75 ml','D5',43,'Ağız'],sabun:['Sıvı Sabun',55,'Kişisel Bakım','400 ml','D6',38,'Sabun']
},
SAT={et:27,adana:41,tavuk:19,patlican:0,ciger:8,mega:11,lahmacun:16,menu:14,lmenu:9,adanak:7,karisik:5,kuzu:4,kofte:5,karisikp:9,margarita:4,sucuklu:4,patates:12,mercimek:6,coban:7,ayran:58,salgam:21,kola:17,limonata:8,katmer:10,kunefe:13,baklava:6,sutlac:5,domates:38,sut:31,ekmek:44,yumurta:17},
I={
usta:{ad:'Usta Dürüm',t:'Dürüm ve kebap',p:'4,8',y:'3.200',sr:'20-30 dk',tu:0,et:'2. dürüme %50',en:150,sm:'Moda',adr:'Moda Caddesi 112',r:'kapak-durum',kom:12,sip:48,ciro:14200,ac:1,b:['Dürümler','Lahmacun','Menüler','İçecek','Tatlı'],tur:'Dürüm,Lahmacun,Tatlı'},
kale:{ad:'Kale Kebap',t:'Ocakbaşı',p:'4,9',y:'1.840',sr:'25-35 dk',tu:15,et:'',en:200,sm:'Caferağa',adr:'Caferağa, Sakız Sokak 8',r:'kapak-kebap',kom:12,sip:21,ciro:9640,ac:1,b:['Kebaplar','Yanına','İçecek','Tatlı'],tur:'Kebap,Tatlı'},
pizza:{ad:'Pizza Bahçe',t:'Pizza ve makarna',p:'4,7',y:'2.110',sr:'30-40 dk',tu:0,et:'200 TL üstüne 40 TL',en:150,sm:'Moda',adr:'Moda, Bahariye Cad. 54',r:'kapak-pizza',kom:10,sip:17,ciro:7560,ac:1,b:['Pizzalar','Yanına','İçecek','Tatlı'],tur:'Pizza,Tatlı'},
burger:{ad:'Köşe Burger',t:'Burger',p:'4,6',y:'960',sr:'25-35 dk',tu:0,et:'',en:150,sm:'Moda',adr:'Moda, Dumlupınar Sokak 21',r:'kapak-burger',kom:12,sip:0,ciro:0,ac:0,b:[],tur:'Burger'},
market:{ad:'Markanız Market',t:'Market',p:'4,9',y:'2.640',sr:'15 dk',tu:0,et:'',en:100,sm:'Moda',adr:'Moda Caddesi 96',r:'kapak-market',kom:0,sip:51,ciro:16850,ac:1,b:[],tur:''}
},
KAT=['Meyve Sebze','Süt Kahvaltı','Fırın','İçecek','Atıştırmalık','Et Tavuk','Temizlik','Kişisel Bakım'],
MUS={
ayse:['Ayşe Kara','0532 000 00 14','Moda Mah. 4. Sokak No: 14, Kat 3, Daire 7','Moda Mah.'],selin:['Selin Aydın','0533 000 00 27','Caferağa Mah. Sakız Sokak No: 9, Daire 2','Caferağa Mah.'],burak:['Burak Tan','0535 000 00 31','Moda Mah. Bademaltı Sokak No: 3, Kat 1','Moda Mah.'],deniz:['Deniz Koç','0536 000 00 45','Osmanağa Mah. Kuşdili Cad. No: 28','Osmanağa Mah.'],can:['Can Yılmaz','0537 000 00 52','Caferağa Mah. Mühürdar Cad. No: 40, Kat 5','Caferağa Mah.'],zeynep:['Zeynep Acar','0538 000 00 63','Caferağa Mah. Moda Cad. No: 41, Daire 5','Caferağa Mah.'],mert:['Mert Demir','0539 000 00 71','Moda Mah. Devriye Sokak No: 6','Moda Mah.'],elif:['Elif Sarı','0541 000 00 18','Osmanağa Mah. Halitağa Cad. No: 12','Osmanağa Mah.'],kerim:['Kerim Bulut','0542 000 00 36','Moda Mah. Ferit Tek Sokak No: 17','Moda Mah.'],onur:['Onur Kaya','0543 000 00 59','Caferağa Mah. Dalga Sokak No: 5','Caferağa Mah.']
};
function sip(no,m,tur,isl,k,tut,ode,d,x){var a=MUS[m],p=a[0].split(' ');var o={no:no,m:m,ad:p[0]+' '+p[1].charAt(0)+'.',tur:tur,tes:'Paket',isl:isl,k:k,tut:tut,ode:ode,not:'',d:d,kay:'Uygulama',kod:String(1000+(no*37)%9000)};for(var i in x)o[i]=x[i];return o}
function bas(){var n=simdi(),q={v:3,t:n,ad:'Markanız',renk:'#0E96CD',logo:'',acik:1,yogun:0,
bolum:{yemek:1,market:1,gelal:1,kurye:1,puan:1,cok:1},ode:{kart:1,yemek:1,nakit:1,kkart:1},bolge:3,enaz:150,tucret:15,tustu:250,saat:['11:00 - 23:30','11:00 - 00:30'],
adres:0,adresler:[['Ev','Moda Mah. 4. Sokak No: 14, Kat 3, Daire 7','Moda Mah.','home'],['İş','Rıhtım Cad. No: 22, Kat 4','Rıhtım','work']],
sepet:{isl:'usta',k:[],kup:'',puan:1},fav:{usta:1,kale:1},bildirim:1,dil:'Türkçe',kart:['sonu 4417'],
puan:340,damga:7,kup:[['HOSGELDIN','%30','Yemek siparişinde','3 gün kaldı'],['MARKET40','40 TL','Market siparişinde, 200 TL üstü',"31 Aralık'a kadar"],['HAFTASONU','Ücretsiz teslimat','Hafta sonu geçerli','']],
pg:[['Usta Dürüm','dün',30],['Market','22 Aralık',16],['Puan kullanıldı','18 Aralık',-100]],
u:{},y:0,ek:[],
c:{y:31400,m:16850,n:137,gel:25,tes:127},hafta:[-6,-5,-4,-3,-2,-1].map(function(i){return[55.1,39.1,40.8,41.6,42.2,48.3,57.4][(new Date().getDay()+7+i)%7]}),
kr:{mk:{ad:'Mehmet Kaya',pl:'34 MK 482',p:'4,9',d:'bosta',n:14,nk:820,kt:660,kz:728,ac:1},ea:{ad:'Emre Ak',pl:'34 EA 118',p:'4,8',d:'restoranda',n:12,nk:580,kt:650,kz:602,ac:1},sd:{ad:'Serkan Demir',pl:'34 SD 907',p:'4,7',d:'yolda',n:11,nk:740,kt:500,kz:566,ac:1},ob:{ad:'Oğuz Bal',pl:'34 OB 233',p:'4,8',d:'yolda',n:9,nk:490,kt:420,kz:471,ac:1},ke:{ad:'Kaan Er',pl:'34 KE 640',p:'4,6',d:'bosta',n:7,nk:0,kt:0,kz:355,ac:1},hu:{ad:'Halil Us',pl:'34 HU 075',p:'4,9',d:'molada',n:6,nk:0,kt:0,kz:310,ac:1}},
kk:[['#2478','Usta Dürüm','18:41',52,'y'],['#2471','Kale Kebap','18:05',46,'y'],['#2466','Markanız Market','17:32',38,'m'],['#2460','Pizza Bahçe','16:58',61,'y']],
kmp:[['%30','İlk siparişe özel','Kod: HOSGELDIN',38900,186,1],['%50','2. dürüme','Usta Dürüm',27400,94,1],['40 TL','Market, 200 TL üstü','Tüm market',41200,143,1],['Ücretsiz teslimat','Hafta sonu','Tüm siparişler',52700,211,1],['%10','Öğrenciye özel','Taslak',0,0,0]],
gon:[['27 Aralık','Hafta sonu tüm siparişlerde ücretsiz teslimat başladı.',3480,1940,211],['24 Aralık','Market alışverişinizde 200 TL üstü sepete 40 TL indirim!',2850,1410,143],['20 Aralık',"Usta Dürüm'de 2. dürüme %50 indirim fırsatını kaçırmayın.",1620,890,94]],
kural:{ver:10,deger:10,alt:100,dogum:1,davet:1,yorum:0,damga:10,hediye:'1 mega dürüm',urun:'Bütün dürümler'},
onay:[['Toplu sipariş','Atlas Ofis, 45 kişilik öğle yemeği','12.600 TL',1],['İptal talebi','Sipariş #2476','240 TL iade',0],['Fiyat isteği','Kale Kebap, Kuzu Şiş 390 TL olsun','390 TL',0]],
basv:[['Balıkçı Sabri','Vergi levhası ve menü yüklendi','w_isletme-5'],['Taze Manav','Vergi levhası ve menü yüklendi','w_isletme-6']],isl:{},odendi:{},
msj:[],ev:null,evn:0,topla:{},paket:{},
s:[]};
for(var i in U)q.u[i]={f:U[i][1],ac:1,s:SAT[i]||0};for(i in M)q.u[i]={f:M[i][1],ac:1,s:SAT[i]||6,st:M[i][5]};
q.u.patlican.ac=0;q.u.muz.ac=0;q.u.ayran.st=12;
for(i in I)q.isl[i]={ac:I[i].ac,kom:I[i].kom,sip:I[i].sip,ciro:I[i].ciro};
q.s=[
sip(2486,'mert','Yemek','pizza',[{u:'karisikp',n:1,o:'',f:320}],320,'Kartla ödendi','yeni',{t:n-1.1*DK}),
sip(2485,'selin','Market','market',[{u:'domates',n:1,o:'1 kg',f:34},{u:'sut',n:1,o:'1 litre',f:29},{u:'ekmek',n:1,o:'500 g',f:10},{u:'yumurta',n:1,o:"15'li",f:89}],162,'Kapıda kart','yeni',{t:n-.7*DK}),
sip(2484,'ayse','Yemek','usta',[{u:'et',n:1,o:'Büyük, acılı, ekstra sos',f:300},{u:'ayran',n:2,o:'300 ml',f:25}],316,'Kartla ödendi','hazirlaniyor',{t:n-5*DK,kb:n-3.3*DK,sure:15,kod:'4827',not:'Zile basmayın, bebek uyuyor.',ben:1}),
sip(2483,'burak','Yemek','usta',[{u:'lahmacun',n:2,o:'',f:90},{u:'ayran',n:1,o:'300 ml',f:25}],205,'Kapıda nakit','hazirlaniyor',{t:n-13*DK,kb:n-11.83*DK,sure:15,not:'Bol maydanozlu'}),
sip(2480,'elif','Yemek','kale',[{u:'karisik',n:1,o:'',f:480}],480,'Kapıda kart','hazirlaniyor',{t:n-19*DK,kb:n-17*DK,sure:15,not:'Az pişmiş',kur:'ea'}),
sip(2482,'kerim','Yemek','usta',[{u:'et',n:2,o:'',f:230}],460,'Kapıda nakit','hazir',{t:n-16*DK,kb:n-15*DK,sure:15,hz:n-1*DK,goz:2}),
sip(2481,'deniz','Yemek','pizza',[{u:'karisikp',n:1,o:'',f:320}],320,'Kartla ödendi','yolda',{t:n-24*DK,kb:n-23*DK,sure:15,hz:n-10*DK,yt:n-4*DK,vr:10,kur:'ob'}),
sip(2479,'can','Yemek','usta',[{u:'adana',n:3,o:'',f:210}],630,'Kapıda kart','yolda',{t:n-29*DK,kb:n-28*DK,sure:15,hz:n-14*DK,yt:n-9*DK,vr:12,kur:'sd'}),
sip(2478,'zeynep','Yemek','usta',[{u:'adana',n:1,o:'',f:210},{u:'ayran',n:1,o:'',f:35}],245,'Kartla ödendi','teslim',{t:n-44*DK,tt:n-11*DK,kur:'mk'}),
sip(2477,'onur','Market','market',[{u:'bpeynir',n:1,o:'500 g',f:139},{u:'ekmek',n:1,o:'500 g',f:10},{u:'su',n:1,o:'5 litre',f:39}],188,'Kapıda kart','teslim',{t:n-49*DK,tt:n-16*DK,kur:'ke'})];
return q}
var S,din=[];
function oku(){try{var j=JSON.parse(localStorage.getItem(A));if(j&&j.v===3&&simdi()-j.t<90*DK)return j}catch(e){}return null}
function sakla(){S.t=simdi();try{localStorage.setItem(A,JSON.stringify(S))}catch(e){}}
S=oku();if(!S||/[?&]yeni/.test(location.search)){S=bas();sakla()}
function haber(){din.forEach(function(f){f(S)})}
function degis(f){S=oku()||S;var r=f(S);S.y++;sakla();if(K)K.postMessage({s:S});haber();return r}
function yenile(e){var j=oku()||(e&&e.data&&e.data.s);if(j&&j.y!==S.y){S=j;haber()}}
if(K)K.onmessage=yenile;addEventListener('storage',function(e){if(e.key===A)yenile()});
var tl=function(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+' TL'},say=function(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.')};
var iki=function(n){return(n<10?'0':'')+n},saat=function(t){var d=new Date(t);return iki(d.getHours())+':'+iki(d.getMinutes())};
var AY='Ocak,Şubat,Mart,Nisan,Mayıs,Haziran,Temmuz,Ağustos,Eylül,Ekim,Kasım,Aralık'.split(','),GN='Pazar,Pazartesi,Salı,Çarşamba,Perşembe,Cuma,Cumartesi'.split(',');
var tarih=function(t){var d=new Date(t||simdi());return d.getDate()+' '+AY[d.getMonth()]},gun=function(t){return GN[new Date(t||simdi()).getDay()]};
function urun(id){var q=S.u[id];if(U[id]){var a=U[id];return{id:id,ad:a[0],f:q.f,kat:a[2],isl:a[3].split(','),n:a[4],ac:q.ac,s:q.s,st:q.st,r:'i/u-'+id+'.webp',ad2:a[0]}}
if(M[id]){a=M[id];return{id:id,ad:a[0],f:q.f,kat:a[2],isl:['market'],gr:a[3],raf:a[4],alt:a[6],es:a[7]||0,mk:1,ac:q.ac&&q.st>0?1:0,s:q.s,st:q.st,r:'i/u-'+id+'.webp',n:a[3],ad2:a[0]+(a[3]==='1 kg'||a[3]==='1 litre'?' '+a[3]:'')}}
a=S.ek.filter(function(e){return e.id===id})[0];return a?{id:id,ad:a.ad,f:q.f,kat:a.kat,isl:[a.isl],n:a.n||'Yeni eklendi',gr:a.gr||'1 adet',raf:a.raf||'A1',alt:'Yeni',mk:a.isl==='market',ac:q.ac&&(a.isl!=='market'||q.st>0)?1:0,s:q.s,st:q.st,r:a.r||'i/'+(a.isl==='market'?'m_siparis-0':'kapak-durum')+'.webp',ad2:a.ad,ek:1}:null}
function urunler(f){var l=[];for(var i in U)l.push(i);for(i in M)l.push(i);S.ek.forEach(function(e){l.push(e.id)});l=l.map(urun).filter(Boolean);return f?l.filter(f):l}
function isl(i){var a=I[i],b=S.isl[i]||{};return{id:i,ad:i==='market'?S.ad+' Market':a.ad,t:a.t,p:a.p,y:a.y,sr:a.sr,tu:a.tu,et:a.et,en:a.en,sm:a.sm,adr:a.adr,r:'i/'+a.r+'.webp',b:a.b,tur:a.tur,ac:b.ac,kom:b.kom,sip:b.sip,ciro:b.ciro}}
var ozet=function(o){return o.k.map(function(k){return k.n+'x '+(urun(k.u)||{ad:k.u}).ad}).join(', ')},adet=function(o){return o.k.reduce(function(t,k){return t+k.n},0)};
function siparis(n){return S.s.filter(function(o){return o.no===+n})[0]}
function kalan(o){return o.kb+o.sure*DK-simdi()}
// kendi siparişinizde yol hızlı akar (9 dakika yaklaşık 70 saniyede), diğerleri gerçek zamanlı
function yol(o){var g=(simdi()-o.yt)*(o.ben?7.5:1),f=Math.min(1,g/(o.vr*DK));return{f:f,dk:Math.max(1,Math.ceil(o.vr*(1-f)))}}
var sayi=function(d){return S.s.filter(function(o){return o.d===d}).length},teslim=function(){return S.c.tes+sayi('teslim')};
// sepet hesabı: kampanya, kupon, puan
function hesap(){var c=S.sepet,mk=c.isl==='market',r={ara:0,n:0,kam:0,kup:0,puan:0,tes:0},dr=[];c.k.forEach(function(k){r.ara+=k.f*k.n;r.n+=k.n;var u=urun(k.u);if(u&&u.kat==='Dürümler')for(var i=0;i<k.n;i++)dr.push(k.f)});
var is=isl(c.isl);dr.sort(function(a,b){return a-b});if(c.isl==='usta'&&S.kmp[1][5])for(var i=0;i<Math.floor(dr.length/2);i++)r.kam+=Math.round(dr[i]/2);if(c.isl==='pizza'&&r.ara>=200)r.kam=40;
r.esik=mk?150:S.tustu;r.tes=c.gel?0:mk?(r.ara>=150?0:S.tucret):(is.tu||(r.ara>=S.tustu?0:S.tucret));if(is.tu&&r.ara>=S.tustu)r.tes=0;if(!is.tu&&!mk)r.tes=c.gel||r.ara>=150?0:S.tucret;if(!r.ara)r.tes=0;
if(c.kup==='HOSGELDIN'&&!mk)r.kup=Math.round((r.ara-r.kam)*.3);if(c.kup==='MARKET40'&&mk&&r.ara>=200)r.kup=40;if(c.kup==='HAFTASONU'){r.kup=r.tes}
var ka=r.ara-r.kam-r.kup+r.tes;r.puanVar=S.puan;if(c.puan&&S.puan>=S.kural.alt&&S.bolum.puan)r.puan=Math.min(Math.floor(S.puan/S.kural.deger),Math.max(0,ka));r.top=Math.max(0,ka-r.puan);r.kazan=Math.round(r.top/S.kural.ver);return r}
function olay(kime,b,m,g){S.evn++;S.ev={i:S.evn,kime:kime,b:b,m:m,g:g||''};(S.evl=S.evl||[]).unshift({i:S.evn,kime:kime,b:b,m:m,g:g||'',t:simdi()});S.evl=S.evl.slice(0,24)}
var kisa=function(a){var p=a.split(' ');return p[0]+' '+p[1].charAt(0)+'.'},hrf=function(a){return a.split(' ').map(function(x){return x.charAt(0)}).join('').slice(0,2).toUpperCase()};
var is={
ekle:function(u,n,o,f){degis(function(S){var x=urun(u),i=x.mk?'market':(x.isl.indexOf(S.gez||'usta')>-1?S.gez||'usta':x.isl[0]);if(S.sepet.isl!==i){S.sepet={isl:i,k:[],kup:'',puan:S.sepet.puan}}var v=S.sepet.k.filter(function(k){return k.u===u&&k.o===(o||'')})[0];if(v)v.n+=n||1;else S.sepet.k.push({u:u,n:n||1,o:o||'',f:f||x.f})})},
adet:function(i,d){degis(function(S){var k=S.sepet.k[i];k.n+=d;if(k.n<1)S.sepet.k.splice(i,1)})},
adetU:function(u,d){degis(function(S){var i=S.sepet.k.findIndex(function(k){return k.u===u});if(i<0)return;S.sepet.k[i].n+=d;if(S.sepet.k[i].n<1)S.sepet.k.splice(i,1)})},
sepet:function(p){degis(function(S){for(var i in p)S.sepet[i]=p[i]})},
bosalt:function(){degis(function(S){S.sepet={isl:S.sepet.isl,k:[],kup:'',puan:1}})},
ver:function(x){return degis(function(S){var h=hesap(),c=S.sepet,n=Math.max.apply(0,S.s.map(function(o){return o.no}))+1,a=S.adresler[S.adres];var o={no:n,m:'ayse',ad:'Ayşe K.',tur:c.isl==='market'?'Market':'Yemek',tes:c.gel?'Gel-al':'Paket',isl:c.isl,k:c.k,tut:h.top,ode:x.ode,not:x.not||'',d:'yeni',kay:'Uygulama',kod:String(1000+Math.floor(Math.random()*8999)),t:simdi(),ben:1,kz:h.kazan,kp:h.puan,adr:a[1],sem:a[2],tms:x.tms?1:0,zam:x.zam||''};
S.s.unshift(o);S.c.n++;if(c.gel)S.c.gel++;S.puan-=h.puan*S.kural.deger;if(h.puan)S.pg.unshift(['Puan kullanıldı','bugün',-h.puan*S.kural.deger]);c.k.forEach(function(k){var q=S.u[k.u];q.s+=k.n;if(q.st!=null)q.st=Math.max(0,q.st-k.n)});S.sepet={isl:c.isl,k:[],kup:'',puan:1};S.son=n;olay('r','Yeni sipariş, #'+n,ozet(o)+', '+tl(o.tut),'r_gelen');return n})},
telefon:function(x){return degis(function(S){var n=Math.max.apply(0,S.s.map(function(o){return o.no}))+1;var o=sip(n,'zeynep',x.mk?'Market':'Yemek',x.mk?'market':'usta',x.k,x.tut,x.ode,'hazirlaniyor',{t:simdi(),kb:simdi(),sure:15,kay:'Telefon',tes:x.tes});S.s.unshift(o);S.c.n++;S.c[x.mk?'m':'y']+=x.tut;if(x.tes==='Gel-al')S.c.gel++;olay('r','Telefon siparişi, #'+n,ozet(o),'r_hazir');return n})},
kabul:function(n,sure){degis(function(S){var o=siparis(n);if(!o||o.d!=='yeni')return;o.d='hazirlaniyor';o.kb=simdi();o.sure=(sure||15)+(S.yogun?15:0);S.c[o.tur==='Market'?'m':'y']+=o.tut;var i=S.isl[o.isl];if(i){i.sip++;i.ciro+=o.tut}if(o.ben)olay('m','Siparişiniz hazırlanıyor',isl(o.isl).ad+', yaklaşık '+o.sure+' dakika','m_takip:'+n)})},
reddet:function(n){degis(function(S){var o=siparis(n);if(!o)return;o.d='iptal';if(o.kp)S.puan+=o.kp*S.kural.deger;if(o.ben)olay('m','Siparişiniz alınamadı','Ödemeniz iade edildi, #'+n,'m_siparis')})},
hazir:function(n){degis(function(S){var o=siparis(n);if(!o||o.d!=='hazirlaniyor')return;o.d='hazir';o.hz=simdi();o.goz=1+n%4;if(o.tes==='Gel-al'){if(o.ben)olay('m','Siparişiniz hazır','Kasadan alabilirsiniz, kodunuz '+o.kod,'m_takip:'+n)}else if(!o.kur){S.teklif=n;S.tkt=simdi();olay('k','Yeni teslimat, 52 TL',isl(o.isl).ad+' → '+o.ad,'k_talep:'+n)}})},
ata:function(n,k){degis(function(S){var o=siparis(n);if(!o)return;if(o.d==='hazirlaniyor'){o.d='hazir';o.hz=simdi()}o.kur=k;S.kr[k].d='restoranda';if(S.teklif===n)S.teklif=0;if(k==='mk'){S.is=n;S.paket={};olay('k','Size bir teslimat atandı',isl(o.isl).ad+', #'+n,'k_al:'+n)}else{o.d='yolda';o.yt=simdi();o.vr=9;S.kr[k].d='yolda';if(o.ben)olay('m','Kuryeniz yolda',kisa(S.kr[k].ad)+' siparişinizi aldı','m_takip:'+n)}})},
teklifAl:function(n){degis(function(S){var o=siparis(n);S.teklif=0;if(!o||o.d!=='hazir')return;o.kur='mk';S.is=n;S.paket={};S.kr.mk.d='restoranda';if(o.ben)olay('m','Kuryeniz belli oldu','Mehmet K. siparişinizi almaya gidiyor','m_takip:'+n)})},
teklifRed:function(){degis(function(S){S.redn=S.teklif;S.teklif=0})},
al:function(n){degis(function(S){var o=siparis(n);if(!o)return;o.d='yolda';o.yt=simdi();o.vr=9;o.kur=o.kur||'mk';S.kr[o.kur].d='yolda';if(o.ben)olay('m','Kuryeniz yolda',kisa(S.kr[o.kur].ad)+' siparişinizi aldı, size geliyor','m_takip:'+n)})},
teslim:function(n){degis(function(S){var o=siparis(n);if(!o||o.d==='teslim')return;o.d='teslim';o.tt=simdi();var k=S.kr[o.kur];if(k){k.d='bosta';k.n++;k.kz+=52;if(o.ode==='Kapıda nakit')k.nk+=o.tut;if(o.ode==='Kapıda kart')k.kt+=o.tut}if(o.kur==='mk'){S.kk.unshift(['#'+n,isl(o.isl).ad,saat(simdi()),52,o.tur==='Market'?'m':'y']);S.is=0}
if(o.ben){var kz=o.kz||Math.round(o.tut/10);o.kz=kz;S.puan+=kz;S.pg.unshift([isl(o.isl).ad,'bugün',kz]);o.k.forEach(function(x){var u=urun(x.u);if(u&&u.kat==='Dürümler')S.damga=S.damga+x.n});if(S.damga>=S.kural.damga){S.damga-=S.kural.damga;S.kup.push(['MEGA','Hediye',S.kural.hediye+' bedava','Bütün dürümlerde'])}olay('m','Afiyet olsun','Siparişiniz teslim edildi, +'+kz+' puan','m_tamam:'+n)}olay2(o)})},
urun:function(id,p){degis(function(S){for(var i in p)S.u[id][i]=p[i]})},
yeni:function(x){return degis(function(S){var id='y'+simdi().toString(36);S.ek.push({id:id,ad:x.ad,kat:x.kat,isl:x.isl,n:x.n,gr:x.gr,r:x.r});S.u[id]={f:x.f,ac:1,s:0,st:x.isl==='market'?20:undefined};return id})},
kasa:function(k){degis(function(S){var a=S.kr[k];S.kasa=(S.kasa||0)+a.nk+a.kt;a.nk=0;a.kt=0;if(k==='mk')olay('k','Kasa teslim alındı','Üzerinizdeki para kapatıldı','k_kazanc')})},
bildir:function(x){degis(function(S){S.gon.unshift([tarih(),x.m,x.n,0,0]);S.gon=S.gon.slice(0,6);if(x.kmp){S.kmp.splice(S.kmp.length-1,0,x.kmp);S.kup.unshift(['OZLEDIK',x.kmp[0],'En az '+x.en+' TL sepette','Bu akşama özel'])}olay('m',x.b,x.m,'m_puan')})},
sifirla:function(){S=bas();S.y=simdi()%1e6;sakla();if(K)K.postMessage({s:S});haber()}
};
function olay2(o){if(!o.ben)olay('p','Teslim edildi, #'+o.no,o.ad+', '+tl(o.tut),'p_siparis')}
// renk: --ana ve koyusu
function rgb(h){h=h.replace('#','');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]}
function boya(){var r=rgb(S.renk),k=r.map(function(x){return Math.round(x*.78)}),d=document.documentElement.style;d.setProperty('--ana',r.join(' '));d.setProperty('--anak',k.join(' '))}
window.D={get S(){return S},U:U,M:M,I:I,KAT:KAT,MUS:MUS,DK:DK,simdi:simdi,degis:degis,dinle:function(f){din.push(f)},tl:tl,say:say,saat:saat,tarih:tarih,gun:gun,iki:iki,urun:urun,urunler:urunler,isl:isl,ozet:ozet,adet:adet,siparis:siparis,kalan:kalan,yol:yol,sayi:sayi,teslim:teslim,hesap:hesap,olay:olay,kisa:kisa,hrf:hrf,is:is,boya:boya};
boya();din.push(boya);
})();
