function activityStats(records) {
 const active=records.filter(h=>h.summary?.done>0 && Number.isFinite(Date.parse(h.date)));
 const complete=active.filter(h=>h.summary.done===h.summary.total);
 const days=new Map(), types=new Set();
 let ms=0,longest=0,kcal=0, measured=0,sets=0;
 for(const h of active){
  const day=localDay(h.date);
  days.set(day,(days.get(day)||0)+h.activeMs);
  ms+=h.activeMs; longest=Math.max(longest,h.activeMs);sets+=Number(h.summary.done);
  if(Number.isFinite(h.energy?.active)){kcal+=h.energy.active; measured++}
 }
 for(const h of complete)for(const item of h.plan?.items||[])types.add(VF_IMAGE_MAP[item.id]||item.id);
 const hours=complete.map(h=>new Date(h.date).getHours());
 const badges=[
  ['Первый шаг','Заверши тренировку',complete.length,1,15,'M5 12l5 5L20 6'],
  ['Своя программа','Заверши свой план',complete.filter(h=>h.plan&&!h.plan.programId&&!h.plan.special).length,1,25,'M4 20l5-1L21 7l-4-4L5 15zM14 6l4 4'],
  ['В своём темпе','Минут движения',Math.floor(ms/60000),60,50,'M9 2h6M12 6a8 8 0 1 0 .1 0M12 10v5l3 1'],
  ['Исследователь','Разных упражнений в завершённых планах',types.size,30,75,'M12 2l9 10-9 10-9-10zM15 8l-2 5-5 3 3-6z'],
  ['Ранняя пташка','Заверши занятие до 9 утра',+hours.some(h=>h<9),1,15,'M2 18h20M6 16a6 6 0 1 1 12 0M12 3v3M3 7l2 2M21 7l-2 2'],
  ['Ночная сова','Заверши занятие после 21 ч',+hours.some(h=>h>=21),1,15,'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12z'],
  ['Несгибаемый','Завершённых тренировок',complete.length,25,100,'M12 2l8 3v6q0 7-8 11-8-4-8-11V5zM8 11l3 3 5-6'],
  ['Легенда VibeFit','Завершённых тренировок',complete.length,100,300,'M3 6l5 5 4-8 4 8 5-5-3 13H6z']
 ].map(([title,goal,value,target,xp,path])=>({title,goal,value,target,xp,path,earned:value>=target}));
 const unlocked=badges.filter(b=>b.earned);
 return {active,complete,days,ms,longest,kcal,measured,sets,badges,unlocked,bonus:unlocked.reduce((sum,b)=>sum+b.xp,0)};
}
function lifetimeXP(records=history){
 return records.reduce((sum,h)=>sum+(Number(h.xp)||0),0)+activityStats(records).bonus;
}
function chartMarkup(period){
 const now=new Date(), bars=[];
 const n=period===365?12:period;
 for(let i=n-1;i>=0;i--){
  const date=new Date(now.getFullYear(),now.getMonth()-(n===12?i:0),n===12?1:now.getDate()-i,12);
  const label=date.toLocaleDateString('ru-RU',n===12?{month:'short'}:n===7?{weekday:'short'}:{day:'numeric'});
  bars.push({date,label,ms:0});
 }
 const selected=history.filter(h=>new Date(h.date)>=new Date(bars[0].date).setHours(0,0,0,0)&&new Date(h.date)<=now);
 const stats=activityStats(selected);
 for(const [day,ms] of stats.days){
  const b=bars.find(x=>n===12?localDay(x.date).slice(0,7)===day.slice(0,7):localDay(x.date)===day);
  if(b)b.ms+=ms;
 }
 const max=Math.max(1,...bars.map(b=>b.ms));
 return `<div class="activity-bars" aria-label="Время движения по дням или месяцам">${bars.map((b,i)=>{
  const desc=b.date.toLocaleDateString('ru-RU',n===12?{month:'long',year:'numeric'}:{day:'numeric',month:'long'})+' · '+fmt(b.ms/1000);
  return `<div role="img" aria-label="${desc}" title="${desc}"><i style="height:${b.ms?Math.max(4,b.ms/max*100):0}%"></i><small>${n===30&&i%5?'':b.label.replace('.','')}</small></div>`
 }).join('')}</div><div class="activity-grid">${[
 [stats.complete.length,'завершено'],[stats.days.size,'активных дней'],[stats.sets,'подходов'],
 [fmt(stats.ms/1000),'движение, мин:сек'],[fmt(stats.longest/1000),'рекорд, мин:сек'],[stats.measured?'≈ '+Math.round(stats.kcal):'—','активных ккал']
 ].map(([v,label])=>`<div><b>${v}</b><small>${label}</small></div>`).join('')}</div>
 ${!stats.active.length?'<p class="muted small">Здесь появятся результаты после первого выполненного подхода.</p>':stats.measured<stats.active.length?'<p class="muted small">Калории учитываются только для занятий с расчётом.</p>':''}`;
}
function addProgress(){
 const stats=activityStats(history), panel=document.createElement('section');
 panel.className='panel activity-panel';
 panel.innerHTML=`<div class="activity-head"><h2>Статистика</h2><select id="stats-range" aria-label="Период статистики"><option value="7">7 дней</option><option value="30">30 дней</option><option value="365">12 месяцев</option></select></div>
 <div id="activity-chart">${chartMarkup(7)}</div>
 <div class="activity-head"><h2>Достижения</h2><span>${stats.unlocked.length} / ${stats.badges.length}</span></div>
 <div class="medals">${stats.badges.map(b=>`<article class="medal ${b.earned?'earned':''}">
 <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${b.path}"/></svg>
 <div><h3>${b.title}</h3><small>${b.goal}</small><progress max="${b.target}" value="${Math.min(b.value,b.target)}" aria-label="${b.title}"></progress><small>${b.earned?'Получено':b.value+' / '+b.target} · +${b.xp} XP</small></div></article>`).join('')}</div>`;
 $('.two-col',main).after(panel);
 $('#stats-range').onchange=e=>$('#activity-chart').innerHTML=chartMarkup(+e.target.value);
}
