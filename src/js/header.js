
const cityText = document.querySelector('.city-label')
const cityItems = document.querySelectorAll('.city-item')

const markActiveCity = (cityName) => {
  for (const item of cityItems) {
    if (item.textContent === cityName) {
      item.classList.add('active')
    } else {
      item.classList.remove('active')
    }
  }
}
const savedCity = localStorage.getItem('city')
if (savedCity) {
  cityText.textContent = savedCity
  markActiveCity(savedCity)
}

for (const item of cityItems) {
  item.addEventListener('click', () => {
    const city = item.textContent
    cityText.textContent = city
    localStorage.setItem('city', city)
    markActiveCity(city)
  })
}

//search
const searchForm = document.querySelector('.search')
const searchInput = document.querySelector('.search-input')
const clearButton = document.querySelector('.search-clear')

searchInput.addEventListener('input', () => {
  if (searchInput.value === '') {
    clearButton.hidden = true
  } else {
    clearButton.hidden = false
  }
})
clearButton.addEventListener('click', () => {
  searchInput.value = ''
  clearButton.hidden = true
  searchInput.focus()
})

searchForm.addEventListener('submit', (event) => {
  event.preventDefault()
})