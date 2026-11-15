
document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.navlinks');
 if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
 const q=document.getElementById('offer-search'),type=document.getElementById('food-type'),area=document.getElementById('area'),filter=document.getElementById('filter-btn'),status=document.getElementById('offer-status');
 function runFilter(){if(!status)return;let count=0;document.querySelectorAll('#offer-list .offer').forEach(card=>{const ok=(!q.value||card.dataset.search.includes(q.value.toLowerCase()))&&(!type.value||card.dataset.type===type.value)&&(!area.value||card.dataset.area===area.value);card.hidden=!ok;if(ok)count++;});status.textContent=`Showing ${count} illustrative offer${count===1?'':'s'}.`; }
 if(filter)filter.addEventListener('click',runFilter);[q,type,area].filter(Boolean).forEach(el=>el.addEventListener('change',runFilter));
 document.querySelectorAll('.reserve').forEach(btn=>btn.addEventListener('click',()=>{if(status)status.textContent=`${btn.dataset.offer} selected. This demonstration does not create a reservation or payment.`;}));
 const business=document.getElementById('business-form');if(business)business.addEventListener('submit',e=>{e.preventDefault();document.getElementById('biz-status').textContent='Thank you. This demo form is not connected; no details have been sent.';business.reset();});
 const contact=document.getElementById('contact-form');if(contact)contact.addEventListener('submit',e=>{e.preventDefault();document.getElementById('contact-status').textContent='Thank you. This demo form is not connected; your message has not been sent.';contact.reset();});
 const account=document.getElementById('account-form');if(account)account.addEventListener('submit',e=>{e.preventDefault();document.getElementById('account-status').textContent='Demo only: account sign-in is not connected.';account.reset();});
});
