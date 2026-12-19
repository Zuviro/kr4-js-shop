document.addEventListener('DOMContentLoaded', function () {
  const productsContainer = document.querySelector('[data-products-container]');
  if (!productsContainer) {
    console.warn('Контейнер товаров не найден. Проверьте data-products-container.');
    return;
  }

  const searchInput = document.querySelector('#catalog-search');
  const categoryFilter = document.querySelector('#category-filter');
  const sortSelect = document.querySelector('#sort-select');
  const catalogCount = document.querySelector('.catalog-count');
  const catalogEmpty = document.querySelector('.catalog-empty');

  const catalogState = {
    query: '',
    category: 'all',
    sort: 'default'
  };

  function renderProducts(productsToRender) {
    productsContainer.replaceChildren();

    if (catalogCount) {
      catalogCount.textContent = 'Найдено товаров: ' + productsToRender.length;
    }

    if (catalogEmpty) {
      catalogEmpty.hidden = productsToRender.length > 0;
    }

    productsToRender.forEach(function (product) {
      productsContainer.append(createProductCard(product));
    });
  }

  function updateCatalog() {
    let result = products.slice();

    result = searchProducts(result, catalogState.query);
    result = filterProductsByCategory(result, catalogState.category);

    if (catalogState.sort === 'price-asc') {
      result = sortProductsByPrice(result, 'asc');
    } else if (catalogState.sort === 'price-desc') {
      result = sortProductsByPrice(result, 'desc');
    } else if (catalogState.sort === 'title-asc') {
      result = result.slice().sort(function (a, b) {
        return a.title.localeCompare(b.title, 'ru');
      });
    }

    renderProducts(result);
  }

  if (searchInput) {
    searchInput.addEventListener('input', function (event) {
      catalogState.query = event.target.value;
      updateCatalog();
    });
  }

  if (categoryFilter) {
    categoryFilter.addEventListener('change', function (event) {
      catalogState.category = event.target.value;
      updateCatalog();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', function (event) {
      catalogState.sort = event.target.value;
      updateCatalog();
    });
  }

  productsContainer.addEventListener('click', function (event) {
    const button = event.target.closest('[data-action="add-to-cart"]');
    if (!button) {
      return;
    }

    const productId = Number(button.dataset.productId);
    const selectedProduct = products.find(function (product) {
      return product.id === productId;
    });

    if (!selectedProduct) {
      return;
    }

    if (window.PumpkinCart) {
      window.PumpkinCart.add(selectedProduct);
    }
  });

  updateCatalog();
});