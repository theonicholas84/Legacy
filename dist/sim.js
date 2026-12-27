const names=['Balige','Bakkara','Samosir','Silindung','Humbang','Toba','Barus','Sibolga','Porsea','Pangururan']
const points=[[338,202],[248,184],[287,110],[303,260],[199,227],[411,153],[110,178],[155,280],[369,85],[218,69]]
const chiefs=['Sisingamangaraja I','Ompu Dalan','Raja Uli','Ama Sori','Raja Tua','Ompu Jati','Raja Laut','Ama Binsar','Raja Sada','Ompu Togu']
const cap=(x,a=0,b=100)=>Math.max(a,Math.min(x,b)),sum=a=>a.reduce((x,y)=>x+y,0),avg=a=>sum(a)/a.length
function fresh(){return {day:0,chapter:0,fame:0,log:['1600 · Musyawarah pertama di Balige'],events:[],history:[],z:names.map((name,i)=>({name,i,p:900+(i*273+300)%700,g:i?65:160,r:32+i*5,wood:28,f:1,market:0,food:160,price:7,l:65,rel:i?25+i*3:100,joined:!i,trade:false,auto:false,talk:0,wait:0,job:null}))}}
let s=fresh()
function realm(){
 let a=s.z.filter(x=>x.joined),loyal=avg(a.map(x=>x.l)),welfare=avg(a.map(x=>Math.min(100,x.food/1.3))),leg=cap(22+welfare*.2+loyal*.25+s.fame+a.length*2)
 return {n:a.length,p:sum(a.map(x=>x.p)),loyal,welfare,leg,stable:(leg+loyal)/2,g:a[0].g,food:a[0].food,price:a[0].price}
}
function log(t){s.log.unshift((1600+Math.floor(s.day/360))+' · '+t);s.log.length=Math.min(80,s.log.length)}
const goals=['Bangun sawah atau pasar di Balige','Raih legitimasi 60','Satukan 3 wilayah','Satukan 5 wilayah dengan legitimasi 65','Satukan 10 wilayah dengan legitimasi 75','Miliki perjanjian dagang Barus atau Sibolga','Pertahankan stabilitas 80 setelah tahun 1605']
function ready(x){return x.rel>=70&&x.trade&&realm().leg>=55&&(! (x.i%2)||x.auto)&&x.l>=50}
function build(x,key){if(x.job||x.g<50||x.wood<12||x.p<600)return;x.g-=50;x.wood-=12;x.job={key,left:3}}
function month(){
 let m=s.day/30,h=s.z[0],before=realm(),wet=m%12<6
 s.history.push(before);if(s.history.length>24)s.history.shift()
 for(let x of s.z){
 if(x.wait)x.wait--
 if(x.job&&!--x.job.left){x[x.job.key]++;x.job=null;log(x.name+' selesai membangun')}
 x.wood=cap(x.wood+3,0,120)
 x.need=x.p/10
 x.out=(x.need*.88+20*x.f)*(wet?1.18:.85)*(m%29===0?.55:1)
 x.price=cap(7*(x.need+100)/(x.out+x.food*.65),3,18)
 x.food=cap(x.food+x.out-x.need,0,300)
 x.l=cap(x.l+(x.food<30?-4:x.price>10?-1:.35)+(x.auto?.25:0)-(x.joined&&x.i&&!x.auto?.3:0))
 x.p=Math.max(500,x.p*(x.food<10?.997:1.0012))
 x.g+=x.p/300+2*x.market+(x.trade?2:0)
 if(!x.i)continue
 if(x.trade){h.g+=wet?2:3;x.rel=cap(x.rel+.8)}
 if(x.joined){let tax=x.auto?1:3;x.g-=tax;h.g+=tax;if(x.l<30){x.joined=false;x.rel=30;log(x.name+' keluar dari persekutuan')}}
 if(x.talk&&!--x.talk){if(ready(x)){x.joined=true;log(x.name+' bergabung')}else log(x.name+' menunda kesepakatan')}
 if(x.g>=70&&m%4===x.i%4&&x.f+x.market<10)build(x,x.food<140||x.f<2?'f':'market')
 if(m%6===0){let y=s.z[1+(x.i+m/6)%9];if(y.food<100&&x.food>150&&y.g>=5){x.food-=30;y.food+=30;x.g+=5;y.g-=5}}
 }
 let a=realm()
 if([h.f>1||h.market,a.leg>=60,a.n>=3,a.n>=5&&a.leg>=65,a.n===10&&a.leg>=75,s.z[6].trade||s.z[7].trade,m>=60&&a.stable>=80][s.chapter]){log('Bab selesai · '+goals[s.chapter++]);s.fame+=3}
 if(m===3||m%29===0||m===12&&s.z.some(x=>x.trade))s.events.push(m===3?'Jamuan tetua':m===12?'Saudagar pesisir':'Panen menyusut')
}
function tick(){if(++s.day%30===0)month()}
