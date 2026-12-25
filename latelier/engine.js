/* L'ATELIER — Gameplay Logic (ไม่มี DOM ไม่มีบทพูด ทดสอบใน Node ได้)
ส่วนประกอบ: Formula Evaluation / Dialogue Manager + Condition + Event / Narrative Director / Customer & Relationship / Journal / Save */
const Engine=(STORY=>{
const AT=['sw','fr','wa','po','fl','wo','fu','sp','sm','go','cl','da'];
const ATN=['ความหวาน','ความสดชื่น','ความอบอุ่น','ความเป็นแป้ง','ดอกไม้','ไม้','ผลไม้','เครื่องเทศ','ควัน','ของกิน','ความสะอาด','ความเข้ม'];
// id ชื่อ โน้ต [12 คุณสมบัติตามลำดับ AT] ติดทน กระจาย ราคา/หยด ราคาปลดล็อก สี ภาพจำ
const ING=[
['bergamot','Bergamot','t',[2,9,1,0,1,0,6,1,0,0,5,1],2,6,8,0,'#b9cf5a','แสงแรกที่ลอดผ้าม่าน'],
['mandarin','Mandarin','t',[6,8,2,0,1,0,9,0,0,2,3,1],2,6,8,0,'#f59b3f','เปลือกส้มที่เพิ่งแกะ'],
['pepper','Pink Pepper','t',[1,6,5,0,2,2,2,9,1,0,2,4],3,7,12,0,'#ee6f7c','ประกายไฟเล็ก ๆ ที่ปลายจมูก'],
['pear','Pear','t',[8,7,1,1,2,0,9,0,0,3,3,1],2,5,10,0,'#dfe08a','ลูกแพร์ฉ่ำในชามแก้ว'],
['ginger','Ginger','t',[1,7,6,0,0,1,2,8,0,3,4,3],3,6,10,0,'#e0b85c','ขิงสดที่เพิ่งทุบ'],
['cotton','Aldehyde','t',[1,8,1,5,2,0,0,0,0,0,10,0],3,6,12,0,'#cfe6f2','เสื้อเชิ้ตรีดใหม่บนไม้แขวน'],
['rose','Rose','m',[5,4,4,4,10,1,3,1,0,0,3,4],5,6,18,0,'#e2496f','กุหลาบหลังฝนหยุด'],
['jasmine','Jasmine','m',[6,3,5,2,10,0,3,0,0,0,1,5],6,8,18,0,'#f6efc4','มะลิที่บานตอนกลางคืน'],
['iris','Iris','m',[2,3,3,9,6,3,0,0,0,0,6,4],6,4,28,160,'#9d8ae0','แป้งฝุ่นบนโต๊ะไม้เก่า'],
['lavender','Lavender','m',[2,8,3,4,6,1,0,2,0,0,8,2],4,6,12,0,'#a78bc9','ผ้าปูที่นอนตากลม'],
['cherry','Cherry','m',[9,3,4,1,1,0,9,1,0,6,0,4],5,6,16,140,'#b3203f','เชอร์รี่ดำในน้ำเชื่อม'],
['tea','White Tea','m',[1,6,3,1,2,4,1,1,3,0,6,3],4,4,14,0,'#a9b56b','ไอน้ำจากกาชาใบเดิม'],
['pandan','Pandan','m',[6,4,5,1,1,1,1,0,0,8,3,1],5,5,14,120,'#5fa35a','ใบเตยในลังนึ่งตอนตีห้า'],
['vanilla','Vanilla','b',[9,0,8,4,1,2,0,1,1,9,1,5],8,5,16,0,'#f3dca2','ครัวอุ่น ๆ ในวันหยุด'],
['amber','Amber','b',[6,0,9,3,0,3,0,4,3,3,0,7],9,7,20,0,'#d98324','แดดสุดท้ายบนผนัง'],
['oud','Oud','b',[1,0,7,0,0,9,0,3,8,0,0,10],10,9,45,320,'#5d3420','ควันไม้ในวัดยามค่ำ'],
['sandal','Sandalwood','b',[3,1,7,5,0,9,0,1,1,1,3,5],8,3,24,0,'#c89b6d','ลิ้นชักไม้ที่เก็บจดหมาย'],
['musk','Musk','b',[3,3,4,7,1,1,0,0,0,0,8,2],8,2,14,0,'#eadfe6','ผิวอุ่นใต้เสื้อไหมพรม'],
['leather','Leather','b',[0,1,6,1,0,4,0,2,7,0,0,9],9,7,30,220,'#7a4630','เบาะหนังในรถคันเก่า'],
['coffee','Coffee','b',[3,0,8,0,0,4,0,3,6,8,0,8],7,7,20,180,'#4b2c20','กาแฟแก้วที่สองของเช้า'],
['incense','Incense','b',[1,1,6,2,0,6,0,4,9,0,1,8],9,6,26,260,'#8b7f8f','ธูปที่ยังไม่หมดดอก']
].map(([id,n,note,a,last,proj,cost,buy,c,w])=>({id,n,note,a,last,proj,cost,buy,c,w}));
const I=Object.fromEntries(ING.map(x=>[x.id,x]));
const W=[{t:1,m:.35,b:.12},{t:.15,m:1,b:.4},{t:0,m:.22,b:1}],KEY=['t','m','b'],SW=[.28,.34,.38];
const CONC=[['EDT',1,-1.5,'กระจายดี จางเร็ว'],['EDP',0,0,'สมดุล'],['Extrait',-1.2,1.5,'ชิดผิว ติดทน']];
const ACC=[
['คัสตาร์ดอำพัน',['vanilla','amber'],'ความหวานพบแดดยามเย็น'],['โต๊ะเครื่องแป้ง',['iris','musk'],'รากดอกไม้สีม่วงกับผิวสะอาด'],
['ร้านตัดผมเก่า',['bergamot','lavender','musk'],'เปลือกส้ม สมุนไพร และผ้าขนหนูอุ่น'],['กุหลาบราตรี',['rose','oud'],'ดอกไม้หนึ่งดอกในควันไม้'],
['กุหลาบผ้าแคชเมียร์',['rose','musk'],'กลีบดอกไม้กับความนุ่ม'],['ห้องสมุดส่วนตัว',['sandal','leather'],'ไม้ครีมกับปกหนังสือ'],
['สวนส้มก่อนรุ่งสาง',['mandarin','jasmine'],'ผลไม้สีทองกับดอกไม้กลางคืน'],['เชอร์รี่ใต้แสงเทียน',['cherry','vanilla'],'ผลไม้สีเข้มกับครัวอุ่น'],
['ขนมชั้น',['pandan','vanilla'],'ใบไม้สีเขียวกับกะทิหวาน'],['ศาลาหลังฝน',['tea','incense'],'กาชาข้างกระถางธูป'],
['พวงมาลัย',['rose','jasmine'],'ดอกไม้สองชนิดบนด้ายเส้นเดียว'],['ราวตากผ้า',['cotton','lavender'],'เสื้อขาวกับลมสมุนไพร']];
const CLASH=[['pear','oud'],['mandarin','leather'],['cherry','lavender'],['pandan','leather'],['cotton','coffee']];
const count=h=>h.reduce((o,i)=>(o[i]=(o[i]||0)+1,o),{}),cl=v=>Math.max(0,Math.min(10,v));
// ตระกูลกลิ่น: ด้านที่เด่นเกินค่าเฉลี่ยของวัตถุดิบทั้งชั้น
const FAM={'Citrus / Fresh':['fr','fu'],Floral:['fl'],Woody:['wo'],Amber:['wa','sw'],Gourmand:['go'],'Musk / Clean':['cl','po'],'Smoky / Leather':['sm','da']};
const BASE=AT.map((_,j)=>ING.reduce((x,i)=>x+i.a[j],0)/ING.length);
function family(hist){if(!hist.length)return'';const n=count(hist),a=AT.map((_,j)=>hist.reduce((x,i)=>x+I[i].a[j],0)/hist.length);if(n.lavender>=2&&n.bergamot&&n.musk)return'Aromatic Fougère';if(n.bergamot&&n.rose&&n.sandal&&(n.leather||n.incense))return'Chypre';
  return Object.entries(FAM).map(([k,v])=>[k,v.reduce((x,i)=>x+a[AT.indexOf(i)]-BASE[AT.indexOf(i)],0)/v.length]).sort((x,y)=>y[1]-x[1])[0][0]}
function analyse(hist,conc=1){
  const n=count(hist),ids=Object.keys(n),tot=hist.length;
  const st=W.map((w,k)=>{let s=0;const a=AT.map(()=>0);for(const i of ids){const q=n[i]*w[I[i].note];s+=q;I[i].a.forEach((v,j)=>a[j]+=v*q)}
    return{a:a.map(v=>s?v/s:0),own:ids.filter(i=>I[i].note===KEY[k]).reduce((x,i)=>x+n[i],0),lead:ids.filter(i=>w[I[i].note]).sort((x,y)=>n[y]*w[I[y].note]-n[x]*w[I[x].note])}});
  const avg=k=>tot?ids.reduce((x,i)=>x+I[i][k]*n[i],0)/tot:0,acc=ACC.filter(a=>a[1].every(i=>n[i]>=2));
  const pr=tot?cl(avg('proj')+CONC[conc][1]):0,la=tot?cl(avg('last')+CONC[conc][2]):0;
  const sh=KEY.map((k,i)=>tot?st[i].own/tot:0),bal=tot?cl(10-(Math.abs(sh[0]-.28)+Math.abs(sh[1]-.36)+Math.abs(sh[2]-.36))*9-CLASH.filter(c=>c.every(i=>n[i])).length*2):0;
  return{n,tot,st,bal,ex:{pr,la,si:pr*.6+la*.4,cx:Math.min(10,ids.length*1.25+acc.length)},acc,clash:CLASH.filter(c=>c.every(i=>n[i])),cost:ids.reduce((x,i)=>x+I[i].cost*n[i],0)}}
const parseRef=s=>s.split(' ').flatMap(x=>{const[,id,n]=x.match(/^([a-z]+)(\d+)$/);if(!I[id])throw Error('ref '+id);return Array(+n).fill(id)});
// Hidden Scent Profile: ช่วงค่าที่ลูกค้ายอมรับ คำนวณรอบสูตรอ้างอิง
const rng=(v,neg)=>neg?[0,v+.9]:[v-.8,Math.min(10,v+1.9)];
function profile(req){if(req._p)return req._p;const r=analyse(parseRef(req.ref));
  const st=req.key.split('|').map((s,k)=>s.trim().split(/\s+/).map(x=>{const neg=x[0]==='-',id=x.replace('-',''),j=AT.indexOf(id);if(j<0)throw Error('key '+x);return{id,j,r:rng(r.st[k].a[j],neg)}}));
  const ex=(req.ex||'').split(' ').filter(Boolean).map(x=>{const neg=x[0]==='-',id=x.replace('-','');return{id,r:rng(r.ex[id],neg)}});
  Object.defineProperty(req,'_p',{value:{st,ex},enumerable:false});return req._p}
const TIER=s=>s>=92?0:s>=80?1:s>=66?2:s>=50?3:s>=33?4:5,TIERN=['Perfect Match','Excellent','Good','Acceptable','Disappointed','Rejected'];
function judge(hist,conc,req){
  const r=analyse(hist,conc),p=profile(req),miss=[],off=(v,[lo,hi])=>v<lo?v-lo:v>hi?v-hi:0,pt=d=>Math.max(0,1-Math.abs(d)/1.8);
  const stage=p.st.map((g,k)=>{const e=g.map(q=>{const d=off(r.st[k].a[q.j],q.r);if(d)miss.push({k,id:q.id,d,z:Math.abs(d)*SW[k]});return pt(d)});let s=e.reduce((x,y)=>x+y)/e.length;
    if(!r.st[k].own){s*=.55;miss.push({k,id:'empty',d:-1,z:3*SW[k]})}return s});
  const ex=p.ex.map(q=>{const d=off(r.ex[q.id],q.r);if(d)miss.push({k:3,id:q.id,d,z:Math.abs(d)*.25});return pt(d)}),xw=ex.length?18:0;
  let s=stage.reduce((x,v,k)=>x+v*SW[k],0)*(100-xw)+(ex.length?ex.reduce((x,y)=>x+y)/ex.length*xw:0)+Math.min(6,r.acc.length*3)-r.clash.length*7;
  if(r.clash.length)miss.push({k:3,id:'clash',d:1,z:1});
  if(req.need&&(r.n[req.need]||0)<2){s=Math.min(s,48);miss.push({k:3,id:'need',d:-1,z:9})}
  const score=Math.round(Math.max(3,Math.min(100,s)));miss.sort((a,b)=>b.z-a.z);return{score,tier:TIER(score),stage,miss,r}}

/* Dialogue Manager: แปลงบทเป็นคำสั่งเรียงบรรทัด */
const EXP='n s y d h k l t'.split(' '),cache=new Map();
function effects(t){const e=[];t=t.trim();if(!t)return e;let m=t.match(/(?:^|\s)c:(.*)$/);if(m){e.push(['c',m[1].trim()]);t=t.slice(0,m.index)}
  for(const x of t.split(/\s+/).filter(Boolean)){m=x.match(/^([tu])([+-]\d+)$/);if(m){e.push([m[1],+m[2]]);continue}m=x.match(/^(f|p|gift|ing|x):(\w+)$/);if(!m)throw Error('effect '+x);e.push([m[1],m[2]])}return e}
function head(s){let cond='',eff=[];const m=s.match(/^\{([^}]+)\}\s*/);if(m){cond=m[1];s=s.slice(m[0].length)}const i=s.indexOf(' ~ ');if(i>=0){eff=effects(s.slice(i+3));s=s.slice(0,i)}return{s:s.trim(),cond,eff}}
function line(raw){const{s,cond,eff}=head(raw);if(s==='..')return{k:'pause',cond,eff};const m=s.match(/^(me|>|[a-z]):\s*(.*)$/);if(!m||(m[1]!=='me'&&m[1]!=='>'&&!EXP.includes(m[1])))throw Error('line '+raw);return{k:'line',e:m[1],t:m[2],cond,eff}}
function compile(src){if(cache.has(src))return cache.get(src);const L=src.split('\n').filter(x=>x.trim()),ops=[];let i=0;
  while(i<L.length){const l=L[i],hub=l.match(/^@(\d)/);if(hub||l.startsWith('* ')){if(hub)i++;const mk=hub?'+ ':'* ',op={k:hub?'hub':'choice',n:hub?+hub[1]:1,opts:[]},at=ops.push(op)-1,jumps=[];
      while(i<L.length&&L[i].startsWith(mk)){const h=head(L[i].slice(2));i++;op.opts.push({t:h.s,cond:h.cond,eff:h.eff,to:ops.length});while(i<L.length&&L[i].startsWith('  '))ops.push(line(L[i++].trim()));jumps.push(ops.push({k:'jump'})-1)}
      if(!op.opts.length)throw Error('no options '+l);op.end=ops.length;jumps.forEach(j=>ops[j].to=hub?at:op.end)}else{ops.push(line(l));i++}}
  cache.set(src,ops);return ops}

const SCRIPT_V=2,shuffle=n=>{const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const fresh=()=>({v:SCRIPT_V,phase:'title',day:1,slot:0,today:[],sc:null,hist:[],conc:1,stage:0,blot:2,skin:1,notes:[],remade:false,debt:0,money:400,own:ING.filter(x=>!x.buy).map(x=>x.id),acc:[],log:[],rel:{},flags:[],p:{warm:0,honest:0,play:0},gifts:[],wk:shuffle(STORY.walkins.length),journal:[],done:[]});
// Save Compatibility: เซฟเดโมแรก (v1) เก็บเงิน วัตถุดิบ Accord และสูตรไว้ แล้วเริ่มเนื้อเรื่องใหม่
function migrate(d){if(!d||typeof d!=='object')return null;if(d.v===SCRIPT_V)return{...fresh(),...d};if(d.v!==1)return null;const s=fresh();s.money=Math.max(400,+d.money||0);s.own=[...new Set([...s.own,...(d.own||[]).filter(i=>I[i])])];s.acc=(d.acc||[]).filter(a=>ACC.some(x=>x[0]===a));
  s.log=(d.log||[]).filter(q=>Array.isArray(q.hist)&&q.hist.every(i=>I[i])).map(q=>({name:String(q.name),hist:q.hist,conc:q.conc||0,shape:q.shape||0,old:true}));s.migrated=true;return s}

const rel=(S,id)=>{const r=S.rel[id]||(S.rel[id]={t:0,u:0,seen:0,clues:[],scores:[],last:'',note:''});if(r.u===undefined)r.u=r.clues.length;return r};
const item=S=>S.today[S.slot];
function info(S,it=item(S)){if(!it)return null;if(it.t==='r'){const v=STORY.visits.find(x=>x.who===it.id&&x.n===it.n);return{...STORY.cast[it.id],...v,id:it.id,reg:true}}
  if(it.t==='w'){const w=STORY.walkins[it.i];return{...w,voice:'any',id:'w'+it.i,re:null}}if(it.t==='s'){const c=STORY.scenes.find(x=>x.id===it.id);return{...c,sid:c.id,id:'me',name:c.name||'',voice:'any',scene:true}}
  return{id:'final',final:true}}
const persona=S=>Object.entries(S.p).sort((a,b)=>b[1]-a[1])[0][0];
function test(S,c,id){if(!c)return true;return c.split('&').every(x=>{let neg=false;x=x.trim();if(x[0]==='!'){neg=true;x=x.slice(1)}const r=rel(S,id);let m,v;
  if(m=x.match(/^t>=(\d+)$/))v=r.t>=+m[1];else if(m=x.match(/^u>=(\d+)$/))v=r.u>=+m[1];else if(m=x.match(/^b>=(\d+)$/))v=r.t+r.u>=+m[1];else if(m=x.match(/^r>=(\d+)$/))v=(r.scores.at(-1)??0)>=+m[1];else if(m=x.match(/^f:(\w+)$/))v=S.flags.includes(m[1]);else if(m=x.match(/^p:(\w+)$/))v=persona(S)===m[1];else throw Error('cond '+x);return v!==neg})}
const add=(a,x)=>{if(!a.includes(x)){a.push(x);return true}return false};
function apply(S,eff,id,ev=[]){for(const[k,v]of eff){const r=rel(S,id);if(k==='t')r.t=Math.max(-3,r.t+v);else if(k==='u')r.u+=v;else if(k==='f')add(S.flags,v);else if(k==='p')S.p[v]++;else if(k==='c'){if(add(r.clues,v)){r.u++;S.notes.push(v);ev.push(['clue',v])}}
  else if(k==='gift'){if(add(S.gifts,v))ev.push(['gift',STORY.gifts[v]])}else if(k==='ing'){if(add(S.own,v))ev.push(['gift',I[v].n])}else if(k==='x'){if(v==='sell'){S.money+=1500;ev.push(['gift','เงิน ฿1500'])}else S.redo=true}}return ev}
const fill=(S,t,id)=>{const r=rel(S,id);return t.replace(/%last%/g,r.last||'ขวดนั้น').replace(/%note%/g,r.note||'')};

/* เดินบท: advance ไปจนเจอบรรทัดที่ต้องแสดง แล้ว settle ให้ ip ชี้คำสั่งที่มีผลถัดไป */
function open(S,src,kind){S.sc={src,kind,ip:0,used:{},cur:null,hist:S.sc&&kind==='react'?S.sc.hist:[]};settle(S);return advance(S)}
const optsOf=(S,op)=>{const u=S.sc.used[S.sc.ip]||[];return op.opts.map((o,i)=>({...o,i})).filter(o=>!u.includes(o.i)&&test(S,o.cond,info(S).id))};
function settle(S){const sc=S.sc,ops=compile(sc.src),id=info(S).id;for(;;){const o=ops[sc.ip];if(!o)return;if(o.k==='jump')sc.ip=o.to;else if((o.k==='line'||o.k==='pause')&&!test(S,o.cond,id))sc.ip++;
  else if(o.k==='hub'&&((sc.used[sc.ip]||[]).length>=o.n||!optsOf(S,o).length))sc.ip=o.end;else if(o.k==='choice'&&!optsOf(S,o).length)sc.ip=o.end;else return}}
function peek(S){const o=compile(S.sc.src)[S.sc.ip];return!o?{k:'end'}:o.k==='hub'||o.k==='choice'?{k:o.k,left:o.n-(S.sc.used[S.sc.ip]||[]).length,opts:optsOf(S,o)}:o}
function advance(S){const o=compile(S.sc.src)[S.sc.ip],ev=[];if(!o||o.k==='hub'||o.k==='choice')return ev;const id=info(S).id;apply(S,o.eff,id,ev);S.sc.ip++;
  S.sc.cur=o.k==='pause'?{e:'p',t:'',face:S.sc.cur?.face||'n'}:{e:o.e,t:fill(S,o.t,id),face:EXP.includes(o.e)?o.e:S.sc.cur?.face||'n'};if(o.k==='line')S.sc.hist.push([o.e==='me'?'คุณ':o.e==='>'?'':info(S).name,S.sc.cur.t]);settle(S);return ev}
function pick(S,i){const sc=S.sc,o=compile(sc.src)[sc.ip],ev=[];if(i<0)sc.ip=o.end;else{const q=o.opts[i];(sc.used[sc.ip]||(sc.used[sc.ip]=[])).push(i);sc.hist.push(['คุณ',q.t]);apply(S,q.eff,info(S).id,ev);sc.ip=q.to}settle(S);return ev.concat(advance(S))}

/* Narrative Director + Customer Schedule */
const EXTRA={2:1,6:1,9:1,12:1,13:1,14:1};
function startDay(S){S.slot=0;const pull=()=>{const i=S.wk.shift();if(i===undefined)return null;S.wk.push(i);return{t:'w',i}};
  const sc=at=>STORY.scenes.filter(x=>x.day===S.day&&x.at===at).map(x=>({t:'s',id:x.id}));
  if(S.day===16){S.today=[{t:'final'}]}else{const V=STORY.visits.filter(v=>v.day===S.day),ok=V.filter(v=>test(S,v.cond,v.who));S.today=ok.map(v=>({t:'r',id:v.who,n:v.n}));const miss=V.length-ok.length;S.missed=V.filter(v=>!ok.includes(v)).map(v=>v.who);for(let k=0;k<(EXTRA[S.day]||0)+miss;k++){const w=pull();if(w)S.today.push(w)}}
  S.today=[...sc('start'),...S.today,...sc('end')];S.dayLog=[];S.bill=null;S.phase=STORY.pages[S.day]&&S.day!==16?'page':'talk';if(S.phase==='talk')beginVisit(S)}
const clearBench=S=>Object.assign(S,{hist:[],conc:1,stage:0,blot:2,skin:1,notes:[],remade:false,redo:false,said:null});
function beginVisit(S){clearBench(S);const c=info(S);if(c.final){S.sc=null;S.phase=S.p12?'bench':'page';S.p12=true;return[]}S.phase='talk';S.sc=null;return open(S,c.src,'visit')}
// จบบทคุย: ไปโต๊ะปรุง / จบการมาเยือน
function endScene(S){const c=info(S);if(c.scene)return nextVisit(S);if(S.sc.kind==='visit'){if(c.req){S.phase='bench';return'bench'}rel(S,c.id).seen++;S.dayLog.push(c.j[0]);return nextVisit(S)}
  if(S.redo){S.redo=false;S.remade=true;S.blot=Math.max(S.blot,1);S.skin=Math.max(S.skin,1);S.pend=null;S.phase='bench';return'bench'}
  commit(S);return nextVisit(S)}
function nextVisit(S){S.slot++;if(S.slot<S.today.length){beginVisit(S);return'visit'}payBill(S);S.phase='journal';return'journal'}
function payBill(S){const b=STORY.bills[S.day];if(!b){S.bill=null;return}const due=b[1]+(S.debt||0),paid=Math.min(S.money,due);S.money-=paid;S.debt=due-paid;S.bill={name:b[0],amt:b[1],paid,debt:S.debt}}

/* Customer Reaction */
const say=(c,t,n=0)=>{const v=STORY.voice[c.voice]||STORY.voice.any;return n?t+v[n%2?2:3]:v[0]+t+v[1]};
const phrase=m=>m.id==='empty'?STORY.stage[m.k]+STORY.err.empty:m.k<3?STORY.stage[m.k]+STORY.err[m.id][m.d>0?0:1]:Array.isArray(STORY.err[m.id])?STORY.err[m.id][m.d>0?0:1]:STORY.err[m.id];
function tryScent(S,skin){const c=info(S),j=judge(S.hist,S.conc,c.req),L=[],M=j.miss.filter(m=>m.z>.08),rn=a=>a[(S.hist.length+S.day)%a.length];
  for(const k of skin?[0,1,2]:[0,1]){const m=M.find(x=>x.k===k);L.push([m?(m.d>0?'h':'t'):'s',STORY.stage[k].length&&m?say(c,phrase(m),k):say(c,rn(STORY.good[k]),k)])}
  if(skin){const m=M.find(x=>x.k===3);if(m)L.push(['t',say(c,phrase(m),3)])}else{const m=M.find(x=>x.id==='need');if(m)L[1]=['h',say(c,phrase(m),1)]}
  S[skin?'skin':'blot']--;S.said={how:skin?'บนผิว':'บนกระดาษ',L};return S.said}
const PRICE=[['เท่าทุน',1],['ราคาปกติ',2],['พรีเมียม',3.5]];
const priceOf=(S,i)=>Math.ceil(analyse(S.hist,S.conc).cost*PRICE[i][1]/10)*10;
function deliver(S,name,shape,pi){const c=info(S),r=analyse(S.hist,S.conc);S.money=Math.max(0,S.money-r.cost);const q={name,shape,hist:[...S.hist],conc:S.conc,cost:r.cost};
  if(c.final){q.title='หน้าที่ 12';S.log.push(q);S.phase='ends';S.done=Object.keys(STORY.cast).map(id=>[id,ending(S,id)]);return q}
  const j=judge(S.hist,S.conc,c.req),price=priceOf(S,pi),over=price>c.budget,T=j.tier;Object.assign(q,{score:j.score,tier:T,title:c.title,who:c.id,day:S.day});
  q.paid=T===5?0:Math.round(Math.min(price,c.budget)*[1.15,1,1,1,.5,0][T]/10)*10;S.pend={q,over,pi,stage:j.stage};
  const f=['s','s','s','n','h','d'][T],re=c.reg?c.re[T]:(T<=2?c.ok:c.no),L=[c.reg?`${f}: ${re}`:re];
  if(T<=1&&c.reg)L.push('s: '+say(c,STORY.good[2][S.day%3]));
  const seen={};const M=j.miss.filter(m=>m.z>.1&&!seen[m.id]&&(seen[m.id]=1)).slice(0,T<=1?0:T===2?1:2);M.forEach((m,n)=>L.push(`${T>3?'h':'t'}: ${say(c,phrase(m),n)}`));
  if(T>2&&c.reg&&S.notes.length>=2)L.push('>: '+c.name+'ยังไม่ลุกไปไหน นั่งคุยเรื่องอื่นต่ออีกพักหนึ่ง');
  if(over)L.push('h: '+say(c,STORY.err.price)+(T<4?' มีเท่านี้':''));
  if(T>=4&&!S.remade)L.push('* ขอแก้ให้ใหม่อีกครั้งได้ไหม ~ t+1 x:remake','  h: '+(c.reg?say(c,'ลองดูก็ได้'):'ก็ได้'),'* ขอโทษที่ยังไม่ใช่ ~ p:honest','  n: ไม่เป็นไร');
  else if(T<=3||S.remade){if(c.out)L.push(...c.out)}
  S.sc.kind='react';open(S,L.join('\n'),'react');S.phase='talk';return q}
function commit(S){if(!S.pend)return;const c=info(S),{q,over,pi}=S.pend,r=rel(S,c.id);const heard=S.notes.length>=2;r.t+=[2,1,1,0,0,-1][q.tier]+(q.tier>2&&heard?1:0)-(over?1:0)+(pi===0?1:0);r.t=Math.max(-3,r.t);r.scores.push(q.score);r.last=q.name;r.seen++;const n=count(q.hist);r.note=I[Object.keys(n).sort((a,b)=>n[b]-n[a])[0]].n;S.money+=q.paid;S.log.push(q);S.dayLog.push(c.reg?c.j[q.tier<=2?0:1]:`${c.name}${q.tier<=2?'ได้ “'+q.name+'” กลับไป':'กลับไปพร้อมขวดที่ยังไม่ใช่ “'+q.name+'”'}`);S.pend=null}
function closeDay(S,ri){const R=STORY.reflect[ri];S.p[R[0]]++;S.journal.push({day:S.day,lines:S.dayLog,ref:R[1]});S.day++;startDay(S)}
// ฉากจบของตัวละครดูความไว้ใจกับความเข้าใจ ไม่ดูคะแนนน้ำหอม
function ending(S,id){const r=rel(S,id);return r.t>=5&&r.t+r.u>=11?0:r.t+r.u>=5?1:2}
const growth=(S,id)=>STORY.grow[id].filter(g=>S.flags.includes(g[0])).map(g=>g[1]);
function identity(S){const l=S.log.filter(q=>!q.old&&q.score!==undefined);if(l.length<3)return null;const n={};l.forEach(q=>{let f=family(q.hist);if(f==='Aromatic Fougère')f='Musk / Clean';if(f==='Chypre')f='Woody';n[f]=(n[f]||0)+1});const f=Object.entries(n).sort((a,b)=>b[1]-a[1])[0][0];return{fam:f,text:STORY.identity[f]}}
const future=S=>['B','C','D'].find(k=>S.flags.includes('end'+k))||'A';
const chapter=d=>STORY.chapters.findIndex(c=>d>=c.days[0]&&d<=c.days[1]);
return{AT,ATN,ING,I,CONC,ACC,TIERN,PRICE,count,analyse,parseRef,profile,judge,compile,fresh,migrate,rel,item,info,persona,test,open,advance,peek,pick,startDay,beginVisit,endScene,tryScent,priceOf,deliver,closeDay,ending,growth,identity,future,family,chapter,fill,clearBench}
})(typeof STORY!=='undefined'?STORY:require('./story.js'));
if(typeof module!=='undefined')module.exports=Engine;
