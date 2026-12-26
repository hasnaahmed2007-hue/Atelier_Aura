(function () {
  const CART_KEY = "atelier_aura_cart";

  function getCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  }

  function saveCart(items) {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch (err) {
      // Ignore storage quota errors in restricted browsers
    }
  }

  function updateCartCount() {
    const items = getCart();
    const totalQty = items.reduce((sum, item) => sum + (Number(item.qty) || 1), 0);
    document.querySelectorAll(".cart-count").forEach((el) => {
      el.textContent = String(totalQty);
    });
  }

  function addToCart(product) {
    const items = getCart();
    const existing = items.find((item) => item.id === product.id);
    if (existing) {
      existing.qty = (Number(existing.qty) || 1) + 1;
    } else {
      items.push({
        id: product.id,
        name: product.name,
        price: Number(product.price) || 0,
        qty: 1
      });
    }
    saveCart(items);
    updateCartCount();
  }

  function initCartButtons() {
    document.querySelectorAll("[data-add-cart]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const product = {
          id: btn.dataset.id || btn.dataset.name || "frame",
          name: btn.dataset.name || "Frame",
          price: btn.dataset.price || "0"
        };
        addToCart(product);

        const originalText = btn.textContent;
        btn.textContent = "Added";
        btn.disabled = true;
        setTimeout(() => {
          btn.textContent = originalText;
          btn.disabled = false;
        }, 900);
      });
    });
  }

  function initMobileMenu() {
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector("header nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();
    initCartButtons();
    initMobileMenu();
  });
})();