/* panel ile ortak kayıt (veri.js + cekirdek.js), kur.py üretir */
window.ORTAK=(()=>{'use strict';
/* tek veri kaynağı: telefon uygulamasıyla aynı siparişler, müşteriler, ürünler */
const DURUM=['Onay bekliyor','Hazırlanıyor','Yolda','Teslim edildi','İptal edildi'];
const PR=[
['u1','Süper Çamaşır Suyu 5L','TR-582','Temizlik',280,245,420,50,'koli','s-b-urunler-1'],
['u2','Kristal Şeker 50 kg','TR-104','Gıda',1450,1320,160,40,'çuval','s-b-urunler-2'],
['u3','Palet Streç Film 23µ','TR-319','Ambalaj',760,680,34,60,'koli','s-b-urunler-3'],
['u4','Ultra Havlu Kağıt 3 Kat','TR-445','Temizlik',350,310,510,80,'koli','s-b-urunler-4'],
['u5','Ayçiçek Yağı 18L Teneke','TR-208','Gıda',1280,1150,96,30,'teneke','s-p-urunler-4'],
['u6','Karton Koli 60x40x40','TR-771','Ambalaj',430,385,22,40,'paket','s-b-urunler-7'],
['u7','Sıvı Sabun 5L','TR-590','Temizlik',220,190,240,40,'koli','s-b-urunler-6'],
['u8','Zeytin Yağı 18L Teneke','TR-214','Gıda',3400,3150,18,25,'teneke','s-b-urunler-5'],
['u9','Oluklu Koli 40x30x30','TR-765','Ambalaj',310,275,340,60,'paket','s-p-urunler-5'],
['u10','Endüstriyel Streç Film','TR-322','Ambalaj',720,640,12,40,'koli','s-p-urunler-2'],
['u11','Pirinç 25 kg','TR-131','Gıda',1080,960,130,140,'çuval','s-s-siparis-1'],
['u12','Tuvalet Kağıdı 32\'li','TR-448','Temizlik',395,350,15,50,'koli','s-p-urunler-3']
].map(a=>({id:a[0],n:a[1],sku:a[2],kat:a[3],l:a[4],p:a[5],st:a[6],min:a[7],b:a[8],g:'../img/'+a[9]+'.webp',on:1}));
const MU=[
['c1','Yıldız Market','Bursa, Nilüfer','Elif Kaya',48300,120000,'Bugün',12],
['c2','Örnek Gıda Toptan','Bursa, Yıldırım','Elif Kaya',86400,100000,'Bugün',5],
['c3','Marmara Dağıtım A.Ş.','Bursa, Osmangazi','Can Yılmaz',130000,200000,'Bugün',0],
['c4','Kardeşler Market','Bursa, Nilüfer','Selin Öztürk',19200,75000,'Bugün',0],
['c5','Ege Toptan','Bursa, Mudanya','Burak Koç',114000,150000,'Bugün',18],
['c6','Güven Market','Bursa, Osmangazi','Elif Kaya',32750,90000,'Bugün',0],
['c7','Bereket Süpermarket','Bursa, Nilüfer','Elif Kaya',34250,80000,'Dün',9],
['c8','Aydın Hal Pazarı','Bursa, Kestel','Elif Kaya',8600,40000,'Dün',0],
['c9','Çamlıca Şarküteri','Bursa, Gemlik','Burak Koç',5400,35000,'2 gün önce',0],
['c10','İç Anadolu Lojistik','Eskişehir','Can Yılmaz',72800,250000,'Dün',0],
['c11','Akdeniz Gıda Ticaret','Antalya','Selin Öztürk',61500,180000,'3 gün önce',0],
['c12','Trakya Tedarik','Tekirdağ','Selin Öztürk',27900,100000,'Dün',0]
].map(a=>({id:a[0],n:a[1],il:a[2],rep:a[3],b:a[4],l:a[5],son:a[6],g:a[7],h:null}));
const EK=[
['e1','Ahmet Yılmaz','Depo sorumlusu','Depo','ahmet','Sipariş SP-98241 paketleniyor',7,12,'Çalışıyor','08:02'],
['e2','Elif Kaya','Saha satış','Saha','elif','Nilüfer müşteri ziyareti',9,10,'Sahada','08:15'],
['e3','Mehmet Kaya','Üretim operatörü','Üretim','mehmet','Hat 2 paletleme',5,8,'Çalışıyor','07:58'],
['e4','Can Yılmaz','Dağıtım şoförü','Saha','','Marmara Dağıtım rotasında',6,8,'Sahada','07:31'],
['e5','Selin Öztürk','Muhasebe ve ofis','Ofis','selin','E-fatura mutabakatı',8,10,'Çalışıyor','09:00'],
['e6','Burak Koç','Kalite kontrol','Üretim','burak','Parti PK-409 numune testi',4,9,'Çalışıyor','08:10'],
['e7','Cemal Usta','Üretim ustası','Üretim','cemal','Kavurma hattı 1',6,7,'Çalışıyor','07:45'],
['e8','Emre Şahin','Depo personeli','Depo','','',0,0,'İzinli','']
].map(a=>({id:a[0],n:a[1],r:a[2],bl:a[3],f:'',is:a[5],t:a[6],m:a[7],d:a[8],gr:a[9],
 y:{Depo:[1,1,1,0,0],Saha:[1,0,1,1,0],'Üretim':[0,1,1,0,0],Ofis:[1,1,1,1,1]}[a[3]],gv:[]}));
const TP={yn:['Evet / Hayır','check_box'],num:['Sayı','123'],sec:['Çoktan seçim','checklist'],bar:['Barkod / metin','barcode_scanner'],foto:['Fotoğraf','photo_camera'],isi:['Sıcaklık','thermostat'],imza:['İmza','draw'],metin:['Metin','notes'],konum:['Konum','location_on'],tarih:['Tarih ve saat','calendar_month']};
const q=(l,t,z=1,x={})=>Object.assign({l,t,z,ip:''},x);
const FM=[
{id:'mk',n:'Mal Kabul ve Kalite Girişi',v:'3.2',ik:'inventory_2',kat:'Gıda ve toptan',d:'Yayında',kim:['Depo','Kalite'],kisi:['Ahmet Yılmaz','Burak Koç'],ne:0,nz:'Her irsaliyeli girişte',s:412,tr:[4,5,3.6,5.2,5,6.6,7],y:'Ahmet Y.',son:'2 saat önce',bl:[
 ['Araç ve belge kontrolü',[q('İrsaliye no ve tedarikçi','bar'),q('Araç plakası ve kasa mührü','sec',1,{o:['Uygun','Mühür yok','Hasarlı']}),q('Araç sıcaklığı','isi',0,{br:'°C',mn:0,mx:25,kr:30}),q('İrsaliye ve kantar fişi','foto')]],
 ['Muayene ve ölçümler',[q('Palet dış kondisyonu','yn',0),q('Kabul miktarı','num',1,{br:'kg'}),q('Nem oranı','num',1,{br:'%',mn:0,mx:7,kr:8.5,ip:'Sensörle çuvallardan 3 ölçüm alıp ortalamasını yazın.'}),q('Ambalaj durumu','sec',0,{o:['Temiz','Hafif tozlu','Yırtık']}),q('Son kullanma ve parti kodu uyumlu','yn',0)]],
 ['Fotoğraf, numune ve imza',[q('Palet ve ürün fotoğrafı','foto'),q('Numune barkodu','bar',0),q('Depo yetkilisi imzası','imza')]]],
 kr:[['Hasarlı ambalaj','Ambalaj durumu','=','Yırtık',['Fotoğraf zorunlu olsun','Tedarikçiye e-posta gitsin','Depo şefine bildirim gitsin'],9,1],['Eksik teslimat','Kabul miktarı','<','İrsaliye','Satın almaya görev açılsın|İrsaliye düzeltme istensin'.split('|'),6,1],['Kritik nem sınırı','Nem oranı','>','7',['Parti karantinaya alınsın','Kaliteye bildirim gitsin','Numune görevi açılsın'],4,1],['Hızlı kabul','Bütün sorular','=','Uygun',['Form kendiliğinden onaylansın','Stok girişi yapılsın'],142,1]]},
{id:'ay',n:'Araç Yükleme Kontrolü',v:'2.1',ik:'local_shipping',kat:'Lojistik',d:'Yayında',kim:['Depo','Şoför'],kisi:['Can Yılmaz'],ne:1,nz:'Her sefer çıkışında',s:348,tr:[4,4.4,3.8,5.4,5.1,6.4,5.8],y:'Can Y.',son:'Dün 17:40',bl:[['Araç',[q('Araç plakası','bar'),q('Kasa temiz ve kuru','yn'),q('Mühür takıldı','yn'),q('Kasa fotoğrafı','foto')]],['Teslim',[q('Yüklenen koli','num',1,{br:'koli'}),q('Şoför imzası','imza')]]],kr:[]},
{id:'mt',n:'Müşteri Teslim ve Tahsilat',v:'4.0',ik:'signature',kat:'Dağıtım',d:'Yayında',kim:['Saha','Şoför'],kisi:['Elif Kaya','Can Yılmaz'],ne:3,nz:'Müşteri adresinde',s:512,tr:[3.4,4.2,4.7,5.6,5.9,6.3,6.8],y:'Elif K.',son:'1 gün önce',bl:[['Teslimat',[q('Teslim edilen koli','num',1,{br:'koli'}),q('Hasarlı ürün var mı','yn',0),q('Teslim konumu','konum')]],['Tahsilat',[q('Alınan ödeme','num',0,{br:'TL'}),q('Müşteri imzası','imza')]]],kr:[]},
{id:'hj',n:'Günlük Depo ve Hijyen Denetimi',v:'1.8',ik:'sanitizer',kat:'Gıda güvenliği',d:'Yayında',kim:['Üretim'],kisi:['Cemal Usta'],ne:1,nz:'Her sabah 08:00',s:56,tr:[5,5,5,5,5,5,5],y:'Burak K.',son:'3 gün önce',bl:[['Kontrol',[q('Zemin ve raflar temiz','yn'),q('Soğuk oda sıcaklığı','isi',1,{br:'°C',mn:0,mx:4,kr:7}),q('Haşere kontrolü yapıldı','yn'),q('Fotoğraf','foto',0)]]],kr:[]},
{id:'uk',n:'Üretim Parti Kaydı',v:'2.4',ik:'factory',kat:'Üretim',d:'Yayında',kim:['Üretim'],kisi:['Mehmet Kaya','Cemal Usta'],ne:0,nz:'Parti bitince',s:184,tr:[3.4,4.4,4,5.8,5.4,6.4,6.9],y:'Cemal U.',son:'4 gün önce',bl:[['Parti',[q('Parti no','bar'),q('Giren miktar','num',1,{br:'kg'}),q('Çıkan miktar','num',1,{br:'kg'}),q('Fire','num',1,{br:'%',mn:0,mx:3,kr:5}),q('Usta imzası','imza')]]],kr:[]},
{id:'ar',n:'Ekipman Arıza Bildirimi',v:'1.3',ik:'construction',kat:'Genel',d:'Yayında',kim:['Herkes'],kisi:[],ne:2,nz:'Arıza olunca',s:19,tr:[5.6,4.4,6,3.4,4.6,4.4,6.2],y:'Mehmet K.',son:'5 gün önce',bl:[['Arıza',[q('Makine','sec',1,{o:['Forklift','Paketleme hattı','Kantar','Diğer']}),q('Ne oldu','metin'),q('Fotoğraf','foto')]]],kr:[]},
{id:'sy',n:'Raf ve Stok Sayımı',v:'3.0',ik:'shelves',kat:'Depo',d:'Yayında',kim:['Depo'],kisi:['Ahmet Yılmaz'],ne:1,nz:'Haftalık ve ay sonu',s:42,tr:[4,4,3.6,5.6,5.8,5,6.6],y:'Murat K.',son:'6 gün önce',bl:[['Sayım',[q('Raf barkodu','bar'),q('Sayılan miktar','num',1,{br:'koli'}),q('Not','metin',0)]]],kr:[]},
{id:'zy',n:'Müşteri Ziyaret Formu',v:'1.1',ik:'storefront',kat:'Saha',d:'Taslak',kim:['Saha'],kisi:['Elif Kaya'],ne:2,nz:'Her ziyarette',s:0,tr:[1,1,1,1,1,1,1],y:'Elif K.',son:'1 hafta önce',bl:[['Ziyaret',[q('Görüşülen kişi','metin'),q('Raf fotoğrafı','foto'),q('Sipariş verildi mi','yn')]]],kr:[]},
{id:'ia',n:'Hasar ve İade',v:'2.0',ik:'assignment_return',kat:'Dağıtım',d:'Yayında',kim:['Saha','Depo'],kisi:['Can Yılmaz'],ne:2,nz:'İade gelince',s:73,tr:[3.6,4.4,4.6,5.6,4.6,5.6,6],y:'Can Y.',son:'1 hafta önce',bl:[['İade',[q('Ürün barkodu','bar'),q('Hasarlı miktar','num',1,{br:'koli'}),q('Hasar fotoğrafı','foto'),q('Müşteri imzası','imza')]]],kr:[]}
];
const SB=[['HACCP Kontrol Noktası','Gıda','thermostat',['Ürün sıcaklığı','Cihaz temizliği','Sorumlu imzası']],['Forklift Günlük Kontrol','Depo','forklift',['Fren çalışıyor','Çatal hasarsız','Akü seviyesi']],['Şantiye Malzeme Teslimi','Yapı','construction',['Malzeme cinsi','Teslim miktarı','Teslim fotoğrafı']],['Tekstil Koli Çıkışı','Tekstil','checkroom',['Model ve renk','Beden dağılımı','Koli barkodu']],['Araç Bakım Kaydı','Lojistik','car_repair',['Kilometre','Yapılan işlem','Fatura fotoğrafı']],['Personel İş Başı','Genel','badge',['Koruyucu ekipman','Vardiya','İmza']]];
const AS=[['Mal kabul','inventory','Depo sorumlusu','mk'],['Kalite kontrol','verified_user','Kalite ekibi','hj'],['Üretim','factory','Üretim ekibi','uk'],['Paketleme ve stok','package_2','Depo ekibi','sy'],['Yükleme','local_shipping','Şoför','ay'],['Teslimat','where_to_vote','Saha ekibi','mt']];
/*KLM*/const KLM={98205:[['u1',28],['u3',19],['u10',7]],98206:[['u3',10],['u6',10],['u4',7],['u12',3]],98207:[['u4',13],['u3',9],['u10',2]],98208:[['u4',14],['u9',14],['u3',13],['u10',3]],98209:[['u4',53],['u1',17],['u2',11],['u11',3]],98210:[['u6',13],['u1',6],['u2',2]],98211:[['u9',21],['u12',17],['u10',9],['u5',7],['u7',2]],98212:[['u4',29],['u3',29],['u12',9],['u9',3]],98213:[['u1',34],['u7',27],['u8',5]],98214:[['u7',19],['u11',10],['u12',9]],98215:[['u10',16],['u4',9],['u7',6],['u1',3]],98216:[['u1',6],['u7',4],['u2',3],['u9',2],['u4',1]],98217:[['u3',19],['u4',18],['u6',14]],98218:[['u12',13],['u7',12],['u10',4],['u2',3]],98219:[['u7',9],['u10',9],['u4',7],['u2',1]],98220:[['u6',31],['u10',10]],98221:[['u12',56],['u10',12],['u11',9],['u6',4]],98222:[['u6',14],['u5',2],['u10',1],['u4',1]],98223:[['u3',26],['u7',24],['u9',5],['u10',3]],98224:[['u1',47],['u9',12],['u3',5],['u8',4],['u12',4]],98225:[['u1',39],['u12',13],['u2',11]],98226:[['u1',16],['u10',15],['u6',3],['u2',1]],98227:[['u7',10],['u10',9],['u9',5],['u3',5],['u11',2]],98228:[['u1',9],['u6',8],['u2',1]],98229:[['u7',20],['u4',12],['u1',11],['u2',10]],98230:[['u3',15],['u7',14]],98231:[['u12',15],['u1',5],['u2',3]],98232:[['u4',32],['u2',6]],98233:[['u9',14],['u3',13],['u7',10],['u2',3],['u5',1]],98234:[['u12',48],['u11',10]],98235:[['u7',14],['u2',5],['u12',4],['u3',2],['u6',1]],98236:[['u1',12],['u6',9],['u2',3]],98237:[['u4',25],['u12',20],['u1',18],['u11',12],['u2',3]],98238:[['u3',7],['u1',3],['u2',2]],98239:[['u7',71],['u11',40],['u10',29]],98240:[['u9',28],['u6',13],['u1',12],['u2',9]],98241:[['u6',26],['u3',8]]};/*KLMSON*/
const kurSip=()=>{const L=[
 ['SP-98241','c1',34,18450,1,'14:20','Bayi uygulaması',8],['SP-98240','c2',62,32800,2,'13:50','Saha satış',14],['SP-98239','c3',140,84500,0,'12:30','Bayi uygulaması',22],['SP-98238','c4',12,9750,3,'11:20','Telefon',4],['SP-98237','c5',78,41200,1,'10:45','Saha satış',16],['SP-98236','c6',24,12300,2,'09:30','Bayi uygulaması',6],['SP-98235','c7',26,14800,3,'09:12','Saha satış',5],['SP-98234','c10',58,31500,1,'08:56','Bayi uygulaması',9],['SP-98233','c12',41,23450,2,'08:40','Bayi uygulaması',7]];
 const D=[1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,0,0,0],M=['c2','c11','c1','c8','c5','c10','c9','c12','c6','c3','c4','c7'],T=[21300,16900,9800,27650,38200,12450,18700,44100,7650,29900,15200,33800];
 D.forEach((d,i)=>L.push(['SP-'+(98232-i),M[i%12],Math.max(4,Math.round((T[(i*5)%12]+i*50)/560)+i%5),T[(i*5)%12]+i*50,d,(i<14?'Dün ':'22 Ekim ')+String(17-i%9).padStart(2,'0')+':'+String((i*17)%60).padStart(2,'0'),['Bayi uygulaması','Saha satış','Telefon'][i%3],3+i%7]));
 return L.map((a,i)=>({no:a[0],c:a[1],ko:a[2],t:a[3],d:a[4],z:a[5],kn:a[6],kl:(KLM[a[0].slice(3)]||[]).length||a[7],bg:i<9?1:0,it:(KLM[a[0].slice(3)]||[]).map(([u,q])=>[u,q,PR.find(p=>p.id===u).p]),nt:''}))};
const kalem=o=>{if(o.it&&o.it.length)return o.it;/* kalemler sipariş tutarına birebir denk gelir: son satırda koli iskontosu */
 const a=o.t/1.2;let k=0;const I=[];const s=+o.no.replace(/\D/g,'')%PR.length||0,n=Math.min(o.kl,4);for(let i=0;i<n;i++){const p=PR[(s+i*5)%PR.length],h=a*(i===n-1?1:[.42,.3,.2][i]),r=(i===n-1?a-k:h),m=Math.max(1,(i===n-1?Math.ceil:Math.floor)(r/p.p));I.push([p.id,m,p.p]);k+=m*p.p}return I};
const KY=[
['LOT-2611-07','mk','Ahmet Yılmaz','Bugün 13:18',2,'Nem %8,4, sınır %7',[['Tedarikçi','Ege Lojistik A.Ş.'],['İrsaliye no','IRS-9021'],['Kabul miktarı','1.450 kg'],['Araç sıcaklığı','4 °C'],['Nem oranı','%8,4',1],['Ambalaj durumu','Temiz'],['Etiket okunaklı','Hayır',1]]],
['LOT-2611-06','ay','Can Yılmaz','Bugün 12:45',0,'',[['Araç plakası','16 NV 440'],['Kasa temiz','Evet'],['Mühür takıldı','Evet'],['Yüklenen koli','62 koli']]],
['LOT-2611-05','mt','Elif Kaya','Bugün 12:40',0,'',[['Müşteri','Kardeşler Market'],['Teslim edilen','26 koli'],['Tahsilat','11.000 TL'],['Müşteri imzası','Alındı']]],
['LOT-2611-04','hj','Cemal Usta','Bugün 11:30',0,'',[['Zemin ve raflar','Temiz'],['Soğuk oda','3 °C'],['Haşere kontrolü','Yapıldı']]],
['LOT-2611-03','ia','Mehmet Kaya','Bugün 10:20',1,'4 koli hasarlı',[['Ürün','Palet Streç Film 23µ'],['Hasarlı miktar','4 koli',1],['Yer','Koridor A3']]],
['LOT-2611-02','uk','Mehmet Kaya','Bugün 09:55',0,'',[['Parti no','PK-409'],['Giren','1.240 kg'],['Çıkan','1.202 kg'],['Fire','%3,1',1]]],
['LOT-2611-01','sy','Ahmet Yılmaz','Dün',0,'',[['Raf','B-12'],['Sayılan','420 koli']]],
['LOT-2610-98','mk','Ahmet Yılmaz','Dün',0,'',[['Tedarikçi','Anadolu Bakliyat'],['Kabul miktarı','2.100 kg'],['Nem oranı','%5,2']]],
['LOT-2610-97','ay','Can Yılmaz','Dün',0,'',[['Araç plakası','16 NV 128'],['Yüklenen koli','118 koli']]]
].map(a=>({no:a[0],f:a[1],k:a[2],z:a[3],s:a[4],u:a[5],c:a[6],d:a[4]?0:1}));
const TH=[['Örnek Gıda Toptan',32400,'Havale','13:10','Selin Öztürk'],['Kardeşler Market',11000,'Nakit','12:15','Elif Kaya'],['Ege Toptan',20000,'Çek','11:30','Burak Koç'],['Bereket Süpermarket',19000,'Kart','10:05','Selin Öztürk'],['Yıldız Market',10000,'Nakit','09:40','Elif Kaya']];
const TOHUM=()=>JSON.parse(JSON.stringify({v:8,gir:0,firma:'Firmanız',alt:'Yönetim Paneli',renk:'#1d4ed8',tel:'0224 000 00 00',sube:0,tahs:92400,th:TH,pr:PR,mu:MU,ek:EK,fm:FM,as:AS,ky:KY,sip:kurSip(),
 ony:[['a1','limit','Cari limit aşımı','Marmara Dağıtım A.Ş.','SP-98239 · 84.500 TL · limiti 14.500 TL aşıyor','SP-98239'],['a2','izin','İzin talebi','Ahmet Yılmaz','3 gün yıllık izin, 26-28 Ekim'],['a3','fiyat','Ek iskonto isteği','Palet Streç Film 23µ','Marmara bölgesi için %8 ek iskonto','u3'],['a4','iade','Hasarlı iade','Ege Toptan','4 koli hasarlı ürün, 14.200 TL','c5']],
 bil:[['shopping_cart','Örnek Gıda Toptan sipariş verdi','62 koli, 32.800 TL','13:50','siparis/SP-98240',1],['fact_check','Nem sınırı aşıldı: LOT-2611-07','Ahmet Yılmaz, mal kabul formu','13:18','formlar/kayit/LOT-2611-07',1],['payments','Elif Kaya tahsilat girdi','Kardeşler Market, 11.000 TL','12:15','bayi/c4',1],['warning','6 ürün kritik stokta','Streç film, karton koli ve 4 ürün','09:00','urun',0]],
 mod:{bayi:1,saha:1,form:1,depo:1,odeme:1,kampanya:0,uretim:1,efatura:0,ihracat:0},gor:0}));
/* telefon ile panelin ortak kaydı: ikisi de buradan okur, buraya yazar, biri değiştirince öbürü hemen görür */
const SUR=8,AN='firma_panel_v8',HAT='firma_hat';
const oku=(k,b)=>{try{return JSON.parse(localStorage.getItem(k))||b}catch(e){return b}},yaz=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let S=oku(AN,null);if(!S||S.v!==SUR)S=TOHUM();
const nf=n=>Math.round(n).toLocaleString('tr-TR'),tl=n=>nf(n)+' TL',low=s=>String(s).toLocaleLowerCase('tr');
const bul=(L,i)=>L.find(x=>x.id===i),ESK=k=>(S.esk=S.esk||{pr:[],mu:[],ek:[]})[k],/* silinenler: eski siparişlerde adı ve fotoğrafı görünmeye devam eder */C=i=>bul(S.mu,i)||bul(ESK('mu'),i),P=i=>bul(S.pr,i)||bul(ESK('pr'),i),F=i=>bul(S.fm,i),O=n=>S.sip.find(o=>o.no===n),K=n=>S.ek.find(e=>e.n===n);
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
const sipKarar=(o,ev)=>{if(o&&!o.d){o.d=ev?1:4;if(ev)C(o.c).b+=o.t;else stokGeri(o)}S.ony=S.ony.filter(a=>!o||a[5]!==o.no)};
const onyKarar=(a,ev)=>{const o=O(a[5]);if(o)sipKarar(o,ev);S.ony=S.ony.filter(x=>x[0]!==a[0]);if(ev&&a[1]==='fiyat'){const p=P(a[5]);p.p=Math.round(p.p*.92)}if(ev&&a[1]==='iade'){const m=C(a[5]);m.b=Math.max(0,m.b-14200)}return `${a[3]}: ${low(a[2])} ${ev?'onaylandı':'reddedildi'}`};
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

return{get S(){return S},AN,HAT,DURUM,TP,oku,nf,tl,low,bul,C,P,F,O,K,bas,saat,ciro,kalem,musteri,kayit,tazele,hat,bildir,sipAc,sipKarar,onyKarar,tahAl,isle,tel,kats,urunEkle,urunSil,bayiSil,persSil,persAd,saha,kucult,BOSF,sipIptal}})();
