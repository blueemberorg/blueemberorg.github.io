/* panel ile ortak kayıt (panel/veri2, veri, cekirdek, cekirdek2) */
window.ORTAK=(()=>{'use strict';
/* sektör bölümlerinin örnek verisi: üretim, tekstil, servis, proje, dağıtım, kampanya, mesaj */
const ASM=[['Mal kabul','inventory'],['Kalite kontrol','verified_user'],['Eleme ve boylama','filter_alt'],['Kavurma','local_fire_department'],['Paketleme','package_2'],['Sevkiyat ve depo','local_shipping']];
const SVD=['Bekliyor','Yolda','İşlemde','Tamamlandı'],SKD=['Yükleniyor','Yolda','Teslim yerinde','Teslim edildi'],TKD=['Taslak','Gönderildi','Onaylandı','Reddedildi'],BDN=['S','M','L','XL'];
const TOHUM2=()=>{const g=n=>`../img/m-${n}.webp`;return {
pt:[
 {no:'P-2611-14',u:'Antep Fıstığı',rc:'Kavrulmuş duble, tuzlu',g:g('fistik'),br:1240,net:1160,fire:3.1,a:3,bas:'24 Eki 08:30',hed:'Bugün 17:00',hat:'Fırın 2',us:'Cemal Usta',isi:165,sure:45,gec:27,lg:['1.240 kg, nem %5,1, İRS-8821, 08:45','Nem %4,2, aflatoksin uygun, 09:20','38,4 kg fire, 1. sınıf duble, 10:05','Fırın 2, bantlı sürekli kavurma','500 g vakumlu paket, 10 kg koli','Nilüfer dağıtım merkezi'],dg:[],gc:0},
 {no:'P-2611-13',u:'Çiğ Badem İçi',rc:'Yıkanmış, kalibre 25/27',g:g('paket'),br:820,net:780,fire:2.2,a:4,bas:'24 Eki 07:40',hed:'Bugün 15:30',hat:'Hat 3',us:'Mehmet Kaya',isi:0,sure:60,gec:40,lg:['820 kg, nem %4,8, İRS-8817, 07:50','Nem %4,5, uygun, 08:30','18 kg fire, 09:15','Kavurma yok, geçildi','250 g doypack, Hat 3','Merkez depo'],dg:[],gc:0},
 {no:'P-2611-15',u:'Ay Çekirdeği',rc:'Kavrulmuş, az tuzlu',g:g('fistik'),br:1500,net:1410,fire:0,a:0,bas:'25 Eki 08:00',hed:'25 Eki 16:00',hat:'Fırın 1',us:'Cemal Usta',isi:150,sure:35,gec:0,lg:['Tedarikçi bekleniyor','','','','',''],dg:[],gc:0},
 {no:'P-2611-12',u:'Antep Fıstığı 500 g',rc:'Kavrulmuş duble, vakumlu',g:g('paket'),br:252,net:240,fire:3.1,a:6,bas:'23 Eki 08:45',hed:'23 Eki 16:00',hat:'Fırın 2',us:'Cemal Usta',isi:165,sure:45,gec:45,lg:['Gaziantep Tarım Kooperatifi, İRS-8790','Nem %4,2, aflatoksin tespit edilmedi','7,8 kg fire, 112 adet/100 g','165 °C, 45 dakika','480 paket, Hat 3','6 noktaya dağıtıldı'],dg:[['c3',140,1],['c5',120,1],['c2',70,0],['c1',60,1],['',60,1],['c4',30,1]],gc:0,ted:'Gaziantep Tarım Kooperatifi',skt:'Kasım 2027'},
 {no:'P-2611-11',u:'Fındık İçi',rc:'Kavrulmuş, bütün',g:g('paket'),br:610,net:586,fire:2.4,a:6,bas:'22 Eki 09:00',hed:'22 Eki 17:00',hat:'Fırın 1',us:'Mehmet Kaya',isi:140,sure:40,gec:40,lg:['Giresun Fındık Birliği, İRS-8771','Nem %4,0, uygun','14,6 kg fire','140 °C, 40 dakika','1.170 paket, Hat 2','4 noktaya dağıtıldı'],dg:[['c6',320,1],['c10',450,1],['c12',240,1],['',160,1]],gc:0,ted:'Giresun Fındık Birliği',skt:'Ekim 2027'}],
vr:[
 {id:'v1',n:'Oversize Kapüşonlu Sweat',k:'SW-4021',km:'%100 pamuk, 3 iplik şardonlu',f:385,rf:'D-14',g:g('sweat'),se:[1,2,2,1],rn:[['Siyah','#111827',[142,284,268,136],g('siyah')],['Kum beji','#d9c09a',[84,168,160,80],g('bej')],['Haki','#5f6b2f',[38,14,72,36],g('haki')],['Lacivert','#1b2b52',[96,190,188,92],g('lacivert')]]},
 {id:'v2',n:'Yarım Fermuarlı Sweat',k:'SW-4018',km:'320 gr şardonlu',f:420,rf:'C-08',g:g('haki'),se:[1,2,2,1],rn:[['Haki','#5f6b2f',[190,372,360,184],g('haki')],['Siyah','#111827',[210,400,410,206],g('siyah')],['Kum beji','#d9c09a',[120,236,230,118],g('bej')]]},
 {id:'v3',n:'Basic Bisiklet Yaka Sweat',k:'SW-4030',km:'300 gr penye',f:360,rf:'B-02',g:g('bej'),se:[1,2,2,1],rn:[['Kum beji','#d9c09a',[310,610,602,300],g('bej')],['Lacivert','#1b2b52',[105,18,196,98],g('lacivert')]]}],
irs:[
 {no:'IRS-98412',c:'c3',z:'Bugün 08:52',ar:'34 NV 128',kl:[['Süper Çamaşır Suyu 5L','40 koli'],['Karton Koli 60x40x40','60 paket']],e:1,d:1},
 {no:'IRS-98411',c:'c2',z:'Bugün 08:20',ar:'16 FR 402',kl:[['Ultra Havlu Kağıt 3 Kat','62 koli']],e:1,d:1},
 {no:'IRS-98410',c:'c6',z:'Dün 16:40',ar:'34 NV 128',kl:[['Oversize Kapüşonlu Sweat, Siyah','3 seri']],e:1,d:1},
 {no:'IRS-98409',c:'c10',z:'Dün 15:10',ar:'41 KT 077',kl:[['Sıvı Sabun 5L','58 koli']],e:0,d:0}],
cek:[{id:'k1',no:'ÇEK-4401',c:'c5',b:'Akbank',t:20000,v:'15 Kasım',d:0,tr:'Çek'},{id:'k2',no:'ÇEK-4388',c:'c3',b:'Garanti',t:145000,v:'27 Ekim',d:0,tr:'Çek'},{id:'k3',no:'SNT-0211',c:'c10',b:'',t:60000,v:'30 Kasım',d:0,tr:'Senet'},{id:'k4',no:'ÇEK-4350',c:'c12',b:'İş Bankası',t:38500,v:'20 Ekim',d:1,tr:'Çek'}],
hr:[['Bugün 13:18','u7',120,'Mal kabul, İRS-9021','Ahmet Yılmaz'],['Bugün 11:40','u4',-62,'Sevkiyat, SP-98240','Ahmet Yılmaz'],['Bugün 10:20','u3',-4,'Hasarlı ürün','Mehmet Kaya'],['Dün 17:05','u5',40,'Mal kabul, İRS-9014','Ahmet Yılmaz'],['Dün 15:30','u6',-31,'Sevkiyat, SP-98220','Emre Şahin']],
sy:[{id:'s1',rf:'A3-04',u:'u1',si:420,sa:416,k:'Ahmet Yılmaz',z:'Bugün 09:15',d:0},{id:'s2',rf:'B-12',u:'u9',si:340,sa:340,k:'Ahmet Yılmaz',z:'Dün 16:20',d:1},{id:'s3',rf:'C-01',u:'u11',si:134,sa:130,k:'Emre Şahin',z:'Dün 15:45',d:1}],
tk:[
 {no:'TKF-2026-88',c:'c10',pj:'Merkez şantiye, B blok',il:'Barbaros Mah. Çiğdem Sok. 14',z:'Bugün 09:10',kl:[['Portland Çimento 42,5 R','50 kg torba',160,165,'torba',g('cimento')],['Nervürlü İnşaat Demiri 14 mm','12 metre',6.5,22800,'ton',g('demir')],['Porselen Yer Seramiği 60x120','Gri mermer doku',363,480,'m²',g('seramik')],['Silikonlu Dış Cephe Boyası','15 litre kova',20,1450,'kova',g('boya')]],is:12,vn:1,od:'Cari hesap',d:1,vt:'Yarın 08:30'},
 {no:'TKF-2026-87',c:'c11',pj:'Sahil otel yenileme',il:'Muratpaşa, Antalya',z:'Dün 14:40',kl:[['Porselen Yer Seramiği 60x120','Gri mermer doku',820,470,'m²',g('seramik')],['Silikonlu Dış Cephe Boyası','15 litre kova',64,1420,'kova',g('boya')]],is:8,vn:0,od:'90 gün çek',d:2,vt:'2 Kasım'},
 {no:'TKF-2026-86',c:'c5',pj:'Depo ek bina',il:'Mudanya, Bursa',z:'22 Ekim',kl:[['Portland Çimento 42,5 R','50 kg torba',420,162,'torba',g('cimento')]],is:5,vn:0,od:'Peşin',d:0,vt:''}],
sv:[
 {no:'SVK-914',ar:'a4',z:'Bugün 08:30',pr:'Peron 4',tn:19.4,tm:24,pl:18,pm:22,d:0,foto:g('kamyon'),irs:'IRS-98412',gz:[['Merkez şantiye, B blok','8 palet, çimento ve demir','09:30'],['Kartal dönüşüm şantiyesi','6 palet, seramik','11:30'],['Ticaret merkezi','4 palet, boya','14:00']],kl:[['Portland Çimento 42,5 R','160 torba, 8 ton','8 palet',1,g('cimento')],['İnşaat Demiri 14 mm','6,5 ton','5 bağ',1,g('demir')],['Porselen Seramik 60x120','144 kutu, 3,4 ton','4 palet',1,g('seramik')],['Dış Cephe Boyası','40 kova, 1,5 ton','1 palet',0,g('boya')]]},
 {no:'SVK-913',ar:'a1',z:'Bugün 07:45',pr:'Peron 2',tn:3.1,tm:4,pl:6,pm:8,d:1,foto:'',irs:'IRS-98411',gz:[['Örnek Gıda Toptan','62 koli','09:00'],['Marmara Dağıtım A.Ş.','40 koli','10:30']],kl:[['Süper Çamaşır Suyu 5L','40 koli','2 palet',1,'../img/s-b-urunler-1.webp'],['Ultra Havlu Kağıt 3 Kat','62 koli','4 palet',1,'../img/s-b-urunler-4.webp']]},
 {no:'SVK-912',ar:'a2',z:'Dün 13:10',pr:'Peron 1',tn:2.4,tm:4,pl:5,pm:8,d:3,foto:'',irs:'IRS-98410',gz:[['Güven Market','24 koli','14:20'],['Trakya Tedarik','41 koli','17:00']],kl:[['Sıvı Sabun 5L','65 koli','5 palet',1,'../img/s-b-urunler-6.webp']]}],
arc:[
 {id:'a1',pl:'34 NV 128',so:'Mehmet Çelik',md:'Kamyonet, 4 ton',d:'Yolda',dd:6,dt:9,yk:24,km:'84.210',mu:'12 Mart 2027'},
 {id:'a2',pl:'16 FR 402',so:'Can Yılmaz',md:'Panelvan, 1,5 ton',d:'Yolda',dd:3,dt:8,yk:18,km:'121.640',mu:'3 Şubat 2027'},
 {id:'a3',pl:'41 KT 077',so:'Emre Şahin',md:'Kamyonet, 3 ton',d:'Depoda',dd:0,dt:6,yk:12,km:'58.900',mu:'20 Mayıs 2027'},
 {id:'a4',pl:'34 DKM 890',so:'Murat Şahin',md:'Kamyon, 24 ton',d:'Depoda',dd:0,dt:3,yk:18,km:'203.400',mu:'9 Kasım 2026'},
 {id:'a5',pl:'16 TR 550',so:'Atanmadı',md:'Panelvan, 1,5 ton',d:'Bakımda',dd:0,dt:0,yk:0,km:'167.020',mu:'1 Aralık 2026'}],
ekp:[{id:'t1',n:'Ekip 1',k:'Ali ve Veli',pl:'34 TP 890'},{id:'t2',n:'Ekip 2',k:'Murat ve Serkan',pl:'16 HK 412'},{id:'t3',n:'Ekip 3',k:'Caner Şahin',pl:'16 HK 508'},{id:'t4',n:'Ekip 4',k:'Hasan ve Umut',pl:'16 HK 611'}],
is:[
 {no:'IS-8841',m:'Ayşe Yıldırım',tel:'0532 000 00 11',ad:'İhsaniye Mah. Barış Cad. 14/A',sa:'10:00 - 11:30',hz:'Halı yıkama, 3 parça',e:'t1',t:1840,od:'Kapıda kart',d:1,nt:'Zil çalışmıyor, gelince arayın.',kl:[['Salon halısı, yün','2,00 x 3,00 m',720,'Orta kısımda kahve lekesi'],['Yatak odası, shaggy','1,60 x 2,30 m',368,''],['Oturma odası, dokuma','3,00 x 4,00 m',752,'']],kt:[1,1,0,0],f1:g('hali1'),f2:'',im:'',al:0},
 {no:'IS-8842',m:'Mehmet Öztürk',tel:'0532 000 00 12',ad:'Odunluk Mah. Akademi Cad. 4',sa:'11:45 - 13:00',hz:'Koltuk yıkama, L koltuk',e:'t2',t:2400,od:'Havale',d:2,nt:'',kl:[['L koltuk','6 kişilik',1700,''],['Berjer','2 adet',700,'']],kt:[1,1,1,0],f1:g('hali1'),f2:'',im:'',al:1},
 {no:'IS-8843',m:'Zeynep Kara',tel:'0532 000 00 13',ad:'Balat Mah. Akasya Sok. 8',sa:'14:00 - 15:30',hz:'Ev temizliği, 3+1',e:'',t:3200,od:'Nakit',d:0,nt:'Cam ve balkon dahil.',kl:[['Detaylı ev temizliği','3+1',3200,'']],kt:[0,0,0,0],f1:'',f2:'',im:'',al:0},
 {no:'IS-8844',m:'Kadir Demir',tel:'0532 000 00 14',ad:'Görükle Yerleşim 12',sa:'16:00 - 17:00',hz:'Halı teslimatı, 8 m²',e:'t3',t:1450,od:'Kart',d:3,nt:'',kl:[['Halı','8 m²',900,''],['Stor perde','4 adet',550,'']],kt:[1,1,1,1],f1:g('hali1'),f2:g('hali2'),im:'1',al:1},
 {no:'IS-8845',m:'Çınar Apartmanı',tel:'0532 000 00 15',ad:'Ataevler Mah. Emek Sok. 5',sa:'16:30 - 18:00',hz:'Merdiven temizliği',e:'',t:950,od:'Havale',d:0,nt:'',kl:[['Merdiven temizliği','6 kat',950,'']],kt:[0,0,0,0],f1:'',f2:'',im:'',al:0}],
ab:[
 {id:'b1',n:'Ayşe Yıldırım',ad:'Barış Mah. Çiğdem Sok. 14/6',gn:'Salı ve cuma',u:'19 L damacana',q:2,jt:8,jm:10,bs:2,sn:'Yarın 10:00 - 12:00',d:1,od:'Jeton'},
 {id:'b2',n:'Bereket Pide',ad:'Fethiye Mah. Sanayi Cad. 82',gn:'Her gün',u:'19 L damacana',q:4,jt:0,jm:0,bs:4,sn:'Bugün',d:1,od:'Nakit'},
 {id:'b3',n:'Mert Aksoy',ad:'Ataevler Mah. Emek Sok. 5/12',gn:'Pazartesi',u:'19 L damacana',q:1,jt:3,jm:10,bs:1,sn:'Bugün',d:1,od:'Kart'},
 {id:'b4',n:'Özlem Eczanesi',ad:'İhsaniye Meydan Sok. 3',gn:'Çarşamba',u:'19 L damacana',q:2,jt:0,jm:0,bs:2,sn:'Bugün',d:1,od:'Cari hesap'},
 {id:'b5',n:'Yıldız Market',ad:'Osmangazi, Bursa',gn:'Perşembe',u:'0,5 L su, 24\'lü koli',q:20,jt:0,jm:0,bs:0,sn:'26 Ekim',d:0,od:'Cari hesap'}],
dr:[
 {id:'d18',n:'Kaya Ofis',ad:'Odunluk Mah. Akademi Cad. 9',u:'3 damacana',q:3,t:255,od:'Kart',bs:3,d:1,nt:'',f:''},
 {id:'d19',n:'Ayşe Yıldırım',ad:'Barış Mah. Çiğdem Sok. 14/6',u:'2 damacana, 1 koli su',q:2,t:0,od:'Jeton',bs:2,d:0,nt:'Kapı zili çalışmıyor, gelince arayın.',f:''},
 {id:'d20',n:'Bereket Pide',ad:'Fethiye Mah. Sanayi Cad. 82',u:'4 damacana, 2 soda',q:4,t:460,od:'Nakit',bs:4,d:0,nt:'',f:''},
 {id:'d21',n:'Mert Aksoy',ad:'Ataevler Mah. Emek Sok. 5/12',u:'1 damacana',q:1,t:85,od:'Kart',bs:1,d:0,nt:'',f:''},
 {id:'d22',n:'Özlem Eczanesi',ad:'İhsaniye Meydan Sok. 3',u:'2 damacana',q:2,t:170,od:'Cari hesap',bs:2,d:0,nt:'',f:''}],
as2:{dm:46,bo:31,kl:22,th:3420},
km:[
 {id:'m1',n:'Koli alana %8 ek iskonto',ac:'Tüm koli siparişlerinde geçerli.',is:8,kim:'Bütün bayiler',bs:'1 Ekim',bt:'31 Ekim',on:1,ku:48,cr:186400,ik:'percent'},
 {id:'m2',n:'10 koliye 1 koli hediye',ac:'Aynı üründen 10 koli alana 1 koli bedelsiz.',is:0,kim:'Bütün bayiler',bs:'5 Ekim',bt:'25 Kasım',on:1,ku:31,cr:94200,ik:'redeem'},
 {id:'m3',n:'15 koli üstü ücretsiz sevkiyat',ac:'Ambar ve nakliye ücreti bizden.',is:0,kim:'Bursa dışı bayiler',bs:'10 Ekim',bt:'30 Kasım',on:1,ku:22,cr:68500,ik:'local_shipping'},
 {id:'m4',n:'Yılbaşı temizlik paketi',ac:'Temizlik ürünlerinde karma palet avantajı.',is:12,kim:'Bütün bayiler',bs:'15 Aralık',bt:'31 Aralık',on:0,ku:0,cr:0,ik:'cleaning_services'}],
ms:[
 {id:'e1',n:'Ahmet Yılmaz',r:'Depo sorumlusu',o:1,l:[['k','Paletler rampa 2\'ye indirildi, irsaliyeyi sisteme girdim.','14:18'],['p','Teşekkürler, sayımı da bugün bitirebilir miyiz?','14:20'],['k','16:00\'ya kadar biter.','14:21']]},
 {id:'c1',n:'Yıldız Market',r:'Bayi',o:2,l:[['k','Merhaba, yarınki sevkiyat saat kaçta gelir?','13:40'],['p','Sabah 09:00 ile 10:00 arası kapınızda olur.','13:44'],['k','Tamam, iki palet yer açıyoruz.','13:46']]},
 {id:'e2',n:'Elif Kaya',r:'Saha satış',o:0,l:[['k','Bereket Süpermarket ek iskonto istiyor.','11:32'],['p','%5\'e kadar verebilirsin.','11:35']]},
 {id:'e7',n:'Cemal Usta',r:'Üretim ustası',o:0,l:[['k','Fırın 2 hazır, partiye başlıyorum.','08:28']]},
 {id:'e4',n:'Can Yılmaz',r:'Dağıtım şoförü',o:0,l:[['k','Marmara Dağıtım teslim edildi.','Dün'],['p','Eline sağlık.','Dün']]}],
dy:[{id:'y1',t:'Cuma günü sayım var, mesai 07:30\'da başlıyor.',kim:'Bütün ekip',z:'Bugün 08:30',g:6},{id:'y2',t:'Koli alana %8 iskonto bugün başladı.',kim:'Bütün bayiler',z:'1 Ekim',g:41}],
ia:[{no:'IAD-1044',c:'c4',u:'u3',q:4,ne:'Hasarlı',t:2720,z:'Bugün 10:20',d:0,f:''},{no:'IAD-1043',c:'c6',u:'u7',q:2,ne:'Yanlış ürün',t:380,z:'22 Ekim',d:1,f:''}],
kg:[],spt:{b:[['u1',4],['u2',8],['u3',12],['u4',15]],s:[]}
}};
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
].map(a=>({id:a[0],n:a[1],il:a[2],rep:a[3],b:a[4],l:a[5],son:a[6],g:a[7],h:null,zy:{c1:'09:40',c2:'10:50'}[a[0]]||''}));
/* görev: iş, bitti mi, öncelik, saat, yer, telefonda açılacak ekran */
const GV={e1:[['SP-98241 siparişini hazırla, 34 koli',0,'Acil','11:30','Rampa 2, koridor B','ac:p-siparis-detay|SP-98241'],['Giriş kontrolü, Ege Lojistik',0,'Yüksek','13:00','Rampa 1','ac:d-form|mk'],['A3 koridoru raf sayımı',0,'Normal','15:00','Koridor A3','go:d-sayim'],['34 DKM 890 aracını yükle',0,'Normal','16:30','Peron 4','go:s8'],['Gün başı kontrol formu',1,'Normal','08:10','Merkez depo',''],['Soğuk oda ölçümü',1,'Normal','09:00','Soğuk oda','']],e2:[['Bereket Süpermarket ziyareti',0,'Yüksek','10:30','Nilüfer','go:g06'],['Yıldız Market tahsilatı',1,'Normal','09:40','Nilüfer','']],e3:[['PK-409 partisini paletle',0,'Normal','14:00','Hat 2','']],e6:[['P-2611-14 numunesini ölç',0,'Yüksek','12:30','Laboratuvar','go:s1']],e7:[['Fırın 2 kavurmasını bitir',0,'Yüksek','14:30','Fırın 2','go:s1']]};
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
 y:{Depo:[1,1,1,0,0],Saha:[1,0,1,1,0],'Üretim':[0,1,1,0,0],Ofis:[1,1,1,1,1]}[a[3]],gv:GV[a[0]]||[]}));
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
const kalem=o=>{if(o.it&&o.it.length)return o.it;if(o.vr)return [[o.vr[0],o.vr[2],o.vr[3]]];if(o.tk){const t=S.tk.find(t=>t.no===o.tk);if(t)return t.kl.map((k,j)=>[t.no+'/'+j,k[2],Math.round(k[3]*(1-t.is/100))])}/* kalemler sipariş tutarına birebir denk gelir: son satırda koli iskontosu */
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
const TOHUM=()=>JSON.parse(JSON.stringify(Object.assign(TOHUM2(),{v:9,gir:0,firma:'Firmanız',alt:'Yönetim Paneli',renk:'#1d4ed8',tel:'0224 000 00 00',sube:0,tahs:92400,th:TH,pr:PR,mu:MU,ek:EK,fm:FM,as:AS,ky:KY,sip:kurSip(),
 ony:[['a1','limit','Cari limit aşımı','Marmara Dağıtım A.Ş.','SP-98239 · 84.500 TL · limiti 14.500 TL aşıyor','SP-98239'],['a2','izin','İzin talebi','Ahmet Yılmaz','3 gün yıllık izin, 26-28 Ekim'],['a3','fiyat','Ek iskonto isteği','Palet Streç Film 23µ','Marmara bölgesi için %8 ek iskonto','u3'],['a4','iade','Hasarlı iade','Kardeşler Market','4 koli Palet Streç Film, 2.720 TL','c4','IAD-1044']],
 bil:[['shopping_cart','Örnek Gıda Toptan sipariş verdi','62 koli, 32.800 TL','13:50','siparis/SP-98240',1],['fact_check','Nem sınırı aşıldı: LOT-2611-07','Ahmet Yılmaz, mal kabul formu','13:18','formlar/kayit/LOT-2611-07',1],['payments','Elif Kaya tahsilat girdi','Kardeşler Market, 11.000 TL','12:15','bayi/c4',1],['warning','6 ürün kritik stokta','Streç film, karton koli ve 4 ürün','09:00','urun',0]],
 mod:{bayi:1,saha:1,form:1,depo:1,odeme:1,kampanya:1,uretim:1,tekstil:1,proje:1,servis:1,abonelik:1,efatura:1,ihracat:0},gor:0})));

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

/* sektör bölümlerinin işlemleri: telefon da panel de aynı işlemi çağırır */
const MD=(()=>{const g=(k,i)=>S[k].find(x=>(x.no||x.id)===i),yid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const sonNo=(k,o)=>o+'-'+(1+Math.max(0,...S[k].map(x=>+(/(\d+)$/.exec(x.no)||[0,0])[1])));
const bugun=()=>'Bugün '+saat();
const har=(u,q,n,k)=>{S.hr.unshift([bugun(),u,q,n,k||'Murat Kaya']);S.hr=S.hr.slice(0,60)};
return {g,yid,sonNo,bugun,har,
/* üretim */
ptD:p=>p.gc?'Geri çağrıldı':p.a>5?'Tamamlandı':p.a?'Üretimde':'Planlandı',
ptY:p=>Math.min(100,Math.round((p.a+(p.a===3&&p.sure?p.gec/p.sure:0))/6*100)),
ptIleri(p,not){if(p.a>5)return;const k=p.a;if(not)p.lg[k]=not;else if(!/\d\d:\d\d/.test(p.lg[k]))p.lg[k]=(p.lg[k]?p.lg[k]+', ':'')+saat();p.a++;if(p.a===4)p.gec=p.sure;const t=`${p.no}: ${low(ASM[k][0])} tamamlandı`;bildir('factory',t,p.u,'uretim/'+p.no);return t},
ptEkle(x){const p=Object.assign({no:sonNo('pt','P-2611'),rc:'',g:BOSF,br:0,net:0,fire:0,a:0,bas:bugun(),hed:'Yarın 17:00',hat:'Fırın 1',us:'',isi:160,sure:40,gec:0,lg:['','','','','',''],dg:[],gc:0},x);S.pt.unshift(p);return p},
geri(p){p.gc=1;const n=p.dg.filter(d=>d[0]).length;bildir('warning',`${p.no} geri çağrıldı`,`${n} bayiye bildirim gitti`,'izle/'+p.no);return `${p.no} geri çağrıldı, ${n} bayiye bildirim gitti`},
/* tekstil */
vS:v=>v.se.reduce((a,b)=>a+b,0),vT:v=>v.rn.reduce((a,r)=>a+r[2].reduce((x,y)=>x+y,0),0),
rSeri:(v,r)=>Math.min(...r[2].map((q,i)=>Math.floor(q/v.se[i]))),
seriSat(v,c,M,kn,on){let n=0;const L=[];M.forEach((m,i)=>{const q=m.reduce((a,b)=>a+b,0);if(!q)return;n+=q;m.forEach((x,j)=>v.rn[i][2][j]=Math.max(0,v.rn[i][2][j]-x));L.push(v.rn[i][0]+' '+q)});const o=sipAc(c,null,kn,on,Math.round(n*v.f*1.1),n);o.nt=`${v.n}: ${L.join(', ')}`;o.kl=L.length;o.vr=[v.id,L.join(', '),n,v.f];return o},
irsKes(c,kl,ar,e=1){const x={no:sonNo('irs','IRS'),c,z:bugun(),ar,kl,e,d:1};S.irs.unshift(x);bildir('receipt_long',x.no+' irsaliyesi kesildi',C(c).n,'depo');return x},
/* depo */
sayim(rf,u,sa,k){const p=P(u),x={id:yid(),rf,u,si:p.st,sa,k,z:bugun(),d:p.st===sa?1:0};S.sy.unshift(x);bildir('inventory_2',`${rf} sayıldı`,x.d?'Fark yok':`${p.n}: ${sa-p.st>0?'+':''}${sa-p.st} ${p.b} fark`,'depo');return x},
sayimOnay(x){const p=P(x.u),f=x.sa-x.si;p.st=Math.max(0,p.st+f);x.d=1;har(x.u,f,'Sayım farkı, '+x.rf,x.k)},
iade(c,u,q,ne,f){const p=P(u),x={no:sonNo('ia','IAD'),c,u,q,ne,t:p.p*q,z:bugun(),d:0,f:f||''};S.ia.unshift(x);S.ony.unshift(['a'+yid(),'iade','İade talebi',C(c).n,`${q} ${p.b} ${p.n}, ${tl(x.t)}`,c,x.no]);bildir('assignment_return',C(c).n+' iade bildirdi',`${q} ${p.b} ${p.n}`,'depo');return x},
/* teklif */
tkT(t){const b=t.kl.reduce((a,k)=>a+k[2]*k[3],0),i=b*t.is/100,v=t.vn?2500:0,k=(b-i+v)*.2;return {b,i,v,k,t:b-i+v+k}},
tkD(t,d){t.d=d;const y=`${t.no} ${low(TKD[d])}`;bildir('request_quote',y,C(t.c).n,'teklif/'+t.no);if(d===2&&!t.sp){const o=sipAc(C(t.c),null,'Teklif',0,Math.round(MD.tkT(t).t),t.kl.reduce((a,k)=>a+Math.ceil(k[2]),0));o.nt=t.no+', '+t.pj;o.tk=t.no;t.sp=o.no}return y},
/* sevkiyat */
svIleri(s){if(s.d>2)return;s.d++;const a=bul(S.arc,s.ar);if(a){if(s.d===1){a.d='Yolda';a.dd=0;a.dt=s.gz.length}if(s.d===3){a.d='Depoda';a.dd=a.dt}}const t=`${s.no} ${low(SKD[s.d])}`;bildir('local_shipping',t,a?a.pl:'','sevk/'+s.no);return t},
/* servis */
ekN:i=>{const e=S.ekp.find(x=>x.id===i);return e?e.n:'Ekip atanmadı'},
isAta(x,e){x.e=e;const t=`${x.no}: ${MD.ekN(e)}${e?' atandı':''}`;bildir('engineering',t,x.m,'servis/'+x.no);return t},
isIleri(x){if(x.d>2)return;x.d++;if(x.d===3){x.kt=[1,1,1,1];if(!x.al){x.al=1;S.tahs+=x.t;S.th.unshift([x.m,x.t,/art/.test(x.od)?'Kart':/Hav/.test(x.od)?'Havale':'Nakit',saat(),MD.ekN(x.e)])}}const t=`${x.no} ${low(SVD[x.d])}`;bildir('engineering',t,x.m,'servis/'+x.no);return t},
/* abonelik ve tur */
abSip(b,q){S.dr.push({id:'d'+yid(),n:b.n,ad:b.ad,u:`${q} ${low(b.u)}`,q,t:b.od==='Jeton'?0:q*85,od:b.od,bs:b.bs,d:0,nt:'',f:''});if(b.od==='Jeton')b.jt=Math.max(0,b.jt-q);const t=`${b.n}: ${q} adet sipariş turda`;bildir('water_drop',t,b.ad,'abone');return t},
drTes(d,yok){d.d=yok?2:1;if(!yok){S.as2.dm=Math.max(0,S.as2.dm-d.q);S.as2.bo+=+d.bs||0;S.as2.th+=d.t;if(d.t){S.tahs+=d.t;S.th.unshift([d.n,d.t,/art/.test(d.od)?'Kart':'Nakit',saat(),'Dağıtım turu'])}}const t=`${d.n}: ${yok?'adreste yok':'teslim edildi'}`;bildir(yok?'info':'where_to_vote',t,d.u,'abone');return t},
/* mesaj */
msj(i,m,kim){let s=S.ms.find(x=>x.id===i);if(!s){const e=bul(S.ek,i)||C(i);s={id:i,n:e?e.n:i,r:e&&e.r||'Bayi',o:0,l:[]};S.ms.unshift(s)}s.l.push([kim,m,saat()]);if(kim==='k')s.o++;else s.q=(s.q||0)+1;S.ms=[s,...S.ms.filter(x=>x!==s)];return s},
/* faturalar siparişlerden çıkar, ayrıca girilmez */
fat:c=>S.sip.filter(o=>o.d&&o.d<4&&(!c||o.c===c)).map(o=>({no:'FAT-2026-'+o.no.slice(3),o,c:o.c,z:o.z,t:o.t,d:o.d===3?1:0})),
sepet(k,u,q){const L=S.spt[k],x=L.find(a=>a[0]===u);if(x)x[1]=Math.max(0,x[1]+q);else L.push([u,q]);S.spt[k]=L.filter(a=>a[1]>0&&bul(S.pr,a[0]))},
sepT(k){const L=S.spt[k].filter(a=>bul(S.pr,a[0])),b=L.reduce((a,[u,q])=>a+P(u).p*q,0),ko=L.reduce((a,x)=>a+x[1],0),km=S.km.find(m=>m.id==='m1'),i=km&&km.on&&ko>=15?km.is:0;return {L,b,ko,i,is:b*i/100,k:b*(1-i/100)*.2,t:b*(1-i/100)*1.2}},
sepSip(k,c,kn,nt){const T=MD.sepT(k);if(!T.L.length)return;const o=sipAc(c,T.L.map(([u,q])=>[u,q,Math.round(P(u).p*(1-T.i/100)*100)/100]),kn,1);o.nt=nt||'';if(T.i){const m=g('km','m1');m.ku++;m.cr+=o.t}S.spt[k]=[];bildir('shopping_cart',c.n+' sipariş verdi',`${o.ko} koli, ${tl(o.t)}`,'siparis/'+o.no);return o},
rota:()=>{const s=saha(),L=S.mu.filter(m=>m.rep===s);return L.map(m=>({m,z:(m.zy||0)}))}
}})();

return{get S(){return S},AN,HAT,DURUM,TP,oku,nf,tl,low,bul,C,P,F,O,K,bas,saat,ciro,kalem,musteri,kayit,tazele,hat,bildir,sipAc,sipKarar,onyKarar,tahAl,isle,tel,kats,urunEkle,urunSil,bayiSil,persSil,persAd,saha,kucult,BOSF,sipIptal,MD,ASM,SVD,SKD,TKD,BDN,SB,soru:q}})();
