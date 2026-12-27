const assert=require('node:assert')
eval(require('fs').readFileSync('public/sim.js','utf8')+`
for(let active of [false,true]){
 s=fresh()
 if(active)build(s.z[0],'f')
 for(let m=0;m<240;m++){
 if(active)for(let x of s.z.slice(1)){
 if(!x.auto){x.auto=true;x.rel+=10}
 if(x.rel<70&&!x.wait&&s.z[0].g>=15){x.wait=2;x.rel+=16;s.z[0].g-=15}
 if(x.rel>=45)x.trade=true
 if(!x.joined&&!x.talk&&ready(x))x.talk=6
 }
 for(let j=0;j<30;j++)tick()
 if(m===119){let b=JSON.parse(JSON.stringify(s));assert.deepStrictEqual(s,b);s=b}
 for(let x of s.z)assert(x.p>500&&x.p<2200&&x.g>=0&&x.food>=0&&x.price>=3&&x.price<=18)
 }
 assert(s.z.slice(1).every(x=>x.market>0))
 if(active)assert.equal(s.chapter,7)
 console.log(active,realm(),s.chapter)
}`)
