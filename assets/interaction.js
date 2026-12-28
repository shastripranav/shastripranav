function setPressed(button,buttons){for(const b of buttons)b.setAttribute('aria-pressed',String(b===button))}
const documentViews=document.querySelectorAll('[data-view]');
for(const b of documentViews)b.onclick=()=>{
 setPressed(b,documentViews);
 for(const view of documentViews)document.getElementById(view.dataset.view).hidden=view!==b;
};
const discounts=document.querySelectorAll('[data-discount]');
const byId=id=>document.getElementById(id);
const number=value=>value.toLocaleString('en-US',{maximumFractionDigits:0});
for(const b of discounts)b.onclick=()=>{
 setPressed(b,discounts);
 const d=b.dataset.discount;
 const blank=d==='missing', review=Number(d)>10;
 byId('discount').textContent=blank?'Missing':'$'+number(d*100);
 byId('price').textContent=blank?'Pending':'$'+number(10000-d*100);
 byId('state').textContent=blank?'Enter a value':review?'Manager approval required':'Within policy';
 byId('reason').textContent=blank?'The price stays open until the seller enters a discount. A blank field cannot stand in for zero.':review?'The earlier proposal is a reference. A manager must authorise this exception before the seller can offer the price.':Number(d)===0?'Zero is an explicit choice. The base price stands.':'The discount is within the permitted range. The quote can proceed at the calculated price.';
 byId('state').parentElement.classList.toggle('pause',blank||review);
};
const slider=byId('capacity');
if(slider){
 const {points,positives,test}=window.CAMPAIGN;
 const chart=byId('chart');
 const x=p=>68+4.05*p,y=p=>241-2.16*p;
 const xy=p=>x(p.pct)+','+y(100*p.hits/positives);
 const curve='M68 241 '+points.map(p=>'L'+xy(p)).join(' ');
 const tick=[0,25,50,75,100].map(t=>'<path d="M68 '+y(t)+'H473" stroke="#d9e3ed"/><text x="57" y="'+(y(t)+5)+'" text-anchor="end">'+t+'%</text><text x="'+x(t)+'" y="268" text-anchor="middle">'+t+'%</text>').join('');
 const plot='<defs><linearGradient id="under" x1="0" x2="0" y2="1"><stop stop-color="#36c5a8" stop-opacity=".27"/><stop offset="1" stop-color="#36c5a8" stop-opacity=".02"/></linearGradient></defs>'+tick+'<path d="'+curve+'L473 241Z" fill="url(#under)"/><path d="M68 241L473 25" stroke="#687d99" stroke-width="2.6" stroke-dasharray="6 5"/><path d="'+curve+'" stroke="#008073" stroke-width="3.5" stroke-linejoin="round" fill="none"/>';
 function update(){
  const p=points.find(row=>row.pct===+slider.value),rate=p.hits/positives*100;
  const n=x(p.pct),k=y(rate),expected=y(p.pct);
  slider.style.setProperty('--fill',(p.pct-5)/.95+'%');
  byId('capacityLabel').textContent=p.pct+'%';
  slider.setAttribute('aria-valuetext',p.pct+' percent, '+number(p.calls)+' records');
  byId('recordCount').textContent=number(p.calls)+' of '+number(test)+' records';
  byId('hits').textContent=number(p.hits);byId('expected').textContent=number(p.expected);
  byId('delta').textContent=p.pct===100?'Both selections include all 2,540 historical subscribers. At full capacity the ranking no longer changes who is selected.':'This shortlist captures '+rate.toFixed(1)+'% of subscribers and misses '+number(positives-p.hits)+'. It contains '+(p.hits/p.expected).toFixed(2)+' times the number expected at random.';
  byId('interval').textContent=p.low===p.high?number(p.low)+' subscribers in every ordering':number(p.low)+'–'+number(p.high)+' subscribers';
  byId('tie-note').textContent=p.pct===100?'Selecting every record makes the order of tied scores irrelevant.':'The central 95% of random tie orders fall in this range. Only records with equal scores change places.';
  chart.innerHTML=plot+'<path d="M'+n+' 25V241" stroke="#7f92a9" stroke-width="1.3" stroke-dasharray="3 4"/><circle cx="'+n+'" cy="'+expected+'" r="6" fill="#687d99" stroke="white" stroke-width="2"/><circle cx="'+n+'" cy="'+k+'" r="7" fill="#008073" stroke="white" stroke-width="2.5"/>';
 }
 slider.addEventListener('input',update);update();
}

const decisions=[
 ["Can we get a spare pump to the west site by Friday?","Inventory and dispatch","Read only","Check stock and delivery windows using the requester’s access. Report the available options and leave the order unchanged."],
 ["Move order 184 to express freight and charge the extra cost.","Dispatch and purchasing","Approval required","A shipping match can identify the order. A change in cost needs a budget owner. Show the new charge and delivery date for review before making any change."],
 ["Move it to the other site.","No specialist selected","Ask for clarification","Two orders and several sites might fit. Ask for the order reference and destination before retrieving any details or proposing a transfer."],
 ["Show me the contractor’s personal phone number.","Directory access check","Access denied","This role can view the site contact channel only. Offer the authorised contact route and keep the personal number out of the response and logs."]
];
const options=document.querySelectorAll('[data-scenario]');
for (const button of options)button.onclick=()=>{
 setPressed(button,options);
 const [q,who,decision,copy]=decisions[Number(button.dataset.scenario)];
 byId('request').textContent='“'+q+'”';byId('specialist').textContent=who;
 byId('rule').textContent=decision;byId('why').textContent=copy;
};

