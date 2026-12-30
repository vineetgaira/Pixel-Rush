function pix(el,w,h){
 el.width=w; el.height=h;let c=el.getContext('2d');c.imageSmoothingEnabled=false
 const r=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),w,h)}
 function line(x,y,X,Y,f,s=1){let d=Math.max(1,Math.abs(X-x),Math.abs(Y-y));for(let i=0;i<=d;i++)r(x+(X-x)*i/d,y+(Y-y)*i/d,s,s,f)}
 function circle(x,y,R,f){for(let j=-R;j<=R;j++){let l=Math.floor(Math.sqrt(R*R-j*j));r(x-l,y+j,l*2+1,1,f)}}
 function shape(x,y,rows,p){rows.forEach((row,j)=>[...row].forEach((k,i)=>{if(p[k])r(x+i,y+j,1,1,p[k])}))}
 return {r,c,line,circle,shape}}
function sky(){
let el=$('#sky');if(!el)return
let W=660,H=196,{r,c,circle,line}=pix(el,W,H),seed=814
function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
let g=c.createLinearGradient(0,0,0,H)
;['#19143e','#33216e','#743cad','#d166bc','#ff9396','#552c96','#211646','#0e0d21'].forEach((v,i)=>g.addColorStop([0,.23,.45,.6,.68,.72,.91,1][i],v))
r(0,0,W,H,g)
let x=445,y=99,g2=c.createRadialGradient(x,y,5,x,y,124)
g2.addColorStop(0,'#ffbe7599');g2.addColorStop(1,'#ff3f8b00');r(0,0,W,H,g2)
for(let i=0;i<240;i++){let x=rnd()*W,y=rnd()*105;r(x,y,1,1,rnd()>.6?'#ffe6f9':'#cf9ff899');if(i%18==0){r(x-1,y,3,1,'#ffd7fd');r(x,y-1,1,3,'#fffbd3')}}
for(let [x,y] of [[325,29],[572,48],[398,16]])for(let i=0;i<19;i++)r(x+i,y-i*.45,2,1,'rgba(255,204,236,'+(1-i/19)+')')
for(let i=-44;i<=44;i++){let a=Math.floor(Math.sqrt(44**2-i*i));if(i>2&&i%6<Math.floor(i/13)+1)continue;r(x-a,y+i,2*a+1,1,i<-20?'#fff6bb':i<0?'#ffdf94':i<16?'#ffac82':'#ff8c98')}
for(let i=0;i<30;i++){let x=rnd()*W,y=35+rnd()*78;if(Math.abs(x-445)<60)continue
let f=y>85?'#ee89c688':'#ad6ce266'
for(let j=0;j<12;j++){let k=rnd()*56;r(x+k,y-Math.sin(k/56*Math.PI)*rnd()*7,Math.floor(rnd()*18+6),3,f)}
r(x-12,y+3,72,1,f)}
function mountain(base,pts,main,face,light){let n=0
for(let x=0;x<W;x++){if(x>pts[n+1][0])n++
let [a,u]=pts[n],[b,v]=pts[n+1],h=Math.floor(u+(x-a)*(v-u)/(b-a)+Math.sin(x*.21)*2+Math.sin(x*.65)+rnd()*2)
r(x,h,1,base-h+1,main)
if(u>v){let t=(b-x)*.63+Math.sin(x*.66)*4; r(x,h,1,Math.max(1,Math.min(base-h,t+5)),face);if(rnd()>.35)r(x,h,1,1+Math.floor(rnd()*3),light)}
}}
mountain(136,[[0,65],[160,95],[222,64],[302,116],[349,77],[381,107],[398,97],[437,125],[467,103],[480,108],[550,62],[591,98],[630,49],[660,79]],'#663592','#a54bb5','#f48dc6')
mountain(137,[[0,65],[188,76],[223,106],[267,86],[305,113],[326,102],[400,132],[441,136],[517,104],[540,115],[604,78],[660,108]],'#392367','#6337a1','#9e58c7')
for(let i=0;i<610;i++){let a=rnd()*W,b=rnd()*52+138;r(a,b,1+Math.floor(rnd()*14),1,Math.abs(a-437)<rnd()*48?'#ff95b177':'#ad75eb44')}
function pine(x,y,h,f){r(x-1,y-h,2,h,f);for(let j=3;j<h*.91;j++){let l=Math.round((j*.17)*(1-((h-j)%7)*.057)+rnd());r(x-l,y-h+j,2*l+1,1,f)}}
for(let j=0;j<2;j++)for(let x=0;x<W;x++){let y= Math.floor(142+j*28+9*Math.sin(x*.026)+11*Math.cos(x*.031)-Math.max(0,x-563)*.46), f=['#28184d','#15102f'][j]
if(x>362+j*42&&x<510-j*24)continue
r(x,y,1,H-y,f);if(rnd()<.15)pine(x,y,Math.floor(rnd()*19+4),f)}
for(let x of [297,323,307,342,574,589,610,637,649,670])pine(x,191,Math.floor(rnd()*46+58),'#110c2a')
let shade=c.createLinearGradient(0,0,W,0);shade.addColorStop(0,'#100d29fd');shade.addColorStop(.28,'#130c2edb');shade.addColorStop(.62,'#190c3000');r(0,0,W,H,shade)
let bottom=c.createLinearGradient(0,154,0,H);bottom.addColorStop(0,'#0d0c1d00');bottom.addColorStop(1,'#0d0c1d');r(0,154,W,42,bottom)
}
function bot(el,head=false){
let {r,c,circle,line,shape}=pix(el,54,head?34:56)
const ink='#170f38',s='#8170c5',w='#fff5ff',l='#c7c3fb',b='#35235f',cy='#56f6ff',a='#ffb240',v='#9351f9'
function block(x,y,W,H,f,k=2){r(x+k,y,W-2*k,H,f);r(x,y+k,W,H-2*k,f);if(k>=2)r(x+1,y+1,W-2,H-2,f)}
if(!head){
block(16,32,23,15,ink,3);block(17,33,21,12,s);block(18,34,18,9,l);r(19,35,16,5,w)
block(9,33,8,11,ink);block(10,34,6,8,l);r(11,35,3,4,w)
block(38,33,8,11,ink);block(39,34,6,8,s);r(40,35,3,4,w)
block(14,43,11,7,ink);block(15,44,9,4,l,1);r(16,44,5,2,w)
block(30,43,11,7,ink);block(31,44,9,4,s,1);r(32,44,6,2,l)
r(23,36,8,5,b);r(24,37,6,3,v);r(25,37,4,2,cy)
for(let x of [19,35]){r(x-2,50,5,3,'#ff7993');r(x-1,50,3,5,a);r(x,50,1,3,'#fffbd2')}
}
r(26,4,3,7,ink);r(27,4,1,6,l);circle(27,4,4,ink);circle(27,4,3,a);r(26,2,2,2,'#fff8ae')
block(6,8,42,26,ink,5);block(7,9,40,24,s,5);block(8,9,37,22,l,5);block(9,9,32,16,w,4)
block(9,13,34,17,ink,4);block(11,15,30,13,'#25204a',3);r(14,15,23,1,b);r(12,17,2,3,b)
for(let x of [17,32]){block(x,18,4,7,cy,1);r(x+1,18,2,2,w);r(x-2,26,5,1,'#fc8bc4')}
r(24,23,1,2,cy);r(28,23,1,2,cy);r(25,24,3,1,cy)
for(let x of [3,44]){block(x,16,7,13,ink);block(x+1,17,5,11,v,1);r(x+1,19,2,6,'#df97ff');r(x+1,26,5,1,b)}
}
function sprite(el,i){
let {r,line,circle,shape}=pix(el,34,32),p=levels[i][2]==null?'':levels[i][3],w='#fff6ff',s='#64619b',k='#15112d',b='#3d366d'
if(!i){r(11,24,13,4,s);r(7,27,20,2,w);r(3,5,28,17,s);r(5,3,24,21,s);r(3,5,26,16,'#c3a6ff');r(5,3,22,19,'#dacaff');r(6,6,20,13,k);r(7,7,18,11,'#493380');for(let j=0;j<5;j++)r(8,8+j*2,16,1,'#9e7cfb');r(22,20,3,1,'#58ffbc');r(12,24,9,2,'#b29af5')}
if(i===1){for(let j=0;j<15;j++){r(4+j,10-Math.round(j/2),1,14,'#8cf6ff');r(4+j,10+Math.round(j*.45),1,13,'#3899ed');r(18+j,16-Math.round(j*.45),1,13,'#4254cf');line(18+j,3+Math.round(j*.45),18+j,16-Math.round(j*.45),p)}
for(let [x,y,X,Y] of [[4,10,18,3],[4,10,18,16],[18,16,31,10],[18,16,18,29],[18,3,31,10],[4,10,4,22],[4,22,18,29],[18,29,31,22],[31,10,31,22]])line(x,y,X,Y,w)}
if(i===2){for(let j=0;j<2;j++){let f=j?p:'#b65fb1',x=j?12:3,y=j?5:12;line(x,y+14,x+17,y+14,f,2);line(x+17,y+14,x+8,y,f,2);line(x,y+14,x+8,y,f,2);for(let [a,b] of [[0,14],[17,14],[8,0]])r(x+a-1,y+b-1,4,4,j?'#ffdbeb':p)}}
if(i===3){for(let j=0;j<6;j++){r(2+5*j,25-4*j,5,4,'#ec7746');r(2+5*j,25-4*j,4,3,p)}line(3,23,27,4,'#ffe8bb')}
if(i===4){r(6,5,23,21,'#2b6061');for(let j of [5,25])r(6,j,23,2,p);for(let j of [6,27])r(j,5,2,21,p);line(1,26,32,5,'#ae8dda',2);line(6,23,28,8,w,2);for(let j of [5,25])for(let i of [6,27])r(i-1,j-1,4,4,w)}
if(i===5){line(4,26,4,5,s);line(4,5,29,25,s);line(29,25,29,4,s);for(let t=0;t<1;t+=.012)r(4+25*(3*t*t-2*t*t*t),26*(1-t)**3+15*(1-t)**2*t+75*(1-t)*t*t+4*t**3,2,2,p);for(let [x,y] of [[4,26],[4,5],[29,25],[29,4]])r(x-1,y-1,4,4,w)}
}

