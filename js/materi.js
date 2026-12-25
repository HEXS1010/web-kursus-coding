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
};
