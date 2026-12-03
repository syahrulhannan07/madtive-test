(function (app) {
  const { API_URL } = app.config;

  app.services = {
    async fetchProducts() {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      return Array.isArray(data) ? data : [];
    },
  };
})(window.TokopediaApp = window.TokopediaApp || {});
