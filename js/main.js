function formatPrice(price) {
  return price.toLocaleString('ru-RU') + ' ₽';
}

function calculateDiscount(price, discountPercent) {
  return price * discountPercent / 100;
}

function calculateFinalPrice(price, discountPercent) {
  const discountValue = calculateDiscount(price, discountPercent);
  return price - discountValue;
}

function getProductStatus(product) {
  if (product.isAvailable) {
    return 'В наличии';
  }
  return 'Нет в наличии';
}

function createProductSummary(product) {
  const finalPrice = calculateFinalPrice(product.price, product.discountPercent || 0);
  const status = getProductStatus(product);
  return product.title + ': ' + formatPrice(finalPrice) + '. Статус: ' + status + '.';
}

function getProductTitles(products) {
  return products.map(function (product) {
    return product.title;
  });
}

function getAvailableProducts(products) {
  return products.filter(function (product) {
    return product.isAvailable;
  });
}

function searchProducts(products, query) {
  const normalizedQuery = query.trim().toLowerCase();

  if (normalizedQuery === '') {
    return products;
  }

  return products.filter(function (product) {
    return product.title.toLowerCase().includes(normalizedQuery);
  });
}

function filterProductsByCategory(products, category) {
  if (category === 'all') {
    return products;
  }

  return products.filter(function (product) {
    return product.category === category;
  });
}

function sortProductsByPrice(products, direction) {
  const productsCopy = products.slice();

  if (direction === 'desc') {
    return productsCopy.sort(function (a, b) {
      return b.price - a.price;
    });
  }

  return productsCopy.sort(function (a, b) {
    return a.price - b.price;
  });
}

function findProductById(products, id) {
  return products.find(function (product) {
    return product.id === id;
  });
}

function calculateTotalPrice(products) {
  return products.reduce(function (sum, product) {
    return sum + product.price;
  }, 0);
}

function countAvailableProducts(products) {
  return products.filter(function (product) {
    return product.isAvailable;
  }).length;
}

function calculateAveragePrice(products) {
  if (products.length === 0) {
    return 0;
  }

  return Math.round(calculateTotalPrice(products) / products.length);
}

function getPreparedProducts(products, query, category, sortDirection) {
  let result = products.slice();

  result = searchProducts(result, query);
  result = filterProductsByCategory(result, category);
  result = sortProductsByPrice(result, sortDirection);

  return result;
}

function createProductCard(product) {
  const card = document.createElement('article');
  card.classList.add('product-card');
  if (!product.isAvailable) {
    card.classList.add('product-card--unavailable');
  }

  if (product.badge) {
    const badge = document.createElement('span');
    badge.classList.add('product-card__badge');
    badge.textContent = product.badge;
    card.append(badge);
  }

  const image = document.createElement('img');
  image.classList.add('product-card__image');
  image.src = product.image;
  image.alt = product.title;
  image.width = 640;
  image.height = 480;
  image.loading = 'lazy';

  const content = document.createElement('div');
  content.classList.add('product-card__content');

  const title = document.createElement('h3');
  title.classList.add('product-card__title');
  title.textContent = product.title;

  const description = document.createElement('p');
  description.classList.add('product-card__description');
  description.textContent = product.description;

  const price = document.createElement('p');
  price.classList.add('product-card__price');
  price.textContent = formatPrice(
    calculateFinalPrice(product.price, product.discountPercent || 0)
  );

  const status = document.createElement('p');
  status.classList.add('product-card__status');
  status.textContent = getProductStatus(product);

  const button = document.createElement('button');
  button.classList.add('button');
  button.type = 'button';
  button.textContent = 'В корзину';
  button.dataset.action = 'add-to-cart';
  button.dataset.productId = String(product.id);

  if (!product.isAvailable) {
    button.disabled = true;
    button.textContent = 'Недоступно';
  }

  content.append(title, description, price, status, button);
  card.append(image, content);
  return card;
}

document.addEventListener('DOMContentLoaded', function () {
  const dialog = document.getElementById('order-dialog');
  const closeButton = document.getElementById('close-order-dialog');

  if (dialog) {
    document.querySelectorAll('.js-open-order').forEach(function (button) {
      button.addEventListener('click', function () {
        if (typeof dialog.showModal === 'function') {
          dialog.showModal();
        } else {
          dialog.setAttribute('open', '');
        }
      });
    });

    if (closeButton) {
      closeButton.addEventListener('click', function () {
        dialog.close();
      });
    }

    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  }

  if (typeof products === 'undefined' || products.length === 0) {
    return;
  }

  const product = products[0];

  console.log('Файл main.js подключён');
  console.table(products);
  console.log('Краткое описание первого товара:', createProductSummary(product));
  console.log('Названия товаров:', getProductTitles(products));
  console.log('Общая стоимость:', calculateTotalPrice(products));
  console.log('В наличии:', countAvailableProducts(products));
  console.log('Средняя цена:', calculateAveragePrice(products));

  const messageElement = document.querySelector('.js-message');
  const productOutputElement = document.querySelector('.product-output');

  if (messageElement) {
    messageElement.textContent = 'Массив товаров и функции обработки данных подключены.';
  }

  if (productOutputElement) {
    productOutputElement.textContent = [
      createProductSummary(product),
      'Всего товаров: ' + products.length,
      'Товаров в наличии: ' + countAvailableProducts(products),
      'Средняя цена: ' + formatPrice(calculateAveragePrice(products)),
      'Результатов поиска "гирлянда": ' + searchProducts(products, 'гирлянда').length
    ].join('\n');
  }
});