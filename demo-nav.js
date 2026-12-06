/* ============================================================
   DEMO NAV — skrip navigasi BARU khusus situs demo.
   Murni lapisan tampilan: membagi seksi-seksi yang SUDAH ADA
   ke 5 "halaman" (#/beranda, #/jadwal, #/paket, #/cek-data,
   #/bantuan) dengan menampilkan/menyembunyikan seksi (display).
   Tidak mengubah, menambah, atau menghapus handler/fungsi asli.
   Satu-satunya pemanggilan ke kode asli: AFYA_VERIF.renderForm()
   dari jadwal-afya.js untuk menggambar formulir "Cek Data Saya"
   ke wadah #afya-verif — persis pemakaian yang didokumentasikan
   di dalam jadwal-afya.js itu sendiri.
   ============================================================ */
(function () {
  'use strict';

  /* Peta halaman -> id seksi asli yang ditampilkan */
  var PAGES = {
    'beranda':  ['promos', 'rekomendasi', 'rating'],
    'jadwal':   ['doctors'],
    'paket':    ['mcu', 'layanan'],
    'cek-data': ['demo-cekdata'],
    'bantuan':  ['tanya', 'ambulans', 'telemedicine']
  };
  /* Hash lama situs asli (#doctors, #mcu, dst.) -> halaman demo */
  var SECTION2PAGE = {
    'top': 'beranda', 'promos': 'beranda', 'rekomendasi': 'beranda', 'rating': 'beranda',
    'doctors': 'jadwal',
    'mcu': 'paket', 'layanan': 'paket',
    'tanya': 'bantuan', 'ambulans': 'bantuan', 'telemedicine': 'bantuan',
    'demo-cekdata': 'cek-data'
  };
  var ALL = ['promos', 'rekomendasi', 'mcu', 'layanan', 'doctors',
             'tanya', 'ambulans', 'telemedicine', 'rating', 'demo-cekdata'];
  var current = null;

  function show(page, anchorId) {
    if (!PAGES[page]) page = 'beranda';
    var visible = PAGES[page];
    ALL.forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      var on = visible.indexOf(id) !== -1;
      el.style.display = on ? '' : 'none';
      if (on) { el.classList.remove('demo-enter'); void el.offsetWidth; el.classList.add('demo-enter'); }
    });
    /* status aktif pada navigasi demo (sidebar + tab bawah) */
    var links = document.querySelectorAll('[data-demo-route]');
    for (var i = 0; i < links.length; i++) {
      links[i].classList.toggle('on', links[i].getAttribute('data-demo-route') === page);
    }
    current = page;
    if (anchorId && anchorId !== 'top') {
      var target = document.getElementById(anchorId);
      if (target) {
        requestAnimationFrame(function () { target.scrollIntoView({ block: 'start' }); });
        return;
      }
    }
    window.scrollTo(0, 0);
    /* beberapa komponen (peta iframe, carousel) menyesuaikan diri saat resize */
    setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 60);
  }

  function route() {
    var h = location.hash || '';
    if (h.indexOf('#/') === 0) {
      show(h.slice(2).split('/')[0], null);
      return;
    }
    if (h.length > 1) {
      var id = h.slice(1);
      if (SECTION2PAGE[id]) { show(SECTION2PAGE[id], id); return; }
      /* hash lain (bukan seksi) dibiarkan apa adanya */
      return;
    }
    show('beranda', null);
  }

  document.addEventListener('DOMContentLoaded', function () {
    /* Gambar formulir verifikasi bawaan jadwal-afya.js ke halaman Cek Data */
    var tries = 0;
    (function tryRender() {
      if (window.AFYA_VERIF && typeof window.AFYA_VERIF.renderForm === 'function') {
        window.AFYA_VERIF.renderForm('afya-verif');
      } else if (tries++ < 20) { setTimeout(tryRender, 150); }
    })();

    /* Spanduk demo: tombol tutup (murni tampilan) */
    var banner = document.getElementById('demo-banner');
    var closeBtn = document.getElementById('demo-banner-close');
    if (banner && sessionStorage.getItem('demo_banner_closed') === '1') banner.style.display = 'none';
    if (closeBtn) closeBtn.addEventListener('click', function () {
      banner.style.display = 'none';
      try { sessionStorage.setItem('demo_banner_closed', '1'); } catch (e) {}
    });

    route();
  });

  window.addEventListener('hashchange', route);
})();
