'use strict';
const q=(selector)=>document.querySelector(selector);
const qa=(selector)=>[...document.querySelectorAll(selector)];
const choices={
birthday:{title:'Юбилей за одним столом',description:'Начните с числа гостей и подходящей даты. Пожелания к рассадке, торту и подаче можно добавить в запрос, чтобы администратор сразу понимал задумку.',cta:'Запросить условия для юбилея',image:'assets/table.webp',alt:'Сервировка столов в банкетном зале'},
wedding:{title:'Ужин после церемонии',description:'Примерьте зал к плану вашего дня. В запросе можно уточнить время приезда, рассадку близких и понадобится ли размещение для гостей.',cta:'Запросить условия для свадьбы',image:'assets/wedding.webp',alt:'Оформление зала для банкета'},
corporate:{title:'Вечер для вашей команды',description:'Обсудите банкет для коллег без привязки к свадебному пакету. Укажите число участников, дату, формат вечера и пожелания к рассадке.',cta:'Запросить условия для корпоратива',image:'assets/hall.webp',alt:'Общий вид зала для мероприятия'}
};
const form=q('#request-form'), select=q('#event-select'), date=q('#date'), result=q('#result');
let draft='';
function setEvent(event){
 const current=choices[event];
 if(!current)return;
 select.value=event;
 qa('[data-event]').forEach(button=>{
 const active=button.dataset.event===event;
 button.classList.toggle('is-active',active); button.setAttribute('aria-pressed',String(active));});
 q('#event-title').textContent=current.title;q('#event-description').textContent=current.description;
 q('#event-cta').firstChild.textContent=current.cta+' ';
 q('#event-image').src=current.image; q('#event-image').alt=current.alt;
 if(!result.hidden){result.hidden=true;form.hidden=false;}
}
qa('[data-event]').forEach(button=>button.addEventListener('click',()=>setEvent(button.dataset.event)));
select.addEventListener('change',()=>setEvent(select.value));
const now=new Date();
date.min=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
form.addEventListener('submit',event=>{
 event.preventDefault();
 if(!form.reportValidity())return;
 const [y,m,d]=date.value.split('-');
 const wishes=form.elements.message.value.trim();
 draft=['Здравствуйте! Хотелось бы уточнить, свободна ли дата для банкета в «Старом шале».','Повод: '+select.selectedOptions[0].text,'Дата: '+[d,m,y].join('.'),'Гостей: '+form.elements.guests.value,wishes?'Пожелания: '+wishes:'','Подскажите, пожалуйста, условия и актуальное меню.'].filter(Boolean).join('\n');
 q('#draft').textContent=draft;form.hidden=true;result.hidden=false;q('#status').textContent='';q('#result-heading').focus();
});
q('#edit').addEventListener('click',()=>{result.hidden=true;form.hidden=false;select.focus();});
q('#copy').addEventListener('click',async()=>{
 try{await navigator.clipboard.writeText(draft);q('#status').textContent='Текст скопирован.';}
 catch{const selection=getSelection(); const range=document.createRange();range.selectNodeContents(q('#draft'));selection.removeAllRanges();selection.addRange(range);q('#status').textContent='Текст выделен. Скопируйте его с клавиатуры или через меню.';}
});
q('#download').addEventListener('click',()=>{
 const url=URL.createObjectURL(new Blob(['\ufeff',draft],{type:'text/plain;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download='staroe-shale-zapros.txt';
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
 q('#status').textContent='Файл запроса подготовлен.';
});
const dialog=q('#gallery');
qa('[data-photo]').forEach(button=>button.addEventListener('click',()=>{
 const picture=q('#gallery-image');picture.src=button.dataset.photo;picture.alt=button.querySelector('img').alt;
 q('#gallery-caption').textContent=button.dataset.caption;dialog.showModal();
}));
q('#close-gallery').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
