import Swiper from 'swiper'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { products } from './data.js'

const lists = {
  brand: products,
  related: [...products].reverse(),
  similar: [...products.slice(3), ...products.slice(0, 3)],
}

const card = (product) => `
  <div class="swiper-slide">
    <article class="product-card">
      <img src="${product.image}" alt="${product.title}" loading="lazy">
      <h3>${product.title}</h3>
      <div class="product-meta">${product.brand}</div>
      <div class="price">${product.price.toLocaleString('fa-IR')} ریال</div>
      <button type="button" class="btn btn-outline-primary btn-sm w-100 mt-2 card-add" data-id="${product.id}">افزودن به سبد</button>
    </article>
  </div>`

document.querySelectorAll('.related [data-list]').forEach((pane) => {
  pane.innerHTML = `
    <div class="related-slider">
      <div class="swiper">
        <div class="swiper-wrapper">${lists[pane.dataset.list].map(card).join('')}</div>
        <div class="swiper-pagination"></div>
      </div>
      <button type="button" class="slider-arrow slider-prev" aria-label="قبلی"><i class="bi bi-chevron-right"></i></button>
      <button type="button" class="slider-arrow slider-next" aria-label="بعدی"><i class="bi bi-chevron-left"></i></button>
    </div>`

  new Swiper(pane.querySelector('.swiper'), {
    modules: [Navigation, Pagination],
    slidesPerView: 1.4,
    spaceBetween: 12,
    observer: true,
    observeParents: true,
    navigation: {
      prevEl: pane.querySelector('.slider-prev'),
      nextEl: pane.querySelector('.slider-next'),
    },
    pagination: { el: pane.querySelector('.swiper-pagination'), clickable: true },
    breakpoints: {
      576: { slidesPerView: 2 },
      768: { slidesPerView: 3 },
      992: { slidesPerView: 4 },
      1200: { slidesPerView: 5 },
    },
  })
})