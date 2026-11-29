// CetakRapi — katalog produk (filter alfabet, kategori, sortir harga) & halaman detail produk.

(function () {
  const rupiah = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  });

  const formatHarga = function (angka) {
    return rupiah.format(angka).replace(/\s/g, ' ');
  };

  const kategoriNama = function (slug) {
    const found = (window.KATEGORI || []).find(function (k) { return k.slug === slug; });
    return found ? found.nama : slug;
  };

  const waLink = function (pesan) {
    return 'https://wa.me/6281234567890?text=' + encodeURIComponent(pesan);
  };

  const esc = function (teks) {
    return String(teks).replace(/[&<>"']/g, function (kar) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[kar];
    });
  };

  const params = new URLSearchParams(window.location.search);

  /* ---------------- Katalog ---------------- */

  const grid = document.getElementById('productGrid');
  if (grid && window.PRODUK) {
    const slugValid = function (slug) {
      return (window.KATEGORI || []).some(function (k) { return k.slug === slug; });
    };

    // URL lama (?kategori=banner) dan daftar baru (?kategori=banner,stiker) sama-sama diterima.
    const bacaKategori = function () {
      const nilai = params.getAll('kategori').join(',').split(',');
      const bersih = nilai
        .map(function (s) { return s.trim(); })
        .filter(function (s) { return s && s !== 'semua' && slugValid(s); });
      return bersih.filter(function (s, i) { return bersih.indexOf(s) === i; });
    };

    let state = {
      kategori: bacaKategori(),
      huruf: params.get('huruf') || 'semua',
      sort: params.get('sort') || 'nama-az',
      cari: params.get('q') || ''
    };

    const countEl = document.getElementById('catalogCount');
    const emptyEl = document.getElementById('emptyState');
    const alphaEl = document.getElementById('alphaFilter');
    const sortEl = document.getElementById('sortSelect');

    const daftarHuruf = function () {
      const set = new Set();
      window.PRODUK.forEach(function (p) {
        set.add(p.nama.trim().charAt(0).toUpperCase());
      });
      return set;
    };

    const hurufTersedia = daftarHuruf();

    const renderAlpha = function () {
      if (!alphaEl) return;
      let html = '<button type="button" class="alpha-all" data-huruf="semua" aria-pressed="' +
        (state.huruf === 'semua') + '">Semua</button>';

      'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach(function (h) {
        html += '<button type="button" data-huruf="' + h + '" aria-pressed="' + (state.huruf === h) + '"' +
          (hurufTersedia.has(h) ? '' : ' disabled') + '>' + h + '</button>';
      });

      alphaEl.innerHTML = html;
      alphaEl.querySelectorAll('button').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.huruf = btn.dataset.huruf;
          renderAlpha();
          render();
        });
      });
    };

    const render = function () {
      let items = window.PRODUK.slice();

      if (state.kategori.length) {
        items = items.filter(function (p) { return state.kategori.indexOf(p.kategori) !== -1; });
      }
      if (state.huruf !== 'semua') {
        items = items.filter(function (p) {
          return p.nama.trim().charAt(0).toUpperCase() === state.huruf;
        });
      }

      const kata = state.cari.trim().toLowerCase();
      if (kata) {
        items = items.filter(function (p) {
          return p.nama.toLowerCase().indexOf(kata) !== -1;
        });
      }

      if (state.sort === 'harga-naik') {
        items.sort(function (a, b) { return a.harga - b.harga; });
      } else if (state.sort === 'harga-turun') {
        items.sort(function (a, b) { return b.harga - a.harga; });
      } else {
        items.sort(function (a, b) { return a.nama.localeCompare(b.nama, 'id'); });
      }

      grid.innerHTML = items.map(function (p) {
        const url = 'detail-produk.html?id=' + encodeURIComponent(p.id);
        return '' +
          '<article class="pcard">' +
            '<a class="pcard-media" href="' + url + '" aria-label="Lihat detail ' + p.nama + '">' +
              '<img src="' + p.gambar + '" alt="' + p.alt + '" loading="lazy" width="1184" height="880">' +
              (p.badge ? '<span class="pcard-badge">' + p.badge + '</span>' : '') +
            '</a>' +
            '<div class="pcard-body">' +
              '<span class="pcard-cat">' + kategoriNama(p.kategori) + '</span>' +
              '<h3><a href="' + url + '">' + p.nama + '</a></h3>' +
              '<p>' + p.ringkas + '</p>' +
              '<div class="pcard-foot">' +
                '<div class="pcard-price-wrap">' +
                  '<span class="pcard-price">' + formatHarga(p.harga) +
                    '<small>' + p.satuan + '</small>' +
                  '</span>' +
                  '<a class="pcard-go" href="' + url + '">Lihat detail →</a>' +
                '</div>' +
                '<button class="add-btn" type="button" data-add="' + p.id + '">+ Tambah</button>' +
              '</div>' +
            '</div>' +
          '</article>';
      }).join('');

      if (countEl) {
        countEl.innerHTML = 'Menampilkan <strong>' + items.length + '</strong> dari ' +
          window.PRODUK.length + ' produk' +
          (state.kategori.length ? ' · kategori <strong>' + state.kategori.map(kategoriNama).join(' · ') + '</strong>' : '') +
          (state.huruf !== 'semua' ? ' · awalan <strong>' + state.huruf + '</strong>' : '') +
          (kata ? ' · pencarian <strong>“' + esc(state.cari.trim()) + '”</strong>' : '');
      }

      if (emptyEl) {
        emptyEl.classList.toggle('is-on', items.length === 0);
        const judul = emptyEl.querySelector('h3');
        if (judul) {
          judul.textContent = kata
            ? 'Tidak ada produk yang cocok dengan “' + state.cari.trim() + '”.'
            : 'Tidak ada produk di filter ini.';
        }
      }

      document.querySelectorAll('[data-cat]').forEach(function (btn) {
        const slug = btn.dataset.cat;
        const aktif = slug === 'semua'
          ? state.kategori.length === 0
          : state.kategori.indexOf(slug) !== -1;
        btn.setAttribute('aria-pressed', String(aktif));
      });

      if (sortEl) sortEl.value = state.sort;

      sinkronURL();
    };

    // Simpan filter aktif di URL supaya tautannya bisa dibagikan.
    const sinkronURL = function () {
      const p = new URLSearchParams();
      if (state.kategori.length) p.set('kategori', state.kategori.join(','));
      if (state.huruf !== 'semua') p.set('huruf', state.huruf);
      if (state.cari.trim()) p.set('q', state.cari.trim());
      if (state.sort !== 'nama-az') p.set('sort', state.sort);

      const query = p.toString().replace(/%2C/g, ',');
      const url = window.location.pathname + (query ? '?' + query : '');

      try {
        window.history.replaceState(null, '', url);
      } catch (e) { /* beberapa browser menolak saat dibuka dari file:// */ }
    };

    document.querySelectorAll('[data-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const slug = btn.dataset.cat;

        if (slug === 'semua') {
          state.kategori = [];
        } else {
          const posisi = state.kategori.indexOf(slug);
          if (posisi === -1) state.kategori.push(slug);
          else state.kategori.splice(posisi, 1);
        }

        render();
      });
    });

    if (sortEl) {
      sortEl.addEventListener('change', function () {
        state.sort = sortEl.value;
        render();
      });
    }

    /* Kolom pencarian: digabung dengan filter kategori, huruf, dan sortir. */
    const searchEl = document.getElementById('searchInput');
    const clearEl = document.getElementById('clearSearch');

    const syncClear = function () {
      if (clearEl && searchEl) clearEl.hidden = searchEl.value.length === 0;
    };

    if (searchEl) {
      searchEl.value = state.cari;
      syncClear();

      searchEl.addEventListener('input', function () {
        state.cari = searchEl.value;
        // Filter huruf dilepas supaya hasil pencarian tidak tersaring ganda tanpa disadari.
        if (state.cari.trim() && state.huruf !== 'semua') {
          state.huruf = 'semua';
          renderAlpha();
        }
        syncClear();
        render();
      });

      searchEl.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
          searchEl.value = '';
          state.cari = '';
          syncClear();
          render();
        }
      });
    }

    if (clearEl) {
      clearEl.addEventListener('click', function () {
        if (!searchEl) return;
        searchEl.value = '';
        state.cari = '';
        syncClear();
        searchEl.focus();
        render();
      });
    }

    const resetBtn = document.getElementById('resetFilter');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        state = { kategori: [], huruf: 'semua', sort: 'nama-az', cari: '' };
        if (searchEl) searchEl.value = '';
        if (sortEl) sortEl.value = 'nama-az';
        syncClear();
        renderAlpha();
        render();
      });
    }

    renderAlpha();
    render();
  }

  /* ---------------- Detail produk ---------------- */

  const detailRoot = document.getElementById('detailRoot');
  if (detailRoot && window.PRODUK) {
    const id = params.get('id');
    const produk = window.PRODUK.find(function (p) { return p.id === id; });

    if (!produk) {
      detailRoot.innerHTML =
        '<div class="wrap not-found">' +
          '<p class="eyebrow">Produk tidak ditemukan</p>' +
          '<h1>Halaman ini tidak ada.</h1>' +
          '<p class="lead" style="margin:14px auto 26px">Produk yang Anda cari mungkin sudah berganti nama. Lihat katalog lengkap kami.</p>' +
          '<a class="btn btn-accent" href="produk.html">Kembali ke daftar produk</a>' +
        '</div>';
      return;
    }

    document.title = produk.nama + ' — CetakRapi';

    const crumbCat = document.getElementById('crumbKategori');
    if (crumbCat) {
      crumbCat.textContent = kategoriNama(produk.kategori);
      crumbCat.href = 'produk.html?kategori=' + encodeURIComponent(produk.kategori);
    }
    const crumbNow = document.getElementById('crumbNow');
    if (crumbNow) crumbNow.textContent = produk.nama;

    const isi = function (elId, value) {
      const el = document.getElementById(elId);
      if (el) el.textContent = value;
    };

    isi('dKategori', kategoriNama(produk.kategori));
    isi('dNama', produk.nama);
    isi('dLead', produk.ringkas);
    isi('dHarga', formatHarga(produk.harga));
    isi('dSatuan', produk.satuan);
    isi('dMin', produk.minOrder);
    isi('dProduksi', produk.produksi);

    const addBtn = document.getElementById('dAddToCart');
    if (addBtn) addBtn.dataset.add = produk.id;

    const waBtn = document.getElementById('dWa');
    if (waBtn) {
      waBtn.href = waLink('Halo CetakRapi, saya mau pesan ' + produk.nama + ' (' + formatHarga(produk.harga) + ' ' + produk.satuan + '). Bisa dibantu?');
    }

    const unggulan = document.getElementById('dUnggulan');
    if (unggulan) {
      unggulan.innerHTML = produk.unggulan.map(function (u) {
        return '<li>' + u + '</li>';
      }).join('');
    }

    const deskripsi = document.getElementById('dDeskripsi');
    if (deskripsi) {
      deskripsi.innerHTML = produk.deskripsi.map(function (par) {
        return '<p>' + par + '</p>';
      }).join('');
    }

    const spesifikasi = document.getElementById('dSpesifikasi');
    if (spesifikasi) {
      spesifikasi.innerHTML = Object.keys(produk.spesifikasi).map(function (key) {
        return '<tr><th scope="row">' + key + '</th><td>' + produk.spesifikasi[key] + '</td></tr>';
      }).join('');
    }

    /* ---------- Galeri media: video didahulukan, lalu foto ---------- */

    const viewer = document.getElementById('mediaViewer');
    const thumbs = document.getElementById('mediaThumbs');
    const lightbox = document.getElementById('lightbox');
    const lightboxStage = document.getElementById('lightboxStage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    const kategoriData = (window.KATEGORI || []).find(function (k) {
      return k.slug === produk.kategori;
    });

    const kumpulanFoto = [produk.gambar].concat(produk.galeri || []);
    if (kategoriData && kategoriData.gambar) kumpulanFoto.push(kategoriData.gambar);

    const foto = kumpulanFoto.filter(function (src, i) {
      return kumpulanFoto.indexOf(src) === i;
    });

    const media = [];
    if (produk.video) {
      media.push({ type: 'video', src: produk.video, poster: produk.gambar, label: 'Video ' + produk.nama });
    }
    foto.forEach(function (src, i) {
      media.push({
        type: 'image',
        src: src,
        alt: i === 0 ? produk.alt : 'Foto tambahan ' + produk.nama
      });
    });

    let mediaAktif = 0;
    let lightboxAktif = 0;
    let fokusSebelumLightbox = null;

    const tandaPerbesar =
      '<span class="zoom-hint">' +
        '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5M11 8v6M8 11h6"/>' +
        '</svg>Klik untuk perbesar' +
      '</span>';

    const renderMedia = function () {
      if (!viewer || !media.length) return;
      const m = media[mediaAktif];

      if (m.type === 'video') {
        viewer.classList.add('is-video');
        viewer.innerHTML =
          '<video src="' + m.src + '" poster="' + m.poster + '" autoplay muted loop playsinline preload="metadata" aria-label="' + m.label + '"></video>' +
          '<span class="media-badge">Video</span>' +
          tandaPerbesar;
      } else {
        viewer.classList.remove('is-video');
        viewer.innerHTML =
          '<img src="' + m.src + '" alt="' + m.alt + '" width="1184" height="880">' +
          tandaPerbesar;
      }

      if (thumbs) {
        Array.prototype.forEach.call(thumbs.querySelectorAll('[data-media]'), function (btn, i) {
          btn.setAttribute('aria-pressed', String(i === mediaAktif));
        });
      }
    };

    const renderThumbs = function () {
      if (!thumbs) return;
      thumbs.innerHTML = media.map(function (m, i) {
        const kecil = m.type === 'video' ? m.poster : m.src;
        return '<button type="button" data-media="' + i + '" aria-pressed="' + (i === 0) + '" aria-label="' +
            (m.type === 'video' ? 'Putar video produk' : 'Lihat foto ' + (i + 1)) + '">' +
          '<img src="' + kecil + '" alt="" loading="lazy" width="152" height="124">' +
          (m.type === 'video'
            ? '<span class="thumb-play" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5l11 7-11 7z"/></svg></span>'
            : '') +
        '</button>';
      }).join('');
    };

    if (thumbs) {
      thumbs.addEventListener('click', function (event) {
        const btn = event.target.closest('[data-media]');
        if (!btn) return;
        mediaAktif = parseInt(btn.dataset.media, 10);
        renderMedia();
      });
    }

    // Zoom halus mengikuti kursor (desktop), klik tetap membuka popup.
    if (viewer) {
      viewer.addEventListener('pointerenter', function (event) {
        const img = viewer.querySelector('img');
        if (img && event.pointerType === 'mouse') img.classList.add('is-zoomed');
      });
      viewer.addEventListener('pointermove', function (event) {
        const img = viewer.querySelector('img');
        if (!img || event.pointerType !== 'mouse') return;
        const rect = viewer.getBoundingClientRect();
        img.style.transformOrigin =
          ((event.clientX - rect.left) / rect.width) * 100 + '% ' +
          ((event.clientY - rect.top) / rect.height) * 100 + '%';
      });
      viewer.addEventListener('pointerleave', function () {
        const img = viewer.querySelector('img');
        if (img) img.classList.remove('is-zoomed');
      });
    }

    /* ---------- Popup media (lightbox) ---------- */

    const renderLightbox = function () {
      if (!lightboxStage) return;
      const m = media[lightboxAktif];
      if (!m) return;

      if (m.type === 'video') {
        lightboxStage.innerHTML =
          '<video src="' + m.src + '" poster="' + m.poster + '" controls autoplay muted loop playsinline></video>';
      } else {
        lightboxStage.innerHTML = '<img src="' + m.src + '" alt="' + m.alt + '">';
      }

      if (lightboxCaption) {
        lightboxCaption.textContent = produk.nama + ' · ' + (lightboxAktif + 1) + ' dari ' + media.length +
          (m.type === 'video' ? ' · video' : '');
      }

      if (lightboxPrev) lightboxPrev.hidden = media.length < 2;
      if (lightboxNext) lightboxNext.hidden = media.length < 2;
    };

    const bukaLightbox = function (mulai) {
      if (!lightbox) return;
      fokusSebelumLightbox = document.activeElement;
      lightboxAktif = mulai;
      renderLightbox();
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      if (lightboxClose) lightboxClose.focus();
    };

    const tutupLightbox = function () {
      if (!lightbox) return;
      const video = lightboxStage ? lightboxStage.querySelector('video') : null;
      if (video) video.pause();
      lightbox.hidden = true;
      if (lightboxStage) lightboxStage.innerHTML = '';
      document.body.style.overflow = '';
      if (fokusSebelumLightbox && typeof fokusSebelumLightbox.focus === 'function') {
        fokusSebelumLightbox.focus();
      }
    };

    const geserLightbox = function (arah) {
      lightboxAktif = (lightboxAktif + arah + media.length) % media.length;
      renderLightbox();
    };

    if (viewer) {
      viewer.addEventListener('click', function () { bukaLightbox(mediaAktif); });
      viewer.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          bukaLightbox(mediaAktif);
        }
      });
    }

    if (lightboxClose) lightboxClose.addEventListener('click', tutupLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', function () { geserLightbox(-1); });
    if (lightboxNext) lightboxNext.addEventListener('click', function () { geserLightbox(1); });

    if (lightbox) {
      lightbox.addEventListener('click', function (event) {
        if (event.target === lightbox) tutupLightbox();
      });

      document.addEventListener('keydown', function (event) {
        if (lightbox.hidden) return;
        if (event.key === 'Escape') tutupLightbox();
        if (event.key === 'ArrowLeft') geserLightbox(-1);
        if (event.key === 'ArrowRight') geserLightbox(1);
      });
    }

    renderThumbs();
    renderMedia();

    /* Produk terkait dari kategori yang sama. */
    const related = document.getElementById('relatedGrid');
    if (related) {
      const lain = window.PRODUK.filter(function (p) {
        return p.kategori === produk.kategori && p.id !== produk.id;
      }).slice(0, 3);

      if (!lain.length) {
        const wrap = document.getElementById('relatedSection');
        if (wrap) wrap.style.display = 'none';
      } else {
        related.innerHTML = lain.map(function (p) {
          const url = 'detail-produk.html?id=' + encodeURIComponent(p.id);
          return '' +
            '<article class="pcard">' +
              '<a class="pcard-media" href="' + url + '" aria-label="Lihat detail ' + p.nama + '">' +
                '<img src="' + p.gambar + '" alt="' + p.alt + '" loading="lazy" width="1184" height="880">' +
              '</a>' +
              '<div class="pcard-body">' +
                '<span class="pcard-cat">' + kategoriNama(p.kategori) + '</span>' +
                '<h3><a href="' + url + '">' + p.nama + '</a></h3>' +
                '<div class="pcard-foot">' +
                  '<div class="pcard-price-wrap">' +
                    '<span class="pcard-price">' + formatHarga(p.harga) + '<small>' + p.satuan + '</small></span>' +
                    '<a class="pcard-go" href="' + url + '">Detail →</a>' +
                  '</div>' +
                  '<button class="add-btn" type="button" data-add="' + p.id + '">+ Tambah</button>' +
                '</div>' +
              '</div>' +
            '</article>';
        }).join('');
      }
    }
  }
})();
