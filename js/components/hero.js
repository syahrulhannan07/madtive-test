(function (app) {
  app.components = app.components || {};

  app.components.renderHero = function (container) {
    if (!container) return;

    container.innerHTML = `
    <div class="location-bar ms-auto d-flex align-items-center gap-1">
              <i class="bi bi-geo-alt"></i>
              <span>Dikirim ke <strong id="selectedLocation">Jakarta Pusat</strong></span>
              <i class="bi bi-chevron-down small"></i>
            </div>
      <section class="hero-banner-section mt-3" id="hero-banner">
        <div
          id="heroCarousel"
          class="carousel slide hero-banner"
          data-bs-ride="carousel"
          data-bs-interval="4500"
          data-bs-touch="true"
        >
          <div class="carousel-indicators">
            <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Banner 1"></button>
            <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1" aria-label="Banner 2"></button>
            <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2" aria-label="Banner 3"></button>
          </div>
          <div class="carousel-inner">
            <div class="carousel-item active">
              <img
                src="assets/images/banner.jpg"
                alt="Yuk, belanja di Tokopedia - Cek barang dari beragam kategori"
                class="hero-banner-img"
              />
            </div>
            <div class="carousel-item">
              <img
                src="assets/images/banner2.jpg"
                alt="Promo Guncang 12.12 JKT48 - War Traktiran, dapat voucher Rp100 ribu"
                class="hero-banner-img"
              />
            </div>
            <div class="carousel-item">
              <img
                src="assets/images/banner3.jpg"
                alt="Malas belanja ke mal? Coba Official Store, jaminan pasti ori"
                class="hero-banner-img"
              />
            </div>
          </div>
          <button class="carousel-control-prev hero-carousel-arrow" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
            <i class="bi bi-chevron-left" aria-hidden="true"></i>
            <span class="visually-hidden">Banner sebelumnya</span>
          </button>
          <button class="carousel-control-next hero-carousel-arrow" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
            <i class="bi bi-chevron-right" aria-hidden="true"></i>
            <span class="visually-hidden">Banner berikutnya</span>
          </button>
        </div>
      </section>

      <section class="mt-4 mb-3">
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
          <div class="category-highlight-pill">
            <h2 class="pill-title mb-0">Elektronik &amp; Gaya Hidup</h2>
            <p class="pill-subtitle mb-0">Disc up to 50%</p>
          </div>

          <div class="active-filter-bar d-none align-items-center gap-2" id="activeFilterBar">
            <span class="text-muted small" id="filterStatusText"></span>
            <button type="button" class="btn btn-sm btn-outline-success rounded-pill" id="resetFilterBtn">
              Reset Filter
            </button>
          </div>
        </div>
      </section>
    `;
  };
})(window.TokopediaApp = window.TokopediaApp || {});
