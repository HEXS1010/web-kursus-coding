// Gumpalan cahaya memanjang (elips vertikal) yang naik dari bawah,
// mengambang pelan lalu memudar di atas (loop).
(() => {
  const wadah = document.querySelector(".hero-glow");
  if (!wadah) return;
  if (typeof gsap === "undefined") {
    console.error("GSAP belum dimuat! Cek urutan <script>.");
    return;
  }

  const kurangiGerak = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const layarKecil = window.matchMedia("(max-width: 768px)").matches;

  // ====== PENGATURAN ======
  const JUMLAH_BLOB = layarKecil ? 6 : 8;
  const LEBAR = layarKecil ? [90, 170] : [120, 250]; // lebar gumpalan (px)
  const TINGGI = layarKecil ? [240, 460] : [320, 660]; // tinggi (px) -> lonjong
  const OPASITAS = [0.5, 0.8];
  const DURASI = [9, 14]; // detik sekali naik
  const pink =
    getComputedStyle(document.documentElement)
      .getPropertyValue("--pink")
      .trim() || "#fd44b0";
  const WARNA_DASAR = [
    "#8b5cf6",
    "#a855f7",
    "#c084fc",
    pink,
    "#f472b6",
    "#e879f9",
  ];
  const BIRU = "#22d3ee";
  const HIJAU = "#34d399";
  // =========================

  const acak = gsap.utils.random;

  // Warna: ungu/pink diacak, lalu pastikan ada biru & hijau
  const warnaList = [];
  const dasar = gsap.utils.shuffle(WARNA_DASAR.slice());
  for (let i = 0; i < JUMLAH_BLOB; i++) {
    warnaList.push(dasar[i % dasar.length]);
  }
  const posBiru = acak(0, JUMLAH_BLOB - 1, 1);
  let posHijau = acak(0, JUMLAH_BLOB - 1, 1);
  if (posHijau === posBiru) posHijau = (posHijau + 1) % JUMLAH_BLOB;
  warnaList[posBiru] = BIRU;
  warnaList[posHijau] = HIJAU;

  const blobs = [];
  let tinggiWadah = wadah.offsetHeight || window.innerHeight;

  for (let i = 0; i < JUMLAH_BLOB; i++) {
    const el = document.createElement("div");
    el.className = "glow-blob";
    el.setAttribute("aria-hidden", "true");

    const lebar = acak(LEBAR[0], LEBAR[1]);
    const tinggi = acak(TINGGI[0], TINGGI[1]);
    const warna = warnaList[i];

    // Sebar horizontal
    const sebar = i / Math.max(JUMLAH_BLOB - 1, 1);
    const kiri = -5 + sebar * 110 + acak(-6, 6);

    el.style.width = `${lebar}px`;
    el.style.height = `${tinggi}px`;
    el.style.left = `${kiri}%`;
    el.style.background = `radial-gradient(ellipse at center, ${warna} 0%, ${warna} 42%, transparent 72%)`;
    el.style.filter = `blur(${Math.round(lebar * 0.32)}px)`;

    wadah.appendChild(el);

    blobs.push({
      el,
      tinggi,
      mulai: i / JUMLAH_BLOB + acak(-0.04, 0.04),
      durasi: acak(DURASI[0], DURASI[1]),
      opasitas: acak(OPASITAS[0], OPASITAS[1]),
      ampX: acak(15, 55),
      faseX: acak(0, Math.PI * 2),
      swayX: acak(0.15, 0.4),
    });
  }

  const gambar = (waktu) => {
    const tinggi = tinggiWadah;
    for (let i = 0; i < blobs.length; i++) {
      const b = blobs[i];
      const p = (((waktu / b.durasi + b.mulai) % 1) + 1) % 1;

      // pusat bergerak dari bawah hero ke atas hero
      const yAwal = tinggi + b.tinggi;
      const yAkhir = -b.tinggi;
      const y = yAwal + (yAkhir - yAwal) * p;
      const x = Math.sin(waktu * b.swayX + b.faseX) * b.ampX;

      // Fade: muncul cepat dari bawah, memudar pelan ke atas
      const masuk = Math.min(p / 0.12, 1);
      const keluar = 1 - Math.pow(p, 1.5);
      const env = Math.min(masuk, keluar);

      b.el.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`;
      b.el.style.opacity = (env * b.opasitas).toFixed(3);
    }
  };

  // Render awal (juga tampilan statis untuk reduced-motion)
  gambar(0);

  if (kurangiGerak) return;

  let waktu = 0;
  let terakhir = performance.now();
  let terlihat = true;

  const animasi = () => {
    const sekarang = performance.now();
    const dt = Math.min((sekarang - terakhir) / 1000, 0.05);
    terakhir = sekarang;
    if (!terlihat) return;
    waktu += dt;
    gambar(waktu);
  };

  window.addEventListener("resize", () => {
    tinggiWadah = wadah.offsetHeight || window.innerHeight;
  });

  // Pause saat glow di luar viewport
  if ("IntersectionObserver" in window) {
    const pengamat = new IntersectionObserver(
      (entries) => {
        terlihat = entries[0].isIntersecting;
        terakhir = performance.now();
      },
      { rootMargin: "200px" },
    );
    pengamat.observe(wadah);
  }

  gsap.ticker.add(animasi);
})();
