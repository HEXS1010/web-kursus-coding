(() => {
  const menu = document.querySelector(".katalog-menu");
  const content = document.querySelector("#katalogContent");
  if (!menu || !content) return;

  // start data
  const KURSUS = {
    frontend: { judul: "Frontend Developer", gambar: "assets/img/kursus/frontend.jpeg" },
    backend: { judul: "Backend Developer", gambar: "assets/img/kursus/backend.jpeg" },
    fullstack: { judul: "Fullstack Developer", gambar: "assets/img/kursus/fullstack.jpeg" },
    cloud: { judul: "Cloud Computing", gambar: "assets/img/kursus/cloud computating.jpeg" },
    cyber: { judul: "Cyber Security", gambar: "assets/img/kursus/cybhersecurity.jpeg" },
    data: { judul: "Data Science & AI", gambar: "assets/img/kursus/data science & ai.jpeg" },
    devops: { judul: "DevOps & Automation", gambar: "assets/img/kursus/devops &automatisasion.jpeg" },
    mobile: { judul: "Mobile App Development", gambar: "assets/img/kursus/mobile app development.jpeg" },
    network: { judul: "Network Engineer", gambar: "assets/img/kursus/network.jpeg" },
  };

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

  const tampilBahasa = () => {
    content.innerHTML = `
      <h4 class="title-topik">Kursus Topik</h4>
      <p>Jelajahi kursus gratis maupun berbayar, pilih kursus sesuai minat anda lewat bahasa pemrograman atau menu Kursus Lengkap.</p>
      <h4>Bahasa Pemrograman Populer</h4>
      <div class="katalog-bahasa-grid">${POPULER.map(kotakBahasa).join("")}</div>
      <h4>Topik Populer</h4>
      <div class="katalog-bahasa-grid">${Object.keys(TOPIK).map(kotakBahasa).join("")}</div>`;
  };

  const tampilKursus = (judul, ids) => {
    content.innerHTML = `
      <h4>${judul}</h4>
      <div class="katalog-kursus-grid">${ids.map(kartu).join("")}</div>`;
    content.scrollTop = 0;
  };
  // end render

  // start interaksi
  const pilihMenu = (key) => {
    menu.querySelectorAll(".is-active").forEach((el) => el.classList.remove("is-active"));
    menu.querySelector(`[data-menu="${key}"]`)?.classList.add("is-active");

    if (key === "lengkap") {
      tampilKursus("Kursus Lengkap", Object.keys(KURSUS));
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
