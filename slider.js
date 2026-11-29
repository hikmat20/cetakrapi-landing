// CetakRapi — slider banner promo (geser, panah, titik, autoplay, dan swipe).

(function () {
  const track = document.getElementById('promoTrack');
  if (!track) return;

  const slides = Array.prototype.slice.call(track.children);
  if (!slides.length) return;

  const viewport = document.getElementById('promoViewport');
  const dotsWrap = document.getElementById('promoDots');
  const prevBtn = document.getElementById('promoPrev');
  const nextBtn = document.getElementById('promoNext');
  const kurangiGerak = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  let indeks = 0;
  let timer = null;

  /* ---------- titik navigasi ---------- */

  const dots = slides.map(function (slide, i) {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'promo-dot';
    dot.setAttribute('aria-label', 'Banner promo ' + (i + 1) + ' dari ' + slides.length);
    dot.addEventListener('click', function () { tampil(i, true); });
    if (dotsWrap) dotsWrap.appendChild(dot);
    return dot;
  });

  /* ---------- render ---------- */

  const tampil = function (i, hentikanAutoplay) {
    indeks = (i + slides.length) % slides.length;

    track.style.transform = 'translateX(-' + (indeks * 100) + '%)';

    slides.forEach(function (slide, posisi) {
      const aktif = posisi === indeks;
      slide.setAttribute('aria-hidden', String(!aktif));
      if (aktif) {
        slide.removeAttribute('inert');
      } else {
        slide.setAttribute('inert', '');
      }
    });

    dots.forEach(function (dot, posisi) {
      if (posisi === indeks) {
        dot.setAttribute('aria-current', 'true');
      } else {
        dot.removeAttribute('aria-current');
      }
    });

    if (hentikanAutoplay) {
      putarUlang();
    }
  };

  /* ---------- autoplay ---------- */

  const mulai = function () {
    if (kurangiGerak || timer) return;
    timer = setInterval(function () { tampil(indeks + 1, false); }, 6000);
  };

  const berhenti = function () {
    clearInterval(timer);
    timer = null;
  };

  const putarUlang = function () {
    if (!timer) return;
    berhenti();
    mulai();
  };

  if (prevBtn) prevBtn.addEventListener('click', function () { tampil(indeks - 1, true); });
  if (nextBtn) nextBtn.addEventListener('click', function () { tampil(indeks + 1, true); });

  /* ---------- jeda saat kursor/fokus di area promo ---------- */

  const areaPromo = track.closest('.promo') || track;
  areaPromo.addEventListener('mouseenter', berhenti);
  areaPromo.addEventListener('mouseleave', mulai);
  areaPromo.addEventListener('focusin', berhenti);
  areaPromo.addEventListener('focusout', function (event) {
    if (!areaPromo.contains(event.relatedTarget)) mulai();
  });

  /* ---------- keyboard ---------- */

  areaPromo.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft') { tampil(indeks - 1, true); }
    if (event.key === 'ArrowRight') { tampil(indeks + 1, true); }
  });

  /* ---------- swipe di layar sentuh ---------- */

  let mulaiX = null;
  track.addEventListener('touchstart', function (event) {
    mulaiX = event.touches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', function (event) {
    if (mulaiX === null) return;
    const geser = event.changedTouches[0].clientX - mulaiX;
    if (Math.abs(geser) > 40) {
      tampil(indeks + (geser < 0 ? 1 : -1), true);
    }
    mulaiX = null;
  });

  /* ---------- tab tersembunyi tidak perlu animasi ---------- */

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) berhenti(); else mulai();
  });

  if (viewport) viewport.setAttribute('aria-roledescription', 'carousel');

  tampil(0, false);
  mulai();
})();
