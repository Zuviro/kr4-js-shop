(function () {
  const STORAGE_KEY = 'pumpkin-cart-v1';
  let cart = loadCart();

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
      // localStorage может быть недоступен
    }
  }

  function add(product) {
    const existing = cart.find(function (item) {
      return item.id === product.id;
    });

    if (existing) {
      existing.qty = (existing.qty || 1) + 1;
    } else {
      cart.push({
        id: product.id,
        title: product.title,
        price: product.price,
        qty: 1
      });
    }

    saveCart();
    renderCart();
  }

  function remove(id) {
    cart = cart.filter(function (item) {
      return item.id !== id;
    });
    saveCart();
    renderCart();
  }

  function getTotal() {
    return cart.reduce(function (sum, item) {
      return sum + item.price * (item.qty || 1);
    }, 0);
  }

  function renderCart() {
    const countElement = document.getElementById('cart-count');
    const listElement = document.getElementById('cart-items');
    const totalElement = document.getElementById('cart-total');

    if (countElement) {
      const count = cart.reduce(function (sum, item) {
        return sum + (item.qty || 1);
      }, 0);
      countElement.textContent = String(count);
    }

    if (!listElement) {
      return;
    }

    listElement.replaceChildren();

    if (cart.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'empty-state';
      empty.textContent = 'Корзина пуста';
      listElement.append(empty);
    } else {
      cart.forEach(function (item) {
        const row = document.createElement('div');
        row.className = 'cart-item';

        const title = document.createElement('span');
        title.textContent = item.title + ' × ' + (item.qty || 1);

        const price = document.createElement('span');
        price.textContent = (item.price * (item.qty || 1)) + ' ₽';

        const removeButton = document.createElement('button');
        removeButton.type = 'button';
        removeButton.className = 'button button--secondary';
        removeButton.textContent = 'Удалить';
        removeButton.addEventListener('click', function () {
          remove(item.id);
        });

        row.append(title, price, removeButton);
        listElement.append(row);
      });
    }

    if (totalElement) {
      totalElement.textContent = 'Итого: ' + getTotal() + ' ₽';
    }
  }

  window.PumpkinCart = {
    add: add,
    remove: remove,
    render: renderCart,
    getItems: function () {
      return cart.slice();
    }
  };

  document.addEventListener('DOMContentLoaded', renderCart);
})();