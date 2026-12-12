function initNavbar() {
  const dropdowns = document.querySelectorAll(".dropdown");
  const hamburger = document.querySelector("#hamburger");
  const navMenu = document.querySelector("#navMenu");

  if (!hamburger || !navMenu) return;

  const tutupMenu = () => {
    navMenu.classList.remove("active");
    hamburger.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
  };

  const tutupDropdown = () => {
    dropdowns.forEach((dropdown) => dropdown.classList.remove("active"));
  };

  // dropdown
  dropdowns.forEach((dropdown) => {
    const toggle = dropdown.querySelector(".dropdown-toggle");
    if (!toggle) return;

    toggle.addEventListener("click", (e) => {
      e.preventDefault();

      dropdowns.forEach((item) => {
        if (item !== dropdown) item.classList.remove("active");
      });

      dropdown.classList.toggle("active");
    });
  });

  // hamburger
  hamburger.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("active");

    hamburger.classList.toggle("active", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });

  // Deteksi perubahan ukuran layar
  window.addEventListener("resize", () => {
    document.documentElement.classList.add("no-transition");

    tutupMenu();
    tutupDropdown();

    // Aktifkan kembali transisi setelah browser memperbarui tampilan
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.documentElement.classList.remove("no-transition");
      });
    });
  });

  // Tutup menu setelah memilih navigasi
  navMenu.querySelectorAll("a:not(.dropdown-toggle)").forEach((link) => {
    link.addEventListener("click", tutupMenu);
  });

  // Tutup menu ketika area di luar navbar diklik
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".navbar")) tutupMenu();
    if (!e.target.closest(".dropdown")) tutupDropdown();
  });

  // Tutup menu menggunakan tombol Escape
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;

    tutupMenu();
    tutupDropdown();
  });
}

if (customElements.get("navbar-com")) {
  initNavbar();
} else {
  customElements.whenDefined("navbar-com").then(initNavbar);
}

// animasi statistik
function initStatistik() {
  const skor = Array.from(document.querySelectorAll(".score"));
  if (!skor.length) return;

  const kurangiGerak = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  // Tanpa GSAP / user minta minim gerak: biarkan teks asli apa adanya.
  if (kurangiGerak || typeof gsap === "undefined") return;

  const daftar = skor.map((el) => {
    const asli = el.textContent.trim();
    const angka = Number(asli.replace(/\D/g, "")) || 0;
    const sufiks = asli.replace(/[\d.,\s]/g, ""); // "+", "%", atau kosong
    const pakaiTitik = /\d{1,3}(\.\d{3})+/.test(asli);

    const format = (nilai) => {
      const bulat = Math.round(nilai);
      const teks = pakaiTitik
        ? bulat.toLocaleString("id-ID")
        : String(bulat);
      return teks + sufiks;
    };

    return { el, angka, format };
  });

  // Mulai dari 0 supaya tidak ada kedip angka asli sebelum animasi.
  daftar.forEach((item) => {
    item.el.textContent = item.format(0);
  });

  const jalankan = (item, delay) => {
    const nilai = { angka: 0 };

    gsap.to(nilai, {
      angka: item.angka,
      duration: 2.2,
      delay,
      ease: "power2.out",
      onUpdate: () => {
        item.el.textContent = item.format(nilai.angka);
      },
      onComplete: () => {
        item.el.textContent = item.format(item.angka);
      },
    });
  };

  const jalankanSemua = () => {
    daftar.forEach((item, i) => jalankan(item, i * 0.12));
  };

  // Browser lama tanpa IntersectionObserver: langsung animasikan.
  if (!("IntersectionObserver" in window)) {
    jalankanSemua();
    return;
  }

  const target = document.querySelector(".sub-statistik") || skor[0];

  const pengamat = new IntersectionObserver(
    (entries, observer) => {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();
      jalankanSemua();
    },
    { threshold: 0.35 },
  );

  pengamat.observe(target);
}

initStatistik();
