// Filter ebook
const filterToggles = document.querySelectorAll(".filter-toggle");

filterToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const filterItem = toggle.parentElement;
    filterItem.classList.toggle("active");
  });
});

// Semua logika navbar dibungkus fungsi agar bisa dijalankan
// setelah komponen navbar selesai dimuat lewat fetch
function initNavbar() {
  const dropdowns = document.querySelectorAll(".dropdown");
  const hamburger = document.querySelector("#hamburger");
  const navMenu = document.querySelector("#navMenu");

  if (!hamburger || !navMenu) return;

  dropdowns.forEach((dropdown) => {
    const toggle = dropdown.querySelector("a");

    toggle.addEventListener("click", function (e) {
      e.preventDefault();

      dropdowns.forEach((item) => {
        if (item !== dropdown) {
          item.classList.remove("active");
        }
      });

      dropdown.classList.toggle("active");
    });
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".dropdown")) {
      dropdowns.forEach((dropdown) => {
        dropdown.classList.remove("active");
      });
    }
  });

  // untuk hamburger
  hamburger.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("active");

    hamburger.classList.toggle("active", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });

  // Deteksi perubahan ukuran layar
  window.addEventListener("resize", () => {
    document.documentElement.classList.add("no-transition");

    navMenu.classList.remove("active");
    hamburger.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");

    dropdowns.forEach((dropdown) => {
      dropdown.classList.remove("active");
    });

    // Aktifkan kembali transisi setelah browser memperbarui tampilan
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.documentElement.classList.remove("no-transition");
      });
    });
  });

  // Tutup menu setelah memilih navigasi
  const navLinks = navMenu.querySelectorAll("a:not(.dropdown-toggle)");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      hamburger.classList.remove("active");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });

  // Tutup menu ketika area di luar navbar diklik
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".navbar")) {
      navMenu.classList.remove("active");
      hamburger.classList.remove("active");
      hamburger.setAttribute("aria-expanded", "false");
    }
  });

  // Tutup menu menggunakan tombol Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      navMenu.classList.remove("active");
      hamburger.classList.remove("active");
      hamburger.setAttribute("aria-expanded", "false");

      dropdowns.forEach((dropdown) => {
        dropdown.classList.remove("active");
      });
    }
  });
}

// Memanggil navbar, lalu inisialisasi JS-nya setelah HTML masuk
// fetch("../components/navbar.html")
//   .then((response) => {
//     if (!response.ok) {
//       throw new Error("Navbar tidak ditemukan: " + response.status);
//     }

//     return response.text();
//   })
//   .then((data) => {
//     document.getElementById("navbar-container").innerHTML = data;
//     initNavbar();
//   })
//   .catch((error) => {
//     console.error("Gagal memuat navbar:", error);
//   });
