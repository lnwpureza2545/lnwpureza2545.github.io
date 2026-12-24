const cThai={latelier:'เกมร้านน้ำหอม · Visual Novel',dla:'เกมสยองขวัญห้องเดียว · กำลังพัฒนา',night:'เกมสยองขวัญ 2 มิติ · ทีม 3 คน',rails:'เกมสยองขวัญ · ทำคนเดียว',knight:'เกมแอ็กชัน RPG · เล่นร่วมกัน',ramen:'เกมส่งอาหาร · ทีม 5 คน',songkran:'ออกแบบเกมใน 7 วัน',asset:'ฉากโรงตีเหล็ก',ball:'เกมแพลตฟอร์ม 3 ด่าน'}
const cShort={latelier:'Cozy perfume shop · Visual novel',dla:'One-room first-person horror · In development',night:'2D horror shop simulator · Team of 3',rails:'First-person horror · Solo',knight:'Co-op action RPG',ramen:'Time management · Team of 5',songkran:'Thailand Summer Jam · 7 days',asset:'Blacksmith workshop',ball:'Three-stage platformer'}
const projects=[
['night','night85.jpg','Design','1:28','Run a small shop on the night shift. Decide whether to serve each customer or use a talisman to banish a spirit.','How can a routine task make the player uneasy? Reaching for an item takes the customer out of view. When the player turns back, a shadow may have appeared over a shoulder.','I designed the sequence of serving customers and timed the clues that inform the decision to sell or use a talisman.'],
['rails','rails.jpg','Design Code','0:23','A first-person horror game about finding three keys to unlock a railway tunnel.','Limited visibility keeps the next stretch of track uncertain. Sound gives the player a reason to listen before moving.','I built this solo, from the level layout and gameplay systems to the environmental storytelling.'],
['ashes','ayutthaya/v96/combat.jpg','Design','','In, a royal swordsman, must cross a cursed city inspired by Ayutthaya. Players can sneak behind a sentry or take a duel head-on. Every swing spends stamina they might need for a dodge.','Khun Det drops his shoulder as the sound of metal signals a long slash. I wanted players to try stepping out of reach and punishing the miss. On hard difficulty, a missed long slash leaves at least 0.59 seconds before his next attack.','I came up with the game concept and wrote the design document with AI assistance on some sections. I made sword parries the core mechanic and drew the visual direction from Thai mythology. I then experimented with AI to turn the concept into a playable build. AI helped develop the combat system, layouts, code, 3D models and tests.'],
['latelier','latelier/cover.png','Design','','You inherit your grandmother’s perfume shop and her unfinished recipe book. People come in with a story, and you turn what they feel into a scent. The story runs for 16 days in the browser. In Thai.','Players cannot smell through a screen, and I did not want customers to name ingredients. Clues are places, times and objects instead: sitting close together in a bookshop means the scent should not travel far. Each customer accepts a range rather than one recipe, so several answers work.','I came up with the concept from my interest in perfumery and set out the scent system, game loop and writing direction in the design documents, with AI assistance. AI wrote the dialogue and code and made the pixel art and sound in this version, following that direction.'],
['dla','dla-room.webp','Design','','You wake up locked in a tiled room with a note on the desk. Something in there holds still for as long as you look at it.','Every task needs your eyes, so working and watching cannot happen at once. When the power fails the rule flips: looking stops helping and you have to stand still. The story asks what happens to you when nobody is watching. It comes through the radio, objects in the room and the way the figure stands, and is never explained outright.','I came up with the concept, wrote the game’s script in Thai and English, and wrote the design document with AI assistance on some sections. I play-test each build in Unity and decide what changes. AI wrote the code and made the models, textures and sounds, including the voices.'],
['knight','project2.webp','Design','0:14','A co-op action RPG set in a dungeon. A stranger in armor becomes the player’s only ally.','Where can one player stop to help the other without losing the thrill of discovering a new room?','I designed the dungeon layout, wrote the narrative and planned the checkpoint system.'],
['ramen','ride.jpg','Design Audio Code','0:23','A young rider takes over the family ramen shop and races to deliver orders.','The dialogue slows things down between deliveries so the player has time to get to know the family.','On a team of five, I wrote the story and dialogue, built the dialogue system and created sound effects.'],
['songkran','songkran-cover.webp','Design','','Get to the office during Songkran without getting wet in this seven-day game jam design.','Six recognizable trap types let players weigh a faster route against arriving soaked.','I wrote the game design document and designed the core loop, traps and checkpoints. I also set the visual and audio direction.'],
['asset','project3.webp','3D Art','','A blacksmith’s workshop built from a visual reference for real-time rendering.','I focused on keeping the silhouettes distinct and the materials readable in low light.','I modeled high- and low-poly assets, unwrapped UVs, baked maps, textured the props and lit the scene.'],
['ball','project-ball.png','Code','0:16','Guide a ball through three stages and reach the portal in this Unity 2D platformer.','The first stages teach movement and jump timing before the tougher platform sequences.','I implemented movement, scoring, health, respawning and level progression in C#.']
]
const $=s=>document.querySelector(s), modal=$('dialog')
const other=['songkran','ball']
let filter='All',th=false
function render(){
$('#filters').innerHTML=['All','Design','Code','Audio','3D Art'].map(f=>'<button aria-pressed="'+(filter===f)+'">'+f+'</button>').join('')
const card=([k,img,t,time])=>k==='night'?nightCard():k==='rails'?railsCard():k==='ashes'?ashCard():k==='dla'?dlaCard():k==='latelier'?latelierCard():'<button class="card '+k+'" data-key="'+k+'"><span class="pic"><img src="'+img+'" alt="">'+(time?'<i>▶ '+time+'</i>':'')+'</span><strong>'+cases[k].title+'</strong><em>'+ (th?cThai[k]:cShort[k]) +'</em><small>'+cases[k].role+'</small></button>'
const shown=projects.filter(p=>filter==='All'||p[2].includes(filter)),main=shown.filter(p=>!other.includes(p[0])),rest=shown.filter(p=>other.includes(p[0]))
$('#grid').innerHTML=main.map(card).join('')+(rest.length?'<div class="others"><h3>'+(th?'งานอื่น ๆ':'Other work')+'</h3>'+rest.map(card).join('')+'</div>':'')
}
const ui=['Work','About','Contact','View work','Résumé','Portfolio PDF','Selected work','About me','Get in touch','Download résumé','Portfolio PDF','Back to top']
const thai=['ผลงาน','เกี่ยวกับผม','ติดต่อ','ดูผลงาน','เรซูเม่','พอร์ต PDF','ผลงานที่เลือกมา','เกี่ยวกับผม','ติดต่อผม','ดาวน์โหลดเรซูเม่','พอร์ต PDF','กลับขึ้นด้านบน']
function labels(){document.querySelectorAll('nav a,.actions a,h2:not(#title),.links a:nth-child(n+4)').forEach((el,i)=>{[...el.childNodes].find(n=>n.nodeType===3).textContent=(th?thai:ui)[i]})}
$('#filters').onclick=e=>{if(e.target.matches('button')){filter=e.target.textContent;render();$('#filters [aria-pressed=true]').focus({preventScroll:true})}}
const gallery={ramen:[['ramen-progress-1.png','Dialogue prototype'],['project-ramen.png','Dialogue sounds in Audacity'],['ramen-progress-2.png','Engine distortion in Audacity'],['ramen-progress-3.png','Sound library']],asset:[['3d-reference.webp','Visual reference'],['3d-realwork.webp','My final render']],songkran:[['Peemapol_TSJ2026.webp','Certificate of participation · Thailand Summer Jam 2026']]}
$('#grid').onclick=e=>{
const key=e.target.closest('button')?.dataset.key
if(!key)return
const c=cases[key],p=projects.find(x=>x[0]===key)
$('article').innerHTML='<div class="role">'+c.label+'</div><h2 id="title">'+c.title+'</h2><small>'+c.role+'</small>'+(c.video?'<video playsinline controls autoplay muted poster="'+p[1]+'" src="'+c.video+'"></video>':'<br><br>')+'<p>'+(th?c.summary:p[4])+'</p><h3>'+(th?'โจทย์การออกแบบ':'Design focus')+'</h3><p>'+(th?c.focus:p[5])+'</p><h3>'+(th?'สิ่งที่ผมทำ':'My contribution')+'</h3><p>'+(th?c.contribution:p[6])+'</p>'+(gallery[key]||[]).map(([src,label])=>'<figure><a href="'+src+'" target="_blank"><img loading="lazy" src="'+src+'" alt="'+label+'"></a><figcaption>'+label+'</figcaption></figure>').join('')
if(key==='ashes'){
 const details=$('article p')
 details.insertAdjacentHTML('beforebegin',ashLinks()+'<p class="controls">'+(th?'ใช้ Chrome หรือ Edge บนคอมที่รองรับ WebGPU · WASD เดิน · Q ล็อกเป้า · F ปัดดาบ · Space กลิ้งหลบ':'WebGPU desktop browser required · WASD move · Q lock on · F parry · Space roll')+'</p><img src="ayutthaya/v96/boss.jpg" alt="Khun Det">')
 $('article').insertAdjacentHTML('beforeend','<h3>'+(th?'ทดสอบการก้าวข้าง':'Testing the sidestep')+'</h3><p>'+(th?'ใน v9.6 ผมปรับให้อินก้าวสั้นและถี่ขึ้นตอนเดินข้างโดยคงความเร็วเดิม เมื่อจำลองการเดินไปทางขวาที่ 60 Hz จุดใต้ข้อเท้าเคลื่อนเฉลี่ยจาก 15.59 เหลือ 4.39 มม. ต่อเฟรมในช่วงรับน้ำหนัก':'In v9.6 I shortened the sideways stride and increased cadence without changing movement speed. In a 60 Hz right-strafe simulation, average drift at a point below the ankle dropped from 15.59 to 4.39 mm per frame during mid-stance.')+'</p><div class="clips ashLinks"><a href="ayutthaya/index.html" target="_blank" rel="noopener">'+(th?'ลองเดโมเดิม v0.1.0':'Try the original v0.1.0 demo')+'</a></div>')
 $('article').insertAdjacentHTML('beforeend','<h3>'+(th?'เส้นทางสู่ลานบัลลังก์':'The route to the throne')+'</h3><p>'+(th?'คบไฟคู่พาผู้เล่นจากศาลาไปยังตลาด เมื่อเปิดประตูจากด้านในตลาด ผู้เล่นจะกลับมาใช้ทางลัดได้หลังเกิดใหม่ ส่วนโคมหน้าวัดช่วยให้กลับไปลองสู้บอสได้เร็วขึ้น':'Paired flames lead from the pavilion to the market. A gate unlocked from the market side shortens the next run. The temple lantern puts retries close to the boss.')+'</p><figure><a href="ayutthaya/Map.svg" target="_blank" rel="noopener"><img src="ayutthaya/Map.svg" alt="Ayutthaya level map"></a><figcaption>'+(th?'เส้นประคือทางหลัก · สีส้มคือทางลัด · จุดสีเขียวคือจุดพัก':'Dashed path · Orange shortcut · Mint checkpoints')+'</figcaption></figure>')
}
if(key==='latelier'){
 $('article p').insertAdjacentHTML('beforebegin',latelierLinks()+'<p class="controls">'+(th?'เล่นได้ทั้งคอมและมือถือ · ภาษาไทย · เซฟอัตโนมัติในเบราว์เซอร์':'Desktop and mobile · Thai language only · Saves in your browser')+'</p><img src="latelier/cover.png" alt="'+(th?'ลูกค้าในร้านน้ำหอมวันฝนตก':'A customer in the perfume shop on a rainy day')+'">')
 $('article').insertAdjacentHTML('beforeend','<h3>'+(th?'จากคำพูดเป็นกลิ่น':'From words to scent')+'</h3><p>'+(th?'กลิ่นหนึ่งขวดเปลี่ยนไปสามช่วง ตอนแรก หลังหนึ่งชั่วโมง และข้ามคืน ลูกค้าให้ความสำคัญกับแต่ละช่วงต่างกัน ผู้เล่นให้ลองบนกระดาษหรือผิว แล้วปรับจากคำติได้ก่อนบรรจุขวด':'A bottle changes across three stages: the first minute, an hour in, and overnight. Each customer cares about different things at each stage. Players can test on a blotter or on skin and adjust before bottling.')+'</p><figure><a href="latelier/bench.png" target="_blank"><img loading="lazy" src="latelier/bench.png" alt="Perfume workbench"></a><figcaption>'+(th?'โต๊ะปรุงและคำใบ้ที่จดจากบทสนทนา':'The workbench, with clues noted from the conversation')+'</figcaption></figure><h3>'+(th?'บาลานซ์ให้การฟังมีความหมาย':'Making listening matter')+'</h3><p>'+(th?'ในต้นแบบแรก สูตรที่สุ่มมั่ว ๆ ได้ 80 คะแนนขึ้นไปถึง 96% กับลูกค้าคนแรก ฟังหรือไม่ฟังก็ได้ผลเท่ากัน หลังปรับช่วงค่าที่ลูกค้ายอมรับ เวอร์ชันนี้เหลือราว 4% ตัวเลขนี้มาจากการสุ่มสูตรด้วยสคริปต์ ไม่ใช่ข้อมูลผู้เล่น':'In the first prototype, random recipes scored 80 or higher 96% of the time with the first customer, so listening made no difference. After narrowing what customers accept, that is about 4% in this version. These figures come from a script mixing random recipes, not from player data.')+'</p><h3>'+(th?'คนที่เดินเข้ามา':'The people who walk in')+'</h3><figure><a href="latelier/cast.png" target="_blank"><img loading="lazy" src="latelier/cast.png" alt="Twenty pixel-art customers"></a><figcaption>'+(th?'ลูกค้าประจำ 8 คน และลูกค้าทั่วไป 12 คน':'Eight regulars and twelve passing customers')+'</figcaption></figure>')
}
if(key==='dla'){
 $('article p').insertAdjacentHTML('beforebegin','<img src="dla-room.webp" alt="Room 04 in Unity"><p class="controls">'+(th?'ภาพจาก Unity 6 (URP) · ยังไม่มีตัวให้ดาวน์โหลด':'Captured in Unity 6 (URP) · No public build yet')+'</p>')
 $('article').insertAdjacentHTML('beforeend','<h3>'+(th?'สิ่งที่เจอจากการลองเล่น':'What the play logs showed')+'</h3><p>'+(th?'เกมบันทึกทุกเหตุการณ์ลงไฟล์ รอบแรกที่เล่นจบใช้แค่ 105 วินาที เพราะยืนข้างโต๊ะวิทยุแล้วเห็นศัตรูไปด้วยได้ งานจึงไม่มีความเสี่ยง ตอนนี้ตัวละครจะก้าวไปยืนตรงหน้าวิทยุและต้องหันหลังให้ห้อง ต่อมา log อีกรอบบอกว่าผมถูกจับ 8 ครั้ง ทั้งที่จ้องไล่มันสำเร็จแล้ว สาเหตุคือแค่เหลือบกลับไปมองก็ยกเลิกการถอยของมัน จึงแก้ให้มันถอยต่อ ผลพวกนี้มาจากการเล่นของผมเอง ขั้นต่อไปคือทดสอบกับเพื่อน 5 คน':'The game logs every event. The first full run took only 105 seconds: standing beside the radio kept the enemy in view, so the task carried no risk. The player now steps in front of it and has to turn away from the room. In a later run I was caught eight times, even after staring it down: a single glance back was cancelling its retreat. Now it keeps backing away. These findings come from my own runs. Next comes a playtest with five friends.')+'</p><figure><a href="dla-observer.webp?v=2" target="_blank"><img loading="lazy" src="dla-observer.webp?v=2" alt="The Observer covering its face"></a><figcaption>'+(th?'ท่าของมันเปลี่ยนตามเนื้อเรื่อง และเปลี่ยนเฉพาะตอนไม่มีใครมอง · ภาพจากเกมใน Unity':'Its pose follows the story and only changes while nobody is watching · Captured in Unity')+'</figcaption></figure><h3>'+(th?'มองเห็นอะไรบ้างขณะทำงาน':'What the player sees while working')+'</h3><p>'+(th?'ลองคำนวณจากผังห้องว่าแต่ละงานเหลือมุมให้มองห้องแค่ไหน ทุกจุดเห็นพื้นห้องไม่เกิน 3% ขณะทำงาน ส่วนตู้ไฟหลังฉากกั้นยังมีพื้นที่อีก 21% ที่มองไม่เห็นแม้หันกลับมาแล้ว':'Calculating from the layout shows how much of the room each task leaves in view. No station shows more than 3% of the floor while you work. At the fuse panel behind the partition, 21% stays hidden even after you turn around.')+'</p><figure><a href="dla-sightlines.webp" target="_blank"><img loading="lazy" src="dla-sightlines.webp" alt="Sightlines from the five task positions"></a><figcaption>'+(th?'เหลือง: เห็นขณะทำงาน · เทา: เห็นเมื่อหันไป · แดง: มองไม่เห็นจากจุดนั้น · คำนวณจากผัง ไม่ใช่ข้อมูลผู้เล่น':'Yellow: seen while working · Grey: seen after turning · Red: hidden from there · Calculated from the layout, not player data')+'</figcaption></figure><h3>'+(th?'ผังห้อง':'Level map')+'</h3><figure><a href="dla-map.webp" target="_blank"><img loading="lazy" src="dla-map.webp" alt="Level map of the room"></a><figcaption>'+(th?'เส้นประคือทางที่คาดไว้ · A–D คือจุดที่ศัตรูย้ายไปได้':'Dashed line: expected route · A–D: positions the enemy can use')+'</figcaption></figure><h3>'+(th?'แสงเปลี่ยนกติกา':'Light changes the rules')+'</h3><p>'+(th?'พอได้ฟิวส์ ห้องจะมืดลงและไฟกะพริบมืดนานขึ้น มันจึงเข้ามาได้ไกลกว่าเดิม ตอนไฟดับสนิท ผู้เล่นเห็นมันแค่ในแสงวาบ และทุกครั้งมันยืนนิ่งอยู่ในที่ใหม่':'Once the player has the fuse, the room dims and each flicker stays dark for longer, so it gets closer. In the blackout you only see it in brief glimpses, standing still somewhere new each time.')+'</p><figure><a href="dla-light.webp" target="_blank"><img loading="lazy" src="dla-light.webp" alt="Four lighting states in the room"></a><figcaption>'+(th?'ปกติ · หลังได้ฟิวส์ · แสงวาบตอนไฟดับ · ไฟฉุกเฉิน · ภาพจากเกมใน Unity':'Normal · After finding the fuse · Glimpse in the blackout · Emergency light · Captured in Unity')+'</figcaption></figure>')
}
if(key==='night'){
 const player=$('article video')
 const row=document.createElement('div')
 row.className='clips'
 row.innerHTML='<button aria-pressed="true">Trailer · 1:28</button><button aria-pressed="false">Gameplay · 3:44</button>'
 const guide=document.createElement('a')
 guide.href='Night-Shift-GDD-Portfolio.pdf'
 guide.target='_blank'
 guide.rel='noopener'
 guide.textContent=th?'อ่าน GDD · PDF 6 หน้า':'View GDD · Thai PDF (6 pages)'
 guide.onclick=()=>{player.pause()}
 row.append(guide)
 player.before(row)
 const play=(game,time=0)=>{
  const url=game?'night-gameplay.mp4':'night-trailer.mp4'
  if(player.getAttribute('src')!==url)player.src=url
  player.currentTime=time
  player.play().catch(()=>{})
  Array.from(row.querySelectorAll('button')).forEach((b,i)=>b.setAttribute('aria-pressed',i===Number(game)))
 }
 row.children[0].onclick=()=>play(false)
 row.children[1].onclick=()=>play(true)
 const sequence=document.createElement('div')
 sequence.className='sequence'
 sequence.innerHTML=[65,75,85].map((t,i)=>'<button><img src="night'+t+'.jpg" alt="">01:'+String(t-60).padStart(2,'0')+' · '+(th?['รับออร์เดอร์','หยิบสินค้า','สังเกตเงา']:['Order','Fetch','Shadow'])[i]+'</button>').join('')
 Array.from(sequence.children).forEach((b,i)=>b.onclick=()=>{play(true,65+10*i);row.scrollIntoView({block:'start'})})
 $('article').append(sequence)
}
modal.showModal();modal.scrollTop=0
}
modal.onclick=e=>{if(e.target===modal)modal.close()}
modal.onclose=()=>$('article').replaceChildren()
$('#lang').onclick=()=>{th=!th;render();labels();document.documentElement.lang=th?'th':'en';$('#lang').innerHTML=th?'TH <span>/ EN</span>':'EN <span>/ TH</span>';document.querySelectorAll('[data-th]').forEach(el=>{el.dataset.en??=el.textContent;el.textContent=th?el.dataset.th:el.dataset.en})}
render()
$("#lang").click()

function nightCard(){
 return '<button class="card night" data-key="night"><span class="pic"><img src="night85.jpg" alt=""><i>▶ Trailer · 1:28</i></span><span class="feature"><small>FEATURED PROJECT</small><strong>NIGHT SHIFT</strong><em>'+(th?cThai.night:cShort.night)+'</em><small>Game Designer · Unity · PC</small><span class="story">'+(th?'ตอนหันไปหยิบของ ลูกค้ายังยืนอยู่คนเดียว พอหันกลับมา เงาที่ไหล่เขามาจากไหน?':'The customer was alone when you turned away. Whose shadow is over their shoulder now?')+'</span><b>'+(th?'ดูตัวอย่าง เกมเพลย์ และ GDD':'View trailer, gameplay and GDD')+'</b></span></button>'
}

function railsCard(){
 return '<button class="card night railsFeature" data-key="rails"><span class="pic"><img src="rails.jpg" alt=""><i>▶ 0:23</i></span><span class="feature"><small>SOLO PROJECT</small><strong>Abandoned Rails</strong><em>'+(th?cThai.rails:cShort.rails)+'</em><small>Game Designer · Programmer · Unity</small><span class="story">'+(th?'ไฟฉายส่องไปได้แค่ไม่กี่ก้าว จะเดินต่อ หรือหยุดฟังก่อน?':'The flashlight only reaches a few steps ahead. Keep walking, or stop and listen?')+'</span><b>'+(th?'ดูเกมเพลย์และแนวคิด':'View gameplay and design notes')+'</b></span></button>'
}

function ashLinks(){
 return '<div class="clips ashLinks"><a href="ayutthaya/v96/index.html" target="_blank" rel="noopener">'+(th?'▶ เล่น v9.6 บน PC':'▶ Play v9.6 on PC')+'</a><a href="Ashes-of-Ayutthaya-GDD.pdf" target="_blank" rel="noopener">'+(th?'GDD ต้นฉบับ · PDF':'Original GDD · Thai PDF')+'</a></div>'
}
function ashCard(){
 return '<div class="card night ashes" id="ashes"><button class="pic" data-key="ashes" aria-label="Ashes of Ayutthaya"><img src="ayutthaya/v96/combat.jpg" alt="Ashes of Ayutthaya"></button><div class="feature"><small>PLAYABLE PREVIEW</small><strong>Ashes of Ayutthaya</strong><em>'+(th?'แอ็กชัน 3 มิติ · อยุธยาแฟนตาซี':'3D action · Thai dark fantasy')+'</em><small>Combat Design · Three.js · WebGPU</small><span class="story">'+(th?'ขุนเดชลดไหล่ เสียงเหล็กดังขึ้น จะเสี่ยงปัดดาบหรือถอยให้เขาฟันพลาดแล้วสวนกลับ?':'Khun Det lowers his shoulder. Steel rings out. Do you risk a parry or step back and punish the miss?')+'</span>'+ashLinks()+'<button class="more" data-key="ashes">'+(th?'ดูแนวคิดและผังด่าน ↗':'Explore the design and level map ↗')+'</button></div></div>'
}

function dlaCard(){
 return '<button class="card night dla" data-key="dla"><span class="pic"><img src="dla-room.webp" alt=""></span><span class="feature"><small>IN DEVELOPMENT</small><strong>Don’t Look Away</strong><em>'+(th?cThai.dla:cShort.dla)+'</em><small>Game Design · Level Design · Unity 6 URP</small><span class="story">'+(th?'มันขยับเฉพาะตอนที่ไม่มีใครมอง แต่ทุกงานที่จะพาออกไปได้ บังคับให้ละสายตาจากมัน':'It only moves when nobody is watching. Every task that gets you out needs your eyes somewhere else.')+'</span><b>'+(th?'ดูแนวคิดและผังห้อง':'View design notes and level map')+'</b></span></button>'
}

function latelierLinks(){
 return '<div class="clips ashLinks"><a href="latelier/index.html" target="_blank" rel="noopener">'+(th?'▶ เล่นในเบราว์เซอร์':'▶ Play in browser (Thai)')+'</a></div>'
}
function latelierCard(){
 return '<div class="card night ashes latelier" id="latelier"><button class="pic" data-key="latelier" aria-label="L’Atelier"><img src="latelier/cover.png" alt=""></button><div class="feature"><small>PLAYABLE · WEB</small><strong>L’Atelier</strong><em>'+(th?cThai.latelier:cShort.latelier)+'</em><small>Game Concept · System Design · Narrative</small><span class="story">'+(th?'ภรรยาเขาเคยใช้น้ำหอมกลิ่นกุหลาบ เขาจำชื่อไม่ได้ จำได้แค่กลิ่นของเธอ คุณจะปรุงมันขึ้นมาใหม่จากเรื่องเล่าได้ไหม?':'His wife wore a rose perfume. He never learned its name, only how she smelled. Can you rebuild it from his stories?')+'</span>'+latelierLinks()+'<button class="more" data-key="latelier">'+(th?'ดูแนวคิดและระบบปรุงกลิ่น ↗':'Explore the design and scent system ↗')+'</button></div></div>'
}
