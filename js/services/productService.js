(function (app) {
  const { API_URL } = app.config;

  async function fetchJson(url) {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return response.json();
  }

  async function fetchCategories() {
    const data = await fetchJson(`${API_URL}/categories`);
    return Array.isArray(data) ? data : [];
  }

  async function fetchProductsByCategory(category) {
    const data = await fetchJson(`${API_URL}/category/${encodeURIComponent(category)}`);
    return Array.isArray(data) ? data : [];
  }

  async function fetchProducts() {
    const categories = await fetchCategories();

    if (categories.length === 0) {
      const data = await fetchJson(API_URL);
      return Array.isArray(data) ? data : [];
    }

    const categoryProducts = await Promise.all(categories.map(fetchProductsByCategory));
    return categoryProducts.flat();
  }

  app.services = {
    fetchCategories,
    fetchProductsByCategory,
    fetchProducts,
  };
})(window.TokopediaApp = window.TokopediaApp || {});
