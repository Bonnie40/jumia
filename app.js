let cart = loadCart();
let currentCategory = 'all';
let currentSearch = '';
let currentOrderId = null;
let pollTimer = null;

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem('jumia_dropship_cart') || '[]');
    return Array.isArray(saved) ? saved.filter(item =>
      PRODUCTS.some(product => product.id === item.id) &&
      Number.isInteger(item.qty) &&
      item.qty > 0
    ).map(item => {
      const product = PRODUCTS.find(product => product.id === item.id);
      return { ...product, qty: item.qty };
    }) : [];
  } catch (_) {
    return [];
  }
}

function saveCart() {
  localStorage.setItem('jumia_dropship_cart', JSON.stringify(
    cart.map(item => ({ id: item.id, qty: item.qty }))
  ));
}

/* ---------- RENDER ---------- */
function getFiltered() {
  let list = [...PRODUCTS];
  if (currentCategory !== 'all') list = list.filter(p => p.cat === currentCategory);
  if (currentSearch) {
    const q = currentSearch.toLowerCase();
    list = list.filter(p => p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q));
  }
  return list;
}

function renderStars(r) {
  let h = '';
  for (let i = 1; i <= 5; i++) {
    if (r >= i) h += '<i class="fas fa-star"></i>';
    else if (r >= i - .5) h += '<i class="fas fa-star-half-alt"></i>';
    else h += '<i class="far fa-star"></i>';
  }
  return h;
}

function renderProducts() {
  const grid = document.getElementById('productGrid');
  const list = getFiltered();
  document.getElementById('sectionHeading').textContent =
    currentCategory === 'all' ? 'All Products' : currentCategory;

  if (!list.length) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px;color:#9ca3af"><i class="fas fa-search" style="font-size:48px;display:block;margin-bottom:12px;color:#d1d5db"></i>No products found.</div>';
    return;
  }

  grid.innerHTML = list.map(p => {
    const inCart = cart.find(c => c.id === p.id);
    return `
    <div class="product-card">
      <div class="product-img">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        ${p.badge ? `<span class="badge ${p.badge === 'New' ? 'new' : ''}">${p.badge}</span>` : ''}
      </div>
      <div class="product-info">
        <div class="product-title">${p.name}</div>
        <div class="product-price">KSh ${p.price.toLocaleString()} <span class="old">KSh ${p.old.toLocaleString()}</span> <span class="discount">-${Math.round((1 - p.price/p.old)*100)}%</span></div>
        <div class="product-rating">${renderStars(p.rating)}<span>(${p.reviews})</span></div>
        <button class="btn-add ${inCart ? 'added' : ''}" onclick="addToCart(${p.id})">
          <i class="fas ${inCart ? 'fa-check' : 'fa-cart-plus'}"></i> ${inCart ? 'Added' : 'Add to cart'}
        </button>
      </div>
    </div>`;
  }).join('');
}

/* ---------- FILTERS ---------- */
function setCategory(cat, el) {
  currentCategory = cat;
  document.querySelectorAll('.category-list a').forEach(a => a.classList.remove('active'));
  el.classList.add('active');
  renderProducts();
}
function applyFilters() {
  currentSearch = document.getElementById('searchInput').value.trim();
  renderProducts();
}
document.getElementById('searchInput').addEventListener('input', applyFilters);

/* ---------- CART ---------- */
function addToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) existing.qty++;
  else cart.push({ ...p, qty: 1 });
  saveCart();
  updateCartUI();
  renderProducts();
  showToast('Added to cart');
}
function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  saveCart();
  updateCartUI();
  renderProducts();
}
function changeQty(id, d) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += d;
  if (item.qty <= 0) cart = cart.filter(c => c.id !== id);
  saveCart();
  updateCartUI();
  renderProducts();
}
function cartTotal() {
  return cart.reduce((s, c) => s + c.price * c.qty, 0);
}
function updateCartUI() {
  document.getElementById('cartCount').textContent = cart.reduce((s, c) => s + c.qty, 0);
  document.getElementById('cartTotal').textContent = 'KSh ' + cartTotal().toLocaleString();
  const el = document.getElementById('cartItems');
  if (!cart.length) {
    el.innerHTML = '<div class="cart-empty"><i class="fas fa-shopping-cart"></i><p>Your cart is empty</p></div>';
    return;
  }
  el.innerHTML = cart.map(c => `
    <div class="cart-item">
      <img src="${c.img}" alt="${c.name}">
      <div class="cart-item-info">
        <div class="cart-item-title">${c.name}</div>
        <div class="cart-item-price">KSh ${(c.price * c.qty).toLocaleString()}</div>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="changeQty(${c.id},-1)">−</button>
          <span class="qty-val">${c.qty}</span>
          <button class="qty-btn" onclick="changeQty(${c.id},1)">+</button>
          <button class="cart-remove" onclick="removeFromCart(${c.id})">Remove</button>
        </div>
      </div>
    </div>`).join('');
}
function toggleCart() {
  document.getElementById('cartDrawer').classList.toggle('open');
  document.getElementById('cartOverlay').classList.toggle('open');
}

/* ---------- CHECKOUT ---------- */
function openCheckout() {
  if (!cart.length) { showToast('Your cart is empty'); return; }
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
  document.getElementById('checkoutOverlay').classList.add('open');
  document.getElementById('checkoutModal').classList.add('open');

  document.getElementById('orderSummary').innerHTML = cart.map(c =>
    `<div class="row"><span>${c.name.substring(0,32)} × ${c.qty}</span><span>KSh ${(c.price*c.qty).toLocaleString()}</span></div>`
  ).join('');
  document.getElementById('checkoutTotal').textContent = 'KSh ' + cartTotal().toLocaleString();

  document.getElementById('statusBox').className = 'status-box';
  document.getElementById('statusBox').textContent = '';
  document.getElementById('payBtn').disabled = false;
  document.getElementById('payBtn').innerHTML = '<i class="fas fa-lock"></i> Pay Now';
  currentOrderId = null;
  if (pollTimer) clearInterval(pollTimer);
}
function closeCheckout() {
  document.getElementById('checkoutOverlay').classList.remove('open');
  document.getElementById('checkoutModal').classList.remove('open');
  if (pollTimer) clearInterval(pollTimer);
}

function setStatus(type, msg) {
  const box = document.getElementById('statusBox');
  box.className = 'status-box ' + type;
  box.innerHTML = msg;
}

async function payWithMpesa() {
  const phone = document.getElementById('phoneInput').value.trim();
  if (!phone) { setStatus('error', 'Please enter your M-Pesa phone number.'); return; }
  const phoneDigits = phone.replace(/\D/g, '');
  const normalized = phoneDigits.startsWith('0')
    ? '254' + phoneDigits.slice(1)
    : phoneDigits.startsWith('7') || phoneDigits.startsWith('1')
      ? '254' + phoneDigits
      : phoneDigits;
  if (!/^254(7|1)\d{8}$/.test(normalized)) {
    setStatus('error', 'Enter a valid Kenyan M-Pesa number, for example 07XXXXXXXX.');
    return;
  }

  const btn = document.getElementById('payBtn');
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner"></span> Sending STK push...';
  setStatus('info', 'Sending request to your phone. Please check for the M-Pesa prompt and enter your PIN.');

  try {
    const res = await fetch('/api/stkpush', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        phone,
        amount: cartTotal(),
        items: cart.map(c => ({ id: c.id, name: c.name, qty: c.qty, price: c.price }))
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'STK push failed');

    currentOrderId = data.orderId;
    btn.innerHTML = '<span class="spinner"></span> Waiting for PIN...';
    setStatus('info', `STK push sent to <strong>${phone}</strong>. Enter your M-Pesa PIN to complete payment.`);

    // Poll order status every 3s (max ~90s)
    let attempts = 0;
    pollTimer = setInterval(async () => {
      attempts++;
      try {
        const r = await fetch('/api/order/' + data.orderId);
        const order = await r.json();
        if (order.status === 'PAID') {
          clearInterval(pollTimer);
          setStatus('success', `✅ Payment received! Receipt: <strong>${order.mpesaReceipt || 'N/A'}</strong>. Order <strong>${order.orderId}</strong> confirmed.`);
          btn.innerHTML = '<i class="fas fa-check"></i> Paid';
          cart = [];
          saveCart();
          updateCartUI();
          renderProducts();
        } else if (order.status === 'FAILED') {
          clearInterval(pollTimer);
          setStatus('error', `❌ Payment failed: ${order.resultDesc || 'Cancelled by user'}.`);
          btn.disabled = false;
          btn.innerHTML = '<i class="fas fa-lock"></i> Try Again';
        } else if (attempts > 30) {
          clearInterval(pollTimer);
          setStatus('error', '⏱️ Timed out waiting for confirmation. If you paid, check your M-Pesa messages.');
          btn.disabled = false;
          btn.innerHTML = '<i class="fas fa-lock"></i> Retry';
        }
      } catch (e) { /* keep polling */ }
    }, 3000);

  } catch (err) {
    setStatus('error', '❌ ' + err.message);
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-lock"></i> Pay Now';
  }
}

/* ---------- TOAST ---------- */
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

/* ---------- INIT ---------- */
renderProducts();
updateCartUI();