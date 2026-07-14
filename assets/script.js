/* ============================================================
   HYUNDAI KALIMALANG — GLOBAL SCRIPT
   ============================================================ */

const WA_NUMBER = '6281382443832'; // <- ganti di sini kalau nomor sales berubah

/* ---------- Navbar shadow saat scroll ---------- */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
});

/* ---------- Burger menu ---------- */
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.innerHTML = open
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
  burger.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open');
  burger.innerHTML = '<i class="fa-solid fa-bars"></i>';
}));

/* ---------- Dropdown Tipe Mobil (tap di mobile) ---------- */
const dropdown = document.querySelector('.dropdown');
const dropToggle = document.querySelector('.dropdown__toggle');
dropToggle.addEventListener('click', e => {
  if (window.innerWidth <= 960) {
    e.preventDefault();
    dropdown.classList.toggle('open');
  }
});

/* ---------- HERO SLIDER (autoplay) ---------- */
(() => {
  const slider = document.getElementById('heroSlider');
  if (!slider) return;

  const track  = slider.querySelector('.hero__track');
  const slides = slider.querySelectorAll('.hero__slide');
  const dots   = slider.querySelectorAll('.hero__dot');
  let index = 0;
  let timer = null;

  const render = () => {
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('is-active', i === index));
  };
  const go = step => {
    index = (index + step + slides.length) % slides.length;
    render();
  };
  const play  = () => { timer = setInterval(() => go(1), 5500); };
  const pause = () => clearInterval(timer);
  const restart = () => { pause(); play(); };

  slider.querySelector('.hero__btn--prev').addEventListener('click', () => { go(-1); restart(); });
  slider.querySelector('.hero__btn--next').addEventListener('click', () => { go(1); restart(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { index = i; render(); restart(); }));

  slider.addEventListener('mouseenter', pause);
  slider.addEventListener('mouseleave', play);

  // swipe
  let startX = null;
  slider.addEventListener('touchstart', e => { startX = e.touches[0].clientX; pause(); }, { passive: true });
  slider.addEventListener('touchend', e => {
    if (startX !== null) {
      const diff = e.changedTouches[0].clientX - startX;
      if (Math.abs(diff) > 45) go(diff < 0 ? 1 : -1);
      startX = null;
    }
    play();
  }, { passive: true });

  play();
})();

/* ---------- FILTER TIPE MOBIL ---------- */
(() => {
  const filters = document.querySelectorAll('.filter');
  const cars = document.querySelectorAll('.car');

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filters.forEach(f => f.classList.toggle('is-active', f === btn));
      cars.forEach(car => {
        const show = cat === 'all' || car.dataset.cat === cat;
        car.classList.toggle('is-hidden', !show);
      });
    });
  });
})();

/* ---------- GALERI SLIDER (generic, bisa lebih dari 1 per halaman) ---------- */
document.querySelectorAll('.gallery-block').forEach(block => {
  const gallery = block.querySelector('.gallery');
  const track   = block.querySelector('.gallery__track');
  const slides  = block.querySelectorAll('.gallery__slide');
  const prev    = block.querySelector('.js-gal-prev');
  const next    = block.querySelector('.js-gal-next');
  const count   = block.querySelector('.js-gal-count');
  if (!gallery || !slides.length) return;

  let index = 0;

  const perView = () => {
    if (window.innerWidth <= 640) return 1;
    if (window.innerWidth <= 1080) return 2;
    return 3;
  };
  const maxIndex = () => Math.max(0, slides.length - perView());

  const render = () => {
    const slideW = slides[0].getBoundingClientRect().width + 18; // 18 = gap
    track.style.transform = `translateX(-${index * slideW}px)`;
    prev.disabled = index === 0;
    next.disabled = index >= maxIndex();
    count.textContent = `${index + 1} / ${maxIndex() + 1}`;
  };

  prev.addEventListener('click', () => { index = Math.max(0, index - 1); render(); });
  next.addEventListener('click', () => { index = Math.min(maxIndex(), index + 1); render(); });
  window.addEventListener('resize', () => { index = Math.min(index, maxIndex()); render(); });

  let startX = null;
  gallery.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  gallery.addEventListener('touchend', e => {
    if (startX === null) return;
    const diff = e.changedTouches[0].clientX - startX;
    if (Math.abs(diff) > 45) {
      index = diff < 0 ? Math.min(maxIndex(), index + 1) : Math.max(0, index - 1);
      render();
    }
    startX = null;
  }, { passive: true });

  render();
});

/* ---------- SLIDER MOBIL DI HALAMAN PRODUK ---------- */
document.querySelectorAll('.pslider').forEach(slider => {
  const track  = slider.querySelector('.pslider__track');
  const slides = slider.querySelectorAll('.pslider__slide');
  const dots   = slider.querySelectorAll('.pslider__dot');
  let index = 0;
  let timer = null;

  const render = () => {
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('is-active', i === index));
  };
  const go = step => { index = (index + step + slides.length) % slides.length; render(); };
  const play  = () => { timer = setInterval(() => go(1), 5000); };
  const pause = () => clearInterval(timer);
  const restart = () => { pause(); play(); };

  slider.querySelector('.pslider__btn--prev').addEventListener('click', () => { go(-1); restart(); });
  slider.querySelector('.pslider__btn--next').addEventListener('click', () => { go(1); restart(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { index = i; render(); restart(); }));

  slider.addEventListener('mouseenter', pause);
  slider.addEventListener('mouseleave', play);

  let startX = null;
  slider.addEventListener('touchstart', e => { startX = e.touches[0].clientX; pause(); }, { passive: true });
  slider.addEventListener('touchend', e => {
    if (startX !== null) {
      const diff = e.changedTouches[0].clientX - startX;
      if (Math.abs(diff) > 45) go(diff < 0 ? 1 : -1);
      startX = null;
    }
    play();
  }, { passive: true });

  render();
  play();
});

/* ============================================================
   HALAMAN: FORM -> WHATSAPP
   ============================================================ */

const openWa = lines =>
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank');

/* format angka rupiah saat ngetik (input uang muka) */
const dpInput = document.getElementById('f-dp');
if (dpInput) {
  dpInput.addEventListener('input', e => {
    const raw = e.target.value.replace(/\D/g, '');
    e.target.value = raw ? 'Rp ' + Number(raw).toLocaleString('id-ID') : '';
  });
}

/* ---------- Simulasi Kredit ---------- */
const simForm = document.getElementById('simForm');
if (simForm) {
  simForm.addEventListener('submit', e => {
    e.preventDefault();
    const nama  = document.getElementById('f-nama').value.trim();
    const hp    = document.getElementById('f-hp').value.trim();
    const kota  = document.getElementById('f-kota').value.trim();
    const mobil = document.getElementById('f-mobil').value;
    const tenor = document.getElementById('f-tenor').value;
    const dp    = document.getElementById('f-dp').value.trim();

    if (!nama || !hp) { alert('Nama dan No. HP / WhatsApp wajib diisi.'); return; }

    openWa([
      'Halo Pak Syarif, saya mau minta simulasi kredit mobil Hyundai.',
      '',
      `Nama: ${nama}`,
      `Asal Kota/Daerah: ${kota || '-'}`,
      `No. HP/WA: ${hp}`,
      `Tipe Mobil: ${mobil}`,
      `Tenor: ${tenor}`,
      `Uang Muka: ${dp || '-'}`,
      '',
      'Mohon dibantu hitungkan estimasi angsurannya. Terima kasih.',
    ]);
  });
}

/* ---------- Booking Test Drive ---------- */
const tdForm = document.getElementById('tdForm');
if (tdForm) {
  tdForm.addEventListener('submit', e => {
    e.preventDefault();
    const nama    = document.getElementById('f-nama').value.trim();
    const hp      = document.getElementById('f-hp').value.trim();
    const tanggal = document.getElementById('f-tanggal').value;
    const mobil   = document.getElementById('f-mobil').value;

    if (!nama || !hp) { alert('Nama dan Telepon / WhatsApp wajib diisi.'); return; }

    const lines = [
      'Halo Pak Syarif, saya mau booking test drive mobil Hyundai.',
      '',
      `Nama: ${nama}`,
      `No. HP/WA: ${hp}`,
      `Tipe Kendaraan: ${mobil}`,
    ];
    if (tanggal) lines.push(`Tanggal Test Drive: ${tanggal}`);
    lines.push('', 'Mohon dibantu jadwalkan. Terima kasih.');
    openWa(lines);
  });
}

/* ---------- Kontak ---------- */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const nama  = document.getElementById('f-nama').value.trim();
    const hp    = document.getElementById('f-hp').value.trim();
    const pesan = document.getElementById('f-pesan').value.trim();

    if (!nama || !hp) { alert('Nama dan No. WhatsApp wajib diisi.'); return; }

    const lines = [
      'Halo Pak Syarif, saya menghubungi dari website Hyundai Kalimalang.',
      '',
      `Nama: ${nama}`,
      `No. HP/WA: ${hp}`,
    ];
    if (pesan) lines.push(`Pesan: ${pesan}`);
    openWa(lines);
  });
}

/* ============================================================
   HALAMAN GALERI: LIGHTBOX
   ============================================================ */
(() => {
  const items = [...document.querySelectorAll('.gal-item')];
  const box   = document.getElementById('lightbox');
  if (!items.length || !box) return;

  const img   = document.getElementById('lbImg');
  const count = document.getElementById('lbCount');
  let index = 0;

  const render = () => {
    const src = items[index].querySelector('img').src;
    img.src = src;
    count.textContent = `${index + 1} / ${items.length}`;
  };
  const open = i => {
    index = i; render();
    box.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    box.classList.remove('is-open');
    document.body.style.overflow = '';
  };
  const go = step => { index = (index + step + items.length) % items.length; render(); };

  items.forEach((it, i) => it.addEventListener('click', () => open(i)));
  document.getElementById('lbClose').addEventListener('click', close);
  document.getElementById('lbPrev').addEventListener('click', e => { e.stopPropagation(); go(-1); });
  document.getElementById('lbNext').addEventListener('click', e => { e.stopPropagation(); go(1); });
  box.addEventListener('click', e => { if (e.target === box) close(); });
  document.addEventListener('keydown', e => {
    if (!box.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') go(-1);
    if (e.key === 'ArrowRight') go(1);
  });
})();
