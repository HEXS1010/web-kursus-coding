class Navbar extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="announcement-bar">
        <p>Jangan Sampai ketinggalan promo 11.11 di web kursus</p>
        <button class="announ-button">join NextPlus</button>
      </div>

      <nav class="navbar">
        <a href="index.html" class="nav-logo" aria-label="Beranda NextCode">
          <img src="assets/img/Logo/Logo-V6.png" alt="gambar logo" />
        </a>
        <div class="nav-menu" id="navMenu">
          <ul class="nav-menu-list">
            <li class="dropdown">
              <a href="#" class="dropdown-toggle">
                Katalog <i class="arrow"></i>
              </a>

              <div class="katalog-panel">
                <nav class="katalog-menu" aria-label="Menu katalog">
                  <button
                    class="katalog-menu-item is-active"
                    data-menu="bahasa"
                  >
                    <i class="fa-solid fa-code" aria-hidden="true"></i>
                    <span class="katalog-menu-label">Kursus Topik</span>
                    <span class="katalog-segitiga"></span>
                  </button>
                  <button class="katalog-menu-item" data-menu="lengkap">
                    <i
                      class="fa-solid fa-graduation-cap"
                      aria-hidden="true"
                    ></i>
                    <span class="katalog-menu-label">Kursus Lengkap</span>
                    <span class="katalog-segitiga" aria-hidden="true"></span>
                  </button>

                  <button
                    type="button"
                    class="katalog-menu-item"
                    data-menu="sertifikat"
                  >
                    <i class="fa-solid fa-certificate" aria-hidden="true"></i>
                    <span class="katalog-menu-label">Sertifikasi</span>
                    <span class="katalog-segitiga" aria-hidden="true"></span>
                  </button>
                </nav>

                <div class="katalog-content" id="katalogContent"></div>
              </div>
            </li>

            <li class="dropdown">
              <a href="#" class="dropdown-toggle">
                Produk <i class="arrow"></i>
              </a>

              <ul class="dropdown-menu">
                <li><a href="#">Produk A</a></li>
                <li><a href="#">Produk B</a></li>
                <li><a href="#">Produk C</a></li>
              </ul>
            </li>

            <li><a href="ebook.html">Ebook</a></li>
            <li><a href="lab.html">Lab Gratis</a></li>
            <li><a href="#">Berlangganan</a></li>
            <li><a href="komunitas.html">Komunitas</a></li>
          </ul>

          <div class="nav-button">
            <a href="login.html" class="button-login">Login</a>
            <button class="button-signup">Sign Up</button>
          </div>
        </div>

        <button
          class="hamburger"
          id="hamburger"
          aria-label="Buka menu"
          aria-expanded="false"
          aria-controls="navMenu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>
    `;
  }
}

customElements.define("navbar-com", Navbar);
