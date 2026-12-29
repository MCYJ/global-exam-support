'use strict'
const get = id => document.getElementById(id)
const tiles = [...document.querySelectorAll('[data-position]')]
const selected = () => tiles.filter(el => el.getAttribute('aria-pressed') === 'true')
const speech = window.speechSynthesis
let finished = false
const stop = () => speech?.cancel()
function update() {
  const picks = selected()
  get('count').textContent = picks.length + '/2'
  get('check').disabled = finished || picks.length !== 2
  for (const tile of tiles) tile.disabled = finished || (picks.length === 2 && !picks.includes(tile))
}
for (const tile of tiles) tile.onclick = () => {
  if (finished) return
  get('wrong').hidden = true
  tile.setAttribute('aria-pressed',String(!selected().includes(tile)))
  update()
}
get('check').onclick = () => {
  if (selected().length !== 2 || finished) return
  finished = selected().map(el => el.dataset.position).join(',') === get('check').dataset.key
  get('wrong').hidden = finished
  get('result').hidden = !finished
  get('reset').hidden = false
  update()
  get('reset').focus({preventScroll:true})
}
get('reset').onclick = () => {
  stop()
  finished = false
  for (const tile of tiles) tile.setAttribute('aria-pressed','false')
  for (const id of ['wrong','result','reset']) get(id).hidden = true
  update()
  tiles[0].focus()
}
const script = get('script')
function fallback() {
  document.querySelector('.controls').hidden = true
  script.parentElement.open = true
}
if (!speech || !window.SpeechSynthesisUtterance) fallback()
else for (const id of ['listen','slow']) get(id).onclick = () => {
  stop()
  const utterance = new SpeechSynthesisUtterance(script.textContent)
  utterance.lang = 'en-US'
  utterance.rate = id === 'slow' ? 0.7 : 1
  utterance.onerror = e => {
    if (!['canceled','interrupted'].includes(e.error)) fallback()
  }
  speech.speak(utterance)
}
window.addEventListener('pagehide',stop)
document.querySelector('select').onchange = e => {
  const page = e.target.value
  if (/^[A-Za-z-]+\.html$/.test(page)) location.assign(page)
}
