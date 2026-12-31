// Komunitas
(() => {
  const layout = document.getElementById("komunitasLayout");
  const sidebar = document.getElementById("sidebarKomunitas");
  if (!layout || !sidebar) return;

  const sidebarToggle = document.getElementById("sidebarToggle");
  const hamburger = document.getElementById("komunitasHamburger");
  const overlay = document.getElementById("komunitasOverlay");
  const mobileQuery = window.matchMedia("(max-width: 767px)");

  // ---------- Sidebar ----------
  function bukaDrawer() {
    layout.classList.add("sidebar-open");
    overlay?.classList.add("is-open");
    hamburger?.classList.add("is-active");
    hamburger?.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");
  }

  function tutupDrawer() {
    layout.classList.remove("sidebar-open");
    overlay?.classList.remove("is-open");
    hamburger?.classList.remove("is-active");
    hamburger?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  }

  sidebarToggle?.addEventListener("click", () => {
    if (mobileQuery.matches) {
      tutupDrawer();
      return;
    }

    const diciutkan = layout.classList.toggle("sidebar-collapsed");
    sidebarToggle.setAttribute("aria-expanded", String(!diciutkan));
    sidebarToggle.setAttribute(
      "aria-label",
      diciutkan ? "Buka sidebar" : "Tutup sidebar",
    );
  });

  hamburger?.addEventListener("click", () => {
    if (layout.classList.contains("sidebar-open")) {
      tutupDrawer();
    } else {
      bukaDrawer();
    }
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

  // kalau layar berubah ke desktop, bersihkan state drawer HP
  mobileQuery.addEventListener("change", (event) => {
    if (!event.matches) tutupDrawer();
  });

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
  const tabs = Array.from(document.querySelectorAll(".feed-tab"));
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
})();
