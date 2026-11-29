// CetakRapi — interaksi kecil: menu mobile, bayangan nav, tahun footer,
// mode gelap, pemilih palet warna (10 pilihan) dan pemilih font (10 pilihan).

(function () {
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');

  if (toggle && links) {
    toggle.addEventListener('click', function () {
      const open = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    });

    links.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        links.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Buka menu');
      });
    });
  }

  if (nav) {
    const onScroll = function () {
      nav.classList.toggle('is-stuck', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  // Tombol mode gelap: status disimpan di localStorage.
  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    const root = document.documentElement;

    const syncTheme = function () {
      const dark = root.getAttribute('data-theme') === 'dark';
      themeBtn.setAttribute('aria-pressed', String(dark));
      themeBtn.setAttribute('aria-label', dark ? 'Nonaktifkan mode gelap' : 'Aktifkan mode gelap');
      themeBtn.setAttribute('title', dark ? 'Mode terang' : 'Mode gelap');
    };

    syncTheme();

    themeBtn.addEventListener('click', function () {
      const dark = root.getAttribute('data-theme') === 'dark';
      if (dark) {
        root.removeAttribute('data-theme');
      } else {
        root.setAttribute('data-theme', 'dark');
      }
      try {
        localStorage.setItem('cetakrapi-theme', dark ? 'light' : 'dark');
      } catch (e) { /* localStorage bisa diblokir */ }
      syncTheme();
    });
  }

  // Pemilih tampilan: satu penangan untuk palet warna dan jenis font.
  const buatPemilih = function (config) {
    const btn = document.getElementById(config.buttonId);
    const menu = document.getElementById(config.menuId);
    if (!btn || !menu) return;

    const root = document.documentElement;
    const items = menu.querySelectorAll('[' + config.optionAttr + ']');

    const terapkan = function (nama, simpan) {
      if (nama === config.bawaan) {
        root.removeAttribute(config.attr);
      } else {
        root.setAttribute(config.attr, nama);
      }
      items.forEach(function (item) {
        item.setAttribute('aria-checked', String(item.getAttribute(config.optionAttr) === nama));
      });
      if (simpan) {
        try { localStorage.setItem(config.storageKey, nama); } catch (e) { /* diblokir */ }
      }
    };

    const aktif = function () {
      return root.getAttribute(config.attr) || config.bawaan;
    };

    const tutupMenu = function () {
      menu.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
    };

    const bukaMenu = function () {
      menu.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
    };

    terapkan(aktif(), false);

    btn.addEventListener('click', function (event) {
      event.stopPropagation();
      if (menu.hidden) bukaMenu(); else tutupMenu();
    });

    items.forEach(function (item) {
      item.addEventListener('click', function () {
        terapkan(item.getAttribute(config.optionAttr), true);
        tutupMenu();
        btn.focus();
      });
    });

    document.addEventListener('click', function (event) {
      if (menu.hidden) return;
      if (menu.contains(event.target) || btn.contains(event.target)) return;
      tutupMenu();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape' || menu.hidden) return;
      tutupMenu();
      btn.focus();
    });
  };

  // Tambahan: tombol Esc di dalam menu juga menutup semua menu terbuka.
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    document.querySelectorAll('.palette-menu').forEach(function (menu) {
      if (!menu.hidden) menu.hidden = true;
    });
    document.querySelectorAll('.palette-btn').forEach(function (btn) {
      btn.setAttribute('aria-expanded', 'false');
    });
  });

  buatPemilih({
    buttonId: 'paletteBtn',
    menuId: 'paletteMenu',
    attr: 'data-palette',
    optionAttr: 'data-palette-option',
    storageKey: 'cetakrapi-palette',
    bawaan: 'warm'
  });

  buatPemilih({
    buttonId: 'fontBtn',
    menuId: 'fontMenu',
    attr: 'data-font',
    optionAttr: 'data-font-option',
    storageKey: 'cetakrapi-font',
    bawaan: 'jakarta'
  });

  // Halaman kontak: susun pesan WhatsApp dari isian form.
  const waForm = document.getElementById('waForm');
  if (waForm) {
    waForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const nama = document.getElementById('nama');
      const isi = function (id) {
        const el = document.getElementById(id);
        return el && el.value.trim() ? el.value.trim() : '-';
      };

      if (nama && !nama.value.trim()) {
        nama.focus();
        nama.setAttribute('aria-invalid', 'true');
        return;
      } else if (nama) {
        nama.removeAttribute('aria-invalid');
      }

      const pesan = [
        'Halo CetakRapi, saya mau tanya soal cetak.',
        '',
        'Nama: ' + isi('nama'),
        'Kebutuhan: ' + isi('kebutuhan'),
        'Perkiraan jumlah: ' + isi('jumlah'),
        'Tenggat: ' + isi('tenggat'),
        '',
        'Detail: ' + isi('pesan')
      ].join('\n');

      window.open(
        'https://wa.me/6281234567890?text=' + encodeURIComponent(pesan),
        '_blank',
        'noopener'
      );
    });
  }
})();
