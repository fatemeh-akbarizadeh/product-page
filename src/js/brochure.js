import Swiper from 'swiper'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

new Swiper('.brochure-slider .swiper', {
  modules: [Navigation, Pagination],
  slidesPerView: 2,
  spaceBetween: 12,
  navigation: { prevEl: '.brochure-prev', nextEl: '.brochure-next' },
  pagination: { el: '.brochure-slider .swiper-pagination', clickable: true },
  breakpoints: {
    576: { slidesPerView: 3 },
    768: { slidesPerView: 4 },
    1200: { slidesPerView: 5 },
  },
})

const modal = document.querySelector('#brochureModal')
const modalImage = document.querySelector('.modal-img')

if (modal) {
  modal.addEventListener('show.bs.modal', (event) => {
    modalImage.src = event.relatedTarget.querySelector('img').src
  })
}