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

  const POPULER = ["Javascript", "Python", "HTML", "PHP"];
  const LAINNYA = ["CSS", "Java", "SQL", "C++"];

  // ikon per bahasa (Font Awesome)
  const IKON = {
    HTML: "fa-brands fa-html5",
    CSS: "fa-brands fa-css3-alt",
    Javascript: "fa-brands fa-js",
    Python: "fa-brands fa-python",
    PHP: "fa-brands fa-php",
    Java: "fa-brands fa-java",
    SQL: "fa-solid fa-database",
    "C++": "fa-solid fa-code",
  };
  // end data

  // start render
  const kotakBahasa = (bahasa) => `
    <button class="katalog-box" data-bahasa="${bahasa}">
      <i class="${IKON[bahasa]}" aria-hidden="true"></i> ${bahasa}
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
      <h4>Lainnya</h4>
      <div class="katalog-bahasa-grid">${LAINNYA.map(kotakBahasa).join("")}</div>`;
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

  // klik kotak bahasa di content kanan
  content.addEventListener("click", (e) => {
    const box = e.target.closest("[data-bahasa]");
    if (box) tampilKursus(box.dataset.bahasa, BAHASA[box.dataset.bahasa] || []);
  });
  // end interaksi

  pilihMenu("bahasa");
})();
