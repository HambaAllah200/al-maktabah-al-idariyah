(function () {
  const config = window.SITE_CONFIG || {};
  const hadiths = window.HADITH_DATA || [];
  const pageRoot = document.body.dataset.root || ".";
  const page = document.body.dataset.page || "";

  const esc = (value = "") => String(value).replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));

  function navLink(path, label, key) {
    const active = page === key ? "active" : "";
    return `<a class="${active}" href="${pageRoot}/${path}">${label}</a>`;
  }

  function renderShell() {
    const header = document.getElementById("site-header");
    if (header) {
      header.innerHTML = `
        <div class="topbar">
          <div class="container nav-wrap">
            <a class="brand" href="${pageRoot}/index.html" aria-label="Beranda Al-Maktabah Al-Idariyah">
              <span class="brand-mark">م</span>
              <span class="brand-name">AL-MAKTABAH AL-IDARIYAH<small>Direktori Hadis Manajemen</small></span>
            </a>
            <nav class="nav-links" id="main-nav" aria-label="Navigasi utama">
              ${navLink("index.html", "Beranda", "home")}
              ${navLink("peta-konsep.html", "Peta Konsep", "map")}
              ${navLink("panduan.html", "Panduan", "guide")}
              ${navLink("klaster-1.html", "Klaster 1", "cluster")}
              ${navLink("daftar-pustaka.html", "Referensi", "refs")}
              ${navLink("refleksi.html", "Refleksi", "reflection")}
            </nav>
            <div class="nav-actions">
              <button class="icon-btn" id="theme-toggle" aria-label="Ganti tema" title="Ganti tema">◐</button>
              <button class="icon-btn menu-toggle" id="menu-toggle" aria-label="Buka menu" title="Menu">☰</button>
            </div>
          </div>
        </div>`;
    }
    const footer = document.getElementById("site-footer");
    if (footer) {
      footer.innerHTML = `
        <footer class="footer">
          <div class="container footer-inner">
            <div><strong>AL-MAKTABAH AL-IDARIYAH · المكتبة الإدارية</strong><p>Direktori tematik hadis untuk praktik manajemen modern.</p></div>
            <div class="footer-links">
              <a href="${pageRoot}/peta-konsep.html">Peta Konsep</a>
              <a href="${pageRoot}/panduan.html">Panduan</a>
              <a href="${pageRoot}/klaster-1.html">Klaster 1</a>
              <a href="${pageRoot}/daftar-pustaka.html">Referensi</a>
            </div>
          </div>
        </footer>`;
    }
    const menuToggle = document.getElementById("menu-toggle");
    menuToggle?.addEventListener("click", () => document.getElementById("main-nav")?.classList.toggle("open"));
    const themeToggle = document.getElementById("theme-toggle");
    const savedTheme = localStorage.getItem("am-idariyah-theme");
    if (savedTheme === "dark") document.body.classList.add("dark");
    themeToggle?.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      localStorage.setItem("am-idariyah-theme", document.body.classList.contains("dark") ? "dark" : "light");
    });
    const topButton = document.getElementById("back-top");
    if (topButton) {
      window.addEventListener("scroll", () => topButton.classList.toggle("show", window.scrollY > 450));
      topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }
  }

  function renderHome() {
    const el = document.getElementById("home-content");
    if (!el) return;
    el.innerHTML = `
      <section class="hero">
        <div class="container hero-inner">
          <div class="hero-grid">
            <div>
              <span class="eyebrow">Digital thematic directory · Management studies</span>
              <h1>${esc(config.title || "Al-Maktabah Al-Idariyah")}</h1>
              <div class="arabic-title">${esc(config.arabicTitle || "المكتبة الإدارية")}</div>
              <p>${esc(config.tagline || "Direktori Tematik Hadis untuk Praktik Manajemen Modern")}. Menghubungkan sumber hadis, kajian ‘Ulum al-Hadis, dan penerapan nilai Islam ke dalam praktik manajemen sumber daya manusia serta kepemimpinan.</p>
              <div class="hero-actions">
                <a class="btn btn-primary" href="klaster-1.html">Jelajahi Direktori <span>↗</span></a>
                <a class="btn btn-ghost" href="peta-konsep.html">Lihat Peta Konsep</a>
              </div>
            </div>
            <div class="hero-art" aria-hidden="true">
              <div class="book-visual"><div class="book-ar">المكتبة</div><div class="book-line"></div><div class="book-title">HADIS &<br>MANAGEMENT</div><div class="book-sub">Knowledge · Ethics · Practice</div></div>
              <div class="floating-note">5 HADIS UTAMA · KLASTER 01</div>
            </div>
          </div>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="section-heading"><div><span class="kicker">Tentang direktori</span><h2>Hadis sebagai dasar etika manajerial</h2><p>Belajar membaca sumber, memahami kualitas riwayat, lalu mengubah nilai hadis menjadi kebijakan yang dapat dijalankan.</p></div></div>
          <div class="grid grid-3">
            <article class="card"><div class="card-icon">⌕</div><h3>Telusuri sumber</h3><p>Setiap hadis dilengkapi nama kitab, pengarang, nomor, sistematika kitab, dan tautan takhrij.</p><a class="card-link" href="panduan.html">Pelajari metode →</a></article>
            <article class="card"><div class="card-icon">✦</div><h3>Pahami kualitas</h3><p>Direktori membedakan kuantitas dan kualitas hadis serta mencatat penilaian ulama secara hati-hati.</p><a class="card-link" href="panduan.html#klasifikasi">Baca klasifikasi →</a></article>
            <article class="card"><div class="card-icon">◎</div><h3>Terapkan POAC</h3><p>Nilai hadis diterjemahkan menjadi perencanaan, pembagian tugas, pelaksanaan, dan pengawasan.</p><a class="card-link" href="klaster-1.html">Lihat penerapan →</a></article>
          </div>
        </div>
      </section>
      <section class="section" style="padding-top:0">
        <div class="container">
          <div class="callout"><div class="symbol">✧</div><p><strong>Visi Direktori</strong><br>${esc(config.vision || "Menjadi ruang belajar digital yang menghubungkan sumber hadis dan praktik manajemen.")}</p></div>
        </div>
      </section>
      <section class="section" style="padding-top:0">
        <div class="container">
          <div class="section-heading"><div><span class="kicker">Ruang lingkup tugas individu</span><h2>Klaster 1 · MSDM & Kepemimpinan</h2><p>Lima tema hadis yang dibahas dalam direktori ini.</p></div><a class="btn btn-outline" href="klaster-1.html">Buka klaster →</a></div>
          <div class="grid grid-3">
            ${hadiths.slice(0,3).map(h => `<a class="card card-flat" href="hadis/${h.id}.html"><span class="tag">Hadis ${h.number}</span><h3 style="margin-top:14px">${esc(h.shortTitle)}</h3><p>${esc(h.theme)}</p><span class="card-link">Baca hadis →</span></a>`).join("")}
          </div>
        </div>
      </section>`;
  }

  function renderCluster() {
    const el = document.getElementById("cluster-content");
    if (!el) return;
    el.innerHTML = `
      <div class="page-intro"><div class="container"><span class="eyebrow">Klaster tematik 01</span><h1>Manajemen SDM & Kepemimpinan</h1><p>Fokus pada Human Resource Management, amanah pemimpin, pengupahan, profesionalisme, motivasi, komunikasi, dan kesejahteraan pekerja.</p><div style="margin-top:16px"><span class="tag">5 hadis utama</span> <span class="tag gold">POAC + studi kasus Indonesia</span></div></div></div>
      <section class="section"><div class="container">
        <div class="callout"><div class="symbol">ⓘ</div><p><strong>Catatan ruang lingkup:</strong> Tugas individu ini mengembangkan Klaster 1 sesuai pembagian satu mahasiswa satu klaster. Klaster 2 (Pemasaran & Operasional) dan Klaster 3 (Keuangan & Perilaku Organisasi) merupakan ruang lingkup mahasiswa/kelompok lain, sehingga tidak diisi dalam versi ini.</p></div>
        <div class="search-row"><div class="search-box"><input id="hadith-search" type="search" placeholder="Cari hadis, tema, atau kata kunci…" aria-label="Cari hadis"></div><span class="result-count" id="result-count">5 hadis ditemukan</span></div>
        <div class="grid grid-2" id="hadith-grid">
          ${hadiths.map(h => `<article class="card hadith-card" data-number="${h.number}" data-search="${esc((h.title+" "+h.theme+" "+h.keywords).toLowerCase())}">
            <div class="card-top"><span class="tag">HADIS ${h.number}</span><span class="theme">${esc(h.theme)}</span></div>
            <h3>${esc(h.title)}</h3>
            <div class="arabic-preview" dir="rtl">${esc(h.arabic.slice(0,95))}…</div>
            <p>${esc(h.translation.slice(0,150))}…</p>
            <div class="card-bottom"><span>${esc(h.sourcePrimary)} · ${esc(h.sourceNumber)}</span><a class="card-link" href="hadis/${h.id}.html">Buka pembahasan →</a></div>
          </article>`).join("")}
        </div>
        <div class="empty-state" id="empty-state">Tidak ada hadis yang cocok. Coba kata kunci lain.</div>
      </div></section>`;
    const input = document.getElementById("hadith-search");
    input?.addEventListener("input", () => {
      const query = input.value.toLowerCase().trim();
      let count = 0;
      document.querySelectorAll(".hadith-card").forEach(card => {
        const show = card.dataset.search.includes(query);
        card.style.display = show ? "flex" : "none";
        if (show) count++;
      });
      document.getElementById("result-count").textContent = `${count} hadis ditemukan`;
      document.getElementById("empty-state").style.display = count ? "none" : "block";
    });
  }

  function renderHadithDetail() {
    const el = document.getElementById("hadith-detail");
    if (!el) return;
    const id = document.body.dataset.hadith;
    const h = hadiths.find(item => item.id === id);
    if (!h) { el.innerHTML = "<p>Materi hadis tidak ditemukan.</p>"; return; }
    const poacLabels = [
      ["P", "Planning", h.poac.planning],
      ["O", "Organizing", h.poac.organizing],
      ["A", "Actuating", h.poac.actuating],
      ["C", "Controlling", h.poac.controlling]
    ];
    el.innerHTML = `
      <div class="container">
        <div class="breadcrumb"><a href="../index.html">Beranda</a><span>/</span><a href="../klaster-1.html">Klaster 1</a><span>/</span><b>${esc(h.shortTitle)}</b></div>
        <div class="detail-hero"><span class="tag">HADIS ${h.number} · KLASTER 1</span><h1>${esc(h.title)}</h1><p>${esc(h.theme)} · ${esc(h.sourcePrimary)}</p></div>
        <div class="detail-layout">
          <main class="detail-main">
            <section class="card detail-section" id="teks"><h2><span class="section-num">01</span> Teks Arab dan Terjemah</h2><div class="arabic-text" lang="ar" dir="rtl">${esc(h.arabic)}</div><div class="translation"><strong>Terjemah Indonesia</strong><br>${esc(h.translation)}</div><p style="margin-top:12px;font-size:11px">Perhatikan bahwa penerapan nilai hadis pada konteks manajemen merupakan analisis etis, bukan perubahan makna literal hadis.</p></section>
            <section class="card detail-section" id="sumber"><h2><span class="section-num">02</span> Nama Kitab Sumber</h2><div class="meta-grid"><div class="meta-box"><span>Nama kitab</span><strong>${esc(h.sourcePrimary)}</strong></div><div class="meta-box"><span>Pengarang</span><strong>${esc(h.sourceAuthor)}</strong></div><div class="meta-box"><span>Nomor hadis</span><strong>${esc(h.sourceNumber)}</strong></div><div class="meta-box"><span>Perawi sahabat</span><strong>${esc(h.narrator)}</strong></div></div>${h.sourceSecondary ? `<p style="margin-top:13px"><strong>Riwayat atau rujukan pembanding:</strong> ${esc(h.sourceSecondary)}</p>` : ""}</section>
            <section class="card detail-section" id="jenis-kitab"><h2><span class="section-num">03</span> Penjelasan Jenis Kitab</h2><span class="tag gold">${esc(h.sourceType)}</span><p style="margin-top:13px">${esc(h.sourceWhy)}</p></section>
            <section class="card detail-section" id="kuantitas"><h2><span class="section-num">05</span> Status Kuantitas Hadis</h2><div class="status-box"><span>Klasifikasi kuantitas</span><strong>${esc(h.quantity)}</strong><p>${esc(h.quantityReason)}</p></div><p style="margin-top:12px">Catatan metode: subkategori masyhur, ‘aziz, dan gharib ditentukan dengan memeriksa jumlah perawi pada tiap tingkatan sanad. Penilaian dalam direktori ini dibatasi pada jalur yang disebutkan, bukan klaim atas semua variasi sanad.</p></section>
            <section class="card detail-section" id="kualitas"><h2><span class="section-num">06</span> Status Kualitas Hadis</h2><div class="status-box"><span>Penilaian kualitas</span><strong>${esc(h.quality)}</strong><p>${esc(h.qualityNote)}</p></div></section>
            <section class="card detail-section" id="poac"><h2><span class="section-num">07</span> Analisis Implikasi Manajerial (POAC)</h2><p>Nilai hadis diterjemahkan menjadi tindakan manajerial yang dapat dimasukkan ke kebijakan, SOP, dan indikator kinerja. Analisis berikut merupakan pengembangan kontekstual untuk bidang MSDM dan kepemimpinan.</p><div class="poac-grid">${poacLabels.map(([letter,label,text]) => `<article class="poac-box"><span class="poac-letter">${letter} · POAC</span><h3>${label}</h3><p>${esc(text)}</p></article>`).join("")}</div><div class="callout" style="margin-top:14px"><div class="symbol">✓</div><p><strong>Contoh indikator/KPI:</strong> Gunakan indikator yang sesuai dengan isi hadis, misalnya ketepatan pembayaran upah, penyelesaian keluhan, kepatuhan SOP, tingkat insiden, atau hasil audit internal.</p></div></section>
            <section class="card detail-section case-panel" id="kasus"><span class="case-label kicker">08 · Studi Kasus Manajemen Modern</span><h2 style="margin-top:10px">${esc(h.caseTitle)}</h2><p><strong>Fakta kasus:</strong> ${esc(h.caseFacts)}</p><p><strong>Analisis dan penerapan hadis:</strong> ${esc(h.caseAnalysis)}</p><div class="source-list">${h.caseLinks.map(link => `<a href="${esc(link.url)}" target="_blank" rel="noopener noreferrer">${esc(link.label)}</a>`).join("")}</div></section>
            <section class="card detail-section" id="rujukan"><h2><span class="section-num">↗</span> Rujukan Takhrij dan Sumber</h2><div class="source-list">${h.sourceLinks.map(link => `<a href="${esc(link.url)}" target="_blank" rel="noopener noreferrer">${esc(link.label)}</a>`).join("")}</div></section>
            <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:20px 0 45px"><a class="btn btn-outline" href="../klaster-1.html">← Kembali ke Klaster</a><button class="btn btn-solid" onclick="window.print()">Cetak halaman ↗</button></div>
          </main>
          <aside class="detail-sidebar">
            <div class="card sidebar-card"><h3>Isi Pembahasan</h3><a href="#teks">01 · Teks Arab & Terjemah</a><a href="#sumber">02 · Kitab Sumber</a><a href="#jenis-kitab">03 · Jenis Kitab</a><a href="#kuantitas">05 · Kuantitas</a><a href="#kualitas">06 · Kualitas</a><a href="#poac">07 · Analisis POAC</a><a href="#kasus">08 · Studi Kasus</a><a href="#rujukan">Rujukan</a></div>
            <div class="card sidebar-card"><h3>Progres Membaca</h3><span style="font-size:11px;color:var(--muted)">Gulir untuk membaca pembahasan</span><div class="progress-track"><span id="reading-progress"></span></div></div>
            <div class="card sidebar-card"><h3>Hadis Lainnya</h3>${hadiths.filter(x => x.id !== h.id).map(x => `<a href="${x.id}.html">${x.number} · ${esc(x.shortTitle)}</a>`).join("")}</div>
          </aside>
        </div>
      </div>`;
    const progress = document.getElementById("reading-progress");
    window.addEventListener("scroll", () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const percent = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
      if (progress) progress.style.width = `${percent}%`;
    });
  }

  function renderReflection() {
    const el = document.getElementById("reflection-content");
    if (!el) return;
    el.innerHTML = `
      <div class="page-intro"><div class="container"><span class="eyebrow">Penutup direktori</span><h1>Refleksi Manajerial</h1><p>Menilai tantangan penerapan nilai hadis ketika seorang mahasiswa berada pada posisi pengambil keputusan di bidang sumber daya manusia.</p></div></div>
      <section class="section"><div class="container">
        <div class="grid grid-2">
          <article class="card"><span class="tag gold">Pertanyaan refleksi</span><h2 style="font:800 23px 'Manrope';margin:16px 0 10px">Jika menjadi Manajer HRD, hadis mana yang paling sulit diterapkan?</h2><p>Jelaskan alasan, hambatan yang mungkin muncul di perusahaan, dan langkah yang akan dilakukan agar nilai hadis tersebut tetap dapat diterapkan secara realistis.</p><p style="margin-top:12px">Pertimbangkan faktor arus kas, target perusahaan, tekanan atasan, perbedaan kepentingan, budaya kerja, dan kepatuhan terhadap peraturan ketenagakerjaan.</p></article>
          <article class="card"><span class="tag">Contoh jawaban reflektif</span><h3 style="margin-top:15px">Hadis tentang pemenuhan upah pekerja</h3><p>Menurut saya, hadis tentang pemberian upah tepat waktu menjadi salah satu hadis yang paling menantang diterapkan ketika perusahaan mengalami kesulitan keuangan. Manajer HRD dapat menghadapi tekanan untuk tetap menjalankan operasional, sementara karyawan membutuhkan kepastian penghasilan. Kondisi tersebut menuntut perencanaan payroll yang matang, komunikasi yang jujur, serta koordinasi dengan bagian keuangan dan pimpinan.</p><p>Jika menjadi Manajer HRD, saya akan memastikan hak karyawan dihitung secara transparan, membuat daftar kewajiban yang harus dipenuhi, dan menyusun mekanisme eskalasi jika terjadi hambatan pembayaran. Saya juga akan mendorong perusahaan memiliki dana cadangan payroll serta menyampaikan informasi secara terbuka tanpa memberikan janji yang tidak realistis. Penerapan hadis tidak cukup melalui slogan, tetapi harus diwujudkan dalam kebijakan dan pengawasan yang jelas.</p></article>
        </div>
        <div class="card" style="margin-top:18px"><h3>Tulis refleksi pribadi</h3><p>Kolom ini dapat diisi dan disimpan sementara di perangkat yang digunakan. Jawaban tidak dikirim ke server.</p><textarea class="reflection-box" id="reflection-answer" placeholder="Tuliskan refleksi pribadi di sini..."></textarea><div class="save-row"><span class="save-message" id="save-message">Belum ada jawaban tersimpan.</span><button class="btn btn-solid" id="save-reflection">Simpan refleksi</button></div></div>
      </div></section>`;
    const input = document.getElementById("reflection-answer");
    const message = document.getElementById("save-message");
    const saved = localStorage.getItem("am-idariyah-reflection");
    if (saved) { input.value = saved; message.textContent = "Jawaban tersimpan di perangkat ini."; }
    document.getElementById("save-reflection")?.addEventListener("click", () => {
      localStorage.setItem("am-idariyah-reflection", input.value);
      message.textContent = "Refleksi berhasil disimpan di perangkat ini.";
    });
  }

  renderShell();
  renderHome();
  renderCluster();
  renderHadithDetail();
  renderReflection();
})();
