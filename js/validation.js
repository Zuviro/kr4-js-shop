document.addEventListener('DOMContentLoaded', function () {
  const orderForm = document.getElementById('order-form');
  const orderMessage = document.getElementById('form-message');

  if (orderForm && orderMessage) {
    orderForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const name = orderForm.elements['name'].value.trim();
      const email = orderForm.elements['email'].value.trim();
      const phone = orderForm.elements['phone'].value.trim();
      const item = orderForm.elements['item'].value;
      const agreement = orderForm.elements['agreement'].checked;

      const errors = [];

      if (name.length < 2) {
        errors.push('Введите имя не короче 2 символов.');
      }

      if (!email) {
        errors.push('Введите e-mail.');
      } else if (!/^\S+@\S+\.\S+$/.test(email)) {
        errors.push('Введите корректный e-mail.');
      }

      if (!phone) {
        errors.push('Введите телефон.');
      } else if (!/^\+7\d{10}$/.test(phone)) {
        errors.push('Телефон должен быть в формате +79000000000.');
      }

      if (!item) {
        errors.push('Выберите товар.');
      }

      if (!agreement) {
        errors.push('Нужно согласие на обработку данных.');
      }

      orderMessage.hidden = false;
      orderMessage.classList.remove('error', 'success');

      if (errors.length > 0) {
        orderMessage.textContent = errors.join(' ');
        orderMessage.classList.add('error');
        return;
      }

      orderMessage.textContent = 'Заявка подготовлена. Мы свяжемся с вами.';
      orderMessage.classList.add('success');
      orderForm.reset();
    });
  }

  const contactForm = document.getElementById('contact-form');
  const contactMessage = document.getElementById('contact-message-status');

  if (contactForm && contactMessage) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const name = contactForm.elements['name'].value.trim();
      const email = contactForm.elements['email'].value.trim();
      const message = contactForm.elements['message'].value.trim();

      const errors = [];

      if (name.length < 2) {
        errors.push('Введите имя не короче 2 символов.');
      }

      if (!email) {
        errors.push('Введите e-mail.');
      } else if (!/^\S+@\S+\.\S+$/.test(email)) {
        errors.push('Введите корректный e-mail.');
      }

      if (!message) {
        errors.push('Введите сообщение.');
      }

      contactMessage.hidden = false;
      contactMessage.classList.remove('error', 'success');

      if (errors.length > 0) {
        contactMessage.textContent = errors.join(' ');
        contactMessage.classList.add('error');
        return;
      }

      contactMessage.textContent = 'Сообщение отправлено.';
      contactMessage.classList.add('success');
      contactForm.reset();
    });
  }
});