const GN=['Primer','Sekunder','Tersier'],gi=c=>'ABCDEF'.indexOf(c)<0?2:c<'C'?0:1,GC=['#66B82E','#0091DA','#EB8A1C'];
const PL=['#0091DA','#D95F02','#EB8A1C','#66B82E','#7A5CC2','#2AA6A0','#8FA3BF'];
const f=(n,d=2)=>n==null?'–':n.toLocaleString('id-ID',{minimumFractionDigits:d,maximumFractionDigits:d});
const pick=o=>D.filter(r=>{for(const k in o)if(r[k]!==o[k])return false;return true}),v=o=>{const r=pick(o)[0];return r?r.v:null};
const cs=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim(),cls=n=>n==null?'':n<0?'neg':'pos',avg=a=>a.reduce((s,x)=>s+x,0)/a.length;
const TY=(j,d,y)=>v({g:'Ringkasan',f:'Tahunan',j,d,y}),sv=(n,y,j,d)=>v({g:LU,f:'Tahunan',k:n,y,j,d});
const secs=pick({g:LU,f:'Tahunan',j:'Nilai PDRB',d:'ADHB',y:2025}).map(r=>({n:r.k,c:r.c}));
const sec=(y,b)=>secs.map(s=>({...s,v:sv(s.n,y,'Nilai PDRB',b),s:sv(s.n,y,'Distribusi','ADHB'),g:sv(s.n,y,'Pertumbuhan','ADHK'),k:sv(s.n,y,'Nilai PDRB','ADHK')}));
const exs=pick({g:'Pengeluaran',f:'Tahunan',j:'Nilai PDRB',d:'ADHB',y:2025}).map(r=>r.k),XN={'Konsumsi Rumah Tangga':'Konsumsi Rumah Tangga','Konsumsi LNPRT':'Konsumsi LNPRT','Konsumsi Pemerintah':'Konsumsi Pemerintah','PMTB (Pembentukan Modal Tetap Bruto)':'PMTB','Perubahan Inventori':'Perubahan Inventori','Net Ekspor (Ekspor - Impor)':'Net Ekspor'};
const exr=(y,b)=>exs.map(k=>({n:XN[k]||k,k,v:v({g:'Pengeluaran',f:'Tahunan',k,y,j:'Nilai PDRB',d:b}),s:v({g:'Pengeluaran',f:'Tahunan',k,y,j:'Distribusi',d:'ADHB'}),g:v({g:'Pengeluaran',f:'Tahunan',k,y,j:'Pertumbuhan',d:'ADHK'})}));
const srt=(a,k)=>[...a].sort((p,q)=>q[k]-p[k]);
Chart.defaults.font.family="'Plus Jakarta Sans',system-ui,Arial,sans-serif";Chart.defaults.font.size=11;Chart.defaults.animation={duration:matchMedia('(prefers-reduced-motion:reduce)').matches?0:350};
function chart(id,type,labels,sets,o={}){
  const mu=cs('--mu'),ln=cs('--ln2'),cat=function(x){const l=this.getLabelForValue(x);return l.length>26?l.slice(0,25)+'…':l};
  const ax=c=>({stacked:!!o.stack,grid:{color:ln},border:{display:false},ticks:Object.assign({color:mu},c?{callback:cat}:{})});
  const s=type==='doughnut'?{}:o.h?{x:ax(0),y:ax(1)}:{x:ax(1),y:ax(0)};
  if(o.max)s[o.h?'x':'y'].max=o.max;if(o.y2)s.y1={position:'right',grid:{drawOnChartArea:false},border:{display:false},ticks:{color:mu}};
  CH.push(new Chart(document.getElementById(id),{type,data:{labels,datasets:sets},options:{responsive:true,maintainAspectRatio:false,indexAxis:o.h?'y':'x',cutout:'70%',
   plugins:{legend:{display:sets.length>1||type==='doughnut',position:o.lg||'bottom',labels:{color:mu,boxWidth:8,boxHeight:8,usePointStyle:true}},tooltip:{callbacks:{label:c=>{const p=c.parsed,x=typeof p==='object'?(o.h?p.x:p.y):p;return ' '+(type==='doughnut'?c.label:c.dataset.label)+': '+f(x)+(o.u||'')}}}},scales:s}}));
}
const ds=(l,d,c,x={})=>Object.assign({label:l,data:d,backgroundColor:c,borderColor:c,borderWidth:2,pointRadius:3,tension:.25,borderRadius:5,maxBarThickness:30},x);
const bx=(t,id,h=260)=>`<section class="bx"><h3>${t}</h3><div class="cvs" style="height:${h}px"><canvas id="${id}"></canvas></div></section>`;
const sc=(t,val,d,id)=>`<div class="bx sc"><div class="t">${t}</div><div class="v">${val}</div><div class="d">${d}</div>${id?`<div class="sp"><canvas id="${id}"></canvas></div>`:''}</div>`;
const dl=(a,z,lab)=>z==null?'':`<span class="${cls(a-z)}">${a>=z?'▲':'▼'} ${f(Math.abs((a/z-1)*100),1)}%</span> vs ${lab}`;
const tbl=(h,rows,n)=>`<div class="bx"><div class="tb"><table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div><div class="pgn">1 - ${rows.length} / ${rows.length}</div></div>`;
const bar=(x,m,c)=>`<div class="br"><i style="width:${Math.max(0,x)/m*100}%;background:${c}"></i><span>${f(x)}</span></div>`;
const pc=n=>n==null?'–':`<span class="${cls(n)}">${f(n)}%</span>`;
const spark=(id,data,c)=>CH.push(new Chart(document.getElementById(id),{type:'line',data:{labels:YR,datasets:[{data,borderColor:c,borderWidth:2,tension:.3,pointRadius:YR.map(t=>t==S.y?3:0),backgroundColor:c}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{enabled:false}},scales:{x:{display:false},y:{display:false}}}}));
const grpSum=(y,b)=>[0,1,2].map(i=>sec(y,b).filter(r=>gi(r.c)==i).reduce((s,r)=>s+r.s,0));
function p1(){return p1b()+hl()}
function hl(){const y=S.y,gs=YR.map(t=>TY('Pertumbuhan','ADHK',t)),mx=gs.indexOf(Math.max(...gs)),mn=gs.indexOf(Math.min(...gs)),t3=srt(sec(y,'ADHB'),'s').slice(0,3),p0=grpSum(2021,'ADHB')[0],p1=grpSum(y,'ADHB')[0],st=pick({g:'Ringkasan',f:'Tahunan',j:'Nilai PDRB',d:'ADHB',y})[0].s;
  const L=[`Pertumbuhan ekonomi tertinggi selama 2021–2025 terjadi pada ${YR[mx]} (${f(gs[mx])}%) dan terendah pada ${YR[mn]} (${f(gs[mn])}%).`,`${t3[0].n} adalah lapangan usaha terbesar pada ${y} (${f(t3[0].s)}%); tiga sektor terbesar bersama-sama menyumbang ${f(t3.reduce((s,r)=>s+r.s,0))}% PDRB ADHB.`];
  if(y>2021)L.push(`Kontribusi sektor primer ${p1<p0?'turun':'naik'} ${f(Math.abs(p1-p0))} poin sejak 2021 (${f(p0)}% menjadi ${f(p1)}%).`);
  if(st!=='Final')L.push(`Angka ${y} berstatus ${st.toLowerCase()} sehingga dapat direvisi BPS.`);
  return `<section class='bx'><h3>Sorotan ${y}</h3><ul class='hl'>${L.map(x=>`<li>${x}</li>`).join('')}</ul></section>`}
function p1b(){
  const y=S.y,a=TY('Nilai PDRB','ADHB',y),a0=TY('Nilai PDRB','ADHB',y-1),k=TY('Nilai PDRB','ADHK',y),k0=TY('Nilai PDRB','ADHK',y-1),g=TY('Pertumbuhan','ADHK',y),g0=TY('Pertumbuhan','ADHK',y-1),st=pick({g:'Ringkasan',f:'Tahunan',j:'Nilai PDRB',d:'ADHB',y})[0].s;
  const t5=srt(sec(y,'ADHB'),'s').slice(0,5),m=t5[0].s;
  return `<div class="g g4">${sc('PDRB ADHB (miliar Rp)',f(a),dl(a,a0,y-1),'s1')}${sc('PDRB ADHK (miliar Rp)',f(k),dl(k,k0,y-1),'s2')}${sc('Laju Pertumbuhan (%)',f(g),g0==null?'':`<span class="${cls(g-g0)}">${g>=g0?'▲':'▼'} ${f(Math.abs(g-g0))} poin</span> vs ${y-1}`,'s3')}${sc('Status Data','<span style="font-size:22px">'+st+'</span>','Tahun '+y)}</div>
  <div class="g g21">${bx('PDRB ADHK dan Laju Pertumbuhan','c1',280)}${bx('Kontribusi Kelompok Sektor, '+y,'c2',280)}</div>
  <div class="g g2">${bx('Struktur Ekonomi 2021–2025 (%)','c3',230)}${tbl(['5 Lapangan Usaha Terbesar','Kontribusi (%)','Pertumbuhan'],t5.map(r=>[r.n,bar(r.s,m,GC[gi(r.c)]),pc(r.g)]))}</div>`;
}
function a1(){
  const T=(j,d)=>YR.map(t=>TY(j,d,t));spark('s1',T('Nilai PDRB','ADHB'),PL[0]);spark('s2',T('Nilai PDRB','ADHK'),PL[3]);spark('s3',T('Pertumbuhan','ADHK'),PL[2]);
  chart('c1','bar',YR,[{type:'bar',label:'PDRB ADHK (miliar Rp)',data:T('Nilai PDRB','ADHK'),backgroundColor:YR.map(t=>t==S.y?PL[0]:PL[0]+'88'),yAxisID:'y',order:1},{type:'line',label:'Pertumbuhan (%)',data:T('Pertumbuhan','ADHK'),borderColor:PL[1],backgroundColor:PL[1],yAxisID:'y1',tension:.2,pointRadius:4,order:0}],{y2:1});
  chart('c2','doughnut',GN,[{label:'Kontribusi',data:grpSum(S.y,'ADHB'),backgroundColor:GC,borderColor:cs('--cv'),borderWidth:2}],{u:'%',lg:'right'});
  const sh=YR.map(t=>grpSum(t,'ADHB'));chart('c3','bar',YR,GN.map((n,i)=>ds(n,sh.map(r=>r[i]),GC[i])),{stack:1,h:1,max:100,u:'%'});
}
function p2(){
  const y=S.y,b=S.b,R=srt(sec(y,b),'v');S.r=R;
  return `<div class="g g2">${bx('Kontribusi Lapangan Usaha (%, ADHB)','c1',440)}${bx('Laju Pertumbuhan (%, ADHK)','c2',440)}</div><div class="nt" style="margin:-8px 0 12px">Warna batang: hijau = sektor primer, biru = sekunder, oranye = tersier.</div>
  <div class="g g21">${tbl(['Lapangan Usaha','Nilai '+b+' (miliar Rp)','Kontribusi (%)','Pertumbuhan'],R.map(r=>[r.n,f(r.v),bar(r.s,R[0].s,GC[gi(r.c)]),pc(r.g)]))}${bx('Tren Kontribusi 5 Sektor Terbesar (%)','c3',380)}</div>`;
}
function a2(){
  const r=srt(S.r,'s'),g=srt(S.r,'g');
  chart('c1','bar',r.map(x=>x.n),[ds('Kontribusi',r.map(x=>x.s),r.map(x=>GC[gi(x.c)]))],{h:1,u:'%'});
  chart('c2','bar',g.map(x=>x.n),[ds('Pertumbuhan',g.map(x=>x.g),g.map(x=>x.g<0?PL[1]:PL[0]))],{h:1,u:'%'});
  chart('c3','line',YR,r.slice(0,5).map((x,i)=>ds(x.n.slice(0,26),YR.map(t=>sv(x.n,t,'Distribusi','ADHB')),PL[i])),{u:'%'});
}
function p3(){const y=S.y,b=S.b,R=exr(y,b);
  return `<div class="g g2">${bx('Komposisi Pengeluaran (%, ADHB)','c1',300)}${bx('Nilai per Komponen (miliar Rp, '+b+')','c2',300)}</div>${tbl(['Komponen','Nilai '+b+' (miliar Rp)','Distribusi (%)','Pertumbuhan'],R.map(r=>[r.n,f(r.v),f(r.s),pc(r.g)]))}<div class="nt">Pertumbuhan perubahan inventori dan net ekspor tidak diterbitkan BPS.${b=='ADHB'?' Nilai ADHB Perubahan Inventori di publikasi BPS tidak cocok dengan total PDRB dan distribusinya, jadi perlu dikonfirmasi ke BPS.':''}</div>`;}
function a3(){const y=S.y,b=S.b,R=exr(y,b),P=R.filter(r=>r.s>0);
  chart('c1','doughnut',P.map(r=>r.n),[{label:'Distribusi',data:P.map(r=>r.s),backgroundColor:PL,borderColor:cs('--cv'),borderWidth:2}],{u:'%',lg:'right'});
  chart('c2','bar',YR,exs.map((k,i)=>ds(XN[k]||k,YR.map(t=>v({g:'Pengeluaran',f:'Tahunan',k,y:t,j:'Nilai PDRB',d:b})),PL[i])),{stack:1});}
const KL=['Maju dan tumbuh cepat','Maju tetapi tertekan','Berkembang cepat','Relatif tertinggal'];
function p4(){
  const y=Math.max(2022,S.y),K=t=>TY('Nilai PDRB','ADHK',t),B=t=>TY('Nilai PDRB','ADHB',t),cg=(a,b)=>(Math.pow(a/b,.25)-1)*100,ag=avg(YR.map(t=>TY('Pertumbuhan','ADHK',t)));
  const R=secs.map(s=>{const sh=YR.map(t=>sv(s.n,t,'Distribusi','ADHB')),gr=YR.map(t=>sv(s.n,t,'Pertumbuhan','ADHK'));return{...s,sh:avg(sh),gr:avg(gr),ds:sh[4]-sh[0],ct:(sv(s.n,y,'Nilai PDRB','ADHK')-sv(s.n,y-1,'Nilai PDRB','ADHK'))/K(y-1)*100}}),as=100/17;
  R.forEach(r=>r.k=r.sh>=as?(r.gr>=ag?0:1):(r.gr>=ag?2:3));S.a=R;
  return `<div class="g g4">${sc('Pertumbuhan Rata-rata (%/tahun)',f(ag),'2021–2025, ADHK')}${sc('CAGR PDRB ADHK (%)',f(cg(K(2025),K(2021))),'2021 ke 2025')}${sc('CAGR PDRB ADHB (%)',f(cg(B(2025),B(2021))),'2021 ke 2025')}${sc('Tambahan PDRB ADHB',f((B(2025)-B(2021))/1000)+' T','triliun Rp vs 2021')}</div>
  <div class="g g2">${bx('Sumber Pertumbuhan '+y+' (poin persen)','c1',440)}${bx('Perubahan Kontribusi 2021 ke 2025 (poin persen)','c2',440)}</div>
  <div class='g'>${bx('Peta Sektor: Rata-rata Kontribusi dan Pertumbuhan 2021–2025 (huruf = kode lapangan usaha, garis putus-putus = nilai acuan)','c3',420)}</div>
  ${tbl(['Lapangan Usaha','Kontribusi Rata-rata (%)','Pertumbuhan Rata-rata (%)','Klasifikasi'],srt(R,'sh').map(r=>[r.n,bar(r.sh,srt(R,'sh')[0].sh,GC[gi(r.c)]),pc(r.gr),KL[r.k]]))}<div class="nt">Klasifikasi sederhana: acuan rata-rata kontribusi ${f(as)}% dan pertumbuhan ${f(ag)}%, bukan Tipologi Klassen penuh.</div>`;
}
function a4(){const r=srt(S.a,'ct'),d=srt(S.a,'ds');
  chart('c1','bar',r.map(x=>x.n),[ds('Sumbangan',r.map(x=>x.ct),r.map(x=>GC[gi(x.c)]))],{h:1,u:' poin'});
  chart('c2','bar',d.map(x=>x.n),[ds('Perubahan',d.map(x=>x.ds),d.map(x=>x.ds<0?PL[1]:PL[0]))],{h:1,u:' poin'});scat()}
function scat(){const R=S.a,ag=avg(YR.map(t=>TY('Pertumbuhan','ADHK',t))),as=100/17,mu=cs('--mu'),ln=cs('--ln2'),mx=Math.ceil(Math.max(...R.map(r=>r.gr))*1.1),
  d3=GN.map((n,i)=>({type:'scatter',label:n,data:R.filter(r=>gi(r.c)==i).map(r=>({x:r.sh,y:r.gr,n:r.n,k:r.c})),backgroundColor:GC[i],pointRadius:6,pointHoverRadius:8})),
  rl=d=>({type:'line',label:'',data:d,borderColor:mu,borderDash:[5,4],borderWidth:1,pointRadius:0}),
  lab={id:'lab',afterDatasetsDraw(ch){const x=ch.ctx;x.save();x.font='600 10px '+Chart.defaults.font.family;x.fillStyle=mu;ch.data.datasets.forEach((d,i)=>{if(i<3)ch.getDatasetMeta(i).data.forEach((p,j)=>x.fillText(d.data[j].k,p.x+8,p.y-7))});x.restore()}},
  ax=t=>({type:'linear',min:0,title:{display:true,text:t,color:mu},grid:{color:ln},border:{display:false},ticks:{color:mu}});
  CH.push(new Chart(document.getElementById('c3'),{type:'scatter',plugins:[lab],data:{datasets:[...d3,rl([{x:as,y:0},{x:as,y:mx}]),rl([{x:0,y:ag},{x:34,y:ag}])]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom',labels:{color:mu,boxWidth:8,boxHeight:8,usePointStyle:true,filter:i=>i.datasetIndex<3}},tooltip:{filter:i=>i.datasetIndex<3,callbacks:{label:c=>' '+c.raw.n+': kontribusi '+f(c.raw.x)+'%, pertumbuhan '+f(c.raw.y)+'%'}}},scales:{x:Object.assign(ax('Rata-rata kontribusi (%)'),{max:34}),y:Object.assign(ax('Rata-rata pertumbuhan (%)'),{max:mx})}}}))}
const QL=pick({g:'Ringkasan',f:'Triwulanan',j:'Nilai PDRB'}).sort((a,b)=>a.y*10+PO.indexOf(a.p)-b.y*10-PO.indexOf(b.p)),qv=(g,k,j,q)=>v({g,f:'Triwulanan',k,j,y:q.y,p:q.p});
function p5(){return `<div class="g g2">${bx('PDRB Triwulanan (miliar Rp, ADHK)','c1')}${bx('Pertumbuhan c-to-c per Triwulan (%)','c2')}</div><div class="g g2">${bx('Menurut Kelompok Sektor (miliar Rp, ADHK)','c3')}${bx('Menurut Pengeluaran (miliar Rp, ADHK)','c4')}</div><div class="nt">Pertumbuhan c-to-c bersifat kumulatif sejak awal tahun; data 2022 tidak tersedia. Rincian triwulanan hanya 3 kelompok sektor dan 4 komponen pengeluaran.</div>`;}
function a5(){const lb=QL.map(q=>q.y+' '+q.p),R='Ringkasan';
  chart('c1','line',lb,[ds('PDRB Total',QL.map(q=>qv(R,'PDRB Total','Nilai PDRB',q)),PL[0],{fill:true,backgroundColor:PL[0]+'22'})]);
  chart('c2','line',PO,[2023,2024,2025].map((y,i)=>ds(String(y),PO.map(p=>v({g:R,f:'Triwulanan',k:'PDRB Total',j:'Pertumbuhan c-to-c',y,p})),PL[[0,1,3][i]])),{u:'%'});
  chart('c3','bar',lb,['Sektor Primer','Sektor Sekunder','Sektor Tersier'].map((n,i)=>ds(n,QL.map(q=>qv(LU,n,'Nilai PDRB',q)),GC[i])),{stack:1});
  chart('c4','bar',lb,['Konsumsi Rumah Tangga','Konsumsi Pemerintah','PMTB (Pembentukan Modal Tetap Bruto)','Lainnya'].map((n,i)=>ds(n.slice(0,22),QL.map(q=>qv('Pengeluaran',n,'Nilai PDRB',q)),PL[i])),{stack:1});}
function lead(pg){const y=S.y;
  if(pg==0){const g=TY('Pertumbuhan','ADHK',y),g0=TY('Pertumbuhan','ADHK',y-1);return `Ekonomi Boyolali tumbuh ${f(g)}% pada ${y}${g0==null?'':(g>=g0?', lebih tinggi':', lebih rendah')+' dari '+f(g0)+'% pada '+(y-1)}, dengan PDRB ADHB Rp${f(TY('Nilai PDRB','ADHB',y))} miliar.`}
  if(pg==1){const R=sec(y,'ADHB'),a=srt(R,'s')[0],b=srt(R,'g')[0];return `${a.n} adalah lapangan usaha terbesar pada ${y} (${f(a.s)}%), sedangkan ${b.n} tumbuh paling cepat (${f(b.g)}%).`}
  if(pg==2){const R=exr(y,'ADHB'),rt=R[0],pm=R.find(r=>r.n=='PMTB');return `Konsumsi rumah tangga berkontribusi ${f(rt.s)}% pada ${y}, sedangkan PMTB tumbuh ${f(pm.g)}%.`}
  if(pg==3){const t=srt(S.a,'ct')[0],ag=avg(YR.map(x=>TY('Pertumbuhan','ADHK',x)));return `Rata-rata pertumbuhan 2021–2025 sebesar ${f(ag)}% per tahun; ${t.n} menyumbang ${f(t.ct)} poin dari pertumbuhan ${Math.max(2022,y)}.`}
  const a=QL[0],z=QL[QL.length-1];return `PDRB ADHK triwulanan naik dari Rp${f(a.v)} miliar (${a.p} ${a.y}) menjadi Rp${f(z.v)} miliar (${z.p} ${z.y}).`}
function render(){
  CH.forEach(c=>c.destroy());CH=[];const pg=S.page,$=i=>document.getElementById(i);
  $('app').innerHTML=[p1,p2,p3,p4,p5][pg]();[a1,a2,a3,a4,a5][pg]();
  $('fy').style.display=pg<4?'':'none';$('fb').style.display=pg==1||pg==2?'':'none';
  document.querySelectorAll('nav button').forEach((b,i)=>b.classList.toggle('on',i==pg));
  $('sy').querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.v==S.y));$('sb').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.v==S.b));
  const TT=['Ringkasan ekonomi','Lapangan usaha','Pengeluaran','Analisis pertumbuhan','Tren triwulanan'],TS=['Kondisi ekonomi Kabupaten Boyolali pada tahun terpilih','Kontribusi dan pertumbuhan 17 lapangan usaha','Komponen pengeluaran dalam PDRB','Sumber pertumbuhan dan pergeseran struktur ekonomi','PDRB dan pertumbuhan per triwulan'];
  $('pt').textContent=TT[pg];$('ps').textContent=lead(pg);$('pc').textContent=pg==4?'2022–2025':S.y+(pg==1||pg==2?' · '+S.b:'');
  $('ft').textContent='Status data: '+pick({g:'Ringkasan',f:'Tahunan',j:'Nilai PDRB',d:'ADHB'}).map(r=>r.y+' '+r.s.toLowerCase()+(r.y<2024?'*':'')).join(', ')+'. *Diasumsikan final. ADHB dan ADHK tidak dicampur dalam satu grafik.';
}
const G=i=>document.getElementById(i),IC=['<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>','<path d="M5 20V11M12 20V4M19 20v-6"/>','<path d="M3 7h15a3 3 0 0 1 3 3v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 7l12-3v3"/>','<path d="M3 17l6-6 4 4 8-8"/>','<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'];
G('nav').innerHTML=TABS.map((t,i)=>`<button data-i="${i}"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[i]}</svg>${t}</button>`).join('');
G('sy').innerHTML=[...YR].reverse().map(y=>`<button data-v="${y}">${y}</button>`).join('');
G('sb').innerHTML=['ADHB','ADHK'].map(x=>`<button data-v="${x}">${x}</button>`).join('');
G('nav').onclick=e=>{const i=e.target.closest('button')?.dataset.i;if(i!=null){S.page=+i;render()}};
G('sy').onclick=e=>{const x=e.target.dataset.v;if(x){S.y=+x;render()}};G('sb').onclick=e=>{const x=e.target.dataset.v;if(x){S.b=x;render()}};
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',render);render();
