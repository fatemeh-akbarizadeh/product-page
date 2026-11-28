const form = document.querySelector('.review-form')
const list = document.querySelector('.review-list')
const nameInput = document.querySelector('#reviewName')
const textInput = document.querySelector('#reviewText')
const scoreInput = document.querySelector('#reviewScore')
const scoreLabels = document.querySelectorAll('.score-labels span')

const reviews = JSON.parse(localStorage.getItem('reviews')) || [
  { name: 'رویا عطاردی', date: '۱۰ شهریور ۱۴۰۵', score: 5, text: 'مدل های ۱۳ نفره برای خانواده های کوچک کافی است .' },
  { name: 'محمد اسکندری', date: '۲۲ مرداد ۱۴۰۵', score: 4, text: 'دیدگاه محمد اسکندری....' },
]

function showReviews() {
  list.innerHTML = ''

  reviews.forEach((review) => {
    const item = document.createElement('article')
    item.className = 'review-item'
    item.innerHTML = `
      <div class="review-head">
        <span><i class="bi bi-person"></i> <b class="review-name"></b></span>
        <div class="review-info">
          <div class="review-date"></div>
          <div class="review-stars">${'★'.repeat(review.score)}${'☆'.repeat(5 - review.score)}</div>
        </div>
      </div>
      <p></p>`

    item.querySelector('.review-name').textContent = review.name
    item.querySelector('.review-date').textContent = review.date
    item.querySelector('p').textContent = review.text

    list.append(item)
  })
}

function showScore() {
  scoreLabels.forEach((label, index) => {
    label.classList.toggle('active', index === scoreInput.value - 1)
  })
}

if (form) {
  scoreInput.addEventListener('input', showScore)

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    
    nameInput.value = nameInput.value.trim()
    textInput.value = textInput.value.trim()
    nameInput.setCustomValidity('')
    textInput.setCustomValidity(textInput.value.length < 10 ? 'short' : '')

    form.classList.add('was-validated')
    if (!form.checkValidity()) return

    reviews.unshift({
      name: nameInput.value,
      date: new Date().toLocaleDateString('fa-IR', { day: 'numeric', month: 'long', year: 'numeric' }),
      score: Number(scoreInput.value),
      text: textInput.value,
    })
    localStorage.setItem('reviews', JSON.stringify(reviews))
    showReviews()

    form.reset()
    form.classList.remove('was-validated')
    showScore()
  })

  textInput.addEventListener('input', () => {
    textInput.setCustomValidity(textInput.value.trim().length < 10 ? 'short' : '')
  })

  showScore()
  showReviews()
}