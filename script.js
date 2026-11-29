// CetakRapi — interaksi kecil: menu mobile, bayangan nav, dan tahun footer.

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

  // Pemilih palet warna: oranye & krem (default) atau biru tua & emas.
  const paletteBtn = document.getElementById('paletteBtn');
  const paletteMenu = document.getElementById('paletteMenu');
  if (paletteBtn && paletteMenu) {
    const root = document.documentElement;
    const items = paletteMenu.querySelectorAll('[data-palette-option]');

    const terapkanPalet = function (nama, simpan) {
      if (nama === 'navy') {
        root.setAttribute('data-palette', 'navy');
      } else {
        root.removeAttribute('data-palette');
      }
      items.forEach(function (item) {
        item.setAttribute('aria-checked', String(item.dataset.paletteOption === nama));
      });
      if (simpan) {
        try { localStorage.setItem('cetakrapi-palette', nama); } catch (e) { /* diblokir */ }
      }
    };

    const paletAktif = function () {
      return root.getAttribute('data-palette') === 'navy' ? 'navy' : 'warm';
    };

    const tutupMenu = function () {
      paletteMenu.hidden = true;
      paletteBtn.setAttribute('aria-expanded', 'false');
    };

    const bukaMenu = function () {
      paletteMenu.hidden = false;
      paletteBtn.setAttribute('aria-expanded', 'true');
    };

    terapkanPalet(paletAktif(), false);

    paletteBtn.addEventListener('click', function (event) {
      event.stopPropagation();
      if (paletteMenu.hidden) bukaMenu(); else tutupMenu();
    });

    items.forEach(function (item) {
      item.addEventListener('click', function () {
        terapkanPalet(item.dataset.paletteOption, true);
        tutupMenu();
        paletteBtn.focus();
      });
    });

    document.addEventListener('click', function (event) {
      if (paletteMenu.hidden) return;
      if (paletteMenu.contains(event.target) || paletteBtn.contains(event.target)) return;
      tutupMenu();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !paletteMenu.hidden) {
        tutupMenu();
        paletteBtn.focus();
      }
    });
  }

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
