document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.primary-navigation');

  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
      navigation.classList.toggle('is-open', !isOpen);
    });

    navigation.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation');
        navigation.classList.remove('is-open');
      }
    });
  }

  const filterButtons = document.querySelectorAll('.filter-button');
  const productCards = document.querySelectorAll('.product-card');
  const emptyMessage = document.querySelector('.filter-empty');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      let visibleCount = 0;

      filterButtons.forEach((item) => {
        const isSelected = item === button;
        item.classList.toggle('is-selected', isSelected);
        item.setAttribute('aria-pressed', String(isSelected));
      });

      productCards.forEach((card) => {
        const isVisible = filter === 'all' || card.dataset.category === filter;
        card.hidden = !isVisible;
        if (isVisible) visibleCount += 1;
      });

      if (emptyMessage) emptyMessage.hidden = visibleCount > 0;
    });
  });

  const form = document.querySelector('#contact-form');
  if (form) {
    const feedback = document.querySelector('#form-feedback');
    const requiredFields = [form.elements.namedItem('name'), form.elements.namedItem('email'), form.elements.namedItem('message')];

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      let firstInvalidField = null;

      requiredFields.forEach((field) => {
        const valid = field.checkValidity();
        field.setAttribute('aria-invalid', String(!valid));
        if (!valid && !firstInvalidField) firstInvalidField = field;
      });

      if (firstInvalidField) {
        feedback.textContent = 'Please check the required fields and try again.';
        feedback.className = 'form-feedback is-error';
        firstInvalidField.focus();
        return;
      }

      const data = new FormData(form);
      const subject = `Kɔra Beadworks enquiry${data.get('product') ? ` — ${data.get('product')}` : ''}`;
      const body = [
        `Name: ${data.get('name')}`,
        `Email: ${data.get('email')}`,
        `Product: ${data.get('product') || 'Not specified'}`,
        '',
        String(data.get('message')),
      ].join('\n');

      feedback.textContent = 'Your email app is opening with your enquiry. Review it there and press send.';
      feedback.className = 'form-feedback is-success';
      window.location.href = `mailto:hello@korabeadworks.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });

    requiredFields.forEach((field) => {
      field.addEventListener('input', () => {
        if (field.checkValidity()) field.setAttribute('aria-invalid', 'false');
      });
    });

    const selectedProduct = new URLSearchParams(window.location.search).get('product');
    const productSelect = form.elements.namedItem('product');
    const matchingOption = [...productSelect.options].find((option) => option.value.toLowerCase() === selectedProduct);
    if (matchingOption) productSelect.value = matchingOption.value;
  }
});
