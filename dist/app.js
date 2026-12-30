'use strict';
const el=id=>document.getElementById(id), value=id=>Number(el(id).value);
const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
function payment(p,r,n){const m=r/1200; return n===0?0:m===0?p/n:p*m/(1-Math.pow(1+m,-n));}
function remaining(p,r,n,k){const m=r/1200, pay=payment(p,r,n);return Math.max(0,m===0?p-pay*k:p*Math.pow(1+m,k)-pay*(Math.pow(1+m,k)-1)/m);}
function set(id,v){el(id).textContent=v}
function mortgage(){const price=value('mp'),down=value('md'),fee=value('mf');if(price<=0||down>price){set('merror','Enter a positive home price and down payment no greater than the price.');return;}set('merror','');const pi=payment(price-down+fee,value('mr'),value('mt')*12),ti=(value('mx')+value('mi'))/12,hoa=value('mh');set('m-total',money(pi+ti+hoa));set('m-pi',money(pi));set('m-ti',money(ti));set('m-hoa',money(hoa));}
function rentBuy(){const p=value('rp'),d=value('rd'),r=value('ri'),y=value('ry'),loan=p-d+value('rf');if(p<=0||d>p){set('rerror','Enter a positive home price and down payment no greater than the price.');return;}set('rerror','');let rent=0;for(let i=0;i<y;i++)rent+=value('rr')*12*Math.pow(1+value('rg')/100,i);const monthly=payment(loan,r,360)+(value('rx')+value('rn')+p*value('ru')/100)/12+value('rh');const home=p*Math.pow(1+value('ra')/100,y),balance=remaining(loan,r,360,y*12),equity=home-balance,proceeds=equity-home*value('rs')/100,cash=d+value('rc'),net=cash+monthly*y*12-proceeds;set('r-period',y+'-year comparison');set('r-rent',money(rent));set('r-equity',money(equity));set('r-month',money(monthly));set('r-cash',money(cash));set('r-net',money(net));const dif=rent-net;set('r-verdict',Math.abs(dif)<1?'Estimated costs are approximately equal.':dif>0?'Under these assumptions, owning costs about '+money(dif)+' less after sale.':'Under these assumptions, renting costs about '+money(-dif)+' less.');}
el('mortgage-form').addEventListener('submit',e=>{e.preventDefault();mortgage()});el('rent-form').addEventListener('submit',e=>{e.preventDefault();rentBuy()});el('dealbutton').addEventListener('click',()=>{el('mp').value=250000;el('md').value=0;mortgage()});mortgage();rentBuy();
const titles={VA:'VA loan benefits',RB:'Rent vs. buy',WE:'Building wealth through homeownership'};
function make(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e}
function showArticle(a){const target=el('article-detail');target.replaceChildren();target.append(make('p','eyebrow',a.category));const img=make('img','dialog-image');img.src='assets/'+a.id+'.png';img.alt=a.title+' — VWP illustrative graphic';target.append(img,make('h2','',a.title));a.paras.forEach(p=>target.append(make('p','',p)));target.append(make('p','cta',a.cta),make('p','fine',a.disclaimer),make('h3','','Sources'));const ul=make('ul');a.refs.forEach(ref=>{const li=make('li'),link=make('a','',ref.name);link.href=ref.url;link.target='_blank';link.rel='noopener';li.append(link);ul.append(li)});target.append(ul);el('article-dialog').showModal();}
function showTopic(topic){const arr=window.VWP_ARTICLES.filter(a=>a.id.startsWith(topic));set('article-heading',titles[topic]);set('article-count',arr.length+' articles');const grid=el('articles');grid.replaceChildren();arr.forEach(a=>{const card=make('article','article-card');const pic=make('div','photo article-img');pic.style.setProperty('--photo',"url('assets/"+a.id+".png')");pic.setAttribute('role','img');pic.setAttribute('aria-label','Black-and-white illustrative photo for '+a.title);const body=make('div','cardbody');body.append(make('h3','',a.title));let preview=a.paras[0];if(preview.length>145)preview=preview.slice(0,142).replace(/\s+\S*$/,'')+'…';body.append(make('p','',preview));const b=make('button','','Read article');b.type='button';b.addEventListener('click',()=>showArticle(a));body.append(b);card.append(pic,body);grid.append(card);});document.querySelectorAll('[data-topic]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.topic===topic)))}
document.querySelectorAll('[data-topic]').forEach(b=>b.addEventListener('click',()=>showTopic(b.dataset.topic)));el('close-article').addEventListener('click',()=>el('article-dialog').close());showTopic('VA');
// The private preview intentionally does not collect data. Netlify production is enabled in the hosting package.
const lead=el('lead-form'),isLive=window.VWP_LEAD_MODE==='netlify';
el('lead-mode').hidden=isLive;
el('prefill-analysis').addEventListener('click',()=>{el('lead-rent').value=el('rr').value;el('lead-price').value=el('rp').value});
lead.addEventListener('submit',async e=>{
 e.preventDefault();const status=el('lead-status');status.classList.remove('error');
 if(!isLive){status.textContent='Preview only: the form layout is ready. Nothing has been sent or saved.';return;}
 const submit=lead.querySelector('button[type="submit"]');submit.disabled=true;status.textContent='Submitting your request…';
 try{
  const data=new URLSearchParams(new FormData(lead));if(!data.has('drip_opt_in'))data.set('drip_opt_in','no');
  const reply=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:data.toString()});
  if(!reply.ok)throw new Error('Submission unsuccessful');
  status.textContent='Thank you. Your analysis request has been received. If you opted in, you can receive the weekly educational emails once the campaign is active.';lead.reset();
 }catch(err){status.textContent='We could not confirm your request. Please try again later.';status.classList.add('error');}
 finally{submit.disabled=false;}
});
// Responsive navigation and landing cards
const navToggle=document.querySelector('.nav-toggle'), primaryNav=el('primary-nav');
function closeNav(){primaryNav.classList.remove('open');navToggle.setAttribute('aria-expanded','false')}
navToggle.addEventListener('click',()=>{const open=primaryNav.classList.toggle('open');navToggle.setAttribute('aria-expanded',String(open))});
primaryNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeNav));
document.querySelectorAll('[data-topic-link]').forEach(a=>a.addEventListener('click',()=>showTopic(a.dataset.topicLink)));
document.querySelectorAll('[data-region]').forEach(a=>a.addEventListener('click',()=>{const region=a.dataset.region;const city=region.startsWith('Killeen')?'Killeen':region;el('lead-city').value=city}));
function affordability(){
 const budget=value('ab'),costs=value('ac'),r=value('ar'),n=value('at')*12,down=value('ad'),fees=value('af');
 const pi=budget-costs;if(pi<=0){set('aerror','Monthly budget must exceed the estimated monthly taxes, insurance and HOA.');set('a-price','—');set('a-pi','—');return;}
 const principal=r===0?pi*n:pi*(1-Math.pow(1+r/1200,-n))/(r/1200);
 set('aerror','');set('a-price',money(Math.max(0,principal+down-fees)));set('a-pi',money(pi));
}
el('afford-form').addEventListener('submit',e=>{e.preventDefault();affordability()});affordability();
const tour=el('tour-form');el('tour-mode').hidden=isLive;
const tourDate=tour.elements.preferred_date;const today=new Date();tourDate.min=[today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');
document.querySelectorAll('[data-tour-interest]').forEach(a=>a.addEventListener('click',()=>{
 el('tour-source').value=a.dataset.tourSource;el('tour-interest').value=a.dataset.tourInterest;
}));
tour.addEventListener('submit',async e=>{
 e.preventDefault();const status=el('tour-status');status.classList.remove('error');
 if(!isLive){status.textContent='Preview only: no tour request has been sent or saved.';return;}
 const button=tour.querySelector('button[type=submit]');button.disabled=true;status.textContent='Submitting your request…';
 try{const resp=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(tour)).toString()});if(!resp.ok)throw Error('Submission unsuccessful');status.textContent='Thank you. Your tour request has been received. We will contact you to confirm availability.';tour.reset();}
 catch{status.textContent='We could not confirm your request. Please try again later.';status.classList.add('error');}finally{button.disabled=false;}
});
// Rotate three existing articles through a ten-week editorial cycle, without inventing new offers.
const week=Math.floor(Date.now()/(7*24*60*60*1000))%10;
const weeklyGrid=el('weekly-articles');
['VA','RB','WE'].forEach(topic=>{
 const a=window.VWP_ARTICLES.filter(x=>x.id.startsWith(topic))[week];if(!a)return;
 const card=make('article','article-card'),pic=make('div','photo article-img');pic.style.setProperty('--photo',"url('assets/"+a.id+".png')");pic.setAttribute('role','img');pic.setAttribute('aria-label','Illustrative photograph for '+a.title);
 const body=make('div','cardbody');body.append(make('h3','',a.title),make('p','',a.paras[0].slice(0,145).replace(/\s+\S*$/,'')+'…'));const b=make('button','','Read article');b.type='button';b.addEventListener('click',()=>showArticle(a));body.append(b);card.append(pic,body);weeklyGrid.append(card);
});
