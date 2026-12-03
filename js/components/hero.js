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
        <div class="hero-banner overflow-hidden">
          <img
            src="assets/images/banner.jpg"
            alt="Yuk, belanja di Tokopedia - Cek barang dari beragam kategori"
            class="hero-banner-img"
          />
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
