// Komunitas
(() => {
  const layout = document.getElementById("komunitasLayout");
  const sidebar = document.getElementById("sidebarKomunitas");
  if (!layout || !sidebar) return;

  const sidebarToggle = document.getElementById("sidebarToggle");
  const sidebarClose = document.getElementById("sidebarDrawerClose");
  const overlay = document.getElementById("komunitasOverlay");
  const mobileQuery = window.matchMedia("(max-width: 767px)");

  // ---------- Sidebar ----------
  function bukaDrawer() {
    sinkronPosisiDrawer();
    layout.classList.add("sidebar-open");
    overlay?.classList.add("is-open");
    sidebarToggle?.setAttribute("aria-expanded", "true");
    sidebarToggle?.setAttribute("aria-label", "Tutup menu komunitas");
    document.body.classList.add("menu-open");
    // pindahkan fokus ke tombol tutup di dalam drawer (HP)
    requestAnimationFrame(() => sidebarClose?.focus());
  }

  // drawer & overlay dimulai tepat di batas bawah navbar
  function sinkronPosisiDrawer() {
    const navbar = document.querySelector(".navbar");
    const bawah = navbar?.getBoundingClientRect().bottom ?? 80;
    document.documentElement.style.setProperty(
      "--kom-drawer-top",
      `${Math.max(0, bawah)}px`,
    );
  }

  function tutupDrawer() {
    layout.classList.remove("sidebar-open");
    overlay?.classList.remove("is-open");
    if (mobileQuery.matches) {
      sidebarToggle?.setAttribute("aria-expanded", "false");
      sidebarToggle?.setAttribute("aria-label", "Buka menu komunitas");
    }
    document.body.classList.remove("menu-open");
  }

  sidebarToggle?.addEventListener("click", () => {
    if (mobileQuery.matches) {
      if (layout.classList.contains("sidebar-open")) {
        tutupDrawer();
      } else {
        bukaDrawer();
      }
      return;
    }

    const diciutkan = layout.classList.toggle("sidebar-collapsed");
    sidebarToggle.setAttribute("aria-expanded", String(!diciutkan));
    sidebarToggle.setAttribute(
      "aria-label",
      diciutkan ? "Buka sidebar" : "Tutup sidebar",
    );
  });

  overlay?.addEventListener("click", tutupDrawer);

  sidebarClose?.addEventListener("click", () => {
    tutupDrawer();
    sidebarToggle?.focus();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && layout.classList.contains("sidebar-open")) {
      tutupDrawer();
      sidebarToggle?.focus();
    }
  });

  // klik menu di HP langsung tutup drawer
  sidebar.querySelectorAll(".sidebar-item").forEach((item) => {
    item.addEventListener("click", () => {
      if (mobileQuery.matches) tutupDrawer();
    });
  });

  // sinkronkan tombol saat pindah antara HP dan desktop
  function sinkronTombol() {
    if (mobileQuery.matches) {
      sidebarToggle?.setAttribute("aria-expanded", "false");
      sidebarToggle?.setAttribute("aria-label", "Buka menu komunitas");
    } else {
      const diciutkan = layout.classList.contains("sidebar-collapsed");
      sidebarToggle?.setAttribute("aria-expanded", String(!diciutkan));
      sidebarToggle?.setAttribute(
        "aria-label",
        diciutkan ? "Buka sidebar" : "Tutup sidebar",
      );
    }
  }

  // Header situs memakai trik `top: -55px` yang mengasumsikan tinggi
  // announcement bar desktop. Di HP tinggi announcement berbeda (dan bar
  // ini dibuat auto oleh CSS komunitas), jadi hitung offset aktual agar
  // navbar menempel utuh dan toolbar menu pas tepat di bawah navbar.
  const rootEl = document.documentElement;
  function sinkronOffsetSticky() {
    const navbar = document.querySelector(".navbar");
    const announ = document.querySelector(".announcement-bar");
    const navH = navbar?.offsetHeight || 80;
    rootEl.style.setProperty("--kom-nav-h", `${navH}px`);

    if (mobileQuery.matches) {
      const announH = announ?.offsetHeight || 0;
      rootEl.style.setProperty("--kom-header-top", `${-announH}px`);
    } else {
      rootEl.style.removeProperty("--kom-header-top");
    }
  }

  mobileQuery.addEventListener("change", (event) => {
    if (!event.matches) tutupDrawer();
    sinkronTombol();
    sinkronOffsetSticky();
  });

  sinkronTombol();
  sinkronOffsetSticky();
  window.addEventListener("resize", sinkronOffsetSticky);
  window.addEventListener("resize", sinkronPosisiDrawer);
  window.addEventListener("scroll", sinkronPosisiDrawer, { passive: true });
  window.addEventListener("load", sinkronOffsetSticky);
  if (document.fonts?.ready) {
    document.fonts.ready.then(sinkronOffsetSticky).catch(() => {});
  }

  // ---------- Postingan ----------
  const posts = document.querySelectorAll(".post-card");

  function salinTeks(teks) {
    if (navigator.clipboard?.writeText) {
      return navigator.clipboard.writeText(teks);
    }

    return new Promise((resolve, reject) => {
      const area = document.createElement("textarea");
      area.value = teks;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy");
        resolve();
      } catch (error) {
        reject(error);
      } finally {
        area.remove();
      }
    });
  }

  posts.forEach((post) => {
    // like
    const likeButton = post.querySelector(".post-action--like");
    const likeCount = likeButton?.querySelector(".post-action-count");
    const likeIcon = likeButton?.querySelector("i");

    likeButton?.addEventListener("click", () => {
      const aktif = likeButton.classList.toggle("is-active");
      likeButton.setAttribute("aria-pressed", String(aktif));
      likeIcon?.classList.toggle("fa-solid", aktif);
      likeIcon?.classList.toggle("fa-regular", !aktif);

      if (likeCount) {
        const angka = Number(likeCount.textContent) || 0;
        likeCount.textContent = String(
          aktif ? angka + 1 : Math.max(0, angka - 1),
        );
      }
    });

    // simpan
    const saveButton = post.querySelector(".post-action--save");
    const saveLabel = saveButton?.querySelector("span");
    const saveIcon = saveButton?.querySelector("i");

    saveButton?.addEventListener("click", () => {
      const aktif = saveButton.classList.toggle("is-active");
      saveButton.setAttribute("aria-pressed", String(aktif));
      saveIcon?.classList.toggle("fa-solid", aktif);
      saveIcon?.classList.toggle("fa-regular", !aktif);
      if (saveLabel) saveLabel.textContent = aktif ? "Tersimpan" : "Simpan";
    });

    // komentar
    const commentButton = post.querySelector(".post-action--comment");
    const commentCount = commentButton?.querySelector(".post-action-count");
    const commentPanel = post.querySelector(".post-comments");
    const commentForm = post.querySelector(".post-comment-form");
    const commentInput = post.querySelector(".post-comment-input");
    const commentList = post.querySelector(".post-comment-list");

    commentButton?.addEventListener("click", () => {
      const akanBuka = commentPanel.hidden;
      commentPanel.hidden = !akanBuka;
      commentButton.setAttribute("aria-expanded", String(akanBuka));
      if (akanBuka) commentInput?.focus();
    });

    commentForm?.addEventListener("submit", (event) => {
      event.preventDefault();
      const teks = commentInput?.value.trim();
      if (!teks) return;

      const item = document.createElement("li");
      const nama = document.createElement("strong");
      nama.textContent = "Kamu";
      item.append(nama, document.createTextNode(` ${teks}`));
      commentList?.appendChild(item);

      if (commentCount) {
        const angka = Number(commentCount.textContent) || 0;
        commentCount.textContent = String(angka + 1);
      }

      commentInput.value = "";
      commentInput.focus();
    });

    // bagikan
    const shareButton = post.querySelector(".post-action--share");
    const shareLabel = shareButton?.querySelector("span");
    let shareTimer;

    shareButton?.addEventListener("click", async () => {
      const url = `${window.location.href.split("#")[0]}#${post.id}`;

      try {
        if (navigator.share) {
          await navigator.share({
            title: document.title,
            text: "Lihat postingan komunitas NextCode ini!",
            url,
          });
          return;
        }

        await salinTeks(url);
        shareButton.classList.add("is-copied");
        if (shareLabel) shareLabel.textContent = "Tersalin";
        clearTimeout(shareTimer);
        shareTimer = setTimeout(() => {
          shareButton.classList.remove("is-copied");
          if (shareLabel) shareLabel.textContent = "Bagikan";
        }, 1800);
      } catch (error) {
        // pengguna membatalkan share / clipboard gagal, abaikan
      }
    });
  });

  // ---------- Tab switcher ----------
  const tabs = Array.from(
    document.querySelectorAll(".komunitas-feed .feed-tab"),
  );
  const feedList = document.getElementById("feedList");
  const originalOrder = Array.from(document.querySelectorAll(".post-card"));

  function urutkanPost(tab) {
    if (!feedList) return;

    const daftar = [...originalOrder];

    if (tab.dataset.tab === "top") {
      daftar.sort((a, b) => {
        const sukaA =
          Number(
            a.querySelector(".post-action--like .post-action-count")
              ?.textContent,
          ) || 0;
        const sukaB =
          Number(
            b.querySelector(".post-action--like .post-action-count")
              ?.textContent,
          ) || 0;
        return sukaB - sukaA;
      });
    }

    feedList.append(...daftar);
  }

  function aktifkanTab(tab) {
    tabs.forEach((item) => {
      const aktif = item === tab;
      item.classList.toggle("is-active", aktif);
      item.setAttribute("aria-selected", String(aktif));
      item.tabIndex = aktif ? 0 : -1;
    });

    feedList?.setAttribute("aria-labelledby", tab.id);
    urutkanPost(tab);
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => aktifkanTab(tab));

    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const arah = event.key === "ArrowRight" ? 1 : -1;
      const berikutnya = tabs[(index + arah + tabs.length) % tabs.length];
      berikutnya.focus();
      aktifkanTab(berikutnya);
    });
  });

  const tabAktif = tabs.find((tab) => tab.classList.contains("is-active"));
  if (tabAktif) aktifkanTab(tabAktif);

  // ---------- Leaderboard ----------
  const leaderboardData = {
    mingguan: [
      { nama: "Nadia Safira", username: "nadiasafira", xp: 12450 },
      { nama: "Rizky Pratama", username: "rizkypratama", xp: 11820 },
      { nama: "Bela Kirana", username: "belakirana", xp: 10940 },
      { nama: "Arka Pradana", username: "arkapradana", xp: 9870 },
      { nama: "Fajar Ramadhan", username: "fajarramadhan", xp: 8650 },
      { nama: "Ayu Maharani", username: "ayumaharani", xp: 7920 },
      { nama: "Dimas Saputra", username: "dimassaputra", xp: 7340 },
      { nama: "Salsabila Putri", username: "salsabilaputri", xp: 6810 },
      { nama: "Bagas Nugroho", username: "bagasnugroho", xp: 6250 },
      { nama: "Intan Permata", username: "intanpermata", xp: 5780 },
    ],
    sepanjang: [
      { nama: "Rizky Pratama", username: "rizkypratama", xp: 48920 },
      { nama: "Nadia Safira", username: "nadiasafira", xp: 46350 },
      { nama: "Dimas Saputra", username: "dimassaputra", xp: 41870 },
      { nama: "Ayu Maharani", username: "ayumaharani", xp: 39540 },
      { nama: "Arka Pradana", username: "arkapradana", xp: 36210 },
      { nama: "Bela Kirana", username: "belakirana", xp: 33780 },
      { nama: "Salsabila Putri", username: "salsabilaputri", xp: 30960 },
      { nama: "Bagas Nugroho", username: "bagasnugroho", xp: 28150 },
      { nama: "Intan Permata", username: "intanpermata", xp: 25430 },
      { nama: "Gilang Ramadhan", username: "gilangramadhan", xp: 22780 },
    ],
  };

  const leaderboardSection = document.getElementById("leaderboard");
  const leaderboardTabs = Array.from(
    document.querySelectorAll(".leaderboard-tabs .feed-tab"),
  );
  const leaderboardList = document.getElementById("leaderboardList");
  const formatAngka = new Intl.NumberFormat("id-ID");

  function inisialNama(nama) {
    return nama
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((kata) => kata.charAt(0).toUpperCase())
      .join("");
  }

  function renderLeaderboard(periode) {
    if (!leaderboardList) return;

    const data = [...(leaderboardData[periode] || [])]
      .sort((a, b) => b.xp - a.xp)
      .slice(0, 10);

    leaderboardList.replaceChildren();

    data.forEach((orang, index) => {
      const peringkat = index + 1;
      const baris = document.createElement("li");
      baris.className = "leaderboard-row";

      const nomor = document.createElement("span");
      nomor.className = "leaderboard-rank";
      if (peringkat <= 3) nomor.classList.add(`is-${peringkat}`);
      nomor.textContent = String(peringkat);

      const avatar = document.createElement("span");
      avatar.className = "leaderboard-avatar";
      avatar.setAttribute("aria-hidden", "true");
      avatar.textContent = inisialNama(orang.nama);

      const user = document.createElement("div");
      user.className = "leaderboard-user";

      const nama = document.createElement("p");
      nama.className = "leaderboard-name";
      nama.textContent = orang.nama;

      const username = document.createElement("p");
      username.className = "leaderboard-username";
      username.textContent = `@${orang.username}`;

      user.append(nama, username);

      const xp = document.createElement("span");
      xp.className = "leaderboard-xp";
      xp.textContent = `${formatAngka.format(orang.xp)} XP`;

      baris.append(nomor, avatar, user, xp);
      leaderboardList.append(baris);
    });
  }

  function aktifkanTabLeaderboard(tab) {
    leaderboardTabs.forEach((item) => {
      const aktif = item === tab;
      item.classList.toggle("is-active", aktif);
      item.setAttribute("aria-selected", String(aktif));
      item.tabIndex = aktif ? 0 : -1;
    });

    leaderboardList?.setAttribute("aria-labelledby", tab.id);
    renderLeaderboard(tab.dataset.period);
  }

  leaderboardTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => aktifkanTabLeaderboard(tab));

    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const arah = event.key === "ArrowRight" ? 1 : -1;
      const berikutnya =
        leaderboardTabs[
          (index + arah + leaderboardTabs.length) % leaderboardTabs.length
        ];
      berikutnya.focus();
      aktifkanTabLeaderboard(berikutnya);
    });
  });

  const tabLeaderboardAktif = leaderboardTabs.find((tab) =>
    tab.classList.contains("is-active"),
  );
  if (tabLeaderboardAktif) aktifkanTabLeaderboard(tabLeaderboardAktif);

  // ---------- Pameran Proyek ----------
  const showcaseSection = document.getElementById("pameran-proyek");
  const showcaseGrid = document.getElementById("showcaseGrid");
  const showcaseEmpty = document.getElementById("showcaseEmpty");
  const showcaseToast = document.getElementById("showcaseToast");
  const showcaseNewBtn = document.getElementById("showcaseNewBtn");
  const showcaseTabs = Array.from(
    document.querySelectorAll(".showcase-tabs .feed-tab"),
  );
  const showcaseFilters = Array.from(
    document.querySelectorAll(".showcase-filter"),
  );

  const proyekData = [
    {
      id: 1,
      judul: "Nebula Landing Page",
      deskripsi:
        "Landing page produk SaaS dengan animasi halus dan layout responsif.",
      kategori: "HTML/CSS",
      mentor: true,
      suka: 128,
      tanggal: "2026-12-28",
      nama: "Arka Pradana",
      username: "arkapradana",
      cover: "linear-gradient(135deg, #5913ff, #fd44b0)",
      gambar: "https://picsum.photos/seed/nextcode-nebula/600/450",
    },
    {
      id: 2,
      judul: "TaskFlow Mini",
      deskripsi: "Aplikasi catatan tugas harian dengan penyimpanan lokal.",
      kategori: "React",
      mentor: true,
      suka: 96,
      tanggal: "2026-12-30",
      nama: "Nadia Safira",
      username: "nadiasafira",
      cover: "linear-gradient(135deg, #0f96e8, #66c1fb)",
      gambar: "https://picsum.photos/seed/nextcode-taskflow/600/450",
    },
    {
      id: 3,
      judul: "Snake Garden",
      deskripsi: "Game ular klasik dengan taman interaktif di atas kanvas.",
      kategori: "Game",
      mentor: false,
      suka: 74,
      tanggal: "2026-12-25",
      nama: "Bela Kirana",
      username: "belakirana",
      cover: "linear-gradient(135deg, #6fa60a, #b2ea3a)",
      gambar: "https://picsum.photos/seed/nextcode-snake/600/450",
    },
    {
      id: 4,
      judul: "CuacaKu API",
      deskripsi:
        "Pengecek cuaca sederhana yang memanggil API dan menampilkan grafik.",
      kategori: "JavaScript",
      mentor: true,
      suka: 152,
      tanggal: "2026-12-20",
      nama: "Rizky Pratama",
      username: "rizkypratama",
      cover: "linear-gradient(135deg, #3a5413, #39b0f7)",
      gambar: "https://picsum.photos/seed/nextcode-cuacaku/600/450",
    },
    {
      id: 5,
      judul: "Bot Perpustakaan",
      deskripsi: "Bot pencatat peminjaman buku berbasis Python dan CSV.",
      kategori: "Python",
      mentor: false,
      suka: 61,
      tanggal: "2026-12-29",
      nama: "Fajar Ramadhan",
      username: "fajarramadhan",
      cover: "linear-gradient(135deg, #d97706, #1d2f04)",
      gambar: "https://picsum.photos/seed/nextcode-perpustakaan/600/450",
    },
    {
      id: 6,
      judul: "Portofolio Neon",
      deskripsi: "Situs portofolio pribadi dengan tema gelap dan aksen neon.",
      kategori: "Portofolio",
      mentor: true,
      suka: 110,
      tanggal: "2026-12-31",
      nama: "Ayu Maharani",
      username: "ayumaharani",
      cover: "linear-gradient(135deg, #6400ff, #0c436e)",
      gambar: "https://picsum.photos/seed/nextcode-portofolio/600/450",
    },
    {
      id: 7,
      judul: "Dashboard Kopi",
      deskripsi: "Konsep dasbor penjualan kedai kopi dengan grafik interaktif.",
      kategori: "Desain",
      mentor: false,
      suka: 45,
      tanggal: "2026-12-18",
      nama: "Dimas Saputra",
      username: "dimassaputra",
      cover: "linear-gradient(135deg, #8d2449, #c83661)",
      gambar: "https://picsum.photos/seed/nextcode-dashboard/600/450",
    },
    {
      id: 8,
      judul: "Kalkulator Kas",
      deskripsi: "Pencatat pemasukan dan pengeluaran dengan ringkasan bulanan.",
      kategori: "JavaScript",
      mentor: false,
      suka: 38,
      tanggal: "2026-12-27",
      nama: "Salsabila Putri",
      username: "salsabilaputri",
      cover: "linear-gradient(135deg, #075185, #8874ff)",
      gambar: "https://picsum.photos/seed/nextcode-kasku/600/450",
    },
    {
      id: 9,
      judul: "Pomodoro Hijau",
      deskripsi:
        "Timer fokus belajar dengan pengingat istirahat bergaya minimal.",
      kategori: "HTML/CSS",
      mentor: false,
      suka: 83,
      tanggal: "2026-12-22",
      nama: "Bagas Nugroho",
      username: "bagasnugroho",
      cover: "linear-gradient(135deg, #90cf13, #082b49)",
      gambar: "https://picsum.photos/seed/nextcode-pomodoro/600/450",
    },
  ];

  const stateShowcase = {
    tab: "top",
    filter: "Semua",
  };

  const formatTanggal = new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  function waktuUnggah(tanggal) {
    const lalu = new Date(tanggal);
    const selisihHari = Math.max(
      0,
      Math.round(
        (new Date().setHours(0, 0, 0, 0) - lalu.setHours(0, 0, 0, 0)) /
          86400000,
      ),
    );

    if (selisihHari === 0) return "Hari ini";
    if (selisihHari === 1) return "1 hari lalu";
    if (selisihHari < 7) return `${selisihHari} hari lalu`;
    return formatTanggal.format(new Date(tanggal));
  }

  let toastTimer;
  function tampilkanToast(pesan) {
    if (!showcaseToast) return;
    showcaseToast.textContent = pesan;
    showcaseToast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      showcaseToast.hidden = true;
    }, 1800);
  }

  function buatKartuProyek(proyek) {
    const kartu = document.createElement("article");
    kartu.className = "showcase-card";
    kartu.dataset.projectId = String(proyek.id);

    const cover = document.createElement("div");
    cover.className = "showcase-cover";
    cover.style.setProperty("--cover-bg", proyek.cover);

    if (proyek.mentor) {
      const badge = document.createElement("span");
      badge.className = "showcase-badge";
      badge.textContent = "Pilihan Mentor";
      cover.append(badge);
    }

    const gambar = document.createElement("img");
    gambar.className = "showcase-cover-img";
    gambar.src = proyek.gambar;
    gambar.alt = `Sampul proyek ${proyek.judul}`;
    gambar.width = 600;
    gambar.height = 450;
    gambar.loading = "lazy";
    gambar.addEventListener("load", () => gambar.classList.add("is-loaded"), {
      once: true,
    });
    gambar.addEventListener("error", () => gambar.remove(), { once: true });
    if (gambar.complete && gambar.naturalWidth > 0) {
      gambar.classList.add("is-loaded");
    }
    cover.append(gambar);

    const body = document.createElement("div");
    body.className = "showcase-body";

    const judul = document.createElement("h3");
    judul.className = "showcase-title";
    judul.textContent = proyek.judul;

    const deskripsi = document.createElement("p");
    deskripsi.className = "showcase-desc";
    deskripsi.textContent = proyek.deskripsi;

    const meta = document.createElement("div");
    meta.className = "showcase-meta";

    const avatar = document.createElement("span");
    avatar.className = "showcase-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = inisialNama(proyek.nama);

    const author = document.createElement("div");
    author.className = "showcase-author";

    const username = document.createElement("span");
    username.className = "showcase-username";
    username.textContent = `@${proyek.username}`;

    const waktu = document.createElement("span");
    waktu.className = "showcase-time";
    waktu.textContent = waktuUnggah(proyek.tanggal);

    author.append(username, waktu);

    const tombolSuka = document.createElement("button");
    tombolSuka.type = "button";
    tombolSuka.className = "showcase-like";
    tombolSuka.setAttribute("aria-pressed", "false");
    tombolSuka.setAttribute(
      "aria-label",
      `Suka proyek ${proyek.judul} milik ${proyek.nama}`,
    );

    const ikon = document.createElement("i");
    ikon.className = "fa-regular fa-heart";
    ikon.setAttribute("aria-hidden", "true");

    const jumlah = document.createElement("span");
    jumlah.textContent = String(proyek.suka);

    tombolSuka.append(ikon, jumlah);

    tombolSuka.addEventListener("click", () => {
      const aktif = !tombolSuka.classList.contains("is-active");
      proyek.suka += aktif ? 1 : -1;
      tombolSuka.classList.toggle("is-active", aktif);
      tombolSuka.setAttribute("aria-pressed", String(aktif));
      ikon.classList.toggle("fa-solid", aktif);
      ikon.classList.toggle("fa-regular", !aktif);
      jumlah.textContent = String(proyek.suka);
    });

    meta.append(avatar, author, tombolSuka);
    body.append(judul, deskripsi, meta);
    kartu.append(cover, body);

    return kartu;
  }

  function renderShowcase() {
    if (!showcaseGrid) return;

    let daftar = proyekData.filter((proyek) => {
      const cocokKategori =
        stateShowcase.filter === "Semua" ||
        proyek.kategori === stateShowcase.filter;
      const cocokMentor = stateShowcase.tab !== "mentor" || proyek.mentor;
      return cocokKategori && cocokMentor;
    });

    if (stateShowcase.tab === "top") {
      daftar.sort((a, b) => b.suka - a.suka);
    } else if (stateShowcase.tab === "new") {
      daftar.sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal));
    } else {
      daftar.sort((a, b) => b.suka - a.suka);
    }

    showcaseGrid.replaceChildren();
    daftar.forEach((proyek) => {
      showcaseGrid.append(buatKartuProyek(proyek));
    });

    if (showcaseEmpty) showcaseEmpty.hidden = daftar.length > 0;
    showcaseGrid.hidden = daftar.length === 0;
  }

  function aktifkanTabShowcase(tab) {
    showcaseTabs.forEach((item) => {
      const aktif = item === tab;
      item.classList.toggle("is-active", aktif);
      item.setAttribute("aria-selected", String(aktif));
      item.tabIndex = aktif ? 0 : -1;
    });

    stateShowcase.tab = tab.dataset.showcaseTab;
    showcaseGrid?.setAttribute("aria-labelledby", tab.id);
    renderShowcase();
  }

  showcaseTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => aktifkanTabShowcase(tab));

    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const arah = event.key === "ArrowRight" ? 1 : -1;
      const berikutnya =
        showcaseTabs[
          (index + arah + showcaseTabs.length) % showcaseTabs.length
        ];
      berikutnya.focus();
      aktifkanTabShowcase(berikutnya);
    });
  });

  showcaseFilters.forEach((filter) => {
    filter.addEventListener("click", () => {
      showcaseFilters.forEach((item) => {
        const aktif = item === filter;
        item.classList.toggle("is-active", aktif);
        item.setAttribute("aria-pressed", String(aktif));
      });

      stateShowcase.filter = filter.dataset.showcaseFilter;
      renderShowcase();
    });
  });

  showcaseNewBtn?.addEventListener("click", () => {
    tampilkanToast("Segera hadir");
  });

  const tabShowcaseAktif = showcaseTabs.find((tab) =>
    tab.classList.contains("is-active"),
  );
  if (tabShowcaseAktif) aktifkanTabShowcase(tabShowcaseAktif);

  // ---------- Event ----------
  const eventSection = document.getElementById("event");
  const eventFeatured = document.getElementById("eventFeatured");
  const eventList = document.getElementById("eventList");
  const eventEmpty = document.getElementById("eventEmpty");
  const eventTabs = Array.from(
    document.querySelectorAll(".event-tabs .feed-tab"),
  );
  const eventModalOverlay = document.getElementById("eventModalOverlay");
  const eventModalBody = document.getElementById("eventModalBody");
  const eventModalClose = document.getElementById("eventModalClose");
  const eventToast = document.getElementById("eventToast");

  // Keluarkan overlay & toast dari <main> karena global CSS `main { z-index: 0 }`
  // membuat stacking context sehingga modal bisa tertutup navbar.
  if (eventModalOverlay) document.body.appendChild(eventModalOverlay);
  if (eventToast) document.body.appendChild(eventToast);

  const eventData = [
    {
      id: "30-hari-ngoding",
      judul: "30 Hari Ngoding",
      ringkas:
        "Tantangan ngoding harian selama 30 hari. Bangun kebiasaan, kumpulkan XP, dan menangkan hadiah.",
      penjelasan:
        "Program tantangan harian NextCode untuk membangun kebiasaan ngoding yang konsisten. Setiap hari kamu mendapat satu tantangan kecil sesuai jalur belajarmu, mulai dari HTML/CSS, JavaScript, hingga Python. Kumpulkan XP, jaga streak, dan ikuti review bersama mentor setiap akhir pekan.",
      mulai: "2027-01-01T00:00:00+07:00",
      selesai: "2027-01-30T23:59:59+07:00",
      tanggalLabel: "1–30 Januari 2027",
      lokasi: "Online · Discord NextCode",
      gambar: "https://picsum.photos/seed/nextcode-event-30hari/900/600",
      pemateri: ["Tim Mentor NextCode", "Dewi Lestari", "Bima Arya"],
      jadwal: [
        {
          waktu: "Setiap hari",
          acara: "Tantangan harian dibuka pukul 07.00 WIB.",
        },
        {
          waktu: "Sabtu",
          acara: "Review progres dan sesi tanya jawab mentor pukul 19.00 WIB.",
        },
        {
          waktu: "30 Jan",
          acara: "Pengumuman pemenang streak terbaik dan penutupan program.",
        },
      ],
      syarat: [
        "Terdaftar sebagai member komunitas NextCode.",
        "Mengikuti minimal 25 dari 30 tantangan harian.",
        "Mengunggah progres dengan tag #30HariNgoding di komunitas.",
      ],
    },
    {
      id: "workshop-uiux-dasar",
      judul: "Workshop UI/UX Dasar",
      ringkas:
        "Belajar prinsip dasar UI/UX, menyusun wireframe, hingga membuat prototipe pertama.",
      penjelasan:
        "Workshop pemula yang membedah alur kerja seorang UI/UX designer: memahami pengguna, menyusun wireframe, menjaga konsistensi komponen, dan membuat prototipe interaktif. Peserta akan mengerjakan studi kasus mini secara langsung bersama mentor.",
      mulai: "2027-01-23T19:00:00+07:00",
      selesai: "2027-01-23T21:00:00+07:00",
      tanggalLabel: "Sabtu, 23 Januari 2027 · 19.00 WIB",
      lokasi: "Online · Zoom NextCode",
      gambar: "https://picsum.photos/seed/nextcode-event-uiux/900/600",
      pemateri: ["Nadia Safira"],
      jadwal: [
        { waktu: "19.00", acara: "Pembukaan dan pengenalan UI/UX." },
        { waktu: "19.20", acara: "Materi prinsip desain dan wireframe." },
        { waktu: "20.10", acara: "Demo membuat prototipe di Figma." },
        { waktu: "20.45", acara: "Tanya jawab dan tugas mini." },
      ],
      syarat: [
        "Member komunitas NextCode.",
        "Menginstal Figma atau menyiapkan kertas dan pulpen.",
        "Mengisi formulir pendaftaran sebelum hari H.",
      ],
    },
    {
      id: "hackathon-nextcode",
      judul: "Hackathon NextCode",
      ringkas:
        "Ajang adu ide dan kode selama tiga hari. Bentuk tim, bangun produk, dan menangkan hadiah.",
      penjelasan:
        "Hackathon tahunan NextCode kembali hadir! Selama tiga hari, peserta berkolaborasi dalam tim untuk membangun solusi digital atas tema yang diumumkan saat pembukaan. Tersedia mentoring dari engineer berpengalaman, sesi review, dan presentasi akhir di hadapan juri.",
      mulai: "2027-02-01T09:00:00+07:00",
      selesai: "2027-02-03T21:00:00+07:00",
      tanggalLabel: "1–3 Februari 2027",
      lokasi: "Online · Discord NextCode",
      gambar: "https://picsum.photos/seed/nextcode-event-hackathon/900/600",
      pemateri: ["Dewi Lestari", "Bima Arya", "Juri Tamu NextCode"],
      jadwal: [
        {
          waktu: "1 Feb",
          acara: "Opening, pengumuman tema, dan pembentukan tim.",
        },
        {
          waktu: "2 Feb",
          acara: "Coding marathon dengan sesi mentoring berkala.",
        },
        {
          waktu: "3 Feb",
          acara: "Finalisasi produk, presentasi, dan pengumuman pemenang.",
        },
      ],
      syarat: [
        "Tim terdiri dari 1–4 orang.",
        "Seluruh anggota terdaftar sebagai member NextCode.",
        "Proyek dibuat orisinal selama masa hackathon.",
      ],
    },
    {
      id: "code-jam-desember",
      judul: "Code Jam Desember: Algoritma Seru",
      ringkas:
        "Adu cepat menyelesaikan soal algoritma dan logika pemrograman bersama member lain.",
      penjelasan:
        "Code Jam edisi Desember telah selesai. Peserta mengerjakan serangkaian soal logika dan algoritma dengan tingkat kesulitan bertahap menggunakan bahasa favorit masing-masing. Terima kasih kepada seluruh peserta!",
      mulai: "2026-12-05T09:00:00+07:00",
      selesai: "2026-12-06T21:00:00+07:00",
      tanggalLabel: "5–6 Desember 2026",
      lokasi: "Online · Discord NextCode",
      gambar: "https://picsum.photos/seed/nextcode-event-codejam/900/600",
      pemateri: ["Bima Arya"],
      jadwal: [
        { waktu: "Hari 1", acara: "Babak penyisihan: 8 soal logika dasar." },
        { waktu: "Hari 2", acara: "Babak final: 4 soal algoritma lanjutan." },
        { waktu: "Minggu", acara: "Pembahasan soal dan pengumuman pemenang." },
      ],
      syarat: [
        "Member komunitas NextCode.",
        "Mengerjakan soal secara individu.",
        "Dilarang menggunakan jawaban yang dibuat orang lain.",
      ],
    },
    {
      id: "kelas-git-github",
      judul: "Kelas Git & GitHub Dasar",
      ringkas:
        "Belajar version control dari nol: commit, branch, pull request, hingga kolaborasi.",
      penjelasan:
        "Kelas Git & GitHub Dasar telah selesai dan dihadiri puluhan member. Materi mencakup konsep repository, commit, branch, merge, pull request, serta cara berkolaborasi dalam proyek tim. Materi rekaman dibagikan di kanal komunitas.",
      mulai: "2026-12-12T13:00:00+07:00",
      selesai: "2026-12-12T15:30:00+07:00",
      tanggalLabel: "Sabtu, 12 Desember 2026 · 13.00 WIB",
      lokasi: "Online · Zoom NextCode",
      gambar: "https://picsum.photos/seed/nextcode-event-git/900/600",
      pemateri: ["Arka Pradana"],
      jadwal: [
        { waktu: "13.00", acara: "Konsep version control dan instalasi Git." },
        { waktu: "13.45", acara: "Commit, branch, dan merge." },
        { waktu: "14.45", acara: "GitHub, pull request, dan kolaborasi." },
      ],
      syarat: [
        "Member komunitas NextCode.",
        "Git sudah terinstal di perangkat.",
        "Memiliki akun GitHub.",
      ],
    },
  ];

  const stateEvent = { tab: "akan-datang" };
  const labelStatusEvent = {
    "akan-datang": "Akan Datang",
    berlangsung: "Berlangsung",
    selesai: "Selesai",
  };

  const eventCoverFallback = {
    "30-hari-ngoding": "linear-gradient(135deg, #547e0d, #b2ea3a)",
    "workshop-uiux-dasar": "linear-gradient(135deg, #5913ff, #66c1fb)",
    "hackathon-nextcode": "linear-gradient(135deg, #3e00b0, #fd44b0)",
    "code-jam-desember": "linear-gradient(135deg, #075185, #39b0f7)",
    "kelas-git-github": "linear-gradient(135deg, #446311, #90cf13)",
  };

  function pasangGambarEvent(gambar, eventItem) {
    gambar.addEventListener("load", () => gambar.classList.add("is-loaded"), {
      once: true,
    });
    gambar.addEventListener("error", () => gambar.remove(), { once: true });
    if (gambar.complete && gambar.naturalWidth > 0) {
      gambar.classList.add("is-loaded");
    }
    return gambar;
  }

  const formatterHari = new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    timeZone: "Asia/Jakarta",
  });
  const formatterBulan = new Intl.DateTimeFormat("id-ID", {
    month: "short",
    timeZone: "Asia/Jakarta",
  });

  function statusEvent(eventItem, sekarang = new Date()) {
    const mulai = new Date(eventItem.mulai);
    const selesai = new Date(eventItem.selesai);
    if (sekarang < mulai) return "akan-datang";
    if (sekarang > selesai) return "selesai";
    return "berlangsung";
  }

  function tanggalSingkat(eventItem) {
    const mulai = new Date(eventItem.mulai);
    const selesai = new Date(eventItem.selesai);
    const hariMulai = formatterHari.format(mulai);
    const hariSelesai = formatterHari.format(selesai);
    const bedaHari =
      mulai.getFullYear() !== selesai.getFullYear() ||
      mulai.getMonth() !== selesai.getMonth() ||
      mulai.getDate() !== selesai.getDate();
    return {
      hari: bedaHari ? `${hariMulai}–${hariSelesai}` : hariMulai,
      bulan: formatterBulan.format(mulai).replace(".", ""),
      range: bedaHari,
    };
  }

  let eventToastTimer;
  function tampilkanToastEvent(pesan) {
    if (!eventToast) return;
    eventToast.textContent = pesan;
    eventToast.hidden = false;
    clearTimeout(eventToastTimer);
    eventToastTimer = setTimeout(() => {
      eventToast.hidden = true;
    }, 1800);
  }

  function pasangTombolDaftar(container) {
    container.querySelectorAll(".event-register-btn").forEach((tombol) => {
      tombol.addEventListener("click", () =>
        tampilkanToastEvent("Segera hadir"),
      );
    });
  }

  function buatLencanaStatus(status) {
    const lencana = document.createElement("span");
    lencana.className = `event-status event-status--${status}`;
    lencana.textContent = labelStatusEvent[status];
    return lencana;
  }

  function renderEventUnggulan() {
    if (!eventFeatured) return;

    const denganStatus = eventData.map((eventItem) => ({
      ...eventItem,
      status: statusEvent(eventItem),
    }));

    const sedangBerlangsung = denganStatus.find(
      (eventItem) => eventItem.status === "berlangsung",
    );
    const akanDatang = denganStatus
      .filter((eventItem) => eventItem.status === "akan-datang")
      .sort((a, b) => new Date(a.mulai) - new Date(b.mulai));

    const unggulan = sedangBerlangsung || akanDatang[0] || null;
    eventFeatured.replaceChildren();
    if (!unggulan) return;

    const kartu = document.createElement("article");
    kartu.className = "event-featured-card";

    const media = document.createElement("div");
    media.className = "event-featured-media";
    media.style.background =
      eventCoverFallback[unggulan.id] ||
      "linear-gradient(135deg, #20202a, #101014)";

    const gambar = pasangGambarEvent(document.createElement("img"), unggulan);
    gambar.src = unggulan.gambar;
    gambar.alt = `Poster ${unggulan.judul}`;
    gambar.loading = "lazy";
    media.append(gambar, buatLencanaStatus(unggulan.status));

    const body = document.createElement("div");
    body.className = "event-featured-body";

    const judul = document.createElement("h2");
    judul.className = "event-featured-title";
    judul.textContent = unggulan.judul;

    const deskripsi = document.createElement("p");
    deskripsi.className = "event-featured-desc";
    deskripsi.textContent = unggulan.ringkas;

    const meta = document.createElement("div");
    meta.className = "event-featured-meta";

    const barisTanggal = document.createElement("p");
    barisTanggal.className = "event-meta-item";
    const ikonTanggal = document.createElement("i");
    ikonTanggal.className = "fa-regular fa-calendar";
    ikonTanggal.setAttribute("aria-hidden", "true");
    barisTanggal.append(
      ikonTanggal,
      document.createTextNode(unggulan.tanggalLabel),
    );

    const barisLokasi = document.createElement("p");
    barisLokasi.className = "event-meta-item";
    const ikonLokasi = document.createElement("i");
    ikonLokasi.className = "fa-solid fa-location-dot";
    ikonLokasi.setAttribute("aria-hidden", "true");
    barisLokasi.append(ikonLokasi, document.createTextNode(unggulan.lokasi));

    meta.append(barisTanggal, barisLokasi);
    body.append(judul, deskripsi, meta);

    if (unggulan.status !== "selesai") {
      const tombolDaftar = document.createElement("button");
      tombolDaftar.type = "button";
      tombolDaftar.className = "event-btn event-btn--solid event-register-btn";
      tombolDaftar.textContent = "Daftar";
      body.append(tombolDaftar);
    }

    kartu.append(media, body);
    eventFeatured.append(kartu);
    pasangTombolDaftar(eventFeatured);
  }

  function buatBarisEvent(eventItem) {
    const status = statusEvent(eventItem);
    const tanggal = tanggalSingkat(eventItem);

    const baris = document.createElement("article");
    baris.className = `event-row is-${status}`;

    const kotakTanggal = document.createElement("div");
    kotakTanggal.className = "event-date-box";
    const hari = document.createElement("span");
    hari.className = "event-date-day";
    if (tanggal.range) hari.classList.add("is-range");
    hari.textContent = tanggal.hari;
    const bulan = document.createElement("span");
    bulan.className = "event-date-month";
    bulan.textContent = tanggal.bulan;
    kotakTanggal.append(hari, bulan);

    const utama = document.createElement("div");
    utama.className = "event-row-main";

    const judulBaris = document.createElement("h3");
    judulBaris.className = "event-row-title";

    const nama = document.createElement("span");
    nama.className = "event-row-name";
    nama.textContent = eventItem.judul;

    const lencana = document.createElement("span");
    lencana.className = `event-row-status event-row-status--${status}`;
    lencana.textContent = labelStatusEvent[status];

    judulBaris.append(nama, lencana);

    const info = document.createElement("div");
    info.className = "event-row-info";

    const infoTanggal = document.createElement("span");
    const ikonTanggal = document.createElement("i");
    ikonTanggal.className = "fa-regular fa-calendar";
    ikonTanggal.setAttribute("aria-hidden", "true");
    infoTanggal.append(
      ikonTanggal,
      document.createTextNode(eventItem.tanggalLabel),
    );

    const infoLokasi = document.createElement("span");
    const ikonLokasi = document.createElement("i");
    ikonLokasi.className = "fa-solid fa-location-dot";
    ikonLokasi.setAttribute("aria-hidden", "true");
    infoLokasi.append(ikonLokasi, document.createTextNode(eventItem.lokasi));

    info.append(infoTanggal, infoLokasi);
    utama.append(judulBaris, info);

    const aksi = document.createElement("div");
    aksi.className = "event-row-action";
    const tombolDetail = document.createElement("button");
    tombolDetail.type = "button";
    tombolDetail.className = "event-detail-btn";
    tombolDetail.textContent = "Detail";
    tombolDetail.setAttribute("aria-haspopup", "dialog");
    tombolDetail.addEventListener("click", () => bukaModalEvent(eventItem));
    aksi.append(tombolDetail);

    baris.append(kotakTanggal, utama, aksi);
    return baris;
  }

  function renderEventList() {
    if (!eventList) return;

    const statusAktif = stateEvent.tab;
    let daftar = eventData.filter(
      (eventItem) => statusEvent(eventItem) === statusAktif,
    );

    if (statusAktif === "selesai") {
      daftar.sort((a, b) => new Date(b.mulai) - new Date(a.mulai));
    } else {
      daftar.sort((a, b) => new Date(a.mulai) - new Date(b.mulai));
    }

    eventList.replaceChildren();
    daftar.forEach((eventItem) => {
      eventList.append(buatBarisEvent(eventItem));
    });

    if (eventEmpty) eventEmpty.hidden = daftar.length > 0;
  }

  let eventFokusSebelumModal = null;

  function bukaModalEvent(eventItem) {
    if (!eventModalOverlay || !eventModalBody) return;

    const status = statusEvent(eventItem);
    eventFokusSebelumModal = document.activeElement;
    eventModalBody.replaceChildren();

    const media = document.createElement("div");
    media.className = "event-modal-media";
    media.style.background =
      eventCoverFallback[eventItem.id] ||
      "linear-gradient(135deg, #20202a, #101014)";
    const gambar = pasangGambarEvent(document.createElement("img"), eventItem);
    gambar.src = eventItem.gambar;
    gambar.alt = `Poster ${eventItem.judul}`;
    media.append(gambar, buatLencanaStatus(status));

    const konten = document.createElement("div");
    konten.className = "event-modal-content";

    const judul = document.createElement("h2");
    judul.className = "event-modal-title";
    judul.id = "eventModalTitle";
    judul.textContent = eventItem.judul;

    const meta = document.createElement("div");
    meta.className = "event-modal-meta";

    const barisTanggal = document.createElement("span");
    barisTanggal.className = "event-meta-item";
    const ikonTanggal = document.createElement("i");
    ikonTanggal.className = "fa-regular fa-calendar";
    ikonTanggal.setAttribute("aria-hidden", "true");
    barisTanggal.append(
      ikonTanggal,
      document.createTextNode(eventItem.tanggalLabel),
    );

    const barisLokasi = document.createElement("span");
    barisLokasi.className = "event-meta-item";
    const ikonLokasi = document.createElement("i");
    ikonLokasi.className = "fa-solid fa-location-dot";
    ikonLokasi.setAttribute("aria-hidden", "true");
    barisLokasi.append(ikonLokasi, document.createTextNode(eventItem.lokasi));
    meta.append(barisTanggal, barisLokasi);

    const bagianTentang = document.createElement("section");
    bagianTentang.className = "event-modal-section";
    const judulTentang = document.createElement("h3");
    const ikonTentang = document.createElement("i");
    ikonTentang.className = "fa-solid fa-circle-info";
    ikonTentang.setAttribute("aria-hidden", "true");
    judulTentang.append(ikonTentang, document.createTextNode("Tentang Event"));
    const teksTentang = document.createElement("p");
    teksTentang.textContent = eventItem.penjelasan;
    bagianTentang.append(judulTentang, teksTentang);

    const bagianJadwal = document.createElement("section");
    bagianJadwal.className = "event-modal-section";
    const judulJadwal = document.createElement("h3");
    const ikonJadwal = document.createElement("i");
    ikonJadwal.className = "fa-regular fa-clock";
    ikonJadwal.setAttribute("aria-hidden", "true");
    judulJadwal.append(ikonJadwal, document.createTextNode("Jadwal"));
    const daftarJadwal = document.createElement("ul");
    daftarJadwal.className = "event-schedule";
    eventItem.jadwal.forEach((itemJadwal) => {
      const li = document.createElement("li");
      const waktu = document.createElement("span");
      waktu.className = "event-schedule-time";
      waktu.textContent = itemJadwal.waktu;
      const acara = document.createElement("span");
      acara.textContent = itemJadwal.acara;
      li.append(waktu, acara);
      daftarJadwal.append(li);
    });
    bagianJadwal.append(judulJadwal, daftarJadwal);

    const bagianPemateri = document.createElement("section");
    bagianPemateri.className = "event-modal-section";
    const judulPemateri = document.createElement("h3");
    const ikonPemateri = document.createElement("i");
    ikonPemateri.className = "fa-solid fa-users";
    ikonPemateri.setAttribute("aria-hidden", "true");
    judulPemateri.append(ikonPemateri, document.createTextNode("Pemateri"));
    const wadahPemateri = document.createElement("div");
    wadahPemateri.className = "event-speakers";
    eventItem.pemateri.forEach((namaPemateri) => {
      const chip = document.createElement("span");
      chip.className = "event-speaker";
      const avatar = document.createElement("span");
      avatar.className = "event-speaker-avatar";
      avatar.setAttribute("aria-hidden", "true");
      avatar.textContent = inisialNama(namaPemateri);
      chip.append(avatar, document.createTextNode(namaPemateri));
      wadahPemateri.append(chip);
    });
    bagianPemateri.append(judulPemateri, wadahPemateri);

    const bagianSyarat = document.createElement("section");
    bagianSyarat.className = "event-modal-section";
    const judulSyarat = document.createElement("h3");
    const ikonSyarat = document.createElement("i");
    ikonSyarat.className = "fa-solid fa-list-check";
    ikonSyarat.setAttribute("aria-hidden", "true");
    judulSyarat.append(
      ikonSyarat,
      document.createTextNode("Syarat & Ketentuan"),
    );
    const daftarSyarat = document.createElement("ul");
    daftarSyarat.className = "event-requirements";
    eventItem.syarat.forEach((syarat) => {
      const li = document.createElement("li");
      const ikonCek = document.createElement("i");
      ikonCek.className = "fa-solid fa-check event-requirement-icon";
      ikonCek.setAttribute("aria-hidden", "true");
      const teksSyarat = document.createElement("span");
      teksSyarat.textContent = syarat;
      li.append(ikonCek, teksSyarat);
      daftarSyarat.append(li);
    });
    bagianSyarat.append(judulSyarat, daftarSyarat);

    konten.append(
      judul,
      meta,
      bagianTentang,
      bagianJadwal,
      bagianPemateri,
      bagianSyarat,
    );

    if (status !== "selesai") {
      const footer = document.createElement("div");
      footer.className = "event-modal-footer";
      const tombolDaftar = document.createElement("button");
      tombolDaftar.type = "button";
      tombolDaftar.className = "event-btn event-btn--solid event-register-btn";
      tombolDaftar.textContent = "Daftar Sekarang";
      footer.append(tombolDaftar);
      konten.append(footer);
    }

    eventModalBody.append(media, konten);
    pasangTombolDaftar(eventModalBody);

    eventModalOverlay.hidden = false;
    document.body.style.overflow = "hidden";
    eventModalClose?.focus();
  }

  function tutupModalEvent() {
    if (!eventModalOverlay || eventModalOverlay.hidden) return;
    eventModalOverlay.hidden = true;
    document.body.style.overflow = "";
    if (
      eventFokusSebelumModal &&
      typeof eventFokusSebelumModal.focus === "function"
    ) {
      eventFokusSebelumModal.focus();
    }
  }

  eventModalClose?.addEventListener("click", tutupModalEvent);
  eventModalOverlay?.addEventListener("click", (event) => {
    if (event.target === eventModalOverlay) tutupModalEvent();
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      eventModalOverlay &&
      !eventModalOverlay.hidden
    ) {
      tutupModalEvent();
    }
  });

  function aktifkanTabEvent(tab) {
    eventTabs.forEach((item) => {
      const aktif = item === tab;
      item.classList.toggle("is-active", aktif);
      item.setAttribute("aria-selected", String(aktif));
      item.tabIndex = aktif ? 0 : -1;
    });

    stateEvent.tab = tab.dataset.eventTab;
    eventList?.setAttribute("aria-labelledby", tab.id);
    renderEventList();
  }

  eventTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => aktifkanTabEvent(tab));

    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const arah = event.key === "ArrowRight" ? 1 : -1;
      const berikutnya =
        eventTabs[(index + arah + eventTabs.length) % eventTabs.length];
      berikutnya.focus();
      aktifkanTabEvent(berikutnya);
    });
  });

  renderEventUnggulan();
  const tabEventAktif = eventTabs.find((tab) =>
    tab.classList.contains("is-active"),
  );
  if (tabEventAktif) aktifkanTabEvent(tabEventAktif);

  // ---------- Navigasi menu sidebar ----------
  const feedSection = document.getElementById("untuk-anda");
  const sidebarItems = Array.from(sidebar.querySelectorAll(".sidebar-item"));

  function gulirKeKonten(target) {
    if (!target) return;

    // Offset dasar = tinggi navbar yang menempel.
    const navbar = document.querySelector(".navbar");
    let offset = navbar?.offsetHeight || 80;

    // Di HP ada toolbar tombol menu yang juga sticky di bawah navbar;
    // ikut diperhitungkan agar judul section tidak tertutup.
    if (mobileQuery.matches) {
      const toolbar = document.querySelector(".sidebar-toggle-wrap");
      if (toolbar) offset += toolbar.offsetHeight + 8;
    }

    const posisi = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, posisi), behavior: "smooth" });
  }

  function tampilkanMenu(item) {
    const href = item.getAttribute("href");
    const keLeaderboard = href === "#leaderboard";
    const keShowcase = href === "#pameran-projek";
    const keEvent = href === "#event";

    sidebarItems.forEach((menu) => {
      menu.classList.toggle("is-active", menu === item);
    });

    if (feedSection) {
      feedSection.hidden = keLeaderboard || keShowcase || keEvent;
    }
    if (leaderboardSection) leaderboardSection.hidden = !keLeaderboard;
    if (showcaseSection) showcaseSection.hidden = !keShowcase;
    if (eventSection) eventSection.hidden = !keEvent;
  }

  sidebarItems.forEach((item) => {
    item.addEventListener("click", (event) => {
      const href = item.getAttribute("href");

      if (href === "#leaderboard") {
        event.preventDefault();
        tampilkanMenu(item);
        window.history?.replaceState(null, "", "#leaderboard");
        gulirKeKonten(leaderboardSection);
        return;
      }

      if (href === "#pameran-projek") {
        event.preventDefault();
        tampilkanMenu(item);
        window.history?.replaceState(null, "", "#pameran-projek");
        gulirKeKonten(showcaseSection);
        return;
      }

      if (href === "#event") {
        event.preventDefault();
        tampilkanMenu(item);
        window.history?.replaceState(null, "", "#event");
        gulirKeKonten(eventSection);
        return;
      }

      // Menu "Untuk Anda": cegah lompatan anchor bawaan agar judul feed
      // tidak tertutup navbar + toolbar menu yang menempel.
      event.preventDefault();
      tampilkanMenu(item);
      window.history?.replaceState(null, "", "#untuk-anda");
      gulirKeKonten(feedSection);
    });
  });

  const hashAwal = window.location.hash;
  const hashMenu = ["#leaderboard", "#pameran-projek", "#event"].includes(
    hashAwal,
  );
  if (hashMenu) {
    const menuAwal = sidebarItems.find(
      (item) => item.getAttribute("href") === hashAwal,
    );
    if (menuAwal) {
      tampilkanMenu(menuAwal);
      const target =
        hashAwal === "#leaderboard"
          ? leaderboardSection
          : hashAwal === "#pameran-projek"
            ? showcaseSection
            : eventSection;
      requestAnimationFrame(() => gulirKeKonten(target));
    }
  }
})();
