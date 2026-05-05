const body = document.body;
const menuToggle = document.querySelector('[data-menu-toggle]');
const mobileMenu = document.querySelector('[data-mobile-menu]');
const modal = document.querySelector('[data-modal]');
const modalTitle = document.querySelector('[data-modal-title]');
const modalText = document.querySelector('[data-modal-text]');
const cartCount = document.querySelector('[data-cart-count]');
const cartTotal = document.querySelector('[data-cart-total]');
const filterButtons = document.querySelectorAll('[data-filter]');
const products = document.querySelectorAll('[data-category]');

let cartItems = 3;
let total = 168;

const updateCart = () => {
  if (cartCount) cartCount.textContent = String(cartItems);
  if (cartTotal) cartTotal.textContent = `$${total.toFixed(0)}`;
};

updateCart();

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    const open = body.classList.toggle('menu-open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      body.classList.remove('menu-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const page = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('[data-page], .mobile-menu a').forEach((link) => {
  const href = link.getAttribute('data-page') || link.getAttribute('href') || '';
  const linkPage = href.split('#')[0] || 'index.html';
  if (linkPage === page) link.classList.add('is-active');
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll('[data-reveal]').forEach((item) => revealObserver.observe(item));

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter || 'all';
    filterButtons.forEach((item) => item.classList.remove('is-active'));
    button.classList.add('is-active');

    products.forEach((product) => {
      const matches = filter === 'all' || product.dataset.category === filter;
      product.style.display = matches ? '' : 'none';
    });
  });
});

const openModal = (title, text) => {
  if (!modal || !modalTitle || !modalText) return;
  modalTitle.textContent = title;
  modalText.textContent = text;
  modal.classList.add('is-open');
  body.classList.add('modal-open');
};

document.querySelectorAll('[data-add]').forEach((button) => {
  button.addEventListener('click', () => {
    cartItems += 1;
    total += Number(button.getAttribute('data-price') || 42);
    updateCart();
    openModal(
      `${button.getAttribute('data-add')} added`,
      'This portfolio cart is interactive but not connected to payments. A production build would sync inventory, tax, shipping, discounts, and customer accounts.'
    );
  });
});

document.querySelectorAll('[data-demo]').forEach((button) => {
  button.addEventListener('click', (event) => {
    event.preventDefault();
    openModal(
      button.getAttribute('data-demo-title') || 'Portfolio demo',
      button.getAttribute('data-demo-text') || 'This is a portfolio-safe demo. A production version would connect live inventory, checkout, fulfillment, analytics, and email automation.'
    );
  });
});

document.querySelectorAll('form[data-demo-form]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    openModal(
      form.getAttribute('data-demo-title') || 'Checkout paused',
      form.getAttribute('data-demo-text') || 'This checkout is disabled for portfolio safety. A real e-commerce build would process payment, tax, shipping, order records, and confirmation emails.'
    );
  });
});

document.querySelectorAll('[data-modal-close]').forEach((button) => {
  button.addEventListener('click', () => {
    modal.classList.remove('is-open');
    body.classList.remove('modal-open');
  });
});

if (modal) {
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      modal.classList.remove('is-open');
      body.classList.remove('modal-open');
    }
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal) {
    modal.classList.remove('is-open');
    body.classList.remove('modal-open');
  }
});
