shopCatalog.push({id:'theme-night',name:'Тема «Синяя ночь»',kind:'theme',value:'night',price:120},{id:'theme-arctic',name:'Тема «Арктика»',kind:'theme',value:'arctic',price:150});
const themesProfile=profilePage;
profilePage=function(){themesProfile();main.classList.remove('profile-theme-night','profile-theme-arctic');const theme=shopState().theme;if(['night','arctic'].includes(theme))main.classList.add('profile-theme-'+theme);const reset=document.createElement('button');reset.className='quiet';reset.textContent='Стандартная тема';reset.onclick=()=>{const s=shopState();s.theme='default';store('shop',s);profilePage()};$('.rewards-shop')?.append(reset)};
function favorites(){const f=read('favorites',[]);return Array.isArray(f)?f.filter(id=>EX.some(e=>e.id===id)):[]}
wizardGroups.splice(1,0,'Избранное');
const favoriteList=wizardExerciseList;
wizardExerciseList=function(){favoriteList();const selected=favorites();$$('.exercise-choice').forEach(row=>{const id=$('[data-wpick]',row)?.dataset.wpick;if(!id)return;const b=document.createElement('button');b.className='favorite-toggle';b.setAttribute('aria-label',(selected.includes(id)?'Убрать из избранного: ':'В избранное: ')+ex(id).name);b.setAttribute('aria-pressed',String(selected.includes(id)));b.textContent=selected.includes(id)?'★':'☆';b.onclick=()=>{let f=favorites();f=f.includes(id)?f.filter(x=>x!==id):[...f,id];store('favorites',f);wizardExerciseList()};row.append(b)})};
const themeRoute=route;
// Clear profile-only palette on navigation; it never changes the training screen.
window.addEventListener('hashchange',()=>{if(currentRoute!=='profile'&&currentRoute!=='history')main.classList.remove('profile-theme-night','profile-theme-arctic')});
if(currentRoute==='profile')profilePage();if(currentRoute==='builder'&&wizardStep()===1)wizardCatalog();
