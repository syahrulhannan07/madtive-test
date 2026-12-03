(function (app) {
  app.config = {
    API_URL: 'https://fakestoreapi.com/products',
    USD_TO_IDR: 16000,
    CITIES: [
      'Kota Administrasi Jakarta Utara',
      'Kota Administrasi Jakarta Pusat',
      'Kota Administrasi Jakarta Barat',
      'Kota Administrasi Jakarta Selatan',
      'Kota Depok',
    ],
    CATEGORY_ORDER: ['electronics', "men's clothing", "women's clothing", 'jewelery'],
  };
})(window.TokopediaApp = window.TokopediaApp || {});
