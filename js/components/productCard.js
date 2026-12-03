(function (app) {
  app.components = app.components || {};

  app.components.createProductCard = function (product, onSelect, isGridItem = false) {
    const { CITIES } = app.config;
    const { formatRupiah, getPricingDetails } = app.utils;
    const { currentIdr, originalIdr, discountPercent } = getPricingDetails(product);

    const city = CITIES[product.id % CITIES.length];
    const isOfficial = product.id % 2 === 1;
    const rate = product.rating?.rate ?? 4.8;
    const count = product.rating?.count ?? 100;

    const col = document.createElement('div');
    col.className = isGridItem ? 'col' : 'shelf-card-col';

    const card = document.createElement('article');
    card.className = 'product-card';
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', product.title);

    const imgBox = document.createElement('div');
    imgBox.className = 'product-img-box';

    const img = document.createElement('img');
    img.src = product.image;
    img.alt = product.title;
    img.loading = 'lazy';

    const discountBadge = document.createElement('span');
    discountBadge.className = 'badge-discount';
    discountBadge.textContent = `${discountPercent}%`;

    const promoBadge = document.createElement('span');
    promoBadge.className = 'badge-promo';
    promoBadge.textContent = 'Promo 11.11';

    imgBox.append(img, discountBadge, promoBadge);

    const body = document.createElement('div');
    body.className = 'product-body';

    const title = document.createElement('h3');
    title.className = 'product-title';
    title.textContent = product.title;

    const price = document.createElement('div');
    price.className = 'product-price';
    price.textContent = formatRupiah(currentIdr);

    const originalPrice = document.createElement('div');
    originalPrice.className = 'product-original-price';
    originalPrice.textContent = formatRupiah(originalIdr);

    const meta = document.createElement('div');
    meta.className = 'product-meta';
    const starIcon = document.createElement('i');
    starIcon.className = 'bi bi-star-fill';
    const metaText = document.createElement('span');
    metaText.textContent = `${rate} • ${count}+ terjual`;
    meta.append(starIcon, metaText);

    const store = document.createElement('div');
    store.className = 'product-store';
    const storeIcon = document.createElement('i');
    storeIcon.className = isOfficial
      ? 'bi bi-patch-check-fill store-icon-official'
      : 'bi bi-shield-fill-check store-icon-pm';
    const cityText = document.createElement('span');
    cityText.className = 'text-truncate';
    cityText.textContent = city;
    store.append(storeIcon, cityText);

    body.append(title, price, originalPrice, meta, store);
    card.append(imgBox, body);

    const openDetail = () => onSelect(product);
    card.addEventListener('click', openDetail);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDetail();
      }
    });

    col.appendChild(card);
    return col;
  };

  app.components.buildCategoryShelf = function (category, items, handlers) {
    const { store, utils } = app;
    const section = document.createElement('section');
    section.className = 'product-shelf';

    const isExpanded =
      store.expandedCategories.has(category) ||
      store.selectedCategory !== 'all' ||
      store.searchQuery.trim() !== '';

    const header = document.createElement('div');
    header.className = 'shelf-header';

    const titleGroup = document.createElement('div');
    titleGroup.className = 'd-flex flex-wrap align-items-baseline';

    const h2 = document.createElement('h2');
    h2.className = 'shelf-title';
    h2.textContent = utils.formatCategoryLabel(category);

    const minIdr = Math.min(...items.map((p) => utils.getPricingDetails(p).currentIdr));
    const subtitle = document.createElement('span');
    subtitle.className = 'shelf-subtitle';
    subtitle.textContent =
      store.lang === 'en'
        ? `Starting from ${utils.getShortMinLabel(minIdr)}`
        : `Mulai Dari ${utils.getShortMinLabel(minIdr)}`;

    titleGroup.append(h2, subtitle);

    const seeAllBtn = document.createElement('button');
    seeAllBtn.type = 'button';
    seeAllBtn.className = 'btn-see-all';
    if (store.selectedCategory === 'all' && store.searchQuery.trim() === '') {
      seeAllBtn.textContent = isExpanded
        ? store.lang === 'en'
          ? 'Show Less'
          : 'Tampilkan Ringkas'
        : store.lang === 'en'
        ? 'See All'
        : 'Lihat Semua';
      seeAllBtn.addEventListener('click', () => handlers.onToggleExpand(category));
    } else {
      seeAllBtn.textContent = `${items.length} Produk`;
    }

    header.append(titleGroup, seeAllBtn);
    section.appendChild(header);

    if (isExpanded) {
      const grid = document.createElement('div');
      grid.className = 'row row-cols-2 row-cols-sm-3 row-cols-lg-5 g-3';
      items.forEach((product) => {
        grid.appendChild(app.components.createProductCard(product, handlers.onSelectProduct, true));
      });
      section.appendChild(grid);
      return section;
    }

    const wrapper = document.createElement('div');
    wrapper.className = 'shelf-carousel-wrapper';

    const track = document.createElement('div');
    track.className = 'shelf-track';
    items.forEach((product) => {
      track.appendChild(app.components.createProductCard(product, handlers.onSelectProduct, false));
    });

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'shelf-arrow-btn shelf-arrow-prev';
    prevBtn.setAttribute('aria-label', 'Geser ke kiri');
    prevBtn.innerHTML = '<i class="bi bi-chevron-left"></i>';

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'shelf-arrow-btn shelf-arrow-next';
    nextBtn.setAttribute('aria-label', 'Geser ke kanan');
    nextBtn.innerHTML = '<i class="bi bi-chevron-right"></i>';

    const updateArrows = () => {
      prevBtn.style.display = track.scrollLeft > 12 ? 'flex' : 'none';
      const maxScroll = track.scrollWidth - track.clientWidth;
      nextBtn.style.display = maxScroll > 12 && track.scrollLeft < maxScroll - 12 ? 'flex' : 'none';
    };

    prevBtn.addEventListener('click', () => {
      track.scrollBy({ left: -track.clientWidth * 0.8, behavior: 'smooth' });
    });

    nextBtn.addEventListener('click', () => {
      track.scrollBy({ left: track.clientWidth * 0.8, behavior: 'smooth' });
    });

    track.addEventListener('scroll', updateArrows);
    window.addEventListener('resize', updateArrows);
    requestAnimationFrame(updateArrows);

    wrapper.append(prevBtn, track, nextBtn);
    section.appendChild(wrapper);
    return section;
  };
})(window.TokopediaApp = window.TokopediaApp || {});
