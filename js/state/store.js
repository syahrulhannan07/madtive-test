(function (app) {
  app.store = {
    products: [],
    selectedCategory: 'all',
    searchQuery: '',
    expandedCategories: new Set(),
    cart: [],
    activeProduct: null,
    lang: 'id',

    getFilteredProducts() {
      const query = this.searchQuery.trim().toLowerCase();

      return this.products.filter((product) => {
        const matchesCategory =
          this.selectedCategory === 'all' || product.category === this.selectedCategory;
        const matchesQuery =
          !query ||
          product.title.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query);
        return matchesCategory && matchesQuery;
      });
    },

    addToCart(product) {
      const existing = this.cart.find((item) => item.product.id === product.id);
      if (existing) {
        existing.qty += 1;
      } else {
        this.cart.push({ product, qty: 1 });
      }
    },

    clearCart() {
      this.cart = [];
    },

    resetFilters() {
      this.selectedCategory = 'all';
      this.searchQuery = '';
      this.expandedCategories.clear();
    },
  };
})(window.TokopediaApp = window.TokopediaApp || {});
