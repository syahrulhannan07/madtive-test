(function (app) {
  app.components = app.components || {};

  app.components.renderFooter = function (container) {
    if (!container) return;

    container.innerHTML = `
      <footer class="site-footer bg-white border-top pt-5 pb-4" id="footer">
        <div class="container-xl">
          <div class="row g-4 pb-4">
            <!-- Column 1 -->
            <div class="col-6 col-md-3">
              <h4 class="footer-heading">Tokopedia</h4>
              <ul class="list-unstyled footer-links">
                <li><a href="#">Tentang Tokopedia</a></li>
                <li><a href="#">Hak Kekayaan Intelektual</a></li>
                <li><a href="#">Karir</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Tokopedia Affiliate Program</a></li>
                <li><a href="#">Tokopedia B2B Digital</a></li>
                <li><a href="#">Tokopedia Marketing Solutions</a></li>
                <li><a href="#">Kalkulator Indeks Masa Tubuh</a></li>
                <li><a href="#">Tokopedia Farma</a></li>
                <li><a href="#">Promo Hari Ini</a></li>
                <li><a href="#">Beli Lokal</a></li>
                <li><a href="#">Promo Guncang</a></li>
              </ul>
            </div>

            <!-- Column 2 -->
            <div class="col-6 col-md-3">
              <h4 class="footer-heading">Beli</h4>
              <ul class="list-unstyled footer-links mb-4">
                <li><a href="#">Tagihan &amp; Top Up</a></li>
                <li><a href="#">Tokopedia COD</a></li>
                <li><a href="#">Bebas Ongkir</a></li>
              </ul>

              <h4 class="footer-heading">Jual</h4>
              <ul class="list-unstyled footer-links mb-4">
                <li><a href="#">Pusat Edukasi Seller</a></li>
                <li><a href="#">Daftar Mall</a></li>
              </ul>

              <h4 class="footer-heading">Bantuan dan Panduan</h4>
              <ul class="list-unstyled footer-links mb-0">
                <li><a href="#">Tokopedia Care</a></li>
                <li><a href="#">Syarat dan Ketentuan</a></li>
                <li><a href="#">Kebijakan Privasi</a></li>
              </ul>
            </div>

            <!-- Column 3 -->
            <div class="col-md-3">
              <h4 class="footer-heading">Keamanan &amp; Privasi</h4>
              <div class="d-flex flex-column align-items-start gap-2 mb-4 security-badges-list">
                <a href="https://seal.controlcase.com/index.php?page=showCert&cId=3968489199" class="security-badge-link" aria-label="PCI DSS Compliant">
                  <img
                    src="assets/images/footer/pcidss-compliant.jpg"
                    alt="PCI DSS Compliant Assessed by ControlCase"
                    class="security-badge-img security-badge-pci"
                  />
                </a>
                <a href="https://www.bsigroup.com/en-GB/products-and-services/assessment-and-certification/validation-and-verification/client-directory-profile/PT_TOK-0047786234-000/" class="security-badge-link" aria-label="BSI Information Security Management">
                  <img
                    src="assets/images/footer/bsi-information.png"
                    alt="BSI ISO/IEC 27001 Information Security Management Certified"
                    class="security-badge-img security-badge-bsi"
                  />
                </a>
                <a href="https://www.bsigroup.com/en-GB/products-and-services/assessment-and-certification/validation-and-verification/client-directory-profile/PT_TOK-0047786234-000/" class="security-badge-link" aria-label="BSI Privacy Information Management">
                  <img
                    src="assets/images/footer/bsi-privacy-information.png"
                    alt="BSI ISO/IEC 27701 Privacy Information Management Certified"
                    class="security-badge-img security-badge-bsi"
                  />
                </a>
              </div>

              <h4 class="footer-heading">Ikuti Kami</h4>
              <div class="d-flex align-items-center gap-2 social-links">
                <a href="https://www.facebook.com/tokopedia" class="social-circle fb" aria-label="Facebook"><i class="bi bi-facebook"></i></a>
                <a href="https://www.twitter.com/tokopedia" class="social-circle tw" aria-label="Twitter"><i class="bi bi-twitter"></i></a>
                <a href="https://www.pinterest.com/tokopedia" class="social-circle pin" aria-label="Pinterest"><i class="bi bi-pinterest"></i></a>
                <a href="https://www.instagram.com/tokopedia" class="social-circle ig" aria-label="Instagram"><i class="bi bi-instagram"></i></a>
              </div>
            </div>

            <!-- Column 4 -->
            <div class="col-md-3 app-download-section">
              <h4 class="footer-heading">Nikmatin keuntungan spesial di aplikasi:</h4>
              <ul class="list-unstyled app-perks mb-3">
                <li class="app-perk-item">
                  <div class="app-perk-icon">
                    <img src="assets/icons/diskon.svg" alt="Diskon icon" class="img-fluid" />
                  </div>
                  <span class="app-perk-text">Diskon 70%* hanya di aplikasi</span>
                </li>
                <li class="app-perk-item">
                  <div class="app-perk-icon">
                    <img src="assets/icons/promo.svg" alt="Promo icon" class="img-fluid" />
                  </div>
                  <span class="app-perk-text">Promo khusus aplikasi</span>
                </li>
                <li class="app-perk-item">
                  <div class="app-perk-icon">
                    <img src="assets/icons/ongkir.svg" alt="Ongkir icon" class="img-fluid" />
                  </div>
                  <span class="app-perk-text">Gratis Ongkir tiap hari</span>
                </li>
              </ul>
              <p class="app-download-subtitle">Buka aplikasi dengan scan QR atau klik tombol:</p>
              <div class="app-download-wrapper">
                <div class="app-qr-section">
                  <div class="app-qr-image">
                    <img src="assets/icons/qr.svg" alt="QR Code" class="img-fluid" />
                  </div>
                  <div class="app-store-list">
                    <div class="app-store-item">
                      <a href="https://play.google.com/store/apps/details?id=com.tokopedia.tkpd&hl=en" class="app-store-badge d-block" aria-label="Unduh di Play Store">
                        <img src="assets/icons/playstore.png" alt="Play Store" class="img-fluid" />
                      </a>
                    </div>
                    <div class="app-store-item">
                      <a href="https://apps.apple.com/id/app/tokopedia/id1001394201" class="app-store-badge d-block" aria-label="Unduh di App Store">
                        <img src="assets/icons/appstore.png" alt="App Store" class="img-fluid" />
                      </a>
                    </div>
                    <div class="app-store-item">
                      <a href="https://appgallery.huawei.com/?spm=a2o4j.home.footer_top.18.12d753e0W5cFUF#/app/C100598349" class="app-store-badge d-block" aria-label="Unduh di Huawei AppGallery">
                        <img src="assets/icons/huawei.png" alt="Huawei AppGallery" class="img-fluid" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <a href="#" class="app-cta-link">
                <span class="app-cta-text">Pelajari Selengkapnya</span>
                <div class="app-cta-arrow">
                  <img src="assets/icons/arrow.svg" alt="Arrow" class="img-fluid" />
                </div>
              </a>
            </div>
          </div>

          <div class="footer-bottom border-top pt-3 d-flex flex-wrap justify-content-between align-items-center gap-2">
            <p class="mb-0 text-muted small">&copy; 2009 - 2025, PT. Tokopedia. All Rights Reserved.</p>
            <div class="lang-switcher" role="group" aria-label="Pilih Bahasa">
              <button type="button" class="btn-lang active" data-lang="id">Indonesia</button>
              <button type="button" class="btn-lang" data-lang="en">English</button>
            </div>
          </div>
        </div>
      </footer>
    `;
  };
})(window.TokopediaApp = window.TokopediaApp || {});
