(function () {
  const container = document.getElementById('featured-products');
  if (!container || typeof products === 'undefined') {
    return;
  }

  const featured = products.slice(0, 3);

  featured.forEach(function (product) {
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
    const finalPrice = typeof calculateFinalPrice === 'function'
      ? calculateFinalPrice(product.price, product.discountPercent || 0)
      : product.price;
    price.textContent = typeof formatPrice === 'function'
      ? formatPrice(finalPrice)
      : finalPrice + ' ₽';

    const link = document.createElement('a');
    link.classList.add('button');
    link.href = 'product.html';
    link.textContent = 'Подробнее';

    content.append(title, description, price, link);
    card.append(image, content);
    container.append(card);
  });
})();