/* مشغّل الاختبارات والألعاب - أسماء العزازي. كل لينك متصدّر بيستخدم الملف ده، فلازم أي تعديل يفضل متوافق مع اللينكات القديمة. */
{
const css=`
:root{--bg:#fff6e3;--card:#fff;--ink:#17333b;--teal:#1f7f86;--soft:#d5eeec;--or:#e2592a;--sun:#ffb52e;--ok:#2f8f4a;--no:#c2391b}
*{box-sizing:border-box;min-width:0}html,body{margin:0;min-height:100%}
body{background:var(--bg);color:var(--ink);font:500 18px/1.6 "Baloo Bhaijaan 2",Tahoma,sans-serif;overflow-x:clip;-webkit-tap-highlight-color:transparent}
button,input{font:inherit;color:inherit}button{cursor:pointer;touch-action:manipulation}
:focus-visible{outline:4px solid var(--or);outline-offset:2px}
[hidden]{display:none!important}
#sc{position:relative;height:190px;overflow:hidden;background:var(--sky,#8ed6e6)}
#sc svg{position:absolute;inset:0;width:100%;height:100%}
#hd{position:absolute;inset:12px 14px auto;display:flex;justify-content:space-between;gap:10px;align-items:flex-start;z-index:2}
#hd h1{margin:0;font-size:clamp(22px,5.6vw,34px);line-height:1.15;font-weight:800;color:var(--tc,#17333b)}#hd small{display:block;font-size:15px;font-weight:700}
#snd{flex:none;width:46px;height:46px;border-radius:50%;border:3px solid #17333b;background:#fff;font-size:20px;line-height:1;padding:0}
#hero,#goal{position:absolute;bottom:14px;font-size:50px;line-height:1;z-index:1}#goal{left:14px}
#hero{right:calc(14px + (100% - 150px)*var(--p,0));transition:right .9s cubic-bezier(.4,1.3,.6,1)}
#hero span{display:block;animation:bob 1.6s infinite}
#ga{max-width:760px;margin:auto;padding:16px 14px 40px}
.info{display:flex;justify-content:space-between;gap:10px;font-weight:700;margin-bottom:8px;flex-wrap:wrap}
h2{font-size:clamp(20px,5.2vw,27px);line-height:1.4;margin:4px 0 14px;text-align:center;font-weight:800;text-wrap:balance;overflow-wrap:anywhere}
.big{display:inline-flex;align-items:center;justify-content:center;gap:8px;text-decoration:none;min-height:54px;padding:8px 24px;border-radius:16px;border:0;background:var(--or);color:#fff;font-weight:800;font-size:20px;box-shadow:0 5px 0 #a83a12}.big:active{transform:translateY(4px);box-shadow:none}
.big.t{background:var(--teal);box-shadow:0 5px 0 #12565b}.big.w{background:#fff;color:var(--ink);box-shadow:0 5px 0 #b9cfd0;border:2px solid #b9cfd0}
.mid{text-align:center;display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:18px}
.ops{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr))}
.op{min-height:64px;padding:10px 16px;border-radius:18px;border:3px solid var(--teal);background:var(--card);font-weight:700;text-align:center;box-shadow:0 5px 0 var(--teal);overflow-wrap:anywhere}
.op:active{transform:translateY(3px)}
.bad{border-color:var(--no)!important;background:#fbe0d8!important;color:#7d2410!important;opacity:.75}.good{border-color:var(--ok)!important;background:#d8f2dd!important;color:#14522a!important}
.shake{animation:shake .45s}.pop{animation:pop .45s}
#fb{margin-top:16px;border-radius:18px;padding:12px 16px;font-weight:600;background:#fbe0d8;color:#6d1f0d;animation:inn .3s}#fb.y{background:#d8f2dd;color:#14522a}#fb b{display:block;font-size:20px}
#fb .big{margin-top:10px}
.sky{position:relative;height:min(56vh,400px);border-radius:22px;background:linear-gradient(#bfe9f5,#f2fbf6);overflow:hidden;display:grid;grid-template-columns:repeat(2,1fr);place-items:center;padding:8px}
.bl{width:min(150px,40vw);height:min(160px,24vh);border:0;border-radius:50% 50% 48% 48%/46% 46% 56% 56%;color:#fff;font-weight:800;padding:12px;line-height:1.3;position:relative;animation:flo 3.4s ease-in-out infinite;box-shadow:inset -12px -12px 0 #0002,inset 12px 14px 0 #fff3;overflow-wrap:anywhere;font-size:17px}
.bl::after{content:"";position:absolute;top:100%;left:50%;height:34px;border-left:2px solid #17333b88}.bl.gone{transform:scale(1.5);opacity:0;transition:.25s;animation:none;pointer-events:none}
.gr{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(92px,1fr))}
.bx{aspect-ratio:1;border:0;border-radius:18px;color:#fff;font-weight:800;font-size:30px;position:relative;box-shadow:0 6px 0 #0003;display:grid;place-items:center}
.bx::before{content:"";position:absolute;inset:0 calc(50% - 7px);background:#fff6}.bx::after{content:"";position:absolute;inset:26% 0 auto;height:13px;background:#fff6}.bx span{z-index:1;background:#17333b;border-radius:50%;width:46px;height:46px;display:grid;place-items:center;font-size:23px}
.bx.done{background:#e9e1cf!important;box-shadow:none;font-size:40px}.bx.done::before,.bx.done::after{display:none}
#wh{position:relative;width:min(340px,86vw);margin:14px auto}#wh svg{display:block;transition:transform 3.2s cubic-bezier(.12,.75,.15,1)}#wh::before{content:"";position:absolute;top:-10px;left:calc(50% - 15px);border:15px solid transparent;border-top:28px solid var(--or);z-index:2}
.field{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;background:#9bd48f;border-radius:22px;padding:14px 10px}
.hole{height:128px;position:relative;overflow:hidden;border-radius:0 0 50% 50%/0 0 30px 30px}.hole::after{content:"";position:absolute;inset:auto 6% 0;height:24px;background:#5b3520;border-radius:50%}
.mo{position:absolute;inset:auto 0 10px;transform:translateY(120%);transition:transform .3s;border:0;background:none;padding:0;z-index:1;width:100%}.mo.up{transform:none}.mo i{font-style:normal;font-size:40px;display:block;line-height:1}.mo span{display:block;background:#fff;border:2px solid #17333b;border-radius:10px;font-size:15px;font-weight:700;line-height:1.25;padding:4px;overflow-wrap:anywhere}
.two{display:grid;grid-template-columns:1fr 1fr;gap:12px}.two>div{display:grid;gap:10px;align-content:start}
.two .op{min-height:62px;padding:8px;font-size:17px}.sel{background:var(--sun)!important}
.mem{display:grid;grid-template-columns:repeat(auto-fit,minmax(98px,1fr));gap:10px}.mc{height:112px;border-radius:16px;border:3px solid #17333b;background:var(--teal);color:#fff;font-weight:700;font-size:16px;line-height:1.3;padding:6px;overflow:hidden;overflow-wrap:anywhere}.mc:not(.f){font-size:34px}.mc.f{background:#fff;color:var(--ink)}
.flip{width:100%;min-height:250px;border-radius:24px;border:4px solid var(--teal);background:#fff;font-size:clamp(22px,6vw,32px);font-weight:800;padding:20px;overflow-wrap:anywhere}.flip.b{background:var(--teal);color:#fff}
#tk{font-size:24px;font-weight:800;padding:14px 22px;border-radius:18px;background:var(--sun);border:3px solid #17333b;margin:6px auto 18px;width:fit-content;max-width:100%;text-align:center;touch-action:none;cursor:grab;position:relative;z-index:3;user-select:none;-webkit-user-select:none}
.bins{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}.bin{min-height:150px;border-radius:14px 14px 34px 34px;border:4px dashed #fff9;color:#fff;font-weight:800;padding:12px 8px;font-size:19px;display:flex;flex-direction:column;align-items:center;gap:4px}.bin i{font-style:normal;font-size:40px;line-height:1.1}.bin small{font-size:14px;font-weight:600;line-height:1.35}
.st{display:grid;gap:10px}.st .op{display:flex;gap:10px;align-items:center;text-align:start}.st .op b{flex:none;width:36px;height:36px;border-radius:50%;background:var(--soft);display:grid;place-items:center}
.sl{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:14px 0}.sl>*{width:50px;height:56px;border-radius:12px;font-size:26px;font-weight:800;display:grid;place-items:center;padding:0}.sl i{font-style:normal;border:3px dashed var(--teal);background:#fff}.sl i.sp{border:0;background:none;width:18px}.sl button{border:0;background:var(--teal);color:#fff;box-shadow:0 4px 0 #12565b}.sl button:disabled{opacity:.25;box-shadow:none}
.kb>*{width:44px;height:48px;font-size:22px}
.ws{display:grid;gap:3px;max-width:480px;margin:0 auto 14px;user-select:none;-webkit-user-select:none}.ws button{aspect-ratio:1;border:0;border-radius:7px;background:#fff;font-weight:800;font-size:clamp(16px,5vw,24px);padding:0;line-height:1}.ws .fnd{background:#8fd6a0}
.wl{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.wl span{background:var(--soft);border-radius:12px;padding:4px 12px;font-weight:700}.wl .x{background:#8fd6a0}
.end{text-align:center;padding-top:10px}.end .n{font-size:64px;font-weight:800;line-height:1.1;color:var(--teal)}.end .s{font-size:44px;letter-spacing:6px}
.cf{position:fixed;top:-20px;width:12px;height:16px;z-index:9;animation:fall 2.8s linear forwards;pointer-events:none}
/* الاختبار */
.ex #sc{display:none}.sheet{max-width:760px;margin:0 auto;padding:0 14px 40px}
.top{background:var(--teal);color:#fff}.top>div{max-width:760px;margin:auto;padding:22px 16px}.top h1{margin:0;font-size:clamp(26px,7vw,40px);line-height:1.2;font-weight:800}.top p{margin:4px 0 0;font-weight:600}
.cd{background:var(--card);border:2px solid #cfe3e2;border-radius:18px;padding:16px;margin-top:14px}.cd h2{text-align:start;margin-top:0}
.cd label{display:block;font-weight:700;margin-bottom:12px}.cd input[type=text]{width:100%;min-height:50px;border:2px solid var(--teal);border-radius:12px;padding:6px 14px;background:#fff;margin-top:4px;font-size:18px}
.cd .ops{grid-template-columns:1fr}.cd .op{text-align:start;box-shadow:none;display:flex;gap:12px;align-items:center}.cd .op b{flex:none;width:36px;height:36px;border-radius:50%;background:var(--soft);display:grid;place-items:center}.cd .op[aria-pressed=true]{background:var(--teal);color:#fff}.cd .op[aria-pressed=true] b{background:#fff;color:var(--ink)}
.nav{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.nav button{width:44px;height:44px;border-radius:12px;border:2px solid var(--teal);background:#fff;font-weight:700;padding:0}.nav .a{background:var(--soft)}.nav [aria-current]{background:var(--sun);border-color:#17333b}
.bar{position:sticky;top:0;background:var(--bg);display:flex;justify-content:space-between;gap:10px;padding:10px 0;font-weight:800;z-index:3}.late{color:var(--no)}
.rv{border-inline-start:8px solid var(--ok)}.rv.n{border-color:var(--no)}.rv p{margin:4px 0}
footer{text-align:center;font-weight:700;padding:0 0 24px;color:#49656c}
@keyframes bob{50%{transform:translateY(-8px)}}@keyframes flo{50%{transform:translateY(-14px) rotate(2deg)}}@keyframes shake{20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}@keyframes pop{40%{transform:scale(1.08)}}@keyframes inn{from{opacity:0;transform:translateY(14px)}}@keyframes fall{to{transform:translate(var(--x),105vh) rotate(700deg)}}
@media(max-width:520px){.hole{height:124px}.field{padding:12px 6px;gap:6px}#sc{height:170px}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}`;
const E=(t,p={},...k)=>{const e=document.createElement(t);for(const[a,v]of Object.entries(p))a==='style'?e.style.cssText=v:a==='data'?Object.assign(e.dataset,v):a.startsWith('aria')||a==='role'?e.setAttribute(a.replace('aria','aria-').toLowerCase().replace('--','-'),v):e[a]=v;e.append(...k.filter(x=>x!=null));return e};
const T=x=>String(x??''),N=n=>Number(n).toLocaleString('ar-EG');
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const COL=['#e2592a','#1f7f86','#8a4fa3','#2f8f4a','#c4841a','#2b6cb0','#c23a6b','#17333b'];
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let mute=false,ac;
const tone=(f,t=0,d=.16,ty='triangle',v=.16)=>{if(mute)return;try{ac??=new(window.AudioContext||webkitAudioContext)();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d)}catch{}};
const S={ok(){[523,659,784].forEach((f,i)=>tone(f,i*.09))},no(){tone(220,0,.2,'sawtooth',.08);tone(165,.15,.25,'sawtooth',.08)},tap(){tone(440,0,.06)},win(){[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,i*.13,.25))}};
const party=()=>{for(let i=0;i<46;i++){const c=E('i',{className:'cf',style:`left:${Math.random()*100}vw;background:${COL[i%8]};--x:${Math.random()*160-80}px;animation-delay:${Math.random()*.9}s`});document.body.append(c);setTimeout(()=>c.remove(),4200)}};
const PRAISE=['برافو عليك!','شطور!','إجابة ممتازة!','عاش يا بطل!','جامد جدًا!'],TRY=['قربت! جرّب تاني','مش دي، فكّر تاني','ولا يهمك، حاول تاني'];
const any=a=>a[Math.random()*a.length|0];
const norm=s=>T(s).trim().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\p{L}\p{N}.+\- ]/gu,' ').replace(/\s+/g,' ').trim().toLowerCase();
const bare=s=>norm(s).split(' ').map(w=>w.length>4?w.replace(/^ال/,''):w).join(' ');
const wa=t=>'https://wa.me/?text='+encodeURIComponent(t);
let D,ga,hits=0,total=0,run=0;

const THEME={garden:['#8ed6e6','<path d="M0 140Q90 92 200 128T420 118T800 130V200H0Z" fill="#a8d99a"/><path d="M0 166Q120 140 300 160T800 150V200H0Z" fill="#5fae5b"/><circle cx="400" cy="46" r="30" fill="#ffc53d"/><g fill="#fff"><circle cx="160" cy="70" r="13"/><circle cx="180" cy="62" r="18"/><circle cx="202" cy="71" r="12"/></g>'],
space:['#1c2b5a','<g fill="#fff"><circle cx="60" cy="90" r="2"/><circle cx="150" cy="60" r="3"/><circle cx="240" cy="110" r="2"/><circle cx="330" cy="70" r="2"/><circle cx="470" cy="100" r="3"/><circle cx="600" cy="50" r="2"/><circle cx="700" cy="110" r="3"/></g><circle cx="400" cy="62" r="26" fill="#f2a65a"/><ellipse cx="400" cy="62" rx="46" ry="9" fill="none" stroke="#ffe1b5" stroke-width="5"/><path d="M0 164Q200 132 400 160T800 152V200H0Z" fill="#8c93c9"/><g fill="#6f76b0"><ellipse cx="180" cy="176" rx="24" ry="7"/><ellipse cx="560" cy="180" rx="30" ry="8"/></g>','#fff'],
sea:['#bfeaf2','<circle cx="400" cy="50" r="28" fill="#ffc53d"/><path d="M0 122q50-20 100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0V200H0Z" fill="#48b3ba"/><path d="M0 156q50-18 100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0V200H0Z" fill="#1f7f86"/>'],
lab:['#ffe9c2','<path d="M0 158H800V200H0Z" fill="#1f7f86"/><g opacity=".9"><path d="M392 62h22v34l26 52a8 8 0 0 1-8 10h-58a8 8 0 0 1-8-10l26-52z" fill="#fff"/><path d="M382 118h42l15 30a7 7 0 0 1-7 10h-58a7 7 0 0 1-7-10z" fill="#e2592a"/><rect x="250" y="70" width="18" height="88" rx="9" fill="#fff"/><rect x="250" y="112" width="18" height="46" rx="9" fill="#8a4fa3"/><rect x="284" y="86" width="18" height="72" rx="9" fill="#fff"/><rect x="284" y="124" width="18" height="34" rx="9" fill="#2f8f4a"/></g>'],
desert:['#ffd9a0','<circle cx="400" cy="54" r="30" fill="#ff9d42"/><path d="M470 160l80-82 80 82z" fill="#d99a4e"/><path d="M550 78l80 82h-52z" fill="#b97c3d"/><path d="M0 150Q180 116 380 150T800 142V200H0Z" fill="#edbd72"/>']};

function shell(){
  document.head.append(E('style',{textContent:css}));
  document.body.replaceChildren();
}
function scene(){
  const[sky,svg,tc]=THEME[D.theme]||THEME.garden,sn=E('button',{id:'snd',type:'button',ariaLabel:'تشغيل أو إيقاف الصوت',textContent:mute?'🔇':'🔊',onclick(){mute=!mute;sn.textContent=mute?'🔇':'🔊'}});
  const s=E('header',{id:'sc',style:`--sky:${sky};--tc:${tc||'#17333b'}`});s.innerHTML=`<svg viewBox="0 0 800 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${svg}</svg>`;
  s.append(E('div',{id:'hd'},E('h1',{},T(D.title),D.sub?E('small',{textContent:T(D.sub)}):null),sn),E('div',{id:'goal',textContent:T(D.goal||'🏆').slice(0,8)}),E('div',{id:'hero'},E('span',{textContent:T(D.hero||'🧒').slice(0,8)})));
  return s;
}
const go=p=>document.getElementById('sc').style.setProperty('--p',Math.min(1,Math.max(0,p)));
function fb(ok,txt,next,label='التالي'){
  document.getElementById('fb')?.remove();
  const b=E('div',{id:'fb',className:ok?'y':'',role:'status'},E('b',{textContent:ok?any(PRAISE):any(TRY)}),T(txt));
  if(next){const n=E('button',{className:'big t',textContent:label,onclick(){b.remove();next()}});b.append(E('div',{},n));ga.append(b);n.focus({preventScroll:true})}else ga.append(b);
  b.scrollIntoView({block:'nearest',behavior:'smooth'});
}
const info=(i,n)=>E('div',{className:'info'},E('span',{textContent:`${N(i)} من ${N(n)}`}),E('span',{textContent:'⭐ '+N(hits)}));
function end(){
  go(1);S.win();party();const f=total?hits/total:1,st=f>=.9?3:f>=.6?2:1;
  ga.replaceChildren(E('div',{className:'end'},E('div',{className:'s',textContent:'⭐'.repeat(st)+'☆'.repeat(3-st)}),E('h2',{textContent:f>=.9?'بطل! خلّصت اللعبة بامتياز':f>=.6?'شاطر! فاضل لك حبة صغيرين':'كويس إنك كمّلت، العب تاني وهتبقى أحسن'}),E('div',{className:'n',textContent:`${N(hits)} / ${N(total)}`}),E('p',{textContent:'صح من أول مرة'}),
    E('div',{className:'mid'},E('button',{className:'big',textContent:'العب تاني',onclick:start}),E('a',{className:'big w',target:'_blank',rel:'noopener',href:wa(`لعبت «${T(D.title)}» وجاوبت ${N(hits)} من ${N(total)} صح من أول مرة! ⭐`),textContent:'ابعت نتيجتك واتساب'}))));
}
/* سؤال اختيار واحد: كل ألعاب الأسئلة بتستخدمه */
function judge(q,done){
  let first=true,over=false;
  return (i,el)=>{
    if(over||el.classList.contains('bad'))return;
    if(i===q.a){over=true;if(first)hits++;S.ok();el.classList.add('good','pop');done(true,el);fb(true,q.w,()=>done('next'))}
    else{first=false;S.no();el.classList.add('bad','shake');fb(false,q.no?.[i]||'');done(false,el)}
  };
}
const order4=q=>q.o.length===2&&/^(صح|صواب)/.test(q.o[0])?[0,1]:mix(q.o.map((_,i)=>i));
function plain(q,next,head){
  const J=judge(q,s=>s==='next'&&next());
  ga.replaceChildren(...[head,E('h2',{textContent:q.q}),E('div',{className:'ops'},...order4(q).map(i=>{const b=E('button',{className:'op',textContent:T(q.o[i]),onclick:()=>J(i,b)});return b}))].filter(Boolean));
}
const G={
  quest(){const Q=D.q;total=Q.length;let k=0;const step=()=>{go(k/Q.length);k<Q.length?plain(Q[k],()=>{k++;step()},info(k+1,Q.length)):end()};step()},
  tf(){G.quest()},
  balloon(){const Q=D.q;total=Q.length;let k=0;const step=()=>{go(k/Q.length);if(k>=Q.length)return end();const q=Q[k],J=judge(q,(s,el)=>{if(s==='next'){k++;step()}else if(s===false){el.classList.add('gone')}});
    ga.replaceChildren(info(k+1,Q.length),E('h2',{textContent:q.q}),E('div',{className:'sky'},...order4(q).map((i,n)=>{const b=E('button',{className:'bl',style:`background:${COL[(n+k)%7]};animation-delay:${-n*.8}s`,textContent:T(q.o[i]),onclick:()=>J(i,b)});return b})))};step()},
  boxes(){const Q=D.q,ok=new Set();total=Q.length;const board=()=>{go(ok.size/Q.length);if(ok.size===Q.length)return end();
    ga.replaceChildren(info(ok.size,Q.length),E('h2',{textContent:'اختار صندوق وافتحه'}),E('div',{className:'gr'},...Q.map((q,i)=>E('button',{className:'bx'+(ok.has(i)?' done':''),style:`background:${COL[i%8]}`,disabled:ok.has(i),ariaLabel:'صندوق '+(i+1),onclick(){S.tap();plain(q,()=>{ok.add(i);board()},E('div',{className:'info'},E('span',{textContent:'صندوق رقم '+N(i+1)}),E('span',{textContent:'⭐ '+N(hits)})))}},ok.has(i)?'⭐':E('span',{textContent:N(i+1)})))))};board()},
  wheel(){const Q=D.q,left=Q.map((_,i)=>i);total=Q.length;let rot=0;const board=()=>{go(1-left.length/Q.length);if(!left.length)return end();
    const n=left.length,a=2*Math.PI/n,P=(t,r)=>[170+r*Math.sin(t),170-r*Math.cos(t)].map(v=>v.toFixed(1)).join(' ');
    const w=E('div',{id:'wh'});w.innerHTML=`<svg viewBox="0 0 340 340">${left.map((q,i)=>`${n===1?`<circle cx="170" cy="170" r="162" fill="${COL[q%8]}"/>`:`<path d="M170 170L${P(i*a,162)}A162 162 0 ${a>Math.PI?1:0} 1 ${P((i+1)*a,162)}Z" fill="${COL[q%8]}" stroke="#fff" stroke-width="3"/>`}<text x="${P((i+.5)*a,112).split(' ')[0]}" y="${P((i+.5)*a,112).split(' ')[1]}" fill="#fff" font-size="30" font-weight="800" text-anchor="middle" dominant-baseline="central">${N(q+1)}</text>`).join('')}<circle cx="170" cy="170" r="28" fill="#fff" stroke="#17333b" stroke-width="5"/></svg>`;
    const sv=w.firstChild;const b=E('button',{className:'big',textContent:'لف العجلة',async onclick(){b.disabled=true;const me=run,i=Math.random()*n|0;rot=360*5-((i+.5)*a*180/Math.PI);for(let t=0;t<14;t++)tone(500+t*12,t*t*.014,.05);sv.style.transform=`rotate(${rot}deg)`;await wait(matchMedia('(prefers-reduced-motion:reduce)').matches?300:3400);if(me!==run)return;const q=left[i];plain(Q[q],()=>{left.splice(left.indexOf(q),1);board()},E('div',{className:'info'},E('span',{textContent:'سؤال رقم '+N(q+1)}),E('span',{textContent:'⭐ '+N(hits)})))}});
    ga.replaceChildren(info(Q.length-n,Q.length),w,E('div',{className:'mid'},b))};board()},
  mole(){const Q=D.q;total=Q.length;let k=0,tm;const step=()=>{clearInterval(tm);go(k/Q.length);if(k>=Q.length)return end();const q=Q[k],me=run;let out=new Set(),stop=false;
    const J=judge(q,(s,el)=>{if(s==='next'){k++;step()}else if(s){stop=true;clearInterval(tm)}else out.add(+el.dataset.i)});
    const an=['🐹','🐰','🐸','🐵','🐱','🐶'],hs=[...Array(6)].map(()=>E('div',{className:'hole'}));
    const show=()=>{if(me!==run||!ga.contains(hs[0]))return clearInterval(tm);if(stop)return;const pos=mix([0,1,2,3,4,5]);hs.forEach(h=>h.replaceChildren());q.o.forEach((o,i)=>{if(out.has(i))return;const b=E('button',{className:'mo',data:{i},onclick:()=>J(i,b)},E('span',{textContent:T(o)}),E('i',{textContent:an[(i+k)%6]}));hs[pos[i]].append(b);requestAnimationFrame(()=>requestAnimationFrame(()=>b.classList.add('up')))})};
    ga.replaceChildren(info(k+1,Q.length),E('h2',{textContent:q.q}),E('div',{className:'field'},...hs));show();tm=setInterval(show,4200)};step()},
  match(){const P=D.pairs;total=P.length;const chunk=[];for(let i=0;i<P.length;i+=6)chunk.push(P.slice(i,i+6));if(chunk.length>1&&chunk.at(-1).length<2)chunk.at(-2).push(...chunk.pop());let c=0,ok=0;
    const board=()=>{if(c>=chunk.length)return end();const S1=chunk[c],bad=new Set();let pick=null,left=S1.length;const bar=E('div',{},info(ok,total));
      const tap=(b,side,i)=>{if(b.classList.contains('good'))return;S.tap();if(!pick||pick.side===side){pick?.b.classList.remove('sel');pick={b,side,i};b.classList.add('sel');return}
        const o=pick;pick=null;o.b.classList.remove('sel');const l=side==='l'?i:o.i,r=side==='l'?o.i:i;
        if(l===r||T(S1[l].r)===T(S1[r].r)){for(const x of[b,o.b]){x.classList.add('good','pop');x.disabled=true;x.style.borderColor=COL[ok%7]}if(!bad.has(l))hits++;ok++;S.ok();bar.replaceChildren(info(ok,total));go(ok/total);document.getElementById('fb')?.remove();if(!--left)fb(true,'وصّلت كله صح!',()=>{c++;board()})}
        else{bad.add(l);S.no();for(const x of[b,o.b]){x.classList.add('shake');setTimeout(()=>x.classList.remove('shake'),450)}}};
      const col=(side,ids)=>E('div',{},...ids.map(i=>{const b=E('button',{className:'op',textContent:T(S1[i][side]),onclick:()=>tap(b,side,i)});return b}));const ids=S1.map((_,i)=>i);
      ga.replaceChildren(bar,E('h2',{textContent:'وصّل كل واحدة باللي يناسبها'}),E('div',{className:'two'},col('l',mix(ids)),col('r',mix(ids))))};board()},
  memory(){const P=D.pairs.slice(0,8);total=P.length;let open=[],ok=0,busy=false;const seen=new Set(),missed=new Set(),bar=E('div',{},info(0,total));
    const cards=mix(P.flatMap((p,i)=>[{i,t:p.l,s:'l'},{i,t:p.r,s:'r'}])).map((c,n)=>{const b=E('button',{className:'mc',textContent:'؟',ariaLabel:'كارت '+(n+1),async onclick(){if(busy||b.classList.contains('f'))return;S.tap();b.classList.add('f','pop');b.textContent=T(c.t);b.setAttribute('aria-label',T(c.t));open.push({b,c});if(open.length<2)return;busy=true;const[x,y]=open;open=[];const me=run;
      if(x.c.i===y.c.i){ok++;if(!missed.has(c.i))hits++;S.ok();x.b.classList.add('good');y.b.classList.add('good');bar.replaceChildren(info(ok,total));go(ok/total);busy=false;if(ok===total)fb(true,'لقيت كل الكروت!',end,'النتيجة')}
      else{for(const z of[x,y]){if(seen.has(z.b))missed.add(z.c.i);seen.add(z.b)}await wait(1300);if(me!==run)return;S.no();for(const z of[x,y]){z.b.classList.remove('f','pop');z.b.textContent='؟'}busy=false}}});return b});
    ga.replaceChildren(bar,E('h2',{textContent:'اقلب كارتين وهات كل اتنين مع بعض'}),E('div',{className:'mem'},...cards))},
  flash(){const P=D.pairs;total=P.length;let q=P.map((_,i)=>i),ok=0;const again=new Set();const step=()=>{go(ok/total);if(!q.length)return end();const i=q[0],p=P[i];let back=false;const mid=E('div',{className:'mid',hidden:true},E('button',{className:'big t',textContent:'عرفتها',onclick(){S.ok();q.shift();ok++;if(!again.has(i))hits++;step()}}),E('button',{className:'big',textContent:'لسه، رجّعها لي',onclick(){S.tap();again.add(i);q.push(q.shift());step()}}));
      const c=E('button',{className:'flip',textContent:T(p.l),onclick(){S.tap();back=!back;c.classList.toggle('b',back);c.textContent=T(back?p.r:p.l);c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop');mid.hidden=false}});
      ga.replaceChildren(info(ok+1,total),E('h2',{textContent:'فكّر في الإجابة، وبعدين اقلب الكارت'}),c,mid)};step()},
  sort(){const I=mix(D.items),B=D.groups;total=I.length;let k=0;const inn=B.map(()=>[]);const step=()=>{go(k/total);if(k>=total)return end();const it=I[k];let first=true,over=false;
      const bins=B.map((g,i)=>E('button',{className:'bin',style:`background:${COL[i%8]}`,onclick:()=>drop(i)},E('i',{textContent:T(g.e||'🧺').slice(0,8)}),T(g.n),E('small',{textContent:inn[i].join('، ')})));
      const drop=i=>{if(over)return;if(i===it.g){over=true;if(first)hits++;inn[i].push(T(it.t));S.ok();tk.style.visibility='hidden';bins[i].classList.add('pop');bins[i].lastChild.textContent=inn[i].join('، ');fb(true,it.w,()=>{k++;step()})}else{first=false;S.no();bins[i].classList.remove('shake');void bins[i].offsetWidth;bins[i].classList.add('shake');fb(false,it.no||'')}};
      const tk=E('div',{id:'tk',textContent:(it.e?it.e+' ':'')+T(it.t)});let s;
      tk.onpointerdown=e=>{if(over)return;s=[e.clientX,e.clientY];tk.setPointerCapture(e.pointerId)};tk.onpointermove=e=>{if(s)tk.style.transform=`translate(${e.clientX-s[0]}px,${e.clientY-s[1]}px)`};
      tk.onpointerup=tk.onpointercancel=e=>{if(!s)return;const mv=Math.hypot(e.clientX-s[0],e.clientY-s[1]);s=null;tk.style.transform='';if(mv<12)return;const i=bins.findIndex(b=>{const r=b.getBoundingClientRect();return e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top-20&&e.clientY<r.bottom});if(i>=0)drop(i)};
      ga.replaceChildren(info(k+1,total),E('h2',{textContent:D.ask||'اسحبها للمكان الصح، أو اضغط على مكانها'}),tk,E('div',{className:'bins'},...bins))};step()},
  order(){const O=D.orders;total=O.length;let k=0;const step=()=>{go(k/total);if(k>=total)return end();const o=O[k];let n=0,first=true;let ids=mix(o.steps.map((_,i)=>i));if(ids.length>1&&ids.every((x,i)=>x===i))ids.reverse();
      ga.replaceChildren(info(k+1,total),E('h2',{textContent:o.q}),E('div',{className:'st'},...ids.map(i=>{const m=E('b',{textContent:'؟'}),b=E('button',{className:'op',onclick(){if(b.disabled)return;if(i===n||T(o.steps[i])===T(o.steps[n])){n++;m.textContent=N(n);b.classList.add('good');b.disabled=true;S.ok();document.getElementById('fb')?.remove();if(n===ids.length){if(first)hits++;fb(true,o.w,()=>{k++;step()})}}else{first=false;S.no();b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');fb(false,n?'فيه خطوة تانية بتيجي قبلها.':'مش دي أول خطوة.')}}},m,T(o.steps[i]));return b})))};step()},
  letters(){const W=D.words;total=W.length;let k=0;const step=()=>{go(k/total);if(k>=total)return end();const w=W[k],L=[...T(w.w).trim()],real=L.map((c,i)=>i).filter(i=>L[i]!==' ');let n=0,first=true;const slots=L.map(c=>E('i',{className:c===' '?'sp':''}));let ids=mix(real);if(ids.length>2&&ids.every((x,i)=>x===real[i]))ids.reverse();
      ga.replaceChildren(info(k+1,total),E('h2',{textContent:w.c}),E('div',{className:'sl'},...slots),E('div',{className:'sl'},...ids.map(i=>{const b=E('button',{textContent:L[i],onclick(){if(L[i]===L[real[n]]){slots[real[n]].textContent=L[i];slots[real[n]].classList.add('good');n++;b.disabled=true;if(n<real.length)S.tap();document.getElementById('fb')?.remove();if(n===real.length){if(first)hits++;S.ok();fb(true,T(w.w)+(w.w2?': '+w.w2:''),()=>{k++;step()})}}else{first=false;S.no();b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake')}}});return b})))};step()},
  guess(){const W=D.words;total=W.length;let k=0;const same=c=>c.replace(/[أإآ]/,'ا').replace('ى','ي').replace('ؤ','و').replace('ئ','ي');const step=()=>{go(k/total);if(k>=total)return end();const w=W[k],L=[...T(w.w).trim()];let life=6,over=false;const slots=L.map(c=>E('i',{className:c===' '?'sp':''})),hp=E('div',{className:'s',style:'text-align:center;font-size:28px',role:'status'});const hh=()=>{hp.textContent='❤️'.repeat(life)+'🤍'.repeat(6-life)};hh();const got=new Set([' ']);
      const kb=E('div',{className:'sl kb'},...[...'ابتثجحخدذرزسشصضطظعغفقكلمنهويةء'].map(c=>E('button',{textContent:c,onclick(e){const b=e.currentTarget;if(over)return;b.disabled=true;if(L.some(x=>same(x)===c)){S.tap();got.add(c);L.forEach((x,i)=>{if(same(x)===c)slots[i].textContent=x});if(L.every(x=>got.has(same(x)))){over=true;hits++;S.ok();slots.forEach(s=>s.classList.add('good'));fb(true,T(w.w),()=>{k++;step()})}}else{life--;hh();S.no();if(!life){over=true;L.forEach((x,i)=>slots[i].textContent=x);fb(false,'الكلمة كانت: '+T(w.w),()=>{k++;step()})}}}})));
      ga.replaceChildren(info(k+1,total),E('h2',{textContent:w.c}),hp,E('div',{className:'sl'},...slots),kb)};step()},
  search(){const W=D.words.map(w=>({...w,L:[...T(w.w).replace(/[\s\u064B-\u0652\u0640]/g,'')]})).filter(w=>w.L.length>1&&w.L.length<=10).slice(0,10).sort((a,b)=>b.L.length-a.L.length);if(!W.length)return G.letters();const Z=Math.max(8,Math.min(10,Math.max(...W.map(w=>w.L.length))+1));let g,put;
      for(let t=0;t<60;t++){g=Array(Z*Z).fill('');put=[];for(const w of W){let ok=false;for(let q=0;q<150&&!ok;q++){const v=Math.random()<.5,m=Z-w.L.length+1,r=Math.random()*(v?m:Z)|0,c=Math.random()*(v?Z:m)|0,at=w.L.map((_,i)=>v?(r+i)*Z+c:r*Z+c+i);if(at.every((p,i)=>!g[p]||g[p]===w.L[i])){at.forEach((p,i)=>g[p]=w.L[i]);put.push({w,at});ok=true}}}if(put.length===W.length)break}
      total=put.length;const ab=[...'ابتجحدرزسشصطعفقكلمنهوي'];let from=null,ok=0;const bar=E('div',{},info(0,total)),li=E('div',{className:'wl'},...put.map(p=>E('span',{textContent:T(p.w.c||p.w.w)})));
      const cells=g.map((c,i)=>E('button',{textContent:c||any(ab),data:{i},ariaLabel:c||'حرف'})),grid=E('div',{className:'ws',style:`grid-template-columns:repeat(${Z},1fr)`},...cells);const line=(a,b)=>{const ra=a/Z|0,rb=b/Z|0,ca=a%Z,cb=b%Z;if(ra!==rb&&ca!==cb)return null;const n=Math.max(Math.abs(ra-rb),Math.abs(ca-cb)),d=(b-a)/(n||1);return[...Array(n+1)].map((_,i)=>a+d*i)};
      const paint=l=>cells.forEach((c,i)=>c.classList.toggle('sel',!!l?.includes(i)));const miss=()=>{S.no();paint()};
      const tryit=(a,b)=>{const l=line(a,b);if(!l)return miss();const p=put.find(p=>!p.ok&&p.at.length===l.length&&(p.at.every((x,i)=>x===l[i])||p.at.every((x,i)=>x===l[l.length-1-i])));if(!p)return miss();p.ok=1;ok++;hits++;paint();p.at.forEach(i=>cells[i].classList.add('fnd'));const s=li.children[put.indexOf(p)];s.className='x';s.textContent=T(p.w.w)+' ✓';S.ok();bar.replaceChildren(info(ok,total));go(ok/total);if(ok===total)fb(true,'لقيت كل الكلمات!',end,'النتيجة')};
      let drag=null;const at=e=>{const x=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('.ws button');return x?+x.dataset.i:null};grid.style.touchAction='none';
      grid.onpointerdown=e=>{const i=at(e);if(i==null)return;drag=i;if(from==null)paint([i])};grid.onpointermove=e=>{if(drag==null)return;const i=at(e);if(i!=null&&i!==drag){from=null;paint(line(drag,i)||[drag])}};
      const up=e=>{if(drag==null)return;const i=at(e),d=drag;drag=null;if(i==null){from=null;return paint()}if(i!==d)return tryit(d,i);if(from==null||from===i){from=i;S.tap();paint([i])}else{const f=from;from=null;tryit(f,i)}};grid.onpointerup=up;grid.onpointercancel=()=>{drag=from=null;paint()};
      ga.replaceChildren(bar,E('h2',{textContent:'دوّر على الكلمات: اسحب صباعك عليها، أو اضغط أول حرف وآخر حرف'}),grid,li)}
};
function start(){
  run++;hits=0;total=0;document.querySelectorAll('.cf').forEach(x=>x.remove());
  ga=E('main',{id:'ga'});document.body.className='';document.body.replaceChildren(scene(),ga,E('footer',{textContent:T(D.by||'أسماء العزازي')}));
  ga.append(E('div',{className:'end'},E('h2',{textContent:T(D.intro||'جاهز؟ يلا نبدأ!')}),E('button',{className:'big',textContent:'ابدأ اللعبة',onclick(){S.tap();(G[D.form]||G.quest)()}})));
}
/* ===== الاختبار الإلكتروني ===== */
function exam(){
  run++;const me=run,Q=D.q,A=Q.map(()=>null);let k=0,name='',cls='',tm,left=(+D.minutes||0)*60,sent=false;const V=Q.map(q=>q.k==='fill'?null:order4(q));
  const top=()=>E('div',{className:'top'},E('div',{},E('h1',{textContent:T(D.title)}),E('p',{textContent:[D.sub,D.grade].filter(Boolean).map(T).join(' - ')})));
  const box=E('main',{className:'sheet'});document.body.className='ex';document.body.replaceChildren(top(),box,E('footer',{textContent:T(D.by||'أسماء العزازي')}));
  const right=(q,a)=>q.k==='fill'?[].concat(q.a).some(x=>bare(x)===bare(a??'')&&bare(x)):a===q.a,has=a=>a!==null&&T(a).trim()!=='';
  const nm=E('input',{type:'text',id:'nm',autocomplete:'name',maxLength:60}),cl=E('input',{type:'text',id:'cl',maxLength:40}),er=E('p',{role:'status',className:'late'});
  box.append(E('div',{className:'cd'},E('p',{style:'margin-top:0;font-weight:700',textContent:`عدد الأسئلة: ${N(Q.length)}`+(left?` - الزمن: ${N(D.minutes)} دقيقة`:'')}),E('label',{},'اسمك',nm),E('label',{},'المجموعة أو الفصل (اختياري)',cl),er,E('button',{className:'big',textContent:'ابدأ الاختبار',onclick(){name=nm.value.trim();cls=cl.value.trim();if(!name){er.textContent='اكتب اسمك الأول.';nm.focus();return}begin()}})));
  const clock=E('span'),cnt=E('span'),body=E('div');
  const tick=()=>{clock.textContent=left?`⏱ ${N(left/60|0)}:${T(N(left%60)).padStart(2,'٠')}`:'';clock.className=left<60?'late':''};
  function begin(){box.replaceChildren(E('div',{className:'bar'},cnt,clock),body);if(left){const t0=Date.now(),all=left;tick();tm=setInterval(()=>{if(me!==run)return clearInterval(tm);left=Math.max(0,all-((Date.now()-t0)/1000|0));tick();if(!left)finish(true)},500)}show()}
  function show(){const q=Q[k];cnt.textContent=`سؤال ${N(k+1)} من ${N(Q.length)}`;let ans;
    if(q.k==='fill'){const i=E('input',{type:'text',ariaLabel:'الإجابة',value:A[k]??'',autocomplete:'off',placeholder:'اكتب الإجابة هنا',oninput(){A[k]=i.value;dots()}});ans=i}
    else ans=E('div',{className:'ops'},...V[k].map((i,n)=>E('button',{className:'op',ariaPressed:A[k]===i,onclick(){A[k]=i;S.tap();show()}},E('b',{textContent:q.o.length===2?['✓','✗'][n]:'أبجدهو'[n]}),E('span',{textContent:T(q.o[i])}))));
    const nav=E('div',{className:'nav',role:'group',ariaLabel:'أرقام الأسئلة'}),dots=()=>nav.replaceChildren(...Q.map((_,i)=>{const b=E('button',{textContent:N(i+1),className:has(A[i])?'a':'',onclick(){k=i;show()}});if(i===k)b.setAttribute('aria-current','true');return b}));dots();
    const last=k===Q.length-1;body.replaceChildren(E('div',{className:'cd'},E('h2',{textContent:q.q}),ans),E('div',{className:'mid'},k?E('button',{className:'big w',textContent:'السابق',onclick(){k--;show()}}):null,last?E('button',{className:'big',textContent:'سلّم الاختبار',onclick:()=>finish()}):E('button',{className:'big t',textContent:'التالي',onclick(){k++;show()}})),nav)}
  function finish(late){if(sent)return;const m=A.map((a,i)=>has(a)?0:i+1).filter(Boolean);
    if(!late&&m.length&&!body.querySelector('#sure')){body.append(E('div',{id:'fb'},E('b',{id:'sure',textContent:'لسه فيه أسئلة من غير إجابة'}),'أسئلة رقم: '+m.map(N).join('، ')+'. ',E('div',{className:'mid'},E('button',{className:'big t',textContent:'ارجع كمّل',onclick(){k=m[0]-1;show()}}),E('button',{className:'big',textContent:'سلّم كده',onclick:()=>finish(true)}))));body.lastChild.scrollIntoView({block:'nearest'});return}
    sent=true;clearInterval(tm);const ok=Q.map((q,i)=>right(q,A[i])),n=ok.filter(Boolean).length,p=Math.round(n/Q.length*100),gr=p>=85?'امتياز':p>=75?'جيد جدًا':p>=65?'جيد':p>=50?'مقبول':'محتاج مراجعة';if(p>=50){S.win();party()}
    const txt=`نتيجة ${T(D.title)}\nالاسم: ${name}${cls?'\nالمجموعة: '+cls:''}\nالدرجة: ${N(n)} من ${N(Q.length)} (${N(p)}٪)\nالتقدير: ${gr}`;
    const sh=(q,a)=>q.k==='fill'?T(a):T(q.o[a]);
    box.replaceChildren(E('div',{className:'cd end'},E('h2',{style:'text-align:center',textContent:name}),E('div',{className:'n',textContent:`${N(n)} / ${N(Q.length)}`}),E('p',{style:'font-weight:800;font-size:22px;margin:4px',textContent:`${gr} - ${N(p)}٪`}),late===true&&!left&&D.minutes?E('p',{textContent:'الوقت خلص واتسلّم الاختبار.'}):null,E('div',{className:'mid'},E('a',{className:'big',target:'_blank',rel:'noopener',href:wa(txt),textContent:'ابعت النتيجة للمعلمة واتساب'}),E('button',{className:'big w',textContent:'إعادة الاختبار',onclick:exam}))),
      E('h2',{style:'margin-top:26px',textContent:'مراجعة الإجابات'}),...Q.map((q,i)=>E('div',{className:'cd rv'+(ok[i]?'':' n')},E('p',{style:'font-weight:800',textContent:`${N(i+1)}. ${T(q.q)}`}),E('p',{textContent:(ok[i]?'✓ إجابتك: ':'✗ إجابتك: ')+(has(A[i])?sh(q,A[i]):'لم تُجب')}),ok[i]?null:E('p',{style:'font-weight:700',textContent:'الإجابة الصحيحة: '+sh(q,[].concat(q.a)[0])}),q.w?E('p',{textContent:T(q.w)}):null)));scrollTo(0,0)}
}
function boot(d){D=d;D.kind==='exam'?exam():start()}
const read=s=>JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s),c=>c.charCodeAt(0))));
shell();
if(window.PACK)boot(typeof PACK==='string'?read(PACK):PACK);
else{addEventListener('message',e=>{if(e.source===parent&&e.data?.play)boot(e.data.play)});parent.postMessage({ready:1},'*')}
}
