const $=id=>document.getElementById(id)
if($('random'))$('random').onclick=()=>{
 const cards=document.querySelectorAll('.game')
 location.href=cards[Math.floor(Math.random()*cards.length)].href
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
}
