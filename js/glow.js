// Aurora glow pakai GSAP
(() => {
  if (typeof gsap === "undefined") {
    console.error("GSAP belum dimuat! Cek urutan <script>.");
    return;
  }

  const acak = gsap.utils.random;

  gsap.utils.toArray(".aurora").forEach((el, i) => {
    // gerak utama: berpindah jauh ke posisi acak
    gsap.to(el, {
      xPercent: () => acak(-60, 60),   // persen dari lebar gumpalan
      yPercent: () => acak(-40, 50),
      rotation: () => acak(-30, 30),
      scaleX: () => acak(0.8, 1.6),
      scaleY: () => acak(0.6, 1.4),
      duration: () => acak(3, 6),
      ease: "sine.inOut",
      repeat: -1,
      repeatRefresh: true,
      delay: i * 0.3,
    });

    // berdenyut terang-redup
    gsap.to(el, {
      opacity: () => acak(0.3, 0.85),
      duration: () => acak(2, 4),
      ease: "sine.inOut",
      repeat: -1,
      repeatRefresh: true,
    });
  });

  // warna bergeser pelan
  gsap.to(".hero-glow", {
    filter: "hue-rotate(30deg)",
    duration: 6,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
  });
})();