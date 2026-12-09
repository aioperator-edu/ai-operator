/* Мост VSL v2: живой слайд вебинара внутри презентации v2 – правки текста v2 и переход к соседним слайдам */
(function(){
var st=document.createElement('style');st.textContent='html.vsl-i .out{opacity:0!important;visibility:hidden!important;transition:none!important;animation:none!important}';document.head.appendChild(st);document.documentElement.classList.add('vsl-i');setTimeout(function(){document.documentElement.classList.remove('vsl-i')},1600);
var Q=new URLSearchParams(location.search),N=+Q.get('s'),E=+(Q.get('e')||N),K=(/rest\.html/.test(location.pathname)?'r':'i')+N;
var R={
 i44:[['Проблема не в вас','Проблема не в тебе']],
 i124:[['Получать деньги за услуги, которые делаете не вы, клиентам, которых нашли не вы','Получать деньги за услуги, которые делаешь не ты, клиентам, которых нашел не ты']],
 i126:[['вы','ты'],['ВЫ','ТЫ'],['ищут сами, каждый день, пока вы заняты своим','ищут сами, каждый день, пока ты занят своим'],['Ваша работа —','Твоя работа —'],['поставить задачу и забрать деньги','поставить задачу и проверить качество']],
 i144:[['Спрос на них вырос вдвое за год, рынок ещё пустой — а делает их AI-агент одной кнопкой. При вас','']],
 i375:[['Если эти два часа','Ответ получил —'],['что-то',''],['в вас сдвинули —',''],['нажмите сейчас','кнопка под видео'],['Поток ограничен людьми · бронь возвращается без вопросов','Оставь заявку — менеджер позвонит и поможет выбрать пакет'],['Забронировать место — $10','Оставить заявку'],['условия эфира действуют до конца эфира + 30 минут','']],
 r16:[['Ваш чек','Твой чек']],
 r69:[['Если всю работу делают наши агенты-рабы и это нам ничего не стоит, то почему бы','Если всю работу делают агенты и это нам ничего не стоит, то почему бы']],
 r70:[['Представьте, если бы я пришёл к вам домой, пока вас нет, и сделал бы вам','Представь, если бы я пришел к тебе домой, пока тебя нет, и сделал бы тебе']],
 r94:[['Найти бизнес с херовым сайтом','Найти бизнес со слабым сайтом'],['Сказать, что сделали для него сайт','Предложить готовый черновик сайта'],['бесплатно','']],
 r125:[['ночью, пока вы спите','ночью, пока ты спишь']],
 r119:[['без вас.','без тебя.']],
 r145:[['Вы','Ты'],['забираете деньги','забираешь деньги'],['Ваш — только первый','Твой — только первый']]
}[K]||[];
R=R.map(function(p){return [p[0].replace(/ё/g,'е').replace(/Ё/g,'Е'),p[1]]});
function fix(){
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),x,hide=[];
 while((x=w.nextNode())){
  var v=x.nodeValue;if(/[ёЁ]/.test(v))x.nodeValue=v=v.replace(/ё/g,'е').replace(/Ё/g,'Е');
  var t=v.trim();if(!t)continue;
  for(var k=0;k<R.length;k++)if(t===R[k][0]){x.nodeValue=v.replace(t,R[k][1]);if(!R[k][1])hide.push(x.parentElement);break}
 }
 hide.forEach(function(el){if(el&&!el.textContent.trim()&&!el.querySelector('img,video,svg'))el.style.display='none'});
}
var pend=0;function sched(){if(pend)return;pend=requestAnimationFrame(function(){pend=0;mo.disconnect();fix();mo.observe(document.body,{subtree:true,childList:true,characterData:true})})}
var mo=new MutationObserver(sched);
function cur(){return +new URLSearchParams(location.search).get('s')}
var left=false;
function leave(d){if(left)return;left=true;try{parent.postMessage({vslLeave:d},'*')}catch(e){}}
function step(d){if(left)return;document.dispatchEvent(new KeyboardEvent('keydown',{key:d>0?'ArrowRight':'ArrowLeft',bubbles:true,cancelable:true}));check()}
function check(){var s=cur();if(s<N||s>E)leave(s>E?1:-1)}
document.addEventListener('keydown',function(e){if(!e.isTrusted)return;var f=['ArrowRight',' ','PageDown','ArrowDown'].indexOf(e.key)>=0,b=['ArrowLeft','PageUp','ArrowUp'].indexOf(e.key)>=0;
 if(f||b){e.preventDefault();e.stopImmediatePropagation();step(f?1:-1)}else if(!/^[pvзм]$/i.test(e.key)){e.stopImmediatePropagation()}},true);
window.addEventListener('message',function(e){if(e.data&&e.data.vslStep)step(e.data.vslStep)});
setInterval(check,150);
/* при открытии дека сначала стоит на слайде 1 и уводит его затуханием – убираем этот кадр сразу */
[].forEach.call(document.querySelectorAll('.out'),function(el){var p=el.parentElement;if(p&&[].some.call(p.children,function(c){return c!==el&&c.classList.contains('on')}))el.classList.remove('out')});
fix();mo.observe(document.body,{subtree:true,childList:true,characterData:true});
requestAnimationFrame(function(){requestAnimationFrame(function(){try{parent.postMessage({vslReady:1},'*')}catch(e){}})});
})();
