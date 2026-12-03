(function (app) {
  const { USD_TO_IDR } = app.config;

  app.utils = {
    formatRupiah(idrAmount) {
      return 'Rp' + Math.round(idrAmount).toLocaleString('id-ID');
    },

    getPricingDetails(product) {
      const currentIdr = Math.round((product.price * USD_TO_IDR) / 100) * 100;
      const discountPercent = 10 + ((product.id * 13) % 55);
      const originalIdr = Math.round(currentIdr / (1 - discountPercent / 100) / 1000) * 1000;

      return { currentIdr, originalIdr, discountPercent };
    },

    formatCategoryLabel(category) {
      return category
        .split(' ')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
    },

    getShortMinLabel(minIdr) {
      if (minIdr >= 1000000) {
        const jt = (minIdr / 1000000).toFixed(1).replace(/\.0$/, '');
        return `${jt}jt`;
      }
      return `${Math.round(minIdr / 1000)}rb`;
    },
  };
})(window.TokopediaApp = window.TokopediaApp || {});
