// dhanes
const dropdowns = document.querySelectorAll(".dropdown");

dropdowns.forEach((dropdown) => {
  const toggle = dropdown.querySelector("a");

  toggle.addEventListener("click", function (e) {
    e.preventDefault();

    dropdowns.forEach((item) => {
      if (item !== dropdown) {
        item.classList.remove("active");
      }
    });

    dropdown.classList.toggle("active");
  });
});

document.addEventListener("click", function (e) {
  if (!e.target.closest(".dropdown")) {
    dropdowns.forEach((dropdown) => {
      dropdown.classList.remove("active");
    });
  }
});

//untuk hamburger
const hamburger = document.querySelector("#hamburger");
const navMenu = document.querySelector("#navMenu");

hamburger.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("active");

  hamburger.classList.toggle("active", isOpen);
  hamburger.setAttribute("aria-expanded", String(isOpen));
});

// Deteksi perubahan ukuran layar
window.addEventListener("resize", () => {
  document.documentElement.classList.add("no-transition");

  navMenu.classList.remove("active");
  hamburger.classList.remove("active");
  hamburger.setAttribute("aria-expanded", "false");

  dropdowns.forEach((dropdown) => {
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
const navLinks = navMenu.querySelectorAll("a:not(.dropdown-toggle)");

navLinks.forEach((link) => {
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

    dropdowns.forEach((dropdown) => {
      dropdown.classList.remove("active");
    });
  }
});

// aku punya

(() => {
  const wadah = document.querySelector(".hero-glow");
  if (!wadah) return;

  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl");
  if (!gl) return;

  const KEKUATAN = 0.2;
  const KECEPATAN = 6.0;
  const WARNA = ["#4c1d95", "#6d28d9", "#5b21b6"];

  const vertex = `
    attribute vec2 p;
    void main() { gl_Position = vec4(p, 0.0, 1.0); }
  `;

  const fragment = `
    precision mediump float;
    uniform vec2 ukuran;
    uniform float waktu, kekuatan;
    uniform vec3 c1, c2, c3;

    float acak(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

    float noise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(acak(i), acak(i + vec2(1, 0)), f.x),
                 mix(acak(i + vec2(0, 1)), acak(i + vec2(1, 1)), f.x), f.y);
    }

    void main() {
      vec2 uv = gl_FragCoord.xy / ukuran;
      float atas = 1.0 - uv.y; // 0 di atas, 1 di bawah
      float t = waktu;

      // warna bergeser pelan dari kiri ke kanan
      float x = clamp(uv.x + (noise(vec2(uv.x * 1.5, t * 0.12)) - 0.5) * 0.5, 0.0, 1.0);
      vec3 warna = x < 0.5 ? mix(c1, c2, x * 2.0) : mix(c2, c3, x * 2.0 - 1.0);

      // tepi bawah bergelombang, dibuat sangat lembut
      float gelombang = 0.34
        + 0.30 * noise(vec2(uv.x * 2.5 + t * 0.18, t * 0.15))
        + 0.12 * noise(vec2(uv.x * 5.0 - t * 0.25, t * 0.2));
      float tirai = 1.0 - smoothstep(gelombang - 0.45, gelombang + 0.4, atas);

      // gumpalan terang-redup supaya warnanya menyebar
      float awan = noise(vec2(uv.x * 4.0 - t * 0.12, atas * 2.5 + t * 0.1));
      float sebar = 0.3 + 0.9 * smoothstep(0.15, 0.85, awan);

      float a = tirai * sebar * kekuatan * (1.0 - smoothstep(0.6, 1.0, atas));
      gl_FragColor = vec4(warna * a, a);
    }
  `;

  const shader = (jenis, kode) => {
    const s = gl.createShader(jenis);
    gl.shaderSource(s, kode);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
      console.error(gl.getShaderInfoLog(s));
    return s;
  };

  const program = gl.createProgram();
  gl.attachShader(program, shader(gl.VERTEX_SHADER, vertex));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, fragment));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const p = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);

  const u = (nama) => gl.getUniformLocation(program, nama);
  const rgb = (hex) =>
    [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  WARNA.forEach((hex, i) => gl.uniform3fv(u("c" + (i + 1)), rgb(hex)));
  gl.uniform1f(u("kekuatan"), KEKUATAN);

  wadah.appendChild(canvas);
  const diam = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const gambar = (ms = 0) => {
    gl.uniform1f(u("waktu"), (ms / 1000) * KECEPATAN);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const ubahUkuran = () => {
    canvas.width = Math.ceil(wadah.clientWidth / 2);
    canvas.height = Math.ceil(wadah.clientHeight / 2);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u("ukuran"), canvas.width, canvas.height);
    gambar(performance.now());
  };
  addEventListener("resize", ubahUkuran);
  ubahUkuran();

  if (!diam) {
    const putar = (ms) => {
      gambar(ms);
      requestAnimationFrame(putar);
    };
    requestAnimationFrame(putar);
  }
})();


