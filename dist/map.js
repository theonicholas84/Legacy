const canvas=document.querySelector('canvas'),c=canvas.getContext('2d'),land=document.createElement('canvas'),p=land.getContext('2d')
land.width=540;land.height=330
let seed=32,rand=()=> (seed=seed*16807%2147483647)/2147483647
function box(x,y,w,h,color){p.fillStyle=color;p.fillRect(Math.floor(x),Math.floor(y),w,h)}
function coast(y){return 24+y*.38+14*Math.sin(y*.046)+4*Math.sin(y*.19)}
function water(x,y){let d=Math.hypot((x-287-.42*(y-115))/75,(y-115)/79)+.045*Math.sin(x*.18)+.03*Math.cos(y*.27);return x<coast(y)||d<1&&d>.49}
let edges=[]
function near(x,y){let best=Infinity,k;points.forEach(([u,v],i)=>{let d=(u-x)**2+(v-y)**2;if(d<best){best=d;k=i}});return k}
for(let y=0;y<330;y++)for(let x=0;x<540;x++){
 let a=Math.sin(x*.07)+Math.sin(y*.09+x*.05)+Math.cos(y*.15-x*.04)+rand()
 box(x,y,1,1,water(x,y)?water(x-2,y-1)&&water(x+2,y+1)?rand()<.04?'#478592':'#286476':'#73aca1':['#526849','#75804c','#8b904e','#a4a45e','#b8aa69'][cap(Math.floor(a+2),0,4)])
 if(!water(x,y)&&(near(x,y)!=near(x+1,y)||near(x,y)!=near(x,y+1)))edges.push([x,y,near(x,y)])
}
for(let y=10;y<330;y++)for(let j=0;j<14;j++){
 let x=rand()*540;if(water(x,y)||points.some(([u,v])=>Math.hypot(u-x,v-y)<19))continue
 if(rand()<.055){let h=10+rand()*14;for(let i=0;i<h;i++){box(x-i,y-h+i,2*i+1,1,i<4?'#c9be94':'#495944');box(x-i,y-h+i,i,1,i<4?'#f4dfaf':i<h*.6?'#979269':'#788052')}}
 else if(Math.sin(x*.08+y*.033)>-.25){box(x,y,2,3,'#453e29');for(let i=0;i<7;i++){box(x-i/2,y-6+i,i+1,1,'#244b38');box(x-i/2,y-6+i,i/2+1,1,i<3?'#92aa52':'#497443')}}
}
let zoom=1,dx=0,dy=0,sel=0,mode=0,scale,X,Y
function draw(){
 let W=canvas.width=innerWidth,H=canvas.height=innerHeight,t=Date.now()/500
 scale=Math.max(W/540,H/330)*zoom;X=W/2+dx-270*scale;Y=H/2+dy-165*scale
 c.fillStyle="#286476";c.fillRect(0,0,W,H);c.imageSmoothingEnabled=false;c.translate(X,Y);c.scale(scale,scale);c.drawImage(land,0,0)
 function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x|0,y|0,w,h)}
 for(let i=0;i<430;i++){let x=(i*43+t*2)%540,y=i*113%330;if(water(x,y))rect(x,y,3,.55,'#94caba88')}
 if(mode!==4)for(let [x,y,i] of edges)rect(x,y,1,1,s.z[i].joined?'#ffdb77':'#efe2b293')
 points.forEach(([x,y],i)=>{let z=s.z[i];if(z.trade||i&&z.joined){
 c.beginPath();c.moveTo(338,202);c.lineTo(x,y);c.strokeStyle='#ffce7e';c.lineWidth=.9;c.setLineDash([3,2]);c.stroke();let q=t%10/10;rect(338+(x-338)*q,202+(y-202)*q,2,2,'white')}})
 points.forEach(([x,y],i)=>{
 let z=s.z[i]
 for(let j=0;j<Math.min(z.f+1,5);j++){rect(x-17,y-9+j*3,10,3,'#746233');rect(x-16,y-9+j*3,9,2,'#e0bc53')}
 for(let j=0;j<Math.min(5,2+z.market);j++){
 let u=x+j%3*8-3,v=y-5-Math.floor(j/3)*9
 rect(u-3,v,7,6,'#522e21');rect(u-2,v,5,4,'#deaa68');rect(u,v+1,2,4,'#40261b')
 for(let k=-5;k<=5;k++){rect(u+k,v-4-k*k*.19,1,5,'#402323');rect(u+k,v-3-k*k*.19,1,3,'#ac4330')}
 rect(u+1+Math.sin(t),v-7-(t*2)%8,2,2,'#faf2d9aa')}
 rect(x-14+Math.sin(t)*4,y-2,2,3,'#ffefc7')
 })
 c.resetTransform();c.textAlign='center'
 points.forEach(([x,y],i)=>{let z=s.z[i],a=x*scale+X,b=y*scale+Y+7
 let label=(z.joined?'◆ ':'')+z.name+['',' '+Math.round(z.p),' '+Math.round(z.g)+' G',z.trade?' ↔':' –','',' '+Math.round(z.rel)+'%'][mode]
 c.font='bold '+(innerWidth<650?12:15)+'px Georgia';let w=c.measureText(label).width+16
 rect(a-w/2,b,w,23,i===sel?'#f4d597':'#10242ded');c.fillStyle=i===sel?'#39231b':z.joined?'#ffda82':'#fff0d0';c.fillText(label,a,b+16)})
}
let fingers=new Map(),moved=false,dist=()=>Math.hypot(...['clientX','clientY'].map(k=>[...fingers.values()][0][k]-[...fingers.values()][1][k]))
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);fingers.set(e.pointerId,e);moved=fingers.size>1}
canvas.onpointermove=e=>{let a=fingers.get(e.pointerId);if(!a)return;let d=fingers.size===2?dist():0;if(Math.abs(e.clientX-a.clientX)+Math.abs(e.clientY-a.clientY)<3)return;moved=true;fingers.set(e.pointerId,e);if(d)zoom=cap(zoom*dist()/d,.55,3);else{dx+=e.clientX-a.clientX;dy+=e.clientY-a.clientY}}
canvas.onpointerup=e=>{fingers.delete(e.pointerId);if(!moved){sel=near((e.clientX-X)/scale,(e.clientY-Y)/scale);panel('region')}}
canvas.onpointercancel=()=>fingers.clear()
canvas.onwheel=e=>zoom=cap(zoom*Math.exp(-e.deltaY*.001),.55,3)
setInterval(draw,100)
