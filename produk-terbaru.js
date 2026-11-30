// CetakRapi — kartu "Produk terbaru" di beranda (data dari produk-data.js).

(function () {
  const grid = document.getElementById('produkTerbaru');
  if (!grid || !window.PRODUK) return;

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

  // Produk yang ditandai baru: true di produk-data.js, terbaru lebih dulu.
  const baru = window.PRODUK.filter(function (p) { return p.baru; }).reverse();
  if (!baru.length) {
    grid.remove();
    return;
  }

  grid.innerHTML = baru.slice(0, 3).map(function (p) {
    const url = 'detail-produk.html?id=' + encodeURIComponent(p.id);
    return '' +
      '<article class="pcard">' +
        '<a class="pcard-media" href="' + url + '" aria-label="Lihat detail ' + p.nama + '">' +
          '<img src="' + p.gambar + '" alt="' + p.alt + '" loading="lazy" width="1184" height="880">' +
          (p.badge ? '<span class="pcard-badge' + (p.baru ? ' is-baru' : '') + '">' + p.badge + '</span>' : '') +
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
          '</div>' +
        '</div>' +
      '</article>';
  }).join('');
})();
