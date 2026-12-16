/* История — часть профиля, без отдельного пункта меню. */
const profileWithRewards=profilePage;
profilePage=function(){profileWithRewards();addProgress();$$('a[href="#history"]',main).forEach(a=>a.remove());selectedDay=null;const section=document.createElement('section');section.className='panel profile-history';section.innerHTML='<h2>История тренировок</h2>'+historyList();main.append(section)};
if(currentRoute==='profile'||currentRoute==='history')profilePage();
