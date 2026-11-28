import { mainProduct, products } from './data.js'
import { formatPrice, toFa, load, save, escapeHtml, toEnglishDigits, showToast } from './utils.js'

const SHIPPING_COST = 50000
const FREE_SHIPPING_FROM = 500000
const DISCOUNT_CODE = 'OFF10' 

let cart = load('cart', [])
let discountCode = ''
let step = 'cart'
let lastOrderNumber = ''

const body = document.querySelector('.cart-body')
const badge = document.querySelector('.cart-badge')

//محاسبه جمع، تخفیف و هزینه ارسال 
function getTotals() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const discount = discountCode === DISCOUNT_CODE ? Math.round(subtotal * 0.1) : 0
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST
  return { subtotal, discount, shipping, total: subtotal - discount + shipping }
}

//ذخیره سبد و به‌روزرسانی عدد و پنل 
function update() {
  save('cart', cart)
  badge.textContent = toFa(cart.reduce((sum, item) => sum + item.qty, 0))
  render()
}

function addToCart(product, color = '') {
  //هر رنگ محصول یک ردیف جدا در سبد دارد 
  const key = product.id + '-' + color
  const item = cart.find((i) => i.key === key)

  if (item) {
    item.qty = Math.min(item.qty + 1, 10)
  } else {
    cart.push({ key, title: product.title, image: product.image, price: product.price, color, qty: 1 })
  }

  step = 'cart'
  update()
  showToast('به سبد خرید اضافه شد ✓')
}

const itemHtml = (item) => `
  <div class="cart-item" data-key="${item.key}">
    <img src="${item.image}" alt="">
    <div class="flex-grow-1">
      <div class="cart-title">${item.title}</div>
      ${item.color ? `<div class="text-secondary">رنگ: ${item.color}</div>` : ''}
      <div class="price">${formatPrice(item.price * item.qty)}</div>
      <div class="qty">
        <button type="button" data-action="plus" aria-label="زیاد کردن" ${item.qty >= 10 ? 'disabled' : ''}>+</button>
        <span>${toFa(item.qty)}</span>
        <button type="button" data-action="minus" aria-label="کم کردن" ${item.qty <= 1 ? 'disabled' : ''}>−</button>
        <button type="button" data-action="remove" class="ms-auto" aria-label="حذف"><i class="bi bi-trash"></i></button>
      </div>
    </div>
  </div>`

function summaryHtml() {
  const t = getTotals()
  return `
    <div class="summary">
      <div><span>جمع کالاها</span><span>${formatPrice(t.subtotal)}</span></div>
      ${t.discount ? `<div class="text-success"><span>تخفیف</span><span>${formatPrice(t.discount)}</span></div>` : ''}
      <div><span>هزینه ارسال</span><span>${t.shipping ? formatPrice(t.shipping) : 'رایگان'}</span></div>
      <div class="fw-bold"><span>مبلغ قابل پرداخت</span><span class="price">${formatPrice(t.total)}</span></div>
    </div>`
}

 //محتوای پنل بر اساس مرحله: سبد، ثبت، پایان
function render() {
  if (step === 'done') {
    body.innerHTML = `
      <div class="empty">
        <i class="bi bi-check-circle text-success"></i>
        <p>سفارش نمایشی شما ثبت شد.<br>شماره سفارش: ${lastOrderNumber}</p>
        <button type="button" class="btn btn-primary" data-bs-dismiss="offcanvas">ادامه خرید</button>
      </div>`
    return
  }

  if (cart.length === 0) {
    step = 'cart'
    body.innerHTML = `
      <div class="empty">
        <i class="bi bi-cart-x"></i>
        <p>سبد خرید شما خالی است.</p>
      </div>`
    return
  }

  if (step === 'checkout') {
    const user = load('user', {})
    body.innerHTML = `
      <form class="checkout-form">
        <p class="text-secondary">نسخه نمایشی است؛ پرداختی انجام نمی‌شود.</p>
        <input class="form-control mb-2" name="name" placeholder="نام گیرنده" value="${escapeHtml(user.name || '')}" required>
        <input class="form-control mb-2" name="mobile" placeholder="شماره موبایل" inputmode="numeric" value="${escapeHtml(user.mobile || '')}" required>
        <textarea class="form-control mb-3" name="address" placeholder="نشانی" rows="3" required></textarea>
        ${summaryHtml()}
        <button class="btn btn-primary w-100 mb-2">ثبت سفارش</button>
        <button type="button" class="btn btn-link w-100" data-action="back">بازگشت به سبد</button>
      </form>`
    return
  }

  body.innerHTML = `
    ${cart.map(itemHtml).join('')}
    <form class="discount-form input-group input-group-sm my-3">
      <input class="form-control" name="code" placeholder="کد تخفیف (آزمایشی: OFF10)" value="${escapeHtml(discountCode)}">
      <button class="btn btn-outline-primary">اعمال</button>
    </form>
    ${summaryHtml()}
    <button type="button" class="btn btn-primary w-100" data-action="checkout">ادامه و ثبت سفارش</button>`
}

body.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]')
  if (!button) return

  const { action } = button.dataset
  const key = button.closest('.cart-item')?.dataset.key
  const item = cart.find((i) => i.key === key)

  if (action === 'plus') item.qty++
  if (action === 'minus') item.qty--
  if (action === 'remove') cart = cart.filter((i) => i.key !== key)
  if (action === 'checkout') step = 'checkout'
  if (action === 'back') step = 'cart'
  update()
})

body.addEventListener('submit', (event) => {
  event.preventDefault()
  const form = event.target
  const data = Object.fromEntries(new FormData(form))

  if (form.classList.contains('discount-form')) {
    const code = data.code.trim().toUpperCase()
    discountCode = code === DISCOUNT_CODE ? code : ''
    showToast(discountCode ? 'کد تخفیف اعمال شد' : 'کد تخفیف معتبر نیست')
    render()
    return
  }

  if (!/^09\d{9}$/.test(toEnglishDigits(data.mobile.trim()))) {
    showToast('شماره موبایل را درست وارد کنید')
    return
  }
  if (!data.name.trim() || !data.address.trim()) {
    showToast('همه فیلدها را کامل کنید')
    return
  }

  lastOrderNumber = toFa(Date.now() % 1000000)
  const orders = load('orders', [])
  orders.unshift({
    number: lastOrderNumber,
    date: new Date().toLocaleDateString('fa-IR'),
    total: getTotals().total,
    items: cart.map((i) => `${i.title} × ${toFa(i.qty)}`),
  })
  save('orders', orders)

  cart = []
  discountCode = ''
  step = 'done'
  update()
})

document.querySelector('#cartPanel').addEventListener('hidden.bs.offcanvas', () => {
  step = 'cart'
  render()
})

document.querySelectorAll('.add-cart').forEach((button) => {
  button.addEventListener('click', () => {
    const color = document.querySelector('input[name="color"]:checked')?.value
    addToCart(mainProduct, color)
  })
})

document.querySelector('.related')?.addEventListener('click', (event) => {
  const button = event.target.closest('.card-add')
  if (button) addToCart(products.find((p) => p.id === Number(button.dataset.id)))
})

update()