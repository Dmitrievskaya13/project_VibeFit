/* Предстартовые окна и отдельный свободный режим специальных программ. */
const skillRequirements={
 biellmann:['Устойчивое равновесие на одной ноге','Подвижность плеч и тазобедренных суставов','Подготовленная гибкость ног и спины'],
 bridge:['Подготовленные запястья и плечи','Сила рук и устойчивость корпуса','Контролируемый прогиб и подвижность плеч'],
 wheel:['Уверенная опора на руки','Координация и перенос веса','Навык работы со страховкой'],
 flip:['Уверенный мостик и опора на руки','Координация переворота','Практика со страховкой инструктора'],
 split:['Подвижность тазобедренных суставов','Контролируемые выпады и наклоны','Постепенная подготовка к растяжке']
};
const introBegin=begin;
function programIntro(plan){if(!plan)return;if(plan.special){showSkillPending(plan.id);return}if(currentRoute==='builder'||!plan.programId&&!plan.special){introBegin(plan);return;}const special=!!plan.special,slug=plan.id.replace('skill-',''),needs=skillRequirements[slug]||[];
 dialog(special?'Особая программа · '+plan.name:plan.name,`<div class="program-intro ${special?'special-intro':''}">${special?'<div class="intro-emblem" aria-hidden="true">✦</div><p class="eyebrow">Особая программа</p>':''}<p>${special?'Занятие посвящено подготовке к освоению навыка. Прохождение программы не подтверждает, что навык освоен.':`Тренировка: ${esc(plan.goal||'всё тело').toLowerCase()}. ${esc(plan.subtitle||'Упражнения собраны в последовательный план занятия.')}`}</p>${special?'<h3>Понадобятся следующие навыки</h3><ul>'+needs.map(n=>'<li>'+esc(n)+'</li>').join(''):'<p class="muted">Оборудование: '+esc(equipment(plan))+'. Примерное время: '+minutes(estimate(plan).seconds)+' мин.</p>'}<p class="intro-warmup">Перед тренировкой выполни разминку. ${special?'Приступай только в том случае, если уверен в своих силах. Сложные элементы отрабатывай с инструктором и страховкой.':'Подготовь место для занятия и выбери комфортную нагрузку.'}</p>${special?'<p class="muted small">Здесь свободный темп: переходи к следующему упражнению, когда закончишь. Упражнения и порядок спецкурса не редактируются.</p>':''}<div class="actions"><button class="quiet" data-action="close-modal">Назад</button><button class="primary" id="intro-start">Начать</button></div></div>`);
 modal.classList.toggle('special-intro-modal',special);$('#intro-start').onclick=()=>{modal.classList.remove('special-intro-modal');modal.close();introBegin(plan)}
}
begin=programIntro;
const introCard=card;
card=function(plan,saved=false){let html=introCard(plan,saved);if(plan.programId)html=html.replace(/<a class="button ([^"]*)" href="#plan\/[^\"]*">Посмотреть план<\/a>/,`<button class="button $1" data-program-intro="${esc(plan.id)}">О программе</button>`);return html};
const introSkillCard=skillCard;
skillCard=function(p){let html=introSkillCard(p);if(!p.unavailable)html=html.replace(/<a class="button quiet" href="#skill\/[^\"]*">Открыть спецкурс<\/a>/,`<button class="button quiet" data-program-intro="skill-${p.id}">О спецкурсе</button>`);return html};
const introShowPlan=showPlan;
showPlan=function(id){introShowPlan(id);const p=findPlan(id);if(p?.special)$$('[data-edit],[data-copy],[data-delete]',main).forEach(b=>b.remove())};
document.addEventListener('click',e=>{const pending=e.target.closest('[data-skill-pending]');if(pending){e.preventDefault();showSkillPending(pending.dataset.skillPending);return}const b=e.target.closest('[data-program-intro]');if(b)programIntro(findPlan(b.dataset.programIntro))});
modal.addEventListener('close',()=>modal.classList.remove('special-intro-modal'));
if(currentRoute==='home')home();
