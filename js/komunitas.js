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

  // ---------- Navigasi menu sidebar ----------
  const feedSection = document.getElementById("untuk-anda");
  const sidebarItems = Array.from(sidebar.querySelectorAll(".sidebar-item"));

  function gulirKeKonten(target) {
    if (!target) return;
    const posisi = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: Math.max(0, posisi), behavior: "smooth" });
  }

  function tampilkanMenu(item) {
    const keLeaderboard = item.getAttribute("href") === "#leaderboard";

    sidebarItems.forEach((menu) => {
      menu.classList.toggle("is-active", menu === item);
    });

    if (feedSection) feedSection.hidden = keLeaderboard;
    if (leaderboardSection) leaderboardSection.hidden = !keLeaderboard;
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

      tampilkanMenu(item);
    });
  });

  if (window.location.hash === "#leaderboard") {
    const menuLeaderboard = sidebarItems.find(
      (item) => item.getAttribute("href") === "#leaderboard",
    );
    if (menuLeaderboard) {
      tampilkanMenu(menuLeaderboard);
      requestAnimationFrame(() => gulirKeKonten(leaderboardSection));
    }
  }
})();
