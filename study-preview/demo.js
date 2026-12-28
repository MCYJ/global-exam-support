'use strict'
const choices = [...document.querySelectorAll('#choices button')]
const answer = Number(document.querySelector('article').dataset.answer)
const statusLine = document.querySelector('#result')
function show(index) {
  const ok = index === answer
  choices.forEach((btn,i) => btn.setAttribute('aria-pressed',String(i === index)))
  document.querySelector('#ori').src = '../study-preview/ori' + (ok ? 8 : 3) + '.png'
  const {success,why,retry} = statusLine.dataset
  statusLine.textContent = index < 0 ? '' : ok ? success + ' · ' + why : retry
}
choices.forEach((btn,i) => btn.addEventListener('click',() => show(i)))
document.querySelector('#reset').addEventListener('click',() => {
  show(-1)
  choices[0].focus()
})
