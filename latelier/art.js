/* L'ATELIER — Pixel Art ทั้งหมดวาดด้วยโค้ด */
const Art=(()=>{
const R=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w|0,h|0)};
const E=(g,cx,cy,rx,ry,c)=>{g.fillStyle=c;for(let y=-ry;y<=ry;y++){const w=Math.round(rx*Math.sqrt(1-(y*y)/((ry+.4)**2)));g.fillRect((cx-w)|0,(cy+y)|0,w*2,1)}};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const I=Engine.I;
function blend(ids){if(!ids.length)return'#8fb4b4';const r=[0,0,0];ids.forEach(i=>[1,3,5].forEach((p,k)=>r[k]+=parseInt(I[i].c.slice(p,p+2),16)));return'#'+r.map(v=>Math.round(v/ids.length).toString(16).padStart(2,'0')).join('')}
function bottle(g,x,y,s,c){const d=mix(c,'#270c18',.4),l=mix(c,'#ffffff',.5),gl='#d8efe9';
 if(s===0){R(g,x+3,y+7,12,13,gl);R(g,x+4,y+10,10,9,c);R(g,x+11,y+10,3,9,d);R(g,x+5,y+11,1,6,l);R(g,x+7,y+4,4,3,'#c99a4b');R(g,x+6,y,6,4,'#ffd98f');R(g,x+10,y,2,4,'#c99a4b');R(g,x+6,y+13,5,3,'#fbe3df')}
 else if(s===1){E(g,x+9,y+13,8,7,gl);E(g,x+9,y+14,6,5,c);R(g,x+11,y+12,3,5,d);R(g,x+5,y+11,1,4,l);R(g,x+7,y+4,4,3,'#c99a4b');E(g,x+9,y+2,3,2,'#f08a9b');R(g,x+8,y+1,1,1,'#fff')}
 else{R(g,x+5,y+6,8,14,gl);R(g,x+6,y+9,6,10,c);R(g,x+10,y+9,2,10,d);R(g,x+7,y+10,1,7,l);R(g,x+6,y,6,6,'#3a2730');R(g,x+7,y+1,1,4,'#8a6572')}}
const cache={},pic=(s,c)=>cache[s+c]||(()=>{const[a,g]=mk(18,21);bottle(g,0,0,s,c);return cache[s+c]=a.toDataURL()})();

// ฉาก: 0 ปลายฝน 1 ต้นหนาว 2 สิ้นปี 3 สงกรานต์
const SKY=[['#6d8fa0','#9db3b4'],['#7fa3bd','#e8c3b0'],['#2f3f5e','#6a5574'],['#58a9c4','#f3dfae']];
function background(S){const[c,g]=mk(320,170),d=Math.max(0,Engine.chapter(S.day)),sk=SKY[d];
 R(g,0,0,320,170,'#6b2741');for(let y=0;y<150;y+=12)for(let x=(y/12%2)*8;x<320;x+=16){R(g,x+3,y+3,2,4,'#7b3350');R(g,x+2,y+4,4,1,'#7b3350')}
 R(g,0,112,320,40,'#4a1a2e');for(let x=0;x<320;x+=20){R(g,x+2,116,16,24,'#56213a');R(g,x+2,116,16,1,'#6d2f4a')}R(g,0,110,320,3,'#8a4a45');
 R(g,84,6,152,108,'#3d1a1c');R(g,87,9,146,102,'#7d4a35');R(g,87,9,146,1,'#a96c4a');
 for(let y=0;y<94;y++)R(g,92,14+y,136,1,mix(sk[0],sk[1],Math.floor(y/9)/10));
 if(d===3){E(g,204,30,8,8,'#fff3cf');E(g,204,30,6,6,'#ffffff')}if(d===1)for(const[x,y,w]of[[104,26,18],[176,22,24],[146,34,14]]){R(g,x,y,w,3,'#f6e4dc');R(g,x+4,y-2,w-9,2,'#f6e4dc')}
 g.save();g.beginPath();g.rect(92,14,136,98);g.clip();const lit=d===3?'#f7ecd0':'#ffd98f';
 const far=mix(sk[1],'#54506a',d===3?.25:.45),near=mix(sk[0],'#2b2036',d===3?.42:.62);
 [[92,46,22],[114,38,16],[130,52,26],[156,42,20],[176,50,18],[194,36,34]].forEach(([x,y,w])=>{R(g,x,y,w,72,far);R(g,x+3,y-5,4,5,far);for(let i=x+3;i<x+w-3;i+=6)for(let j=y+6;j<96;j+=9)R(g,i,j,2,4,(i*j)%5<(d===2?3:2)?lit:mix(far,'#241a30',.25))});
 [[92,68,30],[206,62,22]].forEach(([x,y,w])=>{R(g,x,y,w,46,near);R(g,x,y,w,2,mix(near,'#ffffff',.2));for(let i=x+4;i<x+w-4;i+=8)for(let j=y+7;j<98;j+=12)R(g,i,j,4,6,(i+j)%3?'#f6b76e':mix(near,'#000000',.3))});
 R(g,92,99,136,9,mix(near,'#6f7f92',.35));for(let x=94;x<226;x+=9)R(g,x,101+x%3*2,5,1,'#e9b77d');
 R(g,132,60,2,42,'#241a30');R(g,129,55,8,6,'#241a30');R(g,130,56,6,4,'#ffe9b0');
 if(d===3){E(g,214,88,12,9,'#5f9a5c');E(g,220,82,8,6,'#7db36a');R(g,212,94,3,10,'#6e3b2b');for(let i=0;i<9;i++)R(g,204+i*3,82+(i*7)%12,2,2,'#ffd34f')}
 g.restore();R(g,158,14,3,94,'#7d4a35');R(g,92,44,136,2,'#7d4a35');R(g,82,112,156,4,'#a96c4a');R(g,82,115,156,2,'#4e2621');
 for(const s of[0,1])for(let i=0;i<14;i++){const x=s?239-i:81+i,h=104-(i>8?(i-8)*6:0);R(g,x,5,1,h,i%4<2?'#b9425f':'#93304d')}
 R(g,76,3,168,4,'#c99a4b');E(g,76,5,3,3,'#ffd98f');E(g,244,5,3,3,'#ffd98f');
 R(g,4,18,68,92,'#3d1a1c');R(g,248,18,68,92,'#3d1a1c');
 for(const x of[4,248]){R(g,x,18,68,2,'#a96c4a');[48,78,108].forEach(y=>{R(g,x,y,68,3,'#8a5238');R(g,x,y,68,1,'#b77a52')})}
 S.own.slice(-15).forEach((id,i)=>bottle(g,6+(i%5)*13,27+Math.floor(i/5)*30,i%3,I[id].c));
 S.log.slice(-6).forEach((q,i)=>bottle(g,252+(i%3)*21,27+Math.floor(i/3)*30,q.shape,blend(q.hist)));
 const G=S.gifts;
 if(G.includes('model')){R(g,251,96,16,12,'#d8b48a');R(g,253,92,12,4,'#c49a6c');R(g,257,101,4,7,'#7d4a35');R(g,263,100,2,3,'#7cc4bd')}
 if(G.includes('photo')){R(g,270,90,15,18,'#c99a4b');R(g,272,92,11,14,'#efe6da');E(g,277,97,3,3,'#e6b896');R(g,274,101,7,5,'#e58095');R(g,274,94,7,2,'#5a3a3c')}
 if(G.includes('poster')){R(g,288,84,13,24,'#1f3a34');R(g,290,87,9,1,'#fbe3df');E(g,294,98,3,5,'#c0703c');R(g,294,89,1,12,'#ffd98f')}
 if(G.includes('cap')){R(g,304,101,8,7,'#c99a4b');R(g,304,101,8,2,'#ffd98f');R(g,307,104,2,3,'#7d4a35')}
 if(G.includes('cactus')){R(g,212,106,10,6,'#c0633f');R(g,214,94,6,12,'#5f9a5c');R(g,211,98,3,4,'#5f9a5c');R(g,216,92,2,2,'#f08a9b')}
 const lamp=G.includes('lamp');for(const x of[38,282]){const t=lamp&&x===282;for(let y=0;y<60;y++)for(let i=-y*.7-8;i<y*.7+8;i++)if((Math.round(i)+y)%2===0&&(y%2||Math.round(i)%4===0)){g.fillStyle='rgba(255,217,143,'+((t?.42:.26)*(1-y/60)).toFixed(3)+')';g.fillRect((x+i)|0,y+13,1,1)}
  R(g,x,0,1,6,'#241a30');R(g,x-4,6,9,2,'#c99a4b');R(g,x-(t?10:7),8,t?21:15,4,t?'#7cc4bd':'#ffd98f');R(g,x-(t?11:8),12,t?23:17,1,'#fff3cf')}
 if(d===2)for(let x=0;x<320;x+=9){const y=16+Math.round(Math.sin(x/320*Math.PI*4)*4);R(g,x,y-2,5,1,'#241a30');R(g,x+2,y,3,3,['#ffd98f','#f08a9b','#7cc4bd'][x/9%3])}
 return c}
function counter(g,S){R(g,0,132,320,38,'#6e3b2b');R(g,0,132,320,5,'#c08058');R(g,0,132,320,1,'#e2ab7c');R(g,0,137,320,2,'#47211d');
 for(let x=0;x<320;x+=40){R(g,x+3,143,34,24,'#5c2e25');R(g,x+3,143,34,1,'#8a5238');R(g,x+3,166,34,1,'#47211d')}
 R(g,18,112,12,21,'#7cc4bd');R(g,27,112,3,21,'#4f918d');[[16,104],[24,99],[32,105],[23,108]].forEach(([x,y],i)=>{R(g,x,y,1,10,'#4f7a4c');E(g,x,y,4,4,i%2?'#f08a9b':'#fbe3df');E(g,x,y,1,1,'#b9425f')});
 R(g,262,130,30,3,'#c99a4b');R(g,276,104,2,27,'#c99a4b');R(g,261,106,32,2,'#ffd98f');R(g,257,120,12,3,'#ffd98f');R(g,285,116,12,3,'#ffd98f');for(const[x,y]of[[262,120],[290,116]])for(let i=108;i<y;i+=2)R(g,x,i,1,1,'#ffd98f');
 E(g,52,130,6,4,'#ffd98f');R(g,45,131,14,2,'#8a5238');R(g,51,124,2,2,'#c99a4b');R(g,216,128,30,5,'#a02c50');R(g,217,126,28,3,'#fbe3df');R(g,230,126,1,3,'#c98d95');
 if(S.gifts.includes('garland')){for(let i=0;i<12;i++){const a=i/12*Math.PI*2;R(g,306+Math.cos(a)*6,126+Math.sin(a)*4,3,3,'#fbf3da')}R(g,305,131,3,4,'#e2496f')}}
function cat(g,x,f,still){const t=still?0:Math.sin(f/20)*2|0,o=x-160;E(g,160+o,124,15,8,'#e8d3c9');E(g,148+o,117,8,7,'#e8d3c9');R(g,141+o,107,4,6,'#e8d3c9');R(g,151+o,107,4,6,'#e8d3c9');R(g,142+o,109,2,3,'#f08a9b');R(g,144+o,117,3,1,'#3a1424');R(g,151+o,117,3,1,'#3a1424');R(g,148+o,119,2,1,'#f08a9b');E(g,164+o,119,6,3,'#c88b6a');R(g,173+o,127+t/2,12,3,'#c88b6a');R(g,184+o,122+t,3,7,'#c88b6a')}

/* ตัวละคร: look = {sk ผิว, hair ทรง, hc สีผม, coat, inn, ...ของประดับ} · ex = สีหน้า */
const SK=[['#f3bd9b','#d98f7c'],['#dba380','#b97b61'],['#e6b896','#bd8a78'],['#c08560','#9a6248']];
function person(g,L,x,y,ex='n',o={}){const sil=o.sil,talk=o.talk;if(L.kid)y+=26;const wB=L.big?41:34;
 const lean={h:-1,d:0,l:0,t:1}[ex]||0,hy={d:2,k:-2,l:-1}[ex]||0,ol=mix(L.coat,'#1c0a14',.3),hi=mix(L.coat,'#ffffff',.22),hd=mix(L.hc,'#120810',.35),hl=mix(L.hc,'#ffffff',.25),[sk,sh]=SK[L.sk];
 const P=(dx,dy,w,h,c)=>R(g,x+dx,y+dy,w,h,sil||c),O=(dx,dy,rx,ry,c)=>E(g,x+dx,y+dy,rx,ry,sil||c),HP=(dx,dy,w,h,c)=>P(dx+lean,dy+hy,w,h,c),HO=(dx,dy,rx,ry,c)=>O(dx+lean,dy+hy,rx,ry,c),H=L.hair;
 if(L.cello){P(20,-10,14,72,'#2a1d24');O(27,-10,7,8,'#2a1d24');P(22,-8,2,60,'#54404a')}
 if(H==='bob'){HO(0,6,22,25,hd);HP(-22,6,44,28,hd)}if(H==='long'){HO(0,4,21,24,hd);HP(-21,4,42,58,hd)}if(H==='curly')[[-14,-4],[0,-10],[14,-4],[-17,8],[17,8]].forEach(q=>HO(q[0],q[1],8,8,hd));if(H==='bun')HO(4,-15,8,7,L.hc);
 O(0,56,wB,18,L.coat);P(-wB,56,wB*2,40,L.coat);P(wB-12,56,12,40,ol);P(-wB,60,3,36,hi);P(-6,28,12,14,sh);
 if(L.hood){O(0,42,20,6,ol);P(-9,42,18,44,L.inn);P(-7,48,1,12,'#fff');P(6,48,1,12,'#fff')}
 else if(L.tie){P(-10,40,20,46,L.inn);P(-2,44,5,34,L.tie);for(let i=0;i<13;i++){P(-15+i*.5,40+i*3,5,3,hi);P(10-i*.5,40+i*3,5,3,ol)}}
 else if(L.turtle){P(-10,30,20,14,L.inn);P(-10,33,20,1,mix(L.inn,'#ffffff',.2));for(let i=0;i<15;i++){P(-16+i,42+i*3,6,3,hi);P(10-i,42+i*3,6,3,ol)}P(-3,46,6,40,L.inn)}
 else{O(0,42,12,6,L.inn);P(-9,42,18,44,L.inn);P(-11,46,3,40,ol);P(8,46,3,40,ol);P(-4,38,8,4,sk);if(L.big){P(-24,58,10,3,'#ffffff');P(-24,64,10,3,'#ffffff')}}
 if(L.scarf){O(0,40,17,5,L.scarf);O(0,38,13,3,mix(L.scarf,'#ffffff',.3));P(-14,42,8,26,L.scarf);P(-14,65,8,3,mix(L.scarf,'#5a1024',.4))}
 HO(0,12,L.big?16:15,18,sk);HP(9,4,5,20,sh);HO(-15,14,2,4,sk);HO(15,14,2,4,sh);
 if(H==='bob'||H==='long'){HO(0,-3,18,11,L.hc);HP(-18,-2,6,34,L.hc);HP(13,-2,5,34,hd);if(H==='bob')HP(-11,3,14,4,L.hc);else{HP(-12,1,8,3,L.hc);HP(5,1,8,3,L.hc)}HP(-8,-9,14,2,hl)}
 if(H==='old'){HP(-17,2,4,14,L.hc);HP(13,2,4,14,hd);HO(0,-4,15,6,L.hc);HP(-12,-2,24,3,sk)}
 if(H==='slick'){HO(0,-4,16,9,L.hc);HP(-16,-3,4,15,L.hc);HP(12,-3,4,15,L.hc);HP(-11,-8,16,2,hl);HP(-12,2,8,2,L.hc)}
 if(H==='bun'){HO(0,-4,16,9,L.hc);HP(-16,-3,4,11,L.hc);HP(12,-3,4,11,hd);HP(-9,-8,14,2,hl);HP(-12,2,5,2,L.hc);HP(4,2,9,2,L.hc)}
 if(H==='crew'){HO(0,-3,15,7,L.hc);HP(-15,-2,3,8,L.hc);HP(12,-2,3,8,hd);HP(-8,-7,12,1,hl)}
 if(H==='under'){HP(-15,-2,3,12,hd);HP(12,-2,3,12,hd);HO(2,-6,16,8,L.hc);HP(-13,-4,8,7,L.hc);HP(-6,-11,16,2,hl)}
 if(H==='curly')[[-10,-5],[-3,-8],[5,-8],[11,-4],[-14,2],[14,2],[0,-2]].forEach((q,i)=>HO(q[0],q[1],6,5,i%2?L.hc:hl));
 if(H==='cap'){HP(-15,0,3,10,L.hc);HP(12,0,3,10,L.hc);HO(0,-4,16,9,L.cap);HP(-19,1,30,4,mix(L.cap,'#1c0a14',.35));HP(-8,-9,9,2,mix(L.cap,'#ffffff',.4))}
 if(sil)return;
 const ink='#2e1420',br=H==='old'?'#a9a0a4':hd,m='#8c2f43',ey=13;
 if(L.blush||ex==='y'){HP(-12,18,5,2,ex==='y'?'#ee7382':'#f08a9b');HP(7,18,5,2,ex==='y'?'#ee7382':'#f08a9b')}if(L.clip)HP(11,0,6,3,'#ffd98f');if(L.ear){HP(-17,19,2,4,L.ear);HP(16,19,2,4,L.ear)}
 // ตา
 const shut=o.blink||ex==='l'||ex==='s';
 if(ex==='l'){for(const e of[-9,4]){HP(e,ey+1,1,1,ink);HP(e+1,ey,3,1,ink);HP(e+4,ey+1,1,1,ink)}}
 else if(ex==='s'){HP(-8,ey+1,5,1,ink);HP(4,ey+1,5,1,ink);HP(-9,ey+2,1,1,ink);HP(9,ey+2,1,1,ink);if(!o.blink){HP(-7,ey-1,3,2,ink);HP(5,ey-1,3,2,ink)}}
 else if(shut){HP(-8,ey+1,5,1,ink);HP(4,ey+1,5,1,ink)}
 else if(ex==='k'){for(const e of[-9,4]){HP(e,ey-2,5,6,'#fff');HP(e+1,ey-1,3,4,ink)}}
 else{const dx=ex==='t'?1:ex==='y'||ex==='h'?-1:0,dy=ex==='d'||ex==='y'?1:ex==='t'?-1:0;HP(-7+dx,ey-1+dy,3,ex==='d'?4:5,ink);HP(5+dx,ey-1+dy,3,ex==='d'?4:5,ink);HP(-7+dx,ey-1+dy,1,2,'#fff');HP(5+dx,ey-1+dy,1,2,'#fff');if(ex==='d'){HP(-9,ey-2,6,1,sh);HP(4,ey-2,6,1,sh)}}
 // คิ้ว
 const bw=(l,r,t)=>{HP(-9,l,3,1,br);HP(-6,l+t,3,1,br);HP(4,r+t,3,1,br);HP(7,r,3,1,br)};
 ({n:()=>bw(8,8,0),s:()=>bw(8,8,-1),y:()=>bw(9,9,-1),d:()=>bw(9,9,-2),k:()=>bw(5,5,-1),h:()=>bw(9,9,-1),l:()=>bw(7,7,-1),t:()=>bw(9,6,0)})[ex]();
 if(L.glass){const q='#c99a4b';for(const e of[-11,2]){HP(e,10,10,1,q);HP(e,19,10,1,q);HP(e,10,1,10,q);HP(e+9,10,1,10,q)}HP(-1,13,3,1,q)}
 HP(-1,18,3,2,sh);if(L.whis)for(let i=-8;i<9;i+=2){HP(i,27-Math.abs(i)/3,1,1,br);HP(i+1,28-Math.abs(i)/3,1,1,br)}
 if(L.mous){HP(-7,21,14,3,L.hc);HP(-9,23,3,2,L.hc);HP(6,23,3,2,hd)}
 const my=L.mous?26:24,mc=L.lip?'#c22f4a':m;
 if(talk){HP(-3,my,6,3,m);HP(-2,my+1,4,1,'#e58a92')}
 else({n(){HP(-3,my,6,1,mc);HP(3,my-1,1,1,mc)},s(){HP(-4,my,8,1,mc);HP(-5,my-1,1,1,mc);HP(4,my-1,1,1,mc)},y(){HP(-2,my,4,1,mc);HP(2,my-1,1,1,mc)},d(){HP(-3,my,6,1,mc);HP(-4,my+1,1,1,mc);HP(3,my+1,1,1,mc)},h(){HP(-4,my,3,1,mc);HP(-1,my+1,3,1,mc);HP(2,my,2,1,mc)},k(){HP(-2,my-1,4,4,m);HP(-1,my,2,2,'#4a1020')},l(){HP(-5,my-1,10,2,m);HP(-4,my+1,8,2,m);HP(-3,my-1,6,1,'#fff')},t(){HP(-1,my,4,1,mc)}})[ex]();
 if(ex==='t'&&!L.kid){P(4,34,7,5,sk);P(3,30,3,6,sk);P(6,39,9,30,ol)}}
const face=(L,ex='n')=>{const k=JSON.stringify(L)+ex;return cache[k]||(()=>{const[a,g]=mk(48,48);R(g,0,0,48,48,'#81405a');person(g,{...L,kid:0,cello:0},24,14,ex);return cache[k]=a.toDataURL()})()};
function flask(g,S,st,f,still){const r=Engine.analyse(S.hist,S.conc),h=S.hist;R(g,0,0,96,110,'#2b1a2c');for(let x=0;x<96;x+=8)R(g,x,0,1,88,'#352036');R(g,0,88,96,22,'#7a4632');R(g,0,88,96,2,'#c08058');R(g,14,93,68,2,'#5a2e25');
 const wid=y=>y<50?8:Math.min(30,8+(y-50)*1.05)|0;for(let y=30;y<92;y++){const w=wid(y);R(g,48-w-1,y,w*2+2,1,'#5c5669')}
 const H=Math.round(h.length/12*42);let y=90;for(const n of['b','m','t']){const l=h.filter(i=>I[i].note===n);if(!l.length)continue;const c=blend(l),q=Math.max(2,Math.round(H*l.length/h.length));for(let i=0;i<q&&y>46;i++,y--){const w=wid(y),o=i<2&&((y+f/10|0)%2);R(g,48-w,y,w*2,1,o?mix(c,'#ffffff',.18):c);R(g,48+w-5,y,5,1,mix(c,'#270c18',.3))}}
 for(let q=52;q<86;q++)if(q%9<6)R(g,48-wid(q)+3,q,1,1,'#ffffff');R(g,38,28,20,3,'#a8c4c6');R(g,40,31,2,17,'#a8c4c6');
 if(st.drop){st.drop.y+=3;R(g,47,st.drop.y,3,4,st.drop.c);if(st.drop.y>y-4)st.drop=null}
 const lead=r.st[S.stage].lead;if(lead.length&&!still&&f%Math.max(3,(16-r.ex.pr*1.4)|0)===0)st.puff.push({x:44+Math.random()*8,y:26,c:I[lead[Math.random()*Math.min(3,lead.length)|0]].c,v:(Math.random()-.5)*(.15+r.ex.pr*.09),l:60+r.ex.la*9});
 st.puff=st.puff.filter(p=>p.l-->0&&p.y>-4);st.puff.forEach(p=>{p.y-=.28;p.x+=p.v+Math.sin(p.y/5)*.2;const z=p.l>50?3:2;R(g,p.x,p.y,z,z,p.c)})}
return{R,E,mk,mix,blend,bottle,pic,background,counter,cat,person,face,flask}})();
