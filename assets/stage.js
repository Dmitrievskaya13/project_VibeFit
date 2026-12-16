/* Новый экран занятия. Существующая модель времени и результатов сохранена. */
const stageTick=tick,stagePause=pauseSession;
function resumeWithoutCountdown(){session.paused=false;session.prepareMs=0;lastTick=performance.now();persistSession();workout();wake()}
resumeSession=function(){if(!session||session.finished)return;enableAudio();session.paused=false;session.prepareMs=5700;lastTick=performance.now();persistSession();workout();wake()};
pauseSession=function(){stagePause()};
function pausePopup(){pauseSession();dialog('Пауза','<div class="pause-content"><p>Продолжим с того же места.</p><button class="primary" id="stage-resume">Продолжить тренировку</button></div>');$('#stage-resume').onclick=()=>{modal.close();resumeSession()}}
workout=function(){if(session?.plan.special){showSkillPending(session.plan.id);location.hash='home';return}if(!session||session.finished){main.innerHTML='<div class="empty"><h1>Выбери тренировку</h1><a class="button" href="#home">На главную</a></div>';return}if(session.index>=session.steps.length){finishSession();return}ensureRemaining();lastTick=performance.now();const s=session.steps[session.index],rest=s.type==='rest',e=ex(rest?s.nextId:s.exerciseId);
 const later=session.steps.slice(session.index+1);
 session.futureMs=later.reduce((ms,step)=>ms+step.seconds*1000,0);
 main.innerHTML=`<section class="training-stage"><div class="stage-top"><div class="reference-progress"><div class="reference-progress-label"><span>${esc(session.plan.name)}</span><span>${Math.min(session.index+1,session.steps.length)} / ${session.steps.length}</span></div><progress value="${session.index}" max="${session.steps.length}" aria-label="Прогресс тренировки"></progress></div><button class="icon-btn quiet" data-stage="exit" aria-label="Завершить тренировку">×</button></div><div class="stage-caption"><div><p class="eyebrow">${s.type==='rest'?'Передышка':`Подход ${s.set} / ${s.sets}${s.sides===2?' · Сторона '+s.side:''}`}</p><h1>${rest?'Дальше · '+esc(e?.name||s.name):esc(s.name)}</h1></div><div><div class="stage-time"><span id="workout-clock">${fmt(session.remainingMs/1000)}</span><small id="timer-state">${rest?'Отдых':'Подход'}</small></div><div class="stage-time"><span id="total-clock"></span><small>До конца тренировки</small></div></div></div><div class="stage-media"><div class="demonstration">${e?.image?' <img class="exercise-illustration" src="'+esc(e.image)+'" alt="'+esc(e.imageAlt||e.name)+'" decoding="async" fetchpriority="high">':esc(e?.name||s.name)}</div><div class="stage-countdown" id="stage-countdown" ${session.prepareMs>0&&!session.paused?'':'hidden'}><strong id="stage-number"></strong></div><div class="time-rail"><div id="time-fill"></div></div></div>${e&&!rest?`<p class="stage-hint muted">${esc(e.hint)}</p>`:''}<div class="stage-controls"><button data-stage="previous" ${session.index===0?'disabled':''}>Предыдущее</button><button class="primary" data-stage="pause" id="pause-button">Пауза</button><button data-stage="next">${s.type==='rest'?'Пропустить отдых':'Следующее'}</button></div><p class="key-help">Пробел — пауза и продолжение · ← назад · → дальше</p></section>`;
const image=$('.exercise-illustration');if(image)image.onerror=()=>{image.hidden=true;image.insertAdjacentHTML('afterend',`<p class="muted">${esc(e.hint)}</p>`)};clearInterval(tickId);tickId=setInterval(tick,100);stagePaint();persistSession();if(session.paused)pausePopup()};
function stagePaint(){if(!session||session.finished||currentRoute!=='workout')return;const s=session.steps[session.index],overlay=$('#stage-countdown');if(!overlay)return;$('#total-clock').textContent=fmt((session.remainingMs+session.futureMs)/1000);overlay.hidden=!(session.prepareMs>0&&!session.paused);if(session.prepareMs>0)$('#stage-number').textContent=session.prepareMs>700?Math.ceil((session.prepareMs-700)/1000):'Старт!';const fill=$('#time-fill');if(s.mode==='timer'){fill.style.width=Math.max(0,Math.min(100,(1-session.remainingMs/(s.seconds*1000))*100))+'%';fill.classList.remove('manual-time')}else{fill.style.width='100%';fill.classList.add('manual-time')}}
tick=function(){if(!session||session.finished||session.paused||currentRoute!=='workout')return;if(session.prepareMs>0){const now=performance.now();session.prepareMs=Math.max(0,session.prepareMs-(now-lastTick));lastTick=now;stagePaint();persistSession();return}stageTick();stagePaint()};
function askStep(direction){if(direction>0&&session.steps[session.index].type==='rest'){pauseSession();E.advance(session,'skip');resumeWithoutCountdown();return}pauseSession();dialog(direction<0?'Перейти к предыдущему?':'Перейти к следующему?',`<p>${direction<0?'Результат предыдущего шага будет сброшен.':'Текущий подход будет отмечен как пропущенный.'}</p><div class="actions"><button id="stage-no">Нет</button><button class="primary" id="stage-yes">Да</button></div>`);$('#stage-no').onclick=()=>{modal.close();pausePopup()};$('#stage-yes').onclick=()=>{modal.close();if(direction<0)E.previous(session);else E.advance(session,'skip');session.prepareMs=0;session.paused=false;if(session.index>=session.steps.length)finishSession();else resumeWithoutCountdown()}}
document.addEventListener('click',event=>{const b=event.target.closest('[data-stage]');if(!b||b.disabled)return;const a=b.dataset.stage;if(a==='pause')session.paused?resumeSession():pausePopup();if(a==='previous')askStep(-1);if(a==='next')askStep(1);if(a==='done'){if(!session.paused&&!session.prepareMs){tick();stepNext('done')}}if(a==='exit'){pauseSession();dialog('Точно завершить тренировку?','<div class="actions"><button id="exit-no">Нет</button><button class="primary" id="exit-yes">Да</button></div>');$('#exit-no').onclick=()=>{modal.close();pausePopup()};$('#exit-yes').onclick=()=>{modal.close();finishSession()}}});

document.addEventListener('click',event=>{const b=event.target.closest('[data-result-info]');if(!b)return;location.hash='result/'+encodeURIComponent(b.dataset.resultInfo);if(modal.open)modal.close();setTimeout(()=>{lastCaloriePlan=history.find(h=>h.id===b.dataset.resultInfo)?.plan;calorieInfo()},0)});

if(currentRoute==='workout')workout();

function workoutKeys(event){
 if(currentRoute!=='workout'||!session||session.finished||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
 const key=event.code;
 if(!['Space','ArrowLeft','ArrowRight'].includes(key))return;
 const target=document.activeElement;
 if(target?.isContentEditable||['INPUT','TEXTAREA','SELECT'].includes(target?.tagName))return;
 if(modal.open){
  const resume=$('#stage-resume');
  if(key!=='Space'||!resume)return;
  event.preventDefault();if(!event.repeat)resume.onclick();return;
 }
 if(key==='Space'&&['A','BUTTON'].includes(target?.tagName)&&!target.closest('[data-stage]'))return;
 event.preventDefault();
 if(event.repeat)return;
 if(key==='Space'){if(session.paused)resumeSession();else pausePopup();return}
 if(!session.paused&&(key==='ArrowRight'||session.index>0))askStep(key==='ArrowRight'?1:-1);
}
window.addEventListener('keydown',workoutKeys);
