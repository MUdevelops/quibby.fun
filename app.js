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
if($('draw')){
 const {a,b,t,p,m}=JSON.parse($('data').textContent)
 let deck=[],n=0,run,until,left,last
 function stop(){clearInterval(run);run=null}
 function show(){ $('timer').textContent=$('timed').checked?(left?Math.ceil(left/1000)+'s':'Time’s up!'):'' }
 function reset(){stop();left=t*1000;$('start').hidden=!$('timed').checked;$('start').textContent='Start timer';$('reset').hidden=true;show()}
 function tick(){left=Math.max(0,until-Date.now());show();if(!left){stop();$('start').textContent='Play again'}}
 $('draw').onclick=()=>{
  if(!deck.length){
   deck=a.flatMap(x=>b.map(y=>p+x+m+y))
   for(let i=deck.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
   if(deck.at(-1)===last)deck.reverse()
   n=0
  }
  last=deck.pop();$('prompt').textContent=last;$('round').textContent='Card '+(++n)+' of '+(n+deck.length)
  $('draw').textContent=deck.length?'Next card →':'Shuffle again';reset()
 }
 $('start').onclick=()=>{
  if(run){tick();stop();if(left)$('start').textContent='Resume';return}
  if(!left)left=t*1000
  until=Date.now()+left;run=setInterval(tick,100);tick();$('start').textContent='Pause';$('reset').hidden=false
 }
 $('reset').onclick=reset;$('timed').onchange=()=>{if(n)reset()}
 document.addEventListener('visibilitychange',()=>{if(run)tick()})
 function addPlayer(){
  const i=$('scores').childElementCount+1,row=document.createElement('div')
  row.className='row'
  row.innerHTML='<input maxlength="28" aria-label="Player '+i+' name" value="Player '+i+'"><button aria-label="Subtract from player '+i+'">−</button><output>0</output><button aria-label="Add to player '+i+'">+</button>'
  const [minus,plus]=row.querySelectorAll('button'),score=row.querySelector('output')
  minus.onclick=()=>score.value=Math.max(0,Number(score.value)-1)
  plus.onclick=()=>score.value=Number(score.value)+1
  $('scores').append(row);$('add').disabled=i>=12
 }
 addPlayer();addPlayer();$('add').onclick=addPlayer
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
}
