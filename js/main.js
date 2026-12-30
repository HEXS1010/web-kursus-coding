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

  // Klik logo: kembali ke home paling atas (smooth scroll jika sudah di halaman home)
  const logoLink = document.querySelector(".navbar-logo");
  logoLink?.addEventListener("click", (e) => {
    tutupMenu();
    tutupDropdown();

    if (document.getElementById("home")) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  // Klik About: scroll halus ke section about jika sudah di halaman home
  const aboutLink = document.querySelector(
    '.nav-menu-list a[href="index.html#about"]',
  );
  aboutLink?.addEventListener("click", (e) => {
    tutupMenu();
    tutupDropdown();

    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      e.preventDefault();
      aboutSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

if (customElements.get("navbar-com")) {
  initNavbar();
} else {
  customElements.whenDefined("navbar-com").then(initNavbar);
}

// mosaic
(() => {
  const canvas = document.getElementById("mosaic");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const SQUARE_SIZE = 9; // besar kotak
  const GRID_GAP = 17; // jarak dari kotak ke kotak berikutnya
  const COLORS = ["168,85,247", "130,255,210", "255,255,255"]; // ungu, mint, putih
  const MIN_OPACITY = 0.03;
  const OPACITY_RANGE = 0.15;

  function drawMosaic() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const pixelRatio = window.devicePixelRatio || 1;

    canvas.width = width * pixelRatio;
    canvas.height = height * pixelRatio;
    ctx.scale(pixelRatio, pixelRatio);

    for (let x = 0; x < width; x += GRID_GAP) {
      for (let y = 0; y < height; y += GRID_GAP) {
        const color = COLORS[Math.floor(Math.random() * COLORS.length)];
        const opacity = MIN_OPACITY + Math.random() * OPACITY_RANGE;
        ctx.fillStyle = `rgba(${color}, ${opacity})`;
        ctx.fillRect(x, y, SQUARE_SIZE, SQUARE_SIZE);
      }
    }
  }

  new ResizeObserver(drawMosaic).observe(canvas);
})();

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
      const teks = pakaiTitik ? bulat.toLocaleString("id-ID") : String(bulat);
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

// animasi podium event: batang naik saat section terlihat
function initPodium() {
  const wrap = document.querySelector(".podium-wrap");
  if (!wrap) return;

  const batangs = Array.from(wrap.querySelectorAll(".podium-batang"));
  if (!batangs.length) return;

  const kurangiGerak = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  // Tanpa GSAP / user minta minim gerak: tampilkan tinggi akhir dari CSS.
  if (kurangiGerak || typeof gsap === "undefined") return;

  const tinggiTujuan = (el) =>
    window.getComputedStyle(el).getPropertyValue("--tinggi").trim();

  // Batang mulai dari garis bawah (tinggi 0); profil terlihat di garis bawah
  // dan ikut terdorong naik oleh layout seiring batang tumbuh.
  batangs.forEach((el) => {
    el.style.height = "0px";
  });

  const jalankan = () => {
    gsap.to(batangs, {
      // Berhenti tepat di tinggi akhir CSS, sama dengan batas atas batang.
      height: (indeks, el) => tinggiTujuan(el),
      duration: 1.8,
      ease: "power2.inOut",
      stagger: 0.25,
      onComplete: () => {
        // Kembalikan kontrol tinggi ke CSS agar responsif tetap bekerja.
        batangs.forEach((el) => {
          el.style.height = "";
        });
      },
    });
  };

  // Browser lama tanpa IntersectionObserver: langsung animasikan.
  if (!("IntersectionObserver" in window)) {
    jalankan();
    return;
  }

  const pengamat = new IntersectionObserver(
    (entries, observer) => {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();
      jalankan();
    },
    { threshold: 0.35 },
  );

  pengamat.observe(wrap);
}

initPodium();

// ===== Rail kursus: drag, wheel, dan tombol panah =====
function initCourseRail() {
  const rail = document.querySelector("#courseRail");
  if (!rail) return;

  const prev = document.querySelector("#railPrev");
  const next = document.querySelector("#railNext");
  const kartu = rail.querySelector(".course-card");

  const lebarLangkah = () => {
    if (!kartu) return Math.round(rail.clientWidth * 0.8);
    const gaya = getComputedStyle(rail);
    const gap = parseFloat(gaya.columnGap || gaya.gap) || 0;
    return Math.round(kartu.getBoundingClientRect().width + gap);
  };

  const perbaruiTombol = () => {
    if (!prev || !next) return;
    const sisa = rail.scrollWidth - rail.clientWidth;

    prev.disabled = rail.scrollLeft <= 1;
    next.disabled = sisa <= 1 || rail.scrollLeft >= sisa - 1;
  };

  // tombol panah
  prev?.addEventListener("click", () => {
    rail.scrollBy({ left: -lebarLangkah(), behavior: "smooth" });
  });

  next?.addEventListener("click", () => {
    rail.scrollBy({ left: lebarLangkah(), behavior: "smooth" });
  });

  rail.addEventListener("scroll", perbaruiTombol, { passive: true });
  window.addEventListener("resize", perbaruiTombol);
  perbaruiTombol();

  // wheel vertikal di atas rail -> geser horizontal
  rail.addEventListener(
    "wheel",
    (e) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;

      const sisa = rail.scrollWidth - rail.clientWidth;
      if (sisa <= 0) return;

      const diAwal = rail.scrollLeft <= 0 && e.deltaY < 0;
      const diAkhir = rail.scrollLeft >= sisa - 1 && e.deltaY > 0;
      if (diAwal || diAkhir) return; // biarkan halaman yang scroll

      e.preventDefault();
      rail.scrollLeft += e.deltaY;
    },
    { passive: false },
  );

  // drag dengan mouse
  let pointerAktif = false;
  let menyeret = false;
  let mulaiX = 0;
  let mulaiScroll = 0;
  let sudahGeser = false;

  rail.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "touch" || e.button !== 0) return;
    pointerAktif = true;
    menyeret = false;
    sudahGeser = false;
    mulaiX = e.clientX;
    mulaiScroll = rail.scrollLeft;
  });

  window.addEventListener("pointermove", (e) => {
    if (!pointerAktif) return;

    const geser = e.clientX - mulaiX;

    if (!menyeret) {
      if (Math.abs(geser) < 5) return; // masih dianggap klik biasa
      menyeret = true;
      sudahGeser = true;
      rail.classList.add("menyeret");
    }

    rail.scrollLeft = mulaiScroll - geser;
  });

  const akhiriDrag = () => {
    if (!pointerAktif) return;
    pointerAktif = false;

    if (menyeret) {
      menyeret = false;
      // biarkan posisi ter-commit dulu, baru snap diaktifkan lagi
      setTimeout(() => rail.classList.remove("menyeret"), 150);
    }
  };

  window.addEventListener("pointerup", akhiriDrag);
  window.addEventListener("pointercancel", akhiriDrag);

  // cegah link terbuka kalau user baru selesai menyeret
  rail.addEventListener(
    "click",
    (e) => {
      if (!sudahGeser) return;
      e.preventDefault();
      e.stopPropagation();
      sudahGeser = false;
    },
    true,
  );
}

initCourseRail();

if (
  document.querySelector("#xp") &&
  typeof gsap !== "undefined" &&
  typeof ScrollTrigger !== "undefined"
) {
  gsap.registerPlugin(ScrollTrigger);

  const xpMedia = gsap.matchMedia();

  xpMedia.add(
    "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
    () => {
      const section = document.querySelector("#xp");
      const track = section.querySelector(".xp-track");
      const slides = gsap.utils.toArray(".xp-slide", section);
      const bars = section.querySelectorAll(".xp-bars span");
      const navHeight = () =>
        document.querySelector(".navbar")?.offsetHeight ?? 0;
      // jarak geser = posisi slide terakhir dikurangi slide pertama
      const distance = () =>
        slides[slides.length - 1].offsetLeft - slides[0].offsetLeft;

      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: () => "top " + navHeight() + "px",
          end: () => "+=" + distance(),
          pin: true,
          anticipatePin: 1,
          scrub: 1.5,
          invalidateOnRefresh: true,
          snap: {
            snapTo: 1 / (slides.length - 1),
            duration: { min: 0.2, max: 0.6 },
            inertia: false,
          },
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const active = Math.round(self.progress * (slides.length - 1));
            bars.forEach((bar, i) =>
              bar.classList.toggle("is-active", i === active),
            );
          },
        },
      });
    },
  );
}

// slider beasiswa: klik panah, card bergeser
(() => {
  const track = document.querySelector(".beasiswa-track");
  if (!track) return;

  const cards = track.querySelectorAll(".beasiswa-card");
  let index = 0;

  function tampilkan(i) {
    // setelah card terakhir kembali ke card pertama, begitu juga sebaliknya
    index = (i + cards.length) % cards.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    // card yang tersembunyi tidak bisa difokus keyboard
    cards.forEach((card, n) => (card.inert = n !== index));
  }

  document
    .querySelector(".beasiswa-prev")
    .addEventListener("click", () => tampilkan(index - 1));
  document
    .querySelector(".beasiswa-next")
    .addEventListener("click", () => tampilkan(index + 1));

  tampilkan(0);
})();

// Testimoni
(() => {
  // GANTI dengan komentar asli dari orang yang sudah mencoba NextCode.
  // bintang: 1 - 5, teks: cukup 1 - 2 kalimat pendek.
  const barisAtas = [
    {
      nama: "Rizky Pratama",
      bintang: 5,
      teks: "Materinya rapi dari nol. Sekarang saya sudah bisa bikin website sendiri.",
    },
    {
      nama: "Siti Nurhaliza",
      bintang: 4,
      teks: "Penjelasannya mudah diikuti dan latihan praktiknya bikin pemahaman makin nempel.",
    },
    {
      nama: "Bagas Wicaksono",
      bintang: 5,
      teks: "Komunitasnya aktif banget, setiap ada kendala langsung dibantu member lain.",
    },
    {
      nama: "Dewi Lestari",
      bintang: 5,
      teks: "Kelas frontend-nya lengkap. Setelah selesai, saya dapat proyek pertama sebagai freelancer.",
    },
  ];

  const barisBawah = [
    {
      nama: "Fajar Ramadhan",
      bintang: 5,
      teks: "Materi backend dijelaskan step by step sampai bikin API. Sangat membantu pemula.",
    },
    {
      nama: "Intan Permata",
      bintang: 4,
      teks: "Belajarnya fleksibel kapan saja, materinya juga gampang dipahami.",
    },
    {
      nama: "Dimas Saputra",
      bintang: 5,
      teks: "Kurikulumnya sesuai kebutuhan industri, sertifikatnya membantu saat melamar kerja.",
    },
    {
      nama: "Ayu Maharani",
      bintang: 4,
      teks: "Mentornya responsif dan latihannya menantang, cocok buat yang serius belajar.",
    },
  ];

  const KECEPATAN = 40; // piksel per detik, makin besar makin cepat

  const section = document.querySelector(".testimoni-section");
  if (!section || !window.gsap) return;

  const kurangiGerak = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  function buatKartu({ nama, bintang, teks }) {
    const kartu = document.createElement("article");
    kartu.className = "testimoni-card";
    kartu.innerHTML = `
      <div class="testimoni-bintang" role="img"></div>
      <p class="testimoni-teks"></p>
      <p class="testimoni-nama"></p>`;

    const wadah = kartu.querySelector(".testimoni-bintang");
    wadah.setAttribute("aria-label", `${bintang} dari 5 bintang`);
    for (let i = 1; i <= 5; i++) {
      const ikon = document.createElement("i");
      ikon.className = `fa-solid fa-star${i <= bintang ? "" : " is-kosong"}`;
      ikon.setAttribute("aria-hidden", "true");
      wadah.appendChild(ikon);
    }

    // textContent supaya isi komentar tidak dibaca sebagai HTML
    kartu.querySelector(".testimoni-teks").textContent = teks;
    kartu.querySelector(".testimoni-nama").textContent = nama;
    return kartu;
  }

  function buatBaris(baris, data, arah) {
    const track = baris.querySelector(".testimoni-track");
    let tween;

    function susun() {
      tween?.kill();
      track.replaceChildren();
      gsap.set(track, { clearProps: "transform" });

      const grup = document.createElement("div");
      grup.className = "testimoni-grup";
      data.forEach((item) => grup.appendChild(buatKartu(item)));
      track.appendChild(grup);

      if (kurangiGerak) return; // tanpa animasi, bisa digeser manual

      // ulangi kartu sampai satu grup lebih lebar dari area tampil
      const asli = [...grup.children];
      while (grup.offsetWidth < baris.offsetWidth) {
        asli.forEach((kartu) => {
          const salinan = kartu.cloneNode(true);
          salinan.setAttribute("aria-hidden", "true");
          grup.appendChild(salinan);
        });
      }

      // grup kembar: begitu geser 50%, posisinya sama persis dengan awal
      const kembar = grup.cloneNode(true);
      kembar.setAttribute("aria-hidden", "true");
      track.appendChild(kembar);

      const dari = arah === "kiri" ? 0 : -50;
      const ke = arah === "kiri" ? -50 : 0;

      tween = gsap.fromTo(
        track,
        { xPercent: dari },
        {
          xPercent: ke,
          duration: grup.offsetWidth / KECEPATAN,
          ease: "none",
          repeat: -1,
        },
      );
    }

    // berhenti sebentar saat kursor di atas baris
    baris.addEventListener("mouseenter", () => tween?.pause());
    baris.addEventListener("mouseleave", () => tween?.resume());

    susun();
    return susun;
  }

  const susunUlang = [
    buatBaris(section.querySelector('[data-arah="kiri"]'), barisAtas, "kiri"),
    buatBaris(
      section.querySelector('[data-arah="kanan"]'),
      barisBawah,
      "kanan",
    ),
  ];

  // hitung ulang hanya kalau lebar layar berubah
  let lebar = window.innerWidth;
  let jeda;
  window.addEventListener("resize", () => {
    clearTimeout(jeda);
    jeda = setTimeout(() => {
      if (window.innerWidth === lebar) return;
      lebar = window.innerWidth;
      susunUlang.forEach((susun) => susun());
    }, 200);
  });
})();
