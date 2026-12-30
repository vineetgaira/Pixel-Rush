const labs={
rate:['Refresh rate',30,120,60,'Try 60 Hz to reproduce both papers.'],
scan:['Scan progress',1,100,76,'Compare a full row sweep with tracing three edges.'],
crt:['Colour mix',1,7,3,'Toggle combinations of red, green and blue beams.'],
proj:['Distance',5,14,8,'Move the same cube away from both cameras.'],
depth:['Blue depth',1,9,3,'Red is fixed at 6. Equal depth keeps red, drawn first.'],
basic:['X shear',0,3,1,'Follow the top edge as the base stays still.'],
composite:['Step',0,2,2,'Rotate by +90°, then scale by (2,3).'],
mirror:['Vertex',1,3,1,'Each dotted connection crosses the mirror at 90°.'],
dda:['Step',0,6,4,'The line is continuous. The coloured squares are pixels.'],
bres:['Step',0,5,3,'The decision value belongs to the current pixel.'],
circle:['Octant points',1,4,3,'Each point is reflected across the axes and diagonals.'],
cohen:['Region',1,9,5,'Move through the nine regions in reading order.'],
trap:['Step',0,2,1,'The dashed top edge extends beyond the actual window.'],
liang:['t × 100',0,100,48,'The marker is visible only from t = 0.25 to 0.75.'],
poly:['Clip at x',-2,2,0,'Move the left boundary. Keep everything on its right.'],
fill:['Fill step',0,11,8,'Flood replaces white. Boundary fill reaches pink as well.'],
curve:['Control height',0,6,4,'Move P₁. The middle dot is the curve point at t = 0.5.']}
function lab(id){let [name,min,max,v,caption]=labs[id];return `<section class="panel lab"><canvas id="diagram" width="960" height="586" aria-label="${caption}"></canvas><div class="row"><label for="range">${name} <b id="value"></b></label><input type="range" id="range" min="${min}" max="${max}" value="${v}" oninput="draw('${id}',+this.value)"><button class="alt" onclick="resetLab('${id}')" aria-label="Reset diagram">${icon('rotate-ccw')}</button></div><span class="muted">${caption}</span></section>`}
function resetLab(id){$('#range').value=labs[id][3];draw(id,labs[id][3])}
function draw(id,v){
let canvas=$('#diagram');if(!canvas)return
$('#value').textContent=v
let c=canvas.getContext('2d'),purple='#b69aff',blue='#6edfef',pink='#ff8aba',green='#6debba',yellow='#ffcd68',white='#f3efff',dim='#aea8c8',edge='#373351'
c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,480,293)
function line(x,y,X,Y,col=edge,w=2,d=false){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.setLineDash(d?[5,5]:[]);c.moveTo(x,y);c.lineTo(X,Y);c.stroke();c.setLineDash([])}
function rect(x,y,w,h,f,s){c.fillStyle=f;c.fillRect(x,y,w,h);if(s){c.strokeStyle=s;c.lineWidth=2;c.strokeRect(x,y,w,h)}}
function dot(x,y,col,r=5){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
function txt(t,x,y,col=white,size=16){c.font=size+'px f3,monospace';c.fillStyle=col;c.textAlign='center';c.fillText(t,x,y,449)}
function paths(ps,col,w=2){ps.slice(1).forEach((p,i)=>line(...ps[i],...p,col,w))}
function end(s){txt(s,240,273,yellow,16)}
for(let x=10;x<480;x+=16)for(let y=10;y<255;y+=16)dot(x,y,'#292642',.9)
if(id==='rate'||id==='scan'){
for(let j=0;j<2;j++){
let x=24+j*232,w=198,h=139
rect(x,44,w,h,'#16122c','#8171b5');rect(x+88,183,22,11,edge);rect(x+61,194,76,5,dim)
if(id==='rate'){let a=j?1280:640,b=j?1024:480
txt(a+' × '+b,x+99,30)
for(let i=0;i<12+j*12;i++)for(let k=0;k<9+j*9;k++){let u=180/(12+j*12),z=120/(9+j*9);rect(x+10+i*u,54+k*z,u-2,z-2,j?blue:purple)}
txt((a*b*v).toLocaleString('en-US'),x+99,231,j?blue:purple,19)
}else{
txt(j?'Random scan':'Raster scan',x+99,30)
let ps=[[x+32,155],[x+99,68],[x+166,155],[x+32,155]];paths(ps,edge)
if(j){for(let i=0;i<3;i++){let a=ps[i],b=ps[i+1],t=Math.max(0,Math.min(1,v*.03-i));line(...a,a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,green,3)}}
else for(let i=0;i<25*v/100;i++){let y=54+i*5;line(x+10,y,x+188,y,'#4f4580',1);if(y>68&&y<156){let k=(y-68)*.765;for(let d of [k,-k])rect(x+97+d,y-2,5,5,blue);if(y>150)rect(x+32,y,134,4,blue)}}
txt(j?'Display list':'Frame buffer',x+99,231,j?green:blue)}}
end(id==='rate'?'pixels / second at '+v+' Hz':'Memory → controller → display')}
if(id==='crt'){txt('Guns',66,30);txt('Mask',267,30);txt('Phosphors',394,30)
for(let j=0;j<3;j++){let col=v&(1<<j)?['#ff5969','#64fa9b','#58aaff'][j]:edge,y=68+j*64;rect(22,y-14,83,28,col);line(105,y,271,132,col,3);line(271,132,388,132+(1-j)*45,col,3);dot(388,132+(1-j)*45,col,13)}
rect(267,45,9,77,dim);rect(267,142,9,80,dim);end('RGB mix');dot(310,267,['', '#f44','#4f4','#ff4','#44f','#f4f','#4ff','#fff'][v],12)}
if(id==='proj'){for(let j=0;j<2;j++){
txt(j?'Perspective':'Orthographic',125+230*j,37)
let camera=j?new THREE.PerspectiveCamera(38,1,.1,90):new THREE.OrthographicCamera(-2.1,2.1,2.1,-2.1,.1,90)
camera.position.z=v;camera.updateMatrixWorld()
let geom=new THREE.EdgesGeometry(new THREE.BoxGeometry(2,2,2)),a=geom.attributes.position,rot=new THREE.Euler(.38,-.53,0)
function point(i){let p=new THREE.Vector3().fromBufferAttribute(a,i).applyEuler(rot).project(camera);return [125+j*230+p.x*96,144-p.y*96]}
for(let i=0;i<a.count;i+=2)line(...point(i),...point(i+1),j?blue:purple,2.6);geom.dispose()
for(let i=-1;i<=1;i++)line(125+j*230+i*64,216,125+j*230+(j?0:i*64),246,dim,1.3)}
end('Camera distance = '+v)}
if(id==='depth'){let red=()=>rect(189,49,193,132,'#cc4562',pink),bl=()=>rect(78,91,198,134,'#346eda',blue);if(v<6){red();bl()}else{bl();red()}txt('z = 6',330,83);txt('z = '+v,132,199);dot(228,132,white);end((v<6?'Blue':'Red')+' wins at depth '+Math.min(6,v))}
if(id==='basic'){rect(55,73,101,146,'#31234c',edge);let x=55+83*v;paths([[55,219],[x,73],[x+101,73],[156,219],[55,219]],pink,3);txt('x′ = x + '+v+'y',240,34);end('(2, 3) → ('+(2+v*3)+', 3)')}
if(id==='composite'){line(30,203,450,203);line(240,14,240,235);let ps=[[2,1],[-1,2],[-2,6]];for(let j=0;j<=v;j++){let [x,y]=ps[j];line(240,203,240+x*28,203-y*28,[dim,purple,pink][j]);dot(240+x*28,203-y*28,white);txt('('+x+','+y+')',240+x*28+42*Math.sign(x),208-y*28)}end(['Start at P','Rotate 90°','Scale by (2,3)'][v])}
if(id==='mirror'){let P=([x,y])=>[220+x*42,198-y*42],a=[[0,3],[2,0],[3,2]].map(P),b=[[1.6,2.2],[-2,2],[-1,4]].map(P)
line(...P([-1,-1]),...P([1.7,4.4]),yellow,2,true);txt('y = 2x + 1',371,28,yellow);paths([...a,a[0]],pink);paths([...b,b[0]],blue)
for(let i=0;i<3;i++){line(...a[i],...b[i],i===v-1?white:edge,2,true);for(let k of [0,1]){let [x,y]=(k?b:a)[i];dot(x,y,k?blue:pink);txt('ABC'[i]+(k?'′':''),x+(k?-15:16),y-7)}}end(['A′ = (8/5, 11/5)','B′ = (−2, 2)','C′ = (−1, 4)'][v-1])}
if(id==='dda'||id==='bres'){let d=id==='dda',n=d?6:5
for(let i=0;i<=n;i++)for(let j=0;j<=3;j++){let x=62+i*57,y=210-j*53;rect(x-23,y-21,46,42,i<=v&&Math.round(i*3/n)===j?'#56449f':'#211e38',edge);if(!j)txt(i,x,249,dim);if(!i)txt(j,21,y+5,dim)}
line(62,210,62+n*57,51,yellow,2,true);let y=Math.round(v*3/n);dot(62+v*57,210-53*y,green,7);end('Pixel ('+v+', '+y+')   '+(d?'y = '+v*.5:'p = '+[1,-3,3,-1,5,1][v]))}
if(id==='circle'){line(240,15,240,243);line(125,130,355,130);c.beginPath();c.arc(240,130,100,0,7);c.strokeStyle=edge;c.stroke()
for(let i=0;i<v;i++)for(let a of [-1,1])for(let b of [-1,1])for(let k of [0,1]){let y=[5,5,5,4][i];rect(232+a*(k?i:y)*20,122+b*(k?y:i)*20,16,16,i===v-1?yellow:purple)}end(['(0, 5)   p = −4','(1, 5)   p = −1','(2, 5)   p = 4','(3, 4)   p = 3'][v-1])}
if(id==='cohen'){let codes=['1001','1000','1010','0001','0000','0010','0101','0100','0110'];codes.forEach((t,i)=>{let x=56+i%3*124,y=19+Math.floor(i/3)*76;rect(x,y,122,74,v===i+1?'#614293':i===4?'#165149':'#191630',edge);txt(t,x+61,y+43,i===v-1?yellow:white,21)});end('Top · Bottom · Right · Left')}
if(id==='trap'){let P=(x,y)=>[38+3.2*x,248-2.6*y];rect(...P(20,40),128,52,'#18423e',green);line(...P(0,40),...P(125,40),dim,1,true);line(...P(40,80),...P(120,30),v?dim:pink,3);txt('P(40,80)',164,27);txt('Q',433,191);txt('Window',166,180,green)
if(v){line(...P(104,40),...P(120,30),pink,3);dot(...P(104,40),yellow);txt('(104,40)',396,126,yellow)}
end(['1000 AND 0010 = 0000','New code = 0010','0010 AND 0010 ≠ 0  ·  Reject'][v])}
if(id==='liang'){rect(140,42,200,169,'#1b363c',green);line(40,127,440,127,dim,2,true);line(140,127,340,127,green,4);dot(40+4*v,127,yellow,8);txt('0.25',140,234);txt('0.75',340,234);end('t = '+(v/100).toFixed(2)+(v>=25&&v<=75?'   Visible':'   Outside'))}
if(id==='poly'){let x=180+60*v;rect(60,75,300,126,'#4c294b',pink);rect(x,75,360-x,126,'#25504d',green);line(x,34,x,235,yellow,2,true);txt('x = '+v,x,26,yellow);end('New left edge at x = '+v)}
if(id==='fill'){for(let j=0;j<2;j++){let x=29+j*230;txt(j?'Boundary':'Flood',x+97,35)
rect(x,53,194,175,'#030510');for(let a=0;a<7;a++)for(let b=0;b<6;b++){let pinkcell=a>3&&a<6&&b>=2&&b<=3;rect(x+10+a*25,65+b*25,24,24,a+b<=v&&(!pinkcell||j)?blue:pinkcell?pink:white)}dot(x+22,77,'#66309a',6)}end('Seed at top left  ·  4 neighbours')}
if(id==='curve'){let y=213-30*v;paths([[57,213],[240,y],[423,213]],dim);c.strokeStyle=purple;c.lineWidth=4;c.beginPath();c.moveTo(57,213);c.quadraticCurveTo(240,y,423,213);c.stroke();for(let p of [[57,213],[240,y],[423,213]])dot(...p,pink);dot(240,213-15*v,yellow);txt('P₁',240,y-10);end('B(0.5) = (2, '+v/2+')')}
}
