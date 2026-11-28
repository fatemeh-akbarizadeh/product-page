import 'bootstrap/dist/css/bootstrap.rtl.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import '@fontsource-variable/vazirmatn'
import './style.css'
import './styles/header.css'
import './styles/breadcrumb.css'
import './styles/product.css'
import './styles/related-product.css'
import './styles/desc.css'
import './styles/brochure.css'
import './styles/review.css'
import './styles/question.css'
import './styles/fqa.css'
import './styles/footer.css'
import './styles/cart.css'
import './styles/account.css'
import './styles/search.css'

import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './js/header.js'
import './js/product.js'
import './js/related-product.js'
import './js/desc.js'
import './js/cart.js'
import './js/brochure.js'
import './js/review.js'
import './js/question.js'
import './js/account.js'
import './js/search.js'

function showPage() {
  document.fonts.ready.then(() => document.documentElement.classList.remove('loading'))
}

if (document.readyState === 'complete') showPage()
else window.addEventListener('load', showPage)