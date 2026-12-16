/* Две независимые круговые карусели. Без автоматического вращения. */
function enhanceCarousels(){
 for(const root of document.querySelectorAll('#program-grid,.special-grid')){
  if(root.querySelector('.carousel-stage'))continue;
  const cards=[...root.querySelectorAll('.program-card')];if(!cards.length)continue;
  root.className='orbit-carousel';
  const stage=document.createElement('div');stage.className='carousel-stage';
  const controls=document.createElement('div');controls.className='carousel-controls';
  let active=0;
  const prev=document.createElement('button'),next=document.createElement('button'),counter=document.createElement('span');prev.textContent='‹';next.textContent='›';prev.setAttribute('aria-label','Предыдущая программа');next.setAttribute('aria-label','Следующая программа');prev.className='carousel-prev';next.className='carousel-next';counter.setAttribute('aria-live','polite');
  controls.append(prev,counter,next);cards.forEach(c=>{c.tabIndex=0;const title=c.querySelector('h3');if(title){const name=document.createElement('h3');name.className='card-cover-title';name.textContent=title.textContent;c.prepend(name)}c.addEventListener('click',e=>{if(e.target.closest('a,button'))return;if(matchMedia('(hover: none)').matches)c.classList.toggle('details-open')});stage.append(c)});root.replaceChildren(stage,controls);
  root.setAttribute('role','region');root.setAttribute('aria-label',root.id==='program-grid'?'Карусель готовых программ':'Карусель спецкурсов');
  function show(){cards.forEach((card,i)=>{let offset=(i-active+cards.length)%cards.length;if(offset>cards.length/2)offset-=cards.length;card.style.setProperty('--offset',offset);card.style.setProperty('--distance',Math.abs(offset));card.style.zIndex=String(20-Math.abs(offset));card.classList.toggle('carousel-active',offset===0);card.classList.remove('details-open');card.inert=offset!==0;card.setAttribute('aria-hidden',String(offset!==0))});counter.textContent=(active+1)+' / '+cards.length;prev.disabled=next.disabled=cards.length<2}
  prev.onclick=()=>{active=(active-1+cards.length)%cards.length;show()};next.onclick=()=>{active=(active+1)%cards.length;show()};
  root.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();prev.click()}if(e.key==='ArrowRight'){e.preventDefault();next.click()}});
  let start=null;stage.addEventListener('touchstart',e=>{start=e.touches[0].clientX},{passive:true});stage.addEventListener('touchend',e=>{if(start===null)return;const delta=e.changedTouches[0].clientX-start;if(Math.abs(delta)>45)(delta>0?prev:next).click();start=null},{passive:true});show();
 }
}

