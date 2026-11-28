export const formatPrice = (price) => price.toLocaleString('fa-IR') + ' ریال'
export const toFa = (number) => number.toLocaleString('fa-IR')
export function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}
export const save = (key, value) => localStorage.setItem(key, JSON.stringify(value))

export function escapeHtml(text) {
  const div = document.createElement('div')
  div.textContent = text
  return div.innerHTML.replaceAll('"', '&quot;')
}

export const toEnglishDigits = (text) =>
  text.replace(/[۰-۹٠-٩]/g, (d) => d.charCodeAt(0) & 15)
let timer
export function showToast(message) {
  const toast = document.querySelector('.app-toast')
  if (!toast) return
  toast.textContent = message
  toast.classList.add('show')
  clearTimeout(timer)
  timer = setTimeout(() => toast.classList.remove('show'), 2000)
}