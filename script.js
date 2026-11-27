const area=document.querySelector('.display-area');
const phone=document.querySelector('.phone');
const slot=document.querySelector('.device-slot');
function fitPhone(){
  const bounds=area.getBoundingClientRect();
  const factor=Math.min(bounds.width/phone.offsetWidth,bounds.height/phone.offsetHeight,1.08);
  slot.style.width=phone.offsetWidth*factor+'px';
  slot.style.height=phone.offsetHeight*factor+'px';
  phone.style.transform='scale('+factor+')';
}
fitPhone();
if('ResizeObserver' in window)new ResizeObserver(fitPhone).observe(area);
window.addEventListener('resize',fitPhone);
const fullscreen=document.querySelector('#fullscreen');
const stage=document.querySelector('.stage');
function setFocus(active){
  stage.classList.toggle('focused',active);
  fullscreen.querySelector('span').textContent=active?'Salir de pantalla completa':'Pantalla completa';
  fullscreen.setAttribute('aria-pressed',String(active));
  fitPhone();
}
fullscreen.hidden=false;
fullscreen.addEventListener('click',async()=>{
  if(stage.classList.contains('focused')){
    setFocus(false);
    if(document.fullscreenElement)await document.exitFullscreen().catch(()=>{});
    return;
  }
  setFocus(true);
  if(document.fullscreenEnabled&&document.documentElement.requestFullscreen){
    try{await document.documentElement.requestFullscreen()}catch{/* La vista enfocada también se puede usar en una ventana. */}
  }
});
document.addEventListener('fullscreenchange',()=>setFocus(Boolean(document.fullscreenElement)));
window.addEventListener('keydown',event=>{if(event.key==='Escape'&&!document.fullscreenElement)setFocus(false)});