const tabs = document.querySelectorAll('.section-nav .nav-link')

//آخرین بخشی که به بالای صفحه رسیده تبش فعال می‌شود
function setActiveTab() {
  let current = tabs[0]

  tabs.forEach((tab) => {
    const section = document.querySelector(tab.getAttribute('href'))
    if (section && section.getBoundingClientRect().top <= 160) {
      current = tab
    }
  })

  tabs.forEach((tab) => {
    tab.classList.toggle('active', tab === current)
  })
}

window.addEventListener('scroll', setActiveTab)
setActiveTab()

const detailsText = document.querySelector('.details-text')
const moreBtn = document.querySelector('.details-more')

if (moreBtn && detailsText) {
  moreBtn.addEventListener('click', () => {
    const isOpen = detailsText.classList.toggle('open')
    moreBtn.textContent = isOpen ? 'بستن' : 'مشاهده بیشتر'
  })
}