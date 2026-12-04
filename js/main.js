(function (app) {
  const { config, store, utils, services, components } = app;

  let els = {};
  let productModalInstance = null;

  function mountLayout() {
    components.renderNavbar(document.getElementById('app-navbar'));
    components.renderHero(document.getElementById('app-hero'));
    components.renderTrustSection(document.getElementById('app-trust'));
    components.renderFooter(document.getElementById('app-footer'));
    components.renderModals(document.getElementById('app-modals'));
  }

  function initHeroCarousel() {
    const heroCarousel = document.getElementById('heroCarousel');
    if (!heroCarousel || typeof bootstrap === 'undefined') return;

    const carousel = bootstrap.Carousel.getOrCreateInstance(heroCarousel, {
      interval: 4500,
      ride: 'carousel',
      pause: 'hover',
      touch: true,
    });
    carousel.cycle();
  }

  function cacheElements() {
    els = {
      appNavbar: document.getElementById('app-navbar'),
      productSections: document.getElementById('product-sections'),
      loadingSkeleton: document.getElementById('loadingSkeleton'),
      feedbackState: document.getElementById('feedbackState'),
      categoryDropdownMenu: document.getElementById('categoryDropdownMenu'),
      mobileCategorySelect: document.getElementById('mobileCategorySelect'),
      searchForm: document.getElementById('searchForm'),
      searchInput: document.getElementById('searchInput'),
      clearSearchBtn: document.getElementById('clearSearchBtn'),
      activeFilterBar: document.getElementById('activeFilterBar'),
      filterStatusText: document.getElementById('filterStatusText'),
      resetFilterBtn: document.getElementById('resetFilterBtn'),
      brandHomeLink: document.getElementById('brandHomeLink'),
      scrollTopBtn: document.getElementById('scrollTopBtn'),
      cartCountBadge: document.getElementById('cartCountBadge'),
      cartModalBody: document.getElementById('cartModalBody'),
      cartTotalText: document.getElementById('cartTotalText'),
      clearCartBtn: document.getElementById('clearCartBtn'),
      modalCategory: document.getElementById('modalCategory'),
      modalImage: document.getElementById('modalImage'),
      productModalTitle: document.getElementById('productModalTitle'),
      modalRating: document.getElementById('modalRating'),
      modalSold: document.getElementById('modalSold'),
      modalPrice: document.getElementById('modalPrice'),
      modalOriginalPrice: document.getElementById('modalOriginalPrice'),
      modalDiscount: document.getElementById('modalDiscount'),
      modalDescription: document.getElementById('modalDescription'),
      modalAddToCartBtn: document.getElementById('modalAddToCartBtn'),
    };

    productModalInstance = new bootstrap.Modal(document.getElementById('productModal'));
  }

  function updateFilterBanner(filteredCount) {
    const hasFilter = store.selectedCategory !== 'all' || store.searchQuery.trim() !== '';
    if (!hasFilter) {
      els.activeFilterBar.classList.add('d-none');
      els.activeFilterBar.classList.remove('d-flex');
      return;
    }

    els.activeFilterBar.classList.remove('d-none');
    els.activeFilterBar.classList.add('d-flex');

    const parts = [];
    if (store.selectedCategory !== 'all') {
      parts.push(`Kategori: ${utils.formatCategoryLabel(store.selectedCategory)}`);
    }
    if (store.searchQuery.trim() !== '') {
      parts.push(`Kata kunci: "${store.searchQuery.trim()}"`);
    }
    els.filterStatusText.textContent = `${parts.join(' • ')} (${filteredCount} hasil)`;
  }

  function renderProducts() {
    els.productSections.innerHTML = '';
    els.feedbackState.classList.add('d-none');

    const filtered = store.getFilteredProducts();
    updateFilterBanner(filtered.length);

    if (filtered.length === 0) {
      els.feedbackState.classList.remove('d-none');
      els.feedbackState.innerHTML = `
        <i class="bi bi-search fs-1 text-muted d-block mb-2"></i>
        <h3 class="h6 fw-bold mb-1">Produk tidak ditemukan</h3>
        <p class="text-muted small mb-3">Coba ubah kata kunci pencarian atau pilih kategori lain.</p>
        <button type="button" class="btn btn-tokped-outline" id="emptyResetBtn">Tampilkan Semua Produk</button>
      `;
      document.getElementById('emptyResetBtn').addEventListener('click', resetFilters);
      return;
    }

    const grouped = new Map();
    filtered.forEach((product) => {
      if (!grouped.has(product.category)) {
        grouped.set(product.category, []);
      }
      grouped.get(product.category).push(product);
    });

    const sortedCategories = [...grouped.keys()].sort((a, b) => {
      const idxA = config.CATEGORY_ORDER.indexOf(a);
      const idxB = config.CATEGORY_ORDER.indexOf(b);
      return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
    });

    sortedCategories.forEach((category) => {
      const shelf = components.buildCategoryShelf(category, grouped.get(category), {
        onSelectProduct: openProductModal,
        onToggleExpand: (cat) => {
          if (store.expandedCategories.has(cat)) {
            store.expandedCategories.delete(cat);
          } else {
            store.expandedCategories.add(cat);
          }
          renderProducts();
        },
      });
      els.productSections.appendChild(shelf);
    });
  }

  function populateCategoryControls(products) {
    const categories = [...new Set(products.map((p) => p.category))].sort((a, b) => {
      const idxA = config.CATEGORY_ORDER.indexOf(a);
      const idxB = config.CATEGORY_ORDER.indexOf(b);
      return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
    });

    categories.forEach((category) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dropdown-item';
      btn.dataset.category = category;
      btn.textContent = utils.formatCategoryLabel(category);
      li.appendChild(btn);
      els.categoryDropdownMenu.appendChild(li);

      const opt = document.createElement('option');
      opt.value = category;
      opt.textContent = utils.formatCategoryLabel(category);
      els.mobileCategorySelect.appendChild(opt);
    });

    els.categoryDropdownMenu.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-category]');
      if (!btn) return;
      setCategory(btn.dataset.category);
    });

    els.mobileCategorySelect.addEventListener('change', (e) => {
      setCategory(e.target.value);
    });
  }

  function setCategory(category) {
    store.selectedCategory = category;
    els.mobileCategorySelect.value = category;
    els.categoryDropdownMenu.querySelectorAll('.dropdown-item').forEach((item) => {
      item.classList.toggle('active', item.dataset.category === category);
    });
    renderProducts();
  }

  function resetFilters() {
    store.resetFilters();
    els.searchInput.value = '';
    els.clearSearchBtn.classList.add('d-none');
    els.mobileCategorySelect.value = 'all';
    els.categoryDropdownMenu.querySelectorAll('.dropdown-item').forEach((item) => {
      item.classList.toggle('active', item.dataset.category === 'all');
    });
    renderProducts();
  }

  function openProductModal(product) {
    store.activeProduct = product;
    const { currentIdr, originalIdr, discountPercent } = utils.getPricingDetails(product);

    els.modalCategory.textContent = utils.formatCategoryLabel(product.category);
    els.modalImage.src = product.image;
    els.modalImage.alt = product.title;
    els.productModalTitle.textContent = product.title;
    els.modalRating.textContent = `${product.rating?.rate ?? 4.8}`;
    els.modalSold.textContent = `${product.rating?.count ?? 100}+ terjual`;
    els.modalPrice.textContent = utils.formatRupiah(currentIdr);
    els.modalOriginalPrice.textContent = utils.formatRupiah(originalIdr);
    els.modalDiscount.textContent = `-${discountPercent}%`;
    els.modalDescription.textContent = product.description;

    productModalInstance.show();
  }

  function renderCart() {
    const totalItems = store.cart.reduce((sum, item) => sum + item.qty, 0);
    els.cartCountBadge.textContent = totalItems;
    els.cartCountBadge.classList.toggle('d-none', totalItems === 0);

    if (store.cart.length === 0) {
      els.cartModalBody.innerHTML = '<p class="text-muted text-center my-4">Keranjang masih kosong.</p>';
      els.cartTotalText.textContent = 'Rp0';
      return;
    }

    els.cartModalBody.innerHTML = '';
    let totalIdr = 0;

    store.cart.forEach((item) => {
      const { currentIdr } = utils.getPricingDetails(item.product);
      totalIdr += currentIdr * item.qty;

      const row = document.createElement('div');
      row.className = 'd-flex align-items-center gap-3 py-2 border-bottom';

      const thumb = document.createElement('img');
      thumb.src = item.product.image;
      thumb.alt = item.product.title;
      thumb.style.width = '48px';
      thumb.style.height = '48px';
      thumb.style.objectFit = 'contain';

      const info = document.createElement('div');
      info.className = 'flex-grow-1 min-width-0';
      const name = document.createElement('div');
      name.className = 'small fw-semibold text-truncate';
      name.textContent = item.product.title;
      const sub = document.createElement('div');
      sub.className = 'small text-muted';
      sub.textContent = `${item.qty} x ${utils.formatRupiah(currentIdr)}`;
      info.append(name, sub);

      row.append(thumb, info);
      els.cartModalBody.appendChild(row);
    });

    els.cartTotalText.textContent = utils.formatRupiah(totalIdr);
  }

  async function loadProducts() {
    els.loadingSkeleton.classList.remove('d-none');
    els.feedbackState.classList.add('d-none');

    try {
      store.products = await services.fetchProducts();
      els.loadingSkeleton.classList.add('d-none');
      populateCategoryControls(store.products);
      renderProducts();
    } catch (error) {
      els.loadingSkeleton.classList.add('d-none');
      els.feedbackState.classList.remove('d-none');
      els.feedbackState.innerHTML = `
        <i class="bi bi-wifi-off fs-1 text-danger d-block mb-2"></i>
        <h3 class="h6 fw-bold mb-1">Gagal memuat produk dari API</h3>
        <p class="text-muted small mb-3">Pastikan koneksi internet aktif lalu coba lagi.</p>
        <button type="button" class="btn btn-tokped-solid" id="retryFetchBtn">Coba Lagi</button>
      `;
      document.getElementById('retryFetchBtn').addEventListener('click', loadProducts);
    }
  }

  function bindEvents() {
    els.searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      store.searchQuery = els.searchInput.value;
      renderProducts();
    });

    els.searchInput.addEventListener('input', (e) => {
      store.searchQuery = e.target.value;
      els.clearSearchBtn.classList.toggle('d-none', store.searchQuery === '');
      renderProducts();
    });

    els.clearSearchBtn.addEventListener('click', () => {
      store.searchQuery = '';
      els.searchInput.value = '';
      els.clearSearchBtn.classList.add('d-none');
      renderProducts();
    });

    els.resetFilterBtn.addEventListener('click', resetFilters);

    els.brandHomeLink.addEventListener('click', (e) => {
      e.preventDefault();
      resetFilters();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    els.modalAddToCartBtn.addEventListener('click', () => {
      if (store.activeProduct) {
        store.addToCart(store.activeProduct);
        renderCart();
        productModalInstance.hide();
      }
    });

    els.clearCartBtn.addEventListener('click', () => {
      store.clearCart();
      renderCart();
    });

    window.addEventListener('scroll', () => {
      els.scrollTopBtn.classList.toggle('visible', window.scrollY > 240);
      els.appNavbar.classList.toggle('is-scrolled', window.scrollY > 0);
    });

    els.scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.querySelectorAll('.btn-lang').forEach((btn) => {
      btn.addEventListener('click', () => {
        store.lang = btn.dataset.lang;
        document.querySelectorAll('.btn-lang').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        els.searchInput.placeholder =
          store.lang === 'en' ? 'Search on Tokopedia' : 'Cari di Tokopedia';
        if (store.products.length > 0) {
          renderProducts();
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    mountLayout();
    cacheElements();
    initHeroCarousel();
    bindEvents();
    loadProducts();
  });
})(window.TokopediaApp = window.TokopediaApp || {});
