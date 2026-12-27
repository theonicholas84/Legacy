const assert = require("node:assert");
eval(
  require("fs").readFileSync("public/sim.js", "utf8") +
    `
for(let active of [false,true]){
 s=fresh();let migrants=0,switches=0
 if(active)build(s.z[0],'f')
 for(let m=0;m<240;m++){
 if(active)for(let x of s.z.slice(1).filter(x=>[1,2,6].includes(x.i))){
 if(!x.auto&&x.i<3){x.auto=true;x.rel+=10}
 if(x.rel<70&&!x.wait&&s.z[0].g>=15){x.wait=2;x.rel+=16;s.z[0].g-=15}
 if(x.rel>=45)x.trade=true
 if(!x.joined&&!x.talk&&ready(x))x.talk=6
 }
 if(active&&m>=18)for(let x of members())build(x,x.f<3?"f":x.market<3?"market":"clinic")
 for(let j=0;j<30;j++)tick()
 if(m===119){let b=JSON.parse(JSON.stringify(s));assert.deepStrictEqual(s,b);s=b}
 assert.equal(sum(s.z.map(x=>x.net)),0)
 for(let x of s.z){assert.equal(x.p,x.prev+x.born-x.dead+x.net);assert.equal(sum(x.j),Math.floor(x.p*.56));assert(x.j.every(v=>v>=0));assert(x.w>=0&&x.w<=100&&x.g>=0&&x.food>=0&&x.price>=3&&x.price<=18);migrants+=x.arr;switches+=x.change}
 }
 console.log(active,realm(),s.chapter,migrants,switches)
 assert(migrants&&switches)
 if(active)assert.equal(s.chapter,7)
}`,
);
