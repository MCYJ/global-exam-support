const menu=document.querySelector('select')
menu.addEventListener('change',()=>location.assign(menu.value))
const modes=[...document.querySelectorAll('#modes button')]
const cases=[...document.querySelectorAll('.case')]
const output=document.querySelector('output')
function choose(list,selected){
  list.forEach((item,i)=>item.setAttribute('aria-pressed',String(i===selected)))
}
function inspect(plate,selected){
  const lines=[...plate.querySelectorAll('[data-span]')]
  const rows=[...plate.querySelectorAll('button')]
  choose(rows,selected)
  lines.forEach((line,i)=>line.classList.toggle('active',i===selected))
  output.textContent=''
  if(selected<0)return
  const differences=rows.map(row=>row.dataset.b-row.dataset.a)
  const delta=differences[selected]
  const correct=Math.abs(delta)===Math.max(...differences.map(Math.abs))
  const word=delta===0?'equal':delta>0?'longer':'shorter'
  const {a,b}=rows[selected].dataset
  output.textContent=output.dataset[correct?'correct':'compare']+' · \u2066'+b+' − '+a+' = '+(delta>0?'+':'')+delta+' mm\u2069 · '+output.dataset[word]
}
modes.forEach((button,i)=>button.addEventListener('click',()=>{
  choose(modes,i)
  cases.forEach((plate,j)=>{plate.hidden=i!==j})
  inspect(cases[i],-1)
}))
cases.forEach(plate=>{
  plate.querySelectorAll('button').forEach((row,i)=>row.addEventListener('click',()=>inspect(plate,i)))
  plate.querySelectorAll('[data-span]').forEach((line,i)=>line.addEventListener('click',()=>inspect(plate,i)))
})
