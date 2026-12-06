const dropdowns = document.querySelectorAll('.dropdown');

dropdowns.forEach(dropdown => {
  const toggle = dropdown.querySelector('a');

  toggle.addEventListener('click', function(e) {
    e.preventDefault();
    
    dropdowns.forEach(item => {
      if (item !== dropdown) {
        item.classList.remove('active');
      }
    });

    dropdown.classList.toggle('active');
  });
});

document.addEventListener('click', function(e) {
  if (!e.target.closest('.dropdown')) {
    dropdowns.forEach(dropdown => {
      dropdown.classList.remove('active');
    });
  }
});

//untuk hamburger
const hamburger = document.querySelector("#hamburger");
const navMenu = document.querySelector("#navMenu");

  hamburger.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("active");

  hamburger.classList.toggle("active", isOpen);
  hamburger.setAttribute("aria-expanded", isOpen);
});

// Deteksi perubahan ukuran layar
window.addEventListener("resize", () => {
  document.documentElement.classList.add("no-transition");

  navMenu.classList.remove("active");
  hamburger.classList.remove("active");
  hamburger.setAttribute("aria-expanded", "false");

  dropdowns.forEach(dropdown => {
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
const navLinks = navMenu.querySelectorAll(
  'a:not(.dropdown-toggle)'
);

navLinks.forEach(link => {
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

    dropdowns.forEach(dropdown => {
      dropdown.classList.remove("active");
    });
  }
});