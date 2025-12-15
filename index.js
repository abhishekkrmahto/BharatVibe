// Mobile nav toggle
const navToggle = document.querySelector(".nav-toggle");
const navList = document.getElementById("nav-list");
navToggle?.addEventListener("click", () => {
  const expanded = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!expanded));
  navList.style.display = expanded ? "" : "block";
});

// Theme toggle (light <-> deep blue)
const themeToggle = document.getElementById("theme-toggle");
themeToggle?.addEventListener("click", () => {
  const dark = document.documentElement.classList.toggle("theme-dark");
  themeToggle.setAttribute("aria-pressed", dark);
  themeToggle.textContent = dark ? "☀️" : "🌙";
});

// Set year
document.getElementById("year").textContent = new Date().getFullYear();

// CART helpers
function getCart() {
  try {
    return JSON.parse(localStorage.getItem("site_cart") || "[]");
  } catch (e) {
    return [];
  }
}
function setCart(c) {
  localStorage.setItem("site_cart", JSON.stringify(c));
  updateCartCount();
}
function updateCartCount() {
  const el = document.getElementById("cart-count");
  if (el) el.textContent = String(getCart().length);
}
updateCartCount();

// Add to cart behavior for both .buy buttons and product pages
document.addEventListener("click", (e) => {
  const b = e.target.closest && e.target.closest(".buy");
  if (!b) return;
  const name = b.dataset.product || "Item";
  const cart = getCart();
  cart.push({ name, added: Date.now() });
  setCart(cart);
  // brief feedback
  // animate a tiny fly-to-cart effect
  b.disabled = true;
  const img = document.createElement("div");
  img.className = "fly";
  document.body.appendChild(img);
  const rect = b.getBoundingClientRect();
  img.style.left = rect.left + "px";
  img.style.top = rect.top + "px";
  setTimeout(() => {
    img.style.transform = `translate(${window.innerWidth - 90 - rect.left}px,${
      -rect.top + 30
    }px) scale(.2)`;
    img.style.opacity = "0";
  }, 10);
  setTimeout(() => {
    img.remove();
    b.disabled = false;
    updateCartCount();
    modal.setAttribute("aria-hidden", "false");
    modalTitle.textContent = `Added — ${name}`;
    modalDesc.textContent = `${name} was added to your cart.`;
  }, 650);
});

// Intersection observer for reveal animations
const reveals = document.querySelectorAll(".reveal");
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("is-visible");
    });
  },
  { threshold: 0.12 }
);
reveals.forEach((r) => io.observe(r));
// Ensure reveals already in the viewport become visible on initial load
revealInit = () => {
  reveals.forEach((r) => {
    const rect = r.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9) r.classList.add("is-visible");
  });
};
if (document.readyState === "complete" || document.readyState === "interactive")
  revealInit();
else window.addEventListener("DOMContentLoaded", revealInit);

// Highlight nav links based on scroll position
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-list a");
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const id = entry.target.id;
      const link = document.querySelector(`.nav-list a[href="#${id}"]`);
      if (entry.isIntersecting) {
        navLinks.forEach((l) => l.classList.remove("active"));
        link?.classList.add("active");
      }
    });
  },
  { threshold: 0.35 }
);
sections.forEach((s) => sectionObserver.observe(s));

// Smooth offset scrolling to account for sticky header
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const href = a.getAttribute("href");
    if (href && href.startsWith("#")) {
      const el = document.querySelector(href);
      if (el) {
        e.preventDefault();
        const top = el.getBoundingClientRect().top + window.scrollY - 64;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  });
});

// Modal and buy buttons
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const buyButtons = document.querySelectorAll(".buy");

const cartDrawer = document.getElementById("cart-drawer");
const drawerList = document.getElementById("drawer-list");
const drawerCount = document.getElementById("drawer-count");
const cartLink = document.querySelector(".cart-link");

function renderDrawer() {
  const cart = getCart();
  if (drawerCount) drawerCount.textContent = String(cart.length);
  if (!drawerList) return;
  if (!cart.length) {
    drawerList.innerHTML = "<p>Your cart is empty.</p>";
    return;
  }
  drawerList.innerHTML =
    "<ul>" +
    cart
      .map(
        (it, i) =>
          `<li class="cart-item">${it.name} <button data-index="${i}" class="remove">Remove</button></li>`
      )
      .join("") +
    "</ul>";
}

cartLink?.addEventListener("click", (e) => {
  e.preventDefault();
  renderDrawer();
  cartDrawer?.setAttribute("aria-hidden", "false");
  document.getElementById("cart-close")?.focus();
});
document
  .getElementById("cart-close")
  ?.addEventListener("click", () =>
    cartDrawer?.setAttribute("aria-hidden", "true")
  );
document.getElementById("drawer-clear")?.addEventListener("click", () => {
  setCart([]);
  renderDrawer();
});
document.getElementById("drawer-checkout")?.addEventListener("click", () => {
  alert("Demo checkout — thank you!");
  setCart([]);
  renderDrawer();
  cartDrawer?.setAttribute("aria-hidden", "true");
});

// Update cart page if open
function refreshCartPage() {
  if (location.pathname.endsWith("cart.html")) {
    const list = document.getElementById("cart-list");
    const actions = document.getElementById("cart-actions");
    const cart = getCart();
    if (!cart.length) {
      list.innerHTML = "<p>Your cart is empty.</p>";
      actions.style.display = "none";
      return;
    }
    actions.style.display = "block";
    list.innerHTML =
      '<ul class="cart-items">' +
      cart
        .map(
          (it, i) =>
            `<li class="cart-item">${it.name} <button data-index="${i}" class="remove">Remove</button></li>`
        )
        .join("") +
      "</ul>";
  }
}

// remove handler on cart page
document.addEventListener("click", (e) => {
  if (e.target && e.target.matches(".remove")) {
    const idx = +e.target.dataset.index;
    const cart = getCart();
    cart.splice(idx, 1);
    setCart(cart);
    refreshCartPage();
    renderDrawer();
  }
  if (e.target && e.target.id === "clear-cart") {
    setCart([]);
    refreshCartPage();
  }
  if (e.target && e.target.id === "checkout") {
    alert("Checkout demo — thank you!");
    setCart([]);
    refreshCartPage();
  }
});

refreshCartPage();
buyButtons.forEach((b) =>
  b.addEventListener("click", (e) => {
    const name = b.dataset.product || "Item";
    // Add to cart as part of flow
    const cart = getCart();
    cart.push({ name, added: Date.now() });
    setCart(cart);
    // Show confirmation modal
    modalTitle.textContent = `Added — ${name}`;
    modalDesc.textContent = `${name} has been added to your cart.`;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    // focus management
    const confirm = document.getElementById("confirm-buy");
    confirm?.focus();
    modal._previouslyFocused = e.currentTarget;
  })
);
document.querySelectorAll(".modal-close, #confirm-buy").forEach((btn) => {
  btn.addEventListener("click", () => {
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    const prev = modal._previouslyFocused;
    prev?.focus();
  });
});

// Tiny accessibility: close modal with Esc
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") modal.setAttribute("aria-hidden", "true");
});
