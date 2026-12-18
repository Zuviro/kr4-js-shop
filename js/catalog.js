document.addEventListener('DOMContentLoaded', function () {
  const catalogContainer = document.querySelector('#catalog-products');
  if (!catalogContainer) {
    return;
  }

  const searchInput = document.querySelector('#search');
  const categoryFilter = document.querySelector('#category-filter');
  const sortSelect = document.querySelector('#sort');
  const countElement = document.querySelector('#catalog-count');

  function createProductCard(product) {
    const card = document.createElement('article');
    card.className = 'product-card';
    if (!product.isAvailable) {
      card.classList.add('product-card--unavailable');
    }

    if (product.badge) {
      const badge = document.createElement('span');
      badge.className = 'product-card__badge';
      badge.textContent = product.badge;
      card.append(badge);
    }

    const image = document.createElement('img');
    image.className = 'product-card__image';
    image.src = product.image;
    image.alt = product.title;
    image.width = 640;
    image.height = 480;
    image.loading = 'lazy';

    const content = document.createElement('div');
    content.className = 'product-card__content';

    const title = document.createElement('h3');
    title.className = 'product-card__title';
    title.textContent = product.title;

    const description = document.createElement('p');
    description.className = 'product-card__description';
    description.textContent = product.description;

    const price = document.createElement('p');
    price.className = 'product-card__price';
    price.textContent = product.price + ' ₽';

    const availability = document.createElement('p');
    availability.textContent = product.isAvailable ? 'В наличии' : 'Нет в наличии';
    availability.className = product.isAvailable ? 'available' : 'unavailable';

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'button';
    button.textContent = 'В корзину';
    button.disabled = !product.isAvailable;

    button.addEventListener('click', function () {
      if (window.PumpkinCart) {
        window.PumpkinCart.add(product);
      }
    });

    content.append(title, description, price, availability, button);
    card.append(image, content);
    return card;
  }

  function renderProducts(list) {
    catalogContainer.replaceChildren();

    if (countElement) {
      countElement.textContent = 'Найдено товаров: ' + list.length;
    }

    if (list.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'empty-state';
      empty.textContent = 'Товары не найдены. Измените поиск или фильтр.';
      catalogContainer.append(empty);
      return;
    }

    list.forEach(function (product) {
      catalogContainer.append(createProductCard(product));
    });
  }

  function applyFiltersAndSort() {
    let result = products.slice();

    const searchValue = searchInput ? searchInput.value.trim().toLowerCase() : '';
    if (searchValue) {
      result = result.filter(function (product) {
        return product.title.toLowerCase().includes(searchValue);
      });
    }

    const categoryValue = categoryFilter ? categoryFilter.value : 'all';
    if (categoryValue && categoryValue !== 'all') {
      result = result.filter(function (product) {
        return product.category === categoryValue;
      });
    }

    const sortValue = sortSelect ? sortSelect.value : 'default';
    if (sortValue === 'price-asc') {
      result.sort(function (a, b) {
        return a.price - b.price;
      });
    } else if (sortValue === 'price-desc') {
      result.sort(function (a, b) {
        return b.price - a.price;
      });
    } else if (sortValue === 'title') {
      result.sort(function (a, b) {
        return a.title.localeCompare(b.title, 'ru');
      });
    }

    renderProducts(result);
  }

  if (searchInput) {
    searchInput.addEventListener('input', applyFiltersAndSort);
  }
  if (categoryFilter) {
    categoryFilter.addEventListener('change', applyFiltersAndSort);
  }
  if (sortSelect) {
    sortSelect.addEventListener('change', applyFiltersAndSort);
  }

  applyFiltersAndSort();
});