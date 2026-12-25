// membuat kotak kode + tombol copy
const kode = (teks) => `
  <div class="code-box">
    <button type="button" class="copy-btn" title="Salin kode">
      <i class="fa-regular fa-copy"></i>
    </button>
    <pre><code>${teks.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</code></pre>
  </div>`;

// nama materi harus sama persis dengan nama di menu
const MATERI = {
  "HTML Attributes": `
    <p><em>Attribute HTML</em> adalah informasi tambahan yang ditulis di dalam tag pembuka. Biasanya terdiri dari nama dan nilai. Contoh:</p>

    ${kode(`<a href="https://example.com">Kunjungi</a>`)}

    <p>Pada contoh di atas, <code>href</code> adalah nama attribute, dan alamat web adalah nilainya.</p>

    <table>
      <tr><th>Attribute</th><th>Penjelasan</th></tr>
      <tr><td>src</td><td>Menentukan sumber gambar atau file</td></tr>
      <tr><td>alt</td><td>Teks pengganti jika gambar gagal tampil</td></tr>
      <tr><td>style</td><td>Mengatur warna, ukuran, dan tampilan elemen</td></tr>
      <tr><td>lang</td><td>Menentukan bahasa halaman</td></tr>
      <tr><td>title</td><td>Informasi tambahan tentang elemen</td></tr>
    </table>
  `,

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
  `,
};
