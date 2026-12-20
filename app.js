const $=id=>document.getElementById(id)
for(const id of['random','random2'])if($(id))$(id).onclick=()=>{
 const cards=document.querySelectorAll('.game')
 location.href=cards[Math.floor(Math.random()*cards.length)].href
}
if($('splash')){
 const end=()=>{document.body.classList.add('sp-done');try{sessionStorage.setItem('qsplash','1')}catch(e){}}
 let seen=false;try{seen=sessionStorage.getItem('qsplash')}catch(e){}
 if(seen)document.body.classList.add('sp-done')
 else{$('splash').addEventListener('animationend',e=>{if(e.animationName==='spOut')end()});$('splash').onclick=end;addEventListener('keydown',end,{once:true})}
}

/* ===== Motion helpers (all effects are skipped when the visitor prefers reduced motion) ===== */
const RM=matchMedia('(prefers-reduced-motion: reduce)'),still=()=>RM.matches
const SRC=(document.currentScript||document.querySelector('script[src*="app.js"]')||{}).src||location.href
const BASE=new URL('assets/fx/',SRC).href
const SP=Array.from({length:12},(_,i)=>'spark-'+String(i+1).padStart(2,'0'))
const WH=['whoosh-01','whoosh-02','whoosh-03','whoosh-05','whoosh-06','whoosh-07']
const MASC=['star','ghost','square']
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)]
const mk=(n,cls)=>{const i=new Image();i.src=BASE+n+'.webp';i.alt='';i.decoding='async';i.draggable=false;i.setAttribute('aria-hidden','true');if(cls)i.className=cls;return i}
const preload=a=>a.forEach(n=>{new Image().src=BASE+n+'.webp'})
const later=(el,ms)=>setTimeout(()=>el.remove(),ms)
const redo=(el,c)=>{el.classList.remove(c);void el.offsetWidth;el.classList.add(c)}
const layer=h=>h.querySelector(':scope>.fx-layer')||h.appendChild(Object.assign(document.createElement('div'),{className:'fx-layer'+(h===document.body?' fx-fixed':'')}))
const clearFx=h=>{const l=h.querySelector(':scope>.fx-layer');if(l)l.replaceChildren()}
const at=(h,el)=>{const a=h.getBoundingClientRect(),b=el.getBoundingClientRect();return[(b.left+b.width/2-a.left)/a.width*100,(b.top+b.height/2-a.top)/a.height*100]}
const say=t=>{let l=$('fx-live');if(!l){l=document.createElement('div');l.id='fx-live';l.className='sr';l.setAttribute('role','status');document.body.append(l)}l.textContent=t}
const fx={
 sparks(h,x=50,y=50,n=6,spread=46){if(still())return;const L=layer(h);for(let i=0;i<n;i++){const s=mk(pick(SP),'fx-spark'),a=rnd(0,6.283),d=spread*rnd(.5,1.2);s.style.cssText=`left:${x}%;top:${y}%;--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d}px;--s:${rnd(18,34)}px;--r:${rnd(-50,50)}deg;animation-delay:${i*35}ms`;L.append(s);later(s,1200)}},
 whoosh(h,y=45){if(still())return;const L=layer(h);[[16,0],[84,180]].forEach(([x,r])=>{const w=mk(pick(WH),'fx-whoosh');w.style.cssText=`left:${x}%;top:${y}%;rotate:${r}deg;--w:${rnd(56,84)}px`;L.append(w);later(w,700)})},
 confetti(h,x=50,y=46,w=92){if(still())return;const c=mk('confetti-burst','fx-conf');c.style.cssText=`left:${x}%;top:${y}%;--w:${w}%`;layer(h).append(c);later(c,1400)},
 flash(h){if(still())return;const f=document.createElement('div');f.className='fx-flash';layer(h).append(f);later(f,700)},
 shake(el){if(still()||!el.animate)return;el.animate([{transform:'none'},{transform:'translateX(-9px) rotate(-1deg)'},{transform:'translateX(8px) rotate(1deg)'},{transform:'translateX(-6px)'},{transform:'translateX(4px)'},{transform:'none'}],{duration:480,easing:'ease-out'})},
 mascot(h,pose,life=1.9,bottom){if(still())return;const m=mk(pick(MASC)+'-'+pose,'fx-mascot'+(Math.random()<.5?' r':''));m.style.setProperty('--life',life+'s');if(bottom!=null)m.style.setProperty('--b',bottom+'px');layer(h).append(m);later(m,life*1000+100)},
 timesUp(h,el,s=h){this.shake(s);if(el)redo(el,'b-hot');if(still())return;this.flash(h);this.confetti(h,50,46,96);const t=mk('times-up','fx-tu');layer(h).append(t);later(t,2000);this.mascot(h,'shock')},
 float(row,out,name,cls='fx-float'){const b=mk(name,cls);b.style.left=out.offsetLeft+out.offsetWidth/2+'px';b.style.top=out.offsetTop-8+'px';row.append(b);later(b,1600)},
 countdown(h,done,cancelled){
  const ov=document.createElement('div');ov.className='fx-cd';ov.setAttribute('aria-hidden','true');layer(h).append(ov)
  const seq=['count-3','count-2','count-1','count-go'];let i=0,t,live=true
  const end=()=>{live=false;clearTimeout(t);ov.remove()}
  const step=()=>{if(!live)return;if(i>3){end();done();return}ov.replaceChildren(mk(seq[i],'fx-num'+(i>2?' go':'')));say(i<3?String(3-i):'Go!');if(i>2)fx.sparks(h,50,50,7,90);t=setTimeout(step,i>2?650:800);i++}
  ov.onclick=()=>{end();cancelled&&cancelled()}
  step();return{cancel:end}
 }
}
const leaders=(rows,val)=>{const v=rows.map(val),max=Math.max(...v),lead=max>0&&v.filter(x=>x===max).length<v.length;rows.forEach((r,i)=>r.classList.toggle('lead',lead&&v[i]===max))}
const cdOn=()=>{const c=$('cdon');return c?c.checked:true}
const idle=f=>(window.requestIdleCallback||setTimeout)(f)

if($('draw')){
 const {a,b,t,p,m}=JSON.parse($('data').textContent)
 let deck=[],n=0,run,until,left=t*1000,last,duration=t,paused=false,lastSecs=-1,cdCtl=null
 const minimum=Math.min(t,15)
 const panel=$('draw').closest('.panel'),prompt=$('prompt'),timerEl=$('timer'),startBtn=$('start'),resetBtn=$('reset')

 /* extra controls: 3-2-1 toggle, progress bar, morphing start icon */
 timerEl.classList.add('timer-el')
 const bar=document.createElement('div');bar.className='tbar';bar.setAttribute('aria-hidden','true');bar.innerHTML='<i></i>';$('clock-controls').after(bar)
 const timedLab=$('timed').parentElement,opts=document.createElement('span'),cdLab=document.createElement('label')
 opts.className='opts';cdLab.title='Play a 3-2-1 countdown before the timer starts';cdLab.innerHTML='<input id="cdon" type="checkbox" checked> Countdown'
 timedLab.before(opts);opts.append(cdLab,timedLab)
 try{$('cdon').checked=localStorage.getItem('qcd')!=='0'}catch(e){}
 $('cdon').onchange=()=>{try{localStorage.setItem('qcd',$('cdon').checked?'1':'0')}catch(e){}}
 const ico=document.createElement('span'),lab=document.createElement('span')
 ico.className='ico';ico.dataset.i='play';ico.setAttribute('aria-hidden','true');ico.innerHTML='<i></i><i></i>'
 startBtn.replaceChildren(ico,lab)
 const setStart=(l,i)=>{lab.textContent=l;ico.dataset.i=i}
 setStart('Start timer','play')

 function stop(){clearInterval(run);run=null}
 function bump(c){['b-up','b-down','b-tick','b-hot','b-rew'].forEach(x=>timerEl.classList.remove(x));void timerEl.offsetWidth;if(c)timerEl.classList.add(c)}
 function show(kind){
  const on=$('timed').checked
  $('clock-controls').hidden=!on;bar.hidden=!on;cdLab.hidden=!on
  const secs=Math.ceil(left/1000),hot=!!run&&left>0&&secs<=5
  timerEl.textContent=left?secs+'s':'Time’s up!'
  $('less-time').disabled=duration<=minimum || (left>0 && left<=Math.min(15,duration-minimum)*1000)
  timerEl.classList.toggle('hot',hot);bar.classList.toggle('hot',hot)
  timerEl.classList.toggle('paused',paused);bar.classList.toggle('paused',paused)
  bar.style.setProperty('--p',Math.max(0,Math.min(1,left/(duration*1000))))
  if(kind)bump(kind);else if(secs!==lastSecs&&run&&left>0)bump(hot?'b-hot':'b-tick')
  lastSecs=secs
 }
 function cancelCd(){if(!cdCtl)return;cdCtl.cancel();cdCtl=null;setStart('Start timer','play');resetBtn.hidden=true}
 function reset(anim){
  stop();cancelCd();paused=false;clearFx(panel);left=duration*1000;lastSecs=-1
  startBtn.hidden=!n||!$('timed').checked;setStart('Start timer','play');resetBtn.hidden=true
  if(anim&&!still()){bar.classList.add('rew');setTimeout(()=>bar.classList.remove('rew'),650)}
  show(anim?'b-rew':'')
 }
 function adjust(direction){
  if(run)tick()
  const next=direction>0?(Math.floor(duration/15)+1)*15:Math.max(minimum,(Math.ceil(duration/15)-1)*15)
  const delta=(next-duration)*1000
  if(left && left+delta<=0)return
  duration=next
  if(!left){reset();return}
  left+=delta
  if(run)until+=delta
  show(direction>0?'b-up':'b-down')
 }
 $('less-time').onclick=()=>adjust(-1)
 $('more-time').onclick=()=>adjust(1)
 show()
 function tick(){left=Math.max(0,until-Date.now());show();if(!left){stop();paused=false;setStart('Play again','play');fx.timesUp(panel,timerEl)}}

 /* drawing a card: card back shakes, flips, new prompt springs in */
 let tok=0
 function showCard(text,reshuffled,lastCard){
  const id=++tok,fresh=()=>{const s=document.createElement('span');s.className='pt';s.textContent=text;return s}
  if(still()){prompt.replaceChildren(fresh());return}
  prompt.querySelectorAll('.cb').forEach(e=>e.remove())
  for(const c of prompt.children)c.classList.add('pt-out')
  const cb=mk(reshuffled?'card-shuffle':'card-back','cb'+(reshuffled?' cb-shuffle':''));prompt.append(cb)
  setTimeout(()=>{
   if(id!==tok)return
   cb.classList.add('cb-flip')
   setTimeout(()=>{
    if(id!==tok)return
    cb.remove();const s=fresh();s.classList.add('pt-in');prompt.replaceChildren(s)
    const [x,y]=at(panel,prompt);fx.sparks(panel,x,y-6,5,Math.min(90,panel.offsetWidth*.26));fx.whoosh(panel,y)
    if(lastCard){fx.confetti(panel,50,y,90);fx.mascot(panel,'cheer',2,panel.getBoundingClientRect().bottom-prompt.getBoundingClientRect().bottom)}
   },140)
  },reshuffled?900:520)
 }
 $('draw').onclick=()=>{
  let reshuffled=false
  if(!deck.length){
   reshuffled=n>0
   deck=a.flatMap(x=>b.map(y=>p+x+m+y))
   for(let i=deck.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
   if(deck.at(-1)===last)deck.reverse()
   n=0
  }
  last=deck.pop();$('round').textContent='Card '+(++n)+' of '+(n+deck.length);redo($('round'),'roll')
  $('draw').textContent=deck.length?'Next card →':'Shuffle again'
  reset();showCard(last,reshuffled,!deck.length)
 }

 /* timer buttons */
 startBtn.onclick=()=>{
  if(cdCtl){cancelCd();return}
  if(run){tick();stop();if(left){paused=true;setStart('Resume','play')}show();return}
  const first=!paused
  if(!left)left=duration*1000
  const go=()=>{paused=false;clearFx(panel);until=Date.now()+left;run=setInterval(tick,100);lastSecs=-1;setStart('Pause','pause');resetBtn.hidden=false;tick()}
  if(first&&cdOn()&&!still()){
   clearFx(panel);show();setStart('Cancel','stop');resetBtn.hidden=false
   cdCtl=fx.countdown(panel,()=>{cdCtl=null;go()},()=>{cdCtl=null;setStart('Start timer','play');resetBtn.hidden=true})
  }else go()
 }
 resetBtn.onclick=()=>reset(true);$('timed').onchange=()=>reset()
 addEventListener('keydown',e=>{if(e.key==='Escape')cancelCd()})
 document.addEventListener('visibilitychange',()=>{if(run)tick()})

 /* scoreboard */
 function addPlayer(init){
  const i=$('scores').childElementCount+1,row=document.createElement('div'),mc=MASC[(i-1)%3]
  row.className='row score-row'+(init?'':' enter')
  row.innerHTML='<span class="avw"><img class="av" alt="" width="38" height="38" src="'+BASE+mc+'-idle.webp"><img class="crown" alt="" width="26" height="21" src="'+BASE+'crown.webp"></span><input maxlength="28" aria-label="Player '+i+' name" value="Player '+i+'"><button aria-label="Subtract from player '+i+'">−</button><output>0</output><button aria-label="Add to player '+i+'">+</button>'
  const [minus,plus]=row.querySelectorAll('button'),score=row.querySelector('output'),av=row.querySelector('.av')
  const change=d=>{
   const v=Math.max(0,Number(score.value)+d);if(v===Number(score.value))return
   score.value=v
   if(!still()){
    redo(score,d>0?'roll-up':'roll-down');fx.float(row,score,d>0?'plus-one':'minus-one')
    av.src=BASE+mc+(d>0?'-cheer':'-shock')+'.webp';redo(av,'hop');clearTimeout(row._t);row._t=setTimeout(()=>{av.src=BASE+mc+'-idle.webp'},850)
    if(d>0&&v%5===0)fx.float(row,score,'medal','fx-medal')
   }
   leaders([...$('scores').children],r=>Number(r.querySelector('output').value))
  }
  minus.onclick=()=>change(-1);plus.onclick=()=>change(1)
  $('scores').append(row);$('add').disabled=i>=12
 }
 addPlayer(true);addPlayer(true);$('add').onclick=()=>addPlayer()
 $('print').onclick=()=>{
  const cards=a.flatMap(x=>b.map(y=>p+x+m+y)),grid=document.createElement('div')
  $('paper').replaceChildren(document.querySelector('h1').cloneNode(true),document.querySelector('.rules p').cloneNode(true),grid)
  for(let i=0;i<12;i++){
   const item=document.createElement('span')
   item.textContent=cards.splice(Math.floor(Math.random()*cards.length),1)[0]
   grid.append(item)
  }
  window.print()
 }
 idle(()=>preload(['card-back','count-3','count-2','count-1','count-go',...SP,...WH]))
 addEventListener('pointerdown',()=>preload(['card-shuffle','times-up','confetti-burst','plus-one','minus-one','crown','medal',...MASC.flatMap(x=>[x+'-cheer',x+'-shock'])]),{once:true})
}

/* ===== Standalone party-game-timer page: layer motion on top of its own script ===== */
if($('qclock')){
 const clock=$('qclock'),st=$('qd'),btn=$('qstart'),len=$('qlength'),host=clock.closest('.qtool'),fxh=document.body
 clock.classList.add('timer-el')
 const bar=document.createElement('div');bar.className='tbar';bar.setAttribute('aria-hidden','true');bar.innerHTML='<i></i>';clock.after(bar)
 const cdLab=document.createElement('label');cdLab.className='cdlab';cdLab.innerHTML='<input id="cdon" type="checkbox" checked> 3-2-1 countdown before start';len.parentElement.after(cdLab)
 try{$('cdon').checked=localStorage.getItem('qcd')!=='0'}catch(e){}
 $('cdon').onchange=()=>{try{localStorage.setItem('qcd',$('cdon').checked?'1':'0')}catch(e){}}
 let last=-1,ctl=null,prev='Start',bypass=false
 const bump=c=>{['b-tick','b-hot','b-rew'].forEach(x=>clock.classList.remove(x));void clock.offsetWidth;clock.classList.add(c)}
 const sync=()=>{
  const m=/^(\d+)s/.exec(clock.textContent);if(!m)return
  const s=+m[1],total=+len.value,label=btn.textContent,running=label==='Pause',hot=running&&s>0&&s<=5
  bar.style.setProperty('--p',Math.min(1,s/total))
  clock.classList.toggle('hot',hot);bar.classList.toggle('hot',hot)
  clock.classList.toggle('paused',label==='Resume');bar.classList.toggle('paused',label==='Resume')
  if(s!==last){
   if(last>=0&&!still()){
    if(s===total&&last<total){bar.classList.add('rew');setTimeout(()=>bar.classList.remove('rew'),650);bump('b-rew')}
    else if(running)bump(hot?'b-hot':'b-tick')
   }
   last=s
  }
 }
 const mo=new MutationObserver(sync);mo.observe(clock,{childList:true,characterData:true,subtree:true});mo.observe(btn,{childList:true,characterData:true,subtree:true})
 new MutationObserver(()=>{if(/Time/.test(st.textContent))fx.timesUp(fxh,clock,host)}).observe(st,{childList:true,characterData:true,subtree:true})
 const abort=()=>{if(!ctl)return;ctl.cancel();ctl=null;btn.textContent=prev}
 btn.addEventListener('click',e=>{
  if(bypass)return
  if(ctl){e.stopImmediatePropagation();abort();return}
  const l=btn.textContent
  if(l==='Pause'||l==='Resume'||!cdOn()||still())return
  e.stopImmediatePropagation();clearFx(fxh);prev=l;btn.textContent='Cancel'
  ctl=fx.countdown(fxh,()=>{ctl=null;btn.textContent=prev;bypass=true;btn.click();bypass=false;clearFx(fxh)},()=>{ctl=null;btn.textContent=prev})
 },true)
 $('qreset').addEventListener('click',()=>{abort();clearFx(fxh)},true);len.addEventListener('change',abort,true)
 addEventListener('keydown',e=>{if(e.key==='Escape')abort()})
 const teams=[...document.querySelectorAll('.team')]
 teams.forEach(row=>{
  const span=row.querySelector('span'),ci=mk('crown','crown-i');let prevV=+span.textContent
  row.querySelector('strong').after(ci)
  new MutationObserver(()=>{
   const v=+span.textContent,d=v-prevV;prevV=v
   if(d&&!still()){
    redo(span,d>0?'roll-up':'roll-down')
    if(Math.abs(d)===1)fx.float(row,span,d>0?'plus-one':'minus-one')
    if(d>0&&v%5===0)fx.float(row,span,'medal','fx-medal')
   }
   leaders(teams,r=>+r.querySelector('span').textContent)
  }).observe(span,{childList:true,characterData:true,subtree:true})
 })
 sync();idle(()=>preload(['count-3','count-2','count-1','count-go','times-up','confetti-burst','plus-one','minus-one','crown','medal',...SP,...MASC.map(x=>x+'-shock')]))
}

/* ===== Promo: copy email ===== */
document.querySelectorAll('.copy-mail').forEach(btn=>{
 const label=btn.textContent
 btn.onclick=async()=>{
  const mail=btn.dataset.mail
  try{await navigator.clipboard.writeText(mail)}catch(e){const t=document.createElement('textarea');t.value=mail;t.style.cssText='position:fixed;opacity:0';document.body.append(t);t.select();try{document.execCommand('copy')}catch(_){}t.remove()}
  btn.textContent='Copied ✓';btn.classList.add('ok')
  const host=btn.closest('.promo-card');if(host){const [x,y]=at(host,btn);fx.sparks(host,x,y,7,64)}
  clearTimeout(btn._t);btn._t=setTimeout(()=>{btn.textContent=label;btn.classList.remove('ok')},1900)
 }
})

/* ===== Scroll reveals + footer peek ===== */
if('IntersectionObserver' in window&&!still()){
 document.documentElement.classList.add('js-fx')
 const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return
  const el=e.target;io.unobserve(el)
  if(el.tagName==='FOOTER'){el.classList.add('seen');return}
  el.classList.add('in');setTimeout(()=>el.classList.remove('rv','in'),1400+(parseInt(el.style.getPropertyValue('--d'))||0))
 }),{threshold:.12,rootMargin:'0px 0px -6% 0px'})
 document.querySelectorAll('.game,.sizes a,.steps>div,.feats>div,.occ a,#guides .grid a,.promo-card,.faq details,.cta>div').forEach(el=>{
  el.classList.add('rv');el.style.setProperty('--d',[].indexOf.call(el.parentElement.children,el)%4*80+'ms');io.observe(el)
 })
 const f=document.querySelector('footer');if(f)io.observe(f)
}
