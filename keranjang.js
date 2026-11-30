// CetakRapi — keranjang sederhana (disimpan di localStorage) + kirim daftar pesanan via WhatsApp.

(function () {
  if (!window.PRODUK) return;

  const KEY = 'cetakrapi-cart';
  const WA_NUMBER = '6281234567890';
  const fmt = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  });
  const rupiah = function (angka) {
    return fmt.format(angka).replace(/\s/g, ' ');
  };

  const navTools = document.querySelector('.nav-tools');
  if (!navTools) return;

  const cariProduk = function (id) {
    return window.PRODUK.find(function (p) { return p.id === id; });
  };

  const baca = function () {
    try {
      const simpanan = JSON.parse(localStorage.getItem(KEY) || '{}');
      const bersih = {};
      Object.keys(simpanan).forEach(function (id) {
        const produk = cariProduk(id);
        const qty = parseInt(simpanan[id], 10);
        if (produk && qty > 0) bersih[id] = Math.min(qty, 999);
      });
      return bersih;
    } catch (e) {
      return {};
    }
  };

  const simpan = function () {
    try {
      localStorage.setItem(KEY, JSON.stringify(cart));
    } catch (e) { /* localStorage bisa diblokir */ }
  };

  let cart = baca();

  /* ---------- elemen ---------- */

  const tombol = document.createElement('button');
  tombol.className = 'cart-btn';
  tombol.id = 'cartBtn';
  tombol.type = 'button';
  tombol.setAttribute('aria-expanded', 'false');
  tombol.setAttribute('aria-controls', 'cartPanel');
  tombol.setAttribute('aria-label', 'Buka keranjang pesanan');
  tombol.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M6 8h12l-1 12H7L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>' +
    '</svg>' +
    '<span class="cart-count" id="cartCount" hidden>0</span>';
  navTools.insertBefore(tombol, navTools.firstChild);

  const scrim = document.createElement('div');
  scrim.className = 'cart-scrim';
  scrim.id = 'cartScrim';

  const panel = document.createElement('aside');
  panel.className = 'cart-panel';
  panel.id = 'cartPanel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'true');
  panel.setAttribute('aria-label', 'Keranjang pesanan');
  panel.setAttribute('aria-hidden', 'true');
  panel.innerHTML =
    '<header class="cart-head">' +
      '<div>' +
        '<p class="cart-kicker">Keranjang</p>' +
        '<h2>Daftar pesanan</h2>' +
        '<p class="cart-sub" id="cartSub">Belum ada produk</p>' +
      '</div>' +
      '<button class="cart-close" id="cartClose" type="button" aria-label="Tutup keranjang">&times;</button>' +
    '</header>' +
    '<div class="cart-body" id="cartBody"></div>' +
    '<footer class="cart-foot">' +
      '<div class="cart-total"><span>Estimasi total</span><strong id="cartTotal">Rp 0</strong></div>' +
      '<p class="cart-note">Harga akhir dikonfirmasi admin setelah bahan, jumlah, dan ongkir dicek.</p>' +
      '<a class="btn btn-accent btn-block" id="cartCheckout" href="checkout.html">Lanjut ke checkout</a>' +
      '<div class="cart-foot-links">' +
        '<a class="cart-wa" id="cartWa" href="#">atau kirim daftar via WhatsApp</a>' +
        '<button class="cart-clear" id="cartClear" type="button">Kosongkan keranjang</button>' +
      '</div>' +
    '</footer>';

  const toast = document.createElement('div');
  toast.className = 'cart-toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');

  document.body.append(scrim, panel, toast);

  const btnCount = tombol.querySelector('#cartCount');
  const body = panel.querySelector('#cartBody');
  const totalEl = panel.querySelector('#cartTotal');
  const waEl = panel.querySelector('#cartWa');
  const checkoutEl = panel.querySelector('#cartCheckout');
  const clearEl = panel.querySelector('#cartClear');
  const closeEl = panel.querySelector('#cartClose');
  const subEl = panel.querySelector('#cartSub');
  const footEl = panel.querySelector('.cart-foot');

  /* ---------- data turunan ---------- */

  const daftar = function () {
    return Object.keys(cart).map(function (id) {
      const produk = cariProduk(id);
      if (!produk) return null;
      return { produk: produk, qty: cart[id] };
    }).filter(Boolean);
  };

  const jumlahUnit = function () {
    return daftar().reduce(function (total, item) { return total + item.qty; }, 0);
  };

  const totalHarga = function () {
    return daftar().reduce(function (total, item) { return total + item.produk.harga * item.qty; }, 0);
  };

  const pesanWhatsApp = function (items) {
    const baris = items.map(function (item, index) {
      return (index + 1) + '. ' + item.produk.nama + ' — ' + item.qty + ' × ' +
        rupiah(item.produk.harga) + ' ' + item.produk.satuan;
    });

    return 'Halo CetakRapi, saya mau pesan:' +
      '\n\n' + baris.join('\n') +
      '\n\nEstimasi total: ' + rupiah(totalHarga()) +
      '\n(harga akhir dikonfirmasi admin: bahan, jumlah, ongkir, dan tenggat)' +
      '\n\nMohon dibantu ketersediaan dan jadwal produksinya. Terima kasih.';
  };

  /* ---------- render ---------- */

  const render = function () {
    const items = daftar();
    const jumlah = jumlahUnit();

    subEl.textContent = items.length
      ? items.length + ' produk · ' + jumlah + ' item'
      : 'Belum ada produk';

    btnCount.textContent = String(jumlah);
    btnCount.hidden = jumlah === 0;
    tombol.setAttribute('aria-label', jumlah === 0 ? 'Buka keranjang pesanan' : 'Buka keranjang pesanan, ' + jumlah + ' item');

    if (!items.length) {
      body.innerHTML =
        '<div class="cart-empty">' +
          '<strong>Keranjang masih kosong</strong>' +
          'Tambahkan produk dari katalog, lalu kirim daftarnya sekaligus lewat WhatsApp.' +
        '</div>';
    } else {
      body.innerHTML = items.map(function (item) {
        const p = item.produk;
        return '' +
          '<div class="cart-item">' +
            '<img src="' + p.gambar + '" alt="' + p.alt + '" loading="lazy" width="120" height="120">' +
            '<div>' +
              '<h3>' + p.nama + '</h3>' +
              '<p class="ci-price">' + rupiah(p.harga) + ' <span>' + p.satuan + '</span></p>' +
              '<div class="ci-row">' +
                '<div class="qty" role="group" aria-label="Jumlah ' + p.nama + '">' +
                  '<button type="button" data-kurang="' + p.id + '" aria-label="Kurangi jumlah ' + p.nama + '">&minus;</button>' +
                  '<span>' + item.qty + '</span>' +
                  '<button type="button" data-tambah="' + p.id + '" aria-label="Tambah jumlah ' + p.nama + '">+</button>' +
                '</div>' +
                '<span class="ci-total">' + rupiah(p.harga * item.qty) + '</span>' +
              '</div>' +
              '<button class="ci-remove" type="button" data-hapus="' + p.id + '">Hapus</button>' +
            '</div>' +
          '</div>';
      }).join('');
    }

    totalEl.textContent = rupiah(totalHarga());

    if (items.length) {
      waEl.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(pesanWhatsApp(items));
      waEl.removeAttribute('aria-disabled');
      waEl.removeAttribute('tabindex');
    } else {
      waEl.href = '#';
      waEl.setAttribute('aria-disabled', 'true');
      waEl.setAttribute('tabindex', '-1');
    }

    if (items.length) {
      checkoutEl.removeAttribute('aria-disabled');
      checkoutEl.removeAttribute('tabindex');
    } else {
      checkoutEl.setAttribute('aria-disabled', 'true');
      checkoutEl.setAttribute('tabindex', '-1');
    }

    clearEl.hidden = items.length === 0;
    footEl.hidden = items.length === 0;
  };

  /* ---------- buka / tutup ---------- */

  let fokusSebelumnya = null;

  const buka = function () {
    fokusSebelumnya = document.activeElement;
    scrim.classList.add('is-open');
    panel.classList.add('is-open');
    panel.setAttribute('aria-hidden', 'false');
    tombol.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    closeEl.focus();
  };

  const tutup = function () {
    scrim.classList.remove('is-open');
    panel.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
    tombol.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (fokusSebelumnya && typeof fokusSebelumnya.focus === 'function') fokusSebelumnya.focus();
  };

  const terbuka = function () {
    return panel.classList.contains('is-open');
  };

  /* ---------- notifikasi kecil ---------- */

  let timerToast = null;
  const tampilkanToast = function (teks) {
    toast.textContent = teks;
    toast.classList.add('is-on');
    clearTimeout(timerToast);
    timerToast = setTimeout(function () { toast.classList.remove('is-on'); }, 2200);
  };

  /* ---------- aksi ---------- */

  const tambah = function (id, jumlah) {
    const produk = cariProduk(id);
    if (!produk) return;
    const tambahan = jumlah || 1;
    cart[id] = Math.min((cart[id] || 0) + tambahan, 999);
    simpan();
    render();
    tampilkanToast(produk.nama + ' ditambahkan ke keranjang');
    tombol.classList.remove('is-bump');
    void tombol.offsetWidth;
    tombol.classList.add('is-bump');
  };

  const kurangi = function (id) {
    if (!cart[id]) return;
    cart[id] -= 1;
    if (cart[id] <= 0) delete cart[id];
    simpan();
    render();
  };

  const hapus = function (id) {
    delete cart[id];
    simpan();
    render();
  };

  /* ---------- interaksi ---------- */

  tombol.addEventListener('click', function () {
    if (terbuka()) tutup(); else buka();
  });

  closeEl.addEventListener('click', tutup);
  scrim.addEventListener('click', tutup);

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && terbuka()) tutup();
  });

  // Tombol "Tambah" di kartu produk & halaman detail (delegasi, aman saat katalog di-render ulang).
  document.addEventListener('click', function (event) {
    const addBtn = event.target.closest('[data-add]');
    if (!addBtn) return;
    event.preventDefault();
    tambah(addBtn.dataset.add);

    if (!addBtn.dataset.label) addBtn.dataset.label = addBtn.textContent;
    addBtn.classList.add('is-added');
    addBtn.textContent = 'Ditambahkan ✓';
    clearTimeout(addBtn.dataset.timer);
    addBtn.dataset.timer = String(setTimeout(function () {
      addBtn.classList.remove('is-added');
      addBtn.textContent = addBtn.dataset.label;
    }, 1400));
  });

  body.addEventListener('click', function (event) {
    const naik = event.target.closest('[data-tambah]');
    const turun = event.target.closest('[data-kurang]');
    const buang = event.target.closest('[data-hapus]');
    if (naik) tambah(naik.dataset.tambah);
    if (turun) kurangi(turun.dataset.kurang);
    if (buang) hapus(buang.dataset.hapus);
  });

  clearEl.addEventListener('click', function () {
    cart = {};
    simpan();
    render();
    tampilkanToast('Keranjang dikosongkan');
  });

  // Sinkron antar tab.
  window.addEventListener('storage', function (event) {
    if (event.key !== KEY) return;
    cart = baca();
    render();
  });

  // Halaman detail: tombol statis diisi id produk oleh produk.js.
  const detailBtn = document.getElementById('dAddToCart');
  if (detailBtn && !detailBtn.dataset.add) {
    const id = new URLSearchParams(window.location.search).get('id');
    if (id) detailBtn.dataset.add = id;
  }

  render();
})();
