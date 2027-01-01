/* =========================================================
   Interaksi halaman Frontend.html (gaya konten ala ITBOX)
   - Accordion silabus & FAQ
   - Countdown kartu penawaran
   - Modal preview materi
   ========================================================= */

// Accordion silabus & FAQ (bisa buka beberapa item sekaligus)
(() => {
  const items = document.querySelectorAll(".fe-acc-item");

  items.forEach((item) => {
    const btn = item.querySelector(".fe-acc-btn");
    if (!btn) return;

    btn.addEventListener("click", () => {
      const isOpen = item.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  });
})();

// Countdown promo di kartu penawaran sticky
(() => {
  const elJam = document.getElementById("cdHours");
  const elMenit = document.getElementById("cdMin");
  const elDetik = document.getElementById("cdSec");
  if (!elJam || !elMenit || !elDetik) return;

  const DURASI_AWAL = 5 * 3600 + 59 * 60 + 59; // 05:59:59
  let sisaDetik = DURASI_AWAL;

  const pad = (n) => String(n).padStart(2, "0");

  function render() {
    const jam = Math.floor(sisaDetik / 3600);
    const menit = Math.floor((sisaDetik % 3600) / 60);
    const detik = sisaDetik % 60;

    elJam.textContent = pad(jam);
    elMenit.textContent = pad(menit);
    elDetik.textContent = pad(detik);
  }

  render();
  setInterval(() => {
    sisaDetik -= 1;
    if (sisaDetik < 0) sisaDetik = DURASI_AWAL;
    render();
  }, 1000);
})();

// Modal preview materi pembelajaran
(() => {
  const modal = document.getElementById("previewModal");
  if (!modal) return;

  const modalImg = document.getElementById("modalImg");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const tombolTutup = modal.querySelector(".fe-modal-close");
  const tombolCta = document.getElementById("modalCta");
  const daftarTombol = document.querySelectorAll(".fe-preview-trigger");
  let pemicuTerakhir = null;

  function bukaModal(data, pemicu) {
    pemicuTerakhir = pemicu;
    if (modalImg && data.img) {
      modalImg.src = data.img;
      modalImg.alt = data.title || "Preview materi";
    }
    if (modalTitle) modalTitle.textContent = data.title || "";
    if (modalDesc) modalDesc.textContent = data.desc || "";

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    tombolTutup?.focus();
  }

  function tutupModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    pemicuTerakhir?.focus();
  }

  daftarTombol.forEach((tombol) => {
    tombol.addEventListener("click", () => {
      bukaModal(
        {
          title: tombol.dataset.title,
          desc: tombol.dataset.desc,
          img: tombol.dataset.img,
        },
        tombol,
      );
    });
  });

  tombolTutup?.addEventListener("click", tutupModal);
  tombolCta?.addEventListener("click", tutupModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) tutupModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      tutupModal();
    }
  });
})();

// Modal preview foto mentor
(() => {
  const modal = document.getElementById("mentorModal");
  if (!modal) return;

  const modalImg = document.getElementById("mentorModalImg");
  const modalName = document.getElementById("mentorModalName");
  const modalRole = document.getElementById("mentorModalRole");
  const tombolTutup = modal.querySelector(".fe-modal-close");
  const tombolFoto = document.querySelectorAll(".fe-mentor-photo-btn");
  let pemicuTerakhir = null;

  function bukaModal(tombol) {
    pemicuTerakhir = tombol;
    const img = tombol.querySelector("img");
    const src = tombol.dataset.img || img?.src || "";

    if (modalImg && src) {
      modalImg.src = src;
      modalImg.alt = img?.alt || tombol.dataset.name || "Foto mentor";
    }
    if (modalName) modalName.textContent = tombol.dataset.name || "";
    if (modalRole) modalRole.textContent = tombol.dataset.role || "";

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    tombolTutup?.focus({ preventScroll: true });
  }

  function tutupModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    pemicuTerakhir?.focus({ preventScroll: true });
  }

  tombolFoto.forEach((tombol) => {
    tombol.addEventListener("click", () => bukaModal(tombol));
  });

  tombolTutup?.addEventListener("click", tutupModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) tutupModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      tutupModal();
    }
  });
})();
