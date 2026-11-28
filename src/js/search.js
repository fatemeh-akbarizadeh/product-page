import { mainProduct, products } from './data.js'
import { formatPrice } from './utils.js'

const searchInput = document.querySelector('.search-input')
const results = document.querySelector('.search-results')
const allProducts = [mainProduct, ...products]

function showResults() {
  const query = searchInput.value.trim()
  const found = allProducts.filter((p) => p.title.includes(query))
  results.hidden = query === ''
  results.innerHTML = found.length
    ? found.map((p) => `<button type="button" data-id="${p.id}"><img src="${p.image}" alt=""><span>${p.title}</span><small>${formatPrice(p.price)}</small></button>`).join('')
    : '<p>محصولی پیدا نشد.</p>'
}

searchInput.addEventListener('input', showResults)
document.querySelector('.search-clear').addEventListener('click', () => (results.hidden = true))
document.addEventListener('click', (event) => {
  if (!event.target.closest('.search')) results.hidden = true
})
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') results.hidden = true
})
results.addEventListener('click', (event) => {
  const button = event.target.closest('button')
  if (!button) return
  results.hidden = true
  const target = button.dataset.id === 'main' ? '.product-hero' : '.related'
  document.querySelector(target).scrollIntoView()
})