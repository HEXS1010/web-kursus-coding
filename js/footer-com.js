class FooterCom extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <footer class="site-footer">
        <div class="footer-isi">
          <div class="footer-brand">
            <a href="#" class="footer-logo">
              <img src="assets/img/Logo/Logo-V6.png" alt="" />
              <span>NextCode</span>
            </a>
            <p>
              Platform belajar coding untuk pemula, dari dasar sampai siap
              bersaing di dunia kerja.
            </p>
          </div>

          <div class="footer-menu">
            <nav class="footer-col" aria-label="Belajar">
              <h4>Belajar</h4>
              <ul>
                <li><a href="#">Katalog</a></li>
                <li><a href="#">Ebook</a></li>
                <li><a href="#">Berlangganan</a></li>
              </ul>
            </nav>
            <nav class="footer-col" aria-label="Program">
              <h4>Program</h4>
              <ul>
                <li><a href="#">Beasiswa</a></li>
                <li><a href="#">Event</a></li>
                <li><a href="#">Komunitas</a></li>
              </ul>
            </nav>
            <nav class="footer-col" aria-label="NextCode">
              <h4>NextCode</h4>
              <ul>
                <li><a href="#">About</a></li>
                <li><a href="#">FAQ</a></li>
                <li><a href="#">Hubungi kami</a></li>
              </ul>
            </nav>
          </div>
        </div>

        <p class="footer-copy">Copyright RopHex 2026</p>
      </footer>
    `;
  }
}

customElements.define("footer-com", FooterCom);
