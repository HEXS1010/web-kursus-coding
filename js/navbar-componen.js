class Navbar extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
     <div class="announcement-bar">
     div
     
        <p>Jangan Sampai ketinggalan promo 11.11 di web kursus</p>
      </div>

      <nav class="navbar">
        <img src="assets/img/logo.png" alt="gambar logo" />
        <div class="nav-menu" id="navMenu">
          <ul class="nav-menu-list">
            <li>
              <a href="index.html">Beranda <i></i></a>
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
            <li><a href="#">Berlangganan</a></li>
            <li><a href="#">About</a></li>
          </ul>

          <div class="nav-button">
            <button class="button-login">Login</button>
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
