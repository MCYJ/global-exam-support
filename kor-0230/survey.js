const get=s=>document.querySelector(s)
const menu=get('select')
menu.addEventListener('change',()=>location.assign(menu.value))
const slider=get('#share'), buttons=document.querySelectorAll('button')
const {a,b}=get('article').dataset
function update(){
  const share=Number(slider.value)
  get('#left').textContent=share+'%'
  get('#right').textContent=(100-share)+'%'
  get('.bar').style.setProperty('--split',share+'%')
  get('#rate').textContent=(share*a+(100-share)*b)/100+'%'
  for(const button of buttons)button.setAttribute('aria-pressed',String(+button.dataset.share===share))
}
for(const button of buttons)button.addEventListener('click',()=>{
  slider.value=button.dataset.share
  update()
})
slider.addEventListener('input',update)
update()
