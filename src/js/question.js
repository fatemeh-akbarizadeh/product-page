const questionForm = document.querySelector('.question-form')
const questionList = document.querySelector('.question-list')
const questionInput = document.querySelector('#questionText')
const formLabel = document.querySelector('label[for="questionText"]')
const showAllBtn = document.querySelector('.show-all')

const questions = JSON.parse(localStorage.getItem('questions')) || [
  { text: 'لورم ایپسوم متن ساختگی جهت پاسخ به سوال اول شما در مورد محصول', answers: [{ name: 'لورم ایپسوم', store: true, text: 'لورم ایپسوم متن ساختگی جهت پاسخ به سوال اول شما در مورد محصوب' }] },
  { text: 'لورم ایپسوم متن ساختگی', answers: [] },
]

let replyTo = null // شماره پرسشی که به آن پاسخ داده می‌شود
let showAll = false

function createMessage(className, text, answer) {
  const message = document.createElement('div')
  message.className = 'message ' + className
  message.innerHTML = '<i class="bi bi-person-circle"></i><div><div class="answer-name"></div><p></p></div>'
  message.querySelector('p').textContent = text

  if (answer) {
    const name = message.querySelector('.answer-name')
    name.textContent = answer.name + ' '
    if (answer.store) {
      name.insertAdjacentHTML('beforeend', '<span class="badge rounded-pill text-bg-primary">فروشگاه</span>')
    }
  }
  return message
}

function showQuestions() {
  questionList.innerHTML = ''
  const visible = showAll ? questions : questions.slice(0, 1)

  visible.forEach((question, index) => {
    const item = document.createElement('div')
    item.className = 'question-item'
    item.append(createMessage('question', question.text))
    question.answers.forEach((answer) => {
      item.append(createMessage('answer', answer.text, answer))
    })

    const replyBtn = document.createElement('button')
    replyBtn.type = 'button'
    replyBtn.className = 'text-btn reply-btn'
    replyBtn.textContent = 'ثبت پاسخ'
    replyBtn.addEventListener('click', () => openForm(index))
    item.append(replyBtn)

    questionList.append(item)
  })

  showAllBtn.hidden = questions.length <= 1
  showAllBtn.textContent = showAll ? 'بستن' : 'مشاهده بیشتر'
}

function openForm(index) {
  replyTo = index
  formLabel.textContent = index === null ? 'پرسش شما' : 'پاسخ به: ' + questions[index].text
  questionInput.value = ''
  questionForm.hidden = false
  questionInput.focus()
}

if (questionForm) {
  document.querySelector('.ask-btn').addEventListener('click', () => openForm(null))

  document.querySelector('.cancel-btn').addEventListener('click', () => {
    questionForm.hidden = true
  })

  showAllBtn.addEventListener('click', () => {
    showAll = !showAll
    showQuestions()
  })

  questionForm.addEventListener('submit', (event) => {
    event.preventDefault()
    const text = questionInput.value.trim()
    if (!text) {
      questionInput.value = ''
      questionForm.reportValidity()
      return
    }

    if (replyTo === null) {
      questions.unshift({ text, answers: [] })
    } else {
      questions[replyTo].answers.push({ name: 'کاربر', text })
    }

    localStorage.setItem('questions', JSON.stringify(questions))
    questionForm.hidden = true
    showQuestions()
  })

  showQuestions()
}