// Menu garis 3: animasi silang, tutup di luar/Escape, kunci scroll, dan pintasan Ctrl/Cmd+K.
(function () {
  'use strict';

  const btn = document.getElementById('menuBtn');
  const nav = document.getElementById('nav');
  if (!btn || !nav) return;

  // Bentuk tiga garis menggantikan ikon SVG, tanpa mengubah ukuran tombol.
  const hamburger = document.createElement('span');
  hamburger.className = 'hamburger';
  hamburger.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 3; i++) hamburger.appendChild(document.createElement('i'));
  btn.appendChild(hamburger);
  btn.classList.add('has-hamburger');

  const wide = window.matchMedia ? window.matchMedia('(min-width: 1081px)') : null;
  const isOpen = () => btn.getAttribute('aria-expanded') === 'true';

  function sync() {
    const open = isOpen();
    btn.classList.toggle('is-active', open);
    btn.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    document.body.classList.toggle('menu-open', open && !(wide && wide.matches));
  }

  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    sync();
  }

  sync();

  //Sinkron dengan skrip menu yang sudah ada di tiap halaman.
  if ('MutationObserver' in window) {
    new MutationObserver(sync).observe(btn, {
      attributes: true,
      attributeFilter: ['aria-expanded']
    });
  }
  btn.addEventListener('click', () => window.setTimeout(sync, 0));

  //Klik di luar header/menu menutup menu (nyaman di layar sentuh).
  document.addEventListener('click', (e) => {
    if (!isOpen()) return;
    const header = btn.closest('header') || document.getElementById('header');
    if ((header && header.contains(e.target)) || nav.contains(e.target)) return;
    setOpen(false);
  });

  //Escape menutup menu; Ctrl/Cmd+K membuka pencarian.
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (isOpen()) {
        setOpen(false);
        btn.focus();
      }
      return;
    }

    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
      const searchBtn = document.getElementById('searchBtn');
      const searchPanel = document.getElementById('searchPanel');
      if (!searchBtn || !searchPanel) return;
      e.preventDefault();
      if (searchBtn.getAttribute('aria-expanded') !== 'true') searchBtn.click();
      window.setTimeout(() => {
        const input = document.getElementById('searchInput');
        if (input) input.focus();
      }, 60);
    }
  });

  //Menu otomatis tertutup saat layar membesar ke versi desktop.
  if (wide) {
    const onWide = (e) => { if (e.matches) setOpen(false); };
    if (wide.addEventListener) wide.addEventListener('change', onWide);
    else if (wide.addListener) wide.addListener(onWide);
  }

  // Sinkronisasi aksesibilitas tombol tema (aria-pressed & aria-label) di seluruh halaman
  const themeBtnGlobal = document.getElementById('themeBtn');
  if (themeBtnGlobal) {
    const syncThemeA11y = () => {
      const isDark = document.documentElement.dataset.theme === 'dark';
      themeBtnGlobal.setAttribute('aria-pressed', String(isDark));
      themeBtnGlobal.setAttribute('aria-label', isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap');
    };
    syncThemeA11y();
    if ('MutationObserver' in window) {
      new MutationObserver(syncThemeA11y).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme']
      });
    }
  }

  // Elevasi halus pada header saat halaman di-scroll
  const siteHeader = document.getElementById('header') || document.querySelector('header.header');
  if (siteHeader) {
    const toggleHeaderShadow = () => {
      siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', toggleHeaderShadow, { passive: true });
    toggleHeaderShadow();
  }

  // Tambahkan petunjuk pintasan Ctrl+K di kotak pencarian bila belum ada
  const searchBox = document.querySelector('.search-box');
  const searchCloseBtn = document.getElementById('searchClose');
  if (searchBox && searchCloseBtn && !searchBox.querySelector('.kbd-hint')) {
    const kbd = document.createElement('kbd');
    kbd.className = 'kbd-hint';
    kbd.textContent = 'Ctrl+K';
    kbd.setAttribute('aria-hidden', 'true');
    searchBox.insertBefore(kbd, searchCloseBtn);
  }

  //Pembaca layar mengumumkan hasil pencarian bila belum disetel.
  const results = document.getElementById('searchResults');
  if (results && !results.hasAttribute('aria-live')) {
    results.setAttribute('aria-live', 'polite');
  }

  // Reading Progress Bar & Kontrol Ukuran Teks (A- / Normal / A+) untuk halaman artikel (.news)
  const articleEl = document.querySelector('article.news');
  if (articleEl) {
    const newsMeta = articleEl.querySelector('.news__meta');
    const newsBody = articleEl.querySelector('.news__body');
    if (newsMeta && newsBody && !newsMeta.querySelector('.font-controls')) {
      const ALLOWED_SIZES = ['sm', 'md', 'lg', 'xl'];
      const SIZE_KEY = 'bk-font-size';
      let currentSize = 'md';
      try {
        const saved = localStorage.getItem(SIZE_KEY);
        if (ALLOWED_SIZES.includes(saved)) currentSize = saved;
      } catch (e) {}

      const controls = document.createElement('div');
      controls.className = 'font-controls';
      controls.setAttribute('role', 'group');
      controls.setAttribute('aria-label', 'Pengaturan ukuran teks bacaan');

      const opts = [
        { size: 'sm', label: 'A-', title: 'Perkecil teks' },
        { size: 'md', label: 'A',  title: 'Ukuran normal' },
        { size: 'lg', label: 'A+', title: 'Perbesar teks' }
      ];

      const applySize = (size) => {
        if (!ALLOWED_SIZES.includes(size)) return;
        currentSize = size;
        newsBody.classList.remove('news__body--sm', 'news__body--lg', 'news__body--xl');
        if (size !== 'md') newsBody.classList.add('news__body--' + size);
        controls.querySelectorAll('.font-controls__btn').forEach((b) => {
          const active = b.dataset.size === size;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        try { localStorage.setItem(SIZE_KEY, size); } catch (e) {}
      };

      opts.forEach((o) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'font-controls__btn';
        b.dataset.size = o.size;
        b.textContent = o.label;
        b.title = o.title;
        b.setAttribute('aria-label', o.title);
        b.addEventListener('click', () => applySize(o.size));
        controls.appendChild(b);
      });

      newsMeta.appendChild(controls);
      applySize(currentSize);
    }
    const bar = document.createElement('div');
    bar.className = 'reading-progress';
    bar.setAttribute('aria-hidden', 'true');
    const fill = document.createElement('div');
    fill.className = 'reading-progress__fill';
    bar.appendChild(fill);
    document.body.appendChild(bar);

    const updateProgress = () => {
      const rect = articleEl.getBoundingClientRect();
      const total = articleEl.offsetHeight - window.innerHeight * 0.5;
      if (total <= 0) {
        fill.style.width = '100%';
        return;
      }
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      fill.style.width = ((scrolled / total) * 100).toFixed(1) + '%';
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    updateProgress();
  }

  // Tombol Salin Tautan pada footer artikel (.news__foot)
  const newsFoot = document.querySelector('.news__foot');
  if (newsFoot && !newsFoot.querySelector('.btn-copy-link')) {
    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'btn-copy-link';
    const setCopyLabel = (text) => {
      copyBtn.replaceChildren();
      const iconNS = 'http://www.w3.org/2000/svg';
      const icon = document.createElementNS(iconNS, 'svg');
      icon.setAttribute('viewBox', '0 0 24 24');
      icon.setAttribute('aria-hidden', 'true');
      const p = document.createElementNS(iconNS, 'path');
      p.setAttribute('d', 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71');
      p.setAttribute('fill', 'none');
      p.setAttribute('stroke', 'currentColor');
      p.setAttribute('stroke-width', '2');
      p.setAttribute('stroke-linecap', 'round');
      p.setAttribute('stroke-linejoin', 'round');
      icon.appendChild(p);
      copyBtn.append(icon, document.createTextNode(text));
    };
    setCopyLabel('Salin Tautan Artikel');
    copyBtn.addEventListener('click', async () => {
      const url = window.location.href;
      let ok = false;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(url);
          ok = true;
        } catch (e) { /* fallback below */ }
      }
      if (!ok) {
        const tmp = document.createElement('input');
        tmp.value = url;
        document.body.appendChild(tmp);
        tmp.select();
        try { ok = document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(tmp);
      }
      copyBtn.classList.add('is-copied');
      setCopyLabel(ok ? 'Tautan Disalin!' : 'Salin dari Bilah Alamat');
      window.setTimeout(() => {
        copyBtn.classList.remove('is-copied');
        setCopyLabel('Salin Tautan Artikel');
      }, 2200);
    });
    newsFoot.appendChild(copyBtn);
  }

  // Rekomendasi Artikel Terkait otomatis di halaman bacaan artikel edukasi
  if (articleEl && !articleEl.querySelector('.related-articles') && decodeURIComponent(window.location.pathname).includes('/materi-edukasi/')) {
    const ALL_ARTICLES = [
      { file: 'mengenal-diri.html', title: 'Mengapa Mengenal Diri Sendiri Itu Penting?', cat: 'Pribadi', read: '4 Menit' },
      { file: 'percaya-diri.html', title: 'Cara Membangun Kepercayaan Diri', cat: 'Pribadi', read: '4 Menit' },
      { file: 'mengelola-emosi.html', title: 'Mengelola Emosi Sehat di Usia Remaja', cat: 'Pribadi', read: '4 Menit' },
      { file: 'pertemanan-sehat.html', title: 'Pertemanan Sehat dan Komunikasi Positif', cat: 'Sosial', read: '4 Menit' },
      { file: 'menghargai-perbedaan.html', title: 'Menghargai Perbedaan dan Menyelesaikan Konflik', cat: 'Sosial', read: '4 Menit' },
      { file: 'mencegah-bullying.html', title: 'Berani Menolak dan Mencegah Perundungan', cat: 'Sosial', read: '4 Menit' },
      { file: 'mengatasi-prokrastinasi.html', title: 'Mengatasi Kebiasaan Menunda Pekerjaan', cat: 'Belajar', read: '4 Menit' },
      { file: 'gaya-belajar.html', title: 'Menemukan Gaya Belajar yang Paling Efektif', cat: 'Belajar', read: '4 Menit' },
      { file: 'minat-bakat.html', title: 'Mengenali Minat dan Bakat Sejak Dini', cat: 'Karier', read: '4 Menit' },
      { file: 'jurusan-kuliah.html', title: 'Memilih Jurusan Kuliah Sesuai Potensi', cat: 'Karier', read: '4 Menit' },
      { file: 'keterampilan-kerja.html', title: 'Menyiapkan Keterampilan untuk Dunia Kerja', cat: 'Karier', read: '4 Menit' }
    ];
    const currentFile = decodeURIComponent(window.location.pathname.split('/').pop() || '').toLowerCase();
    const currentItem = ALL_ARTICLES.find((a) => a.file.toLowerCase() === currentFile);
    if (currentItem) {
      const sameCat = ALL_ARTICLES.filter((a) => a.file !== currentItem.file && a.cat === currentItem.cat);
      const otherCat = ALL_ARTICLES.filter((a) => a.file !== currentItem.file && a.cat !== currentItem.cat);
      const picks = sameCat.concat(otherCat).slice(0, 3);

      const rel = document.createElement('section');
      rel.className = 'related-articles';
      rel.setAttribute('aria-label', 'Artikel terkait');

      const head = document.createElement('div');
      head.className = 'related-articles__head';
      const h2 = document.createElement('h2');
      h2.textContent = 'Baca Juga Artikel Terkait';
      head.appendChild(h2);

      const grid = document.createElement('div');
      grid.className = 'related-articles__grid';
      picks.forEach((item) => {
        const a = document.createElement('a');
        a.className = 'related-card';
        a.href = encodeURI(item.file);
        const cat = document.createElement('span');
        cat.className = 'related-card__cat';
        cat.textContent = item.cat;
        const strong = document.createElement('strong');
        strong.textContent = item.title;
        const small = document.createElement('small');
        small.textContent = 'Bacaan ' + item.read;
        a.append(cat, strong, small);
        grid.appendChild(a);
      });

      rel.append(head, grid);
      articleEl.appendChild(rel);
    }
  }

  // Tombol Kembali ke Atas (Back to Top)
  const topBtn = document.createElement('button');
  topBtn.type = 'button';
  topBtn.className = 'back-to-top';
  topBtn.setAttribute('aria-label', 'Kembali ke atas');
  topBtn.title = 'Kembali ke atas';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(svgNS, 'path');
  path.setAttribute('d', 'M12 19V5M5 12l7-7 7 7');
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '2.4');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(path);
  topBtn.appendChild(svg);
  document.body.appendChild(topBtn);

  const toggleTopBtn = () => {
    topBtn.classList.toggle('is-visible', window.scrollY > 360);
  };
  window.addEventListener('scroll', toggleTopBtn, { passive: true });
  toggleTopBtn();

  topBtn.addEventListener('click', () => {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });
})();
