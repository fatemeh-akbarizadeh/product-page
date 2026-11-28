import { formatPrice, load, save, escapeHtml, toEnglishDigits, showToast } from './utils.js'

const body = document.querySelector('.account-body')

function renderAccount() {
  const user = load('user', null)

  if (user) {
    const orders = load('orders', [])

    body.innerHTML = `
      <div class="profile-head">
        <i class="bi bi-person-circle"></i>
        <div><b>${escapeHtml(user.name)}</b><div class="text-secondary">${escapeHtml(user.mobile)}</div></div>
      </div>

      <h6>سفارش‌های من</h6>
      ${orders.length ? orders.map((order) => `
        <div class="order">
          <div class="d-flex justify-content-between"><span>سفارش ${order.number}</span><span>${order.date}</span></div>
          <div class="text-secondary">${order.items.join('، ')}</div>
          <div class="price">${formatPrice(order.total)}</div>
        </div>`).join('') : '<p class="text-secondary">هنوز سفارشی ندارید.</p>'}

      <button type="button" class="btn btn-outline-danger w-100 mt-3 logout">خروج از حساب</button>`
    return
  }

  body.innerHTML = `
    <form class="login-form">
      <input class="form-control mb-2" name="name" placeholder="نام و نام خانوادگی" required>
      <input class="form-control mb-3" name="mobile" placeholder="شماره موبایل" inputmode="numeric" required>
      <button class="btn btn-primary w-100">ورود</button>
    </form>`
}

body.addEventListener('submit', (event) => {
  event.preventDefault()
  const data = Object.fromEntries(new FormData(event.target))
  const name = data.name.trim()
  const mobile = toEnglishDigits(data.mobile.trim())

  if (!name || !/^09\d{9}$/.test(mobile)) {
    showToast('نام و شماره موبایل را درست وارد کنید')
    return
  }

  save('user', { name, mobile })
  renderAccount()
  showToast('خوش آمدید')
})

body.addEventListener('click', (event) => {
  if (event.target.closest('.logout')) {
    localStorage.removeItem('user')
    renderAccount()
  }
})

document.querySelector('#accountPanel').addEventListener('show.bs.offcanvas', renderAccount)