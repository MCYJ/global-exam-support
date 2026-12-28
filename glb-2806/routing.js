const menu=document.querySelector('select')
menu.addEventListener('change',()=>location.assign(menu.value))
const rules=[...document.querySelectorAll('#rules button')]
const agents=[...document.querySelectorAll('#agents button')]
const output=document.querySelector('output')
const threshold=Number(document.querySelector('article').dataset.threshold)
let criterion='minutes'
function select(items,choice){
  for(const item of items)item.setAttribute('aria-pressed',String(choice===item))
}
rules.forEach((rule,i)=>rule.addEventListener('click',()=>{
  criterion=i?'level':'minutes'
  select(rules,rule)
  select(agents,null)
  output.textContent=''
}))
const eligible=agents.filter(a=>+a.dataset.level>=threshold && +a.dataset.minutes>0)
for(const person of agents)person.addEventListener('click',()=>{
  select(agents,person)
  const winner=eligible.reduce((a,b)=>+a.dataset[criterion]>+b.dataset[criterion]?a:b)
  const key=winner===person?'success':eligible.includes(person)?'retry':'excluded'
  output.textContent=output.dataset[key]+' · '+output.dataset.explain
})
