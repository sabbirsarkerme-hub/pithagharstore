// পিঠাঘর store app — cart/checkout logic. দাম বদলাতে products.js দেখুন।
// একই পিঠার হাফ কেজি / ১ কেজি এক কার্ডে — variants অপশন থেকে বেছে নিন।
const bn = n => '৳' + Number(n).toLocaleString('en-IN');
let cart = {};
try { cart = JSON.parse(localStorage.getItem('pithaghar_cart') || '{}'); } catch (e) { cart = {}; }
// পুরনো কার্ট (শুধু id) -> নতুন key (id:variantIndex)
Object.keys(cart).forEach(k => {
  if (!k.includes(':')) { cart[k + ':0'] = (cart[k + ':0'] || 0) + cart[k]; delete cart[k]; }
});
let activeCat = 'সব', query = '', sortBy = 'default', current = null, mQty = 1, mVariant = 0;
const cardVariant = {}; // productId -> selected variant index on card

const $ = id => document.getElementById(id);
const minPrice = p => Math.min(...p.variants.map(v => v.price));
const selVariant = p => p.variants[cardVariant[p.id] || 0];
const cats = ['সব', ...new Set(PRODUCTS.flatMap(p => p.categories))];
$('catNav').innerHTML = cats.map(c =>
  `<button data-cat="${c}" class="${c === activeCat ? 'on' : ''}">${c}</button>`).join('');
$('catNav').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  activeCat = b.dataset.cat;
  document.querySelectorAll('#catNav button').forEach(x => x.classList.toggle('on', x === b));
  render();
};
$('search').oninput = e => { query = e.target.value.trim(); render(); };
$('sort').onchange = e => { sortBy = e.target.value; render(); };

function visible() {
  let list = PRODUCTS.filter(p =>
    (activeCat === 'সব' || p.categories.includes(activeCat)) &&
    (!query || p.name.includes(query)));
  if (sortBy === 'low') list = [...list].sort((a, b) => minPrice(a) - minPrice(b));
  if (sortBy === 'high') list = [...list].sort((a, b) => minPrice(b) - minPrice(a));
  if (sortBy === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name, 'bn'));
  return list;
}
function off(v) { return v.oldPrice ? Math.round((1 - v.price / v.oldPrice) * 100) : 0; }
function variantPills(p, selected, onclickFn) {
  if (p.variants.length < 2) return `<p class="vopt-single">${p.variants[0].label}</p>`;
  return `<div class="vopts">${p.variants.map((v, i) =>
    `<button type="button" class="vopt ${i === selected ? 'on' : ''}" onclick="${onclickFn}(${p.id},${i})">${v.label}<br><b>${bn(v.price)}</b></button>`).join('')}</div>`;
}
function setCardVariant(id, i) { cardVariant[id] = i; render(); }

function render() {
  const list = visible();
  $('gridTitle').textContent = activeCat === 'সব' ? 'সব পিঠা' : activeCat;
  $('empty').hidden = list.length > 0;
  $('grid').innerHTML = list.map(p => {
    const v = selVariant(p);
    return `
    <article class="card">
      <div class="imgwrap" onclick="openProduct(${p.id})">
        <img loading="lazy" src="${p.image}" alt="${p.name}">
        ${off(v) ? `<span class="badge">${off(v)}% ছাড়</span>` : ''}
        ${p.freeDelivery ? '<span class="freebadge">ফ্রি ডেলিভারি</span>' : ''}
      </div>
      <div class="card-body">
        <span class="cats">${p.categories.join(' · ')}</span>
        <h3 onclick="openProduct(${p.id})">${p.name}</h3>
        ${variantPills(p, cardVariant[p.id] || 0, 'setCardVariant')}
        <p class="price"><b>${bn(v.price)}</b> ${v.oldPrice ? `<s>${bn(v.oldPrice)}</s>` : ''}</p>
        <button class="btn btn-red" onclick="addToCart(${p.id},${cardVariant[p.id] || 0},1)">অর্ডার করুন</button>
      </div>
    </article>`;
  }).join('');
}

function openProduct(id) {
  current = PRODUCTS.find(p => p.id === id); mQty = 1; mVariant = cardVariant[id] || 0;
  $('mImg').src = current.image; $('mImg').alt = current.name;
  $('mCats').textContent = current.categories.join(' · ');
  $('mName').textContent = current.name;
  $('mFree').hidden = !current.freeDelivery;
  $('mDesc').textContent = current.description || 'নরসিংদীর ঘরোয়া পিঠা।';
  $('mQty').textContent = mQty;
  renderModalVariant();
  $('modal').hidden = false;
}
function renderModalVariant() {
  const v = current.variants[mVariant];
  $('mPrice').textContent = bn(v.price);
  $('mOld').textContent = v.oldPrice ? bn(v.oldPrice) : '';
  $('mOff').textContent = off(v) ? off(v) + '% ছাড়' : '';
  $('mVariants').innerHTML = current.variants.length < 2
    ? `<p class="vopt-single">${v.label}</p>`
    : `<p class="vopt-label">পরিমাণ বেছে নিন:</p><div class="vopts">${current.variants.map((x, i) =>
        `<button type="button" class="vopt ${i === mVariant ? 'on' : ''}" onclick="setModalVariant(${i})">${x.label}<br><b>${bn(x.price)}</b>${x.oldPrice ? ` <s>${bn(x.oldPrice)}</s>` : ''}</button>`).join('')}</div>`;
}
function setModalVariant(i) { mVariant = i; cardVariant[current.id] = i; renderModalVariant(); render(); }
$('mMinus').onclick = () => { mQty = Math.max(1, mQty - 1); $('mQty').textContent = mQty; };
$('mPlus').onclick = () => { mQty++; $('mQty').textContent = mQty; };
$('mAdd').onclick = () => { addToCart(current.id, mVariant, mQty); $('modal').hidden = true; };
$('mBuy').onclick = () => { addToCart(current.id, mVariant, mQty, true); $('modal').hidden = true; openCheckout(); };

function saveCart() { localStorage.setItem('pithaghar_cart', JSON.stringify(cart)); }
function cartList() {
  return Object.entries(cart).map(([key, q]) => {
    const [id, vi] = key.split(':');
    const p = PRODUCTS.find(x => x.id == id);
    const v = p && p.variants[Number(vi) || 0];
    return { key, p, v, q };
  }).filter(x => x.p && x.v && x.q > 0);
}
function subtotal() { return cartList().reduce((s, x) => s + x.v.price * x.q, 0); }
function deliveryFee(area) {
  const list = cartList();
  if (list.length && list.every(x => x.p.freeDelivery)) return 0; // শুধু কম্বো হলে ফ্রি
  return area === 'dhaka' ? 80 : 100;
}
function addToCart(id, variantIndex, q, silent) {
  const key = id + ':' + (variantIndex || 0);
  cart[key] = (cart[key] || 0) + q; saveCart(); renderCart();
  if (!silent) { toast('কার্টে যোগ হয়েছে ✅'); openDrawer(); }
}
function setQty(key, q) { if (q <= 0) delete cart[key]; else cart[key] = q; saveCart(); renderCart(); }

function renderCart() {
  const list = cartList();
  const count = list.reduce((s, x) => s + x.q, 0);
  $('cartCount').textContent = count;
  $('floatTotal').textContent = bn(subtotal());
  $('cartEmpty').hidden = list.length > 0;
  $('cartFoot').hidden = !list.length;
  $('subTotal').textContent = bn(subtotal());
  $('cartItems').innerHTML = list.map(({ key, p, v, q }) => `
    <div class="ci">
      <img src="${p.image}" alt="${p.name}">
      <div><b>${p.name}</b><br><span class="ci-variant">${v.label}</span><br>${bn(v.price)} × ${q} = <b>${bn(v.price * q)}</b><br>
      <button class="rm" onclick="setQty('${key}',0)">সরান</button></div>
      <div class="qty"><button onclick="setQty('${key}',${q - 1})">−</button><span>${q}</span><button onclick="setQty('${key}',${q + 1})">+</button></div>
    </div>`).join('');
}
function openDrawer() { renderCart(); $('drawerWrap').hidden = false; }
$('cartBtn').onclick = openDrawer;
$('floatCart').onclick = openDrawer;
$('toCheckout').onclick = () => { $('drawerWrap').hidden = true; openCheckout(); };

function openCheckout() {
  if (!cartList().length) { toast('কার্ট খালি'); return; }
  $('coItems').innerHTML = cartList().map(({ p, v, q }) =>
    `<p class="row"><span>${p.name} (${v.label}) × ${q}</span><b>${bn(v.price * q)}</b></p>`).join('');
  updateTotals();
  $('checkoutWrap').hidden = false;
}
function area() { return document.querySelector('input[name=area]:checked').value; }
function updateTotals() {
  const sub = subtotal(), del = deliveryFee(area());
  $('coSub').textContent = bn(sub);
  $('coDel').textContent = del === 0 ? 'ফ্রি 🎁' : bn(del);
  $('coTotal').textContent = bn(sub + del);
}
document.querySelectorAll('input[name=area]').forEach(r => r.onchange = updateTotals);

$('coForm').onsubmit = async e => {
  e.preventDefault();
  const pay = document.querySelector('input[name=pay]:checked').value;
  const order = {
    name: $('coName').value.trim(), mobile: $('coMobile').value.trim(),
    address: $('coAddress').value.trim(), area: area(), payment: pay,
    items: cartList().map(({ p, v, q }) => ({ id: p.id, name: p.name, variant: v.label, price: v.price, qty: q, freeDelivery: !!p.freeDelivery }))
  };
  if (!order.name || !/^01[3-9]\d{8}$/.test(order.mobile.replace(/[\s-]/g,'')) || !order.address || !order.items.length) {
    toast('নাম, সঠিক মোবাইল নম্বর ও ঠিকানা দিন'); return;
  }
  const btn = $('coSubmit'); btn.disabled = true; btn.textContent = 'অর্ডার জমা হচ্ছে…';
  try {
    let orderId;
    if (typeof ORDER_ENDPOINT !== 'undefined' && ORDER_ENDPOINT) {
      const res = await fetch(ORDER_ENDPOINT, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(order) });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'অর্ডার জমা হয়নি');
      orderId = data.order_id;
    } else {
      // Static preview: অর্ডার এই ব্রাউজারেই জমা (demo) — live PHP site-এ server-এ যাবে
      const saved = JSON.parse(localStorage.getItem('pithaghar_orders') || '[]');
      orderId = 'DEMO-' + (saved.length + 1);
      saved.push({ order_id: orderId, ...order, total: subtotal() + deliveryFee(area()), date: new Date().toISOString() });
      localStorage.setItem('pithaghar_orders', JSON.stringify(saved));
    }
    cart = {}; saveCart(); renderCart();
    $('coSuccess').hidden = false;
    $('coSuccess').innerHTML = '✅ <b>অর্ডার জমা হয়েছে!</b> অর্ডার নম্বর: <b>' + orderId + '</b><br>আমরা ফোন করে নিশ্চিত করবো। ধন্যবাদ!';
    $('coNote').hidden = true; btn.textContent = 'অর্ডার জমা হয়েছে ✅';
    toast('অর্ডার জমা হয়েছে ✅');
  } catch (err) {
    btn.disabled = false; btn.textContent = 'অর্ডার জমা দিন';
    toast(err.message || 'সমস্যা হয়েছে, আবার চেষ্টা করুন');
  }
};

document.querySelectorAll('[data-close]').forEach(b => b.onclick = () => b.closest('.overlay').hidden = true);
document.querySelectorAll('.overlay').forEach(o => o.addEventListener('click', e => { if (e.target === o) o.hidden = true; }));
let toastT;
function toast(msg) { const t = $('toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, 2200); }

render(); renderCart();

/* বড় বিজ্ঞাপন ব্যানার স্লাইডার */
(function () {
  const slides = [...document.querySelectorAll('#slides .slide')];
  const dotsBox = $('bannerDots');
  if (!slides.length || !dotsBox) return;
  let cur = 0, timer;
  slides.forEach((_, i) => {
    const d = document.createElement('button');
    d.setAttribute('aria-label', 'ব্যানার ' + (i + 1));
    d.onclick = () => { go(i); restart(); };
    dotsBox.appendChild(d);
  });
  const dots = [...dotsBox.children];
  function go(i) {
    cur = (i + slides.length) % slides.length;
    slides.forEach((s, j) => s.classList.toggle('on', j === cur));
    dots.forEach((d, j) => d.classList.toggle('on', j === cur));
  }
  function restart() { clearInterval(timer); timer = setInterval(() => go(cur + 1), 4000); }
  $('bannerPrev').onclick = () => { go(cur - 1); restart(); };
  $('bannerNext').onclick = () => { go(cur + 1); restart(); };
  const box = $('banner');
  box.addEventListener('mouseenter', () => clearInterval(timer));
  box.addEventListener('mouseleave', restart);
  let startX = null;
  box.addEventListener('touchstart', e => startX = e.touches[0].clientX, { passive: true });
  box.addEventListener('touchend', e => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) { go(cur + (dx < 0 ? 1 : -1)); restart(); }
    startX = null;
  }, { passive: true });
  go(0); restart();
})();
