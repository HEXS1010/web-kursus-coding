// ===== Navigasi: dropdown + hamburger =====
// <navbar-com> baru membuat #hamburger dan #navMenu setelah
// js/navbar-componen.js mendaftarkan custom element "navbar-com".
// Karena itu kita tunggu komponennya terdefinisi dulu, baru pasang event.
// (Sebelumnya kode ini langsung query #hamburger saat masih null,
//  jadi addEventListener error dan menu tidak pernah aktif.)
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
