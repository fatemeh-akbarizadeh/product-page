import Swiper from 'swiper'
import { Pagination, Thumbs } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { showToast } from './utils.js'

const hero = document.querySelector('.product-hero')

if (hero) {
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

  const colorName = hero.querySelector('.color-name')
  hero.querySelectorAll('input[name="color"]').forEach((input) => {
    input.addEventListener('change', () => {
      if (colorName) colorName.textContent = input.value
    })
  })

  const moreButton = hero.querySelector('.more')
  const description = hero.querySelector('.short-desc')
  moreButton?.addEventListener('click', () => {
    const isOpen = description.classList.toggle('is-open')
    moreButton.textContent = isOpen ? 'بستن' : 'مشاهده بیشتر'
    moreButton.setAttribute('aria-expanded', String(isOpen))
  })

  const favorite = hero.querySelector('.favorite')
  const setFavorite = (value) => {
    favorite?.setAttribute('aria-pressed', String(value))
    const icon = favorite?.querySelector('i')
    if (icon) icon.className = value ? 'bi bi-heart-fill' : 'bi bi-heart'
  }
  setFavorite(localStorage.getItem('favorite') === 'true')
  favorite?.addEventListener('click', () => {
    const value = favorite.getAttribute('aria-pressed') !== 'true'
    setFavorite(value)
    localStorage.setItem('favorite', String(value))
  })

  hero.querySelector('.share')?.addEventListener('click', async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url: location.href })
      } else {
        await navigator.clipboard.writeText(location.href)
        showToast('لینک صفحه کپی شد')
      }
    } catch {
    
    }
  })
 //زمان پایان ذخیره می‌شود تا با رفرش از اول شروع نشود 
  const countdown = hero.querySelector('.countdown')
  if (countdown) {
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
}