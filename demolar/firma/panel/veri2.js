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
