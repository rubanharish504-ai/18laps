const $=s=>document.querySelector(s)
const paths={heart:'M20.5 5.5a5.4 5.4 0 0 0-7.7 0L12 6.3l-.8-.8a5.45 5.45 0 0 0-7.7 7.7L12 21.5l8.5-8.3a5.4 5.4 0 0 0 0-7.7Z',laptop:'M4 16V5h16v11M4 16h16l2 3H2Z',tool:'M21 6.5a6 6 0 0 1-7.6 7.6l-7.2 7.2a2.45 2.45 0 0 1-3.5-3.5l7.2-7.2A6 6 0 0 1 17.5 3L14 6.5 17.5 10Z',menu:'M3 6h18M3 12h18M3 18h18',close:'M5 5l14 14M5 19L19 5',battery:'M2 6h17v12H2ZM22 10v4M6 10v4M10 10v4',chip:'M5 5h14v14H5ZM9 9h6v6H9ZM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3'}
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>'}
document.querySelectorAll('i').forEach(i=>i.outerHTML=icon(i.dataset.i))
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('nav').onclick=()=>{$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}
const products=[
['MacBook Air 13″','Work','M2 · 8 GB RAM · 256 GB SSD','₹74,990','A lightweight choice for travel, presentations and everyday office work.'],
['ASUS TUF Gaming F15','Gaming','Core i5 · 16 GB RAM · 512 GB SSD','₹69,990','A 15.6-inch option for gaming and creative projects. Ask about graphics card options for your favourite games.'],
['HP Pavilion 14','Student','Core i5 · 16 GB RAM · 512 GB SSD','₹54,990','A compact pick for coding labs, online classes and coursework.'],
['Lenovo IdeaPad Slim 3','Student','Ryzen 5 · 8 GB RAM · 512 GB SSD','₹39,990','An everyday laptop for assignments, browsing and video calls.']]
const services=[['laptop','Screen replacement','Cracked display, flickering screen or missing pixels.'],['battery','Battery replacement','Short battery life or trouble charging.'],['chip','RAM & SSD upgrades','More space for files or memory for multitasking.'],['tool','Cleaning & repairs','Overheating, noisy fans or a laptop that won’t start.']]
let saved=[]
try{saved=JSON.parse(localStorage.getItem('18laps')||'[]').filter(i=>products[i])}catch{}
function render(category='All'){
$('.filters').innerHTML=['All','Student','Work','Gaming'].map(c=>`<button class="filter ${category===c?'active':''}" aria-pressed="${category===c}" onclick="render('${c}')">${c}</button>`).join('')
$('#items').innerHTML=products.map(([name,type,spec,price],i)=>category!=='All'&&type!==category?'':`<article><button class="save" aria-label="Save ${name}" onclick="toggle(${i})" data-id="${i}">${icon('heart')}</button><button class="product" onclick="detail(${i})"><span class="tag">${type}</span><img src="${i}.webp" alt=""><strong>${name}</strong><p>${spec}</p><div class="row"><b class="price">${price}</b><span>Details</span></div></button></article>`).join('')
sync()
}
function sync(){
$('.heart b').textContent=saved.length||''
document.querySelectorAll('.save').forEach(b=>b.setAttribute('aria-pressed',saved.includes(+b.dataset.id)))
}
function toggle(i){
saved=saved.includes(i)?saved.filter(n=>n!==i):[...saved,i]
try{localStorage.setItem('18laps',JSON.stringify(saved))}catch{}
sync()
}
render()
$('#repairs').innerHTML=services.map(([key,title,desc],i)=>`<article>${icon(key)}<h3>${title}</h3><p>${desc}</p><button onclick="enquire(services[${i}][1])">Request service</button></article>`).join('')
const modal=$('dialog')
function show(title,html){
$('#panel').innerHTML='<h2>'+title+'</h2>'+html
modal.setAttribute('aria-label',title)
modal.showModal()
modal.scrollTop=0
$('.close').focus()
}
function savedList(){
show('Saved laptops',saved.length?saved.map(i=>`<div class="row saved"><button onclick="detail(${i})"><img src="${i}.webp" alt="">${products[i][0]}</button><button aria-label="Remove ${products[i][0]}" onclick="toggle(${i});savedList()">${icon('close')}</button></div>`).join(''):'<p>Tap the heart on a laptop to save it here.</p><a class="btn" href="#laptops" onclick="modal.close()">Browse laptops</a>')
}
function detail(i){
const [name,type,spec,price,desc]=products[i]
show(name,`<img class="detail" src="${i}.webp" alt="${name}"><strong>${spec}</strong><p>${desc}</p><b class="price">${price}</b> · Sample price<div class="buttons"><button class="btn" onclick="enquire(products[${i}][0])">Enquire</button><button class="btn outline" onclick="toggle(${i});detail(${i})">${saved.includes(i)?'Unsave':'Save'}</button></div>`)
}
function enquire(subject='General enquiry'){
const topics=['General enquiry','Laptop service',...services.map(s=>s[1]),...products.map(p=>p[0])]
show('Contact 18laps',`<form><label>Enquiry about<select>${topics.map(t=>'<option>'+t+'</option>').join('')}</select></label><label>Your name<input required pattern=".*\\S.*" maxlength="70" autocomplete="name"></label><label>Message<textarea required rows="4" maxlength="750" placeholder="Include your budget or describe the problem with your laptop."></textarea></label><button class="btn">Prepare message</button><p class="note">Prepare a draft to copy or open in your email app. No message is sent automatically.</p></form>`)
$('select').value=subject
$('form').onsubmit=e=>{
e.preventDefault()
const topic=$('select').value,body='Hello 18laps,\n\nI’m '+$('input').value.trim()+'. My enquiry is about '+topic+'.\n\n'+$('textarea').value.trim()
if(!$('textarea').value.trim()){ $('textarea').focus();return }
show('Your enquiry',`<textarea aria-label="Enquiry draft" rows="7" readonly></textarea><div class="buttons"><button id="copy" class="btn">Copy message</button><a class="btn outline" id="email">Open email</a></div><p class="note">Add the shop’s email address before sending. A service slot is confirmed only when the shop replies.</p>`)
$('textarea').value=body
$('#email').href='mailto:?subject='+encodeURIComponent('18laps – '+topic)+'&body='+encodeURIComponent(body)
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(body);$('#copy').textContent='Copied'}catch{$('textarea').select();$('#copy').textContent='Select Copy on your device'}}
}
}
