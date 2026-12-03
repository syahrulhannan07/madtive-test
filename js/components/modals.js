(function (app) {
  app.components = app.components || {};

  app.components.renderModals = function (container) {
    if (!container) return;

    container.innerHTML = `
      <!-- Product Detail Modal -->
      <div class="modal fade" id="productModal" tabindex="-1" aria-labelledby="productModalTitle" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered modal-lg">
          <div class="modal-content border-0 shadow">
            <div class="modal-header border-bottom-0 pb-0">
              <span class="badge bg-success-subtle text-success text-capitalize" id="modalCategory"></span>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Tutup"></button>
            </div>
            <div class="modal-body pt-2">
              <div class="row g-4 align-items-center">
                <div class="col-md-5 text-center">
                  <div class="modal-img-wrap p-3 border rounded">
                    <img id="modalImage" src="" alt="" class="img-fluid" />
                  </div>
                </div>
                <div class="col-md-7">
                  <h3 class="h5 fw-bold mb-2" id="productModalTitle"></h3>
                  <div class="d-flex align-items-center gap-2 mb-3 small text-muted">
                    <span class="text-warning"><i class="bi bi-star-fill"></i></span>
                    <span id="modalRating"></span>
                    <span>&bull;</span>
                    <span id="modalSold"></span>
                  </div>
                  <div class="d-flex align-items-baseline gap-2 mb-3">
                    <span class="fs-4 fw-bold text-dark" id="modalPrice"></span>
                    <span class="text-muted text-decoration-line-through small" id="modalOriginalPrice"></span>
                    <span class="badge bg-danger-subtle text-danger" id="modalDiscount"></span>
                  </div>
                  <p class="text-muted small mb-4" id="modalDescription"></p>
                  <div class="d-flex gap-2">
                    <button type="button" class="btn btn-tokped-solid flex-grow-1 py-2" id="modalAddToCartBtn">
                      <i class="bi bi-plus-lg me-1"></i> Keranjang
                    </button>
                    <button type="button" class="btn btn-tokped-outline px-4 py-2" data-bs-dismiss="modal">
                      Tutup
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Cart Modal -->
      <div class="modal fade" id="cartModal" tabindex="-1" aria-labelledby="cartModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content border-0 shadow">
            <div class="modal-header">
              <h5 class="modal-title fw-bold" id="cartModalLabel">Keranjang Belanja</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Tutup"></button>
            </div>
            <div class="modal-body" id="cartModalBody">
              <p class="text-muted text-center my-4">Keranjang masih kosong.</p>
            </div>
            <div class="modal-footer justify-content-between">
              <div>
                <small class="text-muted d-block">Total Harga</small>
                <strong class="fs-6" id="cartTotalText">Rp0</strong>
              </div>
              <button type="button" class="btn btn-tokped-solid" id="clearCartBtn">Kosongkan</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Auth Info Modal -->
      <div class="modal fade" id="authModal" tabindex="-1" aria-labelledby="authModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered modal-sm">
          <div class="modal-content border-0 shadow">
            <div class="modal-header border-0 pb-0">
              <h5 class="modal-title fw-bold" id="authModalLabel">Masuk ke Tokopedia</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Tutup"></button>
            </div>
            <div class="modal-body">
              <form onsubmit="event.preventDefault();">
                <div class="mb-3">
                  <label for="authEmail" class="form-label small fw-semibold">Nomor HP atau Email</label>
                  <input type="text" class="form-control" id="authEmail" placeholder="contoh@email.com" />
                </div>
                <button type="submit" class="btn btn-tokped-solid w-100" data-bs-dismiss="modal">Lanjutkan</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    `;
  };
})(window.TokopediaApp = window.TokopediaApp || {});
