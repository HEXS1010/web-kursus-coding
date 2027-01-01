// Komunitas
(() => {
  const layout = document.getElementById("komunitasLayout");
  const sidebar = document.getElementById("sidebarKomunitas");
  if (!layout || !sidebar) return;

  const sidebarToggle = document.getElementById("sidebarToggle");
  const overlay = document.getElementById("komunitasOverlay");
  const mobileQuery = window.matchMedia("(max-width: 767px)");

  // ---------- Sidebar ----------
  function bukaDrawer() {
    layout.classList.add("sidebar-open");
    overlay?.classList.add("is-open");
    sidebarToggle?.setAttribute("aria-expanded", "true");
    sidebarToggle?.setAttribute("aria-label", "Tutup menu komunitas");
    document.body.classList.add("menu-open");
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

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && layout.classList.contains("sidebar-open")) {
      tutupDrawer();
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

  mobileQuery.addEventListener("change", (event) => {
    if (!event.matches) tutupDrawer();
    sinkronTombol();
  });

  sinkronTombol();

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
        likeCount.textContent = String(aktif ? angka + 1 : Math.max(0, angka - 1));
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
  const tabs = Array.from(document.querySelectorAll(".komunitas-feed .feed-tab"));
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
        leaderboardTabs[(index + arah + leaderboardTabs.length) % leaderboardTabs.length];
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
      deskripsi: "Landing page produk SaaS dengan animasi halus dan layout responsif.",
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
      deskripsi: "Pengecek cuaca sederhana yang memanggil API dan menampilkan grafik.",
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
      deskripsi: "Timer fokus belajar dengan pengingat istirahat bergaya minimal.",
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
      Math.round((new Date().setHours(0, 0, 0, 0) - lalu.setHours(0, 0, 0, 0)) / 86400000),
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
      const cocokMentor =
        stateShowcase.tab !== "mentor" || proyek.mentor;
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
        showcaseTabs[(index + arah + showcaseTabs.length) % showcaseTabs.length];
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

  // ---------- Navigasi menu sidebar ----------
  const feedSection = document.getElementById("untuk-anda");
  const sidebarItems = Array.from(sidebar.querySelectorAll(".sidebar-item"));

  function gulirKeKonten(target) {
    if (!target) return;
    const posisi = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: Math.max(0, posisi), behavior: "smooth" });
  }

  function tampilkanMenu(item) {
    const href = item.getAttribute("href");
    const keLeaderboard = href === "#leaderboard";
    const keShowcase = href === "#pameran-projek";

    sidebarItems.forEach((menu) => {
      menu.classList.toggle("is-active", menu === item);
    });

    if (feedSection) feedSection.hidden = keLeaderboard || keShowcase;
    if (leaderboardSection) leaderboardSection.hidden = !keLeaderboard;
    if (showcaseSection) showcaseSection.hidden = !keShowcase;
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

      tampilkanMenu(item);
    });
  });

  const hashAwal = window.location.hash;
  if (hashAwal === "#leaderboard" || hashAwal === "#pameran-projek") {
    const menuAwal = sidebarItems.find(
      (item) => item.getAttribute("href") === hashAwal,
    );
    if (menuAwal) {
      tampilkanMenu(menuAwal);
      const target =
        hashAwal === "#leaderboard" ? leaderboardSection : showcaseSection;
      requestAnimationFrame(() => gulirKeKonten(target));
    }
  }
})();
