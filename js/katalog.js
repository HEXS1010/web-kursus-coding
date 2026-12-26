(() => {
  const menu = document.querySelector(".katalog-menu");
  const content = document.querySelector("#katalogContent");
  if (!menu || !content) return;

  // start data
  // tujuan tombol bawah di Kursus Lengkap (ganti sesuai halamanmu)
  const LINK_SEMUA = "kursus.html";

  // level & jam masih contoh, ganti dengan data asli
  const KURSUS = {
    frontend: { judul: "Frontend Developer", gambar: "assets/img/kursus/frontend.jpeg", level: "Pemula", jam: 40 },
    backend: { judul: "Backend Developer", gambar: "assets/img/kursus/backend.jpeg", level: "Pemula", jam: 45 },
    fullstack: { judul: "Fullstack Developer", gambar: "assets/img/kursus/fullstack.jpeg", level: "Menengah", jam: 90 },
    cloud: { judul: "Cloud Computing", gambar: "assets/img/kursus/cloud computating.jpeg", level: "Menengah", jam: 35 },
    cyber: { judul: "Cyber Security", gambar: "assets/img/kursus/cybhersecurity.jpeg", level: "Pemula", jam: 30 },
    data: { judul: "Data Science & AI", gambar: "assets/img/kursus/data science & ai.jpeg", level: "Menengah", jam: 55 },
    devops: { judul: "DevOps & Automation", gambar: "assets/img/kursus/devops &automatisasion.jpeg", level: "Menengah", jam: 38 },
    mobile: { judul: "Mobile App Development", gambar: "assets/img/kursus/mobile app development.jpeg", level: "Pemula", jam: 48 },
    network: { judul: "Network Engineer", gambar: "assets/img/kursus/network.jpeg", level: "Pemula", jam: 32 },
  };

  // tujuan saat kotak provider / tombol sertifikasi diklik
  const LINK_SERTIFIKASI = "sertifikasi.html";

  // provider sertifikasi (isi sesuai yang benar-benar ada di webmu)
  // mau pakai logo? tambahkan: logo: "assets/img/provider/nama.png"
  const PROVIDER = [
    { id: "microsoft", nama: "Microsoft" },
    { id: "comptia", nama: "CompTIA" },
    { id: "isc2", nama: "ISC2" },
    { id: "aws", nama: "AWS" },
    { id: "google", nama: "Google" },
    { id: "cisco", nama: "Cisco" },
    { id: "iiba", nama: "IIBA" },
    { id: "istqb", nama: "ISTQB" },
    { id: "isaca", nama: "ISACA" },
    { id: "kubernetes", nama: "Kubernetes" },
    { id: "oracle", nama: "Oracle" },
    { id: "pmi", nama: "PMI" },
  ];

  // bahasa pemrograman -> kursus yang cocok
  const BAHASA = {
    html: ["frontend"],
    css: ["frontend"],
    javascript: ["frontend", "fullstack"],
    python: ["data", "devops"],
    php: ["backend"],
    java: ["mobile", "backend"],
    sql: ["backend", "data"],
    "c++": ["cyber", "network"],
  };

  // semua bahasa masuk grup populer
  const POPULER = [
    "javascript",
    "python",
    "html",
    "php",
    "css",
    "java",
    "sql",
    "c++",
  ];

  // topik populer -> kursus yang cocok
  const TOPIK = {
    cybersecurity: ["cyber"],
    ai: ["data"],
    "web design": ["frontend"],
    cloud: ["cloud"],
    mobile: ["mobile"],
    devops: ["devops"],
    network: ["network"],
  };

  // ikon (Font Awesome)
  const IKON = {
    html: "fa-brands fa-html5",
    css: "fa-brands fa-css3-alt",
    javascript: "fa-brands fa-js",
    python: "fa-brands fa-python",
    php: "fa-brands fa-php",
    java: "fa-brands fa-java",
    sql: "fa-solid fa-database",
    "c++": "fa-solid fa-code",
    cybersecurity: "fa-solid fa-shield-halved",
    ai: "fa-solid fa-brain",
    "web design": "fa-solid fa-pen-ruler",
    cloud: "fa-solid fa-cloud",
    mobile: "fa-solid fa-mobile-screen",
    devops: "fa-solid fa-gears",
    network: "fa-solid fa-network-wired",
  };

  // nama tampilan yang kapitalnya khusus
  const LABEL = {
    javascript: "JavaScript",
    html: "HTML",
    css: "CSS",
    php: "PHP",
    sql: "SQL",
    "c++": "C++",
    ai: "AI",
    devops: "DevOps",
  };

  const label = (key) =>
    LABEL[key] ?? key.replace(/\b\w/g, (huruf) => huruf.toUpperCase());
  // end data

  // start render
  const kotakBahasa = (key) => `
    <button class="katalog-box" data-bahasa="${key}">
      <i class="${IKON[key]}" aria-hidden="true"></i> ${label(key)}
    </button>`;

  const kartu = (id) => `
    <article class="katalog-kursus">
      <img src="${KURSUS[id].gambar}" alt="${KURSUS[id].judul}" loading="lazy" />
      <h5>${KURSUS[id].judul}</h5>
    </article>`;

  // kotak kursus tanpa gambar (menu Kursus Lengkap)
  const kotakKursus = (id) => `
    <article class="katalog-path">
      <h5>${KURSUS[id].judul}</h5>
      <div class="katalog-path-info">
        <span><i class="fa-solid fa-signal" aria-hidden="true"></i> ${KURSUS[id].level}</span>
        <span>${KURSUS[id].jam} jam</span>
      </div>
    </article>`;

  // tombol bawah di Kursus Topik -> pindah ke Kursus Lengkap
  const tombolSemua = () => `
    <button type="button" class="katalog-semua" data-semua>
      Lihat semua ${Object.keys(KURSUS).length} kursus
      <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
    </button>`;

  const tampilBahasa = () => {
    content.innerHTML = `
      <h4 class="title-topik">Kursus Topik</h4>
      <p>Jelajahi kursus gratis maupun berbayar, pilih kursus sesuai minat anda lewat bahasa pemrograman atau menu Kursus Lengkap.</p>
      <h4>Bahasa Pemrograman Populer</h4>
      <div class="katalog-bahasa-grid">${POPULER.map(kotakBahasa).join("")}</div>
      <h4>Topik Populer</h4>
      <div class="katalog-bahasa-grid">${Object.keys(TOPIK).map(kotakBahasa).join("")}</div>
      ${tombolSemua()}`;
    content.scrollTop = 0;
  };

  const tampilKursus = (judul, ids) => {
    content.innerHTML = `
      <h4>${judul}</h4>
      <div class="katalog-kursus-grid">${ids.map(kartu).join("")}</div>
      ${tombolSemua()}`;
    content.scrollTop = 0;
  };

  const tampilLengkap = () => {
    content.innerHTML = `
      <h4 class="title-lengkap">Kursus Lengkap</h4>
      <p>Pilih jalur belajar sesuai tujuanmu. Setiap kursus disusun bertahap supaya skill barumu bisa langsung dipraktikkan.</p>
      <div class="katalog-path-grid">${Object.keys(KURSUS).map(kotakKursus).join("")}</div>
      <a class="katalog-semua" href="${LINK_SEMUA}">
        Jelajahi semua kursus
        <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
      </a>`;
    content.scrollTop = 0;
  };
  // kotak provider: tampilkan logo kalau ada, kalau tidak namanya
  const kotakProvider = ({ id, nama, logo }) => `
    <a class="katalog-provider" href="${LINK_SERTIFIKASI}?provider=${id}">
      ${logo ? `<img src="${logo}" alt="${nama}" />` : nama}
    </a>`;

  const tampilSertifikasi = () => {
    content.innerHTML = `
      <h4 class="title-lengkap">Jalur Sertifikasi</h4>
      <p>Persiapkan diri untuk sertifikasi industri dengan jalur belajar terarah, lengkap dengan materi, proyek, dan latihan soal.</p>
      <h4>Provider</h4>
      <div class="katalog-provider-grid">${PROVIDER.map(kotakProvider).join("")}</div>
      <a class="katalog-semua" href="${LINK_SERTIFIKASI}">
        Jelajahi semua sertifikasi
        <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
      </a>`;
    content.scrollTop = 0;
  };
  // end render

  // start interaksi
  const pilihMenu = (key) => {
    menu.querySelectorAll(".is-active").forEach((el) => el.classList.remove("is-active"));
    menu.querySelector(`[data-menu="${key}"]`)?.classList.add("is-active");

    if (key === "lengkap") {
      tampilLengkap();
    } else if (key === "sertifikat") {
      tampilSertifikasi();
    } else {
      tampilBahasa();
    }
  };

  menu.addEventListener("click", (e) => {
    const item = e.target.closest("[data-menu]");
    if (item) pilihMenu(item.dataset.menu);
  });

  // klik kotak bahasa/topik di content kanan
  content.addEventListener("click", (e) => {
    if (e.target.closest("[data-semua]")) {
      e.stopPropagation();
      pilihMenu("lengkap");
      return;
    }

    const box = e.target.closest("[data-bahasa]");
    if (!box) return;
    const key = box.dataset.bahasa;
    // stop: content dirender ulang, jangan sampai main.js menutup panel
    e.stopPropagation();
    tampilKursus(label(key), BAHASA[key] || TOPIK[key] || []);
  });
  // end interaksi

  pilihMenu("bahasa");
})();