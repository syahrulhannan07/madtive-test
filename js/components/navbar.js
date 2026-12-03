(function (app) {
  app.components = app.components || {};

  app.components.renderNavbar = function (container) {
    if (!container) return;

    container.innerHTML = `
      <!-- Top Utility Bar -->
      <div class="top-utility-bar d-none d-lg-block">
        <div class="container-xl d-flex justify-content-between align-items-center py-1">
          <a href="#app-download" class="utility-app-link d-flex align-items-center gap-2 text-decoration-none">
            <i class="bi bi-phone"></i>
            <span><strong>Gratis Ongkir + Banyak Promo</strong> belanja di aplikasi <i class="bi bi-chevron-right ms-1"></i></span>
          </a>
          <nav class="d-flex align-items-center gap-4 utility-nav-links">
            <a href="#footer">Tentang Tokopedia</a>
            <a href="#footer">Mulai Berjualan</a>
            <a href="#hero-banner">Promo</a>
            <a href="#footer">Tokopedia Care</a>
          </nav>
        </div>
      </div>

      <!-- Main Sticky Header -->
      <header class="main-header sticky-top bg-white">
        <div class="container-xl py-2">
          <div class="d-flex align-items-center gap-3">
            <a href="#" class="brand-logo text-decoration-none flex-shrink-0" id="brandHomeLink" aria-label="Tokopedia">
              <img src="assets/images/navbar/Tokopedia_Logo.png" alt="Tokopedia" class="brand-logo-img" />
            </a>

            <div class="dropdown d-none d-md-block">
              <button
                class="btn btn-kategori dropdown-toggle"
                type="button"
                id="categoryDropdownBtn"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Kategori
              </button>
              <ul class="dropdown-menu shadow-sm" aria-labelledby="categoryDropdownBtn" id="categoryDropdownMenu">
                <li><button class="dropdown-item active" type="button" data-category="all">Semua Kategori</button></li>
              </ul>
            </div>

            <form class="search-form flex-grow-1" id="searchForm" role="search">
              <div class="search-input-wrap">
                <i class="bi bi-search search-icon"></i>
                <input
                  type="search"
                  class="form-control search-input"
                  id="searchInput"
                  placeholder="Cari di Tokopedia"
                  aria-label="Cari di Tokopedia"
                />
                <button type="button" class="btn-clear-search d-none" id="clearSearchBtn" aria-label="Hapus pencarian">
                  <i class="bi bi-x-circle-fill"></i>
                </button>
              </div>
            </form>

            <button
              type="button"
              class="btn btn-cart position-relative"
              data-bs-toggle="modal"
              data-bs-target="#cartModal"
              aria-label="Keranjang Belanja"
            >
              <img src="assets/icons/cart.png" alt="Keranjang" class="cart-icon" />
              <span class="cart-badge badge rounded-pill bg-danger d-none" id="cartCountBadge">0</span>
            </button>

            <div class="header-divider d-none d-md-block"></div>

            <div class="d-none d-sm-flex align-items-center gap-2 flex-shrink-0">
              <button type="button" class="btn btn-tokped-outline" data-bs-toggle="modal" data-bs-target="#authModal">
                Masuk
              </button>
              <button type="button" class="btn btn-tokped-solid" data-bs-toggle="modal" data-bs-target="#authModal">
                Daftar
              </button>
            </div>
          </div>

          <div class="d-flex justify-content-between align-items-center mt-1 pt-1">
            <div class="d-flex d-md-none align-items-center gap-2">
              <select class="form-select form-select-sm mobile-category-select" id="mobileCategorySelect" aria-label="Pilih Kategori">
                <option value="all">Semua Kategori</option>
              </select>
            </div>
          </div>
        </div>
      </header>
    `;
  };
})(window.TokopediaApp = window.TokopediaApp || {});
