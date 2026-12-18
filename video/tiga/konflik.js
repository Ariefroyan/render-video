const LANG=window.LANG||'en', DUR=132;
const TEXT={
en:`They fired me on my birthday. Three years later, they begged me for a job. My name is Dimas. For six years, I cleaned the same shopping mall every night. I knew every broken tile, every leaking pipe, every shop that was secretly losing money. My best friend Raka worked in the mall office. I trusted him. So when I found a small empty corner nobody wanted, I told him my dream: One day, I'll open a tiny coffee stall there. One week later, Raka presented MY idea to the boss as his own. The boss loved it. Raka got promoted. And me? I was fired for entering the office area without permission, on my birthday, in front of everyone. I went home with one cardboard box. No savings. No job. But I had something Raka didn't: six years of watching how that mall really worked. I started selling coffee from a bicycle cart outside the mall. Rain or shine. My first customers were the security guards. Then the shop workers. Then people started lining up before the mall even opened. Meanwhile, Raka's fancy coffee shop inside the mall was dying. Why? Because he never listened to customers. Expensive drinks, rude staff, and rent he couldn't pay. Two years later, I opened my first real shop. Then a second. Then a fifth. Every shop hired people the mall had thrown away, just like me. Then came the call. The mall was bankrupt and being sold. Guess who had saved enough to buy it? Me. The janitor. On my first day as the new owner, Raka walked into my office, shaking. Dimas, please. I need this job. I didn't fire him. I gave him a mop, a uniform, and the night shift. Start where I started, I said. And this time, earn it. They laughed when I held a mop. Now I hold the keys to the whole building. If someone steals your idea, don't steal it back. Build something so big, they have to ask you for permission to enter.`,
id:`Mereka memecatku di hari ulang tahunku. Tiga tahun kemudian, mereka memohon pekerjaan kepadaku. Namaku Dimas. Enam tahun aku membersihkan mal yang sama setiap malam. Aku hafal setiap ubin retak, setiap pipa bocor, setiap toko yang diam-diam merugi. Sahabatku, Raka, bekerja di kantor mal. Aku percaya padanya. Jadi saat kutemukan sudut kosong kecil yang tidak diinginkan siapa pun, kuceritakan mimpiku: Suatu hari, aku akan buka kedai kopi kecil di sana. Seminggu kemudian, Raka mempresentasikan ideku ke bos sebagai idenya sendiri. Bos senang. Raka naik jabatan. Dan aku? Aku dipecat karena masuk area kantor tanpa izin, di hari ulang tahunku, di depan semua orang. Aku pulang membawa satu kardus. Tanpa tabungan. Tanpa pekerjaan. Tapi aku punya sesuatu yang tidak dimiliki Raka: enam tahun mengamati cara mal itu benar-benar bekerja. Aku mulai jualan kopi dari gerobak sepeda di luar mal. Hujan atau panas. Pelanggan pertamaku para satpam. Lalu karyawan toko. Lalu orang-orang antre sebelum mal buka. Sementara itu, kedai kopi mewah Raka di dalam mal sekarat. Kenapa? Karena dia tidak pernah mendengarkan pelanggan. Minuman mahal, staf judes, dan sewa yang tidak sanggup dia bayar. Dua tahun kemudian, kubuka toko pertamaku. Lalu toko kedua. Lalu toko kelima. Setiap toko mempekerjakan orang-orang yang dibuang mal, sama sepertiku. Lalu telepon itu datang. Mal bangkrut dan dijual. Tebak siapa yang tabungannya cukup untuk membelinya? Aku. Si petugas kebersihan. Di hari pertamaku sebagai pemilik baru, Raka masuk kantorku sambil gemetar. Dimas, tolong. Aku butuh pekerjaan ini. Aku tidak memecatnya. Kuberi dia pel, seragam, dan shift malam. Mulai dari tempatku dulu, kataku. Dan kali ini, buktikan sendiri. Dulu mereka tertawa saat aku memegang pel. Sekarang aku memegang kunci seluruh gedung. Kalau seseorang mencuri idemu, jangan curi balik. Bangun sesuatu yang begitu besar, sampai mereka harus minta izinmu untuk masuk.`};
const words=TEXT[LANG].split(/\s+/), chunks=[];let cur=[];
for(const w of words){cur.push(w);if(cur.join(' ').length>26||/[.!?]$/.test(w)){chunks.push(cur.join(' '));cur=[]}}
if(cur.length)chunks.push(cur.join(' '));
const totalChars=chunks.reduce((a,c)=>a+c.length,0);let acc=0;
const subs=chunks.map(c=>{const s=0.4+acc/totalChars*127.5;acc+=c.length;return{s,e:0.4+acc/totalChars*127.5,t:c}});
const cv=document.getElementById('c'),x=cv.getContext('2d');
const lerp=(a,b,k)=>a+(b-a)*k,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),seg=(t,a,b)=>clamp((t-a)/(b-a),0,1);
function rr(a,b,w,h,r){x.beginPath();x.roundRect(a,b,w,h,r)}
function txt(s,a,b,size,col='#fff',align='center',weight=900){x.font=`${weight} ${size}px Arial,sans-serif`;x.textAlign=align;x.lineWidth=size/7;x.strokeStyle='#111';x.strokeText(s,a,b);x.fillStyle=col;x.fillText(s,a,b)}
function sky(top,bot){const g=x.createLinearGradient(0,0,0,1280);g.addColorStop(0,top);g.addColorStop(1,bot);x.fillStyle=g;x.fillRect(0,0,720,1280)}
const shops=[['ALFAMART','#e63946'],['Indomaret','#1d6fb8'],['KOPDES','#2a9d4a'],['WARUNG','#f59e0b'],['LALAPAN','#d97706'],['TOKO HP','#7c3aed'],['SALON','#ec4899'],['BAKSO','#b91c1c'],['KOPI','#6f4e37'],['FOTO','#0891b2']];
function city(t,night=0,mall=false){
 sky(night?'#172554':'#8fd0ff',night?'#334155':'#fef3c7');
 // distant towers
 for(let i=0;i<14;i++){const w=58+(i*37)%70,h=260+(i*91)%360,bx=i*55-20;x.fillStyle=night?'#1e293b':'#93c5fd';x.fillRect(bx,620-h,w,h);
  for(let r=0;r<h/34;r++)for(let c=0;c<w/24;c++){x.fillStyle=(i+r+c)%3?(night?'#fde68a':'#dbeafe'):'#64748b';x.fillRect(bx+8+c*24,640-h+r*34,13,18)}}
 // main mall / shop row full frame
 const base=mall?300:470;
 for(let i=0;i<5;i++){const bx=i*148-10,bw=142,bh=mall?470:330,by=base;const s=shops[(i+(mall?8:0))%shops.length];
  x.fillStyle=['#fff7ed','#eff6ff','#fefce8','#fdf2f8','#ecfdf5'][i];x.fillRect(bx,by,bw,bh);
  x.fillStyle=s[1];x.fillRect(bx,by,bw,64);txt(s[0],bx+bw/2,by+43,25,'#fff');
  x.fillStyle='#bae6fd';x.fillRect(bx+12,by+82,bw-24,120);x.strokeStyle='#475569';x.lineWidth=5;x.strokeRect(bx+12,by+82,bw-24,120);
  for(let r=0;r<3;r++){x.fillStyle='#fff';x.fillRect(bx+18,by+112+r*32,bw-36,7);for(let c=0;c<6;c++){x.fillStyle=['#ef4444','#22c55e','#3b82f6','#f59e0b','#a855f7'][(c+r+i)%5];x.fillRect(bx+24+c*19,by+92+r*32,13,20)}}
  x.fillStyle='#334155';x.fillRect(bx+42,by+bh-105,58,105);x.fillStyle='#fde68a';x.fillRect(bx+88,by+bh-58,7,7);
  txt(['BUKA 24 JAM','PROMO!','ES TEH 5RB','NASI AYAM','DISKON 50%'][i],bx+bw/2,by+238,19,'#111');}
 if(mall){x.fillStyle='#111827';rr(155,205,410,86,18);x.fill();txt('MEGA MALL',360,262,54,'#ffd23f')}
 // road + sidewalk
 x.fillStyle='#cbd5e1';x.fillRect(0,base+(mall?470:330),720,90);
 x.fillStyle='#334155';x.fillRect(0,base+(mall?560:420),720,420);
 x.fillStyle='#facc15';for(let i=0;i<8;i++)x.fillRect(i*100+((t*90)%100)-50,base+(mall?650:510),58,10);
 // vehicles
 for(let i=0;i<3;i++){const vx=((t*(55+i*22)+i*280)%900)-120,vy=base+(mall?590:450)+i*62;
  x.fillStyle=['#ef4444','#3b82f6','#f59e0b'][i];rr(vx,vy,118,42,12);x.fill();x.fillStyle='#bae6fd';x.fillRect(vx+24,vy-24,62,28);
  x.fillStyle='#111';[22,88].forEach(o=>{x.beginPath();x.arc(vx+o,vy+44,15,0,7);x.fill()});txt(['B 1234','GOFOOD','GRAB'][i],vx+59,vy+28,17)}
 crowd(t,base+(mall?500:365),22);
}
function person(px,py,s,col,skin='#f2c29b',bob=0,face=1){
 py+=Math.sin(bob)*4*s;
 x.strokeStyle='#1f2937';x.lineWidth=13*s;x.lineCap='round';
 x.beginPath();x.moveTo(px,py+78*s);x.lineTo(px-24*s,py+145*s);x.moveTo(px,py+78*s);x.lineTo(px+26*s,py+145*s);x.stroke();
 x.fillStyle=col;rr(px-34*s,py+8*s,68*s,82*s,18*s);x.fill();
 x.strokeStyle=skin;x.lineWidth=12*s;x.beginPath();x.moveTo(px-30*s,py+28*s);x.lineTo(px-55*s,py+82*s);x.moveTo(px+30*s,py+28*s);x.lineTo(px+55*s,py+82*s);x.stroke();
 x.fillStyle=skin;x.beginPath();x.arc(px,py-28*s,34*s,0,7);x.fill();
 x.fillStyle='#201713';x.beginPath();x.arc(px,py-42*s,35*s,Math.PI,0);x.fill();x.fillRect(px-35*s,py-46*s,70*s,16*s);
 x.fillStyle='#111';x.beginPath();x.arc(px-12*s,py-28*s,4*s,0,7);x.arc(px+12*s,py-28*s,4*s,0,7);x.fill();
 x.strokeStyle='#7c2d12';x.lineWidth=4*s;x.beginPath();
 if(face>0)x.arc(px,py-12*s,13*s,.15*Math.PI,.85*Math.PI);else if(face<0)x.arc(px,py+2*s,13*s,1.15*Math.PI,1.85*Math.PI);else{x.moveTo(px-10*s,py-8*s);x.lineTo(px+10*s,py-8*s)}
 x.stroke();
}
function crowd(t,y,n){for(let i=0;i<n;i++){const dir=i%2?1:-1;let px=((i*97+t*(18+i%5*7)*dir)%820+820)%820-50;
 person(px,y+(i%3)*34,.42+(i%3)*.07,['#ef4444','#3b82f6','#22c55e','#f59e0b','#a855f7','#ec4899'][i%6],['#f2c29b','#c68863','#8d5524','#ffdbac'][i%4],t*5+i,1)}}
function bigChar(px,py,s,outfit,face,prop,t){
 person(px,py,s,outfit,'#f2c29b',t*2,face);
 if(prop==='mop'){x.strokeStyle='#92400e';x.lineWidth=10*s;x.beginPath();x.moveTo(px+62*s,py+55*s);x.lineTo(px+105*s,py+205*s);x.stroke();
  x.strokeStyle='#e5e7eb';x.lineWidth=7*s;for(let i=-3;i<4;i++){x.beginPath();x.moveTo(px+105*s,py+200*s);x.lineTo(px+(105+i*10)*s,py+250*s);x.stroke()}}
 if(prop==='box'){x.fillStyle='#c68b4e';x.fillRect(px-78*s,py+55*s,156*s,105*s);x.strokeStyle='#7c4a21';x.lineWidth=5*s;x.strokeRect(px-78*s,py+55*s,156*s,105*s);txt('FRAGILE',px,py+118*s,24*s,'#5b3413')}
 if(prop==='key'){x.strokeStyle='#f59e0b';x.lineWidth=18*s;x.beginPath();x.arc(px+105*s,py+35*s,42*s,0,7);x.stroke();
  x.beginPath();x.moveTo(px+135*s,py+65*s);x.lineTo(px+205*s,py+150*s);x.stroke();x.lineWidth=15*s;
  x.beginPath();x.moveTo(px+180*s,py+122*s);x.lineTo(px+220*s,py+105*s);x.moveTo(px+198*s,py+142*s);x.lineTo(px+238*s,py+125*s);x.stroke()}
 if(prop==='cup'){x.fillStyle='#fff';rr(px+52*s,py+48*s,48*s,66*s,8*s);x.fill();x.fillStyle='#6f4e37';x.fillRect(px+52*s,py+48*s,48*s,16*s);txt('KOPI',px+76*s,py+92*s,17*s,'#6f4e37')}
}
function banner(s,y=150,col='#ffd23f',size=58){x.fillStyle='rgba(0,0,0,.55)';rr(35,y-size,650,size+42,22);x.fill();txt(s,360,y,size,col)}
function cart(px,py,t,queue){
 x.fillStyle='#fff7ed';rr(px-150,py-170,300,190,18);x.fill();x.fillStyle='#b45309';x.fillRect(px-165,py-205,330,48);
 txt('KOPI DIMAS',px,py-170,38,'#fff');txt('Rp8.000',px,py-112,34,'#b91c1c');
 for(let i=0;i<5;i++){x.fillStyle='#fff';x.fillRect(px-120+i*52,py-82,36,48);x.fillStyle='#6f4e37';x.fillRect(px-120+i*52,py-82,36,13)}
 x.strokeStyle='#111';x.lineWidth=9;x.beginPath();x.arc(px-95,py+58,48,0,7);x.arc(px+105,py+58,48,0,7);x.stroke();
 for(let i=0;i<queue;i++)person(px+190+i*58,py-18,.72,['#1e3a8a','#374151','#065f46','#7c2d12','#581c87'][i%5],'#f2c29b',t*4+i,1);
}
function draw(t){
 let scene=0;
 if(t<7){ // hook split
  x.fillStyle='#1e293b';x.fillRect(0,0,360,1280);x.fillStyle='#fef3c7';x.fillRect(360,0,360,1280);
  city(t,1,true);x.fillStyle='rgba(15,23,42,.45)';x.fillRect(0,0,360,1280);
  bigChar(175,620,1.25,'#64748b',-1,'box',t);bigChar(525,620,1.25,'#111827',1,'key',t);
  banner(LANG==='en'?'FIRED → OWNER':'DIPECAT → PEMILIK',155,'#ffd23f',54);
 }else if(t<22){city(t,1,true);bigChar(360,610,1.35,'#2563eb',0,'mop',t);banner(LANG==='en'?'6 YEARS. EVERY NIGHT.':'6 TAHUN. TIAP MALAM.',150,'#fff',46)}
 else if(t<37){city(t,0,true);
   // presentation board
   x.fillStyle='#fff';rr(80,250,560,300,20);x.fill();txt(LANG==='en'?'MY COFFEE IDEA':'IDE KOPIKU',360,330,44,'#111');txt('☕  CORNER → CAFÉ',360,430,54,'#b45309');
   bigChar(215,720,1.05,'#2563eb',-1,'mop',t);bigChar(510,700,1.1,'#7c3aed',1,'cup',t);
   if(t>30)banner(LANG==='en'?'HE STOLE IT!':'IDENYA DICURI!',170,'#ef4444',58);
 }else if(t<50){city(t,0,false);bigChar(330+Math.sin(t)*8,620,1.35,'#64748b',-1,'box',t);
   // birthday cake crossed
   txt('🎂',585,430,110);x.strokeStyle='#ef4444';x.lineWidth=16;x.beginPath();x.moveTo(505,350);x.lineTo(665,500);x.moveTo(665,350);x.lineTo(505,500);x.stroke();
   banner(LANG==='en'?'FIRED ON MY BIRTHDAY':'DIPECAT PAS ULANG TAHUN',150,'#fff',42)}
 else if(t<70){city(t,t>60?0:1,false);
   if(t<58){x.strokeStyle='rgba(191,219,254,.9)';x.lineWidth=4;for(let i=0;i<70;i++){const rx=(i*83+t*260)%720,ry=(i*47+t*520)%900;x.beginPath();x.moveTo(rx,ry);x.lineTo(rx-14,ry+42);x.stroke()}}
   cart(285,760,t,Math.min(6,2+Math.floor((t-50)/4)));bigChar(150,560,.95,'#b45309',1,'cup',t);
   banner(LANG==='en'?'RAIN OR SHINE':'HUJAN ATAU PANAS',150,'#ffd23f',50)}
 else if(t<85){city(t,0,true);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,250,720,620);
   txt('💸',360,470,150);bigChar(510,690,1.1,'#7c3aed',-1,'cup',t);bigChar(190,700,1,'#b45309',1,'cup',t);
   banner(LANG==='en'?'FANCY. EMPTY. DYING.':'MEWAH. SEPI. SEKARAT.',160,'#fff',44)}
 else if(t<101){city(t,0,false);
   const n=t<90?1:t<95?2:5;
   for(let i=0;i<n;i++){x.fillStyle='#fff7ed';rr(45+i*132,330,122,250,14);x.fill();x.fillStyle='#b45309';x.fillRect(45+i*132,330,122,52);txt('KOPI '+(i+1),106+i*132,365,25,'#fff');person(106+i*132,455,.62,['#2563eb','#16a34a','#dc2626','#9333ea','#ea580c'][i],'#f2c29b',t*4+i,1)}
   bigChar(360,760,1.15,'#111827',1,'key',t);banner(LANG==='en'?'1 SHOP → 2 → 5':'1 TOKO → 2 → 5',170,'#ffd23f',54)}
 else if(t<113){city(t,0,true);txt('🏦',360,430,170);bigChar(360,700,1.35,'#111827',1,'key',t);
   banner(LANG==='en'?'I BOUGHT THE MALL!':'AKU BELI MALNYA!',155,'#ffd23f',52)}
 else if(t<125){city(t,1,true);bigChar(250,640,1.25,'#111827',1,'key',t);bigChar(520,680,1.05,'#64748b',-1,'mop',t);
   banner(LANG==='en'?'START WHERE I STARTED':'MULAI DARI BAWAH',150,'#fff',44)}
 else{city(t,0,true);bigChar(360,620,1.5,'#111827',1,'key',t);crowd(t,900,14);
   banner(LANG==='en'?'BUILD IT BIGGER.':'BANGUN LEBIH BESAR.',165,'#ffd23f',56)}
 // subtitle
 const sub=subs.find(s=>t>=s.s&&t<s.e);
 if(sub){x.font='900 54px Arial';const words2=sub.t.split(' ');let lines=[''],li=0;
  for(const w of words2){if((lines[li]+' '+w).trim().length>24){lines.push(w);li++}else lines[li]=(lines[li]+' '+w).trim()}
  lines.forEach((ln,i)=>txt(ln,360,1085+i*62,54,'#fff'))}
}
window.gambar=t=>draw(t);window.siap=true;draw(0);
