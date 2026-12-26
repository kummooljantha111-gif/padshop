// PadShop — ระบบสมาชิกและรูปโปรไฟล์ส่วนตัว
(async function () {
  let client;
  // PadShop Chat Light
{
const s=document.createElement('style');

s.textContent=`

#popup[open]:has(#dmPanel){
position:fixed;
inset:0;
margin:0;
width:100%;
max-width:none;
height:var(--dmH,100dvh);
max-height:none;
padding:0;
border:0;
border-radius:0;
background:#fff;
color:#182233;
overflow:hidden;
}

#popup[open]:has(#dmPanel) .close{
position:absolute;
right:10px;
top:8px;
width:42px;
height:42px;
padding:0;
background:#eef3fa;
color:#175dcc;
border-radius:50%;
z-index:5;
}

#popup #content:has(#dmPanel){
height:100%;
}

#popup #dmPanel{
height:100%;
max-height:none;
color:#182233;
display:flex;
flex-direction:column;
padding:8px 14px;
padding-bottom:max(8px,env(safe-area-inset-bottom));
}

#popup #dmPanel h3{
color:#172237;
margin:8px 46px 8px 0;
font-size:20px;
line-height:28px;
}

#popup #dmPanel small{
color:#53647b;
}

#popup #dmPanel button{
color:#1356bd;
background:#edf4ff;
border:0;
border-radius:22px;
margin:2px;
padding:10px 13px;
}

#popup #dmPanel>button{
align-self:flex-start;
}

#popup #dmPanel .dmRow{
background:white;
color:#172237;
border-bottom:1px solid #eee;
border-radius:0;
padding:16px 10px;
}

#popup #dmPanel .log,
#popup #dmPanel>small:last-of-type+div:last-child{
flex:1;
overflow:auto;
max-height:none;
min-height:74px;
}

#popup #dmPanel .bubble{
background:#eff1f5;
color:#182233;
font-size:16px;
border-radius:20px;
padding:10px 15px;
}

#popup #dmPanel .mine{
background:linear-gradient(135deg,#1877f2,#0964d8);
color:white;
}

#popup #dmPanel .gold{
background:#0964d8;
color:white;
}

#popup #dmPanel input{
background:#f1f4f8;
color:#172237;
border:0;
margin:0;
font-size:16px;
border-radius:25px;
}

#popup #dmPanel input::placeholder{
color:#737d8e;
}

#popup #dmPanel form{
padding-top:8px;
border-top:1px solid #edf0f4;
}

`;

document.head.append(s);

const fit=()=>{
document.documentElement.style.setProperty(
'--dmH',
(window.visualViewport?.height||innerHeight)+'px'
);
};

window.visualViewport?.addEventListener(
'resize',fit
);

fit();
}
// End PadShop Chat Light
  // PadShop Chat Button

function dmMount(){
 const header=document.querySelector('main > header');
 if(header&&!document.getElementById('psTopChat')){
  const b=document.createElement('button');b.id='psTopChat';b.type='button';b.setAttribute('aria-label','กล่องข้อความ');
  b.innerHTML='<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a9 9 0 0 1-9 9 10 10 0 0 1-4-.8L3 21l1.3-4.8A9 9 0 1 1 21 11.5Z"/><path d="m7 13 4-4 3 3 3-3"/></svg><em hidden></em>';
  b.onclick=()=>dmOpen();header.append(b);
 }


 const cards=document.querySelectorAll(
 '#feed .padClip[data-creator]'
 );

 cards.forEach(card=>{

 const bar=card.querySelector(
 '.psCleanRail,.rail'
 );

 if(!bar||bar.querySelector('.dmGold'))
 return;

 const b=document.createElement('button');

 b.type='button';
 b.className='dmGold';
 b.setAttribute('aria-label','แชท');
 b.title='แชทส่วนตัว';

 b.innerHTML=`
 <svg width="34" height="34"
 viewBox="0 0 40 40"
 aria-hidden="true">

 <circle cx="20" cy="20" r="18"
 fill="#30105b"
 stroke="#ffda75"
 stroke-width="1.5"/>

 <rect x="8" y="12"
 width="24" height="17"
 rx="4"
 fill="#48157d"
 stroke="#ffe398"
 stroke-width="2"/>

 <path d="M9 14 L20 22 L31 14"
 fill="none"
 stroke="#ffdf83"
 stroke-width="2.3"
 stroke-linecap="round"
 stroke-linejoin="round"/>

 </svg>
 <em hidden></em>
 `;

 b.onclick=e=>{
 e.preventDefault();
 e.stopPropagation();

 if(typeof dmOpen==='function'){
 dmOpen(card.dataset.creator);
 }
 };

 bar.append(b);

 });

 const anchor=document.getElementById(
 'memberEmail'
 );

 if(anchor &&
 !document.getElementById('dmInbox')){

 const b=document.createElement('button');

 b.id='dmInbox';
 b.type='button';
 b.className='dmInbox';

 b.textContent='✉ กล่องข้อความและเพื่อน';

 b.onclick=()=>{
 if(typeof dmOpen==='function'){
 dmOpen();
 }
 };

 anchor.before(b);
 }
}

function dmCounts(total){

 document.querySelectorAll(
 '.dmGold em,#psTopChat em'
 ).forEach(e=>{

 e.hidden=total<=0;

 e.textContent=total>99
 ?'99+':String(total);

 });
}

queueMicrotask(()=>{

 const watch=new MutationObserver(()=>{
 queueMicrotask(dmMount);
 });

 ['feed','content'].forEach(id=>{

 const target=document.getElementById(id);

 if(target){
 watch.observe(target,{
 childList:true
 });
 }

 });

 dmMount();

});

// End Chat Button
  // PadShop Chat Style
{
const ds=document.createElement('style');
ds.textContent=`
#feed .padClip :is(.psCleanRail,.rail)>button.dmGold{
position:relative!important;
order:1!important;
top:auto!important;
left:0!important;
display:grid!important;
place-items:center;
background:transparent!important;
pointer-events:auto;
}
.dmGold svg{
filter:drop-shadow(0 1px 4px #381368);
pointer-events:none;
}
.dmGold em{
position:absolute;
right:0;top:0;
background:#ed2348;
color:white;
border-radius:20px;
padding:0 5px;
font:700 12px/18px sans-serif;
}
#popup:has(#dmPanel){
background:linear-gradient(150deg,#301450,#091333 65%);
color:white;
padding:16px;
border:1px solid #eac778;
border-radius:24px;
}
#popup:has(#dmPanel) .close{
background:#ffffff15;
color:#ffda78;
}
#dmPanel{
clear:both;
color:white;
max-height:72dvh;
overflow:auto;
overflow-wrap:anywhere;
}
#dmPanel h3{
color:#ffdc89;
margin:8px 0;
}
#dmPanel button,.dmInbox{
background:#492477;
color:white;
padding:10px;
margin:3px;
font-size:14px;
border-radius:14px;
border:1px solid #bd91ff55;
}
#dmPanel .dmRow{
width:98%;
text-align:left;
padding:14px;
}
#dmPanel .gold{
background:linear-gradient(120deg,#fff0a8,#edb64f);
color:#201335;
font-weight:bold;
}
#dmPanel .log{
max-height:34dvh;
overflow:auto;
min-height:90px;
padding:8px 0;
}
#dmPanel .bubble{
width:fit-content;
max-width:85%;
border-radius:16px;
background:#253b68;
margin:6px 0;
padding:9px 13px;
white-space:pre-wrap;
color:white;
}
#dmPanel .mine{
margin-left:auto;
background:linear-gradient(120deg,#6035ac,#982b87);
}
#dmPanel form{
display:flex;
align-items:center;
gap:4px;
}
#dmPanel input{
flex:1;
min-width:0;
background:#121833;
color:white;
border:1px solid #ffd57488;
border-radius:20px;
padding:12px;
}
#dmPanel small{
color:#e5cfff;
display:block;
margin:6px;
}
`;
document.head.append(ds);
}
// End Chat Style
  // PadShop Chat Inbox

async function dmAPI(op,peer=null,txt=''){
 const {data,error}=await client.rpc(
 'ps_chat',{op,peer,txt}
 );
 if(error)throw error;
 return data;
}

function dmNode(parent,tag,text,cls=''){
 const n=document.createElement(tag);
 n.className=cls;
 n.textContent=text;
 parent.append(n);
 return n;
}

function dmBtn(parent,text,action,cls=''){
 const b=dmNode(parent,'button',text,cls);
 b.type='button';
 b.onclick=action;
 return b;
}

// PadShop Chat V12 — ตัวช่วยส่งและแสดงรูป
const psImgCache=new Map();

function psChatUuid(){
 if(window.crypto&&crypto.randomUUID)return crypto.randomUUID();
 const b=crypto.getRandomValues(new Uint8Array(16));
 b[6]=(b[6]&15)|64;
 b[8]=(b[8]&63)|128;
 const h=[...b].map(x=>x.toString(16).padStart(2,'0')).join('');
 return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20);
}

function psChatImagePath(uid,peer){
 const me=String(uid).toLowerCase();
 const ids=[me,String(peer).toLowerCase()].sort();
 return ids[0]+'/'+ids[1]+'/'+me+'/'+psChatUuid()+'.jpg';
}

async function psChatPrepareImage(file){
 if(!/^image\/(jpeg|png|webp)$/.test(file.type))throw new Error('type');
 if(file.size>30*1024*1024)throw new Error('size');
 let src;
 if(window.createImageBitmap){
  try{src=await createImageBitmap(file);}catch{}
 }
 if(!src){
  const url=URL.createObjectURL(file);
  try{
   src=new Image();
   src.src=url;
   await src.decode();
  }finally{URL.revokeObjectURL(url);}
 }
 const w0=src.naturalWidth||src.width;
 const h0=src.naturalHeight||src.height;
 if(!w0||!h0)throw new Error('type');
 const k=Math.min(1,1600/Math.max(w0,h0));
 const c=document.createElement('canvas');
 c.width=Math.max(1,Math.round(w0*k));
 c.height=Math.max(1,Math.round(h0*k));
 const g=c.getContext('2d');
 g.fillStyle='#fff';
 g.fillRect(0,0,c.width,c.height);
 g.drawImage(src,0,0,c.width,c.height);
 if(src.close)src.close();
 const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',0.82));
 if(!blob||blob.size>5*1024*1024)throw new Error('size');
 return blob;
}

function psChatImageError(e){
 const t=String((e&&(e.message||e.error))||e||'').toLowerCase();
 if(t==='type')return 'ส่งได้เฉพาะรูป JPG, PNG หรือ WEBP';
 if(t==='size')return 'รูปใหญ่เกินไป ลองเลือกรูปอื่น';
 if(t.includes('blocked'))return 'ส่งรูปไม่ได้ เพราะการสนทนาถูกระงับ';
 if(t.includes('row-level')||t.includes('policy')||t.includes('unauthorized')||t.includes('request required')||t.includes('no rows'))
  return 'ส่งรูปไม่ได้ในตอนนี้ ลองพิมพ์ข้อความหาก่อน 1 ข้อความ หรือรอให้อีกฝ่ายตอบรับ';
 return 'ส่งรูปไม่สำเร็จ กรุณาลองใหม่';
}

async function psChatImageUrl(path){
 const hit=psImgCache.get(path);
 if(hit&&hit.exp>Date.now()+60000)return hit.url;
 const r=await client.storage.from('chat-images').createSignedUrl(path,300);
 if(r.error||!r.data||!r.data.signedUrl)throw (r.error||new Error('url'));
 psImgCache.set(path,{url:r.data.signedUrl,exp:Date.now()+300000});
 return r.data.signedUrl;
}

function psChatViewer(url){
 const host=document.getElementById('popup');
 if(!host?.open || !host.querySelector('#dmPanel'))return;
 host.querySelector('.psChatViewer17')?.remove();
 const v=document.createElement('div');
 v.className='psChatViewer17';
 v.style.cssText='position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.94);display:grid;place-items:center;';
 const im=new Image();
 im.alt='รูปภาพ';
 im.style.cssText='max-width:100%;max-height:100%;object-fit:contain;';
 im.src=url;
 const x=document.createElement('button');
 x.type='button';
 x.textContent='✕';
 x.setAttribute('aria-label','ปิดรูป');
 x.style.cssText='position:absolute;top:max(12px,env(safe-area-inset-top));right:12px;width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.22);color:#fff;font-size:22px;';
 v.onclick=()=>v.remove();
 x.onclick=e=>{e.stopPropagation();v.remove();};
 v.append(im,x);
 host.append(v);
}

function psChatShowImage(box,path,live,log){
 box.style.padding='4px';
 const ph=document.createElement('div');
 ph.textContent='📷 กำลังโหลดรูป…';
 ph.style.cssText='min-width:150px;min-height:110px;display:grid;place-items:center;font-size:14px;opacity:.8;';
 box.append(ph);
 psChatImageUrl(path).then(url=>{
  if(!live()||!box.isConnected)return;
  const im=new Image();
  im.alt='รูปภาพในแชท';
  im.style.cssText='display:block;width:240px;max-width:100%;max-height:320px;object-fit:cover;border-radius:18px;cursor:pointer;';
  im.onload=()=>{
   if(!live()||!box.isConnected)return;
   const near=log.scrollHeight-log.scrollTop-log.clientHeight<600;
   ph.replaceWith(im);
   if(near)log.scrollTop=log.scrollHeight;
  };
  im.onerror=()=>{ph.textContent='โหลดรูปไม่ได้';};
  im.onclick=()=>psChatViewer(url);
  im.src=url;
 }).catch(()=>{ph.textContent='โหลดรูปไม่ได้';});
}

let dmTurn=0;
let dmPoll=null;

async function dmOpen(peer=null){

 const uid=member;

 if(!uid)return loginForm();

 if(peer===uid)peer=null;

 const turn=++dmTurn;

 clearInterval(dmPoll);

 show('<section id="dmPanel"></section>');

 const root=document.getElementById('dmPanel');

 const live=()=>root.isConnected
 &&dlg.open
 &&member===uid
 &&turn===dmTurn;
// PadShop Personal Chat
if(!peer && arguments[1]==='demo'){

root.innerHTML=`
<style>
#popup #dmPanel .psDemo{
display:flex;
flex-direction:column;
height:calc(var(--dmH,100dvh) - 90px);
min-height:230px;
background:linear-gradient(160deg,#faf9ff,#eee9f7);
color:#252035;
border-radius:16px;
overflow:hidden;
}

#popup #dmPanel .psHead{
display:flex;
align-items:center;
gap:10px;
padding:14px 10px;
background:white;
}

#popup #dmPanel .psAvatar{
width:43px;
height:43px;
border-radius:50%;
background:linear-gradient(135deg,#a477ee,#6535bc);
display:grid;
place-items:center;
font-size:22px;
}

#popup #dmPanel .psName{
flex:1;
font-size:18px;
font-weight:bold;
color:#252035;
}

#popup #dmPanel .psLog{
flex:1;
min-height:0;
overflow-y:auto;
padding:12px;
}

#popup #dmPanel .psBubble{
background:linear-gradient(135deg,#9057e6,#7139cc);
color:white;
padding:11px 16px;
border-radius:22px 22px 5px 22px;
width:fit-content;
max-width:80%;
margin:8px 0 4px auto;
overflow-wrap:anywhere;
font-size:16px;
}

#popup #dmPanel .psTime{
font-size:11px;
text-align:right;
color:#756985;
}

#popup #dmPanel .psBar{
display:flex;
align-items:center;
gap:3px;
padding:9px 5px;
background:white;
}

#popup #dmPanel .psDemo button{
background:transparent!important;
color:#7139cc!important;
border:none!important;
box-shadow:none!important;
padding:5px!important;
font-size:22px!important;
min-width:34px;
cursor:pointer;
}

#popup #dmPanel .psBar input{
flex:1;
width:0;
min-width:0;
background:#efedf4!important;
border:0!important;
border-radius:25px!important;
color:#242124!important;
padding:12px!important;
font-size:16px!important;
}

#popup #dmPanel .psEmoji{
background:white;
padding:8px;
text-align:center;
}

#popup #dmPanel .psPhoto{
display:block;
max-width:75%;
max-height:250px;
border-radius:18px;
margin:10px 0 5px auto;
}

#popup #dmPanel .psDemo .psInbox{
font-size:13px!important;
}
</style>

<div class="psDemo">
<div class="psHead">
<div class="psAvatar">🛍️</div>
<div class="psName">ปัดช็อป
<div style="font-size:11px;color:#80748e;font-weight:normal">
ห้องทดลองส่วนตัว
</div>
</div>
<button type="button" class="psInbox">
✉ กล่องข้อความ
</button>
</div>

<div class="psLog" aria-live="polite"></div>
<div class="psEmoji" hidden></div>

<div class="psBar">
<button type="button" class="psPic"
aria-label="เลือกรูป">🖼️</button>

<input class="psText"
placeholder="พิมพ์ข้อความ..."
maxlength="1000"
autocomplete="off">

<button type="button" class="psSmile"
aria-label="อีโมจิ">😊</button>

<button type="button" class="psSend"
aria-label="ส่งดาวหรือข้อความ">⭐</button>
</div>
</div>
`;

const find=s=>root.querySelector(s);
const box=find('.psLog');
const field=find('.psText');
const submit=find('.psSend');
const emojis=find('.psEmoji');

find('.psInbox').onclick=()=>{
dmOpen(null,true);
};

function stamp(){
const time=document.createElement('div');
time.className='psTime';
time.textContent=new Date().toLocaleTimeString(
'th-TH',
{hour:'2-digit',minute:'2-digit'}
);
box.append(time);
box.scrollTop=box.scrollHeight;
}

function update(){
submit.textContent=field.value.trim()?'➤':'⭐';
}

function post(){
if(!live())return;

const text=field.value.trim()||'⭐';
const bubble=document.createElement('div');

bubble.className='psBubble';
bubble.textContent=text;
box.append(bubble);

stamp();
field.value='';
emojis.hidden=true;
update();
field.focus();
}

field.oninput=update;
submit.onclick=post;

field.onkeydown=e=>{
if(e.key==='Enter'&&!e.isComposing){
e.preventDefault();
if(field.value.trim())post();
}
};

find('.psSmile').onclick=()=>{
emojis.hidden=!emojis.hidden;
};

for(const icon of [
'😊','🥰','😂','❤️','👍','🙏',
'😍','😘','🐌','💜','🎉','⭐',
'😆','🥺','😢','😎','🌹','💖'
]){
const b=document.createElement('button');
b.type='button';
b.textContent=icon;

b.onclick=()=>{
if(field.value.length+icon.length<=1000){
field.value+=icon;
update();
}
};

emojis.append(b);
}

const picker=document.createElement('input');
picker.type='file';
picker.accept='image/*';

find('.psPic').onclick=()=>picker.click();

picker.onchange=()=>{
const file=picker.files[0];

if(!file||!file.type.startsWith('image/'))return;
if(!live())return;

const img=document.createElement('img');
img.className='psPhoto';

const url=URL.createObjectURL(file);

img.onload=()=>{
URL.revokeObjectURL(url);
box.scrollTop=box.scrollHeight;
};

img.onerror=()=>URL.revokeObjectURL(url);
img.src=url;

box.append(img);
stamp();
picker.value='';
};

return;
}
// End PadShop Personal Chat
 if(peer){
 if(typeof dmRoom==='function'){
 return dmRoom(root,peer,uid,live);
 }
 dmNode(root,'p','กำลังเตรียมห้องสนทนา');
 return;
 }
// PadShop Inbox v8
{
 const box=document.createElement('div');
 root.append(box);
box.style.cssText='margin-top:48px;overflow-y:auto;min-height:0';
 const style=document.createElement('style');
 style.textContent=`
 #dmPanel .ps8row{
 display:grid!important;
 grid-template-columns:54px minmax(0,1fr) auto;
 align-items:center;
 gap:12px;
 width:100%;
 margin:0!important;
 padding:14px 4px!important;
 text-align:left;
 background:white!important;
 color:#222!important;
 border:0;
 border-radius:15px;
 cursor:pointer;
 }
 #dmPanel .ps8row:active{
 background:#f1eaff!important;
 }
 #dmPanel .ps8face{
 display:grid;
 place-items:center;
 background:#eee5ff;
 color:#743bc9;
 width:54px;
 height:54px;
 border-radius:50%;
 font-size:21px;
 overflow:hidden;
 }
 #dmPanel .ps8row img{
 width:54px!important;
 height:54px!important;
 position:static!important;
 object-fit:cover;
 }
 #dmPanel .ps8row span{
 min-width:0;
 }
 #dmPanel .ps8row b,
 #dmPanel .ps8row i{
 display:block;
 white-space:nowrap;
 overflow:hidden;
 text-overflow:ellipsis;
 font:500 17px/1.5 sans-serif;
 }
 #dmPanel .ps8row i{
 font:400 15px/1.6 sans-serif;
 color:#777;
 }
 #dmPanel .ps8row strong{
 font:400 12px/1.6 sans-serif;
 text-align:right;
 color:#888;
 }
 #dmPanel .ps8row em{
 display:table;
 margin:4px 0 0 auto;
 background:#ef3156;
 border-radius:20px;
 padding:2px 8px;
 font-style:normal;
 color:white;
 }
 #dmPanel .ps8new b,
 #dmPanel .ps8new i{
 font-weight:700;
 color:#171717;
 }
 `;
 root.append(style);

 const photos=new Map();
 const cache8=new Map();

 const add8=(p,t,v,c='')=>{
 const e=document.createElement(t);
 e.className=c;
 e.textContent=v;
 p.append(e);
 return e;
 };

 async function photo8(id,face){
 try{
 if(!photos.has(id)){
 photos.set(id,
 client.storage.from('avatars')
 .createSignedUrl(id+'/avatar.jpg',300)
 );
 }

 const result=await photos.get(id);
 const url=result.data?.signedUrl;
 if(!url||!live())return;

 const img=new Image();
 img.alt='';
 img.onload=()=>{
 if(live())face.replaceChildren(img);
 };
 img.src=url;
 }catch{}
 }

 let busy8=false;
 let prev8='';
 let expires8=0;

 async function update8(){
 if(!live()||document.hidden||busy8)return;
 busy8=true;

 try{
 const rows=await dmAPI('inbox');
 if(!live())return;

 const items=[];

 for(let i=0;i<rows.length;i+=4){
 await Promise.all(
 rows.slice(i,i+4).map(async x=>{
 if(x.other===uid)return;

 const key=JSON.stringify([
 x.changed,x.unread,x.name,x.blocked
 ]);

 let rec=cache8.get(x.other);

 if(!rec||rec.key!==key||
 Date.now()>rec.until){

 const d=x.blocked
 ?{blocked:true}
 :await dmAPI('view',x.other);

 const m=d.blocked
 ?null:d.messages?.at(-1);

 let name=x.name||d.name;

 if(!name&&!d.blocked){
 try{
 const {data}=await client
 .from('profiles')
 .select('display_name')
 .eq('id',x.other)
 .maybeSingle();

 name=data?.display_name;
 }catch{}
 }

 rec={
 key,
 until:Date.now()+60000,
 m,
 name:name||'#'+x.other.slice(0,6),
 blocked:!!d.blocked
 };

 cache8.set(x.other,rec);
 }

 if(rec.m||x.invitation||
 x.request||x.blocked){
 items.push({x,...rec});
 }

 })
 );

 if(!live())return;
 }

 items.sort((a,b)=>
 Date.parse(b.m?.sent||b.x.changed)-
 Date.parse(a.m?.sent||a.x.changed)
 );

 dmCounts(items.reduce(
 (n,r)=>n+Number(r.x.unread||0),0
 ));

 const sig=JSON.stringify(
 items.map(r=>[
 r.x,r.name,r.m,r.blocked
 ])
 );

 if(sig===prev8&&Date.now()<expires8)
 return;

 if(Date.now()>=expires8){
 photos.clear();
 expires8=Date.now()+240000;
 }

 prev8=sig;

 const frag=document.createDocumentFragment();

 for(const {x,m,name,blocked} of items){

 const b=add8(
 frag,'button','',
 'ps8row'+(x.unread?' ps8new':'')
 );

 b.type='button';
 b.onclick=()=>dmOpen(x.other);

 const face=add8(
 b,'span',Array.from(name)[0],'ps8face'
 );

 if(!blocked)photo8(x.other,face);

 const mid=add8(b,'span','');
 add8(mid,'b',name);

 add8(mid,'i',
 blocked?'บล็อกแล้ว':
 m?(m.mine?'คุณ: ':'')+m.body:
 x.invitation?'ขอเป็นเพื่อน':
 'คำขอแชต'
 );

 const dt=new Date(
 m?.sent||x.changed
 );

 const time=add8(b,'strong',
 dt.toDateString()===new Date().toDateString()
 ?dt.toLocaleTimeString('th-TH',{
 hour:'2-digit',
 minute:'2-digit'
 })
 :dt.toLocaleDateString('th-TH',{
 day:'numeric',
 month:'short'
 })
 );

 if(x.unread>0){
 add8(time,'em',
 x.unread>99?'99+':String(x.unread)
 );
 }
 }

 box.replaceChildren(frag);

 }catch{
 if(live()&&!box.childElementCount){
 prev8='';
 const retry=add8(
 box,'button','โหลดไม่สำเร็จ · ลองอีกครั้ง'
 );
 retry.type='button';
 retry.onclick=update8;
 }
 }finally{
 busy8=false;
 }
 }

 await update8();

 if(live()){
 const timer8=setInterval(()=>{
 if(!live())clearInterval(timer8);
 else update8();
 },5000);

 dmPoll=timer8;
 }

 return;
}
// End PadShop Inbox v8
 dmNode(root,'h3','✉ กล่องข้อความ');

 dmNode(root,'small',
 'เพื่อนและข้อความส่วนตัว');

 const list=dmNode(root,'div','');

 list.textContent='กำลังโหลด…';

 async function load(){

 if(!live()||document.hidden)return;

 try{

 const rows=await dmAPI('inbox');

 if(!live())return;

 list.replaceChildren();

 let total=0;

 if(!rows.length){
 dmNode(list,'p','ยังไม่มีข้อความ');
 dmNode(list,'small',
 'เริ่มสนทนาได้จากปุ่มซองจดหมายใต้ปุ่มแชร์');
 }

 rows.forEach(x=>{

 total+=Number(x.unread||0);

 const b=dmBtn(
 list,
 x.name||'สมาชิกปัดช้อป',
 ()=>dmOpen(x.other),
 'dmRow'
 );

 let info='';

 if(x.blocked){
 info='🚫 บล็อกแล้ว';
 }else if(x.invitation){
 info='👥 ขอเป็นเพื่อน';
 }else if(x.request){
 info='💌 ขออนุญาตแชท';
 }else if(x.friends){
 info='เพื่อน';
 }

 if(x.unread>0){
 info+=' 🔴 '+x.unread+' ข้อความใหม่';
 }

 if(info)dmNode(b,'small',info);

 });

 dmCounts(total);

 }catch{

 if(live()){
 list.textContent='โหลดข้อความไม่ได้';
 }

 }

 }

 await load();

 if(live()){
 dmPoll=setInterval(()=>{
 if(!live()){
 clearInterval(dmPoll);
 return;
 }
 load();
 },15000);
 }

}

// End Chat Inbox
  // PadShop Chat Room

function dmRoom(root,peer,uid,live){

 dmBtn(root,'‹',()=>dmOpen());

 const title=dmNode(root,'h3','💌 แชท');

 const note=dmNode(
 root,'small','กำลังโหลด…'
 );

 const actions=dmNode(root,'div','');
const back=root.firstElementChild;
back.setAttribute('aria-label','ย้อนกลับ');

const bar=document.createElement('div');
bar.style.cssText=`
display:flex;
align-items:center;
gap:6px;
padding-right:48px;
min-height:48px;
`;

root.prepend(bar);
bar.append(back,title);

title.style.cssText=`
flex:1;
min-width:0;
white-space:nowrap;
overflow:hidden;
text-overflow:ellipsis;
`;

const more=dmBtn(bar,'⋮',()=>{
 actions.hidden=!actions.hidden;
 more.setAttribute('aria-expanded',
 String(!actions.hidden));
});

more.style.cssText=`
font-size:24px;
color:#743bc9;
background:transparent;
padding:4px 12px;
`;

more.setAttribute('aria-label','ตัวเลือกแชท');

function tidy(){
 const friend=
 note.textContent==='✓ เป็นเพื่อนกันแล้ว';

 note.hidden=friend;

 actions.hidden=friend &&
 [...actions.children].every(b=>
 ['ลบเพื่อน','บล็อก','รายงาน']
 .includes(b.textContent.trim()));

 more.hidden=!actions.childElementCount;

 more.setAttribute('aria-expanded',
 String(!actions.hidden));
}

new MutationObserver(tidy)
.observe(actions,{childList:true});

new MutationObserver(tidy)
.observe(note,{childList:true});
// PadShop Chat V11 (V12: เพิ่มส่งรูป ดูได้ที่ psChat* และ V12 camera)
{
 const face=document.createElement('div');

 face.style.cssText=`
 width:38px;
 height:38px;
 flex:0 0 38px;
 border-radius:50%;
 overflow:hidden;
 background:#eee5ff;
 color:#743bc9;
 display:grid;
 place-items:center;
 font-size:18px;
 font-weight:bold;
 `;

 bar.insertBefore(face,title);

 const css=document.createElement('style');

 css.textContent=`
 #popup #dmPanel>small[hidden]{
 display:none!important;
 }
 #popup #dmPanel .psChatTitle{
 font-size:16px!important;
 margin:0!important;
 }
 `;

 root.append(css);

 let loaded=false;

 function updateFace(){
 if(!loaded){
 face.textContent=
 Array.from(title.textContent.trim())[0]||'👤';
 }
 }

 new MutationObserver(updateFace)
 .observe(title,{
 childList:true,
 characterData:true,
 subtree:true
 });

 updateFace();

 async function loadAvatar(){
 try{
 const result=await client.storage
 .from('avatars')
 .createSignedUrl(
 peer+'/avatar.jpg',300
 );

 if(!live()||!result.data?.signedUrl)return;

 const img=new Image();
 img.alt='';
 img.style.cssText=`
 width:38px!important;
 height:38px!important;
 border-radius:50%;
 object-fit:cover;
 position:static!important;
 `;

 img.onload=()=>{
 if(!live())return;
 loaded=true;
 face.replaceChildren(img);
 };

 img.src=result.data.signedUrl;
 }catch{}
 }

 loadAvatar();
}
// End PadShop Chat V11
tidy();
 const log=dmNode(root,'div','','log');

 const form=dmNode(root,'form','');

 const input=dmNode(form,'input','');

 input.placeholder='พิมพ์ข้อความ…';
 input.maxLength=1000;
 input.autocomplete='off';

 const send=dmNode(
 form,'button','ส่ง','gold'
 );

 send.type='submit';

 form.style.display='none';
// PadShop Messenger Theme
{
form.classList.add('psChatComposer');
log.classList.add('psChatMessages');
title.classList.add('psChatTitle');

if(!document.getElementById('psMessengerTheme')){

const theme=document.createElement('style');
theme.id='psMessengerTheme';

theme.textContent=`

/* พื้นหลังห้องสนทนา */
#popup #dmPanel:has(.psChatComposer){
background:#f8f7fc!important;
color:#202124!important;
}

/* ชื่อคู่สนทนา */
#popup #dmPanel .psChatTitle{
color:#231d30!important;
font-size:19px!important;
font-weight:700!important;
margin:8px 0!important;
}

/* พื้นที่ข้อความ */
#popup #dmPanel .psChatMessages{
background:linear-gradient(
180deg,#f8f7fc,#eeeaf6
)!important;
border:none!important;
border-radius:16px!important;
padding:12px!important;
overflow-y:auto!important;
overflow-wrap:anywhere;
min-height:0;
flex:1;
}

/* ข้อความของเรา */
#popup #dmPanel .psChatMessages .mine{
background:linear-gradient(
135deg,#8050df,#6534c5
)!important;
color:white!important;
border-radius:22px 22px 5px 22px!important;
padding:10px 15px!important;
max-width:80%!important;
width:fit-content;
margin:5px 0 5px auto!important;
font-size:16px!important;
line-height:1.5;
overflow-wrap:anywhere;
}

/* เวลาใต้ข้อความ */
#popup #dmPanel .mine small{
color:#f1eaff!important;
font-size:11px!important;
}

/* แถบพิมพ์ข้อความ */
#popup #dmPanel form.psChatComposer{
background:white!important;
padding:9px 6px!important;
border-top:1px solid #ece8f2!important;
gap:6px!important;
align-items:center!important;
}

/* ช่องพิมพ์ข้อความ */
#popup #dmPanel .psChatComposer input{
background:#f0edf4!important;
color:#242127!important;
border:none!important;
border-radius:28px!important;
padding:12px 14px!important;
font-size:16px!important;
min-width:0!important;
flex:1!important;
}

#popup #dmPanel .psChatComposer input::placeholder{
color:#77717f!important;
}

/* ปุ่มส่งข้อความ */
#popup #dmPanel .psChatComposer button{
background:transparent!important;
color:#713ac9!important;
border:none!important;
box-shadow:none!important;
padding:5px!important;
min-width:40px!important;
min-height:44px!important;
font-size:23px!important;
cursor:pointer;
}

#popup #dmPanel .psChatComposer button:disabled{
opacity:.45;
}

#popup #dmPanel form.psChatComposer{
 flex-wrap:wrap!important;gap:2px!important;flex-shrink:0!important;
 box-sizing:border-box!important;max-width:100%!important;
}
#popup #dmPanel .psChatComposer button{
 margin:0!important;flex:0 0 clamp(35px,10.5vw,46px)!important;min-width:0!important;
 padding:0!important;font-size:clamp(18px,5.5vw,23px)!important;
}
#popup #dmPanel .psChatComposer>input{padding:10px 8px!important;width:0!important;}
#popup #dmPanel .psDraft16{flex:0 0 100%;min-width:0;max-width:100%;background:#f6f2ff;border-radius:14px}
#popup #dmPanel .psDraft16[hidden]{display:none!important}
#popup #dmPanel .psStrip16{display:flex;gap:8px;overflow-x:auto;padding:6px;align-items:center}
#popup #dmPanel .psTile16{flex:0 0 74px;position:relative}
#popup #dmPanel .psTile16 img{display:block;position:static!important;width:74px!important;height:74px!important;object-fit:contain;border-radius:10px;background:#e7e1f4}
#popup #dmPanel .psChatComposer .psTile16 button{position:absolute!important;right:0;top:0;width:30px!important;height:30px!important;min-height:30px!important;background:#241635dd!important;color:white!important;font-size:16px!important;border-radius:50%!important}
#popup #dmPanel .psStatus16{font-size:13px;color:#582c95;padding:0 9px 6px}
#popup #dmPanel .psTray15{flex:0 0 100%;order:-1;min-width:0;background:#faf8ff;border-radius:16px;overflow:hidden}
#popup #dmPanel .psTray15[hidden]{display:none!important}
#popup #dmPanel .psTabs15{display:flex;align-items:center;justify-content:space-around}
#popup #dmPanel .psChatComposer .psTray15 button{flex:auto!important;min-width:0!important;min-height:40px!important;line-height:1.3!important;margin:0!important}
#popup #dmPanel .psChatComposer .psTabs15 button{font-size:13px!important}
#popup #dmPanel .psChatComposer .psTabs15 button[aria-pressed=true]{background:#7038c5!important;color:white!important;border-radius:15px!important}
#popup #dmPanel .psGrid15{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:3px;padding:5px;max-height:min(25dvh,170px);overflow-y:auto;overscroll-behavior:contain}
#popup #dmPanel .psGrid15.psWide15{grid-template-columns:repeat(2,minmax(0,1fr))}
#popup #dmPanel .psChatComposer .psWide15 button{background:white!important;border-radius:12px!important;font-size:15px!important}
#popup #dmPanel .psChatMessages .bubble.psSticker15{background:transparent!important;color:#5d289d!important;text-align:center;padding:4px!important;font-weight:bold}
#popup #dmPanel .psSticker15>div{font-size:48px;line-height:1.3}
`;

document.head.append(theme);
}

input.placeholder='ข้อความ';
send.textContent='➤';
send.setAttribute('aria-label','ส่งข้อความ');

}
// PadShop Chat V15
const packs=[
 ['สติกเกอร์','👋 สวัสดีค่ะ','🙏 ขอบคุณค่ะ','🐌 สู้ ๆ นะ','🥰 คิดถึง','👍 ได้เลย','🤣 ฮ่า ๆ','🧡 รักนะ','😴 ฝันดี','🙇 ขอโทษนะ','🎉 ยินดีด้วย','🛍️ สนใจค่ะ','📦 ส่งแล้วค่ะ'],
 ['ดาวและหัวใจ',...'⭐ 🌟 ✨ 💫 🌠 🌙 ☀️ 🔥 🎉 🎁 🏆 👑 ❤️ 🧡 💛 💚 💙 💜 🩷 🤍 💖 💕 💝 💯'.split(' ')],
 ['อีโมจิ',...'😊 😍 🥰 😘 😁 😂 🤣 😅 😉 😎 🤗 😇 🥹 😭 😮 😴 🤔 😡 🙏 👍 👏 🤝 🐌 🐶 🐱 🐣 🦋 🌻 🌷 🍊 ☕ 🎶'.split(' ')]
];
const tray=dmNode(form,'div','','psTray15');
form.prepend(tray);
tray.hidden=true;
const bar15=dmNode(tray,'div','','psTabs15');
const grid15=dmNode(tray,'div','','psGrid15');
function key15(parent,label,fn){
 const key=dmNode(parent,'button',label);
 key.type='button';
 key.onclick=fn;
 return key;
}
let page15=-1;
function hide15(){
 tray.hidden=true;
 page15=-1;
 smile.setAttribute('aria-expanded','false');
 star.setAttribute('aria-expanded','false');
}
function show15(i){
 if(!live()||busy)return;
 page15=i;
 tray.hidden=false;
 smile.setAttribute('aria-expanded',String(i!==1));
 star.setAttribute('aria-expanded',String(i===1));
 tabs15.forEach((t,j)=>t.setAttribute('aria-pressed',String(i===j)));
 grid15.replaceChildren();
 grid15.classList.toggle('psWide15',i===0);
 for(const item of packs[i].slice(1)){
  key15(grid15,item,()=>{
   if(!live()||busy)return;
   const start=input.selectionStart,end=input.selectionEnd;
   if(input.value.length-end+start+item.length>input.maxLength)return;
   input.setRangeText(item,start,end,'end');
   input.dispatchEvent(new Event('input',{bubbles:true}));
   if(i===0)hide15();
  });
 }
 grid15.scrollTop=0;
}
const tabs15=packs.map((p,i)=>key15(bar15,p[0],()=>show15(i)));
key15(bar15,'✕',hide15).setAttribute('aria-label','ปิดตัวเลือก');
const smile=key15(form,'😊',()=>page15===0||page15===2?hide15():show15(0));
const star=key15(form,'⭐',()=>page15===1?hide15():show15(1));
smile.setAttribute('aria-label','เลือกสติกเกอร์และอีโมจิ');
star.setAttribute('aria-label','เลือกดาวและหัวใจ');
input.addEventListener('focus',hide15);
input.addEventListener('click',hide15);
form.addEventListener('keydown',e=>{if(e.key==='Escape'&&!tray.hidden){e.preventDefault();hide15();}});
hide15();
// End PadShop Messenger Theme
 let busy=false;
 let previous='';
 let version=0;
 let seen='';

 async function act(op,txt=''){

 if(!live()||busy)return;

 busy=true;
 send.disabled=true;
 ++version;

 try{

 await dmAPI(op,peer,txt);

 if(!live())return;

 if(op==='send'){input.value='';hide15();}

 if(op==='report'){
 alert('บันทึกรายงานแล้ว');
 return;
 }

 if(op==='block'||op==='remove'){
 return dmOpen();
 }

 previous='';
 await refresh();

 }catch{

 if(live()){
 note.textContent='ทำรายการไม่สำเร็จ กรุณาลองใหม่';
 }

 }finally{
 busy=false;
 send.disabled=false;
 }

 }

 // PadShop Chat V16
 {
 const queue=[], limit=10;
 let preparing=false, progress='';
 const panel=dmNode(form,'div','','psDraft16');
 form.prepend(panel);
 const strip=dmNode(panel,'div','','psStrip16');
 const status=dmNode(panel,'div','','psStatus16');
 status.setAttribute('role','status');
 const album=key15(form,'🖼️',()=>openPicker(false));
 const camera=key15(form,'📷',()=>openPicker(true));
 album.setAttribute('aria-label','เลือกรูปได้สูงสุด 10 รูป');
 camera.setAttribute('aria-label','ถ่ายรูป');
 form.append(send);
 function paint(){
  panel.hidden=!queue.length&&!preparing&&!progress;
  strip.replaceChildren();
  queue.forEach((item,i)=>{
   const tile=dmNode(strip,'div','','psTile16');
   const img=dmNode(tile,'img','');
   img.src=item.src;
   img.alt='รูปที่ '+(i+1);
   const remove=key15(tile,'✕',()=>{
    if(busy||preparing)return;
    const j=queue.indexOf(item);
    if(j>=0)queue.splice(j,1);
    paint();
   });
   remove.setAttribute('aria-label','เอารูปที่ '+(i+1)+' ออก');
   remove.disabled=busy||preparing;
  });
  status.textContent=progress||(queue.length+' / '+limit+' รูป · พิมพ์ข้อความเพิ่มได้');
  send.setAttribute('aria-label',queue.length?'ส่งรูปและข้อความ':'ส่งข้อความ');
  album.disabled=camera.disabled=busy||preparing;
 }
 function pick(capture){
  const p=document.createElement('input');
  p.type='file';
  p.accept=capture?'image/*':'image/jpeg,image/png,image/webp';
  if(capture)p.setAttribute('capture','environment');
  else p.multiple=true;
  p.style.setProperty('display','none','important');
  root.append(p);
  p.onchange=async()=>{
   const files=Array.from(p.files||[]);
   p.value='';
   if(!files.length||busy||preparing||!live())return;
   if(files.length+queue.length>limit){
    alert('เลือกได้อีก '+(limit-queue.length)+' รูป กรุณาเลือกใหม่');
    return;
   }
   preparing=true;
   send.disabled=true;
   const failed=[];
   try{
    for(const [i,file] of files.entries()){
     progress='เตรียมรูป '+(i+1)+' / '+files.length;
     paint();
     try{
      const blob=await psChatPrepareImage(file);
      if(!live())return;
      const src=await new Promise((resolve,reject)=>{
       const r=new FileReader();
       r.onload=()=>resolve(r.result);
       r.onerror=()=>reject(r.error);
       r.readAsDataURL(blob);
      });
      if(!live())return;
      queue.push({blob,src});
     }catch(e){failed.push((i+1)+'. '+psChatImageError(e));}
    }
   }finally{
    preparing=false;
    progress='';
    send.disabled=busy;
    paint();
    strip.scrollLeft=strip.scrollWidth;
   }
   if(live()&&failed.length)alert('รูปที่เพิ่มไม่ได้\n'+failed.join('\n'));
  };
  return p;
 }
 const library=pick(false), lens=pick(true);
 function openPicker(capture){
  if(!live()||busy||preparing)return;
  if(queue.length>=limit)return alert('ครบ 10 รูปแล้ว แตะ ✕ เพื่อเอารูปออก');
  hide15();
  (capture?lens:library).click();
 }
 paint();
 send.type='button';
 form.onsubmit=e=>{
  e.preventDefault();
  if(!queue.length&&!preparing&&!busy&&input.value.trim())act('send',input.value.trim());
 };
 send.onclick=async()=>{
  if(!live()||busy||preparing||form.style.display==='none')return;
  hide15();
  const text=input.value.trim();
  if(!queue.length){
   if(text)await act('send',text);
   return;
  }
  busy=true;
  ++version;
  const total=queue.length;
  let phase='upload';
  send.disabled=input.disabled=smile.disabled=star.disabled=true;
  const active=()=>live()&&form.style.display!=='none';
  try{
   while(queue.length){
    if(!active())return;
    const item=queue[0];
    progress='ส่งรูป '+(total-queue.length+1)+' / '+total;
    paint();
    phase='upload';
    if(!item.path){
     const path=psChatImagePath(uid,peer);
     const storage=client.storage.from('chat-images');
     const up=await storage.upload(path,item.blob,{contentType:'image/jpeg',upsert:false});
     if(up.error)throw up.error;
     if(!active()){await storage.remove([path]);return;}
     item.path=path;
    }
    phase='image';
    if(item.uncertain){
     const d=await dmAPI('view',peer);
     if(!active())return;
     if((d.messages||[]).some(m=>m.img===item.path)){queue.shift();continue;}
     if(!confirm('ยังยืนยันรูปนี้ไม่ได้ อาจส่งซ้ำได้ ต้องการลองอีกครั้งไหม?'))return;
    }
    item.uncertain=true;
    await dmAPI('send_image',peer,item.path);
    queue.shift();
   }
   if(text&&active()){
    phase='text';
    progress='กำลังส่งข้อความ…';
    paint();
    await dmAPI('send',peer,text);
    input.value='';
   }
  }catch(e){
   if(live())alert(phase==='text'
    ?'ส่งรูปแล้ว แต่ยังยืนยันข้อความไม่ได้ เก็บข้อความไว้ให้แล้ว ตรวจแชทก่อนส่งซ้ำ'
    :'ยืนยันแล้ว '+(total-queue.length)+' / '+total+' รูป เก็บส่วนที่เหลือไว้ในช่องพิมพ์แล้ว ตรวจแชทก่อนลองอีกครั้ง');
  }finally{
   busy=false;
   progress='';
   send.disabled=input.disabled=smile.disabled=star.disabled=false;
   paint();
   if(live()){previous='';await refresh();}
  }
 };
 }
 // End PadShop Chat V16
 async function refresh(){

 if(!live()||document.hidden)return;

 const current=++version;

 try{

 const d=await dmAPI('view',peer);

 if(!live()||current!==version)return;

 const state=JSON.stringify(d);

 if(state!==previous){

 previous=state;

 title.textContent=d.name||'สมาชิกปัดช้อป';

 note.textContent='';

 actions.replaceChildren();

 log.replaceChildren();

 form.style.display=d.can?'flex':'none';

 if(typeof dmActions==='function'){
 dmActions(actions,d,uid,act,note);
 }

 if(d.blocked){

 note.textContent='การสนทนาถูกระงับ';
 form.style.display='none';
 return;

 }

 const rows=d.messages||[];

 if(!rows.length&&d.can){
 dmNode(log,'small','เริ่มส่งข้อความได้เลย');
 }

 rows.forEach(m=>{

 const b=dmNode(
 log,
 'div',
 m.img?'':m.body,
 m.mine?'bubble mine':'bubble'
 );

 if(m.img)psChatShowImage(b,m.img,live,log);
 else if(packs[0].slice(1).includes(m.body)){
  b.classList.add('psSticker15');
  const cut=m.body.indexOf(' ');
  b.replaceChildren();
  dmNode(b,'div',m.body.slice(0,cut));
  dmNode(b,'span',m.body.slice(cut+1));
 }

 });

 log.scrollTop=log.scrollHeight;

 }

 const rows=d.messages||[];
 const last=rows[rows.length-1];

 if(last&&last.key!==seen&&live()){

 await dmAPI('seen',peer,last.key);

 seen=last.key;
 }

 }catch{

 if(live()&&current===version){
 previous='';
 note.textContent='โหลดแชทไม่ได้ กำลังลองใหม่';
 }

 }

 }

 refresh();

 const timer=setInterval(()=>{

 if(!live()){
 clearInterval(timer);
 return;
 }

 if(!busy)refresh();

 },6000);

 dmPoll=timer;

}

// End Chat Room
  // PadShop Chat Actions

function dmActions(box,d,uid,act,note){

 function add(text,op,gold=false){

 dmBtn(box,text,()=>{

 if(op==='block' &&
 !confirm('ต้องการบล็อกผู้ใช้นี้หรือไม่'))return;

 if(op==='remove' &&
 !confirm('ต้องการลบเพื่อนหรือไม่'))return;

 if(op==='report' &&
 !confirm('ต้องการรายงานผู้ใช้นี้หรือไม่'))return;

 act(op);

 },gold?'gold':'');

 }

 if(d.blocked){

 if(d.mine){
 add('ปลดบล็อก','unblock',true);
 add('รายงาน','report');
 }

 return;
 }

 if(d.friends){

 note.textContent='✓ เป็นเพื่อนกันแล้ว';
 add('ลบเพื่อน','remove');

 }else if(d.fr===uid){

 add('ยกเลิกคำขอเป็นเพื่อน','decline');

 }else if(d.fr){

 add('รับเพื่อน','accept',true);
 add('ปฏิเสธ','decline');

 }else{

 add('เพิ่มเพื่อน','friend',true);

 }

 if(d.req&&d.req!==uid){

 add('อนุญาตให้แชท','allow',true);
 add('ปฏิเสธแชท','deny');

 }else if(!d.can){

 if(d.req===uid){

 note.textContent='รออนุญาตให้ส่งข้อความ';
 add('ยกเลิกคำขอแชท','deny');

 }else{

 add('ขออนุญาตแชท','ask',true);

 }

 }else if(d.shop&&!d.friends){

 note.textContent='สามารถสอบถามร้านค้าได้';

 }

 add('บล็อก','block');
 add('รายงาน','report');

}

// PadShop Unread Messages

let dmLastUser=null;
let dmChecking=false;

async function dmCheckUnread(){

 if(!client||document.hidden)return;

 const uid=member;

 if(dmLastUser!==uid){

 dmLastUser=uid;
 dmCounts(0);

 }

 if(!uid||dmChecking)return;

 dmChecking=true;

 try{

 const rows=await dmAPI('inbox');

 if(uid!==member)return;

 const total=rows.reduce(
 (sum,x)=>sum+Number(x.unread||0),0
 );

 dmCounts(total);

 }catch{

 console.warn('PadShop chat unavailable');

 }finally{

 dmChecking=false;

 }

}

queueMicrotask(()=>{

 const popup=document.getElementById('popup');

 if(popup){

 popup.addEventListener('close',()=>{

 clearInterval(dmPoll);
 dmCheckUnread();

 });

 }

 document.addEventListener(
 'visibilitychange',()=>{

 if(!document.hidden){

 dmMount();
 dmCheckUnread();

 }

 });

 setTimeout(dmCheckUnread,4000);

 setInterval(()=>{

 if(!document.hidden){

 dmMount();
 dmCheckUnread();

 }

 },60000);

});

// End PadShop Chat System
  // PadShop Clean Feed UI
{
const style=document.createElement('style');

style.textContent=`

/* ปุ่มเสียง */
#feed .padClip .sound{
 position:absolute!important;
 top:auto!important;
 bottom:12px!important;
 right:9px!important;
 width:44px!important;
 height:44px!important;
 padding:0!important;
 border:0!important;
 border-radius:50%!important;
 background:rgba(0,0,0,.25)!important;
 display:grid!important;
 place-items:center!important;
 font-size:0!important;
 z-index:4!important;
}

#feed .padClip .sound::before{
 content:"";
 width:21px;
 height:21px;
 background:center/contain no-repeat
 var(--psSpeaker);
}

/* ปุ่มกลางจอ */
#feed .padClip .tap span{
 background:rgba(0,0,0,.38)!important;
 border-radius:30px!important;
 font-size:14px!important;
 padding:9px 16px!important;
}

#feed .padClip .tap span[hidden],
#feed .padClip .tap span:empty,
#feed .padClip.psPlaying .tap span,
#feed .padClip .tap span.psLoading{
 display:none!important;
}

/* แถบด้านขวา */
#feed .padClip > div.psCleanRail:has(>button){
 position:absolute!important;
 top:auto!important;
 right:7px!important;
 bottom:64px!important;
 transform:none!important;
 display:flex!important;
 flex-direction:column!important;
 align-items:center!important;
 justify-content:center!important;
 gap:clamp(7px,1.6dvh,14px)!important;
 width:48px!important;
 background:transparent!important;
 box-shadow:none!important;
 z-index:3!important;
}

#feed .padClip > div.psCleanRail > button{
 width:48px!important;
 height:50px!important;
 min-width:48px!important;
 min-height:50px!important;
 background:transparent!important;
 box-shadow:none!important;
 border:0!important;
 padding:0!important;
 margin:0!important;
 color:white!important;
 text-align:center!important;
 font-size:13px!important;
 line-height:1.2!important;
 text-shadow:0 1px 4px #0009;
}

#feed .padClip .psCleanRail
> button:nth-child(-n+2)::first-line{
 font-size:25px!important;
}

/* รูปโปรไฟล์ */
#feed .padClip .psCleanRail .psFace{
 position:relative!important;
 inset:auto!important;
 transform:none!important;
 order:-1!important;
 display:grid!important;
 place-items:center!important;
 margin:0!important;
 padding:0!important;
}

/* ปุ่มแชร์ */
#feed .padClip .psCleanRail
> button:nth-child(3) small{
 display:none!important;
}

#feed .padClip .psCleanRail
> button:nth-child(3) svg{
 width:26px!important;
 height:26px!important;
 display:block!important;
 margin:auto!important;
}

/* ข้อมูลใต้คลิป */
#feed .padClip .details{
 display:grid!important;
 grid-template-columns:minmax(0,1fr) auto;
 align-items:center;
 gap:4px 7px;
 position:absolute!important;
 bottom:0!important;
 left:0!important;
 width:100%!important;
 box-sizing:border-box!important;
 padding:85px 65px 15px 15px!important;
 background:linear-gradient(
  to bottom,
  transparent,
  rgba(0,0,0,.36) 40%,
  rgba(0,0,0,.80) 100%
 )!important;
 color:white!important;
 text-shadow:0 1px 3px #0008!important;
}

/* ชื่อร้าน */
#feed .padClip .details strong{
 grid-column:1;
 grid-row:1;
 min-width:0;
 overflow:hidden;
 font-size:13px!important;
}

#feed .padClip .details .psAuthor{
 display:block!important;
 width:100%!important;
 max-width:100%!important;
 background:none!important;
 border:0!important;
 padding:4px 0!important;
 margin:0!important;
 color:rgba(255,255,255,.9)!important;
 font-size:13px!important;
 font-weight:600!important;
 text-align:left!important;
 white-space:nowrap!important;
 overflow:hidden!important;
 text-overflow:ellipsis!important;
}

/* วันที่ */
#feed .padClip .details > small{
 grid-column:2;
 grid-row:1;
 font-size:11px!important;
 color:rgba(255,255,255,.72)!important;
 margin:0!important;
 white-space:nowrap!important;
}

/* คำบรรยาย */
#feed .padClip .details .desc{
 grid-column:1 / 3;
 grid-row:2;
 font-size:14px!important;
 font-weight:400!important;
 line-height:1.5!important;
 margin:0!important;
 min-width:0;
 color:white!important;
 overflow-wrap:anywhere;
}

#feed .padClip .desc:not(.expanded){
 display:-webkit-box!important;
 -webkit-line-clamp:2!important;
 -webkit-box-orient:vertical!important;
 overflow:hidden!important;
}

#feed .padClip .desc.expanded{
 display:block!important;
 max-height:26dvh!important;
 overflow:auto!important;
}

/* อ่านต่อ */
#feed .padClip .details .more{
 grid-column:1 / 3;
 grid-row:3;
 justify-self:start;
 background:transparent!important;
 padding:3px 0!important;
 color:white!important;
 font-size:13px!important;
 font-weight:600!important;
}

/* ป้ายสินค้า */
#feed .padClip .details .psCleanProduct{
 grid-column:1 / 3;
 grid-row:4;
 display:flex!important;
 align-items:center!important;
 gap:7px!important;
 width:100%!important;
 max-width:100%!important;
 min-width:0!important;
 min-height:42px!important;
 box-sizing:border-box!important;
 padding:4px 5px 4px 10px!important;
 margin:5px 0 0!important;
 border:1px solid #ffffff35!important;
 border-radius:13px!important;
 background:rgba(24,24,24,.66)!important;
 color:white!important;
 font-size:13px!important;
 text-align:left!important;
 overflow:hidden!important;
 pointer-events:auto!important;
}

#feed .psCleanProduct > *{
 pointer-events:none;
}

#feed .psCleanProduct .psName{
 flex:1;
 min-width:0;
 overflow:hidden;
 white-space:nowrap;
 text-overflow:ellipsis;
 font-size:13px;
}

#feed .psCleanProduct .psPrice{
 color:white;
 font-size:14px;
 font-weight:700;
 white-space:nowrap;
}

#feed .psCleanProduct .psBuy{
 background:#f45132;
 color:#fff;
 font-size:13px;
 font-weight:600;
 padding:7px 12px;
 border-radius:9px;
 white-space:nowrap;
}

#feed .psCleanProduct .psDraft{
 font-size:11px;
 color:#ffcf99;
 white-space:nowrap;
}

#feed .padClip .details .psCleanProduct[hidden],
#feed .padClip .details .psCleanProduct.psPrivate,
#feed .padClip .details .more[hidden]{
 display:none!important;
}

@media(max-height:520px){
 #feed .padClip .details{
  padding-top:35px!important;
  gap:2px 6px;
 }
 #feed .padClip > div.psCleanRail{
  gap:3px!important;
 }
}

`;

const makeIcon=d=>
 'url("data:image/svg+xml,'+
 encodeURIComponent(
 '<svg xmlns="http://www.w3.org/2000/svg" '+
 'viewBox="0 0 24 24" fill="none" '+
 'stroke="white" stroke-width="2" '+
 'stroke-linecap="round" '+
 'stroke-linejoin="round">'+
 '<path d="'+d+'"/></svg>'
 )+'")';

function cleanClip(card){

 if(card.dataset.psClean)return;

 const v=card.querySelector('video');
 const sound=card.querySelector('.sound');
 const tip=card.querySelector('.tap span');
 const details=card.querySelector('.details');

 if(!v||!sound||!details)return;

 card.dataset.psClean='1';

 function updateSound(){

  const path=v.muted?
   'M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5l-5 5':
   'M3 9h4l5-4v14l-5-4H3z M16 9q3 3 0 6m3-9q6 6 0 12';

  sound.style.setProperty(
   '--psSpeaker',
   makeIcon(path)
  );

  sound.setAttribute(
   'aria-label',
   v.muted?'เปิดเสียง':'ปิดเสียง'
  );

 }

 function updatePlay(){

  card.classList.toggle(
   'psPlaying',
   !v.paused&&!v.ended&&!v.error
  );

  if(tip){
   tip.classList.toggle(
    'psLoading',
    tip.textContent.includes('กำลังโหลด')
   );
  }

 }

 v.addEventListener(
  'volumechange',updateSound
 );

 for(const event of [
  'play','playing','pause',
  'ended','error'
 ]){
  v.addEventListener(event,updatePlay);
 }

 if(tip){
  new MutationObserver(updatePlay)
   .observe(tip,{
    childList:true,
    characterData:true,
    subtree:true
   });
 }

 updateSound();
 updatePlay();

 const rail=card.querySelector(
  ':scope > div:has(>button:nth-of-type(3))'
 );

 if(rail){
  rail.classList.add('psCleanRail');

  const share=rail.querySelector(
   'button:nth-of-type(3)'
  );

  if(share){
   share.setAttribute(
    'aria-label','แชร์คลิป'
   );
  }
 }

 const pin=details.querySelector(
  ':scope > button:first-child:not(.more)'
 );

 if(!pin)return;

 pin.classList.add('psCleanProduct');

 function drawProduct(){

  const raw=pin.textContent
   .trim()
   .replace(/^🛒\s*/,'');

  const draft=raw.startsWith('ร่าง · ');

  const own=!!member&&
   card.dataset.creator===member;

  pin.classList.toggle(
   'psPrivate',draft&&!own
  );

  const match=raw.match(
   /^([\s\S]+)\s·\s฿([\d.,]+)(\s·\sหมด)?$/
  );

  if(!match)return;

  observer.disconnect();

  pin.replaceChildren();

  function part(cls,text){
   const x=document.createElement('span');
   x.className=cls;
   x.textContent=text;
   pin.append(x);
  }

  if(draft&&own){
   part('psDraft','ร่าง');
  }

  part(
   'psName',
   match[1].replace(/^ร่าง · /,'')
  );

  part('psPrice','฿'+match[2]);

  part(
   'psBuy',
   match[3]?'หมด':
   draft&&own?'จัดการ':'ซื้อ'
  );

  observer.observe(pin,{
   childList:true
  });

 }

 const observer=new MutationObserver(
  drawProduct
 );

 observer.observe(pin,{
  childList:true
 });

 drawProduct();

}

queueMicrotask(()=>{

 document.head.append(style);

 const feed=document.getElementById('feed');

 if(!feed)return;

 function updateFeed(){
  feed.querySelectorAll('.padClip')
   .forEach(cleanClip);
 }

 new MutationObserver(updateFeed)
  .observe(feed,{
   childList:true
  });

 updateFeed();

});

}
// End PadShop Clean Feed UI
  // PadShop Cart
function cartNode(parent,tag,label,action){
 const n=document.createElement(tag);
 n.textContent=label;
 if(action){
  n.type='button';
  n.style.cssText='margin:4px 4px 6px 0;padding:10px 13px;min-width:44px';
  n.onclick=action;
 }
 parent.append(n);
 return n;
}

function cartOffer(box,p,own){
 const uid=member;

 const note=cartNode(
  box,'p',
  own?'ทดลองในบัญชีเจ้าของร้าน':''
 );

 const b=cartNode(
  box,'button',
  '🛒 เพิ่มลงตะกร้า',
  async()=>{
   if(!uid)return loginForm();
   if(member!==uid||b.disabled)return;

   b.disabled=true;
   note.textContent='กำลังเพิ่ม…';

   try{
    unwrap(await client.rpc(
     'ps_cart_add',{
      p_id:p.id,
      p_qty:1
     }
    ));

    if(member===uid&&box.isConnected)
     note.textContent='✅ เพิ่มลงตะกร้าแล้ว';

   }catch{
    note.textContent=
     'ตรวจสอบตะกร้า จำนวนอาจเกินสต็อก';

   }finally{
    b.disabled=false;
   }
  }
 );

 b.disabled=p.stock<1;

 cartNode(
  box,'button',
  'ดูตะกร้า',
  cartOpen
 );
}

async function cartOpen(){
 const uid=member;
 if(!uid)return loginForm();

 show('<section id="psCartBox" style="color:#222;max-height:67dvh;overflow:auto;padding-right:32px;overflow-wrap:anywhere"></section>');

 const box=el('psCartBox');

 const live=()=>
  box.isConnected&&
  dlg.open&&member===uid;

 const add=(...args)=>
  cartNode(box,...args);

 const db=()=>
  client.from('ps_cart_items');

 const money=v=>
  (v/100).toFixed(2)+' บาท';

 let busy=false;

 add('h2','🛒 ตะกร้าของฉัน');

 const note=add(
  'p','กำลังโหลด…'
 );

 async function change(r,qty){
  if(!live()||busy)return;
  busy=true;

  try{
   const q=qty?
    db().update({qty}):
    db().delete();

   unwrap(await q
    .eq('user_id',uid)
    .eq('product_id',r.product_id)
    .eq('qty',r.qty)
    .select('product_id')
    .single()
   );

   if(live())await cartOpen();

  }catch{
   note.textContent=
    'ตรวจสอบจำนวนอีกครั้ง';

   box.scrollTop=0;
   add('button','โหลดใหม่',cartOpen);

  }finally{
   busy=false;
  }
 }

 try{
  const rows=unwrap(
   await db()
   .select('product_id,qty,p:ps_products(name,price,stock,active,s:ps_shops(owner_id,is_open))')
   .eq('user_id',uid)
  );

  if(!live())return;

  note.textContent=rows.length?
   'ยังไม่จองสินค้าและไม่ตัดสต็อก':
   'ตะกร้ายังว่าง';

  let total=0,test=0;

  for(const r of rows){
   const p=r.p;

   const own=
    p?.s?.owner_id===uid;

   const ok=p&&
    p.stock>=r.qty&&
    (own||(p.active&&p.s?.is_open));

   add('hr','');

   add('strong',
    p?.name||'สินค้าไม่พร้อมแสดง'
   );

   if(ok){
    const sum=
     Math.round(Number(p.price)*100)
     *r.qty;

    if(own)test+=sum;
    else total+=sum;

    add('p',
     (own?'ทดลอง · ':'')+
     r.qty+' × '+p.price+
     ' = '+money(sum)
    );

   }else{
    add('p',
     'ไม่พร้อมขายหรือสต็อกไม่พอ'
    );
   }

   add('button','−',
    ()=>change(r,r.qty-1)
   ).disabled=
    r.qty<=1||!p||
    p.stock<r.qty-1;

   add('span',' '+r.qty+' ');

   add('button','+',
    ()=>change(r,r.qty+1)
   ).disabled=
    !ok||r.qty>=Math.min(999,p.stock);

   add('button','ลบ',
    ()=>change(r,0)
   );
  }

  if(test)
   add('h3','ยอดทดลอง '+money(test));

  if(total)
   add('h3','รวม '+money(total));

 }catch{
  note.textContent=
   'โหลดตะกร้าไม่ได้';

  add('button','ลองใหม่',cartOpen);
 }
}

document.addEventListener('click',e=>{
 const b=e.target.closest(
  'button,a,[role="button"],nav > *'
 );

 if(!b||
  b.textContent.replace(
   /[🛒\s\uFE0F]/gu,''
  )!=='ตะกร้า'
 )return;

 e.preventDefault();
 e.stopImmediatePropagation();

 cartOpen();
},true);

// End Cart
  // PadShop Pins
{
 const make=buildClip;

 buildClip=function(row,uid){

  const card=make(row,uid);
  const own=row.user_id===uid;

  const pins=()=>client.from('ps_clip_products');
  const goods=()=>client.from('ps_products');

  const b=document.createElement('button');

  b.type='button';

  b.style.cssText=`
    pointer-events:auto;
    background:#ad370a;
    color:white;
    max-width:100%;
    padding:8px 12px;
    border-radius:14px;
    font-size:14px;
    margin-bottom:6px;
    white-space:nowrap;
    overflow:hidden;
    text-overflow:ellipsis;
  `;

  card.querySelector('.details').prepend(b);

  b.hidden=true;

  const valid=()=>
    card.isConnected&&member===uid;

  const label=p=>
    (p.active?'':'ร่าง · ')+
    p.name+' · ฿'+p.price+
    (p.stock?'':' · หมด');

  let seq=0;

  async function read(){

   const n=++seq;

   const link=unwrap(
     await pins()
     .select('product_id')
     .eq('post_id',row.id)
     .maybeSingle()
   );

   const p=link?unwrap(
     await goods()
     .select('*')
     .eq('id',link.product_id)
     .maybeSingle()
   ):null;

   if(n!==seq||!valid())return;

   b.hidden=!own&&!p;

   b.textContent=p?
     '🛒 '+label(p):
     '🛒 ปักสินค้า';

   return p;
  }

  const start=card.startClip;

  card.startClip=()=>{

   start();

   read().catch(()=>{
    b.hidden=!own;
    b.textContent='โหลดสินค้าใหม่';
   });

  };

  b.onclick=async()=>{

   show(`
    <section id="psPin"
     style="color:#222;
     max-height:65dvh;
     overflow:auto;
     padding-right:32px;
     overflow-wrap:anywhere">
    </section>
   `);

   const box=el('psPin');

   const live=()=>
     valid()&&box.isConnected&&dlg.open;

   function add(tag,t){
    const x=document.createElement(tag);
    x.textContent=t;
    box.append(x);
    return x;
   }

   const status=add('p','กำลังโหลด…');

   let busy=false;

   try{

    const old=await read();

    if(!live())return;

    status.textContent='';

    if(old){

     add('h3',label(old));
     add('p',old.description);
     add('p','คงเหลือ '+old.stock);
cartOffer(box,old,own);
      
    }

    if(!own){

     if(!old)
       status.textContent='สินค้าไม่พร้อมแสดง';

     return;
    }

    async function save(p){

     if(!live()||busy)return;

     busy=true;

     status.textContent='กำลังบันทึก…';

     try{

      let q;

      if(old){

       q=(p?
         pins().update({product_id:p.id}):
         pins().delete()
       )
       .eq('post_id',row.id)
       .eq('product_id',old.id);

      }else{

       q=pins().insert({
         post_id:row.id,
         product_id:p.id
       });

      }

      unwrap(
        await q.select('post_id').single()
      );

      if(live())dlg.close();

      if(valid())await read();

     }catch{

      status.textContent=
       'ยังยืนยันไม่ได้ ปิดแล้วเปิดคลิปอีกครั้ง';

      box.scrollTop=0;

     }finally{
      busy=false;
     }
    }

    if(old)
      add('button','ถอดจากคลิป')
      .onclick=()=>save(null);

    const shop=unwrap(
      await client.from('ps_shops')
      .select('id')
      .eq('owner_id',uid)
      .maybeSingle()
    );

    if(!live())return;

    if(!shop){
      status.textContent='สร้างร้านก่อนนะคะ';
      return;
    }

    add('h3',
      old?'เปลี่ยนสินค้า':'เลือกสินค้าที่จะปัก'
    );

    const items=unwrap(
      await goods()
      .select('*')
      .eq('shop_id',shop.id)
      .order('created_at',{ascending:false})
    );

    if(!items.length)
      status.textContent='เพิ่มสินค้าในร้านก่อน';

    for(const p of items){

     if(p.id===old?.id)continue;

     const x=add('button',label(p));

     x.style.cssText=`
       display:block;
       margin:10px 0;
       white-space:normal;
       max-width:100%;
     `;

     x.onclick=()=>save(p);

    }

   }catch{

    status.textContent=
      'โหลดข้อมูลไม่ได้ ลองเปิดใหม่';

   }
  };

  return card;
 };
}
// End Pins
  // PadShop Channel
{
const original=buildClip;

buildClip=function(row,uid){
  const card=original(row,uid);

  queueMicrotask(async()=>{
    const bar=card.querySelector(
      ':scope > div:has(>button:nth-of-type(3))'
    );

    const author=card.querySelector('.psAuthor');

    if(!bar||!author||
       bar.querySelector('.psFace'))return;

    const share=bar.querySelector(
      'button:nth-of-type(3)'
    );

    share.setAttribute('aria-label','แชร์คลิป');

    share.innerHTML=`
      <svg aria-hidden="true"
        width="29" height="29"
        viewBox="0 0 24 24"
        style="display:block;margin:auto;
        pointer-events:none">
        <path fill="white"
          stroke="#333"
          stroke-width=".6"
          d="M22 10 13 2v5C6 8 2 12 2 21c3-5 6-7 11-7v5Z"/>
      </svg>
      <small style="margin:0;
        font-size:13px;
        pointer-events:none">
        แชร์
      </small>`;

    const face=document.createElement('button');

    face.type='button';
    face.className='psFace';

    face.style.cssText=`
      position:absolute;
      bottom:100%;
      left:50%;
      transform:translateX(-50%);
      margin-bottom:9px;
      pointer-events:auto;
    `;

    face.setAttribute('aria-label','เปิดช่อง');

    face.innerHTML=`
      <span style="
        display:grid;
        place-items:center;
        width:40px;
        height:40px;
        border:2px solid white;
        border-radius:50%;
        background:#fe6749;
        overflow:hidden;
      ">👤</span>`;

    face.onclick=()=>author.click();

    bar.append(face);

    const id=row.user_id;

    if(id!==uid){

      const badge=document.createElement('b');

      badge.style.cssText=`
        pointer-events:auto;
        position:absolute;
        bottom:-5px;
        left:50%;
        transform:translateX(-50%);
        background:#f43;
        color:white;
        border-radius:50%;
        font:700 17px/21px sans-serif;
        width:21px;
      `;

      badge.textContent='…';
      face.append(badge);

      async function check(){
        try{
          const r=unwrap(
            await client.rpc(
              'ps_counts',{target:id}
            ).single()
          );

          if(member!==uid)return;

          badge.textContent=
            r.followed?'✓':'+';

        }catch{
          badge.remove();
        }
      }

      check();

      face.onclick=async e=>{

        if(member!==uid)return;

        if(e.target!==badge||
           badge.textContent!=='+'){

          if(badge.textContent!=='…')
            author.click();

          return;
        }

        badge.textContent='…';

        try{
          const r=await client
            .from('ps_follows')
            .insert({creator:id});

          if(r.error&&r.error.code!=='23505')
            throw r.error;

          badge.textContent='✓';

        }catch{
          badge.textContent='+';
          toast('ติดตามไม่ได้ ลองอีกครั้ง');
        }
      };
    }

    try{
      const r=await client.storage
        .from('ps-shop-art')
        .download(id+'/logo.jpg');

      if(!r.error&&member===uid){

        const img=await picture(r.data);

        img.alt='';

        img.style.cssText=`
          position:static;
          width:100%;
          height:100%;
          object-fit:cover;
        `;
face.firstElementChild.replaceChildren(img);
        
      }

    }catch{}

  });

  return card;
};
}
// End Channel
  // PadShop Social Style
{
  const s=document.createElement('style');
  s.textContent=`

#feed .padClip > div:has(>button:nth-of-type(3)){
  top:auto!important;
  bottom:64px!important;
  right:7px!important;
  transform:none!important;
  background:none!important;
  box-shadow:none!important;
  gap:6px!important;
  z-index:3;
}

#feed .padClip > div:has(>button:nth-of-type(3)) > button{
  background:none!important;
  border:0!important;
  box-shadow:none!important;
  backdrop-filter:none!important;
  min-width:48px!important;
  min-height:46px!important;
  padding:4px!important;
  line-height:1.15!important;
  text-shadow:0 1px 3px #0009;
}

#feed .padClip > div:has(>button:nth-of-type(3)) > button:nth-of-type(-n+2)::first-line,
#feed .padClip > div:has(>button:nth-of-type(3)) > button:nth-of-type(-n+2) > span:first-child{
  font-size:24px!important;
}

#feed .padClip .details{
  padding-right:76px!important;
}

`;
  document.head.append(s);
}
// End Social Style
  let searchStore,searchShopButton;
  async function draftShop(uid){
    const shop=unwrap(await client.from('ps_shops').select('id,owner_id').eq('owner_id',uid).maybeSingle());
    return shop?.owner_id===uid&&member===uid?shop:null;
  }
  async function draftLab(term=''){
    const uid=member;
    if(!uid)return;
    show('<section id="draftLab" style="color:#242130;overflow:auto;max-height:70dvh;overflow-wrap:anywhere"><h3>ทดลองเฉพาะเจ้าของร้าน</h3><p>สินค้าร่าง · ยังไม่เปิดขาย</p><input type="search" aria-label="ค้นหาสินค้าร่าง" placeholder="ค้นหาสินค้าร่าง" maxlength="80"><div aria-live="polite">กำลังโหลด…</div></section>');
    const root=el('draftLab'),input=root.querySelector('input'),out=root.querySelector('div');
    const live=()=>root.isConnected&&dlg.open&&member===uid;
    input.value=term;
    let shop,turn=0;
    function preview(p){
      if(!live())return;
      ++turn;
      out.replaceChildren();
      dmBtn(out,'กลับไปผลค้นหา',()=>load());
      const img=dmNode(out,'img','');
      img.hidden=true;img.style.width='100%';
      client.storage.from('ps-products').download(p.id+'.jpg',{cache:'no-store'}).then(r=>{
        if(r.error||!live()||!img.isConnected)return;
        const reader=new FileReader();
        reader.onload=()=>{if(live()&&img.isConnected){img.src=reader.result;img.hidden=false}};
        reader.readAsDataURL(r.data);
      }).catch(()=>{});
      dmNode(out,'h3',p.name);
      dmNode(out,'p','฿'+p.price+' · คงเหลือ '+p.stock);
      dmNode(out,'p',p.description||'');
      root.scrollTop=0;
    }
    async function load(start=0){
      if(!live()||!shop)return;
      const n=++turn;
      if(!start)out.replaceChildren();
      const state=dmNode(out,'p','กำลังโหลด…');
      try{
        let q=client.from('ps_products').select('id,shop_id,active,name,price,stock,description,s:ps_shops!inner(owner_id)')
          .eq('shop_id',shop.id).eq('s.owner_id',uid).eq('active',false);
        const t=input.value.trim();
        if(t.includes('*')){state.textContent='กรุณาตัดเครื่องหมาย * ออกจากคำค้น';return}
        if(t)q=q.ilike('name','%'+t.replace(/[\\%_]/g,'\\$&')+'%');
        const rows=unwrap(await q.order('name').order('id').range(start,start+10));
        if(!live()||turn!==n)return;
        state.remove();
        for(const p of rows.slice(0,10)){
          if(p.shop_id!==shop.id||p.s?.owner_id!==uid||p.active!==false)continue;
          dmBtn(out,p.name+' · ฿'+p.price,()=>preview(p));
        }
        if(!out.childElementCount)dmNode(out,'p','ไม่พบสินค้าร่าง');
        if(rows.length>10)dmBtn(out,'ดูเพิ่ม',e=>{e.currentTarget.remove();load(start+10)});
      }catch{if(live()&&turn===n)state.textContent='โหลดไม่ได้ กรุณาลองอีกครั้ง'}
    }
    let timer;
    input.oninput=()=>{++turn;out.replaceChildren();clearTimeout(timer);timer=setTimeout(()=>load(),350)};
    try{
      shop=await draftShop(uid);
      if(!live())return;
      if(shop)load();else out.textContent='ไม่พบร้านของคุณ';
    }catch{if(live())out.textContent='ตรวจสอบร้านไม่ได้ กรุณาลองอีกครั้ง'}
  }
  // PadShop Shop
{
const profileBefore=openProfile;

function shopButton(anchor,id){
  if(!anchor||!id||el('psShopBtn'))return;

  const b=document.createElement('button');
  b.id='psShopBtn';
  b.type='button';

  b.textContent=id===member?
    '🛍️ ร้านของฉัน':'🛍️ ดูร้านค้า';

  b.style.cssText='display:block;width:100%;margin:12px 0;background:#252222;color:white';

  b.onclick=()=>store(id);
  anchor.before(b);
}

openProfile=async function(){
  await profileBefore();
  shopButton(el('memberEmail'),member);
};

document.addEventListener('click',e=>{
  const card=e.target.closest('.psAuthor')
    ?.closest('[data-creator]');

  if(card)
    shopButton(el('psState'),card.dataset.creator);
});

searchStore=store;
searchShopButton=shopButton;
async function store(id,productId=null){
  const uid=member,own=id===uid;

  if(!uid)return loginForm();

  const db=()=>client.from('ps_shops');

  const fields='id,shop_name,description,province,is_open';

  show('<section id="psStore" style="color:#252222;overflow:auto;max-height:70dvh;overflow-wrap:anywhere;padding:4px"><h2 style="padding-right:44px">หน้าร้าน</h2><div></div><p role="status">กำลังโหลด…</p></section>');

  const root=el('psStore');
  const body=root.querySelector('div');
  const msg=root.querySelector('p');
  const h=root.querySelector('h2');

  const live=()=>root.isConnected&&
    dlg.open&&member===uid;

  let row;

  try{
    row=unwrap(
      await db().select(fields)
      .eq('owner_id',id)
      .maybeSingle()
    );
  }catch{
    msg.textContent=
      'โหลดร้านไม่ได้ กรุณาปิดแล้วเปิดใหม่';
    return;
  }

  if(!live())return;

  msg.textContent='';

  if(row)preview();
  else if(own)edit();
  else msg.textContent=
    'ช่องนี้ยังไม่มีร้านที่เปิดอยู่';

  function preview(){
    h.textContent=row.shop_name;
    // PadShop Products
queueMicrotask(()=>{
 if(!live()||!row)return;

 const box=document.createElement('section');
 body.append(box);

 const dbp=()=>client.from('ps_products');
 const photos=client.storage.from('ps-products');

 const add=(tag,t='')=>{
   const x=document.createElement(tag);
   x.textContent=t;
   box.append(x);
   return x;
 };

 function btn(t,fn){
   const b=add('button',t);
   b.type='button';
   b.style.margin='5px 4px';
   b.onclick=fn;
   return b;
 }

 let page=0;

 async function list(){
   box.replaceChildren();
   add('h3','สินค้าในร้าน');

   const msg=add('p','กำลังโหลด…');

   let query=dbp().select('*').eq('shop_id',row.id);
   if(productId){
     query=query.eq('id',productId).eq('active',true);
     btn('ดูสินค้าทั้งร้าน',()=>{productId=null;page=0;list()});
     add('strong','สินค้าที่ค้นหา');
     box.scrollIntoView({block:'start'});
   }
   const r=await query
    .order('created_at',{ascending:false})
    .order('id')
    .range(page*6,page*6+6);

   if(!live()||!msg.isConnected)return;

   if(r.error){
     msg.textContent='โหลดสินค้าไม่ได้';
     return;
   }

   msg.textContent=r.data.length?
     '':productId?'สินค้านี้ไม่พร้อมแสดงแล้ว':'ยังไม่มีสินค้า';

   if(own)
     btn('ทดลองค้นหาสินค้าร่าง',()=>draftLab());
   if(own)
     btn('＋ เพิ่มสินค้า',()=>editItem());

   for(const p of r.data.slice(0,6)){
     add('hr');

     const img=add('img');
     img.hidden=true;

     img.style.cssText=
       'width:100%;border-radius:14px';

     photos.download(
       p.id+'.jpg',{cache:'no-store'}
     ).then(res=>{

       if(res.error||!img.isConnected)return;

       const reader=new FileReader();

       reader.onload=()=>{
         img.src=reader.result;
         img.hidden=false;
       };

       reader.readAsDataURL(res.data);
     });

     add('h3',p.name);

     add('strong',
       Number(p.price).toFixed(2)+' บาท'
     );

     add('p',
       (!p.active?'ร่าง · ':'')+
       (p.stock?'เหลือ '+p.stock:'สินค้าหมด')
     );

     add('p',p.description);

     if(own)
       btn('แก้ไข / ใส่รูป',()=>editItem(p));
   }

   if(page)
     btn('ก่อนหน้า',()=>{
       page--;
       list();
     });

   if(r.data.length>6)
     btn('ถัดไป',()=>{
       page++;
       list();
     });
 }

 function editItem(p){

   box.replaceChildren();

   add('h3',p?'แก้ไขสินค้า':'เพิ่มสินค้า');

   const f=add('form');

   f.innerHTML=`
    <p>ชื่อสินค้า</p>
    <input name="title"
      required maxlength="100">

    <p>รายละเอียดสินค้า</p>
    <textarea name="info"
      maxlength="1500"
      rows="4"
      style="width:100%"></textarea>

    <p>ราคา (บาท)</p>
    <input name="cost"
      type="number"
      min="0.01"
      max="99999999.99"
      step="0.01" required>

    <p>จำนวนคงเหลือ</p>
    <input name="qty"
      type="number"
      min="0"
      max="2147483647"
      required>

    <p>รูปสินค้า</p>
    <input name="pic"
      type="file"
      accept="image/jpeg,image/png,image/webp">

    <p>
      <label>
        <input name="sale"
          type="checkbox"
          style="width:auto">
        เปิดขาย
      </label>
    </p>

    <p role="status"></p>

    <button type="submit">
      บันทึกสินค้า
    </button>
   `;

   const v=f.elements;

   v.title.value=p?.name||'';
   v.info.value=p?.description||'';
   v.cost.value=p?.price??'';
   v.qty.value=p?.stock??0;
   v.sale.checked=!!p?.active;

   const note=f.querySelector('[role="status"]');
   const back=btn('กลับ',list);

   let busy=false;

   f.onsubmit=async e=>{
     e.preventDefault();

     if(busy||!live())return;

     const data={
       name:v.title.value.trim(),
       description:v.info.value.trim(),
       price:v.cost.value,
       stock:Number(v.qty.value),
       active:v.sale.checked
     };

     if(!data.name){
       note.textContent='กรุณาใส่ชื่อสินค้า';
       return;
     }

     const file=v.pic.files[0];

     if(file&&file.size>5242880){
       note.textContent='เลือกรูปไม่เกิน 5 MB';
       return;
     }

     busy=true;
     back.disabled=true;

     note.textContent='กำลังบันทึก…';

     try{

       const blob=file?
         await square(file):null;

       if(!p){

         p=unwrap(
           await dbp().insert({
             ...data,
             shop_id:row.id,
             active:false
           }).select().single()
         );
       }

       if(blob)
         unwrap(
           await photos.upload(
             p.id+'.jpg',
             blob,
             {
               upsert:true,
               contentType:'image/jpeg',
               cacheControl:'0'
             }
           )
         );

       unwrap(
         await dbp()
           .update(data)
           .eq('id',p.id)
           .select('id')
           .single()
       );

       if(live()){
         toast('บันทึกสินค้าแล้ว');
         page=0;
         list();
       }

     }catch{

       note.textContent=
         'บันทึกไม่ครบ ตรวจรูปและรายการในร้านก่อนเพิ่มใหม่';

     }finally{

       busy=false;
       back.disabled=false;
     }
   };

   if(p)
     btn('ลบสินค้า',async()=>{

       if(busy||!live()||
         !confirm('ลบ '+p.name+' และรูปถาวร?'))
         return;

       busy=true;
       back.disabled=true;

       try{

         unwrap(
           await photos.remove([p.id+'.jpg'])
         );

         unwrap(
           await dbp()
             .delete()
             .eq('id',p.id)
             .select('id')
             .single()
         );

         page=0;
         list();

       }catch{

         note.textContent=
           'ลบไม่ครบ กรุณาตรวจสอบรายการอีกครั้ง';

       }finally{

         busy=false;
         back.disabled=false;
       }
     });

   box.scrollIntoView({block:'nearest'});
 }

 list();
});
// End Products
// PadShop Art
if(!root.querySelector('.psArt')){
  const panel=document.createElement('section');
  panel.className='psArt';
  body.before(panel);

  const bucket=client.storage.from('ps-shop-art');

  for(const cover of [true,false]){
    const title=cover?'ภาพปก':'โลโก้';
    const path=id+(cover?'/cover.jpg':'/logo.jpg');

    const box=document.createElement('div');
    box.style.marginBottom='16px';
    panel.append(box);

    box.innerHTML='<img hidden><p role="status"></p>';

    const img=box.querySelector('img');
    const note=box.querySelector('p');

    img.alt=title;
    img.style.cssText=cover?
      'width:100%;border-radius:14px':
      'width:88px;border-radius:50%';

    let version=0;

    (async()=>{
      try{
        const r=await bucket.download(
          path,{cache:'no-store'}
        );

        if(r.error||!live()||version)return;

        const reader=new FileReader();

        reader.onload=()=>{
          if(live()&&!version){
            img.src=reader.result;
            img.hidden=false;
          }
        };

        reader.readAsDataURL(r.data);
      }catch{}
    })();

    if(!own)continue;

    const pick=document.createElement('input');
    pick.type='file';
    pick.accept='image/jpeg,image/png,image/webp';
    pick.style.maxWidth='100%';

    const label=document.createElement('label');
    label.append('เลือก'+title+' ',pick);

    const save=document.createElement('button');
    save.type='button';
    save.textContent='บันทึก'+title;
    save.disabled=true;

    save.style.cssText=
      'background:#fa493e;color:white;'+
      'border:0;border-radius:14px;'+
      'padding:12px 18px;margin-top:10px;';

    box.append(label,save);

    let blob;

    pick.onchange=async()=>{
      const file=pick.files[0];

      if(!file||!live())return;

      pick.value='';

      if(file.size>5242880||
        !pick.accept.split(',').includes(file.type)){
        note.textContent=
          'เลือกรูป JPG PNG หรือ WebP ไม่เกิน 5 MB';
        return;
      }

      pick.disabled=save.disabled=true;

      try{
        const p=await picture(file);

        const c=document.createElement('canvas');

        c.width=cover?1200:480;
        c.height=cover?400:480;

        const ctx=c.getContext('2d');

        ctx.fillStyle='white';
        ctx.fillRect(0,0,c.width,c.height);

        const scale=(cover?Math.max:Math.min)(
          c.width/p.naturalWidth,
          c.height/p.naturalHeight
        );

        const w=p.naturalWidth*scale;
        const h=p.naturalHeight*scale;

        ctx.drawImage(
          p,
          (c.width-w)/2,
          (c.height-h)/2,
          w,h
        );

        const next=await new Promise(ok=>
          c.toBlob(ok,'image/jpeg',0.88)
        );

        if(!next)throw Error();
        if(!live())return;

        img.src=c.toDataURL('image/jpeg',0.88);

        version++;
        blob=next;
        img.hidden=false;

        note.textContent=
          'ตัวอย่าง'+title+' ยังไม่ได้บันทึก';

      }catch{
        note.textContent='อ่านรูปไม่ได้ กรุณาเลือกใหม่';
      }finally{
        pick.disabled=false;
        save.disabled=!blob;
      }
    };

    save.onclick=async()=>{
      if(!live()||!blob||save.disabled)return;

      pick.disabled=save.disabled=true;

      note.textContent='กำลังบันทึก…';

      try{
        unwrap(await bucket.upload(path,blob,{
          contentType:'image/jpeg',
          upsert:true,
          cacheControl:'0'
        }));

        blob=null;

        note.textContent='บันทึก'+title+'แล้ว';

      }catch{
        note.textContent='บันทึกไม่ได้ ลองอีกครั้ง';
      }finally{
        pick.disabled=false;
        save.disabled=!blob;
      }
    };
  }
}
// End Art
    body.innerHTML='<div style="background:#fff1ec;padding:16px;border-radius:16px"><strong></strong><p></p><div style="white-space:pre-wrap"></div></div>';

    body.querySelector('strong').textContent=
      row.is_open?'🟢 เปิดร้าน':'ปิดร้านชั่วคราว';

    body.querySelector('p').textContent=
      row.province?'📍 '+row.province:'';

    body.querySelector('div')
      .querySelector('div').textContent=
      row.description||'';

    if(own){
      const b=document.createElement('button');
      b.textContent='จัดการร้าน';
      b.style.marginTop='12px';
      b.onclick=edit;
      body.append(b);
    }

    root.scrollTop=0;
  }

  function edit(){
    h.textContent=row?
      'จัดการร้าน':'สร้างร้านของฉัน';

    msg.textContent='';

    body.innerHTML=`
    <form>
      <label>ชื่อร้าน
        <input required maxlength="80">
      </label>

      <label>จังหวัด
        <input maxlength="80">
      </label>

      <label>แนะนำร้าน
        <textarea rows="3"
          maxlength="1000"></textarea>
      </label>

      <label>
        <input type="checkbox"
          style="width:auto">
        เปิดให้สมาชิกเห็นร้าน
      </label>

      <button style="width:100%;margin-top:14px">
        บันทึกร้าน
      </button>
    </form>`;

    const f=body.querySelector('form');

    const [name,place,desc,opened,save]=
      f.elements;

    for(const x of [name,place,desc])
      x.style.cssText='box-sizing:border-box;width:100%;display:block;padding:10px;border:1px solid #ccc;border-radius:12px;margin:5px 0 12px;font-size:16px';

    name.value=row?.shop_name||'';
    place.value=row?.province||'';
    desc.value=row?.description||'';
    opened.checked=row?.is_open??false;

    f.onsubmit=async e=>{
      e.preventDefault();

      if(!live()||save.disabled)return;

      const data={
        shop_name:name.value.trim(),
        province:place.value.trim(),
        description:desc.value.trim(),
        is_open:opened.checked
      };

      if(!data.shop_name){
        name.focus();
        msg.textContent='กรุณาใส่ชื่อร้าน';
        return;
      }

      for(const x of f.elements)
        x.disabled=true;

      msg.textContent='กำลังบันทึก…';

      try{
        const q=row?
          db().update(data)
          .eq('id',row.id)
          .eq('owner_id',uid):
          db().insert(data);

        row=unwrap(
          await q.select(fields).single()
        );

        if(!live())return;

        preview();
        msg.textContent='บันทึกร้านแล้ว';

      }catch(err){
        msg.textContent=err.code==='23505'?
          'มีร้านแล้ว ปิดแล้วเปิดร้านของฉันอีกครั้ง':
          'ยังยืนยันไม่ได้ เปิดร้านของฉันเพื่อตรวจสอบอีกครั้ง';

      }finally{
        for(const x of f.elements)
          x.disabled=false;
      }
    };

    root.scrollTop=0;
  }
}
}
// End Shop
  // PadShop Follow
{
  const makeCard=buildClip,account=openProfile;
  const edges=()=>client.from('ps_follows');
  const channels=()=>client.from('ps_channels');
  const label=id=>'สมาชิก '+id.slice(0,6);
  const names=new Map();
  const title=id=>names.get(id)||label(id);
  const clips=id=>client.from('video_posts')
    .select('id,caption,created_at,video_path',{count:'exact'})
    .eq('user_id',id).eq('is_published',true)
    .order('created_at',{ascending:false}).order('id');

  function profileGrid(box){
    box.style.cssText='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:3px;width:100%;';
  }
  function profileTile(box,r,live){
    const a=document.createElement('a');
    a.href=location.pathname+'?clip='+encodeURIComponent(r.id);
    a.setAttribute('aria-label',r.caption||'ดูคลิป');
    a.style.cssText='position:relative;display:block;aspect-ratio:3/4;overflow:hidden;background:#252525;color:white;text-decoration:none;border-radius:3px;min-width:0';
    const v=document.createElement('video');
    v.muted=true;v.playsInline=true;v.preload='metadata';
    v.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none';
    const caption=document.createElement('span');
    caption.textContent='▶ '+(r.caption||'ดูคลิป');
    caption.style.cssText='position:absolute;bottom:0;left:0;right:0;padding:6px;background:linear-gradient(transparent,#000c);color:white;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis';
    a.append(v,caption);box.append(a);
    const load=async()=>{try{
      const signed=unwrap(await videos().createSignedUrl(r.video_path,3600));
      if(!live()||!a.isConnected)return;
      v.src=signed.signedUrl+'#t=0.1';
    }catch{}};
    if('IntersectionObserver' in window){
      const observer=new IntersectionObserver(entries=>{if(!a.isConnected||!live()){observer.disconnect();return;}if(entries.some(e=>e.isIntersecting)){observer.disconnect();load();}});
      observer.observe(a);
    }else load();
  }
  openProfile=async function(){
    await account();
    const anchor=el('memberEmail');
    if(!anchor||!member)return;
    const button=document.createElement('button');
    button.type='button';
    button.textContent='ดูช่องของฉันและผู้ติดตาม';
    button.onclick=()=>channel(member);
    anchor.before(button);
    const root=anchor.closest('section'), uid=member;
    if(!root)return;
    const heading=document.createElement('h3');heading.textContent='คลิปของฉัน';
    const grid=document.createElement('div');profileGrid(grid);
    const next=document.createElement('button');next.type='button';next.textContent='ดูคลิปเพิ่ม';next.hidden=true;
    const status=document.createElement('p');
    root.prepend(heading,grid,status,next);
    let offset=0;
    const live=()=>root.isConnected&&dlg.open&&member===uid;
    async function load(){
      next.disabled=true;status.textContent='กำลังโหลดคลิป…';
      try{const result=await clips(uid).range(offset,offset+11);const rows=unwrap(result);
        if(!live())return;
        rows.forEach(r=>profileTile(grid,r,live));offset+=rows.length;
        status.textContent=offset?'':'ยังไม่มีคลิป';next.hidden=offset>=result.count||!rows.length;
      }catch{if(live()){status.textContent='โหลดคลิปไม่ได้ กรุณาลองใหม่';next.hidden=false;}}
      finally{next.disabled=false;}
    }
    next.onclick=load;load();
  };

  buildClip=function(row,uid){
    const card=makeCard(row,uid);
    const author=card.querySelector('strong');
    const button=document.createElement('button');
    button.style.cssText='pointer-events:auto;background:#141414aa;color:white;padding:8px 11px;font-size:15px;max-width:100%;overflow-wrap:anywhere';
    const id=row.user_id;
    card.dataset.creator=id;
    button.className='psAuthor';
    button.textContent=(id===uid?'ช่องของฉัน':title(id))+' ›';
    button.onclick=()=>channel(id);
    author.replaceChildren(button);

    const start=card.startClip;
    card.startClip=()=>{
      start();
      channels().select('name').eq('id',id)
      .maybeSingle().then(({data,error})=>{
        if(!card.isConnected||error)return;
        if(data)names.set(id,data.name);
        else names.delete(id);
        button.textContent=(data?.name||
          (id===uid?'ช่องของฉัน':label(id)))+' ›';
      });
    };
    return card;
  };

  // PadShop Search
  async function searchRows(kind,term,page){
    const start=page*10;
    if(kind===1){
      const rows=await dmAPI('inbox');
      return rows.filter(x=>x.friends&&!x.blocked&&x.other!==member)
        .map(x=>({id:x.other,name:x.name||label(x.other)}))
        .filter(x=>x.name.toLowerCase().includes(term.toLowerCase())).slice(start,start+11);
    }
    const field=kind===2?'shop_name':'name';
    const pattern='%'+term.replace(/[\\%_]/g,'\\$&')+'%';
    let q=kind===0?channels().select('id,name'):
      kind===2?client.from('ps_shops').select('id,owner_id,shop_name,province').eq('is_open',true):
      client.from('ps_products').select('id,name,price,stock,s:ps_shops!inner(owner_id,shop_name,is_open)')
        .eq('active',true).eq('s.is_open',true);
    return unwrap(await q.ilike(field,pattern).order(field).order('id').range(start,start+10));
  }

  function openSearch(){
    if(!member)return loginForm();
    const uid=member;
    show(`<section id="psSearch">
      <form role="search">
        <button class="go21" type="submit" aria-label="ค้นหาทันที"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg></button>
        <textarea rows="1" maxlength="80" enterkeyhint="search" aria-label="คำค้น" autocomplete="off"></textarea>
        <button type="button" class="clear21" aria-label="ล้างคำค้น" hidden>×</button>
      </form>
      <div class="filters"></div><p role="status"></p><div class="results"></div>
      <button type="button" class="next" hidden>ดูเพิ่ม</button></section>`);
    const root=el('psSearch'),get=s=>root.querySelector(s);
    const input=get('textarea'),clear=get('.clear21'),status=get('p'),list=get('.results'),more=get('.next');
    let kind=0,serial=0,page=0,timer,composing=false;
    const live=()=>root.isConnected&&dlg.open&&member===uid;
    const hints=['ชื่อช่อง','ชื่อเพื่อน','ชื่อร้านค้า','ชื่อสินค้า'];
    const tabs=['ช่อง','เพื่อน','ร้านค้า','สินค้า'].map((title,i)=>{
      const b=dmNode(get('.filters'),'button',title);
      b.type='button';
      b.onclick=()=>select(i);
      return b;
    });
    function reset(){
      clearTimeout(timer);
      clear.hidden=!input.value;
      input.style.height='auto';
      input.style.height=Math.min(144,input.scrollHeight)+'px';
      root.scrollTop=0;
      serial++;page=0;list.replaceChildren();more.hidden=true;
      status.textContent=kind===1?'ค้นจากเพื่อนในกล่องข้อความของคุณ':'';
    }
    const lab=dmBtn(root,'ทดลองค้นหาสินค้าร่าง',()=>{if(live())draftLab(input.value)},'draftLink');
    lab.hidden=true;status.before(lab);
    let checked=false,owner=false;
    function select(i){
      lab.hidden=i!==3||!owner;
      if(i===3&&!checked){
        checked=true;
        draftShop(uid).then(s=>{if(live()){owner=!!s;lab.hidden=kind!==3||!owner}}).catch(()=>{checked=false});
      }
      kind=i;tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
      input.placeholder='ค้นหา'+hints[i];reset();
      if(input.value.trim()||kind===1)run();
    }
    function result(x){
      const b=dmNode(list,'button','','hit');
      b.type='button';
      dmNode(b,'strong',kind===2?x.shop_name:x.name);
      const note=kind===0?'ดูช่อง · '+x.id.slice(0,8):kind===1?'เปิดแชท':
        kind===2?(x.province||'ดูร้านค้า'):
        '฿'+Number(x.price).toLocaleString('th-TH')+' · '+x.s.shop_name+(x.stock?'':' · สินค้าหมด');
      dmNode(b,'small',note);
      b.onclick=()=>{
        if(!live())return;
        if(kind===0){names.set(x.id,x.name);channel(x.id);searchShopButton(el('psState'),x.id)}
        else if(kind===1)dmOpen(x.id);
        else if(kind===2)searchStore(x.owner_id);
        else searchStore(x.s.owner_id,x.id);
      };
    }
    async function run(append=false,automatic=false){
      if(!live())return;
      if(!append)reset();
      const term=input.value.trim();
      if(!term&&kind!==1){input.focus();return}
      if(term.includes('*')&&kind!==1){status.textContent='กรุณาตัดเครื่องหมาย * ออกจากคำค้น';return}
      if(!automatic&&!append)input.blur();
      const turn=++serial;
      more.hidden=true;status.textContent='กำลังโหลด…';
      try{
        const rows=await searchRows(kind,term,page);
        if(!live()||turn!==serial)return;
        rows.slice(0,10).forEach(result);
        page++;more.hidden=rows.length<=10;
        status.textContent=list.childElementCount?'แสดง '+list.childElementCount+' รายการ':
          kind===1?'ไม่พบเพื่อนในกล่องข้อความ':'ไม่พบผลลัพธ์ ลองใช้คำสั้นลงหรือเปลี่ยนหมวด';
      }catch{
        if(live()&&serial===turn){status.textContent='โหลดไม่ได้ ลองแตะแว่นขยายอีกครั้ง';more.hidden=!append}
      }
    }
    get('form').onsubmit=e=>{e.preventDefault();run()};
    more.onclick=()=>run(true);
    function changed(){
      input.value.includes('\n') && (input.value=input.value.replace(/\n/g,' '));
      reset();
      if(!composing && (input.value.trim()||kind===1))
        timer=setTimeout(()=>run(false,true),500);
    }
    input.oncompositionstart=()=>{composing=true;reset()};
    input.oncompositionend=()=>{composing=false;changed()};
    input.oninput=changed;
    input.onkeydown=e=>{
      if(e.key==='Enter'&&!e.isComposing&&!composing){e.preventDefault();run()}
    };
    clear.onclick=()=>{input.value='';changed();input.focus()};
    select(0);input.focus();
  }
  document.getElementById('openSearch19').onclick=()=>{if(client)openSearch();else toast('กำลังเชื่อมต่อ กรุณาลองอีกครั้ง')};
  // End Search
  window.psOwnChannel=()=>channel(member);
  async function channel(id){
    const viewer=member,own=id===viewer;
    if(!viewer)return loginForm();

    show('<section id="psChannel" style="color:#222;max-height:70dvh;overflow:auto;padding:4px"><h2 style="padding-right:44px;overflow-wrap:anywhere"></h2><small></small><p id="psTotals"></p><button id="psAction" disabled>กำลังโหลด…</button><p role="status" id="psState"></p><h3>คลิปที่เผยแพร่</h3><div id="psVideos"></div><button id="psNext" hidden>ดูเพิ่ม</button></section>');

    const root=el('psChannel');
    const h=root.querySelector('h2');
    const action=el('psAction');
    const status=el('psState');
    const box=el('psVideos');
    profileGrid(box);
    const more=el('psNext');
    const live=()=>root.isConnected&&dlg.open&&member===viewer;

    h.textContent=title(id);
    const avatar=document.createElement('div');avatar.className='psChannelAvatar';avatar.textContent='♙';h.before(avatar);
    client.from('profiles').select('avatar_url,display_name').eq('id',id).maybeSingle().then(async ({data})=>{if(!live()||!data)return;if(data.display_name&&!names.has(id))h.textContent=data.display_name;if(data.avatar_url){const res=await client.storage.from('avatars').download(data.avatar_url);if(live()&&res.data){const img=await picture(res.data);if(live())avatar.replaceChildren(img);}}}).catch(()=>{});
    const actions=document.createElement('div');actions.className='psProfileActions';action.after(actions);
    const add=(label,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;actions.append(b);};
    if(own){add('แก้ไขโปรไฟล์',()=>openProfile());add('ร้านของฉัน',async()=>{await openProfile();const b=Array.from(dlg.querySelectorAll('button')).find(x=>x.textContent.includes('ร้านของฉัน'));b?.click();});}else add('ส่งข้อความ',()=>dmOpen(id));

    root.querySelector('small').textContent=
      'รหัสช่อง '+id.slice(0,8);

    let following=false,total=0,offset=0;

    async function totals(){
      const r=unwrap(await client.rpc(
        'ps_counts',{target:id}
      ).single());

      if(!live())return;
      following=r.followed;

      el('psTotals').textContent=
        r.fans+' ผู้ติดตาม · ติดตาม '+
        r.subs+' คน · '+total+' คลิป';

      action.textContent=own?
        'ตั้งชื่อช่อง':
        following?'กำลังติดตาม ✓':'＋ ติดตาม';

      action.style.background=
        following?'#333':'#fa4b42';
      action.disabled=false;
    }

    async function page(){
      more.disabled=true;

      const result=await clips(id)
        .range(offset,offset+11);

      const rows=unwrap(result);
      if(!live())return;

      total=result.count;

      if(!total)
        box.textContent='ยังไม่มีคลิปที่เผยแพร่';

      for(const r of rows){
        profileTile(box,r,live);
      }

      offset+=rows.length;
      more.hidden=!rows.length||offset>=total;
      more.disabled=false;
    }

    more.onclick=()=>page().catch(()=>{
      status.textContent='โหลดเพิ่มไม่ได้';
      more.disabled=false;
    });

    action.onclick=async()=>{
      if(!live()||action.disabled)return;

      action.disabled=true;
      status.textContent='';

      try{
        if(own){
          const name=prompt(
            'ชื่อช่องที่สมาชิกทุกคนจะเห็น (1–60 ตัวอักษร)',
            names.get(id)||''
          )?.trim();

          if(!name||!live())return;

          if([...name].length>60){
            status.textContent=
              'ชื่อยาวเกิน 60 ตัวอักษร';
            return;
          }

          unwrap(await channels().upsert({id,name}));

          if(!live())return;

          names.set(id,name);
          h.textContent=name;

          list.querySelectorAll('[data-creator]')
          .forEach(card=>{
            if(card.dataset.creator===id)
              card.querySelector('.psAuthor')
                .textContent=name+' ›';
          });

          status.textContent='บันทึกชื่อช่องแล้ว';

        }else{
          const result=await (
            following?
            edges().delete()
              .eq('fan',viewer)
              .eq('creator',id):
            edges().insert({creator:id})
          );

          if(result.error?.code!=='23505')
            unwrap(result);

          await totals();
        }
      }catch{
        status.textContent=
          'เปิดช่องอีกครั้งเพื่อตรวจผลก่อนลองใหม่';
      }finally{
        action.disabled=false;
      }
    };

    try{
      const data=unwrap(
        await channels().select('name')
          .eq('id',id).maybeSingle()
      );

      if(!live())return;

      if(data)names.set(id,data.name);

      h.textContent=data?.name||
        (own?'ช่องของฉัน':label(id));

      await page();

      if(live())await totals();

    }catch{
      status.textContent=
        'โหลดช่องไม่ได้ กรุณาปิดแล้วเปิดใหม่';
    }
  }
}
// End Follow
  // PadShop Social
{
const make=buildClip,load=refreshClips;
let link=new URL(location.href).searchParams.get('clip');
refreshClips=async()=>{
  const uid=member;
  const job=load(),g=generation;
  await job;
  if(!uid||!link||g!==generation||uid!==member)return;
  const id=link;
  link=null;
  try{
    let card=Array.from(list.children).find(x=>x.dataset.post===id);
    if(!card){
      const r=unwrap(await client.from('video_posts')
        .select('id,user_id,video_path,caption,created_at')
        .eq('id',id).eq('is_published',true).single());
      if(g!==generation||uid!==member)return;
      card=buildClip(r,uid);
    }
    list.prepend(card);
    list.scrollTop=0;
    activeClip();
  }catch{toast('เปิดคลิปที่แชร์ไม่ได้')}
};
buildClip=(row,uid)=>{
  const a=make(row,uid),id=row.id;
  a.dataset.post=id;
  const db=()=>client.from('clip_social');
  const bar=document.createElement('div');
  bar.style.cssText='position:absolute;right:10px;top:49%;transform:translateY(-50%);display:grid;gap:8px';
  a.querySelector('.details').style.paddingRight='78px';
  const buttons=['♡','💬','↗ แชร์'].map(t=>{
    const b=document.createElement('button');
    b.style.cssText='background:#111b;color:white;padding:9px;white-space:pre-line;min-width:48px;min-height:44px';
    b.textContent=t;
    bar.append(b);
    return b;
  });
  a.append(bar);
  const [like,chat,share]=buttons;
  const valid=()=>a.isConnected&&member===uid;
  let busy=false;
  const count=()=>db().select('id',{head:true,count:'exact'}).eq('post_id',id);
  const mine=()=>db().select('id').eq('post_id',id).eq('user_id',uid).is('body',null).maybeSingle();
  async function stats(change=false){
    if(busy||!valid())return;
    busy=like.disabled=true;
    try{
      let own=unwrap(await mine());
      if(change&&valid()){
        const result=await (own?db().delete().eq('id',own.id).eq('user_id',uid):db().insert({post_id:id,body:null}));
        if(result.error?.code!=='23505')unwrap(result);
        own=unwrap(await mine());
      }
      const [l,c]=await Promise.all([count().is('body',null),count().not('body','is',null)]);
      unwrap(l);unwrap(c);
      like.textContent=(own?'❤️':'♡')+'\n'+l.count;
      chat.textContent='💬\n'+c.count;
    }catch{toast('โหลดยอดไม่ได้ ลองใหม่อีกครั้ง')}
    finally{busy=like.disabled=false}
  }
  const start=a.startClip;
  a.startClip=()=>{start();stats()};
  like.onclick=()=>stats(true);
  share.onclick=async()=>{
    const url=location.origin+location.pathname+'?clip='+encodeURIComponent(id);
    try{
      if(navigator.share)return await navigator.share({title:'ปัดช็อป • เข้าสู่ระบบเพื่อดูคลิป',url});
    }catch(e){if(e.name==='AbortError')return}
    try{await navigator.clipboard.writeText(url);toast('คัดลอกลิงก์แล้ว')}
    catch{prompt('คัดลอกลิงก์สำหรับสมาชิก',url)}
  };
  chat.onclick=()=>{
    show('<h2>ความคิดเห็น</h2><div id="psList" style="max-height:32vh;overflow:auto;overflow-wrap:anywhere"></div><button id="psMore">ดูเพิ่ม</button><form id="psForm"><textarea required maxlength="500" placeholder="เขียนความคิดเห็น…" style="width:100%;font-size:16px"></textarea><p role="status"></p><button>ส่งความคิดเห็น</button></form>');
    const box=el('psList'),more=el('psMore'),f=el('psForm');
    const input=f.querySelector('textarea'),send=f.querySelector('button'),msg=f.querySelector('p');
    let n=15,seq=0;
    async function read(){
      const ticket=++seq;
      more.hidden=true;
      msg.textContent='กำลังโหลด…';
      try{
        const rows=unwrap(await db().select('id,user_id,body')
          .eq('post_id',id).not('body','is',null)
          .order('created_at',{ascending:false}).order('id').limit(n+1));
        if(ticket!==seq||!valid()||!f.isConnected)return;
        msg.textContent='';
        box.textContent=rows.length?'':'ยังไม่มีความคิดเห็น';
        for(const r of rows.slice(0,n)){
          const p=document.createElement('p');
          const own=r.user_id===uid;
          p.textContent=(own?'ฉัน':r.user_id===row.user_id?'เจ้าของคลิป':'สมาชิก')+' · '+r.body;
          if(own){
            const del=document.createElement('button');
            del.textContent='ลบ';
            del.style.cssText='padding:5px;margin-left:8px;font-size:14px';
            del.onclick=async()=>{
              if(!valid()||!confirm('ลบความคิดเห็นนี้?'))return;
              del.disabled=true;
              try{
                unwrap(await db().delete().eq('id',r.id).eq('user_id',uid));
                stats();read();
              }catch{del.disabled=false;msg.textContent='ลบไม่ได้ ลองอีกครั้ง'}
            };
            p.append(del);
          }
          box.append(p);
        }
        more.hidden=rows.length<=n;
      }catch{msg.textContent='โหลดความคิดเห็นไม่ได้'}
    }
    more.onclick=()=>{n+=15;read()};
    f.onsubmit=async e=>{
      e.preventDefault();
      const body=input.value.trim();
      if(!body||send.disabled||!valid())return;
      ++seq;
      send.disabled=input.disabled=true;
      msg.textContent='กำลังส่ง…';
      try{
        unwrap(await db().insert({post_id:id,body}));
        input.value='';
        n=15;box.scrollTop=0;
        stats();await read();
      }catch{msg.textContent='ตรวจรายการก่อนส่งซ้ำ'}
      finally{send.disabled=input.disabled=false}
    };
    read();
  };
  return a;
};
}
// End Social
  const el = id => document.getElementById(id);
  const show = html => modal(html);
  function loginForm(register = false) {
    const title = register ? "สมัครสมาชิก" : "เข้าสู่ระบบ";
    show(`
      <h2>${title}</h2>
      <form id="authForm">
        <p>อีเมล</p>
        <input id="authEmail" type="email" placeholder="กรอกอีเมล" autocomplete="email" required>
        <p>รหัสผ่าน</p>
        <input id="authPassword" type="password" placeholder="กรอกรหัสผ่าน"
          autocomplete="${register ? 'new-password' : 'current-password'}"
          ${register ? 'minlength="8"' : ''} required>
        <p id="authMessage" role="status"></p>
        <button type="submit">${title}</button>
      </form>
      <button id="switchAuth" style="margin-top:15px;background:#eee;color:#333">
        ${register ? "มีบัญชีแล้ว เข้าสู่ระบบ" : "สมัครสมาชิกใหม่"}
      </button>`);
    const toggle = el("switchAuth"), status = el("authMessage");
    toggle.onclick = () => loginForm(!register);
    el("authForm").onsubmit = async function(event) {
      event.preventDefault();
      const button = this.querySelector("button");
      if (button.disabled) return;
      const email = el("authEmail").value.trim(), password = el("authPassword").value;
      button.disabled = toggle.disabled = true;
      status.textContent = "กำลังดำเนินการ...";
      try {
        const result = register
          ? await client.auth.signUp({email, password, options:{
              emailRedirectTo:"https://kummooljantha111-gif.github.io/padshop/"
            }})
          : await client.auth.signInWithPassword({email,password});
        if (result.error) status.textContent = result.error.message;
        else if (!result.data.session) status.textContent = "กรุณาตรวจสอบอีเมลเพื่อยืนยันบัญชี";
        else if (this.isConnected) await openProfile();
      } catch {
        status.textContent = "เชื่อมต่อไม่ได้ กรุณาลองใหม่";
      } finally {
        button.disabled = toggle.disabled = false;
      }
    };
  }

  function picture(blob) {
    return new Promise((resolve,reject)=>{
      const img = new Image(), url = URL.createObjectURL(blob);
      img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("image")); };
      img.src = url;
    });
  }

  async function square(file) {
    const img = await picture(file);
    const w = img.naturalWidth, h = img.naturalHeight, side = Math.min(w,h);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = Math.min(side,512);
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(img,(w-side)/2,(h-side)/2,side,side,0,0,canvas.width,canvas.height);
    return new Promise((resolve,reject)=>canvas.toBlob(
      blob=>blob ? resolve(blob) : reject(new Error("encode")), "image/jpeg",0.88));
  }

  async function openProfile() {
    const {data,error} = await client.auth.getUser();
    if (error || !data.user) return loginForm();
    const user = data.user;
    const fields = "display_name,avatar_url";
    const result = await client.from("profiles").select(fields).eq("id",user.id).maybeSingle();
    show(`
      <section style="max-height:72dvh;overflow:auto;color:#222">
        <h2>โปรไฟล์ของฉัน</h2>
        <div style="display:flex;align-items:center;gap:14px;margin:12px 0">
          <div id="photoBox" style="width:84px;height:84px;flex:none;overflow:hidden;border-radius:50%;background:#fff0ed;color:#cf4137;display:grid;place-items:center;font-size:30px;border:2px solid #ffcfc9"></div>
          <div>
            <button type="button" id="pickPhoto" style="padding:10px 14px;background:#fff0ed;color:#b53128">เลือกรูป</button>
            <div style="font-size:12px;color:#666;margin-top:5px">JPG, PNG, WebP<br>ไม่เกิน 5 MB</div>
          </div>
          <input id="photoFile" type="file" accept="image/jpeg,image/png,image/webp" style="display:none">
        </div>
        <p id="memberEmail" style="overflow-wrap:anywhere"></p>
        <label for="memberName">ชื่อโปรไฟล์</label>
        <input id="memberName" maxlength="80" placeholder="กรอกชื่อของคุณ">
        <p id="authMessage" role="status" style="font-size:14px"></p>
        <button id="saveMember">บันทึกโปรไฟล์</button>
        <button id="logoutMember" style="margin-top:10px;background:#333;color:white">ออกจากระบบ</button>
      </section>`);
    const box = el("photoBox"), pick = el("pickPhoto"), file = el("photoFile");
    const save = el("saveMember"), logout = el("logoutMember"), name = el("memberName");
    const status = el("authMessage");
    const bucket = client.storage.from("avatars");
    const path = user.id + "/avatar.jpg";
    let row = result.data, pending = null, revision = 0;
    el("memberEmail").textContent = user.email;
    name.value = row?.display_name || "";
    box.textContent = Array.from(name.value || user.email || "ฉ")[0].toUpperCase();
    function busy(on) {
      save.disabled = pick.disabled = name.disabled = on || !!result.error;
      logout.disabled = on;
    }
    function display(img) {
      img.alt = "รูปโปรไฟล์";
      img.style.cssText = "display:block;width:100%;height:100%;object-fit:cover;position:static";
      box.replaceChildren(img);
      pick.textContent = "เปลี่ยนรูป";
    }
    if (result.error) {
      busy(false);
      status.textContent = "โหลดโปรไฟล์ไม่ได้ กรุณาเปิดใหม่";
    } else if (row?.avatar_url === path) {
      bucket.download(path).then(async res=>{
        if (res.error) throw res.error;
        const image = await picture(res.data);
        if (!revision) display(image);
      }).catch(()=>{if (!revision) status.textContent = "โหลดรูปไม่ได้ กรุณาเปิดใหม่";});
    }
    pick.onclick = () => file.click();
    file.onchange = async () => {
      const chosen = file.files[0];
      file.value = "";
      if (!chosen) return;
      if (!["image/jpeg","image/png","image/webp"].includes(chosen.type) ||
          chosen.size > 5*1024*1024) {
        status.textContent = "เลือกรูป JPG, PNG หรือ WebP ไม่เกิน 5 MB";
        return;
      }
      busy(true);
      status.textContent = "กำลังเตรียมรูป...";
      try {
        const blob = await square(chosen);
        const preview = await picture(blob);
        revision++;
        pending = blob;
        display(preview);
        status.textContent = "รูปตัวอย่าง กดบันทึกโปรไฟล์เพื่อใช้รูปนี้";
      } catch {
        status.textContent = "อ่านรูปนี้ไม่ได้ ลองเลือกรูปอื่นค่ะ";
      } finally { busy(false); }
    };
    save.onclick = async () => {
      const display_name = name.value.trim();
      if (!display_name) {status.textContent = "กรุณากรอกชื่อโปรไฟล์"; return;}
      busy(true);
      const patch = {display_name};
      status.textContent = "กำลังบันทึก...";
      try {
        if (pending) {
          const upload = await bucket.upload(path,pending,{
            upsert:true,contentType:"image/jpeg",cacheControl:"0"
          });
          if (upload.error) {status.textContent = "อัปโหลดรูปไม่ได้ กรุณาลองใหม่"; return;}
          patch.avatar_url = path;
        }
        const profiles = client.from("profiles");
        const query = row ? profiles.update(patch).eq("id",user.id)
                          : profiles.insert({id:user.id,...patch});
        const saved = await query.select(fields).single();
        if (saved.error) {
          status.textContent = pending ? "อัปโหลดรูปแล้ว แต่บันทึกข้อมูลไม่ได้ ลองกดบันทึกอีกครั้ง" : "บันทึกไม่สำเร็จ กรุณาลองใหม่";
          return;
        }
        row = saved.data;
        pending = null;
        status.textContent = "บันทึกโปรไฟล์ออนไลน์แล้ว";
      } catch {status.textContent = "กรุณาตรวจสอบอินเทอร์เน็ตแล้วลองใหม่";}
      finally {busy(false);}
    };
    logout.onclick = async () => {
      busy(true);
      try {
        const out = await client.auth.signOut({scope:"local"});
        if (out.error) throw out.error;
        loginForm();
      } catch {status.textContent = "ออกจากระบบไม่สำเร็จ"; busy(false);}
    };
  }
  const list=el('feed'), dlg=el('popup');
  let member=null, generation=0, previewURL='', posting=false;
  const formats={'video/mp4':'mp4','video/webm':'webm','video/quicktime':'mov'};
  const videos=()=>client.storage.from('videos');
  function clearPreview(){
    if(previewURL) URL.revokeObjectURL(previewURL);
    previewURL='';
  }
  dlg.addEventListener('close',clearPreview);
  dlg.addEventListener('cancel',e=>{if(posting)e.preventDefault()});
  function unwrap(result){
    if(result.error) throw result.error;
    return result.data;
  }
  window.upload=()=>{
    if(!client)return toast('กำลังเชื่อมต่อ กรุณาลองอีกครั้ง');
    if(!member)return loginForm();
    const uid=member;
    show(`<h2>ลงคลิปใหม่</h2>
    <form id="clipForm">
    <label>เลือกวิดีโอ · ไม่เกิน 50 MB
    <input required type="file" id="clipFile" accept="video/mp4,video/webm,video/quicktime"></label>
    <video controls playsinline hidden id="clipPreview" style="width:100%;max-height:30dvh;background:#111;border-radius:14px"></video>
    <label>แคปชั่น<textarea id="clipText" maxlength="2200" rows="3" placeholder="เล่าเรื่องคลิปของคุณ…" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:12px;font:inherit;margin:8px 0"></textarea></label>
    <small>สมาชิกที่เข้าสู่ระบบจะดูคลิปนี้ได้</small>
    <p role="status" id="clipStatus"></p>
    <button id="clipPost" disabled style="width:100%">เผยแพร่คลิป</button></form>`);
    const file=el('clipFile'),v=el('clipPreview'),s=el('clipStatus'),btn=el('clipPost'),cap=el('clipText');
    const close=dlg.querySelector('.close');
    file.onchange=()=>{
      clearPreview();btn.disabled=true;v.hidden=true;v.pause();s.textContent='';
      const f=file.files[0];
      if(!f)return;
      if(!formats[f.type]||f.size>50000000||!f.size)return s.textContent='เลือก MP4, WebM หรือ MOV ไม่เกิน 50 MB';
      previewURL=URL.createObjectURL(f);
      v.hidden=false;v.src=previewURL;
      v.onloadedmetadata=()=>{btn.disabled=!v.videoWidth;if(btn.disabled)s.textContent='ไม่พบภาพวิดีโอ'};
      v.onerror=()=>{btn.disabled=true;s.textContent='เปิดคลิปไม่ได้ ลองใช้ MP4 (H.264)'};
    };
    el('clipForm').onsubmit=async e=>{
      e.preventDefault();
      if(posting||btn.disabled||!file.files[0])return;
      if(uid!==member)return loginForm();
      const f=file.files[0],path=uid+'/'+crypto.randomUUID()+'.'+formats[f.type];
      posting=btn.disabled=file.disabled=cap.disabled=close.disabled=true;v.pause();
      let uploaded=false;
      try{
        s.textContent='กำลังอัปโหลด กรุณาเปิดหน้านี้ไว้…';
        unwrap(await videos().upload(path,f,{contentType:f.type,upsert:false}));
        uploaded=true;
        s.textContent='กำลังบันทึกโพสต์…';
        unwrap(await client.from('video_posts').insert({video_path:path,caption:cap.value.trim(),is_published:true}));
        dlg.close();toast('เผยแพร่คลิปแล้ว');refreshClips();
      }catch(err){
        if(uploaded && err.code && /^[0-9A-Z]{5}$/.test(err.code) && err.code!=='23505'){
          try{unwrap(await videos().remove([path]));uploaded=false}catch{}
        }
        s.textContent=uploaded?'ยังยืนยันโพสต์ไม่ได้ ตรวจหน้าแรกก่อนโพสต์ซ้ำ':'โพสต์ไม่สำเร็จ ตรวจเน็ตและสิทธิ์วิดีโอ แล้วลองอีกครั้ง';
      }finally{posting=btn.disabled=file.disabled=cap.disabled=close.disabled=false}
    };
  };
  const style=document.createElement('style');
  style.textContent=`
  #feed .padClip{height:100%;position:relative;background:#090909;overflow:hidden;scroll-snap-stop:always;isolation:isolate}
  .padClip video,.padClip .tap{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
  .padClip .tap{border-radius:0;background:transparent;display:grid;place-items:center}
  .padClip .tap span,.padClip .sound{background:#151515bc;color:white;border-radius:32px;padding:10px 16px;font:600 15px/1.6 sans-serif}
  .padClip .sound{position:absolute;right:14px;top:84px;border:1px solid #ffffff50}
  .padClip .details{position:absolute;bottom:0;width:100%;padding:70px 18px 18px;background:linear-gradient(transparent,#000d);pointer-events:none;color:white;text-shadow:0 1px 4px #000}
  .padClip .details strong{font-size:17px}
  .padClip small{margin-left:10px;color:#eee}
  .padClip .desc{pointer-events:auto;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere;white-space:pre-wrap;margin-top:6px;font:16px/1.5 sans-serif}
  .padClip .desc.expanded{display:block;max-height:32vh;overflow:auto;overscroll-behavior:contain}
  .padClip .more{pointer-events:auto;padding:6px 0;background:none;color:#ffb6a9;font-weight:bold}
  .padClip .progress{position:absolute;bottom:0;left:0;width:100%;height:3px;background:#fa4b42;transform-origin:left;transform:scaleX(0)}
  `;
  document.head.append(style);
  let current=null,sound=false;
  function clearClips(){
    current=null;
    list.querySelectorAll('.padClip').forEach(a=>{a.stopClip();a.remove()});
  }
  function buildClip(row,uid){
    const a=document.createElement('article');
    a.className='padClip';
    a.innerHTML='<video playsinline muted loop preload="none"></video><button class="tap"><span>กำลังโหลด…</span></button><button class="sound"></button><div class="details"><strong></strong><small></small><div class="desc"></div><button class="more" hidden>อ่านต่อ</button></div><div class="progress"></div>';
    const q=s=>a.querySelector(s),v=q('video'),tap=q('.tap'),tip=q('span'),audio=q('.sound'),desc=q('.desc'),more=q('.more');
    q('strong').textContent=row.user_id===uid?'คลิปของฉัน':'สมาชิกปัดช็อป';
    desc.textContent=row.caption||'';
    q('small').textContent=new Date(row.created_at).toLocaleDateString('th-TH');
    more.onclick=()=>{
      const open=desc.classList.toggle('expanded');
      more.textContent=open?'ย่อข้อความ':'อ่านต่อ';
      more.setAttribute('aria-expanded',String(open));
    };
    let paused=false,expiry=0,token=0,loading=false;
    const visible=()=>current===a&&a.isConnected&&!document.hidden&&!dlg.open&&uid===member;
    function label(t){
      tip.hidden=!t;tip.textContent=t;
      tap.setAttribute('aria-label',t||'หยุดชั่วคราว');
    }
    function volume(){
      v.muted=!sound;
      audio.textContent=sound?'ปิดเสียง':'เปิดเสียง';
    }
    function failed(){
      expiry=0;paused=true;label('แตะเพื่อลองใหม่');
    }
    async function start(){
      if(!visible()||paused||loading)return;
      const id=++token;
      volume();label('กำลังโหลด…');
      if(Date.now()>=expiry){
        loading=true;
        try{
          const signed=unwrap(await videos().createSignedUrl(row.video_path,3600));
          if(id!==token||!visible())return;
          expiry=Date.now()+3500000;
          v.src=signed.signedUrl;
        }catch{if(id===token)failed();return}
        finally{if(id===token)loading=false}
      }
      try{await v.play()}
      catch{
        if(id!==token||!visible()||paused)return;
        if(v.error)return failed();
        paused=true;label('▶ แตะเพื่อเล่น');
      }
    }
    v.onplaying=()=>{if(!visible()||paused)v.pause();else label('')};
    v.onwaiting=()=>{if(visible()&&!paused)label('กำลังโหลด…')};
    v.onerror=()=>{if(visible())failed();else expiry=0};
    v.ontimeupdate=()=>{if(v.duration)q('.progress').style.transform='scaleX('+v.currentTime/v.duration+')'};
    tap.onclick=()=>{
      if(loading)return;
      if(v.paused||paused){paused=false;start()}
      else{paused=true;++token;v.pause();label('▶ เล่นต่อ')}
    };
    audio.onclick=()=>{sound=!sound;volume();if(v.paused){paused=false;start()}};
    a.stopClip=()=>{++token;loading=false;v.pause()};
    a.measure=()=>{if(!desc.classList.contains('expanded'))more.hidden=desc.scrollHeight<=desc.clientHeight+1};
    a.startClip=()=>{a.measure();volume();start()};
    return a;
  }
  async function refreshClips(){
    const uid=member,gen=++generation;
    if(!uid)return clearClips();
    try{
      const rows=unwrap(await client.from('video_posts').select('id,user_id,video_path,caption,created_at').eq('is_published',true).order('created_at',{ascending:false}).limit(20));
      if(gen!==generation||uid!==member)return;
      const group=document.createDocumentFragment();
      for(const row of rows)group.append(buildClip(row,uid));
      clearClips();list.prepend(group);list.scrollTop=0;activeClip();
    }catch{if(gen===generation)toast('โหลดโพสต์ไม่ได้ ลองกดหน้าแรก')}
  }
  function activeClip(){
    const box=list.getBoundingClientRect();
    const next=dlg.open||document.hidden?null:Array.from(list.querySelectorAll('.padClip')).find(a=>Math.abs(a.getBoundingClientRect().top-box.top)<box.height/2)||null;
    if(next===current)return;
    current?.stopClip();current=next;current?.startClip();
  }
  list.addEventListener('scroll',activeClip,{passive:true});
  document.addEventListener('visibilitychange',activeClip);
  window.addEventListener('pagehide',()=>{current?.stopClip();current=null});
  window.addEventListener('pageshow',activeClip);
  window.addEventListener('resize',()=>{activeClip();current?.measure()});
  new MutationObserver(activeClip).observe(dlg,{attributes:true,attributeFilter:['open']});

  const psV25Style=document.createElement('style');psV25Style.textContent=`
  main>header{gap:8px;padding:12px 10px;background:#111e;justify-content:flex-start}main>header .logo{font-size:19px;color:#ff6536;white-space:nowrap;gap:4px}main>header .logo img{width:26px;height:26px}#openSearch19,#psTopChat{background:none;padding:5px;position:relative;flex:none}#openSearch19{margin-left:auto}#psTopChat em{position:absolute;right:0;top:0;background:#e91c32;color:white;border-radius:20px;font:11px sans-serif;padding:2px 4px;font-style:normal}#psTopChat em[hidden]{display:none}#feed .dmGold{display:none!important}#popup:has(#psChannel){width:100%;max-width:480px;height:100dvh;max-height:100dvh;margin:0 auto;border-radius:0;padding:18px;box-sizing:border-box}#psChannel{max-height:calc(100dvh - 36px)!important;text-align:center}#psChannel h2{padding:0 20px!important;font-size:20px}#psChannel h3{text-align:left}#psChannel .psChannelAvatar{width:76px;height:76px;margin:12px auto;border-radius:50%;background:#ffe4d9;display:grid;place-items:center;overflow:hidden;font-size:30px}#psChannel .psChannelAvatar img{width:100%;height:100%;object-fit:cover} .psProfileActions{display:flex;justify-content:center;gap:8px;margin:10px 0}.psProfileActions button{font-size:13px;padding:9px;background:#eee;color:#222}
  `;document.head.append(psV25Style);
  const nav=document.querySelector('main>nav');if(nav){nav.querySelector('button[onclick="showLikes()"]')?.remove();const cart=nav.querySelector('button[onclick="showCart()"]'),plus=nav.querySelector('.plus');if(cart&&plus)nav.insertBefore(cart,plus);}
  dmMount();

  const home=window.goHome;
  window.goHome=()=>{home();refreshClips()};
  try {
    const response = await fetch("./padshop-config.txt",{cache:"no-store"});
    if (!response.ok) throw new Error("Missing config");
    const [url,key] = (await response.text()).trim().split(/\r?\n/).map(v=>v.trim());
    if (!/^https:\/\/[a-z0-9]+\.supabase\.co\/?$/.test(url) ||
        !key?.startsWith("sb_publishable_")) throw new Error("Invalid config");
    const {createClient} = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm");
    client = createClient(url,key);
    window.profile = ()=>member ? window.psOwnChannel() : loginForm();
    client.auth.onAuthStateChange((event,session)=>{
      const next=session?.user?.id||null;
      if(member!==next){
        if(el('draftLab')||el('psSearch')){dlg.close();(el('draftLab')||el('psSearch'))?.remove()}
        member=next;clearClips();setTimeout(refreshClips,0)}
    });
  } catch {console.warn("PadShop: ยังเชื่อมต่อระบบสมาชิกไม่ได้");}
})();
// PadShop V28 - Compact Icons
(() => {
  const s = document.createElement('style');
  s.textContent = `
    #feed .padClip button.dmGold {
      display: none !important;
    }
    #feed .padClip :is(.psCleanRail,.rail) {
      top: auto !important;
      bottom: 65px !important;
      gap: 8px !important;
      height: auto !important;
      justify-content: flex-end !important;
    }
  `;
  document.head.appendChild(s);
})();
// PadShop V29 - Fix Icons
(() => {
  const s = document.createElement('style');
  s.textContent = `
    #feed .padClip :is(.psCleanRail,.rail)>button.dmGold {
      display: none !important;
    }
    #feed .padClip > div:is(.psCleanRail,.rail):has(>button) {
      top: auto !important;
      bottom: 52px !important;
      right: 7px !important;
      gap: 3px !important;
      height: auto !important;
      transform: none !important;
      justify-content: flex-end !important;
    }
    #feed .padClip > div:is(.psCleanRail,.rail):has(>button)>button {
      height: 44px !important;
      min-height: 44px !important;
      padding: 0 !important;
    }
    #feed .padClip .sound {
      bottom: 4px !important;
    }
  `;
  document.head.appendChild(s);

  function fixIcons() {
    const feed = document.getElementById('feed');
    if (!feed) return;
    const remove = () => {
      feed.querySelectorAll('.padClip .dmGold')
        .forEach(b => b.remove());
    };
    remove();
    new MutationObserver(remove).observe(feed, {
      childList: true,
      subtree: true
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', fixIcons);
  } else {
    fixIcons();
  }
})();
