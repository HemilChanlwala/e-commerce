window.addEventListener('DOMContentLoaded', () => {
  const productCards = document.querySelectorAll('.product-card');
  const productDetailUrl = 'productdetail.html';
  const isHomePage = !!document.querySelector('.hero__inner');
  const isCategoryPage = !!document.querySelector('.category-page');
  const menuButton = document.querySelector('.nav__menu');
  const navLinks = document.querySelector('.nav__links');
  const mobileSearchButton = document.querySelector('.nav__search');
  const searchForm = document.querySelector('.search');

  if (menuButton && navLinks) {
    menuButton.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      searchForm?.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });
  }

  if (mobileSearchButton && searchForm) {
    mobileSearchButton.addEventListener('click', () => {
      const isOpen = searchForm.classList.toggle('is-open');
      navLinks?.classList.remove('is-open');
      mobileSearchButton.setAttribute('aria-expanded', String(isOpen));
    });
  }

  if (isHomePage) {
    productCards.forEach(card => {
      card.style.cursor = 'pointer';
      card.addEventListener('click', () => {
        window.location.href = productDetailUrl;
      });
    });
  }

  if (isCategoryPage) {
    const colorFilterButtons = document.querySelectorAll('.color-dot');
    const sizeFilterButtons = document.querySelectorAll('.size-pill');
    const filterResetButton = document.querySelector('.filter-reset');
    const priceRange = document.querySelector('.price-range input[type="range"]');
    const priceValues = document.querySelector('.price-values');

    const updatePriceDisplay = () => {
      if (!priceRange || !priceValues) return;
      const maxValue = Number(priceRange.value);
      const minValue = Math.max(Number(priceRange.min), maxValue - 120);
      const spans = priceValues.querySelectorAll('span');
      if (spans.length >= 2) {
        spans[0].textContent = `$${minValue}`;
        spans[1].textContent = `$${maxValue}`;
      }
    };

    colorFilterButtons.forEach(button => {
      button.addEventListener('click', () => {
        colorFilterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
      });
    });

    sizeFilterButtons.forEach(button => {
      button.addEventListener('click', () => {
        sizeFilterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
      });
    });

    if (priceRange) {
      priceRange.addEventListener('input', updatePriceDisplay);
      updatePriceDisplay();
    }

    if (filterResetButton) {
      filterResetButton.addEventListener('click', () => {
        colorFilterButtons.forEach(btn => btn.classList.remove('active'));
        if (colorFilterButtons[0]) colorFilterButtons[0].classList.add('active');
        sizeFilterButtons.forEach(btn => btn.classList.remove('active'));
        if (sizeFilterButtons[2]) sizeFilterButtons[2].classList.add('active');
        if (priceRange) {
          priceRange.value = priceRange.max;
          updatePriceDisplay();
        }
      });
    }
  }

  const mainImage = document.querySelector('.product-gallery .main-img');
  const thumbButtons = document.querySelectorAll('.thumbs button');
  const quantityDisplay = document.querySelector('.quantity-counter span');
  const quantityButtons = document.querySelectorAll('.quantity-counter button');
  const sizeButtons = document.querySelectorAll('.size-selector button');
  const colorButtons = document.querySelectorAll('.color-swatches .swatch');
  const cartButton = document.querySelector('.cart-btn');

  let currentQuantity = 1;

  function updateQuantity(delta) {
    currentQuantity = Math.max(1, currentQuantity + delta);
    if (quantityDisplay) {
      quantityDisplay.textContent = currentQuantity;
    }
  }

  if (quantityButtons.length && quantityDisplay) {
    quantityButtons.forEach(button => {
      button.addEventListener('click', () => {
        const delta = button.textContent.trim() === '−' ? -1 : 1;
        updateQuantity(delta);
      });
    });
  }

  if (thumbButtons.length && mainImage) {
    thumbButtons.forEach(button => {
      button.addEventListener('click', () => {
        thumbButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const img = button.querySelector('img');
        if (img) {
          mainImage.src = img.src;
          mainImage.alt = img.alt;
        }
      });
    });
  }

  if (sizeButtons.length) {
    sizeButtons.forEach(button => {
      button.addEventListener('click', () => {
        sizeButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
      });
    });
  }

  if (colorButtons.length) {
    colorButtons.forEach(button => {
      button.addEventListener('click', () => {
        colorButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
      });
    });
  }

  if (cartButton) {
    cartButton.addEventListener('click', () => {
      const selectedSize = document.querySelector('.size-selector button.active')?.textContent || 'Large';
      const selectedColor = document.querySelector('.color-swatches .swatch.active')?.style.background || '#4a473c';
      alert(`Added ${currentQuantity} item(s) to cart.\nSize: ${selectedSize}\nColor: ${selectedColor}`);
    });
  }

  const isCartPage = !!document.querySelector('.cart-page');
  if (isCartPage) {
    const cartItems = document.querySelectorAll('.cart-item');
    const summaryCard = document.querySelector('.summary-card');

    function calculateTotals() {
      let subtotal = 0;
      cartItems.forEach(item => {
        const priceText = item.querySelector('.cart-item__price')?.textContent.replace('$', '') || 0;
        const quantity = Number(item.querySelector('.quantity span')?.textContent) || 1;
        subtotal += Number(priceText) * quantity;
      });

      const discountPercent = 20;
      const discount = subtotal * (discountPercent / 100);
      const deliveryFee = 15;
      const total = subtotal - discount + deliveryFee;

      if (summaryCard) {
        const rows = summaryCard.querySelectorAll('.summary-row:not(.summary-total)');
        if (rows[0]) rows[0].querySelector('strong').textContent = `$${subtotal}`;
        if (rows[1]) rows[1].querySelector('strong').textContent = `-$${Math.round(discount)}`;
        if (rows[2]) rows[2].querySelector('strong').textContent = `$${deliveryFee}`;

        const totalRow = summaryCard.querySelector('.summary-row.summary-total strong');
        if (totalRow) totalRow.textContent = `$${Math.round(total)}`;
      }
    }

    cartItems.forEach(item => {
      const qtyBtns = item.querySelectorAll('.qty-btn');
      const removeBtn = item.querySelector('.cart-item__remove');
      const qtySpan = item.querySelector('.quantity span');

      qtyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const isDecrease = btn.textContent.trim() === '−';
          let qty = Number(qtySpan.textContent);
          qty = isDecrease ? Math.max(1, qty - 1) : qty + 1;
          qtySpan.textContent = qty;
          calculateTotals();
        });
      });

      removeBtn.addEventListener('click', () => {
        item.style.opacity = '0';
        setTimeout(() => {
          item.remove();
          calculateTotals();
          if (document.querySelectorAll('.cart-item').length === 0) {
            document.querySelector('.cart-items').innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--muted);">Your cart is empty</p>';
          }
        }, 300);
      });
    });

    const applyPromoBtn = document.querySelector('.promo-field button');
    if (applyPromoBtn) {
      applyPromoBtn.addEventListener('click', () => {
        const promoInput = document.querySelector('.promo-field input');
        const code = promoInput?.value.trim();
        if (code) {
          alert(`Promo code "${code}" applied!`);
          promoInput.value = '';
        } else {
          alert('Please enter a promo code');
        }
      });
    }

    calculateTotals();
  }
});
