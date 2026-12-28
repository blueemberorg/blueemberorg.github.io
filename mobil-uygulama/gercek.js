// Gerçek uygulama ekranları: /demolar/kapak görselleri. Telefona dokununca demo açılır (/demolar/demo.js).
(function () {
  var h = React.createElement;
  // id: demo adı, no: demoda açılacak ekranın sırası, img: kapak görseli
  window.GERCEK = [
    { key: 'taksi', id: 'taksi', ref: 1, tag: 'Taksi & Transfer', accent: '#ff7a00', glow: 'rgba(255,122,0,.28)', title: 'Erbaa Taksi', desc: 'Yolcu ve şoför ekranları, canlı takip ve kazanç raporu.' },
    { key: 'kurye', id: 'ozelkurye', ref: 1, no: 2, tag: 'Kurye & Bayi', accent: '#f2541b', glow: 'rgba(242,84,27,.28)', title: 'Özel VIP Kurye', desc: 'Müşteri, kurye ve bayi tek uygulamada; merkez panelden yönetir.' },
    { key: 'hali', id: 'hali', ref: 1, tag: 'Hizmet Pazaryeri', accent: '#0b6e78', glow: 'rgba(11,110,120,.28)', title: 'Halı Yıkama Sepeti', desc: 'Firma seçimi, alım randevusu, sipariş takibi ve firma paneli.' },
    { key: 'uretim', id: 'atesler', ref: 1, no: 8, tag: 'Üretim & Sıcak Satış', accent: '#b5381b', glow: 'rgba(181,56,27,.28)', title: 'Ateşler Kuruyemiş', desc: 'Kantardan pakete formlar, araçtan satış ve bayi siparişi.' },
    { key: 'firma', id: 'genel', no: 1, tag: 'Firma & Bayi', accent: '#1d4ed8', glow: 'rgba(29,78,216,.28)', title: 'Firma Uygulaması', desc: 'Patron, bayi, depo ve saha telefonda, yönetim paneli bilgisayarda.' },
    { key: 'yemekgo', id: 'kg', ref: 1, tag: 'Yemek & Teslimat', accent: '#e85d10', glow: 'rgba(242,100,25,.28)', title: 'KendiGelsin', desc: 'Müşteri, restoran ve kurye ekranlarıyla sipariş platformu.' },
    { key: 'estetik', id: 'he', ref: 1, no: 1, tag: 'Randevu & Klinik', accent: '#1a1a2e', glow: 'rgba(26,26,46,.24)', title: 'Health Estetik', desc: 'Randevu, paket, önce / sonra ve mesajlarıyla hasta uygulaması.' },
    { key: 'capo', id: 'capo', ref: 1, no: 2, tag: 'Toptan Giyim', accent: '#7a5230', glow: 'rgba(122,82,48,.28)', title: 'Capo Carleone', desc: 'Stok, satış, irsaliye, cari ve kasa tek uygulamada.' },
    { key: 'paket', id: 'paket', ref: 1, tag: 'Çok Markalı Mutfak', accent: '#1c1c1e', glow: 'rgba(20,20,20,.28)', title: 'Paket Lezzetler', desc: 'Tek mutfaktan çok marka: menü, sepet ve kurye takibi.' },
    { key: 'emret', id: 'emret', ref: 1, no: 2, tag: 'Market & Sipariş', accent: '#1e2a6e', glow: 'rgba(30,42,110,.28)', title: 'EMRET', desc: 'Yemek, market ve kurumsal sipariş; kendi kurye uygulamasıyla.' },
    { key: 'ruyza', id: 'ruyza', ref: 1, no: 2, tag: 'Üyelik & Topluluk', accent: '#d98a10', glow: 'rgba(245,166,35,.3)', title: 'RUYZA', desc: 'Dijital üyelik kartı, oylama, topluluk, akademi ve mağaza.' },
    { key: 'arac', id: 'arac', ref: 1, no: 1, tag: 'Araç Alım & Temsilci', accent: '#14254f', glow: 'rgba(20,37,79,.28)', title: 'Araç Kapımda', desc: '81 ilde temsilciyle ön kontrol, ekspertiz, noter ve teslimat.' },
    { key: 'saha', id: 'han', ref: 1, no: 1, tag: 'Saha & Sıcak Satış', accent: '#b91c1c', glow: 'rgba(185,28,28,.26)', title: 'Han Tavukçuluk', desc: 'Rota, araçtan satış, fiş, tahsilat ve gün sonu.' },
    { key: 'kma', id: 'kma', ref: 1, no: 1, tag: 'Poliklinik', accent: '#a5761d', glow: 'rgba(165,118,29,.28)', title: 'KMA Poliklinik', desc: 'Randevu, hizmetler, görevler ve sağlık bilgileri.' },
    { key: 'usta', id: 'usta', ref: 1, tag: 'Restoran & Sadakat', accent: '#920012', glow: 'rgba(146,0,18,.26)', title: 'Usta Çiğköfte', desc: 'Kendi siparişi, damga kartı ve restoran paneli.' },
    { key: 'egitim', id: 'tekamul', ref: 1, tag: 'Eğitim & Video Ders', accent: '#9a7b2d', glow: 'rgba(200,164,80,.32)', title: 'Tekamül Akademisi', desc: 'Video dersler, abonelik ve içerik yönetim paneli.' },
    { key: 'yemek', id: 'super', no: 1, img: 'super-yemek', tag: 'Yemek & Teslimat', accent: '#16a34a', glow: 'rgba(22,163,74,.28)', title: 'Yemek ve Market', desc: 'Restoran listesi, menü, sepet, kurye ve canlı takip.' },
    { key: 'gunes', id: 'gunes', no: 7, tag: 'Üretim Takibi', accent: '#0f7490', glow: 'rgba(15,116,144,.28)', title: 'Güneş Kuruyemiş', desc: 'Mal kabulden sevkiyata aşama aşama üretim takibi.' },
    { key: 'eticaret', id: 'anka', no: 1, tag: 'E-ticaret & Mağaza', accent: '#15803d', glow: 'rgba(21,128,61,.28)', title: 'Anka Gıda', desc: 'Ürün vitrini, kampanya, sepet ve hızlı ödeme.' },
    { key: 'dugun', id: 'dugun', tag: 'Rezervasyon & Teklif', accent: '#db2777', glow: 'rgba(219,39,119,.28)', title: 'Düğünüm', desc: 'Mekan arama, teklif alma, kupon ve geri sayım.' },
    { key: 'toptan', id: 'meyve', tag: 'Toptan Sipariş', accent: '#9f1239', glow: 'rgba(159,18,57,.26)', title: 'Taze Toptan', desc: 'Kasa fiyatı, sepet, ödeme ve sevkiyat takibi.' },
    { key: 'vip', id: 'vip', tag: 'Araç Rezervasyonu', accent: '#b08d3c', glow: 'rgba(176,141,60,.28)', title: 'VIP Transfer', desc: 'Araç seçimi, rezervasyon, canlı takip ve cari ekstre.' },
    { key: 'seyahat', id: 'rotam', tag: 'Sosyal & İçerik', accent: '#8c2f39', glow: 'rgba(140,47,57,.28)', title: 'Rotam', desc: 'Gezginler paylaşır, puan kazanır, ödüle çevirir.' }
  ];
  function ac(g) { window.DEMO_AC && window.DEMO_AC(g.id, null, g.no); }
  // sürükleyerek kaydırma ile dokunma karışmasın: 8 pikselden fazla kayan parmak demoyu açmaz
  window.GercekEkran = function (p) {
    var x = React.useRef(null);
    return h('button', { type: 'button', className: 'gs-ac', 'aria-label': p.g.title + ' demosunu aç',
      onPointerDown: function (e) { x.current = [e.clientX, e.clientY]; },
      onClick: function (e) { var s = x.current; x.current = null; if (s && e.detail && Math.abs(e.clientX - s[0]) + Math.abs(e.clientY - s[1]) > 8) return; ac(p.g); } },
      h('img', { src: '/demolar/kapak/' + (p.g.img || p.g.id) + '.jpg?v=4', alt: '', width: 390, height: 800, loading: 'lazy', decoding: 'async', draggable: false, style: { width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', display: 'block' } }),
      h('span', null, 'Demoyu aç'));
  };
  window.RefEtiket = function (p) { return p.g.ref ? h('span', { className: 'gs-ref' }, 'Referans') : null; };
  // üç düğme: arayüz sayfası, uygulama demosu, web demosu (/demolar/demo.js)
  window.DemoyuGor = function (p) {
    var d = (window.DEMO_L || {})[p.g.id] || {}, dur = function (e) { e.stopPropagation(); };
    var u = p.g.id === 'genel' ? '/firma-uygulamasi/ekranlar/' : '/demolar/arayuz/' + p.g.id + '/';
    var b = function (m, t) { return h('button', { type: 'button', onClick: function () { window.DEMO_AC && window.DEMO_AC(p.g.id, m, m === 'tel' ? p.g.no : null); }, 'aria-label': p.g.title + ': ' + t }, t); };
    return h('div', { className: 'ar-b', onMouseDown: dur },
      h('a', { className: 'ar-1', href: u, draggable: false, 'aria-label': p.g.title + ' arayüzünü gör' }, 'Arayüzü gör'),
      b('tel', 'Uygulama demosunu gör'), d.web ? b('web', 'Web demosunu gör') : null);
  };
})();
