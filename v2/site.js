'use strict';
const $ = q => document.querySelector(q);
const sheet = $('#sheet'), reader = $('#reader'), reading = $('#reading');
const pdf = 'resume/Ishan-Mani-Singh.pdf';
const github = 'https://github.com/Irresistible-Ishan';
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const ext = (url,name) => '<a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(name)+' <span aria-hidden="true">↗</span></a>';
const title = (eyebrow,name) => '<div class="label">'+eyebrow+'</div><h2>'+name+'</h2>';
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const labels = {home:'Home',projects:'Projects',info:'Info & contact',oss:'Open source',blog:'Blog',research:'Research'};
let page = '', filter = 'All', q = '', scheduled = false;
const pref = 'code7x.favorite-sources';
let choices = {};
try { choices=JSON.parse(localStorage.getItem(pref)) || {} } catch {}
const pinned = item => choices[item.id] ?? !!item.pinned;
const icons = {
 track:'M8 25C1 19 8 5 17 6S34 19 27 25 19 13 15 19 12 29 8 25ZM10 23l3-6M18 9l4 3',
 cube:'M16 2 29 9v14l-13 7-13-7V9ZM3 9l13 7 13-7M16 16v14M9 6l13 7v14M3 16l13 7 13-7',
 agents:'M6 10h20v17H6ZM16 10V4M13 4h6M2 15v6M30 15v6M12 16v2M20 16v2M13 22h6',
 gesture:'M7 17l-2-3Q1 12 2 16l8 12h13q4-4 4-9V9q-2-4-4 0v6-10q-2-4-4 0v9V3q-2-4-4 0v11-8q-2-4-4 0v13Z',
 docs:'M5 8h15v21H5ZM11 8V3h16v20h-7M9 14h7M9 19h7M9 24h4',
 gateway:'M4 5h24v8H4ZM4 19h24v8H4ZM9 9h1M9 23h1M20 9h4M20 23h4M16 13v6',
 chip:'M10 10h12v12H10ZM16 6v4M16 22v4M6 16h4M22 16h4M13 13h6v6h-6Z'
};
const symbol = id => '<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[id]+'"/></svg>';
function info(){
 return title('Chennai, India · VIT Chennai','Ishan Mani Singh')+
 '<div class="bio"><div><p>I build AI applications and backend systems. I started programming in 2018 to test ideas from maths puzzles. Today I work on retrieval, learning agents and computer vision.</p>'+
 '<p>I’m studying computer science and engineering with a specialisation in data science at VIT Chennai, class of 2029.</p>'+
 '<div class="links"><button class="primary" data-resume>View résumé ↗</button><a download href="'+pdf+'">Download PDF ↓</a></div></div>'+
 '<aside><h3>Get in touch</h3><a href="mailto:1ishanmanisingh@gmail.com">1ishanmanisingh@gmail.com</a><a href="mailto:ishan.manisingh2025@vitstudent.ac.in">ishan.manisingh2025@vitstudent.ac.in</a>'+
 '<div class="links">'+ext(github,'GitHub')+ext('https://www.linkedin.com/in/ishanmanisingh','LinkedIn')+ext('https://huggingface.co/CODE7X','Hugging Face')+ext('https://kaggle.com/ishanmanisinghcode7x','Kaggle')+'</div></aside></div>'+
 '<div class="cv"><h3>Experience & leadership</h3>'+
 '<article><b>AI Developer Intern · Lunorsoft Technologies</b><small>October 2026 – present</small><p>I work on AI features and backend improvements, including retrieval-augmented generation and model fine-tuning with LoRA and QLoRA.</p></article>'+
 '<article><b>Microsoft Innovations Club · AI/ML project cycle co-lead</b><small>2025 – present</small><p>I contributed to the academic assistant, game showcases and workshops, including teaching PPO to over 120 students at TechnoVIT 2026.</p></article>'+
 '<article><b>IEEE Computer Society · Technical member</b><small>2025 – present</small><p>I helped organise PatchFest for 100+ participants and reviewed their open-source pull requests.</p></article>'+
 '<h3>Open source</h3><p>My contributions include a '+ext('https://github.com/roboflow/supervision/pull/3108','colour parsing fix')+' in Roboflow Supervision and fixes for '+ext('https://github.com/Haoming02/sd-webui-forge-classic/pull/1611','attention precision')+' and '+ext('https://github.com/Haoming02/sd-webui-forge-classic/pull/1612','callback order')+' in Forge.</p>'+
 '<h3>Competitions</h3><p>Second in FinTech and top ten overall at Recursion Edition II, TechnoVIT 2026. Top ten in E-thletics and BizQuiz at IIT Madras E-Summit 2026.</p>'+
 '<h3>Tools I use</h3><p>Python, C, C++, Go, JavaScript, PyTorch, OpenCV, Gymnasium, FastAPI, Redis, PostgreSQL, Docker and Linux.</p></div>';
}
function controls(items){
 return '<div class="controls"><div class="filters">'+items.map(x=>'<button data-filter="'+x+'" aria-pressed="'+(x===filter)+'">'+x+'</button>').join('')+
 '</div><input aria-label="Search '+page+'" type="search" placeholder="Search '+page+'"></div><div id="listing"></div>';
}
function listing(){
 const isProject = page==='projects';
 const items = isProject ? projects : references;
 const rows = items.map((x,i)=>({x,i})).filter(({x})=>
 (filter==='All'||filter===x.type||(filter==='Pinned'&&pinned(x)))&&Object.values(x).join(' ').toLowerCase().includes(q));
 if(!isProject) rows.sort((a,b)=>Number(pinned(b.x))-Number(pinned(a.x)));
 $('#listing').innerHTML = '<div role="status" class="result">'+rows.length+' '+(isProject?'projects':'references')+'</div><div class="tiles">'+rows.map(({x,i})=>{
 if(isProject) return '<article class="tile"><div class="row">'+symbol(x.icon)+'<small>'+esc(x.status || 'Public repository')+'</small></div><h3><button data-project="'+i+'">'+esc(x.title)+'</button></h3><p>'+esc(x.summary)+'</p><footer><small>'+esc(x.tools)+'</small>'+(x.repo?ext(github+'/'+x.repo,'Code'):'<button data-project="'+i+'">Details ↗</button>')+'</footer></article>';
 const star=pinned(x);
 return '<article class="tile pin"><div class="row"><small>'+esc(x.type)+'</small><button class="star" data-pin="'+i+'" aria-pressed="'+star+'" aria-label="'+(star?'Unpin ':'Pin ')+esc(x.title)+'">'+(star?'★':'☆')+'</button></div><h3>'+ext(x.url,x.title)+'</h3><small>'+esc(x.author)+'</small><p>'+esc(x.note)+'</p></article>';
 }).join('')+'</div>'+(!rows.length?'<p class="empty">No matches. <button data-reset>Clear filters</button></p>':'');
}
function blog(){
 return title('Notes from my projects','Blog')+'<div class="posts">'+posts.map((p,i)=>
 '<a class="post" href="#blog/'+encodeURIComponent(p.id)+'"><small>'+esc(p.topic)+'</small><h3>'+esc(p.title)+'</h3><p>'+esc(p.summary)+'</p><span aria-hidden="true">↗</span></a>').join('')+'</div>';
}
function openSource(){
 const merged = oss.filter(p=>p.status==='merged').length;
 const open = oss.length-merged;
 return title('Pull requests & upstream fixes','Open source')+
 '<p class="oss-intro">I contribute small, focused fixes to the open-source tools I use. These are the pull requests I have authored so far; merged fixes ship in the projects’ releases, and one is awaiting maintainer review.</p>'+
 '<div class="result">'+oss.length+' pull requests · '+merged+' merged'+(open?' · '+open+' open':'')+'</div>'+
 '<div class="tiles">'+oss.map(x=>{
  const isMerged = x.status==='merged';
  return '<article class="tile oss-card"><div class="row"><span class="oss-project">'+symbol(x.icon)+esc(x.project)+'</span><span class="oss-status '+(isMerged?'is-merged':'is-open')+'">'+(isMerged?'Merged':'Open')+'</span></div>'+
  '<h3>'+ext(x.url,x.title)+'</h3>'+
  '<p>'+esc(x.summary)+'</p>'+
  '<footer><small>'+esc(x.note)+' · '+esc(x.date)+'</small>'+ext(x.url,'PR #'+x.pr)+'</footer></article>';
 }).join('')+'</div>';
}
function article(p){
 return '<article class="article"><a href="#blog">← All posts</a>'+title(esc(p.topic),esc(p.title))+p.paragraphs.map(t=>'<p>'+esc(t)+'</p>').join('')+'<a href="#projects">Browse projects ↗</a></article>';
}
function showDialog(name,html){
 $('#reader-title').textContent=name;
 reading.innerHTML=html;
 reader.showModal();
 reading.scrollTop=0;
}
function showPDF(){
 showDialog('Ishan Mani Singh · Résumé','<div class="pdfbar">'+ext(pdf,'Open PDF')+'<a href="'+pdf+'" download>Download ↓</a><button data-zoom>Zoom in</button></div><div class="paper">'+
 [1,2,3].map(n=>'<img loading="'+(n===1?'eager':'lazy')+'" alt="Résumé page '+n+' of 3" src="resume/page-'+n+'.png">').join('')+'</div>');
}
function drawRoute(){
 const [route,slug]=location.hash.slice(1).split('/');
 page = Object.hasOwn(labels,route)?route:'home';
 const home=page==='home';
 if(reader.open)reader.close();
 document.body.dataset.route=page;
 document.title=labels[page]+' · CODE7X — Ishan Mani Singh';
 document.querySelectorAll('nav a').forEach(el=>el.hash==='#'+page?el.setAttribute('aria-current','page'):el.removeAttribute('aria-current'));
 $('#landing').hidden=!home;sheet.hidden=home;
 filter='All';q='';
 let html='';
 if(page==='projects')html=title('Engineering & experiments','Projects')+controls(['All','AI','Systems','Simulation','Vision']);
 if(page==='research')html=title('Papers & repositories','Research shelf')+'<p class="intro">Sources behind my projects. Star a reference to keep it at the top on this device.</p>'+controls(['All','Pinned','Paper','Repository']);
 if(page==='info')html=info();
 if(page==='oss')html=openSource();
 if(page==='blog'){
   const p=posts.find(x=>encodeURIComponent(x.id)===slug);
   html=p?article(p):blog();
   if(p)document.title=p.title+' · CODE7X';
 }
 sheet.innerHTML=html;
 if($('#listing'))listing();
 sheet.scrollTop=0;
 if(!home)sheet.focus({preventScroll:true});
 const active=home?$('#landing'):sheet;
 if(!reduced.matches && active.animate) active.animate([{opacity:.25,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'});
 motion();
}
function motion(){
 scheduled=false;
 const t=page==='home'?0:.38+.62*sheet.scrollTop/Math.max(1,sheet.scrollHeight-sheet.clientHeight);
 document.querySelector('.pane').style.setProperty('--move',reduced.matches?0:t);
}
sheet.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(motion)}},{passive:true});
sheet.addEventListener('input',e=>{ if(e.target.type==='search'){q=e.target.value.toLowerCase().trim();listing();motion()} });
document.addEventListener('click',e=>{
 const el=e.target.closest('button');
 if(e.target===reader)reader.close();
 if(!el)return;
 const d=el.dataset;
 if(el.id==='close')reader.close();
 if('resume' in d)showPDF();
 if('zoom' in d) el.textContent=$('.paper').classList.toggle('zoom')?'Fit width':'Zoom in';
 if('project' in d){
  const p=projects[d.project];
  showDialog(p.title,'<div class="description"><small>'+esc(p.tools)+'</small><p>'+esc(p.detail)+'</p><div class="links">'+(p.repo?ext(github+'/'+p.repo,'View on GitHub'):'')+(p.post?'<a href="#blog/'+p.post+'">Read project notes ↗</a>':'')+'</div></div>');
 }
 if('filter' in d || 'reset' in d){
  filter=d.filter||'All';
  if('reset' in d){q='';$('input[type=search]').value=''}
  document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===filter));
  listing();motion();
 }
 if('pin' in d){
  const item=references[d.pin];choices[item.id]=!pinned(item);
  try{localStorage.setItem(pref,JSON.stringify(choices))}catch{}
  listing();motion();
  document.querySelector('[data-pin="'+d.pin+'"]')?.focus({preventScroll:true});
 }
});
reader.addEventListener('close',()=>{if(!reader.open)reading.replaceChildren()});
addEventListener('hashchange',drawRoute);
reduced.addEventListener('change',motion);
drawRoute();

/* React to the angle of the glass, leaving the room and text stationary. */
const pane = $('.pane');
let pointerFrame = 0, px = 0, py = 0;
function followLight(){
  pointerFrame=0;
  pane.style.setProperty('--px',px+'px');
  pane.style.setProperty('--py',py+'px');
}
addEventListener('pointermove',event=>{
  if(event.pointerType!=='mouse'||reduced.matches||reader.open)return;
  px=Math.round((.5-event.clientX/innerWidth)*18);
  py=Math.round((.5-event.clientY/innerHeight)*14);
  if(!pointerFrame) pointerFrame=requestAnimationFrame(followLight);
},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>{px=py=0;followLight()});
/* A wheel over the frame also scrolls the content. Do not intercept browser zoom. */
addEventListener('wheel',e=>{
  if(reader.open||e.ctrlKey||e.metaKey||e.target.closest('#sheet,dialog')||sheet.hidden)return;
  sheet.scrollTop+=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?sheet.clientHeight:1);
},{passive:true});
