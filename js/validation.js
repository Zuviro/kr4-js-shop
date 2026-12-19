document.addEventListener('DOMContentLoaded', function () {
  const orderForm = document.getElementById('order-form');

  if (orderForm) {
    const nameInput = orderForm.querySelector('#order-name');
    const emailInput = orderForm.querySelector('#order-email');
    const phoneInput = orderForm.querySelector('#order-phone');

    const nameError = orderForm.querySelector('#order-name-error');
    const emailError = orderForm.querySelector('#order-email-error');
    const phoneError = orderForm.querySelector('#order-phone-error');

    const itemSelect = orderForm.querySelector('#order-item');
    const agreementInput = orderForm.querySelector('#order-agreement');
    const formMessage = orderForm.querySelector('#form-message');

    function showError(input, errorElement, message) {
      if (!errorElement) {
        return;
      }
      errorElement.textContent = message;
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', errorElement.id);
    }

    function clearError(input, errorElement) {
      if (!errorElement) {
        return;
      }
      errorElement.textContent = '';
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
    }

    function validateName() {
      const value = nameInput.value.trim();
      if (value.length < 2) {
        showError(nameInput, nameError, 'Введите имя не короче 2 символов.');
        return false;
      }
      clearError(nameInput, nameError);
      return true;
    }

    function validateEmail() {
      const value = emailInput.value.trim();
      const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!pattern.test(value)) {
        showError(emailInput, emailError, 'Введите корректный e-mail.');
        return false;
      }
      clearError(emailInput, emailError);
      return true;
    }

    function validatePhone() {
      const value = phoneInput.value.trim();
      const pattern = /^[0-9+\-()\s]+$/;
      if (value.length < 6 || !pattern.test(value)) {
        showError(phoneInput, phoneError, 'Введите корректный телефон.');
        return false;
      }
      clearError(phoneInput, phoneError);
      return true;
    }

    orderForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const isNameValid = validateName();
      const isEmailValid = validateEmail();
      const isPhoneValid = validatePhone();

      let isExtraValid = true;
      if (itemSelect && !itemSelect.value) {
        isExtraValid = false;
      }
      if (agreementInput && !agreementInput.checked) {
        isExtraValid = false;
      }

      const isFormValid = isNameValid && isEmailValid && isPhoneValid && isExtraValid;

      if (formMessage) {
        formMessage.hidden = false;
        formMessage.classList.remove('error', 'success');
      }

      if (!isFormValid) {
        if (formMessage) {
          formMessage.textContent = 'Проверьте поля формы.';
          formMessage.classList.add('error');
        }
        return;
      }

      const requestData = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
        item: itemSelect ? itemSelect.value : ''
      };

      console.table(requestData);

      if (formMessage) {
        formMessage.textContent = 'Заявка подготовлена. Данные выведены в консоль.';
        formMessage.classList.add('success');
      }

      orderForm.reset();
      clearError(nameInput, nameError);
      clearError(emailInput, emailError);
      clearError(phoneInput, phoneError);
    });

    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('input', validateEmail);
    phoneInput.addEventListener('input', validatePhone);
  }

  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    const contactMessage = document.getElementById('contact-message-status');

    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const name = contactForm.elements['name'].value.trim();
      const email = contactForm.elements['email'].value.trim();
      const message = contactForm.elements['message'].value.trim();

      const errors = [];
      if (name.length < 2) {
        errors.push('Введите имя не короче 2 символов.');
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push('Введите корректный e-mail.');
      }
      if (!message) {
        errors.push('Введите сообщение.');
      }

      if (!contactMessage) {
        return;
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