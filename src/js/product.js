import Swiper from 'swiper'
import { Pagination, Thumbs } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

const hero = document.querySelector('.product-hero')

if (hero) {
  // گالری: ابتدا تصاویر کوچک ساخته می‌شوند، بعد به اسلایدر اصلی وصل می‌شوند
  const thumbs = new Swiper('.gallery-thumbs', {
    slidesPerView: 4,
    spaceBetween: 8,
    watchSlidesProgress: true,
  })

  new Swiper('.gallery-main', {
    modules: [Pagination, Thumbs],
    pagination: { el: '.gallery-main .swiper-pagination', clickable: true },
    thumbs: { swiper: thumbs },
  })

  // نام رنگ انتخاب‌شده
  const colorName = hero.querySelector('.js-color-name')
  hero.querySelectorAll('input[name="color"]').forEach((input) => {
    input.addEventListener('change', () => {
      colorName.textContent = input.value
    })
  })

  // باز و بسته کردن توضیحات
  const moreButton = hero.querySelector('.js-more')
  const description = hero.querySelector('.short-desc')
  moreButton.addEventListener('click', () => {
    const isOpen = description.classList.toggle('is-open')
    moreButton.textContent = isOpen ? 'بستن' : 'مشاهده بیشتر'
    moreButton.setAttribute('aria-expanded', String(isOpen))
  })

  // علاقه‌مندی
  const favorite = hero.querySelector('.js-favorite')
  const setFavorite = (value) => {
    favorite.setAttribute('aria-pressed', String(value))
    favorite.querySelector('i').className = value ? 'bi bi-heart-fill' : 'bi bi-heart'
  }
  setFavorite(localStorage.getItem('favorite') === 'true')
  favorite.addEventListener('click', () => {
    const value = favorite.getAttribute('aria-pressed') !== 'true'
    setFavorite(value)
    localStorage.setItem('favorite', String(value))
  })

  // اشتراک‌گذاری: اگر مرورگر پشتیبانی نکند، لینک کپی می‌شود
  hero.querySelector('.js-share').addEventListener('click', async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url: location.href })
      } else {
        await navigator.clipboard.writeText(location.href)
        alert('لینک صفحه کپی شد')
      }
    } catch {
      // کاربر پنجره اشتراک‌گذاری را بسته یا دسترسی داده نشده است
    }
  })

  // سبد خرید: شمارنده هدر را به‌روز می‌کند
  const badge = document.querySelector('.cart-badge')
  const addButton = hero.querySelector('.js-add-cart')
  const addLabel = addButton.querySelector('span')
  let count = Number(localStorage.getItem('cartCount')) || 0
  let resetTimer

  const renderCount = () => {
    if (badge) badge.textContent = count.toLocaleString('fa-IR')
  }
  renderCount()

  addButton.addEventListener('click', () => {
    count += 1
    localStorage.setItem('cartCount', String(count))
    renderCount()
    addLabel.textContent = 'به سبد اضافه شد ✓'
    clearTimeout(resetTimer)
    resetTimer = setTimeout(() => (addLabel.textContent = 'افزودن به سبد خرید'), 1500)
  })

  // شمارش معکوس: زمان پایان ذخیره می‌شود تا با رفرش از اول شروع نشود
  const countdown = hero.querySelector('.countdown')
  let endTime = Number(localStorage.getItem('saleEnd'))
  if (!endTime || endTime <= Date.now()) {
    endTime = Date.now() + Number(countdown.dataset.hours) * 3600 * 1000
    localStorage.setItem('saleEnd', String(endTime))
  }

  const format = (n) => n.toLocaleString('fa-IR', { minimumIntegerDigits: 2 })
  const tick = () => {
    const total = Math.max(0, Math.floor((endTime - Date.now()) / 1000))
    const values = {
      d: Math.floor(total / 86400),
      h: Math.floor(total / 3600) % 24,
      m: Math.floor(total / 60) % 60,
      s: total % 60,
    }
    for (const [unit, value] of Object.entries(values)) {
      countdown.querySelector(`[data-unit="${unit}"]`).textContent = format(value)
    }
    if (total === 0) clearInterval(timer)
  }
  const timer = setInterval(tick, 1000)
  tick()
}