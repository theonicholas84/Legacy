const $=q=>document.querySelector(q),side=$('aside'),menu=$('section'),hud=$('#hud'),B=(t,f,g='')=>`<button class="${g}" onclick="${f}">${t}</button>`,R=Math.round
let speed=0,page='',locked=false
const labels={g:'Kas',p:'Penduduk',leg:'Legitimasi',stable:'Stabilitas',loyal:'Kesetiaan',welfare:'Kecukupan',food:'Beras',price:'Harga beras'}
function metric(k,d=0){return `<button onmouseenter="if(!locked)tip('${k}',${d},this)" onclick="tip('${k}',${d},this,true)">${labels[k]} ${R(realm()[k])} ⓘ</button>`}
function clearTips(d=0){document.querySelectorAll('article').forEach((v,i)=>{if(i>=d)v.remove()});if(!d)locked=false}
function tip(k,d,el,pin=false){
 clearTips(d);locked=pin;let a=realm(),x=s.z[0],old=s.history.at(-1)
 let [desc,next]={
 g:['Kas Balige. Pajak bulanan penduduk ÷ 300, +2 per pasar, +2 atau 3 per mitra dan upeti 1–3 per anggota. Bangun pasar untuk membiayai utusan.','p'],
 p:['Jumlah warga anggota. Pertumbuhan 0,12% per bulan, turun 0,3% bila stok lokal di bawah 10. Jaga panen untuk menjaga pajak.','food'],
 leg:[`Mandat politik = 22 + ${(.2*a.welfare).toFixed(1)} pangan + ${(.25*a.loyal).toFixed(1)} kesetiaan + ${s.fame} reputasi + ${2*a.n} wilayah. Maks 100. Selesaikan bab untuk membuka integrasi di 55.`,'loyal'],
 stable:['Rata-rata legitimasi dan kesetiaan. Target bab akhir 80. Beri otonomi.','leg'],
 loyal:['Rata-rata dukungan anggota. Stok di bawah 30 mengurangi 4 per bulan, otonomi menambah 0,25. Anggota keluar di bawah 30.','welfare'],
 welfare:['Rata-rata persentase stok terhadap 130 unit, dibatasi 100 per wilayah. Bangun sawah untuk menaikkan legitimasi.','food'],
 food:['Cadangan Balige = stok + produksi − kebutuhan, maksimum 300. Sawah menambah 20 sebelum faktor musim. Kekurangan menekan populasi.','price'],
 price:[`Harga Balige ${x.price.toFixed(2)} G. Dasar 7 × (kebutuhan ${R(x.need||0)} + 100) ÷ (panen ${R(x.out||0)} + 65% stok awal bulan), batas 3–18. Harga di atas 10 menekan dukungan. Tambah sawah. Harga pembukaan 7.`,'food']
 }[k]
 let v=document.createElement('article');v.innerHTML=B('×','clearTips()','close')+'<b>'+labels[k]+' · '+a[k].toFixed(1)+'</b><p>'+desc+'</p>'+(old?'Catatan sebelumnya '+old[k].toFixed(1):'')+'<br>'+(d<2?metric(next,d+1):'')+B(pin?'Lepas':'Kunci',pin?'clearTips()':"locked=true;this.textContent='Terkunci'")+B('Ensiklopedia',"clearTips();panel('help')")
 document.body.append(v);let r=el.getBoundingClientRect();v.style.left=cap(r.right+4+v.offsetWidth<innerWidth?r.right+4:r.left-v.offsetWidth-4,2,innerWidth-v.offsetWidth-2)+'px';v.style.top=cap(r.bottom+4,2,innerHeight-v.offsetHeight-3)+'px'
}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('article,button[onmouseenter]'))clearTips()})
onkeydown=e=>{if(e.key==='Escape')clearTips()}
function main(){
 speed=0;page='';side.innerHTML=hud.innerHTML='';clearTips()
 menu.innerHTML='<div><small>DANAU TOBA　✦　1600</small><h1>LEGACY</h1>'+B('Kampanye baru',"startScreen()",'gold')+(localStorage.legacy?B('Lanjutkan',"loadGame('legacy')"):'')+B('Muat permainan',"files()")+B('Atlas dunia',"atlas()")+B('Pengaturan',"settings()")+B('Ensiklopedia',"guide()")+'</div>'
}
const back=()=>B('← Kembali','main()')
function startScreen(){menu.innerHTML='<div><small>01 / SEJARAH ALTERNATIF</small><h2>Balige, 1600</h2><p>Sebagai Sisingamangaraja I, satukan sepuluh huta melalui perdagangan dan musyawarah. Skenario, tokoh pendukung, batas dan angka adalah rekaan.</p><p>Bangun sawah di Balige, lalu tekan ▶. Pilih huta lain untuk mengirim utusan.</p>'+B('Mulai kampanye','run(fresh())','gold')+back()+'</div>'}
function guide(){menu.innerHTML='<div>'+help()+back()+'</div>'}
function help(){return '<h2>Ensiklopedia</h2>◆ Wilayah anggota. Geser peta dan gunakan roda atau dua jari. Klik angka ⓘ untuk mengunci rincian. <hr>Setahun 360 hari. Panen = (88% kebutuhan + 20 per sawah) × 1,18 pada bulan 1–6 atau 0,85 pada bulan 7–12. Setiap 29 bulan panen tinggal 55%.<hr>Kirim utusan, buka dagang lalu penuhi syarat dewan. Otonomi mengurangi upeti dari 3 ke 1 G. Musyawarah memakan enam bulan. Periksa Jurnal untuk tujuan berikutnya.'}
function atlas(){menu.innerHTML='<div><h2>Atlas dunia</h2>'+names.map((n,i)=>B(n+' · '+chiefs[i],`zoom=1;dx=(270-${points[i][0]})*Math.max(innerWidth/540,innerHeight/330)+innerWidth*.17;dy=(165-${points[i][1]})*Math.max(innerWidth/540,innerHeight/330);sel=${i}`)).join('')+back()+'</div>'}
function settings(){menu.innerHTML='<div><h2>Pengaturan</h2>'+B('Simpan otomatis bulanan · '+(localStorage.off==='1'?'mati':'aktif'),"localStorage.off=localStorage.off==='1'?0:1;settings()")+back()+'</div>'}
function files(){menu.innerHTML='<div><h2>Muat permainan</h2>'+['legacy','slot'].map(k=>localStorage[k]?B((k==='slot'?'Manual':'Terakhir')+' · hari '+JSON.parse(localStorage[k]).day,`loadGame('${k}')`):'').join('')+'<p>Impor JSON</p><input type=file accept=".json" onchange="importGame(this)">'+back()+'</div>'}
function loadGame(k){run(JSON.parse(localStorage[k]))}
async function importGame(el){try{let a=JSON.parse(await el.files[0].text());for(let x of a.z){for(let k of ['wood','wait','talk','f','market','price','rel','g','l','food','p'])if(!Number.isFinite(x[k]))throw Error();if(x.job&&(!['f','market'].includes(x.job.key)||!Number.isInteger(x.job.left)))throw Error()}if(!Number.isFinite(a.fame)||!Number.isInteger(a.chapter))throw Error();if(a.z.length!==10||!a.z.every((x,i)=>x.i===i&&x.name===names[i]&&Number.isFinite(x.p))||!Number.isInteger(a.day)||!Array.isArray(a.history)||!Array.isArray(a.events)||!Array.isArray(a.log))throw Error();run(a)}catch{alert('Berkas tidak sesuai')}}
function save(k='legacy'){localStorage[k]=JSON.stringify(s)}
function download(){let a=document.createElement('a');a.download='Legacy.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(s)]));a.click()}
function run(a){s=a;menu.innerHTML='';sel=dx=dy=speed=0;zoom=innerWidth<700?.65:1;frame();panel(s.events.length?'event':'region')}
function frame(){
 let a=realm()
 hud.innerHTML='<header><b> L E G A C Y </b>'+['g','p','leg','stable'].map(k=>metric(k)).join('')+'<span id=date></span>'+[0,1,2,3,5].map(v=>B(['Jeda','▶','2×','3×','','5×'][v],`speed=${v};frame()`,speed===v?'gold':'')).join('')+'</header><nav>'+['⌂ Huta','⚖ Pasar','✧ Jurnal','⚑ Kabar '+s.events.length,'☰ Menu'].map((t,i)=>B(t,`panel('${['region','market','journal','event','save'][i]}')`)).join('')+'</nav><footer><select onchange="mode=this.selectedIndex">'+['Politik','Populasi','Ekonomi','Dagang','Medan','Relasi'].map((n,i)=>'<option '+(mode===i?'selected':'')+'>'+n+'</option>').join('')+'</select>'+B('−','zoom=Math.max(.55,zoom-.2)')+B('＋','zoom=Math.min(3,zoom+.2)')+B('⌖','dx=dy=0;zoom=1;sel=0')+'</footer>';dateText()
}
function dateText(){$('#date').textContent=(s.day%30+1)+' / '+(1+Math.floor(s.day/30)%12)+' / '+(1600+Math.floor(s.day/360))}
function safe(v){return String(v).replaceAll('&','&amp;').replaceAll('<','&lt;')}
function panel(k){
 page=k;if(!k){side.innerHTML='';return}
 let x=s.z[sel],a=realm(),h=s.z[0],v='',button=(t,n)=>B(t,`act(${n})`),title=t=>'<h2>'+t+'</h2>'
 if(k==='region'){
 v='<small>'+(x.joined?'◆ ANGGOTA':'HUTA MERDEKA')+'</small>'+title(x.name)+chiefs[sel]+' · '+R(x.p)+' jiwa<hr>Kas '+R(x.g)+' G　 Kayu '+x.wood+'<br>Beras '+R(x.food)+'　 Kesetiaan '+R(x.l)+'%<br>Sawah '+x.f+'　 Pasar '+x.market+'<hr>'
 if(!sel)v+=metric('food')+metric('price')+'<p>'+safe(goals[s.chapter]||'Kerajaan makmur')+'</p>'
 if(x.joined)v+=x.job?'Konstruksi '+(x.job.key==='f'?'sawah':'pasar')+' · '+x.job.left+' bulan':x.g>=50&&x.wood>=12&&x.p>=600?'50 G dan 12 kayu lokal · 600 warga · 3 bulan'+button('Bangun sawah　＋20 panen',0)+button('Bangun pasar　＋2 G/bulan',1):'Butuh 50 G, 12 kayu dan 600 warga.'
 if(sel){
 v+='<p>Relasi '+R(x.rel)+' / 100　'+(x.trade?'Mitra dagang':'Tanpa dagang')+'</p>'
 if(x.rel<100)v+=x.wait?'Utusan kembali dalam '+x.wait+' bulan':h.g>=15?button('Utusan　−15 G · +16 relasi',2):'Utusan perlu 15 G'
 if(!x.trade)v+=x.rel>=45?button('Sepakati perdagangan',3):' Dagang perlu relasi 45.'
 if(!x.auto)v+=button('Jamin otonomi　+10 relasi',4)
 if(!x.joined)v+=x.talk?'Musyawarah · '+x.talk+' bulan':ready(x)?button('Mulai musyawarah · 6 bulan',5):'<hr>Dewan menunggu '+[x.rel<70?'relasi 70':'',!x.trade?'perjanjian dagang':'',a.leg<55?'legitimasi 55':'',x.i%2&&!x.auto?'otonomi':'',x.l<50?'kesetiaan 50':''].filter(Boolean).join(', ')
 }
 }
 if(k==='market')v=title('Pasar beras')+(s.day%360<180?'Musim hujan':'Musim kering')+' · '+metric('price')+'<p>Wilayah · panen / kebutuhan · G</p>'+s.z.map(z=>B(z.name+'　'+(z.need?R(z.out)+' / '+R(z.need):'pembukaan')+'　'+z.price.toFixed(1),`sel=${z.i};panel('region')`)).join('')
 if(k==='journal')v=title(s.chapter>=5?'Kerajaan Batak':s.chapter>=4?'Konfederasi Klan':a.n>=3?'Persekutuan Huta':'Huta Balige')+a.n+' / 10 wilayah '+metric('loyal')+'<hr>'+goals.map((t,i)=>(i<s.chapter?'✓ ':i===s.chapter?'➤ ':'○ ')+t).join('<br>')+'<hr>'+s.log.map(safe).join('<br>')
 if(k==='event')v=title('Kabar huta')+(s.events.length?'<h3>'+safe(s.events[0])+'</h3>Bagikan cadangan pada keluarga terdampak atau pungut iuran untuk kas bersama.'+(h.food>=30?button('Berbagi · −30 beras, +2 reputasi',6):'<p>Perlu 30 beras</p>')+button('Iuran · +25 G, −6 kesetiaan Balige',7):'Belum ada keputusan tertunda.')
 if(k==='help')v=help()
 if(k==='save'){speed=0;frame();v=title('Legacy')+B('Simpan manual',"save('slot');this.textContent='Tersimpan'")+B('Ekspor JSON','download()')+B('Ensiklopedia',"panel('help')")+B('Simpan & kembali ke awal','save();main()')}
 let scroll=k===side.dataset.page?side.scrollTop:0;side.dataset.page=k;side.innerHTML=B('×',"panel('')",'close')+v;side.scrollTop=scroll
}
function act(n){
 let x=s.z[sel],h=s.z[0]
 if(n<2)build(x,n?'market':'f')
 if(n===2){h.g-=15;x.rel=cap(x.rel+16);x.wait=2}
 if(n===3)x.trade=true
 if(n===4){x.auto=true;x.rel=cap(x.rel+10)}
 if(n===5)x.talk=6
 if(n>=6){log(s.events.shift()+(n===6?' · berbagi':' · iuran'));if(n===6){h.food-=30;s.fame+=2}else{h.g+=25;h.l=cap(h.l-6)}}
 frame();panel(page)
}
setInterval(()=>{if(!speed)return;for(let i=0;i<speed;i++){tick();if(s.day%30===0){if(localStorage.off!=='1')save();frame();panel(page)}}dateText()},100)
main()
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js')
