(function (app) {
  app.components = app.components || {};

  app.components.renderTrustSection = function (container) {
    if (!container) return;

    container.innerHTML = `
      <section class="trust-section mt-5 pt-4 pb-3">
        <div class="row justify-content-center g-4">
          <div class="col-md-4">
            <div class="d-flex align-items-start gap-3 trust-item">
              <img src="assets/icons/transparan.jpg" alt="Transparan" class="trust-icon flex-shrink-0" />
              <div>
                <h3 class="trust-title">Transparan</h3>
                <p class="trust-desc mb-0">
                  Pembayaran Anda baru diteruskan ke penjual setelah barang Anda terima
                </p>
              </div>
            </div>
          </div>
          <div class="col-md-4">
            <div class="d-flex align-items-start gap-3 trust-item">
              <img src="assets/icons/aman.jpg" alt="Aman" class="trust-icon flex-shrink-0" />
              <div>
                <h3 class="trust-title">Aman</h3>
                <p class="trust-desc mb-0">
                  Bandingkan review untuk berbagai online shop terpercaya se-Indonesia
                </p>
              </div>
            </div>
          </div>
          <div class="col-md-4">
            <div class="d-flex align-items-start gap-3 trust-item">
              <img src="assets/icons/fasilitas-escrow.jpg" alt="Fasilitas Escrow Gratis" class="trust-icon flex-shrink-0" />
              <div>
                <h3 class="trust-title">Fasilitas Escrow Gratis</h3>
                <p class="trust-desc mb-0">
                  Fasilitas Escrow (Rekening Bersama) Tokopedia tidak dikenakan biaya tambahan
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  };
})(window.TokopediaApp = window.TokopediaApp || {});
