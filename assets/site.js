const main = document.querySelector('main');
const modal = document.querySelector('dialog');
const $ = selector => document.querySelector(selector);
function read(key, fallback) {
  try {return JSON.parse(localStorage.getItem('vf3_'+key)) ?? fallback}
  catch {return fallback}
}
function save(key, value) {
  try {localStorage.setItem('vf3_'+key,JSON.stringify(value));return true}
  catch {return false}
}
let username = read('name',read('profile',{}).name || '');
let xp = read('totalXP',null);
if (xp===null) {
  const previous = read('history',[]);
  xp = previous.reduce((total,h)=>total+(Number(h.xp)||0)+(Number(h.badgeXP)||0),0);
  save('totalXP',xp);
}
let selected=[],run=null,interval,audio;
function popup(title,body,yes,action,no='Назад',cancel=()=>{}) {
  modal.innerHTML=`<h2>${title}</h2>${body}<div class="actions">${no?'<button id="no">'+no+'</button>':''}<button class="primary" id="yes">${yes}</button></div>`;
  function close(){modal.close();cancel()}
  if(no) $('#no').onclick=close;
  modal.oncancel=e=>{e.preventDefault();if(no)close()};
  $('#yes').onclick=()=>{modal.close();action()};
  modal.showModal();
}
function home(){
  main.innerHTML=`<section class="cover"><h1>VibeFit</h1><p>Домашние тренировки в удобном темпе</p><a class="btn primary" href="#builder">Собрать тренировку</a></section>
  <h2>Готовые программы</h2><div class="grid">${programs.map((p,i)=>`<button class="card" data-program="${i}"><img src="assets/images/program-${i+1}.jpg" alt=""><strong>${p.name}</strong><small>${p.goal} · ${Math.ceil(steps(p.items).reduce((n,s)=>n+s.duration,0)/60)} мин</small></button>`).join('')}</div>`;
  main.querySelectorAll('.card').forEach((el,i)=>el.onclick=()=>{
    const p=programs[i];
    popup(p.name,`<p>Упражнений в программе: ${p.items.length}. Перед началом рекомендуется разминка.</p>`,'Старт',()=>start(p));
  });
}
function profile(){
  main.innerHTML=`<form class="profile"><h1>Профиль</h1><label>Имя<input maxlength="36" autocomplete="given-name"></label><button class="primary">Сохранить</button><p role="status"></p><p>Накоплено</p><strong>${xp} XP</strong></form>`;
  $('input').value=username;
  $('form').onsubmit=e=>{
    e.preventDefault();username=$('input').value.trim();
    $('[role=status]').textContent=save('name',username)?'Имя сохранено':'Имя доступно только до закрытия страницы';
  };
}
function catalog(){
  main.innerHTML=`<section class="page"><h1>Упражнения</h1>${moves.map((m,i)=>`<button class="row" data-id="${i}"><img loading="lazy" decoding="async" width="240" height="160" style="height:auto" src="${m.image.replace("/workout/", "/thumbs/")}" alt="">${m.name}<b aria-hidden="true"></b></button>`).join('')}
  <div class="actions bar"><span id="amount"></span><button class="primary" id="next">Дальше →</button></div></section>`;
  function update(el,i){
    const picked=selected.some(m=>m.id===i);
    el.setAttribute('aria-pressed',String(picked));
    el.classList.toggle('picked',picked);
    el.querySelector('b').textContent=picked?'✓':'+';
    $('#amount').textContent='Выбрано: '+selected.length;
    $('#next').disabled=!selected.length;
  }
  main.querySelectorAll('.row').forEach((el,i)=>{
    update(el,i);
    el.onclick=()=>{
      if(selected.some(m=>m.id===i))selected=selected.filter(m=>m.id!==i);
      else selected.push({...moves[i],id:i});
      update(el,i);
    };
  });
  $('#next').onclick=()=>{order();scrollTo(0,0)};
}
function order(){
  const fields=[['sets','Подходы',1,10],['seconds','Подход, сек',5,600],['rest','Отдых, сек',0,300]];
  main.innerHTML=`<form class="page"><h1>Порядок и нагрузка</h1>${selected.map((m,i)=>`<article><div class="actions"><strong>${m.name}</strong>
  <button type="button" aria-label="Выше" ${i?'':'disabled'}>↑</button><button type="button" aria-label="Ниже" ${i===selected.length-1?'disabled':''}>↓</button><button type="button" aria-label="Удалить">×</button></div>
  <div class="fields">${fields.map(([key,label,min,max])=>`<label>${label}<input type="number" required min="${min}" max="${max}" value="${m[key]}"></label>`).join('')}</div></article>`).join('')}
  <div class="actions bar"><button type="button" id="back">Назад</button><button class="primary">Старт</button></div></form>`;
  main.querySelectorAll('article').forEach((el,i)=>{
    el.querySelectorAll('input').forEach((input,k)=>input.oninput=()=>{if(input.validity.valid)selected[i][fields[k][0]]=input.valueAsNumber});
    const [up,down,remove]=el.querySelectorAll('button');
    function move(j){[selected[i],selected[j]]=[selected[j],selected[i]];order()}
    up.onclick=()=>move(i-1);down.onclick=()=>move(i+1);
    remove.onclick=()=>popup('Убрать упражнение?',`<p>${selected[i].name}</p>`,'Да',()=>{selected.splice(i,1);selected.length?order():catalog()},'Нет');
  });
  $('#back').onclick=catalog;
  $('form').onsubmit=e=>{e.preventDefault();start({items:selected,xp:25})};
}
function steps(items){
  const list=[];
  items.forEach((m,index)=>{
    for(let set=1;set<=m.sets;set++){
      for(let side=1;side<=m.sides;side++)list.push({m,index,set,side,duration:m.seconds});
      const rest=set<m.sets?m.rest:index<items.length-1?15:0;
      if(rest)list.push({rest:true,duration:rest});
    }
  });
  return list;
}
function preloadCard(src){
  if(!src || typeof Image==='undefined' || run.preloaded===src)return;
  run.preloaded=src;
  run.preview=new Image();
  run.preview.src=src;
}
function start(plan){
  try{audio??=new AudioContext();audio.resume()}catch{}
  run={plan,list:steps(plan.items),done:new Set(),i:0,spent:0};
  preloadCard(run.list[0].m.image);
  document.body.classList.add('play');scrollTo(0,0);countdown();
}
function countdown(){
  const begin=performance.now();
  main.innerHTML='<div class="count">5</div>';
  interval=setInterval(()=>{
    const elapsed=performance.now()-begin;
    if(elapsed>=5500){clearInterval(interval);display();return}
    $('.count').textContent=elapsed>=5000?'Старт!':5-Math.floor(elapsed/1000);
  },50);
}
function time(ms){
  const s=Math.ceil(ms/1000);
  return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
}
function beep(){
  if(!audio)return;
  const tone=audio.createOscillator(),gain=audio.createGain();
  gain.gain.value=.08;tone.frequency.value=740;
  tone.connect(gain);gain.connect(audio.destination);tone.start();tone.stop(audio.currentTime+.18);
}
function display(){
  const r=run,s=r.list[r.i],next=s.rest?r.list[r.i+1]:s;
  const after=r.list.slice(r.i+1).reduce((t,v)=>t+v.duration*1000,0);
  main.innerHTML=`<section class="stage"><div class="actions"><span id="total"></span><button id="stop">Стоп</button></div>
  <img src="${next.m.image}" alt=""><h2>${s.rest?'Отдых. Далее: ':''}${next.m.name}</h2>
  <div>${s.rest?'Отдых':'Подход '+s.set+' из '+s.m.sets+(s.m.sides>1?' · Сторона '+s.side:'')} · <strong id="clock"></strong></div>
  <div class="track"><div></div></div><div class="actions"><button id="prev" ${r.i?'':'disabled'}>Назад</button><button id="pause">Пауза</button><button id="forward">${s.rest?'Пропустить отдых':'Далее'}</button></div></section>`;
  const upcoming=r.list.slice(r.i+1).find(step=>step.m && step.m.image!==next.m.image);
  preloadCard(upcoming?.m.image);
  function freeze(){clearInterval(interval);r.spent+=performance.now()-r.begin}
  function play(){r.begin=performance.now();interval=setInterval(tick,50);tick()}
  function tick(){
    const elapsed=r.spent+performance.now()-r.begin,left=Math.max(0,s.duration*1000-elapsed);
    $('#clock').textContent=time(left);$('#total').textContent='Осталось '+time(left+after);
    $('.track div').style.width=Math.min(100,elapsed/(s.duration*10))+'%';
    if(!s.rest&&left<=3000&&!r.signal){r.signal=true;beep()}
    if(!left){if(!s.rest)r.done.add(r.i);jump(r.i+1)}
  }
  function jump(i){
    clearInterval(interval);r.i=i;r.spent=0;r.signal=false;
    if(i===r.list.length)finish();else display();
  }
  $('#pause').onclick=()=>{freeze();popup('Пауза','','Продолжить',countdown,'')};
  $('#stop').onclick=()=>{freeze();popup('Завершить тренировку?','','Да',finish,'Нет',play)};
  $('#prev').onclick=()=>{
    freeze();let i=r.i-1;if(r.list[i].rest)i--;
    popup('Вернуться к предыдущему подходу?','','Да',()=>jump(i),'Нет',play);
  };
  $('#forward').onclick=()=>{
    if(s.rest)return jump(r.i+1);
    freeze();let i=r.i+1;if(r.list[i]?.rest)i++;
    popup(i===r.list.length?'Завершить тренировку?':'Пропустить подход?','','Да',()=>jump(i),'Нет',play);
  };
  play();
}
function finish(){
  clearInterval(interval);
  const r=run;
  const complete=r.plan.items.filter((_,index)=>r.list.every((s,i)=>s.index!==index||r.done.has(i))).length;
  const points=complete>r.plan.items.length/2?r.plan.xp:0;
  xp+=points;const stored=save('totalXP',xp);
  run=null;selected=[];document.body.classList.remove('play');
  history.replaceState(null,'','#home');home();scrollTo(0,0);
  popup('Тренировка завершена',`<p>Упражнений: ${complete} из ${r.plan.items.length}</p><h2>+${points} XP</h2>${stored?'':'<p>Хранилище браузера недоступно.</p>'}`,'В главное меню',()=>{},'');
}
function route(){
  if(run){if(modal.open)modal.close();finish();return}
  if(modal.open)modal.close();
  selected=[];scrollTo(0,0);
  if(location.hash==='#builder')catalog();
  else if(location.hash==='#profile')profile();
  else home();
}
window.addEventListener('hashchange',route);
document.addEventListener('keydown',e=>{
  if(!run||modal.open||!$('#pause')||e.repeat)return;
  const target={Space:'#pause',ArrowRight:'#forward',ArrowLeft:'#prev'}[e.code];
  if(target){e.preventDefault();$(target).click()}
});
route();
