const API_URL = 'http://localhost:8080/api';
let USER_PHONE = localStorage.getItem('userPhone') || null;

let state = {
  products: [],
  cart: [],
  categories: [
    { id: 1, name: 'Fruits & Vegetables', icon: 'https://cdn.zeptonow.com/production/cms/category/38047553-95f3-47c6-a1ff-4794e1227d3a.png?tr=f-webp' },
    { id: 2, name: 'Dairy, Bread & Eggs', icon: 'https://cdn.zeptonow.com/production/cms/category/474e6e58-1894-4378-86f1-168cc7266d1a.png?tr=f-webp' },
    { id: 3, name: 'Snacks & Munchies', icon: 'https://cdn.zeptonow.com/production/cms/category/ec7b14c6-2640-4165-b3ae-68c09a249ae0.png?tr=f-webp' },
    { id: 4, name: 'Cold Drinks & Juices', icon: 'https://cdn.zeptonow.com/production/cms/category/d731e4b5-bfd2-47a9-bc46-d2fea365a30f.png?tr=f-webp' },
    { id: 5, name: 'Meat & Seafood', icon: 'https://cdn.zeptonow.com/production/cms/category/1237afd6-40bf-4942-a266-25f23025e86c.png?tr=f-webp' },
    { id: 6, name: 'Cleaning Essentials', icon: 'https://cdn.zeptonow.com/production/cms/category/0937caed-95d8-4e6f-a300-b0d0f57ae4b0.png?tr=f-webp' },
    { id: 7, name: 'Beauty & Grooming', icon: 'https://cdn.zeptonow.com/production/cms/category/f848db71-de7c-45a7-af32-cf08d8ebf4e1.png?tr=f-webp' }
  ],
  mockInventory: [
    { id: 1, name: 'Amul Taaza Milk (1L)', price: 68, stock: 50, category: 'Dairy, Bread & Eggs', img: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/ce70d80f-bb6d-4aea-b1b2-eba9b30bf0ac.png', flash: false },
    { id: 2, name: 'Fresh Banana (6 pcs)', price: 45, stock: 8, category: 'Fruits & Vegetables', img: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400', flash: true },
    { id: 3, name: 'Lay\'s Magic Masala', price: 20, stock: 100, category: 'Snacks & Munchies', img: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/rc-upload-1770983285601-137.png', flash: false },
    { id: 4, name: 'Coca Cola (750ml)', price: 45, stock: 4, category: 'Cold Drinks & Juices', img: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/8eb49987-07df-4853-9dc4-ac823733603f.jpg', flash: false },
    { id: 5, name: 'Britannia Bread', price: 40, stock: 15, category: 'Dairy, Bread & Eggs', img: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/19c57f7d-3960-43b8-9ac2-9cc9eaee229b.png', flash: false },
    { id: 6, name: 'Eggs (Pack of 6)', price: 54, stock: 20, category: 'Dairy, Bread & Eggs', img: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=400', flash: false },
    { id: 7, name: 'Red Onion (1kg)', price: 35, stock: 3, category: 'Fruits & Vegetables', img: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400', flash: true },
    { id: 8, name: 'Nescafe Coffee', price: 175, stock: 25, category: 'Cold Drinks & Juices', img: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/e9e189ea-fc9c-4b13-af7f-5563589f8daf.png', flash: false },
    { id: 10, name: 'Alphonso Mango (2pc)', price: 299, stock: 5, category: 'Fruits & Vegetables', img: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/91151f42-b481-402d-b087-b5047a677355.png', flash: true },
    { id: 11, name: 'Maggi Noodles (Pack 4)', price: 96, stock: 60, category: 'Snacks & Munchies', img: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/rc-upload-1771303047485-90.png', flash: false },
    { id: 12, name: 'Oreo Biscuits', price: 10, stock: 150, category: 'Snacks & Munchies', img: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/011e0390-0968-468c-ad19-6cfbfefb0e2a.png', flash: false },
    { id: 13, name: 'Dettol Handwash', price: 99, stock: 30, category: 'Cleaning Essentials', img: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/91a901bc-f7a4-4d27-a239-29cd63866ba6.png', flash: false },
    { id: 14, name: 'Surf Excel Matic', price: 220, stock: 9, category: 'Cleaning Essentials', img: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/6bd1fb7f-39d5-40e6-990e-960a9b8dd249.png', flash: false },
    { id: 15, name: 'Potato (1kg)', price: 30, stock: 40, category: 'Fruits & Vegetables', img: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/097061a9-9b7e-4d7e-88d1-4e3f58fc51e0.jpg', flash: false },
    { id: 16, name: 'Tomato (500g)', price: 20, stock: 15, category: 'Fruits & Vegetables', img: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/391d8efc-39db-4361-a0fd-ccd4b5ae6729.jpg', flash: false },
    { id: 17, name: 'Chicken Breast (500g)', price: 240, stock: 7, category: 'Meat & Seafood', img: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400', flash: true },
    { id: 18, name: 'Dove Shampoo', price: 180, stock: 22, category: 'Beauty & Grooming', img: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/1ce5dc4b-9114-40e9-9c78-120ef1debc0b.png', flash: false },
    { id: 19, name: 'Colgate MaxFresh', price: 95, stock: 45, category: 'Beauty & Grooming', img: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/rc-upload-1771221584742-16.png', flash: false },
    { id: 20, name: 'Pepsi (2L)', price: 90, stock: 18, category: 'Cold Drinks & Juices', img: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/rc-upload-1770356946958-451.png', flash: false }
  ],
  notifiedIds: new Set(),
  flashSaleEnd: null
};

// --- INITIALIZATION ---

document.addEventListener('DOMContentLoaded', async () => {
  await fetchProducts();
  await fetchFlashSaleSettings();
  if (USER_PHONE) {
    await fetchCart();
    await fetchNotifications();
  }
  renderCategories();
  updateCartBadge();
  checkAuth();
});

async function fetchProducts() {
  try {
    const res = await fetch(`${API_URL}/products`);
    state.products = await res.json();
    renderProducts();
  } catch (err) {
    console.error("Fetch error:", err);
    // Fallback or error UI
  }
}

async function fetchFlashSaleSettings() {
  try {
    const res = await fetch(`${API_URL}/settings/flash_sale_end`);
    if (res.ok) {
      const data = await res.json();
      state.flashSaleEnd = new Date(data.value).getTime();
    }
  } catch (err) {
    console.error("Fetch settings error:", err);
  }
}

// --- NOTIFICATIONS ---
async function fetchNotifications() {
  if (!USER_PHONE) {
    console.log(">> DEBUG: No USER_PHONE set for notifications");
    return;
  }
  try {
    console.log(">> DEBUG: Fetching notifications for:", USER_PHONE);
    const res = await fetch(`${API_URL}/notifications?phone=${USER_PHONE}`);
    const data = await res.json();
    console.log(">> DEBUG: Received notifications:", data);

    // Trigger toasts for new unread notifications
    data.forEach(n => {
      if (!n.read && !state.notifiedIds.has(n.id)) {
        console.log(">> DEBUG: Suggesting toast for:", n.message);
        showToast(n.message);
        state.notifiedIds.add(n.id);
      }
    });

    renderNotifications(data);
  } catch (err) {
    console.error(">> DEBUG: Notification fetch error:", err);
  }
}

function renderNotifications(data) {
  const list = document.getElementById('notification-list');
  const badge = document.getElementById('notification-badge');
  if (!list || !badge) return;
  
  const unreadCount = data.filter(n => !n.read).length;
  if (unreadCount > 0) {
    badge.innerText = unreadCount;
    badge.style.display = 'block';
  } else {
    badge.style.display = 'none';
  }

  if (data.length === 0) {
    list.innerHTML = '<li><span class="dropdown-item-text text-muted small p-3">No new notifications</span></li>';
    return;
  }
  
  list.innerHTML = data.map(n => `
    <li class="border-bottom ${n.read ? 'bg-light' : 'bg-white'}">
      <div class="dropdown-item p-3 ${n.read ? 'text-muted' : ''}" style="white-space: normal;">
        <div class="d-flex justify-content-between align-items-start">
            <span class="small ${n.read ? '' : 'fw-bold'}">${n.message}</span>
            ${!n.read ? `<button class="btn btn-sm btn-link p-0 text-decoration-none ms-2" style="font-size:0.7rem;" onclick="markNotificationRead(${n.id}, event)">Read</button>` : ''}
        </div>
        <div class="text-muted mt-1" style="font-size: 0.6rem;">${new Date(n.createdAt).toLocaleString()}</div>
      </div>
    </li>
  `).join('');
}

async function markNotificationRead(id, e) {
  if (e) e.stopPropagation();
  try {
    const res = await fetch(`${API_URL}/notifications/${id}/read`, { method: 'PATCH' });
    if (res.ok) await fetchNotifications();
  } catch (err) { }
}

setInterval(() => {
  if (USER_PHONE) fetchNotifications();
}, 30000);

// --- RENDERERS ---

function renderCategories() {
  const container = document.getElementById('categories-carousel');
  if (!container) return;
  container.innerHTML = state.categories.map(cat => {
    const isActive = activeCategory === cat.name;
    return `
        <div class="category-item" onclick="filterByCategory('${cat.name}')">
            <div class="category-icon ${isActive ? 'active' : ''}">
                <img src="${cat.icon}" alt="${cat.name}" style="width: 100%; height: 100%; object-fit: contain;">
            </div>
            <div class="small fw-bold text-wrap" style="font-size: 0.65rem; line-height: 1.1; color: ${isActive ? 'var(--zepto-orange)' : 'inherit'};">${cat.name}</div>
        </div>
    `;
  }).join('');
}

function renderProducts(products = state.products, containerId = 'products-container') {
  const container = document.getElementById(containerId);
  const flashContainer = document.getElementById('flash-sales-container');

  if (!container) return;

  let itemsToRender = products;

  // Display flash sales ONLY if we are rendering the full list (not filtered by search or category)
  const isDefaultView = products === state.products && !activeCategory;
  const searchInput = document.getElementById('main-search');
  const isSearchEmpty = !searchInput || searchInput.value.trim() === '';

  if (containerId === 'products-container') {
    const flashWrapper = document.querySelector('.flash-sale-wrapper');
    if (flashWrapper && flashContainer) {
      const showFlash = isDefaultView || (products === state.products && isSearchEmpty);
      const flashItems = state.products.filter(p => p.flash);
      
      renderFlashSales(flashItems, 'flash-sales-container');
      
      // Control entire section visibility
      flashWrapper.style.display = showFlash && flashItems.length > 0 ? 'block' : 'none';
    }
    // If we are in default view, only show non-flash items in the main container
    if (isSearchEmpty && !activeCategory) {
      itemsToRender = products.filter(p => !p.flash);
    }
  }

  const activeCart = getActiveCart();

  container.innerHTML = itemsToRender.map(p => renderProductCard(p, activeCart)).join('');
}

function renderProductCard(p, activeCart) {
    const inCart = activeCart.find(item => item.productId === p.id);
    const isLow = p.stock < 10 && p.stock > 0;
    const isOut = p.stock === 0;

    return `
        <div class="col-4 col-sm-4 col-md-3 col-lg-2 mb-4 d-flex" data-product-id="${p.id}">
            <div class="product-card w-100 d-flex flex-column">
                <div class="product-img-container">
                    ${isLow ? `<div class="badge-low-stock">Limited: ${p.stock} left</div>` : ''}
                    ${p.flash ? `<div class="badge-flash">FLASH</div>` : ''}
                    <div class="product-img-blur" style="background-image: url('${p.img}')"></div>
                    <img src="${p.img}" class="product-img" alt="${p.name}">
                    <div id="action-${p.id}" class="position-absolute bottom-0 end-0 p-2 action-container" style="z-index: 10;">
                        ${isOut ? `<button class="btn btn-sm btn-outline-warning shadow-sm px-3" style="font-size: 0.7rem; border-radius: 10px; background: rgba(255,193,7,0.1); border: 1px solid #ffc107;" onclick="handleNotifyMe(${p.id})">Notify Me</button>` :
        (inCart ? renderQtyCounter(p.id, inCart.qty) : `<button class="btn btn-sm btn-zepto shadow-sm px-3" style="border-radius: 10px; font-size: 0.75rem; height: 32px;" onclick="handleAddToCart(${p.id})">ADD</button>`)}
                    </div>
                </div>
                <div class="p-3 d-flex flex-column flex-grow-1">
                    <h6 class="fw-bold mb-1" style="font-size: 0.85rem; color: var(--zepto-text); line-height: 1.4; height: 2.8em; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;">${p.name}</h6>
                    <p class="text-muted mb-auto" style="font-size: 0.7rem; font-weight: 500; letter-spacing: 0.3px;">${p.category}</p>
                    <div class="d-flex align-items-center mt-2 pt-2 border-top" style="border-color: rgba(255,255,255,0.05) !important;">
                        <div class="d-flex flex-column">
                            <span class="fw-bold" style="font-size: 1.05rem; color: #F8FAFC; line-height: 1;">₹${p.price}</span>
                            <span class="text-muted" style="font-size: 0.7rem; text-decoration: line-through;">₹${Math.round(p.price * 1.2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function updateSingleProductUI(productId) {
    const activeCart = getActiveCart();
    const product = state.products.find(p => p.id === productId);
    if (!product) return;

    const actionContainers = document.querySelectorAll(`#action-${productId}`);
    actionContainers.forEach(container => {
        const inCart = activeCart.find(item => item.productId === productId);
        const isOut = product.stock === 0;

        if (isOut) {
            container.innerHTML = `<button class="btn btn-sm btn-outline-warning shadow-sm px-3" style="font-size: 0.7rem; border-radius: 10px; background: rgba(255,193,7,0.1); border: 1px solid #ffc107;" onclick="handleNotifyMe(${productId})">Notify Me</button>`;
        } else if (inCart) {
            container.innerHTML = renderQtyCounter(productId, inCart.qty);
        } else {
            container.innerHTML = `<button class="btn btn-sm btn-zepto shadow-sm px-3" style="border-radius: 10px; font-size: 0.75rem; height: 32px;" onclick="handleAddToCart(${productId})">ADD</button>`;
        }
    });

    updateCartBadge();
}

function renderFlashSales(products, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const activeCart = getActiveCart();
  container.innerHTML = products.map(p => renderFlashCard(p, activeCart)).join('');
}

function renderFlashCard(p, activeCart) {
    const inCart = activeCart.find(item => item.productId === p.id);
    const isOut = p.stock === 0;

    return `
        <div style="min-width: 220px; scroll-snap-align: start; flex: 0 0 auto; padding: 12px;" data-product-id="${p.id}">
            <div class="flash-card-premium d-flex flex-column">
                <div class="product-img-container" style="height: 140px; background: rgba(255,255,255,0.02);">
                    <div class="flash-badge-pulse">FLASH</div>
                    <div class="product-img-blur" style="background-image: url('${p.img}')"></div>
                    <img src="${p.img}" class="product-img" alt="${p.name}">
                    <div id="action-${p.id}" class="position-absolute bottom-0 end-0 p-2 action-container" style="z-index: 10;">
                        ${isOut ? `<button class="btn btn-sm btn-outline-warning shadow-sm px-3" style="font-size: 0.65rem; border-radius: 10px; background: rgba(255,193,7,0.1); border: 1px solid #ffc107;" onclick="handleNotifyMe(${p.id})">Notify Me</button>` :
        (inCart ? renderQtyCounter(p.id, inCart.qty) : `<button class="btn btn-sm btn-zepto shadow-sm px-3" style="border-radius: 10px; font-size: 0.7rem; height: 30px;" onclick="handleAddToCart(${p.id})">ADD</button>`)}
                    </div>
                </div>
                <div class="p-3 d-flex flex-column flex-grow-1">
                    <h6 class="fw-bold mb-1" style="font-size: 0.8rem; color: var(--zepto-text); line-height: 1.4; height: 2.8em; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;">${p.name}</h6>
                    <div class="mt-auto pt-2">
                        <div class="d-flex align-items-center gap-2 mb-2">
                            <span class="fw-bold" style="font-size: 1rem; color: #D946EF;">₹${p.price}</span>
                            <span class="text-muted" style="font-size: 0.7rem; text-decoration: line-through;">₹${Math.round(p.price * 1.5)}</span>
                        </div>
                        <div class="flash-timer-display" style="width: 100%;" data-end="${state.flashSaleEnd || (Date.now() + 3600000)}">
                            ${state.flashSaleEnd ? 'Loading...' : 'Ends soon'}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Global Flash Timer Update
setInterval(() => {
  let expiredCount = 0;
  document.querySelectorAll('.flash-timer-display').forEach(el => {
    const end = parseInt(el.dataset.end);
    const diff = end - Date.now();
    if (diff <= 0) {
      if (el.innerText !== "EXPIRED") {
        el.innerText = "EXPIRED";
        expiredCount++;
      }
    } else {
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      el.innerText = `Ends in ${h}:${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
    }
  });

  // If any flash item expired, we should refresh the product state
  if (expiredCount > 0) {
    state.products = state.products.map(p => {
        if (p.flash) return { ...p, flash: false };
        return p;
    });
    renderProducts();
  }
}, 1000);


function renderQtyCounter(id, qty) {
  return `
        <div class="qty-counter">
            <button class="qty-btn" onclick="updateQty(${id}, -1)">-</button>
            <div class="qty-val">${qty}</div>
            <button class="qty-btn" onclick="updateQty(${id}, 1)">+</button>
        </div>
    `;
}

// --- LOGIC ---

async function handleAddToCart(productId) {
  if (!USER_PHONE) {
    showOtpModal();
    return;
  }

  // --- Optimistic UI Update ---
  const product = state.products.find(p => p.id === productId);
  if (!product || product.stock <= 0) return;

  // Clone cart for optimistic update
  const originalCart = [...state.cart];
  const existingItem = state.cart.find(item => item.productId === productId);
  
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    // Mock a cart lock object
    state.cart.push({
      id: Date.now(), // Temporary ID
      productId: productId,
      qty: 1,
      lockExpires: new Date(Date.now() + 7 * 60000).toISOString(),
      status: 'active'
    });
  }
  
  // Optimistically decrement stock localy
  product.stock -= 1;
  updateSingleProductUI(productId);

  try {
    const res = await fetch(`${API_URL}/cart/add`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        phone: USER_PHONE,
        productId: productId,
        qty: 1
      })
    });
    const data = await res.json();

    if (res.ok) {
      if (data.type === 'LOCKED') {
        showToast("Stock Reserved! Item held for 7 minutes.");
      }
      // Re-fetch only cart to sync with server IDs and real expiration
      const cartRes = await fetch(`${API_URL}/cart?phone=${USER_PHONE}`);
      state.cart = await cartRes.json();
      updateSingleProductUI(productId);
    } else {
      // Rollback
      state.cart = originalCart;
      product.stock += 1;
      updateSingleProductUI(productId);
      showToast(data.message || "Failed to add to cart");
    }
  } catch (err) {
    // Rollback
    state.cart = originalCart;
    product.stock += 1;
    updateSingleProductUI(productId);
    console.error("Cart error:", err);
    showToast("Server Connection Failed");
  }
}

async function fetchCart() {
  if (!USER_PHONE) return;
  try {
    const res = await fetch(`${API_URL}/cart?phone=${USER_PHONE}`);
    state.cart = await res.json();
    updateCartBadge();
    // Instead of full render, let specific updates handle UI
  } catch (err) {
    console.error("Fetch cart error:", err);
  }
}

async function updateQty(productId, change) {
  const item = state.cart.find(item => item.productId === productId);
  if (!item) return;

  if (change === 1) {
    await handleAddToCart(productId);
  } else {
    // Optimistic UI for Decrement
    const originalCart = JSON.parse(JSON.stringify(state.cart));
    const product = state.products.find(p => p.id === productId);
    
    if (item.qty > 1) {
        item.qty -= 1;
    } else {
        state.cart = state.cart.filter(i => i.productId !== productId);
    }
    
    if (product) product.stock += 1;
    updateSingleProductUI(productId);

    try {
      const res = await fetch(`${API_URL}/cart/${item.id}`, { method: 'DELETE' });
      if (res.ok) {
        // Sync with server state silently
        const cartRes = await fetch(`${API_URL}/cart?phone=${USER_PHONE}`);
        state.cart = await cartRes.json();
        updateSingleProductUI(productId);
      } else {
        state.cart = originalCart;
        if (product) product.stock -= 1;
        updateSingleProductUI(productId);
      }
    } catch (err) {
      state.cart = originalCart;
      if (product) product.stock -= 1;
      updateSingleProductUI(productId);
      console.error("Remove error:", err);
    }
  }
}

function getActiveCart() {
  if (!state.cart) return [];
  const now = new Date().getTime();
  return state.cart.filter(item => {
    // 1. Check time
    if (item.lockExpires) {
      const expires = new Date(item.lockExpires).getTime();
      if (expires <= now) return false;
    }
    // 2. Check if product exists in state (avoid ghost items)
    const p = state.products.find(x => x.id === item.productId);
    if (!p) return false;

    return true;
  });
}

async function completeSignup() {
  const name = document.getElementById('signup-name').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  
  if (!name || !email) {
    showToast('All fields required');
    return;
  }

  try {
    const res = await fetch(`${API_URL}/user/update`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: USER_PHONE, name, email })
    });

    if (res.ok) {
      showToast('Signup Complete!');
      otpModal.hide();
      checkAuth();
      await fetchCart();
      await fetchNotifications();
    }
  } catch (err) {
    showToast('Failed to complete signup');
  }
}

async function autoUpdateProfile(phone, name, email) {
    try {
        const res = await fetch(`${API_URL}/user/update`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ phone, name, email })
        });
        if (res.ok) {
            showToast('Signup successful!');
            otpModal.hide();
            checkAuth();
            await fetchCart();
            await fetchNotifications();
        }
    } catch (err) {
        showToast('Registration failed. Please try again.');
    }
}

function updateCartBadge() {
  const badges = document.querySelectorAll('#cart-badge');
  const activeCart = getActiveCart();
  const count = activeCart.reduce((sum, item) => sum + item.qty, 0);
  badges.forEach(badge => {
    badge.innerText = count;
    badge.style.display = count > 0 ? 'block' : 'none';
  });
}

// Background sync for expiration across all pages
let lastActiveCount = 0;
setInterval(() => {
  const activeCart = getActiveCart();
  const currentCount = activeCart.length;

  // Only re-render if the item count changes (expiration or addition)
  if (currentCount !== lastActiveCount) {
    lastActiveCount = currentCount;
    updateCartBadge();

    // Update homepage counters only if we are on the landing page and state changed
    if (document.getElementById('products-container')) {
      renderProducts(state.products);
    }
  }
}, 1000);

let activeCategory = null;

async function filterByCategory(cat) {
  if (activeCategory === cat) {
    activeCategory = null;
    renderProducts(state.products);
  } else {
    activeCategory = cat;
    const filtered = state.products.filter(p => p.category === cat);
    renderProducts(filtered);
  }
  renderCategories();
}

// --- AUTH & MODALS ---

let otpModal;
let activeAuthType = 'login'; 
let signupData = { name: '', email: '' };

function switchView(viewId) {
  const views = ['otp-view-landing', 'otp-view-login', 'otp-view-signup', 'otp-view-otp'];
  views.forEach(v => {
    const el = document.getElementById(v);
    if (el) el.classList.add('d-none');
  });
  const activeEl = document.getElementById(viewId);
  if (activeEl) activeEl.classList.remove('d-none');
}

function showOtpModal() {
  otpModal = new bootstrap.Modal(document.getElementById('otpModal'));
  switchView('otp-view-landing');
  otpModal.show();
}

function handleChoice(type) {
  activeAuthType = type;
  if (type === 'login') {
    switchView('otp-view-login');
  } else {
    switchView('otp-view-signup');
  }
}

function goBackFromOtp() {
  if (activeAuthType === 'login') {
    switchView('otp-view-login');
  } else {
    switchView('otp-view-signup');
  }
}

async function handleAuthStart(type) {
    activeAuthType = type;
    const phoneId = type === 'login' ? 'login-phone-only' : 'signup-phone';
    const phone = document.getElementById(phoneId).value;
    
    if (phone.length !== 10) {
        showToast('Enter a valid 10-digit number');
        return;
    }

    if (type === 'signup') {
        const name = document.getElementById('signup-name').value.trim();
        const email = document.getElementById('signup-email').value.trim();
        if (!name || !email) {
            showToast('Please fill all fields');
            return;
        }
        signupData = { name, email };
    }

    try {
        const res = await fetch(`${API_URL}/otp/send`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ phone })
        });
        const data = await res.json();
        
        document.getElementById('display-phone').innerText = phone;
        
        // Strict Enforcement
        if (type === 'login' && data.status === 'NEW_USER') {
            showToast('Account not found. Redirecting to Signup...');
            setTimeout(() => {
                document.getElementById('signup-phone').value = phone;
                handleChoice('signup');
            }, 1000);
            return;
        }
        
        if (type === 'signup' && data.status === 'EXISTING_USER') {
            showToast('Account already exists. Redirecting to Login...');
            setTimeout(() => {
                document.getElementById('login-phone-only').value = phone;
                handleChoice('login');
            }, 1000);
            return;
        }

        switchView('otp-view-otp');
    } catch (err) {
        showToast('Connection error. Try again.');
    }
}

async function verifyOtp() {
  const phone = document.getElementById('display-phone').innerText;
  const otpInputs = document.querySelectorAll('.otp-input');
  let otp = "";
  otpInputs.forEach(input => otp += input.value);

  if (otp.length !== 4) {
      showToast('Please enter complete 4-digit OTP');
      return;
  }

  try {
    const payload = { 
        phone: phone, 
        otp: otp, 
        type: activeAuthType 
    };

    if (activeAuthType === 'signup') {
        payload.name = signupData.name;
        payload.email = signupData.email;
    }

    const res = await fetch(`${API_URL}/otp/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    
    if (!res.ok) {
        const error = await res.json();
        showToast(error.message);
        if (res.status === 404) handleChoice('signup');
        if (res.status === 400) handleChoice('login');
        return;
    }

    const data = await res.json();
    USER_PHONE = phone;
    localStorage.setItem('userPhone', phone);
    localStorage.setItem('userRole', data.role || 'USER');
    
    if (data.role === 'ADMIN') {
      showToast('Admin Access Detected! Redirecting...');
      setTimeout(() => location.href = 'admin.html', 1000);
      return;
    }

    otpModal.hide();
    checkAuth();
    await fetchCart();
    await fetchNotifications();
    showToast(activeAuthType === 'signup' ? 'Account Created Successfully!' : 'Login Successful!');
  } catch (err) {
    console.error("Auth error:", err);
    showToast('Verification failed. Try again.');
  }
}

function checkAuth() {
  const profileIcon = document.getElementById('profile-icon');
  if (!profileIcon) return;
  
  const loginText = profileIcon.nextElementSibling;
  const role = localStorage.getItem('userRole');
  
  if (USER_PHONE) {
    profileIcon.src = 'https://img.icons8.com/color/24/000000/checked-user-male.png';
    if (loginText) loginText.innerText = 'Profile';
    // Add logout option on click if logged in
    profileIcon.parentElement.onclick = () => {
        if (confirm('Do you want to logout?')) {
            localStorage.removeItem('userPhone');
            localStorage.removeItem('userRole');
            location.reload();
        }
    };
  }
}

function moveFocus(el, direction) {
  if (direction === 'next' && el.value.length === 1) {
    el.nextElementSibling?.focus();
  } else if (direction === 'prev' && el.value.length === 0) {
    el.previousElementSibling?.focus();
  }
}

// --- UTILS ---

function saveState() {
  localStorage.setItem('smartstock_cart', JSON.stringify(state.cart));
}

function showToast(msg) {
  let toastContainer = document.getElementById('toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.className = 'toast-container position-fixed top-0 end-0 p-3 mt-5'; // Top right, slightly down
    toastContainer.style.zIndex = '1060';
    document.body.appendChild(toastContainer);
  }

  const toastEl = document.createElement('div');
  toastEl.className = 'toast align-items-center border-0';
  toastEl.style.cssText = 'background: rgba(10, 10, 10, 0.95); border: 1px solid rgba(249, 115, 22, 0.3) !important; backdrop-filter: blur(12px); color: #FFFFFF; box-shadow: 0 12px 32px rgba(0, 0, 0, 0.8); border-radius: 12px;';
  toastEl.setAttribute('role', 'alert');
  toastEl.setAttribute('aria-live', 'assertive');
  toastEl.setAttribute('aria-atomic', 'true');
  
  toastEl.innerHTML = `
    <div class="d-flex">
      <div class="toast-body fw-bold" style="font-size: 0.9rem;">
        ${msg}
      </div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
    </div>
  `;
  
  toastContainer.appendChild(toastEl);
  const toast = new bootstrap.Toast(toastEl, { delay: 3000 });
  toast.show();
  
  toastEl.addEventListener('hidden.bs.toast', () => {
    toastEl.remove();
  });
}

// Search Logic
document.getElementById('main-search')?.addEventListener('input', (e) => {
  const term = e.target.value.toLowerCase().trim();
  
  if (!term) {
    activeCategory = null;
    renderCategories();
    renderProducts(state.products);
    return;
  }

  // Auto-clear category when searching
  if (activeCategory) {
    activeCategory = null;
    renderCategories();
  }

  const keywordMap = {
    'chips': 'snacks',
    'munchies': 'snacks',
    'milk': 'dairy',
    'eggs': 'dairy',
    'bread': 'dairy',
    'veggies': 'fruits',
    'drink': 'cold',
    'juice': 'cold',
    'coke': 'cold',
    'pepsi': 'cold'
  };

  const filtered = state.products.filter(p => {
    const nameMatch = p.name.toLowerCase().includes(term);
    const categoryMatch = p.category.toLowerCase().includes(term);
    
    // Smart matching for common keywords
    let smartMatch = false;
    for (const [key, val] of Object.entries(keywordMap)) {
      if (term.includes(key) && p.category.toLowerCase().includes(val)) {
        smartMatch = true;
        break;
      }
    }

    return nameMatch || categoryMatch || smartMatch;
  });
  
  renderProducts(filtered);
});

async function handleNotifyMe(productId) {
  if (!USER_PHONE) {
    alert("Please login to receive stock alerts!");
    return;
  }
  
  try {
    const res = await fetch(`${API_URL}/notifications/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, phone: USER_PHONE })
    });
    
    if (res.ok) {
      alert("We'll alert you as soon as this is back in stock!");
      const btns = document.querySelectorAll(`[onclick="handleNotifyMe(${productId})"]`);
      btns.forEach(btn => {
          btn.innerText = "Subscribed!";
          btn.disabled = true;
          btn.style.opacity = "0.7";
      });
    }
  } catch (err) { alert("Failed to subscribe."); }
}
