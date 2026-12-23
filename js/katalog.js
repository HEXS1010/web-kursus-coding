(() => {
  const grid = document.querySelector("#katalogGrid");
  const side = document.querySelector(".katalog-side");
  const content = document.querySelector("#katalogContent");
  if (!grid || !side || !content) return;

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

  const POPULER = ["javascript", "python", "html", "php"];
  const LAINNYA = ["css", "java", "sql", "c++"];
  // end data

  // start render
  const chip = (bahasa) =>
    `<button class="katalog-chip" data-bahasa="${bahasa}">${bahasa}</button>`;

  const kartu = (id) => `
    <article class="katalog-kursus">
      <img src="${KURSUS[id].gambar}" alt="${KURSUS[id].judul}" loading="lazy" />
      <h5>${KURSUS[id].judul}</h5>
    </article>`;

  const renderAwal = () => {
    content.innerHTML = `
      <h4>Bahasa Pemrograman Populer</h4>
      <div class="katalog-chip-grid">${POPULER.map(chip).join("")}</div>
      <h4>Lainnya</h4>
      <div class="katalog-chip-grid">${LAINNYA.map(chip).join("")}</div>`;
  };

  const renderKursus = (judul, ids) => {
    content.innerHTML = `
      <h4>${judul}</h4>
      <div class="katalog-kursus-grid">${ids.map(kartu).join("")}</div>`;
    content.scrollTop = 0;
  };
  // end render

  // start interaksi
  const tampil = (key) => {
    side.querySelectorAll(".is-active").forEach((el) => el.classList.remove("is-active"));
    side.querySelector(`[data-kategori="${key}"]`)?.classList.add("is-active");

    if (key === "lengkap") {
      renderKursus("Kursus Lengkap", Object.keys(KURSUS));
    } else {
      renderKursus(key, BAHASA[key] || []);
    }
  };

  // klik kotak bahasa atau "Kursus Lengkap" (seluruh kolom kiri)
  side.addEventListener("click", (e) => {
    const box = e.target.closest("[data-kategori]");
    if (box) tampil(box.dataset.kategori);
  });

  // klik chip bahasa di panel kanan
  content.addEventListener("click", (e) => {
    const bahasa = e.target.closest("[data-bahasa]");
    if (bahasa) tampil(bahasa.dataset.bahasa);
  });
  // end interaksi

  renderAwal();
})();
