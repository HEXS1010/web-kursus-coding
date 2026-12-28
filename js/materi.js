// membuat kotak kode + tombol copy
const kode = (teks) => `
  <div class="code-box">
    <button type="button" class="copy-btn" title="Salin kode">
      <i class="fa-regular fa-copy"></i>
    </button>
    <pre><code>${teks.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</code></pre>
  </div>`;

// ===== Quiz (menempel di materi, tanpa popup halaman) =====
// Setiap materi punya 10 soal, tetapi yang ditampilkan hanya 5 soal acak per refresh.
const QUIZ_BANK = {
  "HTML Introduction": [
    {
      question: "Saat menyimpan file HTML di Notepad, ekstensi file apa yang harus digunakan agar dapat dibuka di browser?",
      options: ["A. index.txt", "B. index.html", "C. index.doc", "D. index.notepad"],
      answer: 1,
    },
    {
      question: "Pada pilihan 'Save as type' di Notepad, kita harus mengubahnya menjadi apa?",
      options: ["A. Text Documents", "B. Web Page", "C. All Files", "D. Rich Text"],
      answer: 2,
    },
    {
      question: "Tag HTML mana yang digunakan untuk menampilkan judul paling besar?",
      options: ["A. <head>", "B. <h1>", "C. <title>", "D. <h6>"],
      answer: 1,
    },
    {
      question: "Apa kepanjangan dari HTML?",
      options: [
        "A. Hyper Tool Multi Language",
        "B. High Text Markup Language",
        "C. HyperText Markup Language",
        "D. Home Tool Markup Language",
      ],
      answer: 2,
    },
    {
      question: "Tag HTML apa yang digunakan untuk membuat paragraf?",
      options: ["A. <p>", "B. <pr>", "C. <para>", "D. <text>"],
      answer: 0,
    },
    {
      question: "Apa fungsi utama HTML dalam sebuah halaman web?",
      options: [
        "A. Mengatur warna dan tampilan",
        "B. Memberi struktur isi halaman",
        "C. Menjalankan logika program",
        "D. Mengelola database",
      ],
      answer: 1,
    },
    {
      question: "HTML termasuk kategori apa?",
      options: [
        "A. Bahasa markup",
        "B. Bahasa pemrograman",
        "C. Sistem operasi",
        "D. Database",
      ],
      answer: 0,
    },
    {
      question: "Deklarasi apa yang memberi tahu browser bahwa dokumen memakai HTML5?",
      options: ["A. <html5>", "B. <meta html>", "C. <version>", "D. <!DOCTYPE html>"],
      answer: 3,
    },
    {
      question: "Teks yang muncul di tab browser ditulis di dalam tag apa?",
      options: ["A. <head>", "B. <header>", "C. <title>", "D. <body>"],
      answer: 2,
    },
    {
      question: "Isi halaman yang tampil di browser ditulis di dalam tag apa?",
      options: ["A. <html>", "B. <body>", "C. <head>", "D. <meta>"],
      answer: 1,
    },
  ],
  "HTML Basic Examples": [
    {
      question: "Tag apa yang menjadi pembungkus seluruh dokumen HTML?",
      options: ["A. <body>", "B. <head>", "C. <html>", "D. <document>"],
      answer: 2,
    },
    {
      question: "Di dalam tag apa isi yang tampil di browser ditulis?",
      options: ["A. <head>", "B. <body>", "C. <title>", "D. <meta>"],
      answer: 1,
    },
    {
      question: "Tag mana yang digunakan untuk membuat judul utama?",
      options: ["A. <h1>", "B. <title>", "C. <head>", "D. <p>"],
      answer: 0,
    },
    {
      question: "Tag apa yang dipakai untuk membuat paragraf teks?",
      options: ["A. <a>", "B. <hr>", "C. <text>", "D. <p>"],
      answer: 3,
    },
    {
      question: "Tag apa yang digunakan untuk membuat link?",
      options: ["A. <link>", "B. <a>", "C. <url>", "D. <href>"],
      answer: 1,
    },
    {
      question: "Attribute apa pada tag <a> yang menentukan alamat tujuan link?",
      options: ["A. src", "B. target", "C. href", "D. alt"],
      answer: 2,
    },
    {
      question: "Tag apa yang dipakai untuk menampilkan gambar?",
      options: ["A. <img>", "B. <image>", "C. <pic>", "D. <src>"],
      answer: 0,
    },
    {
      question: "Tag apa yang membuat tombol yang bisa diklik?",
      options: ["A. <btn>", "B. <input>", "C. <button>", "D. <click>"],
      answer: 2,
    },
    {
      question: "Apa awalan yang memberi tahu browser bahwa dokumen adalah HTML5?",
      options: ["A. <!DOCTYPE html>", "B. <html5>", "C. <?html>", "D. <meta charset>"],
      answer: 0,
    },
    {
      question: "Manakah penulisan link ke Google yang benar?",
      options: [
        "A. <a url=\"https://www.google.com\">Buka Google</a>",
        "B. <a href=\"https://www.google.com\">Buka Google</a>",
        "C. <link to=\"https://www.google.com\">Buka Google</link>",
        "D. <a src=\"https://www.google.com\">Buka Google</a>",
      ],
      answer: 1,
    },
  ],
  "HTML Attributes": [
    {
      question: "Di bagian mana dari sebuah tag attribute ditulis?",
      options: [
        "A. Di antara tag pembuka dan penutup",
        "B. Di tag pembuka",
        "C. Setelah tag penutup",
        "D. Di luar dokumen HTML",
      ],
      answer: 1,
    },
    {
      question: "Manakah format penulisan attribute yang benar?",
      options: [
        "A. nama = nilai",
        "B. nama:nilai",
        "C. nama=\"nilai\"",
        "D. [nama=nilai]",
      ],
      answer: 2,
    },
    {
      question: "Attribute href pada tag <a> berfungsi untuk apa?",
      options: [
        "A. Menentukan alamat tujuan link",
        "B. Menampilkan gambar",
        "C. Mengatur warna teks",
        "D. Memberi judul halaman",
      ],
      answer: 0,
    },
    {
      question: "Attribute src pada tag <img> berfungsi untuk apa?",
      options: [
        "A. Teks pengganti gambar",
        "B. Lokasi file gambar",
        "C. Ukuran gambar",
        "D. Judul gambar",
      ],
      answer: 1,
    },
    {
      question: "Apa fungsi attribute alt pada gambar?",
      options: [
        "A. Membuat gambar lebih tajam",
        "B. Menentukan lebar gambar",
        "C. Teks pengganti jika gambar gagal tampil",
        "D. Membuka gambar di tab baru",
      ],
      answer: 2,
    },
    {
      question: "Attribute mana yang mengatur lebar dan tinggi gambar?",
      options: ["A. size dan length", "B. width dan height", "C. w dan h", "D. min dan max"],
      answer: 1,
    },
    {
      question: "Apa fungsi attribute title pada sebuah element?",
      options: [
        "A. Judul tab browser",
        "B. Keterangan saat kursor diarahkan",
        "C. Nama file",
        "D. Warna latar",
      ],
      answer: 1,
    },
    {
      question: "Attribute style digunakan untuk apa?",
      options: [
        "A. Mengatur tampilan element",
        "B. Menambahkan paragraf",
        "C. Membuat link",
        "D. Menyimpan data",
      ],
      answer: 0,
    },
    {
      question: "Attribute lang pada tag <html> digunakan untuk apa?",
      options: [
        "A. Menentukan bahasa halaman",
        "B. Menentukan panjang halaman",
        "C. Mengatur link",
        "D. Mengubah ukuran huruf",
      ],
      answer: 0,
    },
    {
      question: "Mengapa nilai attribute sebaiknya dibungkus tanda kutip?",
      options: [
        "A. Agar browser tidak membaca tag",
        "B. Agar aman jika nilainya mengandung spasi",
        "C. Agar gambar tampil lebih cepat",
        "D. Karena tanpa tanda kutip kuis menjadi salah",
      ],
      answer: 1,
    },
  ],
  "HTML Elements": [
    {
      question: "Apa yang dimaksud element HTML?",
      options: [
        "A. Gabungan tag pembuka, isi, dan tag penutup",
        "B. Hanya tag pembuka saja",
        "C. File gambar di dalam halaman",
        "D. Warna tampilan halaman",
      ],
      answer: 0,
    },
    {
      question: "Pada <p>Aku sedang belajar HTML.</p>, manakah tag penutupnya?",
      options: ["A. <p>", "B. </p>", "C. <p/>", "D. <end>"],
      answer: 1,
    },
    {
      question: "Apa yang dimaksud nested element?",
      options: [
        "A. Element yang berada di dalam element lain",
        "B. Element tanpa tag penutup",
        "C. Element yang tidak terlihat",
        "D. Element yang hanya berisi angka",
      ],
      answer: 0,
    },
    {
      question: "Pada <p>Aku <strong>sangat</strong> suka coding.</p>, tag mana yang dibuka terakhir?",
      options: ["A. <p>", "B. <body>", "C. <strong>", "D. </p>"],
      answer: 2,
    },
    {
      question: "Aturan yang benar untuk menutup tag bersarang adalah?",
      options: [
        "A. Tag yang dibuka pertama ditutup lebih dulu",
        "B. Tag yang dibuka terakhir ditutup lebih dulu",
        "C. Semua tag tidak perlu ditutup",
        "D. Urutan penutupan bebas",
      ],
      answer: 1,
    },
    {
      question: "Apa itu void element?",
      options: [
        "A. Element yang tidak punya isi dan tidak butuh tag penutup",
        "B. Element yang selalu kosong di layar",
        "C. Element yang hanya ada di <head>",
        "D. Element yang wajib memakai attribute style",
      ],
      answer: 0,
    },
    {
      question: "Tag <br> berfungsi untuk apa?",
      options: ["A. Membuat garis pemisah", "B. Menampilkan gambar", "C. Pindah baris", "D. Membuat tombol"],
      answer: 2,
    },
    {
      question: "Tag <hr> berfungsi untuk apa?",
      options: ["A. Membuat garis pemisah", "B. Pindah baris", "C. Membuat paragraf", "D. Membuat link"],
      answer: 0,
    },
    {
      question: "Manakah contoh void element?",
      options: [
        "A. <p>Halo</p>",
        "B. <img src=\"logo.png\" alt=\"Logo\">",
        "C. <h1>Judul</h1>",
        "D. <a href=\"#\">Link</a>",
      ],
      answer: 1,
    },
    {
      question: "Apakah HTML membedakan huruf besar dan kecil pada tag?",
      options: [
        "A. Ya, harus selalu huruf besar",
        "B. Ya, harus selalu huruf kecil",
        "C. Tidak, tetapi sebaiknya memakai huruf kecil",
        "D. Hanya untuk tag <head>",
      ],
      answer: 2,
    },
  ],
  "HTML Headings": [
    {
      question: "Berapa tingkat heading yang dimiliki HTML?",
      options: ["A. 3 tingkat", "B. 4 tingkat", "C. 5 tingkat", "D. 6 tingkat"],
      answer: 3,
    },
    {
      question: "Tag heading yang paling penting dan paling besar adalah?",
      options: ["A. <h1>", "B. <h6>", "C. <title>", "D. <p>"],
      answer: 0,
    },
    {
      question: "Tag heading dengan tingkat paling kecil adalah?",
      options: ["A. <h1>", "B. <h3>", "C. <h6>", "D. <h5>"],
      answer: 2,
    },
    {
      question: "Berapa kali <h1> sebaiknya dipakai dalam satu halaman?",
      options: ["A. Satu saja", "B. Dua kali", "C. Sebanyak paragraf", "D. Tidak boleh dipakai"],
      answer: 0,
    },
    {
      question: "Tag yang tepat untuk judul bagian setelah judul utama adalah?",
      options: ["A. <h6>", "B. <h2>", "C. <p>", "D. <head>"],
      answer: 1,
    },
    {
      question: "Tag yang biasa dipakai untuk judul sub bagian dari <h2> adalah?",
      options: ["A. <h1>", "B. <h5>", "C. <h3>", "D. <title>"],
      answer: 2,
    },
    {
      question: "Mengapa heading sebaiknya dipakai secara berurutan?",
      options: [
        "A. Agar mudah dibaca pengguna dan mesin pencari",
        "B. Agar halaman lebih berat",
        "C. Agar gambar tidak tampil",
        "D. Karena tidak ada aturan lain",
      ],
      answer: 0,
    },
    {
      question: "Apakah heading boleh dipakai hanya untuk membesarkan teks?",
      options: [
        "A. Boleh, asalkan di tengah",
        "B. Tidak, untuk mengubah ukuran gunakan CSS",
        "C. Boleh, selama di dalam <body>",
        "D. Hanya boleh di <head>",
      ],
      answer: 1,
    },
    {
      question: "Properti CSS yang dipakai untuk mengubah ukuran teks heading adalah?",
      options: ["A. color", "B. font-family", "C. text-align", "D. font-size"],
      answer: 3,
    },
    {
      question: "Susunan heading paling tepat untuk 'Resep Masakan' → 'Nasi Goreng' → 'Bahan' adalah?",
      options: [
        "A. <h3>Resep Masakan</h3> <h2>Nasi Goreng</h2> <h1>Bahan</h1>",
        "B. <h1>Resep Masakan</h1> <h2>Nasi Goreng</h2> <h3>Bahan</h3>",
        "C. <h2>Resep Masakan</h2> <h1>Nasi Goreng</h1> <h2>Bahan</h2>",
        "D. <p>Resep Masakan</p> <p>Nasi Goreng</p> <p>Bahan</p>",
      ],
      answer: 1,
    },
  ],
};

const QUIZ_TITLES = {
  "HTML Introduction": "Kuis: Memakai Notepad &amp; HTML Dasar",
};

// Ambil 5 soal dari 10 soal; saat refresh ambil 5 soal yang belum dipakai sebelumnya.
function pilihSoalQuiz(nama) {
  const bank = QUIZ_BANK[nama];
  if (!bank) return [];
  if (bank.length <= 5) return bank;

  const key = `nc-quiz-soal-${nama}`;
  let terakhir = [];
  try {
    terakhir = JSON.parse(localStorage.getItem(key)) || [];
  } catch (e) {}

  const dipakai = new Set(terakhir);
  let pool = bank.filter((_, i) => !dipakai.has(i));
  if (pool.length < 5) pool = bank.slice();

  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  const pilihan = pool.slice(0, 5);
  try {
    localStorage.setItem(key, JSON.stringify(pilihan.map((item) => bank.indexOf(item))));
  } catch (e) {}

  return pilihan;
}

const quizMateri = (nama) => `
  <h3 style="text-align: center; margin: 2rem 0 0.75rem;">Quiz</h3>
  <div class="nc-quiz" data-quiz="${nama}">
    <style>
      .nc-quiz, .nc-quiz * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      }
      .nc-quiz {
        width: 100%;
        margin: 1.5rem 0;
        color: #ffffff;
      }
      /* Container Jendela Kuis */
      .nc-quiz .quiz-window {
        width: 100%;
        background-color: #121212;
        border-radius: 10px;
        overflow: hidden;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);
        position: relative;
      }
      /* Header Jendela (Gaya macOS) */
      .nc-quiz .quiz-header {
        background-color: #242424;
        padding: 12px 18px;
        display: flex;
        align-items: center;
        position: relative;
        border-bottom: 1px solid #333;
        min-height: 42px;
      }
      .nc-quiz .window-dots {
        display: flex;
        gap: 8px;
      }
      .nc-quiz .dot {
        width: 12px;
        height: 12px;
        border-radius: 50%;
      }
      .nc-quiz .dot.red { background-color: #ff5f56; }
      .nc-quiz .dot.yellow { background-color: #ffbd2e; }
      .nc-quiz .dot.green { background-color: #27c93f; }
      .nc-quiz .window-title {
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        font-size: 14px;
        color: #e0e0e0;
        font-weight: 500;
        text-align: center;
        white-space: nowrap;
      }
      /* Area Isi Kuis */
      .nc-quiz .quiz-body {
        padding: 45px 25px;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        position: relative;
      }
      .nc-quiz .quiz-progress {
        font-size: 12px;
        color: #a0a0a0;
        letter-spacing: 1px;
        text-transform: uppercase;
        margin-bottom: 14px;
        border-bottom: 2px solid #00a8e8;
        padding-bottom: 4px;
      }
      .nc-quiz .quiz-question {
        font-size: 20px;
        font-weight: 500;
        max-width: 750px;
        margin-bottom: 30px;
        line-height: 1.5;
      }
      /* Grid Pilihan Jawaban 2x2 */
      .nc-quiz .quiz-options {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 14px;
        width: 100%;
        max-width: 680px;
        margin-bottom: 30px;
      }
      .nc-quiz .option-btn {
        background-color: #2a2d34;
        border: 1px solid #3f444e;
        color: #ffffff;
        padding: 15px 20px;
        border-radius: 8px;
        font-size: 15px;
        text-align: left;
        cursor: pointer;
        transition: all 0.25s ease;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .nc-quiz .option-btn:hover:not(:disabled) {
        background-color: #363a42;
        border-color: #555c69;
      }
      /* Status Benar (Hijau) */
      .nc-quiz .option-btn.correct {
        background-color: #164b2e;
        border-color: #22c55e;
        color: #dcfce7;
      }
      .nc-quiz .option-btn.correct::after {
        content: "✔";
        background-color: #22c55e;
        color: #121212;
        width: 22px;
        height: 22px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        font-weight: bold;
        flex-shrink: 0;
      }
      /* Status Salah (Merah + Animasi Getar) */
      .nc-quiz .option-btn.wrong {
        background-color: #5c1c1c;
        border-color: #ef4444;
        color: #fee2e2;
        animation: nc-quiz-shake 0.4s ease;
      }
      @keyframes nc-quiz-shake {
        0%, 100% { transform: translateX(0); }
        20%, 60% { transform: translateX(-6px); }
        40%, 80% { transform: translateX(6px); }
      }
      /* Tombol Selanjutnya */
      .nc-quiz .next-btn {
        background-color: #22c55e;
        color: #0b2917;
        border: none;
        padding: 12px 32px;
        border-radius: 25px;
        font-size: 15px;
        font-weight: 600;
        cursor: pointer;
        display: none;
        transition: background-color 0.2s ease, transform 0.2s ease;
      }
      .nc-quiz .next-btn:hover {
        background-color: #16a34a;
        transform: translateY(-1px);
      }
      /* Toast Kanan Atas di dalam Jendela */
      .nc-quiz .toast-popup {
        position: absolute;
        top: 20px;
        right: 20px;
        background-color: #142a1d;
        border: 1px solid #22c55e;
        border-radius: 8px;
        padding: 12px 18px;
        display: flex;
        align-items: center;
        gap: 12px;
        box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
        opacity: 0;
        transform: translateY(-10px);
        pointer-events: none;
        transition: all 0.35s ease;
        text-align: left;
      }
      .nc-quiz .toast-popup.show {
        opacity: 1;
        transform: translateY(0);
      }
      .nc-quiz .toast-icon {
        background-color: #22c55e;
        color: #121212;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 13px;
        font-weight: bold;
        flex-shrink: 0;
      }
      .nc-quiz .toast-text strong {
        display: block;
        font-size: 14px;
        color: #4ade80;
      }
      .nc-quiz .toast-text span {
        font-size: 12px;
        color: #d1fae5;
      }
      /* Responsif untuk layar HP */
      @media (max-width: 600px) {
        .nc-quiz .quiz-body { padding: 32px 16px; }
        .nc-quiz .window-title { font-size: 12px; padding: 0 70px; white-space: normal; }
        .nc-quiz .quiz-question { font-size: 17px; }
        .nc-quiz .quiz-options { grid-template-columns: 1fr; }
        .nc-quiz .toast-popup {
          position: static;
          margin-bottom: 15px;
          display: none;
        }
        .nc-quiz .toast-popup.show { display: flex; }
      }
    </style>
    <div class="quiz-window">
      <div class="quiz-header">
        <div class="window-dots">
          <div class="dot red"></div>
          <div class="dot yellow"></div>
          <div class="dot green"></div>
        </div>
        <div class="window-title">${QUIZ_TITLES[nama] || `Kuis: ${nama}`}</div>
      </div>
      <div class="quiz-body">
        <div class="toast-popup">
          <div class="toast-icon">✔</div>
          <div class="toast-text">
            <strong>Jawaban Benar!</strong>
            <span>Pilihan kamu tepat!</span>
          </div>
        </div>
        <div class="quiz-progress"></div>
        <div class="quiz-question"></div>
        <div class="quiz-options"></div>
        <button type="button" class="next-btn">Selanjutnya &rarr;</button>
      </div>
    </div>
  </div>`;

function initMateriQuiz(root) {
  root.querySelectorAll(".nc-quiz").forEach((wrap) => {
    if (wrap.dataset.ready === "1") return;
    wrap.dataset.ready = "1";

    const questions = pilihSoalQuiz(wrap.dataset.quiz);
    if (!questions.length) return;

    let currentQuestion = 0;
    const progressEl = wrap.querySelector(".quiz-progress");
    const questionEl = wrap.querySelector(".quiz-question");
    const optionsEl = wrap.querySelector(".quiz-options");
    const nextBtn = wrap.querySelector(".next-btn");
    const toastPopup = wrap.querySelector(".toast-popup");

    function loadQuestion() {
      const data = questions[currentQuestion];
      progressEl.textContent = `PERTANYAAN ${currentQuestion + 1} DARI ${questions.length}`;
      questionEl.textContent = data.question;
      optionsEl.innerHTML = "";
      nextBtn.style.display = "none";
      toastPopup.classList.remove("show");

      data.options.forEach((optText, index) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.textContent = optText;
        btn.addEventListener("click", () => checkAnswer(btn, index, data.answer));
        optionsEl.appendChild(btn);
      });
    }

    function checkAnswer(button, selectedIndex, correctIndex) {
      if (selectedIndex === correctIndex) {
        button.classList.add("correct");
        toastPopup.classList.add("show");
        nextBtn.style.display = "inline-block";
        nextBtn.textContent =
          currentQuestion === questions.length - 1
            ? "Selesai & Ulangi ↻"
            : "Selanjutnya →";

        optionsEl.querySelectorAll(".option-btn").forEach((btn) => {
          btn.disabled = true;
        });
      } else {
        button.classList.add("wrong");
        button.disabled = true;
        setTimeout(() => {
          button.classList.remove("wrong");
          button.disabled = false;
        }, 800);
      }
    }

    nextBtn.addEventListener("click", () => {
      currentQuestion = (currentQuestion + 1) % questions.length;
      loadQuestion();
    });

    loadQuestion();
  });
}

// auto-init quiz saat materi dirender
(function autoInitMateriQuiz() {
  const scan = () => {
    const root = document.getElementById("lessonText");
    if (root) initMateriQuiz(root);
  };

  const attach = () => {
    const target = document.getElementById("lessonText");
    if (!target) return false;
    scan();
    new MutationObserver(scan).observe(target, { childList: true, subtree: true });
    return true;
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", attach);
  } else if (!attach()) {
    document.addEventListener("DOMContentLoaded", attach);
  }
})();

// nama materi harus sama persis dengan nama di menu
const MATERI = {
  "HTML Introduction": `
    <h3>Apa Itu HTML?</h3>
    <p>HTML (<em>HyperText Markup Language</em>) adalah bahasa markup untuk menyusun isi halaman web, seperti judul, paragraf, gambar, dan link.</p>
    <p>HTML bukan bahasa pemrograman. Tugasnya memberi struktur, sedangkan tampilan diatur CSS dan interaksi diatur JavaScript.</p>

    <h3>Bentuk HTML</h3>
    <p>HTML ditulis menggunakan <em>tag</em>. Umumnya ada tag pembuka, isi, dan tag penutup:</p>

    ${kode(`<p>Halo, saya sedang belajar HTML.</p>`)}

    <p><code>&lt;p&gt;</code> adalah tag pembuka dan <code>&lt;/p&gt;</code> adalah tag penutup. Gabungan tag dan isinya disebut <em>element</em>.</p>

    <h3>Struktur Dasar HTML</h3>

    ${kode(`<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8">
    <title>Halaman Pertamaku</title>
  </head>
  <body>
    <h1>Halo Dunia!</h1>
    <p>Ini halaman web pertamaku.</p>
  </body>
</html>`)}

    <table>
      <tr><th>Bagian</th><th>Fungsi</th></tr>
      <tr><td><code>&lt;!DOCTYPE html&gt;</code></td><td>Memberi tahu browser bahwa ini dokumen HTML5</td></tr>
      <tr><td><code>&lt;html&gt;</code></td><td>Pembungkus seluruh isi halaman</td></tr>
      <tr><td><code>&lt;head&gt;</code></td><td>Informasi halaman yang tidak tampil di isi</td></tr>
      <tr><td><code>&lt;title&gt;</code></td><td>Judul yang muncul di tab browser</td></tr>
      <tr><td><code>&lt;body&gt;</code></td><td>Isi yang tampil di halaman</td></tr>
    </table>

    <p>Coba salin kode di atas, simpan sebagai <code>index.html</code>, lalu buka di browser.</p>
    ${quizMateri("HTML Introduction")}
  `,

  "HTML Editors": `
    <h3>Apa Itu HTML Editor?</h3>
    <p><em>HTML editor</em> adalah aplikasi untuk menulis dan mengedit kode HTML. Kode HTML bisa ditulis dengan editor teks biasa, tetapi editor khusus kode membuatnya lebih mudah.</p>

    <table>
      <tr><th>Editor</th><th>Keterangan</th></tr>
      <tr><td>Visual Studio Code</td><td>Gratis, lengkap, dan banyak dipakai</td></tr>
      <tr><td>Sublime Text</td><td>Ringan dan cepat</td></tr>
      <tr><td>Notepad++</td><td>Ringan, khusus Windows</td></tr>
      <tr><td>Notepad</td><td>Bawaan Windows</td></tr>
      <tr><td>TextEdit</td><td>Bawaan macOS</td></tr>
    </table>
    <p>Untuk belajar, disarankan memakai <strong>Visual Studio Code</strong> (VS Code).</p>
    <h3>Membuat Halaman Pertama di VS Code</h3>

    <ol>
      <li>Unduh dan pasang VS Code dari <code>https://code.visualstudio.com</code>.</li>
      <li>Buat folder baru, misalnya <code>belajar-html</code>.</li>
      <li>Buka folder tersebut lewat menu <strong>File &gt; Open Folder</strong>.</li>
      <li>Buat file baru bernama <code>index.html</code>.</li>
      <li>Tulis kode berikut, lalu simpan dengan <code>Ctrl + S</code> (macOS: <code>Cmd + S</code>).</li>
    </ol>

    ${kode(`<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8">
    <title>Halaman Pertamaku</title>
  </head>
  <body>
    <h1>Halo Dunia!</h1>
    <p>Aku menulis ini di VS Code.</p>
  </body>
</html>`)}

    <ol start="6">
      <li>Buka file <code>index.html</code> di browser dengan klik dua kali pada file tersebut.</li>
    </ol>
    <h3>Tips di VS Code</h3>
    <p>Ketik <code>!</code> di file HTML yang masih kosong, lalu tekan <code>Tab</code>. Struktur dasar HTML akan dibuat otomatis.</p>
    <p>Kamu juga bisa memasang ekstensi <strong>Live Server</strong> agar halaman di browser diperbarui otomatis setiap kali file disimpan.</p>
    <h3>Memakai Notepad</h3>
    <p>Tulis kode di Notepad, pilih <strong>Save As</strong>, ubah jenis file menjadi <strong>All Files</strong>, lalu simpan dengan nama <code>index.html</code>.</p>
    <h3 style="text-align: center;">Video Penjelasan</h3>

    <div class="video-embed">
      <div class="video-embed-header">
        <span class="video-embed-dot"></span>
        <span class="video-embed-title">Cara Download dan Install Visual Studio Code</span>
      </div>
      <div class="video-embed-frame">
        <iframe src="https://www.youtube.com/embed/F3BKQd6QGnA" title="Cara Download dan Install Visual Studio Code" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </div>
  `,

  "HTML Basic Examples": `
    <h3>Contoh Dasar HTML</h3>
    <p>Di materi ini kamu akan melihat contoh HTML yang paling sering dipakai. Tidak perlu dihafal dulu, cukup kenali bentuknya.</p>
    <h3>Dokumen HTML</h3>
    <p>Setiap dokumen HTML diawali <code>&lt;!DOCTYPE html&gt;</code>, lalu dibungkus tag <code>&lt;html&gt;</code>. Isi yang tampil di browser ditulis di dalam <code>&lt;body&gt;</code>.</p>

    ${kode(`<!DOCTYPE html>
<html lang="id">
  <body>
    <h1>Judul Halaman</h1>
    <p>Ini paragraf pertamaku.</p>
  </body>
</html>`)}
    <h3>Judul dan Paragraf</h3>

    ${kode(`<h1>Judul Utama</h1>
<h2>Sub Judul</h2>
<p>Ini adalah paragraf.</p>`)}
    <h3>Link</h3>

    ${kode(`<a href="https://www.google.com">Buka Google</a>`)}
    <h3>Gambar</h3>

    ${kode(`<img src="kucing.jpg" alt="Foto kucing" width="300">`)}
    <h3>Tombol</h3>

    ${kode(`<button>Klik Saya</button>`)}

    <table>
      <tr><th>Tag</th><th>Fungsi</th></tr>
      <tr><td><code>&lt;h1&gt;</code> sampai <code>&lt;h6&gt;</code></td><td>Membuat judul</td></tr>
      <tr><td><code>&lt;p&gt;</code></td><td>Membuat paragraf</td></tr>
      <tr><td><code>&lt;a&gt;</code></td><td>Membuat link</td></tr>
      <tr><td><code>&lt;img&gt;</code></td><td>Menampilkan gambar</td></tr>
      <tr><td><code>&lt;button&gt;</code></td><td>Membuat tombol</td></tr>
    </table>
    <h3 style="text-align: center;">Video Penjelasan</h3>

    <div class="video-embed">
      <div class="video-embed-header">
        <span class="video-embed-dot"></span>
        <span class="video-embed-title">Struktur Dasar HTML</span>
      </div>
      <div class="video-embed-frame">
        <iframe src="https://www.youtube.com/embed/ttaz5sbZxNQ" title="Struktur Dasar HTML" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </div>
    ${quizMateri("HTML Basic Examples")}
  `,

  "HTML Elements": `
    <h3>Apa Itu Element?</h3>
    <p><em>Element</em> adalah gabungan dari tag pembuka, isi, dan tag penutup.</p>

    ${kode(`<p>Aku sedang belajar HTML.</p>`)}

    <table>
      <tr><th>Bagian</th><th>Contoh</th></tr>
      <tr><td>Tag pembuka</td><td><code>&lt;p&gt;</code></td></tr>
      <tr><td>Isi</td><td>Aku sedang belajar HTML.</td></tr>
      <tr><td>Tag penutup</td><td><code>&lt;/p&gt;</code></td></tr>
    </table>
    <h3>Element Bersarang</h3>
    <p>Element bisa berada di dalam element lain. Ini disebut <em>nested element</em>.</p>

    ${kode(`<body>
  <p>Aku <strong>sangat</strong> suka coding.</p>
</body>`)}
    <p>Pada contoh di atas, <code>&lt;strong&gt;</code> berada di dalam <code>&lt;p&gt;</code>, dan <code>&lt;p&gt;</code> berada di dalam <code>&lt;body&gt;</code>. Tag yang dibuka terakhir harus ditutup lebih dulu.</p>
    <h3>Element Kosong</h3>
    <p>Beberapa element tidak punya isi dan tidak butuh tag penutup. Ini disebut <em>void element</em>.</p>

    ${kode(`<p>Baris pertama<br>Baris kedua</p>
<hr>
<img src="logo.png" alt="Logo">`)}

    <table>
      <tr><th>Tag</th><th>Fungsi</th></tr>
      <tr><td><code>&lt;br&gt;</code></td><td>Pindah baris</td></tr>
      <tr><td><code>&lt;hr&gt;</code></td><td>Garis pemisah</td></tr>
      <tr><td><code>&lt;img&gt;</code></td><td>Menampilkan gambar</td></tr>
    </table>
    <p>HTML tidak membedakan huruf besar dan kecil, tetapi sebaiknya tulis tag dengan huruf kecil agar rapi.</p>
    <h3 style="text-align: center;">Video Penjelasan</h3>

    <div class="video-embed">
      <div class="video-embed-header">
        <span class="video-embed-dot"></span>
        <span class="video-embed-title">Mengenal Tag, Element, dan Atribut HTML</span>
      </div>
      <div class="video-embed-frame">
        <iframe src="https://www.youtube.com/embed/-JUQkyr99Aw" title="Mengenal Tag, Element, dan Atribut HTML" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </div>
    ${quizMateri("HTML Elements")}
  `,

  "HTML Attributes": `
    <h3>Apa Itu Attribute?</h3>
    <p><em>Attribute</em> adalah informasi tambahan untuk sebuah element. Attribute ditulis di tag pembuka dengan format <code>nama="nilai"</code>.</p>

    ${kode(`<a href="https://www.wikipedia.org">Buka Wikipedia</a>`)}
    <p><code>href</code> adalah nama attribute, sedangkan alamat di dalam tanda kutip adalah nilainya.</p>
    <h3>Attribute yang Sering Dipakai</h3>

    ${kode(`<img src="bunga.jpg" alt="Bunga mawar" width="300" height="200">

<p title="Ini muncul saat kursor diarahkan">Arahkan kursor ke sini.</p>

<p style="color: blue;">Teks berwarna biru.</p>`)}

    <table>
      <tr><th>Attribute</th><th>Fungsi</th></tr>
      <tr><td><code>href</code></td><td>Alamat tujuan link</td></tr>
      <tr><td><code>src</code></td><td>Lokasi file gambar</td></tr>
      <tr><td><code>alt</code></td><td>Teks pengganti jika gambar gagal tampil</td></tr>
      <tr><td><code>width</code> dan <code>height</code></td><td>Lebar dan tinggi</td></tr>
      <tr><td><code>title</code></td><td>Keterangan saat kursor diarahkan</td></tr>
      <tr><td><code>style</code></td><td>Mengatur tampilan</td></tr>
      <tr><td><code>lang</code></td><td>Bahasa halaman</td></tr>
    </table>
    <p>Biasakan memakai tanda kutip pada nilai attribute, terutama jika nilainya mengandung spasi.</p>
    <h3 style="text-align: center;">Video Penjelasan</h3>

    <div class="video-embed">
      <div class="video-embed-header">
        <span class="video-embed-dot"></span>
        <span class="video-embed-title">Attribute pada HTML</span>
      </div>
      <div class="video-embed-frame">
        <iframe src="https://www.youtube.com/embed/ykCg5qwDLdg" title="Attribute pada HTML" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </div>
    ${quizMateri("HTML Attributes")}
  `,

  "HTML Headings": `
    <h3>Apa Itu Heading?</h3>
    <p><em>Heading</em> adalah judul atau sub judul pada halaman. HTML punya 6 tingkat heading, dari <code>&lt;h1&gt;</code> (paling penting) sampai <code>&lt;h6&gt;</code> (paling kecil).</p>

    ${kode(`<h1>Heading 1</h1>
<h2>Heading 2</h2>
<h3>Heading 3</h3>
<h4>Heading 4</h4>
<h5>Heading 5</h5>
<h6>Heading 6</h6>`)}
    <h3>Cara Memakai Heading</h3>
    <p>Gunakan heading secara berurutan agar halaman mudah dibaca, baik oleh pengguna maupun mesin pencari.</p>

    ${kode(`<h1>Resep Masakan</h1>
<h2>Nasi Goreng</h2>
<h3>Bahan</h3>
<h3>Cara Memasak</h3>`)}

    <table>
      <tr><th>Tag</th><th>Kegunaan</th></tr>
      <tr><td><code>&lt;h1&gt;</code></td><td>Judul utama, sebaiknya hanya satu per halaman</td></tr>
      <tr><td><code>&lt;h2&gt;</code></td><td>Judul bagian</td></tr>
      <tr><td><code>&lt;h3&gt;</code></td><td>Judul sub bagian</td></tr>
    </table>
    <p>Jangan memakai heading hanya untuk membesarkan teks. Untuk mengubah ukuran, gunakan CSS.</p>

    ${kode(`<h1 style="font-size: 48px;">Judul Lebih Besar</h1>`)}
    <h3 style="text-align: center;">Video Penjelasan</h3>

    <div class="video-embed">
      <div class="video-embed-header">
        <span class="video-embed-dot"></span>
        <span class="video-embed-title">Mengenal Heading, Paragraph dan Text</span>
      </div>
      <div class="video-embed-frame">
        <iframe src="https://www.youtube.com/embed/ow26UFUa5as" title="Mengenal Heading, Paragraph dan Text" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </div>
    ${quizMateri("HTML Headings")}
  `,

  "HTML Paragraphs": `
    <h3>Apa Itu Paragraf?</h3>
    <p>Paragraf ditulis menggunakan tag <code>&lt;p&gt;</code>. Browser otomatis memberi jarak di atas dan di bawah setiap paragraf.</p>

    ${kode(`<p>Ini paragraf pertama.</p>
<p>Ini paragraf kedua.</p>`)}
    <h3>Spasi dan Baris Baru</h3>
    <p>Browser menganggap banyak spasi atau enter di dalam kode sebagai satu spasi saja.</p>

    ${kode(`<p>
  Teks ini       ditulis
  di beberapa baris,
  tetapi tampil dalam satu baris.
</p>`)}
    <h3>Pindah Baris dan Garis Pemisah</h3>

    ${kode(`<p>Jalan Mawar No. 1<br>Jakarta</p>
<hr>
<p>Teks setelah garis pemisah.</p>`)}
    <h3>Teks Sesuai Aslinya</h3>
    <p>Gunakan <code>&lt;pre&gt;</code> jika spasi dan baris baru ingin ditampilkan persis seperti yang ditulis.</p>

    ${kode(`<pre>
Nama  : Budi
Kelas : 10
</pre>`)}

    <table>
      <tr><th>Tag</th><th>Fungsi</th></tr>
      <tr><td><code>&lt;p&gt;</code></td><td>Membuat paragraf</td></tr>
      <tr><td><code>&lt;br&gt;</code></td><td>Pindah baris</td></tr>
      <tr><td><code>&lt;hr&gt;</code></td><td>Garis pemisah</td></tr>
      <tr><td><code>&lt;pre&gt;</code></td><td>Menampilkan teks sesuai format aslinya</td></tr>
    </table>
    <h3 style="text-align: center;">Video Penjelasan</h3>

    <div class="video-embed">
      <div class="video-embed-header">
        <span class="video-embed-dot"></span>
        <span class="video-embed-title">HTML Dasar: Paragraf</span>
      </div>
      <div class="video-embed-frame">
        <iframe src="https://www.youtube.com/embed/Dl_bIYBc9gM" title="HTML Dasar: Paragraf" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </div>
  `,

  "HTML Styles": `
    <h3>Apa Itu Attribute Style?</h3>
    <p>Attribute <code>style</code> dipakai untuk mengatur tampilan element, seperti warna, ukuran, dan posisi teks.</p>

    ${kode(`<tag style="properti: nilai;">Isi</tag>`)}
    <h3>Warna Teks dan Latar</h3>

    ${kode(`<h1 style="color: blue;">Teks Biru</h1>
<p style="background-color: yellow;">Latar kuning.</p>`)}
    <h3>Font dan Ukuran</h3>

    ${kode(`<p style="font-family: Arial; font-size: 20px;">Teks Arial ukuran 20px.</p>`)}
    <h3>Perataan Teks</h3>

    ${kode(`<h2 style="text-align: center;">Judul di Tengah</h2>`)}

    <table>
      <tr><th>Properti</th><th>Fungsi</th></tr>
      <tr><td><code>color</code></td><td>Warna teks</td></tr>
      <tr><td><code>background-color</code></td><td>Warna latar</td></tr>
      <tr><td><code>font-family</code></td><td>Jenis huruf</td></tr>
      <tr><td><code>font-size</code></td><td>Ukuran huruf</td></tr>
      <tr><td><code>text-align</code></td><td>Perataan teks</td></tr>
    </table>
    <p>Beberapa properti bisa ditulis sekaligus, dipisahkan dengan titik koma <code>;</code>.</p>
    <h3 style="text-align: center;">Video Penjelasan</h3>

    <div class="video-embed">
      <div class="video-embed-header">
        <span class="video-embed-dot"></span>
        <span class="video-embed-title">HTML Styles Tutorial for Beginners</span>
      </div>
      <div class="video-embed-frame">
        <iframe src="https://www.youtube.com/embed/Nf7IcuDyZjQ" title="HTML Styles Tutorial for Beginners" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </div>
  `,

  "HTML Formatting": `
    <h3>Apa Itu Formatting?</h3>
    <p><em>Formatting</em> adalah cara memberi penekanan atau gaya khusus pada teks.</p>

    ${kode(`<p><b>Teks tebal</b></p>
<p><strong>Teks penting</strong></p>
<p><i>Teks miring</i></p>
<p><em>Teks yang ditekankan</em></p>
<p><mark>Teks disorot</mark></p>
<p><small>Teks kecil</small></p>
<p><del>Teks dicoret</del></p>
<p><ins>Teks bergaris bawah</ins></p>
<p>H<sub>2</sub>O</p>
<p>10<sup>2</sup> = 100</p>`)}

    <table>
      <tr><th>Tag</th><th>Fungsi</th></tr>
      <tr><td><code>&lt;b&gt;</code></td><td>Menebalkan teks</td></tr>
      <tr><td><code>&lt;strong&gt;</code></td><td>Menandai teks penting (tampil tebal)</td></tr>
      <tr><td><code>&lt;i&gt;</code></td><td>Memiringkan teks</td></tr>
      <tr><td><code>&lt;em&gt;</code></td><td>Memberi penekanan (tampil miring)</td></tr>
      <tr><td><code>&lt;mark&gt;</code></td><td>Menyorot teks</td></tr>
      <tr><td><code>&lt;small&gt;</code></td><td>Mengecilkan teks</td></tr>
      <tr><td><code>&lt;del&gt;</code></td><td>Menandai teks yang dihapus</td></tr>
      <tr><td><code>&lt;ins&gt;</code></td><td>Menandai teks yang ditambahkan</td></tr>
      <tr><td><code>&lt;sub&gt;</code></td><td>Teks bawah</td></tr>
      <tr><td><code>&lt;sup&gt;</code></td><td>Teks atas</td></tr>
    </table>
    <p><code>&lt;strong&gt;</code> dan <code>&lt;em&gt;</code> memberi makna pada teks, sedangkan <code>&lt;b&gt;</code> dan <code>&lt;i&gt;</code> terutama untuk tampilan.</p>
    <h3 style="text-align: center;">Video Penjelasan</h3>

    <div class="video-embed">
      <div class="video-embed-header">
        <span class="video-embed-dot"></span>
        <span class="video-embed-title">Mengenal Heading, Paragraph dan Text</span>
      </div>
      <div class="video-embed-frame">
        <iframe src="https://www.youtube.com/embed/ow26UFUa5as" title="Mengenal Heading, Paragraph dan Text" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </div>
  `,

  "HTML Quotations": `
    <h3>Apa Itu Quotation?</h3>
    <p>HTML punya tag khusus untuk menulis kutipan, singkatan, dan informasi sumber.</p>
    <h3>Kutipan Panjang</h3>
    <p><code>&lt;blockquote&gt;</code> dipakai untuk kutipan yang berdiri sendiri. Attribute <code>cite</code> berisi alamat sumbernya.</p>

    ${kode(`<blockquote cite="https://example.com">
  Belajar sedikit demi sedikit lebih baik daripada tidak sama sekali.
</blockquote>`)}
    <h3>Kutipan Pendek</h3>
    <p><code>&lt;q&gt;</code> dipakai untuk kutipan di dalam kalimat. Browser otomatis menambahkan tanda kutip.</p>

    ${kode(`<p>Guru berkata <q>rajinlah berlatih</q> setiap hari.</p>`)}
    <h3>Singkatan</h3>

    ${kode(`<p><abbr title="HyperText Markup Language">HTML</abbr> mudah dipelajari.</p>`)}
    <h3>Alamat dan Judul Karya</h3>

    ${kode(`<address>
  Ditulis oleh Budi<br>
  Jakarta, Indonesia
</address>

<p><cite>Laskar Pelangi</cite> adalah novel karya Andrea Hirata.</p>`)}

    <table>
      <tr><th>Tag</th><th>Fungsi</th></tr>
      <tr><td><code>&lt;blockquote&gt;</code></td><td>Kutipan panjang</td></tr>
      <tr><td><code>&lt;q&gt;</code></td><td>Kutipan pendek</td></tr>
      <tr><td><code>&lt;abbr&gt;</code></td><td>Singkatan</td></tr>
      <tr><td><code>&lt;address&gt;</code></td><td>Informasi kontak penulis</td></tr>
      <tr><td><code>&lt;cite&gt;</code></td><td>Judul sebuah karya</td></tr>
    </table>
    <h3 style="text-align: center;">Video Penjelasan</h3>

    <div class="video-embed">
      <div class="video-embed-header">
        <span class="video-embed-dot"></span>
        <span class="video-embed-title">HTML Quotation and Citation Elements</span>
      </div>
      <div class="video-embed-frame">
        <iframe src="https://www.youtube.com/embed/xhJwwnhjl5k" title="HTML Quotation and Citation Elements" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </div>
  `,

  "HTML Comments": `
    <h3>Apa Itu Comment?</h3>
    <p><em>Comment</em> adalah catatan di dalam kode yang tidak ditampilkan oleh browser. Comment diawali <code>&lt;!--</code> dan diakhiri <code>--&gt;</code>.</p>

    ${kode(`<!-- Ini adalah komentar -->
<p>Teks ini tampil di browser.</p>`)}
    <h3>Kegunaan Comment</h3>
    <p>Memberi penjelasan pada bagian kode:</p>

    ${kode(`<!-- Bagian header -->
<h1>Website Saya</h1>

<!-- Bagian isi -->
<p>Selamat datang!</p>`)}
    <p>Menyembunyikan kode sementara:</p>

    ${kode(`<!--
<p>Paragraf ini disembunyikan dulu.</p>
-->`)}
    <p>Comment tetap bisa dibaca siapa saja lewat <em>View Page Source</em>. Jangan menyimpan password atau data rahasia di dalamnya.</p>
    <h3 style="text-align: center;">Video Penjelasan</h3>

    <div class="video-embed">
      <div class="video-embed-header">
        <span class="video-embed-dot"></span>
        <span class="video-embed-title">Tutorial HTML Comment</span>
      </div>
      <div class="video-embed-frame">
        <iframe src="https://www.youtube.com/embed/IiWwlZn62WI" title="Tutorial HTML Comment" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </div>
  `,

  "HTML Colors": `
    <h3>Warna di HTML</h3>
    <p>Warna bisa dipakai untuk teks, latar belakang, dan garis tepi.</p>

    ${kode(`<h1 style="color: tomato;">Warna Teks</h1>
<p style="background-color: lightblue;">Warna Latar</p>
<p style="border: 2px solid green;">Warna Garis Tepi</p>`)}
    <h3>Cara Menulis Warna</h3>
    <p>Warna yang sama bisa ditulis dengan beberapa cara. Ketiga contoh ini menghasilkan warna merah.</p>

    ${kode(`<p style="color: red;">Nama warna</p>
<p style="color: #ff0000;">Kode HEX</p>
<p style="color: rgb(255, 0, 0);">Kode RGB</p>`)}

    <table>
      <tr><th>Format</th><th>Contoh</th><th>Keterangan</th></tr>
      <tr><td>Nama</td><td><code>red</code></td><td>Paling mudah diingat</td></tr>
      <tr><td>HEX</td><td><code>#ff0000</code></td><td>Paling sering dipakai</td></tr>
      <tr><td>RGB</td><td><code>rgb(255, 0, 0)</code></td><td>Campuran merah, hijau, biru (0 sampai 255)</td></tr>
      <tr><td>HSL</td><td><code>hsl(0, 100%, 50%)</code></td><td>Rona, saturasi, kecerahan</td></tr>
    </table>
    <h3>Warna Transparan</h3>
    <p>Gunakan <code>rgba</code> untuk mengatur transparansi. Angka terakhir bernilai 0 (tidak terlihat) sampai 1 (penuh).</p>

    ${kode(`<p style="background-color: rgba(255, 0, 0, 0.3);">Latar merah transparan</p>`)}
    <h3 style="text-align: center;">Video Penjelasan</h3>

    <div class="video-embed">
      <div class="video-embed-header">
        <span class="video-embed-dot"></span>
        <span class="video-embed-title">Tutorial Color atau Warna di HTML</span>
      </div>
      <div class="video-embed-frame">
        <iframe src="https://www.youtube.com/embed/YU5ebNQam4w" title="Tutorial Color atau Warna di HTML" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </div>
  `,

  "HTML CSS": `
    <h3>Apa Itu CSS?</h3>
    <p>CSS (<em>Cascading Style Sheets</em>) adalah bahasa untuk mengatur tampilan halaman web. HTML memberi struktur, CSS memberi gaya.</p>

    ${kode(`p {
  color: blue;
  font-size: 18px;
}`)}
    <p><code>p</code> disebut <em>selector</em>, <code>color</code> adalah <em>property</em>, dan <code>blue</code> adalah <em>value</em>.</p>
    <h3>Tiga Cara Memakai CSS</h3>
    <h3>1. Inline CSS</h3>
    <p>Ditulis langsung pada element.</p>

    ${kode(`<p style="color: blue;">Teks biru</p>`)}
    <h3>2. Internal CSS</h3>
    <p>Ditulis di dalam tag <code>&lt;style&gt;</code> pada bagian <code>&lt;head&gt;</code>.</p>

    ${kode(`<head>
  <style>
    p { color: blue; }
  </style>
</head>`)}
    <h3>3. External CSS</h3>
    <p>Ditulis di file terpisah, lalu dihubungkan dengan <code>&lt;link&gt;</code>.</p>

    ${kode(`<head>
  <link rel="stylesheet" href="style.css">
</head>`)}

    <table>
      <tr><th>Cara</th><th>Cocok untuk</th></tr>
      <tr><td>Inline</td><td>Perubahan kecil pada satu element</td></tr>
      <tr><td>Internal</td><td>Satu halaman</td></tr>
      <tr><td>External</td><td>Banyak halaman (paling disarankan)</td></tr>
    </table>
    <h3>Jarak dan Garis Tepi</h3>

    ${kode(`div {
  border: 1px solid gray;
  padding: 16px;
  margin: 20px;
}`)}
    <p><code>padding</code> adalah jarak di dalam garis tepi, sedangkan <code>margin</code> adalah jarak di luarnya.</p>
    <h3 style="text-align: center;">Video Penjelasan</h3>

    <div class="video-embed">
      <div class="video-embed-header">
        <span class="video-embed-dot"></span>
        <span class="video-embed-title">3 Cara Menulis CSS: Inline, Internal dan External</span>
      </div>
      <div class="video-embed-frame">
        <iframe src="https://www.youtube.com/embed/oLoNiRE39V8" title="3 Cara Menulis CSS: Inline, Internal dan External" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </div>
  `,

  "HTML Links": `
    <h3>Apa Itu Link?</h3>
    <p>Link menghubungkan satu halaman ke halaman lain. Link dibuat dengan tag <code>&lt;a&gt;</code> dan attribute <code>href</code>.</p>

    ${kode(`<a href="https://www.google.com">Buka Google</a>`)}
    <h3>Membuka di Tab Baru</h3>

    ${kode(`<a href="https://www.google.com" target="_blank" rel="noopener noreferrer">
  Buka di tab baru
</a>`)}
    <h3>URL Absolut dan Relatif</h3>

    ${kode(`<!-- Absolut: alamat lengkap ke website lain -->
<a href="https://www.wikipedia.org">Wikipedia</a>

<!-- Relatif: halaman di website sendiri -->
<a href="tentang.html">Tentang Kami</a>`)}
    <h3>Link Email</h3>

    ${kode(`<a href="mailto:halo@example.com">Kirim Email</a>`)}
    <h3>Link ke Bagian Halaman</h3>

    ${kode(`<a href="#kontak">Ke bagian kontak</a>

<h2 id="kontak">Kontak</h2>`)}
    <h3>Gambar Sebagai Link</h3>

    ${kode(`<a href="index.html">
  <img src="logo.png" alt="Kembali ke beranda" width="100">
</a>`)}

    <table>
      <tr><th>Attribute</th><th>Fungsi</th></tr>
      <tr><td><code>href</code></td><td>Alamat tujuan</td></tr>
      <tr><td><code>target="_blank"</code></td><td>Membuka link di tab baru</td></tr>
      <tr><td><code>rel="noopener noreferrer"</code></td><td>Keamanan untuk link tab baru</td></tr>
    </table>
    <h3 style="text-align: center;">Video Penjelasan</h3>

    <div class="video-embed">
      <div class="video-embed-header">
        <span class="video-embed-dot"></span>
        <span class="video-embed-title">Mengenal Link di HTML</span>
      </div>
      <div class="video-embed-frame">
        <iframe src="https://www.youtube.com/embed/UFRiOlQi_Is" title="Mengenal Link di HTML" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </div>
  `,

  "HTML Images": `
    <h3>Menampilkan Gambar</h3>
    <p>Gambar ditampilkan dengan tag <code>&lt;img&gt;</code>. Tag ini tidak butuh tag penutup.</p>

    ${kode(`<img src="kucing.jpg" alt="Kucing sedang tidur">`)}
    <p><code>src</code> berisi lokasi gambar, sedangkan <code>alt</code> berisi teks pengganti jika gambar gagal tampil. <code>alt</code> juga dibacakan oleh pembaca layar.</p>
    <h3>Mengatur Ukuran</h3>

    ${kode(`<img src="kucing.jpg" alt="Kucing" width="300" height="200">`)}
    <p>Jika hanya <code>width</code> yang diisi, tinggi gambar menyesuaikan secara proporsional.</p>
    <h3>Lokasi Gambar</h3>

    ${kode(`<!-- Satu folder dengan file HTML -->
<img src="foto.jpg" alt="Foto">

<!-- Di dalam folder images -->
<img src="images/foto.jpg" alt="Foto">

<!-- Dari internet -->
<img src="https://example.com/foto.jpg" alt="Foto">`)}
    <h3>Gambar Responsif</h3>

    ${kode(`<img src="pantai.jpg" alt="Pantai" style="max-width: 100%; height: auto;">`)}

    <table>
      <tr><th>Format</th><th>Cocok untuk</th></tr>
      <tr><td>JPG</td><td>Foto</td></tr>
      <tr><td>PNG</td><td>Gambar dengan latar transparan</td></tr>
      <tr><td>GIF</td><td>Animasi sederhana</td></tr>
      <tr><td>SVG</td><td>Logo dan ikon</td></tr>
      <tr><td>WebP</td><td>Gambar web berukuran ringan</td></tr>
    </table>
    <h3 style="text-align: center;">Video Penjelasan</h3>

    <div class="video-embed">
      <div class="video-embed-header">
        <span class="video-embed-dot"></span>
        <span class="video-embed-title">HTML Dasar: Image</span>
      </div>
      <div class="video-embed-frame">
        <iframe src="https://www.youtube.com/embed/yb_emYhY3Pc" title="HTML Dasar: Image" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </div>
  `,

  "HTML Tables": `
    <h3>Apa Itu Tabel?</h3>
    <p>Tabel dipakai untuk menampilkan data dalam bentuk baris dan kolom.</p>

    ${kode(`<table>
  <thead>
    <tr>
      <th>Nama</th>
      <th>Kelas</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Budi</td>
      <td>10</td>
    </tr>
    <tr>
      <td>Sari</td>
      <td>11</td>
    </tr>
  </tbody>
</table>`)}

    <table>
      <tr><th>Tag</th><th>Fungsi</th></tr>
      <tr><td><code>&lt;table&gt;</code></td><td>Membuat tabel</td></tr>
      <tr><td><code>&lt;thead&gt;</code></td><td>Bagian kepala tabel</td></tr>
      <tr><td><code>&lt;tbody&gt;</code></td><td>Bagian isi tabel</td></tr>
      <tr><td><code>&lt;tr&gt;</code></td><td>Baris</td></tr>
      <tr><td><code>&lt;th&gt;</code></td><td>Sel judul</td></tr>
      <tr><td><code>&lt;td&gt;</code></td><td>Sel data</td></tr>
    </table>
    <h3>Menambahkan Garis</h3>

    ${kode(`<style>
  table { border-collapse: collapse; }
  th, td { border: 1px solid black; padding: 8px; }
</style>`)}
    <h3>Menggabungkan Sel</h3>
    <p><code>colspan</code> menggabungkan kolom, sedangkan <code>rowspan</code> menggabungkan baris.</p>

    ${kode(`<table>
  <tr>
    <th colspan="2">Data Siswa</th>
  </tr>
  <tr>
    <td>Budi</td>
    <td>10</td>
  </tr>
</table>`)}
    <h3 style="text-align: center;">Video Penjelasan</h3>

    <div class="video-embed">
      <div class="video-embed-header">
        <span class="video-embed-dot"></span>
        <span class="video-embed-title">HTML Dasar: Table</span>
      </div>
      <div class="video-embed-frame">
        <iframe src="https://www.youtube.com/embed/7-QNafrXigs" title="HTML Dasar: Table" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </div>
  `,

  "HTML Lists": `
    <h3>Apa Itu List?</h3>
    <p><em>List</em> dipakai untuk menampilkan daftar. Ada tiga jenis list di HTML.</p>
    <h3>Unordered List</h3>
    <p>Daftar tanpa urutan, ditandai dengan bulatan.</p>

    ${kode(`<ul>
  <li>Kopi</li>
  <li>Teh</li>
  <li>Susu</li>
</ul>`)}
    <h3>Ordered List</h3>
    <p>Daftar berurutan, ditandai dengan angka.</p>

    ${kode(`<ol>
  <li>Bangun tidur</li>
  <li>Mandi</li>
  <li>Sarapan</li>
</ol>`)}
    <p>Gunakan attribute <code>type</code> untuk mengganti jenis penomoran, misalnya <code>&lt;ol type="A"&gt;</code>.</p>
    <h3>Description List</h3>
    <p>Daftar istilah beserta penjelasannya.</p>

    ${kode(`<dl>
  <dt>HTML</dt>
  <dd>Struktur halaman web</dd>
  <dt>CSS</dt>
  <dd>Tampilan halaman web</dd>
</dl>`)}
    <h3>List Bersarang</h3>

    ${kode(`<ul>
  <li>Minuman
    <ul>
      <li>Kopi</li>
      <li>Teh</li>
    </ul>
  </li>
</ul>`)}

    <table>
      <tr><th>Tag</th><th>Fungsi</th></tr>
      <tr><td><code>&lt;ul&gt;</code></td><td>Daftar tanpa urutan</td></tr>
      <tr><td><code>&lt;ol&gt;</code></td><td>Daftar berurutan</td></tr>
      <tr><td><code>&lt;li&gt;</code></td><td>Isi daftar</td></tr>
      <tr><td><code>&lt;dl&gt;</code></td><td>Daftar istilah</td></tr>
      <tr><td><code>&lt;dt&gt;</code></td><td>Istilah</td></tr>
      <tr><td><code>&lt;dd&gt;</code></td><td>Penjelasan istilah</td></tr>
    </table>
    <h3 style="text-align: center;">Video Penjelasan</h3>

    <div class="video-embed">
      <div class="video-embed-header">
        <span class="video-embed-dot"></span>
        <span class="video-embed-title">HTML Dasar: List</span>
      </div>
      <div class="video-embed-frame">
        <iframe src="https://www.youtube.com/embed/gLHEoeupIZs" title="HTML Dasar: List" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </div>
  `,

  "HTML Forms": `
    <h3>Apa Itu Form?</h3>
    <p><em>Form</em> dipakai untuk menerima input dari pengguna, misalnya untuk login atau pendaftaran.</p>

    ${kode(`<form action="/daftar" method="post">
  <label for="nama">Nama:</label>
  <input type="text" id="nama" name="nama">

  <label for="email">Email:</label>
  <input type="email" id="email" name="email" required>

  <button type="submit">Daftar</button>
</form>`)}
    <p><code>action</code> adalah tujuan pengiriman data, sedangkan <code>method</code> adalah cara pengirimannya. Data hanya terkirim jika input memiliki attribute <code>name</code>.</p>
    <h3>Jenis Input</h3>

    ${kode(`<input type="password" name="sandi">
<input type="number" name="umur">
<input type="date" name="tanggal">

<input type="radio" name="gender" value="L"> Laki-laki
<input type="radio" name="gender" value="P"> Perempuan

<input type="checkbox" name="hobi" value="membaca"> Membaca`)}
    <h3>Textarea dan Select</h3>

    ${kode(`<textarea name="pesan" rows="4" cols="30"></textarea>

<select name="kota">
  <option value="jakarta">Jakarta</option>
  <option value="bandung">Bandung</option>
</select>`)}

    <table>
      <tr><th>Element</th><th>Fungsi</th></tr>
      <tr><td><code>&lt;form&gt;</code></td><td>Pembungkus form</td></tr>
      <tr><td><code>&lt;label&gt;</code></td><td>Keterangan input</td></tr>
      <tr><td><code>&lt;input&gt;</code></td><td>Kolom isian</td></tr>
      <tr><td><code>&lt;textarea&gt;</code></td><td>Isian teks panjang</td></tr>
      <tr><td><code>&lt;select&gt;</code></td><td>Pilihan dropdown</td></tr>
      <tr><td><code>&lt;button&gt;</code></td><td>Tombol kirim</td></tr>
    </table>
    <h3>GET dan POST</h3>
    <p><code>get</code> menampilkan data di URL, cocok untuk pencarian. <code>post</code> tidak menampilkannya di URL, sehingga lebih cocok untuk data pribadi (tetap gunakan HTTPS).</p>
    <h3 style="text-align: center;">Video Penjelasan</h3>

    <div class="video-embed">
      <div class="video-embed-header">
        <span class="video-embed-dot"></span>
        <span class="video-embed-title">Membuat Input Form HTML dan Tipe Input</span>
      </div>
      <div class="video-embed-frame">
        <iframe src="https://www.youtube.com/embed/snY06Cfma6g" title="Membuat Input Form HTML dan Tipe Input" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </div>
  `,

  "Penutup": `
    <p>Terima kasih sudah membaca dan mengikuti materi ini sampai selesai.</p>
    <p>Sebagai penulis materi, saya sangat menghargai waktu dan usaha kamu untuk belajar. Semoga materi ini membantu kamu memahami dasar-dasar HTML dengan lebih percaya diri, dan menjadi langkah awal yang baik untuk perjalanan belajarmu selanjutnya.</p>
    <p>Jangan berhenti di sini ya, terus coba, terus praktik, dan jangan takut salah. Selamat melanjutkan belajar!</p>
  `,
};
