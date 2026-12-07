// Pencarian Global Terpusat Ruang BK
(function () {
  'use strict';

  function detectBasePrefix() {
    const current = document.currentScript;
    const scripts = current ? [current] : Array.from(document.querySelectorAll('script[src]'));
    for (const s of scripts) {
      const src = s.getAttribute('src') || '';
      if (src.endsWith('search.js')) {
        return src.slice(0, -'search.js'.length);
      }
    }
    return '';
  }

  const base = detectBasePrefix();

  const SEARCH_INDEX = [
    // Halaman Utama
    {
      title: 'Beranda',
      desc: 'Halaman utama Ruang BK, ringkasan layanan, dan artikel pilihan.',
      href: 'index.html',
      tag: 'Halaman',
      keywords: 'home utama ruang bk awal sambutan'
    },
    {
      title: 'Tentang BK',
      desc: 'Pengertian, peran, asas kerahasiaan, dan manfaat layanan Bimbingan dan Konseling.',
      href: 'Tentang-bk.html',
      tag: 'Halaman',
      keywords: 'bimbingan konseling asas tujuan fungsi pengertian manfaat'
    },
    {
      title: 'Layanan BK',
      desc: 'Ringkasan 4 bidang layanan BK: Pribadi, Sosial, Belajar, dan Karier.',
      href: 'layanan.html',
      tag: 'Halaman',
      keywords: 'layanan konseling individu kelompok klasikal konsultasi'
    },
    {
      title: 'Materi Edukasi',
      desc: 'Kumpulan artikel edukasi Bimbingan dan Konseling dengan filter kategori.',
      href: 'web-materi-edukasi/materi-edukasi.html',
      tag: 'Halaman',
      keywords: 'artikel bacaan edukasi tips panduan'
    },
    {
      title: 'Kenali Dirimu',
      desc: 'Kuis refleksi diri 8 pertanyaan untuk mengenali kekuatan dan fokus pengembanganmu.',
      href: 'web-kenali-dirimu/kenali-dirimu.html',
      tag: 'Interaktif',
      keywords: 'kuis tes kepribadian potensi refleksi diri analisis'
    },
    {
      title: 'Tanya BK',
      desc: 'Kirim pertanyaan atau curhat secara anonim dan rahasia kepada Guru BK.',
      href: 'web-tanya-BK/tanya-BK.html',
      tag: 'Layanan',
      keywords: 'konsultasi curhat tanya anonim rahasia guru bk konselor tiket'
    },
    {
      title: 'Tentang Kami',
      desc: 'Mengenal visi, misi, dan tim di balik Ruang BK.',
      href: 'web-tentang-kami/tentang-kami.html',
      tag: 'Halaman',
      keywords: 'tim profil pembuat visi misi kontak'
    },

    // 4 Bidang Layanan
    {
      title: 'Bidang Pribadi',
      desc: 'Mengenal diri, mengelola emosi, percaya diri, dan pengambilan keputusan.',
      href: 'web-Bidang-pribadi/bidang-pribadi.html',
      tag: 'Bidang',
      keywords: 'emosi stres cemas insecure percaya diri jati diri kepribadian'
    },
    {
      title: 'Bidang Sosial',
      desc: 'Komunikasi efektif, pertemanan sehat, toleransi, dan pencegahan bullying.',
      href: 'web-bidang-sosial/bidang-sosial.html',
      tag: 'Bidang',
      keywords: 'teman pergaulan komunikasi konflik perundungan bullying empati'
    },
    {
      title: 'Bidang Belajar',
      desc: 'Strategi belajar efektif, manajemen waktu, fokus, dan mengatasi prokrastinasi.',
      href: 'web-bidang-belajar/bidang-belajar.html',
      tag: 'Bidang',
      keywords: 'nilai ujian motivasi malas menunda fokus konsentrasi waktu'
    },
    {
      title: 'Bidang Karier',
      desc: 'Mengenali minat bakat, memilih jurusan kuliah, dan kesiapan dunia kerja.',
      href: 'web-bidang-karier/bidang-karier.html',
      tag: 'Bidang',
      keywords: 'cita-cita profesi jurusan kuliah kerja magang masa depan'
    },

    // 4 Materi Mendalam per Bidang
    {
      title: 'Materi Mendalam: Bidang Pribadi',
      desc: 'Panduan lengkap kesadaran diri, regulasi emosi, dan penerimaan diri.',
      href: 'web-Bidang-pribadi/materi-pribadi/Materi-pribadi.html',
      tag: 'Materi',
      keywords: 'self-awareness regulasi emosi penerimaan diri catatan refleksi'
    },
    {
      title: 'Materi Mendalam: Bidang Sosial',
      desc: 'Panduan komunikasi asertif, batasan sehat, dan membangun empati.',
      href: 'web-bidang-sosial/materi-sosial/materi-sosial.html',
      tag: 'Materi',
      keywords: 'asertif empati batasan sehat relasi sosial'
    },
    {
      title: 'Materi Mendalam: Bidang Belajar',
      desc: 'Teknik belajar aktif, metode Pomodoro, dan cara mencatat efektif.',
      href: 'web-bidang-belajar/materi-belajar/materi-belajar.html',
      tag: 'Materi',
      keywords: 'pomodoro catatan aktif gaya belajar manajemen waktu'
    },
    {
      title: 'Materi Mendalam: Bidang Karier',
      desc: 'Perencanaan karier bertahap, portofolio, dan eksplorasi profesi.',
      href: 'web-bidang-karier/materi-karier/materi-karier.html',
      tag: 'Materi',
      keywords: 'rencana karier cv portofolio eksplorasi kerja'
    },

    // 11 Artikel Edukasi
    {
      title: 'Mengapa Mengenal Diri Sendiri Itu Penting?',
      desc: 'Artikel Pribadi · 12 Mei 2025 · Kesadaran diri sebagai kompas hidup.',
      href: 'web-materi-edukasi/materi-edukasi/mengenal-diri.html',
      tag: 'Artikel',
      keywords: 'self awareness insecure membandingkan diri jati diri pribadi'
    },
    {
      title: 'Cara Membangun Kepercayaan Diri',
      desc: 'Artikel Pribadi · 8 Mei 2025 · Langkah praktis mengatasi minder dan ragu.',
      href: 'web-materi-edukasi/materi-edukasi/percaya-diri.html',
      tag: 'Artikel',
      keywords: 'pede minder malu self talk positif berani tampil pribadi'
    },
    {
      title: 'Mengelola Emosi Sehat di Usia Remaja',
      desc: 'Artikel Pribadi · 3 Mei 2025 · Cara meredakan marah, sedih, dan cemas.',
      href: 'web-materi-edukasi/materi-edukasi/mengelola-emosi.html',
      tag: 'Artikel',
      keywords: 'marah sedih stres cemas galau overthinking mental health pribadi'
    },
    {
      title: 'Pertemanan Sehat dan Komunikasi Positif',
      desc: 'Artikel Sosial · 10 Mei 2025 · Menjaga hubungan yang saling mendukung.',
      href: 'web-materi-edukasi/materi-edukasi/pertemanan-sehat.html',
      tag: 'Artikel',
      keywords: 'sahabat toxic friend batasan komunikasi positif sosial'
    },
    {
      title: 'Menghargai Perbedaan dan Menyelesaikan Konflik',
      desc: 'Artikel Sosial · 6 Mei 2025 · Sikap toleran dan solusi damai saat berselisih.',
      href: 'web-materi-edukasi/materi-edukasi/menghargai-perbedaan.html',
      tag: 'Artikel',
      keywords: 'toleransi beda pendapat bertengkar damai mediasi sosial'
    },
    {
      title: 'Berani Menolak dan Mencegah Perundungan',
      desc: 'Artikel Sosial · 1 Mei 2025 · Langkah menghadapi dan melaporkan bullying.',
      href: 'web-materi-edukasi/materi-edukasi/mencegah-bullying.html',
      tag: 'Artikel',
      keywords: 'bullying perundungan ejekan kekerasan aman lapor sosial'
    },
    {
      title: 'Mengatasi Kebiasaan Menunda Pekerjaan',
      desc: 'Artikel Belajar · 5 Mei 2025 · Strategi melawan prokrastinasi dan rasa malas.',
      href: 'web-materi-edukasi/materi-edukasi/mengatasi-prokrastinasi.html',
      tag: 'Artikel',
      keywords: 'prokrastinasi menunda malas tugas deadline fokus belajar'
    },
    {
      title: 'Menemukan Gaya Belajar yang Paling Efektif',
      desc: 'Artikel Belajar · 2 Mei 2025 · Mengenali gaya visual, auditori, dan kinestetik.',
      href: 'web-materi-edukasi/materi-edukasi/gaya-belajar.html',
      tag: 'Artikel',
      keywords: 'visual auditori kinestetik cara belajar efektif ujian belajar'
    },
    {
      title: 'Mengenali Minat dan Bakat Sejak Dini',
      desc: 'Artikel Karier · 9 Mei 2025 · Menemukan potensi unik untuk masa depan.',
      href: 'web-materi-edukasi/materi-edukasi/minat-bakat.html',
      tag: 'Artikel',
      keywords: 'bakat minat hobi potensi tes karier masa depan'
    },
    {
      title: 'Memilih Jurusan Kuliah Sesuai Potensi',
      desc: 'Artikel Karier · 4 Mei 2025 · Panduan menentukan program studi tanpa ikut-ikutan.',
      href: 'web-materi-edukasi/materi-edukasi/jurusan-kuliah.html',
      tag: 'Artikel',
      keywords: 'kuliah universitas prodi jurusan snbp snbt karier'
    },
    {
      title: 'Menyiapkan Keterampilan untuk Dunia Kerja',
      desc: 'Artikel Karier · 27 Apr 2025 · Soft skill dan hard skill yang dibutuhkan industri.',
      href: 'web-materi-edukasi/materi-edukasi/keterampilan-kerja.html',
      tag: 'Artikel',
      keywords: 'kerja soft skill komunikasi kerja tim wawancara karier'
    }
  ];

  const header = document.getElementById('header');
  const searchBtn = document.getElementById('searchBtn');
  const searchPanel = document.getElementById('searchPanel');
  const searchInput = document.getElementById('searchInput');
  const searchClose = document.getElementById('searchClose');
  const searchResults = document.getElementById('searchResults');
  const nav = document.getElementById('nav');
  const menuBtn = document.getElementById('menuBtn');

  if (!searchBtn || !searchPanel || !searchInput || !searchResults) return;

  // Batasi panjang input pencarian untuk mencegah potensi ReDoS
  searchInput.maxLength = 120;

  let searchCloseTimer = null;
  let selectedIndex = -1;

  function resolveHref(relativePath) {
    return base + encodeURI(relativePath);
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function appendHighlightedText(parent, text, tokens) {
    if (!tokens.length) {
      parent.textContent = text;
      return;
    }
    const pattern = tokens.map(escapeRegExp).join('|');
    const regex = new RegExp('(' + pattern + ')', 'gi');
    const parts = text.split(regex);
    parts.forEach((part) => {
      if (!part) return;
      const isMatch = tokens.some((t) => part.toLowerCase() === t);
      if (isMatch) {
        const mark = document.createElement('mark');
        mark.className = 'search-mark';
        mark.textContent = part;
        parent.appendChild(mark);
      } else {
        parent.appendChild(document.createTextNode(part));
      }
    });
  }

  function scoreItem(item, rawQuery, tokens) {
    const title = item.title.toLowerCase();
    const desc = item.desc.toLowerCase();
    const tag = item.tag.toLowerCase();
    const keywords = (item.keywords || '').toLowerCase();

    let score = 0;
    if (title.startsWith(rawQuery)) score += 120;

    for (const token of tokens) {
      let matched = false;
      if (title.includes(token)) {
        score += 60;
        matched = true;
      }
      if (tag.includes(token)) {
        score += 40;
        matched = true;
      }
      if (keywords.includes(token)) {
        score += 30;
        matched = true;
      }
      if (desc.includes(token)) {
        score += 15;
        matched = true;
      }
      if (!matched) return 0;
    }
    return score;
  }

  function updateSelection(newIndex) {
    const items = searchResults.querySelectorAll('.search-item');
    if (!items.length) {
      selectedIndex = -1;
      return;
    }
    if (newIndex < 0) newIndex = items.length - 1;
    if (newIndex >= items.length) newIndex = 0;
    selectedIndex = newIndex;

    items.forEach((el, idx) => {
      const active = idx === selectedIndex;
      el.classList.toggle('is-selected', active);
      el.setAttribute('aria-selected', String(active));
      if (active) {
        el.scrollIntoView({ block: 'nearest' });
      }
    });
  }

  function renderSearch(query) {
    const raw = query.slice(0, 120).trim().toLowerCase();
    const tokens = raw ? Array.from(new Set(raw.split(/\s+/).filter(Boolean))).slice(0, 8) : [];
    selectedIndex = -1;

    let list;
    if (tokens.length) {
      list = SEARCH_INDEX
        .map((item) => ({ item, score: scoreItem(item, raw, tokens) }))
        .filter((entry) => entry.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 8)
        .map((entry) => entry.item);
    } else {
      list = SEARCH_INDEX.slice(0, 5);
    }

    searchResults.replaceChildren();
    searchResults.setAttribute('role', 'listbox');

    if (!list.length) {
      const empty = document.createElement('p');
      empty.className = 'search-empty';
      empty.textContent = 'Tidak ada materi yang cocok. Coba kata kunci lain seperti "emosi", "bullying", "jurusan", atau "belajar".';
      searchResults.appendChild(empty);
      return;
    }

    list.forEach((item, index) => {
      const a = document.createElement('a');
      a.className = 'search-item';
      a.href = resolveHref(item.href);
      a.setAttribute('role', 'option');
      a.setAttribute('aria-selected', 'false');
      a.addEventListener('click', () => setSearchOpen(false));
      a.addEventListener('mouseenter', () => {
        selectedIndex = index;
        searchResults.querySelectorAll('.search-item').forEach((el, idx) => {
          const active = idx === index;
          el.classList.toggle('is-selected', active);
          el.setAttribute('aria-selected', String(active));
        });
      });

      const left = document.createElement('span');
      const strong = document.createElement('strong');
      appendHighlightedText(strong, item.title, tokens);

      const small = document.createElement('small');
      appendHighlightedText(small, item.desc, tokens);
      left.append(strong, small);

      const badge = document.createElement('em');
      badge.textContent = item.tag;
      a.append(left, badge);
      searchResults.appendChild(a);
    });
  }

  function closeMobileMenu() {
    if (nav && menuBtn && nav.classList.contains('is-open')) {
      nav.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  }

  function setSearchOpen(open) {
    window.clearTimeout(searchCloseTimer);
    if (open) {
      searchPanel.classList.remove('is-opening', 'is-closing');
      void searchPanel.offsetWidth;
      searchPanel.hidden = false;
      searchPanel.classList.add('is-opening');
      closeMobileMenu();
      renderSearch(searchInput.value);
      window.setTimeout(() => searchInput.focus(), 20);
    } else if (!searchPanel.hidden) {
      searchPanel.classList.remove('is-opening');
      searchPanel.classList.add('is-closing');
      searchCloseTimer = window.setTimeout(() => {
        searchPanel.hidden = true;
        searchPanel.classList.remove('is-closing');
      }, 230);
    }
    searchBtn.setAttribute('aria-expanded', String(open));
  }

  searchBtn.addEventListener('click', () => {
    setSearchOpen(searchBtn.getAttribute('aria-expanded') !== 'true');
  });

  if (searchClose) {
    searchClose.addEventListener('click', () => {
      setSearchOpen(false);
      searchBtn.focus();
    });
  }

  searchInput.addEventListener('input', () => renderSearch(searchInput.value));

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      updateSelection(selectedIndex + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      updateSelection(selectedIndex - 1);
    } else if (e.key === 'Enter') {
      const items = searchResults.querySelectorAll('.search-item');
      if (!items.length) return;
      const target = selectedIndex >= 0 ? items[selectedIndex] : items[0];
      if (target) {
        e.preventDefault();
        setSearchOpen(false);
        window.location.href = target.href;
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setSearchOpen(false);
      searchBtn.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (header && !header.contains(e.target) && !searchPanel.hidden) {
      setSearchOpen(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !searchPanel.hidden) {
      setSearchOpen(false);
    }
  });
})();
