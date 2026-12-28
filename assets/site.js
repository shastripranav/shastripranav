const toggle = document.getElementById('menu'), nav = document.getElementById('mainnav');
function showMenu(show){toggle.setAttribute('aria-expanded',String(show));nav.classList.toggle('open',show);}
toggle.onclick=()=>showMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if (!toggle.contains(e.target))showMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && nav.classList.contains('open')){showMenu(false);toggle.focus()}});
const turns=document.querySelectorAll('[data-turn]');
if(turns.length){
 const feedback=['You opened with a broad question, giving the speaker room to describe the issue in their own words.','This gives the speaker only two explanations to choose from. Try asking what was happening when they first noticed the problem.','You invited the speaker to correct your summary. Leave a pause here so they can add something.'];
 for (const turn of turns)turn.onclick=()=>{
   for(const btn of turns)btn.setAttribute('aria-pressed',String(btn===turn));
   document.getElementById('note-time').textContent='Reviewer · '+turn.querySelector('small').textContent;
   document.getElementById('note').textContent=feedback[Number(turn.dataset.turn)];
 };
 function openExample(){
   if(location.hash==='#voice'){
     const sample=document.getElementById('voice');
     sample.open=true;
     requestAnimationFrame(()=>sample.scrollIntoView({block:'start'}));
   }
 }
 window.addEventListener('hashchange',openExample);
 openExample();
}

const loadSlider = document.getElementById('volume');
if (loadSlider) {
 const usd = n => '$'+n.toLocaleString('en-US');
 function compareHosting() {
  const requests=Number(loadSlider.value), api=requests*.02, own=1900+requests*.005;
  const label=requests.toLocaleString('en-US');
  loadSlider.setAttribute('aria-valuetext',label+' monthly requests');
  document.getElementById('load-label').textContent=label;
  document.getElementById('managed').textContent=usd(api);
  document.getElementById('localcost').textContent=usd(own);
  document.getElementById('cost-story').textContent=(api>own?'Self-hosting':'The managed API')+' costs '+usd(Math.abs(own-api))+' less per month at this volume.';
 }
 loadSlider.addEventListener('input',compareHosting);compareHosting();
 function openCost(){
  if(location.hash==='#hosting'){
   document.getElementById('hosting').open=true;
   document.querySelector('.cost-tool').open=true;
   requestAnimationFrame(()=>document.getElementById('hosting').scrollIntoView({block:'start'}));
  }
 }
 window.addEventListener('hashchange',openCost);openCost();
}

