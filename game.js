const $=s=>document.querySelector(s),app=$('#app'),modal=$('#modal'),key='pixelrush513v2'
let state=JSON.parse('{}'),saved=true
try{state=JSON.parse(localStorage.getItem(key)||'{}')}catch{saved=false}
let S={done:[],wrong:[],typed:[],time:0,sound:true,index:0,phase:0,run:null,best:null,...state}
function save(){try{localStorage.setItem(key,JSON.stringify(S))}catch{saved=false}}
let screen='home',audio,started=0,mode='learn',idx=0,typed='',paper=0,language=false,source='',pick='',toast='',checked=false,tab=0
const icon=(id)=>`<svg class="icon" viewBox="0 0 24 24" fill="${id==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[id]}</svg>`
const btn=(text,fn,cls='alt',ico='')=>`<button class="${cls}" onclick="${fn}">${ico?icon(ico):''}${text}</button>`
const ib=(i,fn,title)=>`<button title="${title}" aria-label="${title}" class="utility" onclick="${fn}">${icon(i)}</button>`
function fx(good=true){if(!S.sound)return;try{audio=audio||new AudioContext();audio.resume();let o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime;o.type='triangle';o.frequency.value=good?660:200;o.frequency.setValueAtTime(good?990:140,t+.062);g.gain.value=.08;g.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(g);g.connect(audio.destination);o.start();o.stop(t+.19)}catch{}}
function sound(el){S.sound=!S.sound;save();refreshIcons();fx()}
function refreshIcons(){if($('#tools'))$('#tools').innerHTML=['play','mock'].includes(screen)?ib(S.sound?'volume-2':'volume-x','sound()','Toggle sound')+ib('circle-help','help()','How to play'):tools()}
function tools(){return ib(S.sound?'volume-2':'volume-x','sound()','Toggle sound')+ib(document.fullscreenElement?'minimize':'maximize','full()','Toggle fullscreen')+'<span class="sep"></span>'+ib('circle-help','help()','How to play')}
async function full(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{popup('Fullscreen unavailable','Open the game in a separate browser tab or use your browser’s fullscreen shortcut.')}}
document.addEventListener('fullscreenchange',refreshIcons)
function popup(title,body,buttons=''){modal.innerHTML=`<div class="row"><h2>${title}</h2><div class="push">${ib('x','modal.close()','Close')}</div></div><p>${body}</p><div class="actions">${buttons||btn('Got it','modal.close()','primary')}</div>`;modal.showModal()}
function help(){popup('How to play',`Study for 48 minutes across six levels, then spend 12 minutes on the practice paper. The timer counts active play and pauses when you leave the tab. You can continue after an hour.<br><br>Study the example, type its core idea, then answer from memory. Typing ignores case. Correct red letters with Backspace. Enter advances when ready. Each typed sentence earns 10 XP and a solved check earns 20 XP, once each.<br><br>Choose any level. Review includes missed checks. Past papers includes all 26 prompts, paraphrased from your scans. Paper B has no visible year. The mock uses short checks as a proxy for written answers. Aim for 49/70, then 60/70.<br><br>${saved?'Progress saves in this browser.':'Storage is unavailable. Keep this page open.'}${S.time?' Current play time '+clock()+'.':''}`,btn('Back to game','modal.close()','primary')+btn('Reset progress','resetAsk()','ghost','rotate-ccw'))}
function resetAsk(){modal.close();popup('Clear progress?','This removes your XP, timer, practice results and progress on this device.',btn('Cancel','modal.close()')+btn('Clear all','resetAll()','primary'))}
function resetAll(){try{localStorage.removeItem(key)}catch{}location.reload()}
function clock(){return [Math.floor(S.time/60),S.time%60].map(n=>String(n).padStart(2,'0')).join(':')}
setInterval(()=>{if(!document.hidden&&!modal.open&&['play','mock'].includes(screen)){S.time++;if($('#clock'))$('#clock').textContent=clock();if(S.time%5===0)save();if(screen==='mock'&&S.run?.step>=0&&S.time-S.run.start===720)popup('12 minutes played','Finish the remaining questions at your own pace.');else if(S.time===3600)popup('One hour played','You can finish this round or check your progress in Review. Your answers are saved where browser storage is available.')}},1000)
window.addEventListener('pagehide',save)
function shell(s,html){
screen=s;let live=['play','mock'].includes(s)
app.innerHTML=`<header><div class="wrap bar"><button class="brand" onclick="home()" aria-label="Pixel Rush home"><canvas id="logo"></canvas><span>Pixel <em>Rush</em></span></button>${live?`<div class="row"><span class="clock" id="clock">${clock()}</span><span class="dim compact"> / 60:00</span>${ib('pause','pauseGame()','Pause game')}</div>`:`<nav class="menu">${[['Play','home()','gamepad-2','home'],['Past papers','libraryView()','book-open','paper'],['Review','review()','trophy','review']].map(([t,f,i,q])=>btn(t,f,s===q?'sel':'',i)).join('')}</nav>`}<div class="right" id="tools">${live?ib(S.sound?'volume-2':'volume-x','sound()','Toggle sound')+ib('circle-help','help()','How to play'):tools()}</div></div></header>${html}`
bot($('#logo'),true);window.scrollTo(0,0);save()}
function pauseGame(){popup('Paused','Your active time is '+clock()+'.',btn('Resume','modal.close()','primary','play')+btn('Level select','modal.close();home()','alt'))}
function group(i){return cards.map((c,n)=>c.level===i?n:-1).filter(n=>n>=0)}
const xp=()=>S.done.length*20+S.typed.length*10
const progress=(a,b)=>`<div class="track"><i style="width:${a/b*100}%"></i></div>`
function home(){
let finished=S.done.length===cards.length,open=S.done.length||S.time||S.index||S.phase
shell('home',`<main><div class="hero"><canvas id="sky" class="scene"></canvas><div class="wrap"><div class="intro"><div class="tag">BCA 513 &nbsp; / &nbsp; Computer Graphics</div><h1>MISSION <span>60</span></h1><div class="meta"><span>${icon('clock-3')}60 min</span><span>${icon('gamepad-2')}6 levels</span><span>${icon('trophy')}70 marks</span></div>${btn((S.run?'Resume mock':finished?'Start mock':open?'Resume game':'Start game')+' <kbd>Enter</kbd>','start()','primary start','play')}</div><canvas class="bot" id="heroBot"></canvas><span class="coin">✦</span><span class="coin second">✦</span><span class="coin third">✦</span></div></div>
<div class="wrap"><div class="row levelTitle"><h2>Level select</h2><div class="flex"><span>${levels.filter((l,i)=>group(i).every(x=>S.done.includes(x))).length} / 6 complete</span>${progress(S.done.length,cards.length)}</div></div>
<div class="levels">${levels.map(([name,desc,m,col],i)=>{let done=group(i).every(x=>S.done.includes(x)),current=!finished&&cards[S.index].level===i;return `<button onclick="level(${i})" class="tile ${current?'current':''}" style="--p:${col}"><span class="line">LVL 0${i+1} ${done?icon('check'):current?icon('play'):''}</span><canvas id="sprite${i}"></canvas><strong>${name}</strong><small>${icon('clock-3')}${m} min &nbsp;·&nbsp; ${group(i).length} rounds</small></button>`}).join('')}</div>
<div class="row footer"><div class="row"><b class="gold">${icon('zap')} ${xp()} XP</b><span>${S.done.length} / ${cards.length} rounds</span></div><div class="row push">${btn('Offline copy','downloadGame()','ghost','download')}${btn(S.run?'Resume mock':'Final mock · 12 min','mock()','alt','flag')}</div></div></div></main>`)
sky();bot($('#heroBot'));levels.forEach((_,i)=>sprite($('#sprite'+i),i))}
function downloadGame(){
let root=document.documentElement.cloneNode(true);root.querySelector('#app').innerHTML='';root.querySelector('#modal').innerHTML='';root.querySelectorAll('script:not([data-pixel]),link,iframe').forEach(el=>el.remove())
let url=URL.createObjectURL(new Blob(['<!doctype html>'+root.outerHTML],{type:'text/html;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download='Pixel-Rush.html';a.click();setTimeout(()=>URL.revokeObjectURL(url),15000)}
function start(){fx();if(S.run||S.done.length===cards.length)return mock();play(S.index,S.phase)}
function level(i){let g=group(i);fx();play(g.find(n=>!S.done.includes(n))??g[0],0)}
function play(n,phase=0){
idx=S.index=n;S.phase=phase;typed='';checked=false;pick='';let q=cards[n],i=q.level,g=group(i),k=g.indexOf(n),l=levels[i],a=['Study','Type','Recall'][phase]
let head=`<main class="wrap page" style="--p:${l[3]}"><div class="row">${ib('arrow-left','home()','Level select')}<div><div class="micro" style="color:var(--p)">Level 0${i+1} · ${l[0]}</div><h1>${q.name}</h1><div class="sub">${q.source}</div></div><div class="push"><span class="chip">${k+1}/${g.length} · ${a}</span></div></div>${progress(k*3+phase+1,g.length*3)}`
let stage=phase===0?`<div class="stage"><article class="panel"><div class="micro">01 / Study</div>${q.info.map(p=>'<p>'+p+'</p>').join('')}<div class="work"><b>WORKED EXAMPLE</b>${q.work}</div><div class="actions">${btn('Type the rule','play(idx,1)','primary','keyboard')}${btn('Go to recall','play(idx,2)','ghost')}</div></article>${lab(q.id)}</div>`:phase===1?`<div class="stage"><article class="panel"><div class="micro">02 / Type · 10 XP</div><h2>Type the rule</h2><p>Match the sentence. Correct red letters with Backspace.</p><div class="typezone"><div id="letters"></div><textarea id="type" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Type the rule" oninput="typing(this)" onpaste="event.preventDefault()" ondrop="event.preventDefault()"></textarea></div><div class="row footer"><span id="length"></span><span id="wpm"></span></div><div class="actions"><button class="primary" id="advance" disabled onclick="play(idx,2)">Recall challenge</button>${btn('Study','play(idx,0)','ghost')}${btn('Skip typing','play(idx,2)','ghost')}</div></article>${lab(q.id)}</div>`:`<article class="panel task"><div class="micro">03 / Recall · 20 XP</div><h2>${q.ask}</h2>${inputBox(q.options,'grade()')}<div id="status" aria-live="polite"></div><div class="actions" id="actions">${btn('Check answer','grade()','primary','check')}${btn('Study again','play(idx,0)','ghost','book-open')}</div></article>`
shell('play',head+stage+'</main>')
if(phase!==2)resetLab(q.id)
if(phase===1){started=0;typing($('#type'));focusField('#type')}
if(phase===2)focusField('#answer')}
function focusField(s){if($(s)&&window.innerWidth>780)$(s).focus({preventScroll:true})}
function typing(el){let q=cards[idx].copy;if(!started&&el.value)started=Date.now()
el.value=el.value.replace(/\n/g,'').slice(0,q.length);typed=el.value;let good=0
$('#letters').innerHTML=[...q].map((v,i)=>{let ok=typed[i]?.toLowerCase()===v.toLowerCase();if(ok)good++;return `<i class="${i===typed.length?'cursor':i>=typed.length?'':ok?'typed':'err'}">${v}</i>`}).join('')
let win=good===q.length;$('#length').textContent=win?'✓ Rule complete':good+' / '+q.length+' correct';$('#wpm').textContent=typed.length?Math.round(good*12/Math.max(1,(Date.now()-started)/1000))+' WPM':'Start typing'
$('#advance').disabled=!win
if(win&&!el.readOnly){el.readOnly=true;fx();if(!S.typed.includes(idx))S.typed.push(idx);save();$('#advance').focus()}}
function inputBox(opts,f){pick='';return opts?`<div class="choices">${opts.map((o,i)=>`<button onclick="choose(this)"><span class="micro">${'ABCD'[i]}</span><span>${o}</span></button>`).join('')}</div>`:`<form onsubmit="event.preventDefault();${f}"><input class="field" id="answer" autocomplete="off" aria-label="Answer" placeholder="Type your answer" spellcheck="false"></form>`}
function choose(el){if(checked)return;pick=el.lastElementChild.textContent;document.querySelectorAll('.choices button').forEach(b=>b.classList.toggle('on',b===el))}
function correct(g,a){
let clean=x=>x.toLowerCase().replace(/[−–]/g,'-').replace(/[\s()]/g,'').replace(/pixels?\/s$/,'')
g=clean(g);a=clean(a)
if(a==='0'&&['none','no','zero'].includes(g))return true; if(a==='orthographic'&&g==='orthographicprojection')return true
if(a.length>=7&&/^\d+$/.test(a))g=g.replaceAll(',','')
if(a.includes(',')&&g.split(',').length===2)return g.split(',').every((x,i)=>x!==''&&(x.includes('/')&&x.split('/').length===2?Number(x.split('/')[0])/Number(x.split('/')[1]):Number(x))===Number(a.split(',')[i]))
return a===g||(!/^0\d/.test(a)&&/^-?\d+\.?\d*$/.test(a)&&g!==''&&Number(a)===Number(g))}
function getAnswer(){let v=$('#answer')?.value.trim()||pick;if(!v)$('#status').innerHTML='<p>Select or enter an answer first.</p>';return v}
function markMiss(n){if(!S.wrong.includes(n))S.wrong.push(n);save()}
function grade(){if(checked)return;let v=getAnswer();if(!v)return;let q=cards[idx],ok=correct(v,q.answer);fx(ok);checked=true
if(ok){if(!S.done.includes(idx))S.done.push(idx);S.wrong=S.wrong.filter(n=>n!==idx)}else markMiss(idx)
save();feedback(ok,q.answer,q.why)
$('#actions').innerHTML=ok?btn('Continue','next()','primary','check'):btn('Retry from memory','play(idx,2)','primary')+btn('Study example','play(idx)','alt')+btn('Review later','next()','ghost')
$('#actions button').focus()}
function feedback(ok,a,why){if($('#answer'))$('#answer').disabled=true;$('#status').innerHTML=`<div class="status ${ok?'':'bad'}"><b>${ok?'Correct':'Answer'} · ${a}</b>${why}</div>`}
function next(){let i=cards[idx].level;if(cards[idx+1]?.level===i)return play(idx+1)
let g=group(i),missing=g.filter(n=>!S.done.includes(n)),nextN=cards.findIndex((q,n)=>!S.done.includes(n)&&n>idx);S.index=nextN<0?Math.max(0,cards.findIndex((q,n)=>!S.done.includes(n))):nextN;S.phase=0
shell('home',`<main class="wrap page"><div class="panel task"><div class="micro">Level 0${i+1} · ${levels[i][0]}</div><div class="bigscore">${g.length-missing.length} / ${g.length}</div><h2>${missing.length?'One more pass?':'Level complete!'}</h2><p>${xp()} XP so far. Close your notes and sketch ${['the two display architectures','parallel and converging rays','the triangle and its reflection','a DDA pixel table','the nine clipping codes','a seed with four neighbours'][i]} on paper.</p><div class="actions">${missing.length?btn('Retry level','level('+i+')','alt'):''}${nextN<0?btn('Final mock','mock()','primary','flag'):btn('Next level','play(S.index)','primary','play')}${btn('Level select','home()','ghost')}</div></div></main>`)}
function outline(j){
let lines=j?['Define the concept and state any assumptions.','Draw a labelled diagram or organise the given data.','Show the rule, algorithm or matrix in the correct order.','Work through the numbers or give a concrete example.','Check the result and units. Answer every subpart.']:['Give a precise definition.','State the key steps, properties or differences.','Add one example or a labelled sketch.']
return '<div class="work"><b>WRITTEN PRACTICE · '+(j?'15':'5')+' MARKS</b>Write from memory before reading below.'+lines.map(t=>'<label class="tick"><input type="checkbox"> '+t+'</label>').join('')+'</div>'}
function model(ids){return ids.split(' ').map(id=>{let n=cards.findIndex(c=>c.id===id),q=cards[n];return q?`<h3>${q.name}</h3>${q.info.map(t=>'<p>'+t+'</p>').join('')}<div class="work">${q.work}</div>${btn('Practise with diagram','play('+n+')','alt','gamepad-2')}`:`<p>${extra[id]}</p>`}).join('')}
function libraryView(p=paper){
paper=p;shell('paper',`<main class="wrap page"><h1>Past papers</h1><p class="dim">Both uploaded papers, condensed for practice. Pick five short and three long answers. Open a question to check your working.</p><div class="row">${['2024','Paper B · year unclear'].map((q,i)=>btn(q,'libraryView('+i+')','tab '+(i===p?'sel':''))).join('')}</div>${[0,1].map(j=>`<h3 class="paperhead">${j?'Section B · 3 × 15':'Section A · 5 × 5'} marks</h3><div class="list">${papers[p].slice(j?8:0,j?13:8).map(([q,ids],i)=>`<details><summary><span>Q${i+(j?9:1)}</span>${q}</summary>${outline(j)}${model(ids)}</details>`).join('')}</div>`).join('')}</main>`)}
function review(){
shell('review',`<main class="wrap page"><div class="row"><h1>Review</h1>${btn(S.run?'Resume mock':'Final mock','mock()','primary push','flag')}</div><div class="panel"><div class="row wrapit"><strong class="gold">${xp()} XP</strong><span>${S.done.length}/${cards.length} checks solved</span><span>${S.typed.length} rules typed</span><span>${clock()} played</span><span>${S.best==null?'No mock yet':'Best practice score '+S.best+'/70'}</span></div></div><h3 class="paperhead">Missed checks · ${S.wrong.length}</h3><div class="list">${S.wrong.map(n=>btn(cards[n].name,'play('+n+',2)','item','rotate-ccw')).join('')||'<p class="dim">No missed checks waiting.</p>'}</div><h3 class="paperhead">Quick recall</h3><p class="dim">Explain each term aloud before opening the rule.</p><div class="list">${cards.map((q,i)=>`<details><summary><span>${S.done.includes(i)?'✓':'○'} LVL ${q.level+1}</span>${q.name}</summary><p>${q.copy}</p><div class="work">${q.work}</div>${btn('Recall challenge','play('+i+',2)','alt')}</details>`).join('')}</div></main>`)}

function mock(){
if(!S.run)S.run={selected:[],step:-1,score:0,log:[],start:S.time}
let r=S.run
if(r.step===-1){shell('mock',`<main class="wrap page"><div class="row">${ib('arrow-left','home()','Home')}<h1>Final mock</h1><span class="chip push">12 min</span></div><p class="dim">Pick five short questions and three long topics. Each long topic has three 5-point checks. This measures recall, not written exam marks. Aim for 49/70 or more.</p>${[0,1].map(j=>`<h3 class="paperhead">${j?'Long topics · choose 3':'Short questions · choose 5'}</h3><div class="list">${exam.slice(j?8:0,j?13:8).map((q,i)=>{let n=i+(j?8:0);return btn('Q'+(n+1)+' &nbsp; '+q[0],'togglePick('+n+',this)','item '+(r.selected.includes(n)?'on':''))}).join('')}</div>`).join('')}<div class="actions">${btn('Start mock','beginMock()','primary','flag')}${btn('Auto-select','autoPick()','alt')}<span id="counter"></span></div></main>`);countPick();return}
if(r.step===14)return finishMock()
let [n,k]=r.queue[r.step],q=exam[n],short=n<8,opts=short?q.slice(1,4):null
if(opts)for(let i=0;i<(n+1)%3;i++)opts.unshift(opts.pop())
checked=false
shell('mock',`<main class="wrap page"><div class="panel task"><div class="row"><span class="micro">Check ${r.step+1} / 14 · 5 points</span><b class="gold push">${r.score} / 70</b></div><p>${short?'Section A':'Section B · '+q[0]+' · '+k+'/3'}</p>${progress(r.step,14)}<h2>${short?q[0]:q[k][1]}</h2>${inputBox(opts,'mockGrade()')}<div id="status" aria-live="polite"></div><div class="actions" id="actions">${btn('Submit','mockGrade()','primary','check')}${btn('Pass','mockGrade(true)','ghost')}</div></div></main>`)
if(r.log.length>r.step)mockFeedback();else focusField('#answer')}
function togglePick(n,el){let a=S.run.selected;if(a.includes(n))a.splice(a.indexOf(n),1);else if(a.filter(i=>(i<8)===(n<8)).length<(n<8?5:3))a.push(n);else{popup('Section full','Deselect a question in this section before choosing another.');return}el.classList.toggle('on',a.includes(n));countPick();save()}
function countPick(){let a=S.run.selected;$('#counter').textContent=a.filter(i=>i<8).length+'/5 short · '+a.filter(i=>i>=8).length+'/3 long';$('.actions .primary').disabled=a.length!==8}
function autoPick(){S.run.selected=[0,1,2,3,4,8,9,10];mock();$('#counter').scrollIntoView({block:'center'})}
function beginMock(){let r=S.run;if(r.selected.length!==8)return;r.queue=r.selected.sort((a,b)=>a-b).flatMap(n=>n<8?[[n,0]]:[[n,1],[n,2],[n,3]]);r.step=0;r.start=S.time;mock()}
function mockGrade(pass=false){if(checked)return;let r=S.run,[n,k]=r.queue[r.step],q=exam[n],v=pass?'':getAnswer();if(!v&&!pass)return
let id=n<8?q[4]:q[k][0],i=cards.findIndex(x=>x.id===id),a=n<8?q[1]:q[k][2],ok=correct(v,a)
if(ok)r.score+=5;else markMiss(i)
r.log.push({ok,i,a,why:n<8?cards[i].copy:q[k][3],q:n<8?q[0]:q[k][1]});save();fx(ok);mockFeedback()}
function mockFeedback(){checked=true;let r=S.run,l=r.log[r.step];feedback(l.ok,l.a,l.why);$('#actions').innerHTML=btn(r.step===13?'See results':'Next check','S.run.step++;mock()','primary');$('#actions button').focus()}
function finishMock(){let r=S.run;S.best=Math.max(S.best||0,r.score);S.last=r;S.run=null;shell('review',`<main class="wrap page"><div class="panel task"><div class="micro">Practice score · ${Math.floor((S.time-r.start)/60)} min played</div><div class="bigscore">${r.score} / 70</div><h2>${r.score>=60?'Mission 60 reached':r.score>=49?'70% checkpoint cleared':'Practise the missed topics'}</h2><p>${Math.round(r.score/70*100)}% on the selected checks. This score measures recall. To check written readiness, draw one diagram and write a complete 15-mark answer without hints.</p><div class="actions">${btn('Review','review()','primary')}${btn('Try again','mock()')}${btn('Past papers','libraryView()','ghost')}</div><div class="list">${r.log.map(l=>`<details><summary><span>${l.ok?'✓ +5':'× 0'}</span>${l.q}</summary><p>${l.a} · ${l.why}</p>${btn('Study','play('+l.i+')','alt')}</details>`).join('')}</div></div></main>`)}
document.addEventListener('keydown',e=>{if(modal.open||e.isComposing||e.repeat)return
if(e.key==='Escape'&&['play','mock'].includes(screen)){pauseGame();return}
if(e.key!=='Enter'||e.target.tagName==='BUTTON'||e.target.tagName==='INPUT')return
e.preventDefault()
if(screen==='home'&&$('#heroBot'))start()
else if(screen==='play'&&S.phase===0)play(idx,1)
else if(screen==='play'&&S.phase===1&&!$('#advance').disabled)play(idx,2)
else if(screen==='play'&&S.phase===2)$('#actions button').click()
else if(screen==='mock'&&$('#actions'))$('#actions button').click()})
home()
