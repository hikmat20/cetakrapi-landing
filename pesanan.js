// CetakRapi — alur pesanan: checkout, pembayaran, dan pelacakan pengiriman.
// Data pesanan disimpan di localStorage supaya template bisa dicoba tanpa backend.
// Saat dipindah ke Laravel, ganti bacaTersimpan()/simpanPesanan() dengan endpoint API.

(function () {
  const KUNCI_PESANAN = 'cetakrapi-orders';
  const KUNCI_KERANJANG = 'cetakrapi-cart';
  const GRATIS_ONGKIR_MIN = 500000;
  const WA_NUMBER = '6281234567890';
  const TOKO = {
    nama: 'CetakRapi Workshop',
    alamat: 'Jl. Contoh Rapi No. 21, Bandung, Jawa Barat 40123',
    jam: 'Senin–Jumat 08.00–18.00, Sabtu 08.00–15.00'
  };

  const fmt = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  });
  const rupiah = function (angka) {
    return fmt.format(angka).replace(/\s/g, ' ');
  };

  const el = function (tag, kelas, html) {
    const node = document.createElement(tag);
    if (kelas) node.className = kelas;
    if (html !== undefined) node.innerHTML = html;
    return node;
  };

  const esc = function (teks) {
    return String(teks === undefined || teks === null ? '' : teks)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  };

  const tanggal = function (iso) {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '-';
    return d.toLocaleString('id-ID', {
      day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  };

  /* ---------- penyimpanan ---------- */

  const bacaDaftar = function () {
    try {
      const data = JSON.parse(localStorage.getItem(KUNCI_PESANAN) || '[]');
      return Array.isArray(data) ? data : [];
    } catch (e) {
      return [];
    }
  };

  const simpanPesanan = function (pesanan) {
    const daftar = bacaDaftar().filter(function (p) { return p.id !== pesanan.id; });
    daftar.unshift(pesanan);
    try {
      localStorage.setItem(KUNCI_PESANAN, JSON.stringify(daftar));
    } catch (e) { /* localStorage bisa diblokir */ }
  };

  const cariPesanan = function (id) {
    const cari = String(id || '').trim().toUpperCase();
    if (!cari) return null;
    const ketemu = bacaDaftar().find(function (p) { return p.id.toUpperCase() === cari; });
    if (ketemu) return ketemu;
    if (cari === PESANAN_CONTOH.id) return PESANAN_CONTOH;
    return null;
  };

  const bacaKeranjang = function () {
    try {
      const data = JSON.parse(localStorage.getItem(KUNCI_KERANJANG) || '{}');
      const bersih = {};
      Object.keys(data).forEach(function (id) {
        const produk = window.PRODUK && window.PRODUK.find(function (p) { return p.id === id; });
        const qty = parseInt(data[id], 10);
        if (produk && qty > 0) bersih[id] = Math.min(qty, 999);
      });
      return bersih;
    } catch (e) {
      return {};
    }
  };

  const itemKeranjang = function () {
    const cart = bacaKeranjang();
    return Object.keys(cart).map(function (id) {
      const produk = window.PRODUK.find(function (p) { return p.id === id; });
      return {
        id: id,
        nama: produk.nama,
        harga: produk.harga,
        satuan: produk.satuan,
        gambar: produk.gambar,
        qty: cart[id]
      };
    });
  };

  const subtotalDari = function (items) {
    return items.reduce(function (total, item) { return total + item.harga * item.qty; }, 0);
  };

  /* ---------- data pesanan contoh (untuk halaman lacak) ---------- */

  const PESANAN_CONTOH = {
    id: 'CR-2026-0001',
    dibuat: '2026-11-26T09:12:00+07:00',
    contoh: true,
    status: 'diterima',
    tahap: 4,
    pelanggan: {
      nama: 'Rani Prameswari',
      wa: '0812-3456-7890',
      email: 'rani@contoh.id',
      catatan: 'Tolong pisahkan kartu per nama kalau bisa.'
    },
    items: [
      { id: 'kartu-nama-ac-400', nama: 'Kartu Nama AC 400 gsm', harga: 85000, satuan: 'per 100 pcs', gambar: 'assets/produk-kartu-nama-ac.jpg', qty: 3 },
      { id: 'stiker-vinyl', nama: 'Stiker Vinyl Tahan Air', harga: 65000, satuan: 'per 100 pcs', gambar: 'assets/stiker.jpg', qty: 2 }
    ],
    subtotal: 385000,
    ongkir: 18000,
    total: 403000,
    pengiriman: {
      metode: 'kirim',
      nama: 'JNE',
      layanan: 'REG',
      resi: 'JNE1234567890',
      estimasi: '2–3 hari kerja',
      alamat: 'Jl. Kenanga Raya No. 14, Kel. Cigadung, Bandung 40191'
    },
    pembayaran: {
      metode: 'transfer',
      nama: 'Transfer bank BCA',
      status: 'dibayar'
    },
    riwayat: [
      { waktu: '2026-11-26T09:12:00+07:00', teks: 'Pesanan dibuat dan menunggu pembayaran.' },
      { waktu: '2026-11-26T09:40:00+07:00', teks: 'Pembayaran dikonfirmasi (transfer BCA). Pesanan masuk antrean produksi.' },
      { waktu: '2026-11-26T13:05:00+07:00', teks: 'File disetujui, produksi dimulai di workshop Bandung.' },
      { waktu: '2026-11-27T16:20:00+07:00', teks: 'Produksi selesai. Paket diserahkan ke JNE REG, resi JNE1234567890.' },
      { waktu: '2026-11-27T20:45:00+07:00', teks: 'Paket tiba di hub sortir Bandung.' },
      { waktu: '2026-11-28T08:30:00+07:00', teks: 'Paket dalam perjalanan ke Jakarta Selatan.' },
      { waktu: '2026-11-28T15:10:00+07:00', teks: 'Paket diterima dan ditandatangani Rani Prameswari.' }
    ]
  };

  /* ---------- label status ---------- */

  const tahapan = function (pesanan) {
    const ambil = pesanan.pengiriman && pesanan.pengiriman.metode === 'ambil';
    return [
      'Pesanan dibuat',
      'Pembayaran dikonfirmasi',
      'Diproduksi',
      ambil ? 'Siap diambil' : 'Dikirim',
      'Selesai'
    ];
  };

  const statusBadge = function (pesanan) {
    if (pesanan.tahap >= 4) return { teks: 'Selesai', kelas: 'is-done' };
    if (pesanan.tahap >= 3) return { teks: pesanan.pengiriman.metode === 'ambil' ? 'Siap diambil' : 'Dalam pengiriman', kelas: 'is-progress' };
    if (pesanan.tahap >= 1) return { teks: 'Sedang diproses', kelas: 'is-progress' };
    return { teks: 'Menunggu pembayaran', kelas: 'is-wait' };
  };

  /* ---------- ringkasan pesanan (dipakai di 3 halaman) ---------- */

  const ringkasanItems = function (items) {
    return items.map(function (item) {
      return '' +
        '<li class="ord-item">' +
          '<img src="' + esc(item.gambar) + '" alt="' + esc(item.nama) + '" width="64" height="64" loading="lazy">' +
          '<div class="ord-item-info">' +
            '<strong>' + esc(item.nama) + '</strong>' +
            '<small>' + item.qty + ' × ' + rupiah(item.harga) + ' · ' + esc(item.satuan) + '</small>' +
          '</div>' +
          '<span class="ord-item-total">' + rupiah(item.harga * item.qty) + '</span>' +
        '</li>';
    }).join('');
  };

  const barisBiaya = function (subtotal, ongkir) {
    return '' +
      '<div class="ord-biaya"><span>Subtotal</span><span>' + rupiah(subtotal) + '</span></div>' +
      '<div class="ord-biaya"><span>Ongkos kirim</span><span>' + (ongkir === 0 ? 'Gratis' : rupiah(ongkir)) + '</span></div>' +
      '<div class="ord-biaya ord-biaya-total"><span>Total</span><strong>' + rupiah(subtotal + ongkir) + '</strong></div>';
  };

  /* =========================================================
     HALAMAN CHECKOUT
     ========================================================= */

  const initCheckout = function () {
    const form = document.getElementById('formCheckout');
    const kosong = document.getElementById('checkoutKosong');
    const ringkas = document.getElementById('ringkasan');
    const alamat = document.getElementById('alamatFields');
    const infoToko = document.getElementById('infoToko');
    const galat = document.getElementById('checkoutGalat');
    if (!form || !ringkas) return;

    const items = itemKeranjang();
    if (!items.length) {
      form.hidden = true;
      if (kosong) kosong.hidden = false;
      return;
    }

    const subtotal = subtotalDari(items);

    const radioKirim = function () {
      return form.querySelector('input[name="pengiriman"]:checked');
    };

    const ongkirSekarang = function () {
      const pilihan = radioKirim();
      if (!pilihan) return 0;
      if (pilihan.value === 'ambil') return 0;
      if (subtotal >= GRATIS_ONGKIR_MIN) return 0;
      return parseInt(pilihan.dataset.ongkir, 10) || 0;
    };

    const gambarRingkasan = function () {
      const ongkir = ongkirSekarang();
      const pilihan = radioKirim();
      const metode = pilihan ? pilihan.value : 'ambil';
      let catatanOngkir = '';
      if (metode !== 'ambil' && subtotal >= GRATIS_ONGKIR_MIN) {
        catatanOngkir = '<p class="ord-catatan">Gratis ongkir karena subtotal di atas ' + rupiah(GRATIS_ONGKIR_MIN) + '.</p>';
      }

      ringkas.innerHTML =
        '<h2>Ringkasan pesanan</h2>' +
        '<ul class="ord-items">' + ringkasanItems(items) + '</ul>' +
        barisBiaya(subtotal, ongkir) +
        catatanOngkir +
        '<p class="ord-kirim-info">' +
          '<strong>' + esc(pilihan ? pilihan.dataset.nama : 'Ambil di toko') + '</strong>' +
          '<span>' + esc(pilihan ? pilihan.dataset.estimasi : '') + '</span>' +
        '</p>';
    };

    const syncPengiriman = function () {
      const metode = radioKirim() ? radioKirim().value : 'ambil';
      const kirim = metode !== 'ambil';

      if (alamat) alamat.hidden = !kirim;
      if (infoToko) infoToko.hidden = kirim;

      form.querySelectorAll('.ord-opsi-item').forEach(function (item) {
        const input = item.querySelector('input');
        item.classList.toggle('is-pilih', input.checked);
      });

      // Bayar di toko hanya masuk akal kalau pesanan diambil sendiri.
      const cod = form.querySelector('input[name="pembayaran"][value="cod"]');
      if (cod) {
        cod.disabled = kirim;
        if (kirim && cod.checked) {
          form.querySelector('input[name="pembayaran"][value="transfer"]').checked = true;
        }
        const label = cod.closest('.ord-opsi-item');
        if (label) label.classList.toggle('is-mati', kirim);
      }

      gambarRingkasan();
    };

    form.addEventListener('change', function (event) {
      if (event.target.name === 'pengiriman' || event.target.name === 'pembayaran') syncPengiriman();
    });

    syncPengiriman();

    const wajib = function (id) {
      const input = document.getElementById(id);
      if (!input) return true;
      const isi = input.value.trim();
      input.toggleAttribute('aria-invalid', isi === '');
      return isi !== '';
    };

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      const metode = radioKirim() ? radioKirim().value : 'ambil';
      const kirim = metode !== 'ambil';

      let valid = true;
      ['nama', 'wa'].forEach(function (id) { if (!wajib(id)) valid = false; });
      if (kirim) {
        ['alamat', 'kota', 'kodepos'].forEach(function (id) { if (!wajib(id)) valid = false; });
      }

      if (galat) {
        galat.hidden = valid;
        if (!valid) galat.textContent = 'Lengkapi dulu data yang ditandai, ya.';
      }
      if (!valid) {
        const salah = form.querySelector('[aria-invalid="true"]');
        if (salah) salah.focus();
        return;
      }

      const pilihan = radioKirim();
      const bayar = form.querySelector('input[name="pembayaran"]:checked');
      const ongkir = ongkirSekarang();
      const sekarang = new Date();
      const nomor = 'CR-' + String(sekarang.getFullYear()).slice(2) +
        String(sekarang.getMonth() + 1).padStart(2, '0') + '-' +
        String(Math.floor(1000 + Math.random() * 9000));

      const labelBayar = {
        transfer: 'Transfer bank BCA',
        qris: 'QRIS',
        ewallet: 'E-wallet (GoPay/OVO/DANA)',
        cod: 'Bayar di toko'
      };

      const pesanan = {
        id: nomor,
        dibuat: sekarang.toISOString(),
        status: 'menunggu-pembayaran',
        tahap: 0,
        pelanggan: {
          nama: document.getElementById('nama').value.trim(),
          wa: document.getElementById('wa').value.trim(),
          email: (document.getElementById('email') || {}).value ? document.getElementById('email').value.trim() : '',
          catatan: (document.getElementById('catatan') || {}).value ? document.getElementById('catatan').value.trim() : ''
        },
        items: items,
        subtotal: subtotal,
        ongkir: ongkir,
        total: subtotal + ongkir,
        pengiriman: {
          metode: kirim ? 'kirim' : 'ambil',
          nama: pilihan ? pilihan.dataset.nama : 'Ambil di toko',
          layanan: pilihan ? pilihan.dataset.layanan : '',
          resi: '',
          estimasi: pilihan ? pilihan.dataset.estimasi : '',
          alamat: kirim
            ? [
                document.getElementById('alamat').value.trim(),
                document.getElementById('kota').value.trim(),
                document.getElementById('kodepos').value.trim()
              ].join(', ')
            : TOKO.alamat
        },
        pembayaran: {
          metode: bayar ? bayar.value : 'transfer',
          nama: bayar ? labelBayar[bayar.value] : labelBayar.transfer,
          status: 'menunggu'
        },
        riwayat: [
          { waktu: sekarang.toISOString(), teks: 'Pesanan dibuat dan menunggu pembayaran.' }
        ]
      };

      simpanPesanan(pesanan);
      try { localStorage.removeItem(KUNCI_KERANJANG); } catch (e) { /* diblokir */ }
      window.location.href = 'pembayaran.html?order=' + encodeURIComponent(nomor);
    });
  };

  /* =========================================================
     HALAMAN PEMBAYARAN
     ========================================================= */

  const initPembayaran = function () {
    const isi = document.getElementById('bayarIsi');
    if (!isi) return;

    const id = new URLSearchParams(window.location.search).get('order');
    const pesanan = cariPesanan(id);

    if (!pesanan) {
      isi.innerHTML =
        '<div class="ord-panel ord-kosong">' +
          '<h2>Pesanan tidak ditemukan</h2>' +
          '<p>Nomor pesanan <strong>' + esc(id || '-') + '</strong> tidak ada di perangkat ini. ' +
          'Kalau Anda baru menyelesaikan checkout, buka halaman checkout lagi.</p>' +
          '<div class="ord-aksi"><a class="btn btn-accent" href="checkout.html">Kembali ke checkout</a>' +
          '<a class="btn btn-ghost" href="riwayat.html">Riwayat pesanan</a>' +
          '<a class="btn btn-ghost" href="lacak.html">Lacak pesanan</a></div>' +
        '</div>';
      return;
    }

    const badge = statusBadge(pesanan);
    const sudah = pesanan.status === 'menunggu-verifikasi' || pesanan.pembayaran.status === 'dibayar';

    const instruksi = function () {
      const metode = pesanan.pembayaran.metode;
      if (metode === 'qris') {
        return '' +
          '<div class="ord-qr-wrap">' +
            '<div class="ord-qr" id="qrDemo" role="img" aria-label="Contoh kode QRIS"></div>' +
            '<p class="ord-qr-note">Contoh kode QRIS. Di toko asli, ganti dengan gambar QRIS resmi dari bank Anda.</p>' +
          '</div>' +
          '<p>Buka aplikasi bank atau e-wallet, pilih <strong>Bayar dengan QRIS</strong>, lalu pindai kode di samping. Nominal sudah terisi otomatis.</p>';
      }
      if (metode === 'ewallet') {
        return '' +
          '<p>Kirim ke nomor e-wallet berikut, lalu simpan bukti transfer.</p>' +
          '<div class="ord-nomor"><span class="ord-nomor-label">GoPay / OVO / DANA</span>' +
            '<strong>0812-3456-7890</strong><span class="ord-nomor-sub">a.n. CetakRapi</span>' +
            '<button class="ord-salin" type="button" data-salin="081234567890">Salin nomor</button>' +
          '</div>';
      }
      if (metode === 'cod') {
        return '' +
          '<p>Tidak perlu membayar sekarang. Tunjukkan nomor pesanan di kasir saat mengambil pesanan.</p>' +
          '<div class="ord-nomor"><span class="ord-nomor-label">Nomor pesanan</span>' +
            '<strong>' + esc(pesanan.id) + '</strong>' +
            '<span class="ord-nomor-sub">Bayar saat ambil di ' + esc(TOKO.nama) + '</span>' +
          '</div>' +
          '<p class="ord-kecil">' + esc(TOKO.alamat) + '<br>' + esc(TOKO.jam) + '</p>';
      }
      return '' +
        '<p>Transfer tepat sebesar total di bawah ke rekening berikut.</p>' +
        '<div class="ord-nomor"><span class="ord-nomor-label">BCA · Virtual Account</span>' +
          '<strong>8808 1234 5678 9012</strong><span class="ord-nomor-sub">a.n. CV Cetak Rapi</span>' +
          '<button class="ord-salin" type="button" data-salin="8808123456789012">Salin nomor</button>' +
        '</div>' +
        '<p class="ord-kecil">Bisa juga lewat m-BCA → m-Transfer → BCA Virtual Account.</p>';
    };

    isi.innerHTML =
      '<div class="ord-col">' +
        '<div class="ord-panel">' +
          '<div class="ord-panel-head">' +
            '<div><p class="ord-kicker">Langkah 2 dari 3</p><h2>' + (sudah ? 'Pembayaran diterima' : 'Selesaikan pembayaran') + '</h2></div>' +
            '<span class="ord-badge ' + (sudah ? 'is-progress' : badge.kelas) + '">' + (sudah ? 'Menunggu verifikasi admin' : badge.teks) + '</span>' +
          '</div>' +
          '<div class="ord-total-besar">' +
            '<span>Total yang harus dibayar</span>' +
            '<strong>' + rupiah(pesanan.total) + '</strong>' +
            '<small>' + esc(pesanan.pembayaran.nama) + ' · Nomor pesanan <b>' + esc(pesanan.id) + '</b></small>' +
          '</div>' +
          (sudah
            ? '<div class="ord-sukses">' +
                '<strong>Terima kasih! Pembayaran Anda sedang kami verifikasi.</strong>' +
                '<p>Biasanya kurang dari 30 menit pada jam kerja. Status produksi bisa dipantau di halaman lacak pesanan.</p>' +
              '</div>'
            : '<div class="ord-instruksi">' + instruksi() + '</div>') +
        '</div>' +

        '<div class="ord-panel">' +
          '<h2>Rincian pesanan</h2>' +
          '<ul class="ord-items">' + ringkasanItems(pesanan.items) + '</ul>' +
          barisBiaya(pesanan.subtotal, pesanan.ongkir) +
          '<div class="ord-rinci-kirim">' +
            '<div><span>Penerima</span><strong>' + esc(pesanan.pelanggan.nama) + '</strong></div>' +
            '<div><span>WhatsApp</span><strong>' + esc(pesanan.pelanggan.wa) + '</strong></div>' +
            '<div><span>' + (pesanan.pengiriman.metode === 'ambil' ? 'Diambil di' : 'Dikirim ke') + '</span>' +
              '<strong>' + esc(pesanan.pengiriman.alamat) + '</strong></div>' +
            '<div><span>Pengiriman</span><strong>' + esc(pesanan.pengiriman.nama) +
              (pesanan.pengiriman.layanan ? ' · ' + esc(pesanan.pengiriman.layanan) : '') + '</strong>' +
              '<small>' + esc(pesanan.pengiriman.estimasi) + '</small></div>' +
            (pesanan.pelanggan.catatan ? '<div><span>Catatan</span><strong>' + esc(pesanan.pelanggan.catatan) + '</strong></div>' : '') +
          '</div>' +
        '</div>' +
      '</div>' +

      '<aside class="ord-col ord-side">' +
        '<div class="ord-panel ord-batas">' +
          (sudah
            ? '<h2>Status pesanan</h2><p class="ord-kecil">Pembayaran sedang diverifikasi admin. Kami kabari lewat WhatsApp kalau ada yang perlu dilengkapi.</p>'
            : '<h2>Bayar sebelum</h2><p class="ord-countdown" id="countdown">24:00:00</p>' +
              '<p class="ord-kecil">Setelah batas waktu, pesanan otomatis dibatalkan dan file tidak diproduksi.</p>') +
          '<div class="ord-aksi ord-aksi-tumpuk">' +
            (sudah
              ? '<a class="btn btn-accent btn-block" href="lacak.html?order=' + encodeURIComponent(pesanan.id) + '">Lacak pesanan</a>'
              : '<button class="btn btn-accent btn-block" id="btnLunas" type="button">Saya sudah bayar</button>') +
            '<a class="btn btn-ghost btn-block" href="' + waLink(pesanan) + '" target="_blank" rel="noopener">Tanya admin via WhatsApp</a>' +
          '</div>' +
        '</div>' +
        '<div class="ord-panel ord-bantuan">' +
          '<h3>Butuh bantuan?</h3>' +
          '<p>Kirim bukti transfer atau tanya status ke admin. Sertakan nomor pesanan <strong>' + esc(pesanan.id) + '</strong>.</p>' +
          '<a href="https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent('Halo CetakRapi, saya mau tanya pesanan ' + pesanan.id) + '" target="_blank" rel="noopener">0812-3456-7890</a>' +
          '<p class="ord-kecil"><a href="riwayat.html">Lihat riwayat pesanan</a></p>' +
        '</div>' +
      '</aside>';

    gambarQr();

    // Tombol salin nomor rekening / e-wallet.
    isi.addEventListener('click', function (event) {
      const salin = event.target.closest('[data-salin]');
      if (!salin) return;
      const teks = salin.dataset.salin;
      const berhasil = function () {
        const asli = 'Salin nomor';
        salin.textContent = 'Tersalin ✓';
        setTimeout(function () { salin.textContent = asli; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(teks).then(berhasil, function () {});
      } else {
        const sementara = document.createElement('textarea');
        sementara.value = teks;
        document.body.appendChild(sementara);
        sementara.select();
        try { document.execCommand('copy'); berhasil(); } catch (e) { /* diabaikan */ }
        sementara.remove();
      }
    });

    // Hitung mundur 24 jam dari pesanan dibuat.
    const countdown = document.getElementById('countdown');
    if (countdown) {
      const batas = new Date(pesanan.dibuat).getTime() + 24 * 60 * 60 * 1000;
      let timer = null;
      const tick = function () {
        const sisa = batas - Date.now();
        if (sisa <= 0) {
          countdown.textContent = 'Waktu habis';
          countdown.classList.add('is-habis');
          if (timer) clearInterval(timer);
          return;
        }
        const jam = Math.floor(sisa / 3600000);
        const menit = Math.floor((sisa % 3600000) / 60000);
        const detik = Math.floor((sisa % 60000) / 1000);
        countdown.textContent = [jam, menit, detik].map(function (n) {
          return String(n).padStart(2, '0');
        }).join(':');
      };
      tick();
      timer = setInterval(tick, 1000);
    }

    // Konfirmasi pembayaran (di template ini hanya menyimpan status).
    const lunas = document.getElementById('btnLunas');
    if (lunas) {
      lunas.addEventListener('click', function () {
        const waktu = new Date().toISOString();
        const terbaru = cariPesanan(pesanan.id) || pesanan;
        terbaru.status = 'menunggu-verifikasi';
        terbaru.tahap = Math.max(terbaru.tahap, 1);
        terbaru.pembayaran.status = 'menunggu-verifikasi';
        terbaru.riwayat = terbaru.riwayat.concat([
          { waktu: waktu, teks: 'Konfirmasi pembayaran dikirim pembeli. Menunggu verifikasi admin.' }
        ]);
        simpanPesanan(terbaru);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        initPembayaran();
      });
    }
  };

  const waLink = function (pesanan) {
    const teks = 'Halo CetakRapi, saya mau tanya pesanan ' + pesanan.id + ' (' + pesanan.pelanggan.nama + ').';
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(teks);
  };

  const gambarQr = function () {
    const kotak = document.getElementById('qrDemo');
    if (!kotak) return;
    const ukuran = 21;
    const sel = 6;
    let isi = '';
    const aktif = function (x, y) {
      // Sudut penanda QR.
      const sudut = function (ox, oy) {
        if (x >= ox && x < ox + 7 && y >= oy && y < oy + 7) {
          const tepi = x === ox || x === ox + 6 || y === oy || y === oy + 6;
          const tengah = x >= ox + 2 && x <= ox + 4 && y >= oy + 2 && y <= oy + 4;
          return tepi || tengah;
        }
        return null;
      };
      const kiriAtas = sudut(0, 0);
      if (kiriAtas !== null) return kiriAtas;
      const kananAtas = sudut(ukuran - 7, 0);
      if (kananAtas !== null) return kananAtas;
      const kiriBawah = sudut(0, ukuran - 7);
      if (kiriBawah !== null) return kiriBawah;
      return ((x * 7 + y * 13 + ((x * y) % 5)) % 3) === 0;
    };
    for (let y = 0; y < ukuran; y += 1) {
      for (let x = 0; x < ukuran; x += 1) {
        if (aktif(x, y)) {
          isi += '<rect x="' + (x * sel) + '" y="' + (y * sel) + '" width="' + sel + '" height="' + sel + '"/>';
        }
      }
    }
    kotak.innerHTML = '<svg viewBox="0 0 ' + (ukuran * sel) + ' ' + (ukuran * sel) + '" fill="currentColor" aria-hidden="true">' + isi + '</svg>';
  };

  /* =========================================================
     HALAMAN LACAK PESANAN
     ========================================================= */

  const initLacak = function () {
    const form = document.getElementById('formLacak');
    const input = document.getElementById('lacakInput');
    const hasil = document.getElementById('lacakHasil');
    if (!form || !input || !hasil) return;

    const cari = function (id) {
      if (!id) {
        hasil.innerHTML = '<div class="ord-panel ord-kosong"><h2>Masukkan nomor pesanan</h2><p>Nomor pesanan terdiri dari kode CR, bulan, dan 4 angka. Contoh: CR-2026-0001.</p></div>';
        return;
      }
      const pesanan = cariPesanan(id);
      if (!pesanan) {
        hasil.innerHTML =
          '<div class="ord-panel ord-kosong">' +
            '<h2>Pesanan tidak ditemukan</h2>' +
            '<p>Kami tidak menemukan pesanan <strong>' + esc(id) + '</strong>. Cek kembali nomor pesanan di halaman pembayaran atau WhatsApp admin.</p>' +
            '<div class="ord-aksi"><a class="btn btn-ghost" href="https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent('Halo, saya mau cek pesanan ' + id) + '" target="_blank" rel="noopener">Tanya admin</a>' +
            '<button class="btn btn-accent" type="button" data-contoh="' + PESANAN_CONTOH.id + '">Lihat contoh pelacakan</button></div>' +
          '</div>';
        return;
      }
      hasil.innerHTML = renderLacak(pesanan);
    };

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      cari(input.value.trim());
    });

    hasil.addEventListener('click', function (event) {
      const contoh = event.target.closest('[data-contoh]');
      if (contoh) {
        input.value = contoh.dataset.contoh;
        cari(contoh.dataset.contoh);
      }
      const salin = event.target.closest('[data-salin]');
      if (salin) {
        const teks = salin.dataset.salin;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(teks).then(function () {
            salin.textContent = 'Tersalin ✓';
            setTimeout(function () { salin.textContent = 'Salin resi'; }, 1600);
          }, function () {});
        }
      }
    });

    const urlId = new URLSearchParams(window.location.search).get('order');
    if (urlId) {
      input.value = urlId;
      cari(urlId);
    }
  };

  const renderLacak = function (pesanan) {
    const langkah = tahapan(pesanan);
    const badge = statusBadge(pesanan);
    const kurir = pesanan.pengiriman;
    const daftarRiwayat = pesanan.riwayat.slice().reverse();

    const terakhir = langkah.length - 1;
    const stepper = langkah.map(function (label, index) {
      const selesai = index < pesanan.tahap || (index === terakhir && pesanan.tahap >= terakhir);
      const aktif = index === pesanan.tahap && pesanan.tahap < terakhir;
      return '<li class="' + (selesai ? 'is-selesai' : '') + (aktif ? ' is-aktif' : '') + '">' +
        '<span class="ord-dot" aria-hidden="true">' + (selesai ? '✓' : index + 1) + '</span>' +
        '<span class="ord-step-label">' + esc(label) + '</span>' +
      '</li>';
    }).join('');

    const infoKirim = kurir.metode === 'ambil'
      ? '<div><span>Pengambilan</span><strong>Ambil di toko</strong><small>' + esc(TOKO.alamat) + '</small></div>' +
        '<div><span>Jam buka</span><strong>' + esc(TOKO.jam) + '</strong></div>'
      : '<div><span>Kurir</span><strong>' + esc(kurir.nama) + (kurir.layanan ? ' · ' + esc(kurir.layanan) : '') + '</strong><small>' + esc(kurir.estimasi) + '</small></div>' +
        '<div><span>Nomor resi</span><strong class="ord-resi">' +
          (kurir.resi
            ? esc(kurir.resi) + ' <button class="ord-salin" type="button" data-salin="' + esc(kurir.resi) + '">Salin resi</button>'
            : 'Terbit setelah paket diserahkan ke kurir') +
        '</strong></div>' +
        '<div><span>Alamat tujuan</span><strong>' + esc(kurir.alamat) + '</strong></div>';

    return '' +
      '<div class="ord-lacak-head">' +
        '<div>' +
          '<p class="ord-kicker">Nomor pesanan</p>' +
          '<h2>' + esc(pesanan.id) + '</h2>' +
          '<p class="ord-kecil">Dibuat ' + tanggal(pesanan.dibuat) + (pesanan.contoh ? ' · data contoh' : '') + '</p>' +
        '</div>' +
        '<span class="ord-badge ' + badge.kelas + '">' + badge.teks + '</span>' +
      '</div>' +

      '<div class="ord-panel ord-stepper-panel">' +
        '<ol class="ord-stepper">' + stepper + '</ol>' +
      '</div>' +

      '<div class="ord-lacak-grid">' +
        '<div class="ord-panel">' +
          '<h2>Riwayat perjalanan</h2>' +
          '<ol class="ord-timeline">' +
            daftarRiwayat.map(function (item, index) {
              return '<li class="' + (index === 0 ? 'is-baru' : '') + '">' +
                '<span class="ord-tl-dot" aria-hidden="true"></span>' +
                '<div><strong>' + esc(item.teks) + '</strong><small>' + tanggal(item.waktu) + '</small></div>' +
              '</li>';
            }).join('') +
          '</ol>' +
        '</div>' +
        '<aside class="ord-panel ord-detail-kirim">' +
          '<h2>Detail pengiriman</h2>' +
          infoKirim +
          '<h3>Isi pesanan</h3>' +
          '<ul class="ord-items ord-items-kecil">' + ringkasanItems(pesanan.items) + '</ul>' +
          barisBiaya(pesanan.subtotal, pesanan.ongkir) +
          '<a class="btn btn-ghost btn-block" href="' + waLink(pesanan) + '" target="_blank" rel="noopener">Tanya admin</a>' +
        '</aside>' +
      '</div>';
  };

  /* =========================================================
     HALAMAN RIWAYAT PESANAN
     ========================================================= */

  const kartuRiwayat = function (pesanan) {
    const badge = statusBadge(pesanan);
    const items = pesanan.items || [];
    const jumlah = items.reduce(function (total, item) { return total + item.qty; }, 0);
    const belumBayar = (pesanan.tahap || 0) === 0 && pesanan.status !== 'menunggu-verifikasi';
    const kirim = pesanan.pengiriman || {};

    const judul = items.slice(0, 2).map(function (item) { return item.nama; }).join(', ') +
      (items.length > 2 ? ' +' + (items.length - 2) + ' produk lain' : '') || 'Pesanan cetak';

    const metodeKirim = kirim.metode === 'ambil'
      ? 'Ambil di toko' +
        (pesanan.pengiriman ? ' · ' + esc(TOKO.nama) : '')
      : [kirim.nama, kirim.layanan].filter(Boolean).join(' · ') + ' ke ' + esc(kirim.alamat || '-');

    const gambar = items.slice(0, 4).map(function (item) {
      return '<img src="' + esc(item.gambar) + '" alt="" width="44" height="44" loading="lazy">';
    }).join('') + (items.length > 4 ? '<span class="ord-riw-lebih">+' + (items.length - 4) + '</span>' : '');

    const aksi = belumBayar
      ? '<a class="btn btn-accent" href="pembayaran.html?order=' + encodeURIComponent(pesanan.id) + '">Bayar sekarang</a>' +
        '<a class="btn btn-ghost" href="lacak.html?order=' + encodeURIComponent(pesanan.id) + '">Lihat detail</a>'
      : '<a class="btn btn-accent" href="lacak.html?order=' + encodeURIComponent(pesanan.id) + '">Lacak pesanan</a>' +
        '<a class="btn btn-ghost" href="' + waLink(pesanan) + '" target="_blank" rel="noopener">Tanya admin</a>';

    return '' +
      '<li class="ord-riw-item">' +
        '<div class="ord-riw-item-head">' +
          '<div>' +
            '<strong class="ord-riw-id">' + esc(pesanan.id) + '</strong>' +
            '<span class="ord-riw-waktu">Dibuat ' + tanggal(pesanan.dibuat) + '</span>' +
          '</div>' +
          '<span class="ord-badge ' + badge.kelas + '">' + badge.teks + '</span>' +
        '</div>' +
        '<div class="ord-riw-item-body">' +
          (gambar ? '<div class="ord-riw-thumbs">' + gambar + '</div>' : '') +
          '<div class="ord-riw-info">' +
            '<strong>' + esc(judul) + '</strong>' +
            '<small>' + jumlah + ' item · ' + esc(pesanan.pelanggan ? pesanan.pelanggan.nama : '') + '</small>' +
            '<small>' + metodeKirim + '</small>' +
          '</div>' +
          '<div class="ord-riw-total"><span>Total</span><strong>' + rupiah(pesanan.total || 0) + '</strong></div>' +
        '</div>' +
        '<div class="ord-riw-aksi">' + aksi + '</div>' +
      '</li>';
  };

  const kelompokRiwayat = function (pesanan) {
    if ((pesanan.tahap || 0) >= 4) return 'selesai';
    if ((pesanan.tahap || 0) === 0 && pesanan.status !== 'menunggu-verifikasi') return 'belum-bayar';
    return 'diproses';
  };

  const FILTER_RIWAYAT = [
    { id: 'semua', label: 'Semua' },
    { id: 'belum-bayar', label: 'Belum dibayar' },
    { id: 'diproses', label: 'Sedang diproses' },
    { id: 'selesai', label: 'Selesai' }
  ];

  const initRiwayat = function () {
    const isi = document.getElementById('riwayatIsi');
    const ringkas = document.getElementById('riwayatRingkas');
    if (!isi) return;

    const semua = bacaDaftar().slice().sort(function (a, b) {
      return new Date(b.dibuat).getTime() - new Date(a.dibuat).getTime();
    });

    if (!semua.length) {
      if (ringkas) ringkas.innerHTML = '';
      isi.innerHTML =
        '<div class="ord-panel ord-kosong">' +
          '<h2>Belum ada pesanan di perangkat ini</h2>' +
          '<p>Setiap pesanan yang dibuat lewat halaman checkout akan muncul di sini, lengkap dengan nomor, status, dan tombol untuk membukanya lagi.</p>' +
          '<div class="ord-aksi"><a class="btn btn-accent" href="produk.html">Lihat produk</a>' +
          '<a class="btn btn-ghost" href="lacak.html?order=' + encodeURIComponent(PESANAN_CONTOH.id) + '">Coba lacak contoh</a></div>' +
        '</div>';
      return;
    }

    const berjalan = semua.filter(function (p) { return (p.tahap || 0) < 4; });
    const total = semua.reduce(function (jumlah, p) { return jumlah + (p.total || 0); }, 0);

    if (ringkas) {
      ringkas.innerHTML =
        '<div class="ord-riw-stat"><span>Total pesanan</span><strong>' + semua.length + '</strong><small>tersimpan di perangkat ini</small></div>' +
        '<div class="ord-riw-stat"><span>Sedang berjalan</span><strong>' + berjalan.length + '</strong><small>belum selesai</small></div>' +
        '<div class="ord-riw-stat"><span>Total belanja</span><strong>' + rupiah(total) + '</strong><small>semua pesanan</small></div>';
    }

    let filterAktif = 'semua';

    const jumlahKelompok = function (id) {
      if (id === 'semua') return semua.length;
      return semua.filter(function (p) { return kelompokRiwayat(p) === id; }).length;
    };

    const tombolFilter = function (item) {
      return '<button class="ord-riw-chip" type="button" data-filter="' + item.id + '" aria-pressed="' +
        (filterAktif === item.id ? 'true' : 'false') + '">' +
        esc(item.label) + ' <span>' + jumlahKelompok(item.id) + '</span>' +
      '</button>';
    };

    const daftarFilter = function () {
      return filterAktif === 'semua'
        ? semua
        : semua.filter(function (p) { return kelompokRiwayat(p) === filterAktif; });
    };

    isi.innerHTML =
      '<div class="ord-riw-filter" role="group" aria-label="Filter riwayat pesanan">' +
        FILTER_RIWAYAT.map(tombolFilter).join('') +
      '</div>' +
      '<div class="ord-riw-head">' +
        '<h2 id="riwayatJudul">' + semua.length + ' pesanan</h2>' +
        '<p class="ord-kecil">Diurutkan dari yang terbaru. Data tersimpan di browser perangkat ini, jadi tetap ada selama data situs tidak dihapus.</p>' +
      '</div>' +
      '<div id="riwayatDaftar"></div>';

    const judul = document.getElementById('riwayatJudul');
    const wadah = document.getElementById('riwayatDaftar');
    const barFilter = isi.querySelector('.ord-riw-filter');

    const gambarDaftar = function () {
      const daftar = daftarFilter();
      judul.textContent = daftar.length + ' pesanan';

      if (!daftar.length) {
        wadah.innerHTML =
          '<div class="ord-panel ord-kosong">' +
            '<h2>Tidak ada pesanan di filter ini</h2>' +
            '<p>Belum ada pesanan dengan status ini di perangkat Anda. Coba lihat semua pesanan atau mulai pesanan baru.</p>' +
            '<div class="ord-aksi">' +
              '<button class="btn btn-ghost" type="button" data-filter="semua">Lihat semua pesanan</button>' +
              '<a class="btn btn-accent" href="produk.html">Lihat produk</a>' +
            '</div>' +
          '</div>';
        return;
      }

      wadah.innerHTML = '<ul class="ord-riw-list">' + daftar.map(kartuRiwayat).join('') + '</ul>';
    };

    const terapkanFilter = function (id) {
      filterAktif = id;
      barFilter.querySelectorAll('[data-filter]').forEach(function (tombol) {
        tombol.setAttribute('aria-pressed', tombol.dataset.filter === id ? 'true' : 'false');
      });
      gambarDaftar();
    };

    isi.addEventListener('click', function (event) {
      const tombol = event.target.closest('[data-filter]');
      if (!tombol) return;
      terapkanFilter(tombol.dataset.filter);
      judul.scrollIntoView({ block: 'nearest' });
    });

    gambarDaftar();
  };

  /* ---------- mulai ---------- */

  const halaman = document.body.getAttribute('data-pesanan');
  if (halaman === 'checkout') initCheckout();
  if (halaman === 'pembayaran') initPembayaran();
  if (halaman === 'lacak') initLacak();
  if (halaman === 'riwayat') initRiwayat();
})();
