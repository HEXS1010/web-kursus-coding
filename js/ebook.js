// Filter, pencarian, urutkan, dan pagination ebook
function initEbookCatalog() {
  const list = document.querySelector("#ebookList");
  if (!list) return;

  const pagination = document.querySelector("#ebookPagination");
  const searchInput = document.querySelector("#ebookSearch");
  const searchButton = document.querySelector(".search-button");
  const resetButton = document.querySelector("#filterReset");
  const filterToggles = document.querySelectorAll(".filter-toggle");
  const filterInputs = document.querySelectorAll(
    '.ebook-filter input[type="checkbox"], .ebook-filter input[type="radio"]',
  );

  const reducedMotion =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const allCards = Array.from(
    list.querySelectorAll(".ebook-kursus-card"),
  ).map((card, index) => ({
    el: card,
    index,
    title: (card.querySelector("h3")?.textContent || "").toLowerCase(),
    desc: (card.querySelector("p")?.textContent || "").toLowerCase(),
    tipe: card.dataset.tipe || "",
    kategori: (card.dataset.kategori || "").split(/\s+/).filter(Boolean),
    populer: Number(card.dataset.populer || 0),
    tanggal: card.dataset.tanggal || "",
  }));

  const perPage = 6;
  let currentPage = 1;
  let lastPaginationHtml = null;

  // Timer animasi supaya klik filter cepat tidak saling bertabrakan
  let leaveTimer = null;
  let enterCleanupTimer = null;
  let glideCleanupTimer = null;

  // Pesan jika tidak ada ebook yang cocok
  const emptyMessage = document.createElement("p");
  emptyMessage.className = "ebook-empty is-hidden";
  emptyMessage.textContent =
    "E-book tidak ditemukan. Coba kata kunci atau filter lain.";
  list.appendChild(emptyMessage);

  // Dropdown filter (buka/tutup)
  filterToggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const filterItem = toggle.parentElement;
      const isActive = filterItem.classList.toggle("active");
      toggle.setAttribute("aria-expanded", String(isActive));
    });
  });

  // Bersihkan kelas animasi masuk tepat setelah animasi selesai agar hover tetap normal
  list.addEventListener("animationend", (e) => {
    if (e.animationName === "ebookCardEnter") {
      e.target.classList.remove("is-entering");
      e.target.style.removeProperty("--enter-delay");
    }
  });

  function getCheckedValues(groupName) {
    return Array.from(
      document.querySelectorAll(
        `.ebook-filter .filter-item[data-filter="${groupName}"] input:checked`,
      ),
    ).map((input) => input.value);
  }

  function getFilteredCards() {
    const tipeChecked = getCheckedValues("tipe");
    const kategoriChecked = getCheckedValues("kategori");
    const urutkanValue = getCheckedValues("urutkan")[0] || "";
    const keywords = (searchInput?.value || "")
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    const filtered = allCards.filter((item) => {
      // Tipe: Gratis / Berbayar (bisa pilih keduanya)
      if (tipeChecked.length && !tipeChecked.includes(item.tipe)) {
        return false;
      }

      // Kategori: cocok jika card punya salah satu kategori yang dicentang
      if (
        kategoriChecked.length &&
        !kategoriChecked.some((kat) => item.kategori.includes(kat))
      ) {
        return false;
      }

      // Search: cek judul dan deskripsi card (tidak sensitif huruf besar/kecil)
      if (keywords.length) {
        const haystack = `${item.title} ${item.desc}`;
        if (!keywords.every((word) => haystack.includes(word))) return false;
      }

      return true;
    });

    // Urutkan hasil yang sudah lolos filter
    if (urutkanValue === "populer") {
      filtered.sort((a, b) => b.populer - a.populer || a.index - b.index);
    } else if (urutkanValue === "terbaru") {
      filtered.sort(
        (a, b) => b.tanggal.localeCompare(a.tanggal) || a.index - b.index,
      );
    } else {
      filtered.sort((a, b) => a.index - b.index);
    }

    return filtered;
  }

  function renderPagination(totalPages) {
    if (!pagination) return;
    let html = "";

    if (totalPages > 1) {
      html = `<button type="button" class="page-btn" data-page="${currentPage - 1}" ${currentPage === 1 ? "disabled" : ""}>Prev</button>`;
      for (let i = 1; i <= totalPages; i++) {
        const active = i === currentPage;
        html += `<button type="button" class="page-btn ${active ? "active" : ""}" data-page="${i}" aria-current="${active ? "page" : "false"}">${i}</button>`;
      }
      html += `<button type="button" class="page-btn" data-page="${currentPage + 1}" ${currentPage === totalPages ? "disabled" : ""}>Next</button>`;
    }

    // Hanya update DOM jika isi pagination berubah supaya tidak blink saat mengetik
    if (html !== lastPaginationHtml) {
      pagination.innerHTML = html;
      lastPaginationHtml = html;
    }
  }

  function clearAnimationTimers() {
    clearTimeout(leaveTimer);
    clearTimeout(enterCleanupTimer);
    clearTimeout(glideCleanupTimer);
    leaveTimer = null;
    enterCleanupTimer = null;
    glideCleanupTimer = null;

    allCards.forEach(({ el }) => {
      el.classList.remove("is-entering");
      el.style.transition = "";
      el.style.transform = "";
      el.style.removeProperty("--enter-delay");
    });
  }

  function updateView(animate = true) {
    const shouldAnimate = animate && !reducedMotion;
    clearAnimationTimers();

    const filtered = getFilteredCards();
    const totalPages = Math.ceil(filtered.length / perPage);

    currentPage = Math.min(Math.max(1, currentPage), Math.max(1, totalPages));
    const start = (currentPage - 1) * perPage;
    const pageItems = filtered.slice(start, start + perPage);
    const targetEls = new Set(pageItems.map((item) => item.el));

    const currentlyShown = allCards.filter(
      (item) => !item.el.classList.contains("is-hidden"),
    );
    const leavingItems = currentlyShown.filter(
      (item) => !targetEls.has(item.el),
    );
    const stayingItems = currentlyShown.filter(
      (item) =>
        targetEls.has(item.el) && !item.el.classList.contains("is-leaving"),
    );
    const enteringItems = pageItems.filter(
      (item) => !stayingItems.includes(item),
    );

    function commitView() {
      leaveTimer = null;

      // Posisi awal card yang tetap tampil (untuk animasi geser halus / FLIP)
      const firstRects = new Map(
        stayingItems.map((item) => [
          item.el,
          item.el.getBoundingClientRect(),
        ]),
      );

      allCards.forEach((item) => {
        const isTarget = targetEls.has(item.el);
        item.el.classList.remove("is-leaving");
        item.el.classList.toggle("is-hidden", !isTarget);
      });

      // Susun ulang urutan card di DOM sesuai hasil sorting
      filtered.forEach((item) => list.appendChild(item.el));
      list.appendChild(emptyMessage);

      emptyMessage.classList.toggle("is-hidden", filtered.length > 0);
      renderPagination(totalPages);

      if (!shouldAnimate) return;

      // 1. Card baru masuk: fade-in + naik berurutan
      enteringItems.forEach((item) => {
        const delay = pageItems.indexOf(item) * 35;
        item.el.style.setProperty("--enter-delay", `${delay}ms`);
        item.el.classList.add("is-entering");
      });

      if (enteringItems.length) {
        enterCleanupTimer = setTimeout(() => {
          enteringItems.forEach(({ el }) => {
            el.classList.remove("is-entering");
            el.style.removeProperty("--enter-delay");
          });
        }, 400 + enteringItems.length * 35);
      }

      // 2. Card yang tetap ada tapi bergeser posisi: meluncur halus ke posisi baru
      const glidedItems = [];
      stayingItems.forEach((item) => {
        const first = firstRects.get(item.el);
        const last = item.el.getBoundingClientRect();
        const dx = first.left - last.left;
        const dy = first.top - last.top;

        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
          item.el.style.transition = "none";
          item.el.style.transform = `translate(${dx}px, ${dy}px)`;
          glidedItems.push(item);
        }
      });

      if (glidedItems.length) {
        glidedItems.forEach((item) => {
          void item.el.offsetWidth; // paksa reflow agar transisi berjalan
          item.el.style.transition =
            "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)";
          item.el.style.transform = "";
        });

        glideCleanupTimer = setTimeout(() => {
          glidedItems.forEach(({ el }) => {
            el.style.transition = "";
          });
        }, 380);
      }
    }

    // Jika ada card yang keluar, animasikan fade-out dulu sebelum susun ulang.
    // Jika tidak ada yang keluar (misal saat uncheck filter), langsung masuk tanpa jeda.
    if (shouldAnimate && leavingItems.length > 0) {
      leavingItems.forEach(({ el }) => el.classList.add("is-leaving"));
      leaveTimer = setTimeout(commitView, 200);
    } else {
      commitView();
    }
  }

  // Event filter (Tipe, Urutkan, Kategori)
  filterInputs.forEach((input) => {
    input.addEventListener("change", () => {
      currentPage = 1;
      updateView(true);
    });
  });

  // Event search: aktif saat mengetik, tekan Enter, atau klik tombol cari
  searchInput?.addEventListener("input", () => {
    currentPage = 1;
    updateView(true);
  });

  searchInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      currentPage = 1;
      updateView(true);
    }
  });

  searchButton?.addEventListener("click", () => {
    currentPage = 1;
    updateView(true);
  });

  // Reset semua filter, urutan, dan pencarian
  resetButton?.addEventListener("click", () => {
    filterInputs.forEach((input) => {
      input.checked = false;
    });
    if (searchInput) searchInput.value = "";
    currentPage = 1;
    updateView(true);
  });

  // Pagination
  pagination?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-page]");
    if (!btn || btn.disabled) return;
    currentPage = Number(btn.dataset.page);
    updateView(true);
    list.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // Render awal langsung tampil tanpa jeda
  updateView(false);
}

initEbookCatalog();
