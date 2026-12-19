
const N=["Alun-Alun Batang","Pantai Sigandu","Batang Dolphin Center","Pantai Ujungnegoro","Pantai Celong","Pantai Jodo Gringsing","Kolam Renang Bandar","Forest Kopi Kembang Langit","Kebun Teh Pagilaran","Curug Genting","Curug Lojahan","Curug Gombong Pecalungan","Curug Macan Kumbang Reban","Pantai Cemoro Sewu"];
const ICON=["🏛️","🏖️","🐬","🏝️","🏖️","🌊","🏊","☕","🍃","💦","💦","💦","💦","🏖️"];
const POS=[[607,467],[258,226],[455,323],[304,525],[775,353],[985,248],[790,575],[985,663],[985,421],[1153,300],[1213,557],[682,209],[833,163],[166,634]];
const E=[[1,2,3,8],[1,3,3.5,9],[2,3,.5,2],[3,4,3.5,10],[1,5,8,18],[5,6,7,15],[1,7,18,35],[7,8,8,20],[7,9,14,30],[9,10,8,20],[7,11,10,25],[10,11,6,15],[1,12,20,35],[12,13,7,18],[2,14,.6,2],[4,14,3,8]];
const adj={};for(let i=1;i<=14;i++)adj[i]=[];E.forEach((e,i)=>{adj[e[0]].push([e[1],e,i]);adj[e[1]].push([e[0],e,i])});
const eOf=(a,b)=>E.find(e=>(e[0]==a&&e[1]==b)||(e[0]==b&&e[1]==a));
const r1=x=>Math.round(x*10)/10;
const $=id=>document.getElementById(id),nm=v=>`V${v} – ${N[v-1]}`;
// ---------- ALGORITMA ----------
function dijkstra(s,t,w){const d={},p={},done=new Set(),steps=[];for(let i=1;i<=14;i++){d[i]=Infinity;p[i]=null}d[s]=0;let it=0;
 while(done.size<14){let u=null;for(let i=1;i<=14;i++)if(!done.has(i)&&(u===null||d[i]<d[u]))u=i;if(u===null||d[u]===Infinity)break;done.add(u);const rel=[];
  for(const[v,e]of adj[u])if(!done.has(v)&&d[u]+e[w]<d[v]){d[v]=d[u]+e[w];p[v]=u;rel.push(v)}
  steps.push({it:++it,u,d:{...d},p:{...p},done:new Set(done),rel});if(u===t)break}
 let path=null;if(d[t]<Infinity){path=[];for(let c=t;c!==null;c=p[c])path.unshift(c)}return{dist:d,prev:p,path,steps,cost:d[t]}}
function bellmanFord(s,w){const d={};for(let i=1;i<=14;i++)d[i]=Infinity;d[s]=0;for(let k=0;k<13;k++)for(const e of E){if(d[e[0]]+e[w]<d[e[1]])d[e[1]]=d[e[0]]+e[w];if(d[e[1]]+e[w]<d[e[0]])d[e[0]]=d[e[1]]+e[w]}return d}
function longest(s,t,w){let best=null,bw=-1,cnt=0;const vis=new Set([s]);(function f(u,p,sum){if(u===t){cnt++;if(sum>bw){bw=sum;best=[...p]}return}for(const[v,e]of adj[u])if(!vis.has(v)){vis.add(v);p.push(v);f(v,p,sum+e[w]);p.pop();vis.delete(v)}})(s,[s],0);return{path:best,cost:bw,count:cnt}}
function allPaths(s,t){const out=[];(function g(path){const u=path[path.length-1];if(u===t){out.push(path);return}for(const[v]of adj[u])if(!path.includes(v))g(path.concat(v))})([s]);return out}
const sum=(path,w)=>{let x=0;for(let i=0;i<path.length-1;i++)x+=eOf(path[i],path[i+1])[w];return r1(x)};
// ---------- UI ----------
const svg=$('map'),NS='http://www.w3.org/2000/svg';
function el(t,a,p){const x=document.createElementNS(NS,t);for(const k in a)x.setAttribute(k,a[k]);(p||svg).appendChild(x);return x}
const gE=el('g',{}),gR=el('g',{}),gN=el('g',{});
E.forEach((e,i)=>{const a=POS[e[0]-1],b=POS[e[1]-1];const l=el('line',{class:'el',x1:a[0],y1:a[1],x2:b[0],y2:b[1]},gE);l.innerHTML=`<title>e${i+1}: V${e[0]}–V${e[1]}, ${e[2]} km / ${e[3]} menit</title>`;
 l.onclick=()=>info(`<b>e${i+1}</b>: ${nm(e[0])} ↔ ${nm(e[1])}<br>${e[2]} km / ${e[3]} menit (estimasi PDF)`)});
POS.forEach((p,i)=>{const g=el('g',{class:'nd',id:'n'+(i+1)},gN);el('circle',{cx:p[0],cy:p[1],r:22},g);const t=el('text',{x:p[0],y:p[1]+5},g);t.textContent=i+1;const l=el('text',{x:p[0],y:p[1]-30,class:'nl'},g);l.textContent=N[i];g.onclick=()=>show(i+1)});
for(const id of['src','dst']){const s=$(id);for(let i=1;i<=14;i++)s.add(new Option(nm(i),i))}$('src').value=1;$('dst').value=9;
function info(h){$('res').innerHTML=h}
function show(v){const nb=adj[v].map(([u,e])=>`${nm(u)}: ${e[2]} km / ${e[3]} mnt`).join('<br>');
 info(`<div class="ph">${ICON[v-1]}</div><span class="small">Foto: gambar pengganti (foto asli belum disertakan)</span><br><b>${nm(v)}</b><br>Kabupaten Batang, Jawa Tengah<br><span class="small">Koordinat: belum terverifikasi (data sementara)</span><br><b>Terhubung:</b><br>${nb}<div class="row"><button class="btn" onclick="$('src').value=${v}">Pilih Sebagai Titik Asal</button><button class="btn o" onclick="$('dst').value=${v}">Pilih Sebagai Titik Tujuan</button><a class="btn s" style="background:var(--navy);color:#fff" href="#katalog">Lihat Detail Wisata</a></div>`)}
function draw(routes,s,t){gR.innerHTML='';document.querySelectorAll('.nd circle').forEach(c=>c.style.fill='');
 routes.forEach(r=>{for(let i=0;i<r.path.length-1;i++){const a=POS[r.path[i]-1],b=POS[r.path[i+1]-1],e=eOf(r.path[i],r.path[i+1]);const ln=el('line',{class:'rt',x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:r.color,style:`animation-delay:${i*.3}s`},gR);
  const tx=el('text',{class:'wl',x:(a[0]+b[0])/2,y:(a[1]+b[1])/2+(r.color=='#f97316'?16:-6)},gR);tx.textContent=`${e[2]}km/${e[3]}m`}
  r.path.forEach(v=>$('n'+v).firstChild.style.fill=r.color=='#f97316'?'#c2410c':'#047857')});
 $('n'+s).firstChild.style.fill='#2563eb';$('n'+t).firstChild.style.fill='#dc2626'}
const get=()=>({s:+$('src').value,t:+$('dst').value,w:+$('crit').value});
const unit=w=>w==2?'km':'menit';
function box(title,r,color){const dk=sum(r.path,2),wt=sum(r.path,3);return `<h3 style="color:${color};margin:8px 0">${title}</h3>Asal: ${nm(r.path[0])}<br>Tujuan: ${nm(r.path[r.path.length-1])}<br><b>${r.path.map(v=>'V'+v).join(' → ')}</b><br>Total jarak: <b>${dk} km</b><br>Total waktu: <b>${wt} menit</b><br>Simpul dilewati: ${r.path.length} | Sisi: ${r.path.length-1}`}
function shortest(){const{s,t,w}=get();const r=dijkstra(s,t,w);if(!r.path){info('Tidak ada jalur.');return null}return r}
$('bS').onclick=()=>{const{s,t}=get(),r=shortest();if(!r)return;r.color='#10b981';draw([r],s,t);info(box('HASIL RUTE TERPENDEK',r,'#059669'))};
function lng(){const{s,t,w}=get();if(s==t)return{path:[s],color:'#f97316',note:'Asal dan tujuan sama.'};const r=longest(s,t,w);r.color='#f97316';return r}
$('bL').onclick=()=>{const{s,t}=get(),r=lng();draw([r],s,t);const n=r.count===1?'<br><span class="small">Hanya ada satu jalur sederhana, jadi rute terjauh sama dengan rute terpendek.</span>':r.count?`<br><span class="small">${r.count} jalur sederhana diperiksa (DFS backtracking).</span>`:'';info(box('HASIL RUTE TERJAUH',r,'#c2410c')+n)};
$('bB').onclick=()=>{const{s,t}=get(),a=shortest(),b=lng();if(!a)return;a.color='#10b981';draw([b,a],s,t);info(box('RUTE TERPENDEK (hijau)',a,'#059669')+box('RUTE TERJAUH (oranye)',b,'#c2410c'))};
$('bR').onclick=()=>{gR.innerHTML='';document.querySelectorAll('.nd circle').forEach(c=>c.style.fill='');$('src').value=1;$('dst').value=9;info('<span class="small">Direset.</span>')};
// ---------- Dijkstra step ----------
let ds=null,di=0;
function dRender(){const T=$('dT');if(!ds){T.innerHTML='';return}const st=ds.steps[di],w=get().w;let h='<tr><th>Iterasi</th><th>Simpul Aktif</th><th>Jarak Sementara</th><th>Simpul Sebelumnya</th><th>Status</th></tr>';
 for(let v=1;v<=14;v++){const act=v===st.u;h+=`<tr style="${act?'background:#10b98133;font-weight:700':''}"><td>${st.it}</td><td>V${v}${act?' ◀ aktif':''}</td><td>${st.d[v]===Infinity?'∞':r1(st.d[v])+' '+unit(w)}</td><td>${st.p[v]?'V'+st.p[v]:'-'}</td><td>${st.done.has(v)?'Final':st.rel.includes(v)?'Diperbarui (relaksasi)':st.d[v]<Infinity?'Sementara':'Belum dikunjungi'}</td></tr>`}
 T.innerHTML=h;$('dInfo').textContent=`Iterasi ${st.it}/${ds.steps.length}: pilih V${st.u} (d=${r1(st.d[st.u])}). Relaksasi tetangga: ${st.rel.length?st.rel.map(x=>'V'+x).join(', '):'tidak ada pembaruan'}.`}
$('dS').onclick=()=>{const{s,t,w}=get();ds=dijkstra(s,t,w);di=0;dRender()};$('dN').onclick=()=>{if(!ds)$('dS').onclick();else if(di<ds.steps.length-1){di++;dRender()}};
$('dP').onclick=()=>{if(ds&&di>0){di--;dRender()}};$('dR').onclick=()=>{ds=null;$('dInfo').textContent='';dRender()};
// ---------- Verifikasi ----------
const pill=ok=>ok===null?'<span class="nt">BELUM DIUJI</span>':ok?'<span class="ok">LULUS</span>':'<span class="no">GAGAL</span>';
function verify(){const R=[];const add=(n,ok,k)=>R.push([n,ok,k]);
 add('Seluruh simpul tersedia (14)',N.length==14&&Object.keys(adj).length==14,'');
 add('Jumlah sisi sesuai PDF (16)',E.length==16,'');
 const sd=r1(E.reduce((a,e)=>a+e[2],0)),sw=E.reduce((a,e)=>a+e[3],0);add('Bobot sesuai PDF (checksum jarak 119,1 km; waktu 270 mnt)',sd==119.1&&sw==270,`jarak ${sd}, waktu ${sw}`);
 add('Graf tak berarah (adjacency simetris)',Object.keys(adj).every(u=>adj[u].every(([v])=>adj[v].some(([x])=>x==u))),'');
 add('Semua bobot nonnegatif',E.every(e=>e[2]>=0&&e[3]>=0),'');
 let okP=true,okS=true,okBF=true,n=0;for(const w of[2,3])for(let s=1;s<=14;s++){const bf=bellmanFord(s,w);for(let t=1;t<=14;t++){const r=dijkstra(s,t,w);n++;if(!r.path||r.path[0]!=s||r.path[r.path.length-1]!=t||r.path.slice(0,-1).some((v,i)=>!eOf(v,r.path[i+1])))okP=false;if(Math.abs(sum(r.path,w)-r.cost)>1e-6)okS=false;if(Math.abs(r.cost-bf[t])>1e-6)okBF=false}}
 add('Rute Dijkstra valid (semua pasangan, '+n+' kasus)',okP,'');add('Total = jumlah bobot sisi',okS,'');add('Dijkstra = Bellman-Ford (semua pasangan, jarak & waktu)',okBF,'');
 let okSimple=true,okOpt=true,m=0;for(const w of[2,3])for(let s=1;s<=14;s++)for(let t=1;t<=14;t++){if(s==t)continue;const L=longest(s,t,w);m++;if(!L.path||new Set(L.path).size!=L.path.length)okSimple=false;const ap=allPaths(s,t);if(Math.abs(Math.max(...ap.map(p=>sum(p,w)))-r1(L.cost))>1e-6||ap.length!=L.count)okOpt=false}
 add('Rute terjauh tidak mengulang simpul',okSimple,m+' kasus');add('Rute terjauh optimal vs enumerasi seluruh jalur',okOpt,m+' kasus');
 $('vT').innerHTML='<tr><th>No</th><th>Pemeriksaan</th><th>Status</th><th>Keterangan</th></tr>'+R.map((r,i)=>`<tr><td>${i+1}</td><td>${r[0]}</td><td>${pill(r[1])}</td><td>${r[2]}</td></tr>`).join('')}
function tests(){const T=[['V1→V2',1,2,[1,2],3],['V1→V4',1,4,[1,3,4],7],['V1→V9',1,9,[1,7,9],32],['V2→V14',2,14,[2,14],.6],['V1→V13',1,13,[1,12,13],27],['V1→V1',1,1,[1],0]];
 let h='<tr><th>No</th><th>Skenario</th><th>Diharapkan</th><th>Aktual</th><th>Status</th></tr>';
 T.forEach((x,i)=>{const r=dijkstra(x[1],x[2],2),ok=JSON.stringify(r.path)==JSON.stringify(x[3])&&Math.abs(r.cost-x[4])<1e-9;h+=`<tr><td>${i+1}</td><td>${x[0]}</td><td>${x[3].map(v=>'V'+v).join('→')} (${x[4]} km)</td><td>${r.path.map(v=>'V'+v).join('→')} (${r1(r.cost)} km)</td><td>${pill(ok)}</td></tr>`});
 let ok=true,c=0;for(let s=1;s<=14;s++)for(let t=1;t<=14;t++){if(s==t)continue;const L=longest(s,t,2),ap=allPaths(s,t);c++;if(Math.abs(Math.max(...ap.map(p=>sum(p,2)))-r1(L.cost))>1e-6)ok=false}
 h+=`<tr><td>7</td><td>Rute terjauh DFS vs enumerasi jalur sederhana</td><td>Sama untuk semua pasangan</td><td>${c} pasangan diperiksa</td><td>${pill(ok)}</td></tr>`;$('tT').innerHTML=h}
function validate(){const V=[];const add=(s,e,a,ok,k)=>V.push([s,e,a,ok,k||'']);
 add('Pengguna dapat memilih titik asal','Dropdown berisi 14 simpul',$('src').options.length+' opsi',$('src').options.length==14);
 add('Pengguna dapat memilih titik tujuan','Dropdown berisi 14 simpul',$('dst').options.length+' opsi',$('dst').options.length==14);
 add('Marker dapat diklik','14 marker ada',document.querySelectorAll('.nd').length+' marker',document.querySelectorAll('.nd').length==14);
 show(3);const h=$('res').innerHTML;add('Popup menampilkan gambar','Ada gambar/pengganti berlabel','',h.includes('class="ph"'),'Foto asli belum ada: gambar pengganti berlabel');add('Popup menampilkan informasi lokasi','Nama, simpul, tetangga','',h.includes('Terhubung')&&h.includes('V3'));
 $('src').value=1;$('dst').value=9;$('bS').click();const a=$('res').innerHTML;add('Sistem mencari rute terpendek','V1→V7→V9','',a.includes('V1 → V7 → V9'));add('Total jarak ditampilkan','32 km','',a.includes('32 km'));add('Peta menampilkan jalur','Garis rute hijau digambar','',gR.children.length>0);
 $('bL').click();add('Sistem mencari rute terjauh','Ada hasil terjauh','',$('res').innerHTML.includes('HASIL RUTE TERJAUH'));
 add('Responsif HP dan laptop','Tampil baik di kedua ukuran','',null,'Uji manual: perkecil jendela / buka di HP');$('bR').click();
 $('valT').innerHTML='<tr><th>No</th><th>Skenario</th><th>Diharapkan</th><th>Aktual</th><th>Status</th><th>Keterangan</th></tr>'+V.map((v,i)=>`<tr><td>${i+1}</td><td>${v[0]}</td><td>${v[1]}</td><td>${v[2]||(v[3]===null?'-':v[3]?'sesuai':'tidak sesuai')}</td><td>${pill(v[3])}</td><td>${v[4]}</td></tr>`).join('')}
$('vRun').onclick=verify;$('tRun').onclick=tests;$('valRun').onclick=validate;
$('vT').innerHTML='<tr><td class="nt">BELUM DIUJI – klik tombol</td></tr>';
// ---------- Katalog ----------
$('cat').innerHTML=N.map((n,i)=>`<div class="card"><div class="ph">${ICON[i]}</div><small class="small">Gambar pengganti</small><br><b>V${i+1} – ${n}</b><br><span class="small">Kabupaten Batang, Jawa Tengah</span><div class="row"><a class="btn s" style="background:var(--navy);color:#fff" href="#peta" onclick="show(${i+1})">Lihat di Peta</a><a class="btn" href="#rute" onclick="$('dst').value=${i+1}">Cari Rute ke Sini</a></div></div>`).join('');
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.1});document.querySelectorAll('section').forEach(s=>io.observe(s));

// ---------- Tambahan mobile: zoom/pan sentuh, menu, info lokasi ----------
const LOC=[[-6.9086,109.7258],[-6.8960,109.7110],[-6.8930,109.7180],[-6.8800,109.7680],[-6.9000,109.8300],[-6.9100,109.8900],[-7.0530,109.8770],[-7.0900,109.8800],[-7.1700,109.8800],[-7.1900,109.9100],[-7.1700,109.9000],[-7.0300,109.8300],[-7.0100,109.8600],[-6.8850,109.7230]];
function show(v){const la=LOC[v-1][0],lo=LOC[v-1][1],nb=adj[v].map(([u,e])=>`${nm(u)}: <b>${e[2]} km</b> / ${e[3]} mnt`).join('<br>'),d=v==1?null:dijkstra(1,v,2);
 info(`<img class="pf" alt="${N[v-1]}" src="assets/images/v${v}.jpg" onerror="this.onerror=null;this.src='assets/images/v${v}.svg';this.nextElementSibling.style.display='block'"><span class="small" style="display:none">Gambar pengganti. Simpan foto asli sebagai assets/images/v${v}.jpg.</span><br><b>${nm(v)}</b><br>Alamat: Kabupaten Batang, Jawa Tengah <span class="small">(alamat rinci belum diverifikasi)</span><br>Koordinat: ${la}, ${lo} <span class="small">(perkiraan kasar, belum diverifikasi)</span><br>${d?`Jarak terpendek dari V1: <b>${r1(d.cost)} km</b><br>`:''}<b>Simpul terhubung:</b><br>${nb}<div class="row"><button class="btn" onclick="$('src').value=${v}">Pilih Sebagai Titik Asal</button><button class="btn o" onclick="$('dst').value=${v}">Pilih Sebagai Titik Tujuan</button><a class="btn s" style="background:var(--navy);color:#fff" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(N[v-1]+' Batang')}">Buka di Google Maps</a></div>`);
 $('res').scrollIntoView({behavior:'smooth',block:'nearest'})}
const vb={x:90,y:100,w:1180,h:640},VB0={...vb};let moved=false;const P=new Map();
const setVB=()=>svg.setAttribute('viewBox',vb.x+' '+vb.y+' '+vb.w+' '+vb.h);
function zoom(f,cx,cy){const nw=Math.min(VB0.w*1.2,Math.max(VB0.w/6,vb.w*f)),k=nw/vb.w;if(cx===undefined){cx=vb.x+vb.w/2;cy=vb.y+vb.h/2}vb.x=cx-(cx-vb.x)*k;vb.y=cy-(cy-vb.y)*k;vb.w=nw;vb.h*=k;setVB()}
const pt=e=>{const r=svg.getBoundingClientRect();return[vb.x+(e.clientX-r.left)/r.width*vb.w,vb.y+(e.clientY-r.top)/r.height*vb.h]};
let sx=0,sy=0;
svg.addEventListener('pointerdown',e=>{P.set(e.pointerId,e);if(P.size==1){moved=false;sx=e.clientX;sy=e.clientY}});
svg.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const r=svg.getBoundingClientRect(),o=P.get(e.pointerId);
 if(P.size==1){if(Math.hypot(e.clientX-sx,e.clientY-sy)>6)moved=true;if(moved){vb.x-=(e.clientX-o.clientX)*vb.w/r.width;vb.y-=(e.clientY-o.clientY)*vb.h/r.height;setVB()}}
 else if(P.size==2){const v=[...P.values()],q=v[0].pointerId==e.pointerId?v[1]:v[0],d0=Math.hypot(o.clientX-q.clientX,o.clientY-q.clientY),d1=Math.hypot(e.clientX-q.clientX,e.clientY-q.clientY);moved=true;if(d0&&d1){const c=pt({clientX:(e.clientX+q.clientX)/2,clientY:(e.clientY+q.clientY)/2});zoom(d0/d1,c[0],c[1])}}
 P.set(e.pointerId,e)});
['pointerup','pointercancel','pointerleave'].forEach(t=>svg.addEventListener(t,e=>P.delete(e.pointerId)));
svg.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false}},true);
svg.addEventListener('wheel',e=>{e.preventDefault();const c=pt(e);zoom(e.deltaY<0?.85:1/.85,c[0],c[1])},{passive:false});
$('zi').onclick=()=>zoom(.7);$('zo').onclick=()=>zoom(1/.7);$('zr').onclick=()=>{Object.assign(vb,VB0);setVB()};
const navEl=document.querySelector('nav');$('burger').onclick=()=>navEl.classList.toggle('open');document.querySelectorAll('#links a').forEach(a=>a.addEventListener('click',()=>navEl.classList.remove('open')));
