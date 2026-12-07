// Mode gelap / terang
const root = document.documentElement;
const themeBtn = document.getElementById('themeBtn');
function syncThemeUI() {
  if (!themeBtn) return;
  const isDark = root.dataset.theme === 'dark';
  themeBtn.setAttribute('aria-pressed', String(isDark));
  themeBtn.setAttribute('aria-label', isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap');
  const useEl = themeBtn.querySelector('use');
  if (useEl) useEl.setAttribute('href', isDark ? '#i-sun' : '#i-moon');
}
syncThemeUI();

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    syncThemeUI();
    try { localStorage.setItem('bk-theme', next); } catch (e) { }
  });
}

// Menu mobile
const header = document.getElementById('header');
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
function setMenuOpen(open) {
  if (!nav || !menuBtn) return;
  nav.classList.toggle('is-open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
  const useEl = menuBtn.querySelector('use');
  if (useEl) useEl.setAttribute('href', open ? '#i-close' : '#i-menu');
}
if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => setMenuOpen(!nav.classList.contains('is-open')));
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenuOpen(false));
  });
}

window.addEventListener('resize', () => {
  if (window.innerWidth > 1080) setMenuOpen(false);
});

// Kutipan hero interaktif (otomatis setiap 4 detik + bisa klik manual)
const heroQuote = document.getElementById('heroQuote');
const dotBtns = document.querySelectorAll('.hero__dots button');
if (heroQuote && dotBtns.length > 0) {
  const reduceHeroMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentIndex = 0;
  let autoSlide = null;

  function showQuote(index) {
    currentIndex = index;
    dotBtns.forEach((b, i) => {
      const active = i === index;
      b.classList.toggle('on', active);
      b.setAttribute('aria-selected', String(active));
    });

    heroQuote.classList.add('is-changing');
    setTimeout(() => {
      const lines = dotBtns[index].dataset.quote.split('|');
      heroQuote.replaceChildren();
      lines.forEach((line, i) => {
        if (i > 0) heroQuote.appendChild(document.createElement('br'));
        heroQuote.appendChild(document.createTextNode(line));
      });
      heroQuote.classList.remove('is-changing');
    }, 240);
  }

  function startHeroAuto() {
    clearInterval(autoSlide);
    if (reduceHeroMotion) return;
    autoSlide = setInterval(() => {
      showQuote((currentIndex + 1) % dotBtns.length);
    }, 4000);
  }

  dotBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      showQuote(idx);
      startHeroAuto();
    });
  });

  heroQuote.addEventListener('mouseenter', () => clearInterval(autoSlide));
  heroQuote.addEventListener('mouseleave', startHeroAuto);

  startHeroAuto();
}

// Rotasi otomatis kartu artikel setiap 15 detik (Pribadi, Sosial, Belajar, Karier)
const articlesGrid = document.getElementById('articlesGrid');
const articleTabs = document.querySelectorAll('#articleTabs .articles__tab');

if (articlesGrid) {
  const articleCategories = [
    {
      category: 'Pribadi',
      tagClass: 'tag--teal',
      items: [
        {
          title: 'Mengapa Mengenal Diri Sendiri Itu Penting?',
          date: '12 Mei 2025',
          imgClass: 'img-sunrise',
          imgLabel: 'Ilustrasi orang merentangkan tangan saat matahari terbit',
          href: 'web-materi-edukasi/materi-edukasi/mengenal-diri.html'
        },
        {
          title: 'Cara Membangun Kepercayaan Diri',
          date: '8 Mei 2025',
          imgClass: 'img-books',
          imgLabel: 'Ilustrasi tumpukan buku di perpustakaan',
          href: 'web-materi-edukasi/materi-edukasi/percaya-diri.html'
        },
        {
          title: 'Mengelola Emosi Sehat di Usia Remaja',
          date: '3 Mei 2025',
          imgClass: 'img-calm',
          imgLabel: 'Ilustrasi gelombang tenang dan matahari senja',
          href: 'web-materi-edukasi/materi-edukasi/mengelola-emosi.html'
        }
      ]
    },
    {
      category: 'Sosial',
      tagClass: 'tag--orange',
      items: [
        {
          title: 'Pertemanan Sehat dan Komunikasi Positif',
          date: '10 Mei 2025',
          imgClass: 'img-chat',
          imgLabel: 'Ilustrasi gelembung percakapan hangat',
          href: 'web-materi-edukasi/materi-edukasi/pertemanan-sehat.html'
        },
        {
          title: 'Menghargai Perbedaan dan Menyelesaikan Konflik',
          date: '6 Mei 2025',
          imgClass: 'img-bridge',
          imgLabel: 'Ilustrasi jembatan penghubung di atas air',
          href: 'web-materi-edukasi/materi-edukasi/menghargai-perbedaan.html'
        },
        {
          title: 'Berani Menolak dan Mencegah Perundungan',
          date: '1 Mei 2025',
          imgClass: 'img-shield',
          imgLabel: 'Ilustrasi perisai perlindungan berwarna hangat',
          href: 'web-materi-edukasi/materi-edukasi/mencegah-bullying.html'
        }
      ]
    },
    {
      category: 'Belajar',
      tagClass: 'tag--blue',
      items: [
        {
          title: 'Mengatasi Kebiasaan Menunda Pekerjaan',
          date: '5 Mei 2025',
          imgClass: 'img-clock',
          imgLabel: 'Ilustrasi jam meja di samping tanaman',
          href: 'web-materi-edukasi/materi-edukasi/mengatasi-prokrastinasi.html'
        },
        {
          title: 'Menemukan Gaya Belajar yang Paling Efektif',
          date: '2 Mei 2025',
          imgClass: 'img-books',
          imgLabel: 'Ilustrasi tumpukan buku di perpustakaan',
          href: 'web-materi-edukasi/materi-edukasi/gaya-belajar.html'
        },
        {
          title: 'Materi Bidang Belajar',
          date: '28 Apr 2025',
          imgClass: 'img-focus',
          imgLabel: 'Ilustrasi catatan belajar dan titik fokus',
          href: 'web-bidang-belajar/materi-belajar/materi-belajar.html'
        }
      ]
    },
    {
      category: 'Karier',
      tagClass: 'tag--mint',
      items: [
        {
          title: 'Mengenali Minat dan Bakat Sejak Dini',
          date: '9 Mei 2025',
          imgClass: 'img-compass',
          imgLabel: 'Ilustrasi kompas penunjuk arah masa depan',
          href: 'web-materi-edukasi/materi-edukasi/minat-bakat.html'
        },
        {
          title: 'Memilih Jurusan Kuliah Sesuai Potensi',
          date: '4 Mei 2025',
          imgClass: 'img-ladder',
          imgLabel: 'Ilustrasi tangga menuju puncak cita-cita',
          href: 'web-materi-edukasi/materi-edukasi/jurusan-kuliah.html'
        },
        {
          title: 'Menyiapkan Keterampilan untuk Dunia Kerja',
          date: '27 Apr 2025',
          imgClass: 'img-briefcase',
          imgLabel: 'Ilustrasi tas kerja dan persiapan karier',
          href: 'web-materi-edukasi/materi-edukasi/keterampilan-kerja.html'
        }
      ]
    }
  ];

  const ROTATION_MS = 8000;
  const FADE_MS = 360;
  let activeCategoryIndex = 0;
  let fadeTimer = null;
  let rotateTimer = null;

  function syncArticleTabs(index) {
    articleTabs.forEach((tab, i) => {
      const active = i === index;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
  }

  function applyCategoryContent(group) {
    const cards = articlesGrid.querySelectorAll('.article');
    cards.forEach((card, i) => {
      const data = group.items[i];
      if (!data) return;

      card.setAttribute('href', data.href);

      const imgEl = card.querySelector('.article__img');
      if (imgEl) {
        imgEl.className = `article__img ${data.imgClass}`;
        imgEl.setAttribute('aria-label', data.imgLabel);
      }

      const titleEl = card.querySelector('.article__body strong');
      if (titleEl) titleEl.textContent = data.title;

      const dateSpan = card.querySelector('.date span');
      if (dateSpan) dateSpan.textContent = data.date;

      const tagEl = card.querySelector('.tag');
      if (tagEl) {
        tagEl.className = `tag ${group.tagClass}`;
        tagEl.textContent = group.category;
      }
    });
  }

  function switchArticleCategory(nextIndex) {
    const targetIndex = (nextIndex + articleCategories.length) % articleCategories.length;
    if (targetIndex === activeCategoryIndex) return;

    activeCategoryIndex = targetIndex;
    syncArticleTabs(activeCategoryIndex);

    clearTimeout(fadeTimer);
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      applyCategoryContent(articleCategories[activeCategoryIndex]);
      return;
    }

    articlesGrid.classList.add('is-switching');
    fadeTimer = setTimeout(() => {
      applyCategoryContent(articleCategories[activeCategoryIndex]);
      // Force reflow so the fade-in transition runs smoothly from opacity 0
      void articlesGrid.offsetWidth;
      articlesGrid.classList.remove('is-switching');
    }, FADE_MS);
  }

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let rotationPaused = false;

  function startArticleRotation() {
    clearInterval(rotateTimer);
    if (prefersReduced) return; // pengguna yang minta gerak minimal: tidak berputar otomatis
    rotateTimer = setInterval(() => {
      if (!rotationPaused) switchArticleCategory(activeCategoryIndex + 1);
    }, ROTATION_MS);
  }

  // Jeda rotasi saat kursor atau fokus keyboard berada di area artikel
  articlesGrid.addEventListener('mouseenter', () => { rotationPaused = true; });
  articlesGrid.addEventListener('mouseleave', () => { rotationPaused = false; });
  articlesGrid.addEventListener('focusin', () => { rotationPaused = true; });
  articlesGrid.addEventListener('focusout', () => { rotationPaused = false; });

  articleTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      switchArticleCategory(idx);
      startArticleRotation();
    });
  });

  startArticleRotation();
}

// Animasi muncul bertahap saat halaman di-scroll (semua halaman)
const revealTargets = document.querySelectorAll(
  '.section__title, .section__head, .highlight-item, .cards .card, .articles .article, .cta-card, .panel, .service, .banner, .footer'
);

revealTargets.forEach((el, index) => {
  el.classList.add('reveal');
  if (el.classList.contains('card') || el.classList.contains('article') || el.classList.contains('panel') || el.classList.contains('highlight-item') || el.classList.contains('cta-card')) {
    el.style.setProperty('--delay', `${(index % 5) * 110}ms`);
  }
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

revealTargets.forEach((el) => revealObserver.observe(el));
