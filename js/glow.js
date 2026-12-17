(() => {
  // Setup 
  const container = document.querySelector(".hero-glow");
  if (!container) return;
  if (typeof gsap === "undefined") {
    console.error("GSAP belum dimuat! Cek urutan <script>.");
    return;
  }

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const isSmallScreen = window.matchMedia("(max-width: 768px)").matches;

  // Glow config
  // Gumpalan dibuat lebih kecil dan lebih banyak jumlahnya (riwayat desktop: 8 -> 16 -> 20 -> 28, mobile: 6 -> 10 -> 12 -> 16)
  const BLOB_COUNT = isSmallScreen ? 16 : 28;
  // Lebar dikurangi (sebelumnya: [90, 170] mobile / [120, 250] desktop)
  const WIDTH_RANGE = isSmallScreen ? [50, 100] : [70, 140]; // lebar blob (px)
  // Tinggi dikurangi (sebelumnya: [240, 460] mobile / [320, 660] desktop)
  const HEIGHT_RANGE = isSmallScreen ? [140, 270] : [180, 380]; // tinggi blob (px) -> lonjong
  // Opasitas ditingkatkan kembali untuk mencerahkan kilau (riwayat: [0.5, 0.8] -> [0.35, 0.6] -> [0.45, 0.7] -> [0.55, 0.85])
  const OPACITY_RANGE = [0.55, 0.85];
  const DURATION_RANGE = [9, 14]; // detik per kenaikan
  const pink =
    getComputedStyle(document.documentElement)
      .getPropertyValue("--pink")
      .trim() || "#fd44b0";
  const BASE_COLORS = [
    "#8b5cf6",
    "#a855f7",
    "#c084fc",
    pink,
    "#f472b6",
    "#e879f9",
  ];
  const BLUE = "#22d3ee";
  const GREEN = "#34d399";
  // Glow config 

  const random = gsap.utils.random;

  // start penugasan warna 
  const colorList = [];
  const shuffledColors = gsap.utils.shuffle(BASE_COLORS.slice());
  for (let i = 0; i < BLOB_COUNT; i++) {
    colorList.push(shuffledColors[i % shuffledColors.length]);
  }
  const blueIndex = random(0, BLOB_COUNT - 1, 1);
  let greenIndex = random(0, BLOB_COUNT - 1, 1);
  if (greenIndex === blueIndex) greenIndex = (greenIndex + 1) % BLOB_COUNT;
  colorList[blueIndex] = BLUE;
  colorList[greenIndex] = GREEN;
  // end penugasan warna

  // start Pembuatan blob 
  const blobs = [];
  let containerHeight = container.offsetHeight || window.innerHeight;

  for (let i = 0; i < BLOB_COUNT; i++) {
    const element = document.createElement("div");
    element.className = "glow-blob";
    element.setAttribute("aria-hidden", "true");

    const width = random(WIDTH_RANGE[0], WIDTH_RANGE[1]);
    const height = random(HEIGHT_RANGE[0], HEIGHT_RANGE[1]);
    const color = colorList[i];

    // Penyebaran horizontal
    const spread = i / Math.max(BLOB_COUNT - 1, 1);
    const left = -5 + spread * 110 + random(-6, 6);

    element.style.width = `${width}px`;
    element.style.height = `${height}px`;
    element.style.left = `${left}%`;
    element.style.background = `radial-gradient(ellipse at center, ${color} 0%, ${color} 42%, transparent 72%)`;
    element.style.filter = `blur(${Math.round(width * 0.32)}px)`;

    container.appendChild(element);

    blobs.push({
      element,
      height,
      startOffset: i / BLOB_COUNT + random(-0.04, 0.04),
      duration: random(DURATION_RANGE[0], DURATION_RANGE[1]),
      opacity: random(OPACITY_RANGE[0], OPACITY_RANGE[1]),
      amplitudeX: random(15, 55),
      phaseX: random(0, Math.PI * 2),
      swayX: random(0.15, 0.4),
    });
  }
  // end Pembuatan blob 

  // start draw (rendering per frame) 
  const draw = (time) => {
    const currentHeight = containerHeight;
    for (let i = 0; i < blobs.length; i++) {
      const blob = blobs[i];
      const progress = (((time / blob.duration + blob.startOffset) % 1) + 1) % 1;

      // Bagian tengah bergerak dari bawah hero ke atas hero
      const yStart = currentHeight + blob.height;
      const yEnd = -blob.height;
      const y = yStart + (yEnd - yStart) * progress;
      const x = Math.sin(time * blob.swayX + blob.phaseX) * blob.amplitudeX;

      // Fade: muncul cepat dari bawah, memudar pelan di dekat atas
      const fadeIn = Math.min(progress / 0.12, 1);
      const fadeOut = 1 - Math.pow(progress, 1.5);
      const envelope = Math.min(fadeIn, fadeOut);

      blob.element.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`;
      blob.element.style.opacity = (envelope * blob.opacity).toFixed(3);
    }
  };
  // end draw 

  // Render awal (juga tampilan statis untuk pengguna reduced-motion)
  draw(0);

  if (reduceMotion) return;

  // start animation loop 
  let elapsedTime = 0;
  let lastTime = performance.now();
  let isVisible = true;

  const animate = () => {
    const now = performance.now();
    const deltaTime = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    if (!isVisible) return;
    elapsedTime += deltaTime;
    draw(elapsedTime);
  };

  window.addEventListener("resize", () => {
    containerHeight = container.offsetHeight || window.innerHeight;
  });
  // end animation loop 

  // start pause saat glow di luar viewport 
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
        lastTime = performance.now();
      },
      { rootMargin: "200px" },
    );
    observer.observe(container);
  }
  // end pause saat glow di luar viewport 

  gsap.ticker.add(animate);
})();
