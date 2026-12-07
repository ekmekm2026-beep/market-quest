(() => {
 const key="market-quest-dec7-checklist:v1";
 const tasks=[...document.querySelectorAll('input[data-task]')];
 let done={};try{done=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{}
 tasks.forEach(t=>t.checked=!!done[t.dataset.task]);
 const update=()=>{
  const count=tasks.filter(t=>t.checked).length,pct=Math.round(100*count/tasks.length);
  document.getElementById('progress-number').textContent=count+' / '+tasks.length;
  document.getElementById('percent').textContent=pct+'%';
  document.getElementById('progress-bar').style.width=pct+'%';
  document.querySelector('.track').setAttribute('aria-valuenow',count);
  document.querySelectorAll('.team-card').forEach(card=>{
   const ts=[...card.querySelectorAll('input')], c=ts.filter(t=>t.checked).length;
   card.querySelector('.team-progress').textContent=c+' / '+ts.length+' completed · 已勾選';
   card.querySelector('.mini-track div').style.width=100*c/ts.length+'%';
  });
  try{localStorage.setItem(key,JSON.stringify(Object.fromEntries(tasks.map(t=>[t.dataset.task,t.checked]))))}catch{}
 };
 tasks.forEach(t=>t.addEventListener('change',update));
 document.querySelectorAll('#filter button').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('#filter button').forEach(x=>{x.classList.toggle('selected',x===b);x.setAttribute('aria-pressed',String(x===b))});
  document.querySelectorAll('.team-card').forEach(card=>card.hidden=b.dataset.filter!=='all'&&card.dataset.team!==b.dataset.filter);
 }));
 document.getElementById('reset').addEventListener('click',()=>{if(confirm('清除目前瀏覽器的所有勾選？')){tasks.forEach(t=>t.checked=false);update()}});
 document.getElementById('print').addEventListener('click',()=>window.print());
 update();
})();
