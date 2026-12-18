document.addEventListener('DOMContentLoaded', function () {
  const dialog = document.getElementById('order-dialog');
  const closeButton = document.getElementById('close-order-dialog');

  if (!dialog) {
    return;
  }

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
});