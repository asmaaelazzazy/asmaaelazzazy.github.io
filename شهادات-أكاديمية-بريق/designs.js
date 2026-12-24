// أشكال الشهادات: كل شكل = رسمة خلفية + أماكن الكلام
const W=2048,H=1448,CX=1024;
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const P=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const R=(x,y,w,h,r,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const G=(t,s)=>`<g transform="${t}">${s}</g>`;
const LG=(id,a,x2=0,y2=1)=>`<linearGradient id="${id}" x2="${x2}" y2="${y2}">${a.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const RG=(id,a,e='')=>`<radialGradient id="${id}" ${e}>${a.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
const star=(x,y,r,f,n=5,k=.45,rot=-90)=>`<polygon points="${rep(n*2,i=>{const a=(rot+i*180/n)*Math.PI/180,q=i%2?r*k:r;return (x+q*Math.cos(a)).toFixed(1)+','+(y+q*Math.sin(a)).toFixed(1)+' '})}" fill="${f}"/>`;
const four=s=>s+G(`translate(${W} 0) scale(-1 1)`,s)+G(`translate(0 ${H}) scale(1 -1)`,s)+G(`translate(${W} ${H}) scale(-1 -1)`,s);
const two=s=>s+G(`translate(${W} 0) scale(-1 1)`,s);
const GOLD=[[0,'#f8e3a0'],[.35,'#d9a53a'],[.6,'#f3d27a'],[1,'#b57e1d']];
const badge=(x=118,y=108,w=330,h=258,s='#fff',r=34)=>R(x,y,w,h,r,'#fff',`stroke="${s}" stroke-width="7"`);
const leaf=(x,y,l,a,f,v)=>G(`translate(${x} ${y}) rotate(${a})`,P(`M0 0C${l*.25} ${-l*.32} ${l*.75} ${-l*.3} ${l} 0C${l*.75} ${l*.3} ${l*.25} ${l*.32} 0 0Z`,f)+P(`M${l*.06} 0L${l*.9} 0`,'none',`stroke="${v}" stroke-width="4"`));
const line=(y,w,c)=>P(`M${CX-w/2} ${y}H${CX+w/2}`,'none',`stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 14"`);

const DESIGNS=[
{name:'كحلي وذهبي',bg:()=>`<defs>${LG('g',GOLD,1,1)}${LG('n',[[0,'#2c3f7d'],[1,'#141f47']],1,1)}</defs>`
 +R(0,0,W,H,0,'#fffdf6')
 +G('translate(0 0)',rep(9,i=>C(CX,H/2,140+i*95,'none','stroke="#e9dfc4" stroke-width="2"')))
 +P('M0 0H760C620 150 330 170 0 620Z','url(#g)')+P('M0 0H705C560 130 290 150 0 560Z','url(#n)')
 +P(`M${W} ${H}H${W-760}C${W-620} ${H-150} ${W-330} ${H-170} ${W} ${H-620}Z`,'url(#g)')+P(`M${W} ${H}H${W-705}C${W-560} ${H-130} ${W-290} ${H-150} ${W} ${H-560}Z`,'url(#n)')
 +P(`M${W} 0H${W-330}C${W-250} 80 ${W-120} 100 ${W} 270Z`,'url(#g)')+P(`M${W} 0H${W-290}C${W-215} 65 ${W-100} 85 ${W} 235Z`,'url(#n)')
 +P(`M0 ${H}H330C250 ${H-80} 120 ${H-100} 0 ${H-270}Z`,'url(#g)')+P(`M0 ${H}H290C215 ${H-65} 100 ${H-85} 0 ${H-235}Z`,'url(#n)')
 +R(46,46,W-92,H-92,18,'none','stroke="url(#g)" stroke-width="9"')+R(66,66,W-132,H-132,10,'none','stroke="#d9a53a" stroke-width="2.500"')
 +badge(118,108,330,258,'#d9a53a')
 // ختم
 +G('translate(1740 1130)',P('M-62 60L-104 238L-52 206L-14 250L6 90Z','#c8372d')+P('M62 60L104 238L52 206L14 250L-6 90Z','#a5281f')+star(0,0,150,'url(#g)',24,.88)+C(0,0,112,'url(#n)')+C(0,0,98,'none','stroke="#f3d27a" stroke-width="4"')+star(0,-2,66,'url(#g)'))
 +R(CX-560,690,1120,170,20,'#fff','stroke="url(#g)" stroke-width="5"')+line(1276,620,'#b57e1d'),
 t:{y:335,s:205,f:'Aref Ruqaa',w:700,c:'#1d2b5e'},sub:{y:480,s:54,c:'#8a6215'},to:{y:606,s:62,c:'#1d2b5e'},n:{y:806,s:112,f:'Aref Ruqaa',w:700,c:'#1d2b5e',mw:1040},r:{y:950,s:56,c:'#2a3357',l:82},ml:{y:1130,s:46,c:'#8a6215'},m:{y:1236,s:80,f:'Aref Ruqaa',w:700,c:'#1d2b5e',mw:620}},

{name:'رحلة في الفضاء',bg:()=>{const q=rng(7);return`<defs>${LG('s',[[0,'#4fc3f7'],[.55,'#b3e8ff'],[1,'#fff4d6']])}${RG('p1',[[0,'#ffd08a'],[1,'#e2592a']],'cx=".35" cy=".3"')}${RG('p2',[[0,'#8fe9f2'],[1,'#1f7f9f']],'cx=".35" cy=".3"')}${RG('mo',[[0,'#fff6d8'],[1,'#e6cf8e']],'cx=".35" cy=".3"')}${LG('fl',[[0,'#ffe36e'],[1,'#f0562a']])}</defs>`
 +R(0,0,W,H,0,'url(#s)')+rep(9,i=>G(`rotate(${i*20-80} 1024 1650)`,P('M1024 1650L940 -200H1108Z','#fff','opacity=".16"')))
 +rep(40,i=>star(+(i%2?q()*420:W-q()*420).toFixed(),+(q()*1100).toFixed(),+(6+q()*13).toFixed(),['#fff','#ffd23f','#ff8a5c'][Math.floor(q()*3)],4,.34))
 +[[620,1420,1.7],[1250,1450,1.9],[1830,1440,2],[60,1420,2],[1560,1380,1.2],[330,1400,1.3],[960,1420,1.4]].map(a=>G(`translate(${a[0]} ${a[1]}) scale(${a[2]})`,C(-80,10,54,'#fff')+C(-10,-26,76,'#fff')+C(74,4,60,'#fff')+R(-134,8,266,90,29,'#fff'))).join('')
 +[[640,150,.55],[1890,620,.6],[190,560,.75]].map(a=>G(`translate(${a[0]} ${a[1]}) scale(${a[2]})`,C(-80,10,54,'#fff')+C(-10,-26,76,'#fff')+C(74,4,60,'#fff')+R(-134,8,266,58,29,'#fff'))).join('')
 // كوكب بحلقة
 +G('translate(1790 270)',`<ellipse rx="236" ry="54" transform="rotate(-20)" fill="none" stroke="#fff" stroke-width="20"/>`+C(0,0,136,'url(#p1)')+P('M-130 -40C-60 -10 60 -30 122 -62L134 -26C70 6 -50 26 -136 2Z','#c94a20','opacity=".55"')+P('M-122 50C-60 78 50 66 118 34L104 72C50 104 -40 112 -96 84Z','#c94a20','opacity=".5"')+`<path d="M-222 81A236 54 -20 0 0 222 -81" transform="translate(0 0)" fill="none" stroke="#fff" stroke-width="20"/>`)
 +C(130,1010,84,'url(#p2)')+P('M58 980C100 1000 160 990 200 966L212 996C160 1024 100 1030 50 1012Z','#176a86','opacity=".6"')
 // صاروخ
 +G('translate(1790 1030) rotate(24)',P('M-40 150C-34 230 -14 270 0 320C14 270 34 230 40 150Z','url(#fl)')+P('M-60 60L-128 176L-46 146Z','#e2592a')+P('M60 60L128 176L46 146Z','#b8411a')+P('M0 -230C92 -130 84 60 52 156H-52C-84 60 -92 -130 0 -230Z','#f7f7ff')+P('M0 -230C92 -130 84 60 52 156H0Z','#d5d8f2')+P('M0 -230C38 -190 60 -146 70 -100H-70C-60 -146 -38 -190 0 -230Z','#e2592a')+C(0,-28,40,'#1f7f9f','stroke="#ffcf6b" stroke-width="12"')+C(-12,-40,11,'#bff3fb'))
 +badge(118,108,330,258,'#ffcf6b')+R(CX-580,690,1160,176,88,'#fff','stroke="#ffcf6b" stroke-width="9"')+line(1276,560,'#17457a')},
 t:{y:340,s:200,f:'Lalezar',w:400,c:'#e2482a',st:'#fff'},sub:{y:475,s:56,c:'#143a66'},to:{y:612,s:64,c:'#c23a1c'},n:{y:810,s:118,f:'Lalezar',w:400,c:'#143a66',mw:1040},r:{y:965,s:58,c:'#143a66',l:84},ml:{y:1140,s:48,c:'#c23a1c'},m:{y:1232,s:84,f:'Lalezar',w:400,c:'#143a66',mw:600}},

{name:'كتب وأقلام',bg:()=>{const q=rng(21),pen=(x,y,a,c,d,s=1)=>G(`translate(${x} ${y}) rotate(${a}) scale(${s})`,R(-28,-170,56,290,0,c)+R(-9,-170,18,290,0,d)+P('M-28 120C-18 108 -10 132 0 120C10 132 18 108 28 120L0 204Z','#f8dcb0')+P('M-10 174H10L0 204Z','#17333b')+R(-28,-204,56,34,0,'#d6dbe0')+R(-28,-250,56,48,16,'#ff8fa3'));
 const book=(x,y,w,c,d)=>R(x,y,w,62,12,c)+R(x+16,y+12,w-16,38,6,'#fff')+R(x,y,34,62,12,d)+P(`M${x+50} ${y+24}H${x+w-14}M${x+50} ${y+37}H${x+w-14}`,'none','stroke="#cfd8dc" stroke-width="4"');
 const col=['#ff6f4e','#ffc02e','#19a7b0','#7c6cf0'];
 return R(0,0,W,H,0,'#ffc02e')+rep(13,a=>rep(9,b=>C(a*170+(b%2?85:0),b*180,11,'#ffd873')))
 +P(`M0 0H760C690 210 420 200 330 380C250 540 120 560 0 540Z`,'#19a7b0')+P(`M${W} ${H}H${W-800}C${W-700} ${H-230} ${W-430} ${H-210} ${W-330} ${H-420}C${W-250} ${H-570} ${W-120} ${H-560} ${W} ${H-540}Z`,'#ff6f4e')
 +R(150,120,W-300,H-240,56,'#17333b','opacity=".18" transform="translate(12 16)"')+R(150,120,W-300,H-240,56,'#fffef9')+R(178,148,W-356,H-296,40,'none','stroke="#19a7b0" stroke-width="6" stroke-dasharray="30 18"')
 +rep(34,()=>{const l=q()>.5,x=(l?210+q()*170:W-390+q()*170).toFixed(),y=(400+q()*420).toFixed(),c=col[Math.floor(q()*4)];return q()>.5?C(x,y,(6+q()*8).toFixed(),c):star(+x,+y,15,c)})
 +pen(1800,330,28,'#7c6cf0','#a79cff',.95)+pen(1690,300,8,'#ff6f4e','#ff9d85',.85)
 +book(70,1310,440,'#19a7b0','#0e7d85')+book(110,1246,380,'#ff6f4e','#d14b2c')+book(84,1182,400,'#7c6cf0','#5747cf')+book(130,1118,330,'#ffc02e','#dd9a00')
 +G('translate(290 1060)',P('M0 -118L170 -56L0 6L-170 -56Z','#24346e')+P('M-86 -20V36C-40 66 40 66 86 36V-20L0 12Z','#1a2654')+P('M0 -56L126 -30V44','none','stroke="#ffb02e" stroke-width="8"')+P('M114 40H138L146 92H106Z','#ffb02e'))
 +G('translate(1770 1130)',P('M-150 40A172 172 0 1 0 120 -122','none','stroke="#dd9a00" stroke-width="18" stroke-linecap="round"')+C(0,0,132,'#3db8f5')+P('M-96 -90C-50 -110 -10 -84 -30 -50C-50 -20 -90 -24 -110 -10C-134 -30 -124 -66 -96 -90ZM20 -40C60 -60 112 -40 116 0C110 40 70 70 40 62C14 40 0 -20 20 -40ZM-70 30C-40 24 -20 50 -34 84C-50 104 -80 84 -86 62Z','#7bc94c')+P('M-90 -40C-80 -80 -50 -104 -20 -112','none','stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".7"')+R(-14,150,28,50,0,'#dd9a00')+R(-96,196,192,30,15,'#dd9a00'))
 +badge(118,96,330,258,'#ffc02e')+R(CX-540,690,1080,170,28,'#fff8e1','stroke="#ffc02e" stroke-width="8"')+line(1276,560,'#19a7b0')},
 t:{y:345,s:186,f:'Lalezar',w:400,c:'#ff5a36',sh:'#17333b'},sub:{y:475,s:54,c:'#17333b'},to:{y:610,s:62,c:'#0e8790'},n:{y:808,s:112,f:'Lalezar',w:400,c:'#17333b',mw:980},r:{y:958,s:56,c:'#17333b',l:82},ml:{y:1130,s:48,c:'#0e8790'},m:{y:1228,s:82,f:'Lalezar',w:400,c:'#ff5a36',mw:560}},

{name:'حديقة الربيع',bg:()=>{const fl=(x,y,s,c)=>G(`translate(${x} ${y}) scale(${s})`,rep(6,i=>G(`rotate(${i*60})`,`<ellipse cx="0" cy="-34" rx="20" ry="32" fill="${c}"/>`))+C(0,0,20,'#ffca28'));
 const bf=(x,y,s,a,c,d)=>G(`translate(${x} ${y}) rotate(${a}) scale(${s})`,P('M0 0C-20 -80 -110 -84 -104 -24C-100 16 -40 20 0 0Z',c)+P('M0 0C20 -80 110 -84 104 -24C100 16 40 20 0 0Z',c)+P('M0 0C-60 10 -80 70 -42 74C-14 76 -2 40 0 0Z',d)+P('M0 0C60 10 80 70 42 74C14 76 2 40 0 0Z',d)+C(-66,-34,13,'#fff')+C(66,-34,13,'#fff')+R(-6,-34,12,92,6,'#4e342e'));
 return`<defs>${LG('k',[[0,'#8fdcff'],[1,'#eefbff']])}${RG('su',[[0,'#fff3a8'],[1,'#ffc21c']])}</defs>`+R(0,0,W,H,0,'url(#k)')
 +G('translate(1800 230)',rep(16,i=>G(`rotate(${i*22.5})`,P('M-16 -150L0 -214L16 -150Z','#ffc21c')))+C(0,0,132,'url(#su)'))
 +P(`M0 1120C300 980 620 1060 900 1160C1250 1280 1600 1010 ${W} 1090V${H}H0Z`,'#a5d86e')+P(`M0 1250C380 1130 700 1230 1080 1290C1440 1340 1720 1200 ${W} 1240V${H}H0Z`,'#6fbf44')+P(`M0 1365C460 1290 900 1380 1240 1390C1560 1398 1800 1330 ${W} 1350V${H}H0Z`,'#3f8f2f')
 +R(CX-640,150,1280,1180,70,'#fffef7','stroke="#ffffff" stroke-width="14"')+R(CX-612,178,1224,1124,52,'none','stroke="#6fbf44" stroke-width="6"')
 // شجرة
 +G('translate(1840 1110)',P('M-34 210C-14 100 -22 40 -26 -40H26C22 40 14 100 38 210Z','#8d5a34')+C(0,-150,140,'#3f8f2f')+C(-96,-70,96,'#4ca53a')+C(98,-66,98,'#4ca53a')+C(-20,-90,110,'#6fbf44')+[[-70,-150],[50,-190],[100,-80],[-110,-50],[10,-80]].map(a=>C(a[0],a[1],19,'#f4511e')).join(''))
 // نبتة
 +G('translate(200 1250)',P('M-8 90C-14 0 6 -110 0 -230','none','stroke="#3f8f2f" stroke-width="18" stroke-linecap="round"')+leaf(-2,-60,170,-150,'#6fbf44','#3f8f2f')+leaf(0,-110,170,-34,'#8bd15c','#3f8f2f')+leaf(0,-200,120,-140,'#8bd15c','#3f8f2f')+leaf(0,-215,120,-50,'#6fbf44','#3f8f2f'))
 +fl(90,1330,1.1,'#ff7eb0')+fl(330,1360,1,'#fff')+fl(1560,1370,1.1,'#ff7eb0')+fl(1730,1392,.8,'#fff')+fl(1960,1370,1,'#b08cff')
 +bf(240,560,1.15,-16,'#ff8a3c','#ffc21c')+bf(1840,620,1,14,'#b08cff','#ff7eb0')+badge(76,82,330,258,'#6fbf44')
 +R(CX-540,690,1080,168,84,'#f1fae8','stroke="#6fbf44" stroke-width="7"')+line(1254,560,'#3f8f2f')},
 t:{y:335,s:158,f:'Marhey',w:700,c:'#2e7d32'},sub:{y:494,s:54,c:'#e2592a'},to:{y:612,s:62,c:'#2e7d32'},n:{y:806,s:92,f:'Marhey',w:700,c:'#d1481a',mw:980},r:{y:950,s:54,c:'#33472a',l:80},ml:{y:1110,s:46,c:'#2e7d32'},m:{y:1204,s:70,f:'Marhey',w:700,c:'#d1481a',mw:560}},

{name:'باقة ورد',bg:()=>{
 const pet=(r,w)=>`M0 0C${-w} ${-r*.35} ${-w*.9} ${-r} 0 ${-r}C${w*.9} ${-r} ${w} ${-r*.35} 0 0Z`;
 const rose=(x,y,k,c)=>G(`translate(${x} ${y}) scale(${k})`,[[8,112,66,0,0],[7,88,56,22,1],[6,64,44,8,2],[5,42,30,30,3]].map(([n,r,w,o,z])=>rep(n,i=>G(`rotate(${o+i*360/n})`,P(pet(r,w),c[z],`stroke="${c[4]}" stroke-width="2.500" stroke-opacity=".45"`)))).join('')+C(0,0,17,c[4])+rep(7,i=>C((9*Math.cos(i*.9)).toFixed(1),(9*Math.sin(i*.9)).toFixed(1),3.2,'#ffe08a')));
 const pk=['#fbd0da','#f7a9bb','#ee7f98','#e05c7c','#b83a5c'],pe=['#ffe6d3','#ffcfae','#fbb086','#f3925f','#cf6a3a'],wh=['#ffffff','#fff3f0','#ffe4de','#ffd0c8','#e79a94'];
 const spr=(x,y,a,k)=>G(`translate(${x} ${y}) rotate(${a}) scale(${k})`,P('M0 0C90 -16 190 -10 300 -50','none','stroke="#6d9a78" stroke-width="7" stroke-linecap="round"')+[[50,-8,-52],[60,-6,40],[125,-12,-58],[135,-10,34],[200,-22,-62],[212,-22,26],[290,-46,-20]].map(p=>leaf(p[0],p[1],92,p[2],'#8fbb97','#6d9a78')).join(''));
 const bud=(x,y,c)=>C(x,y,15,c)+C(x-4,y-5,5,'#fff','opacity=".7"');
 const bq=spr(150,150,-8,1.15)+spr(150,170,92,1.15)+spr(230,140,18,.95)+spr(140,240,66,.95)+spr(200,200,42,.8)+[[470,60],[520,120],[60,520],[130,560],[400,250],[280,400]].map((p,i)=>bud(p[0],p[1],['#ee7f98','#fbb086','#e05c7c'][i%3])).join('')+rose(330,95,.86,pe)+rose(95,340,.86,wh)+rose(255,265,.66,wh)+rose(140,140,1.35,pk);
 return`<defs>${LG('g',GOLD,1,1)}${RG('b',[[0,'#fffdfb'],[1,'#ffeef0']],'r=".8"')}</defs>`+R(0,0,W,H,0,'url(#b)')+R(52,52,W-104,H-104,30,'none','stroke="url(#g)" stroke-width="8"')+R(74,74,W-148,H-148,20,'none','stroke="#e2ad4a" stroke-width="2.500"')
 +G(`translate(${W} 0) scale(-1 1)`,bq)+G(`translate(0 ${H}) scale(1 -1)`,bq)+badge(110,106,330,258,'#e2ad4a')
 +R(CX-560,700,1120,166,83,'#fff','stroke="url(#g)" stroke-width="7"')+line(1272,560,'#b57e1d')},
 t:{y:330,s:190,f:'Aref Ruqaa',w:700,c:'#a92f55'},sub:{y:474,s:54,c:'#86601a'},to:{y:612,s:60,c:'#a92f55'},n:{y:816,s:106,f:'Aref Ruqaa',w:700,c:'#6b2440',mw:1000},r:{y:962,s:56,c:'#5a3340',l:82},ml:{y:1132,s:46,c:'#86601a'},m:{y:1240,s:78,f:'Aref Ruqaa',w:700,c:'#a92f55',mw:580}},

{name:'بالونات وقوس قزح',bg:()=>{const q=rng(5),bal=(x,y,s,c,d)=>G(`translate(${x} ${y}) scale(${s})`,P('M0 120C-26 200 30 260 -6 350','none','stroke="#8d7b9c" stroke-width="5"')+P('M0 -110C84 -110 106 -30 74 40C52 88 18 112 0 116C-18 112 -52 88 -74 40C-106 -30 -84 -110 0 -110Z',c)+P('M-16 114H16L24 136H-24Z',d)+`<ellipse cx="-34" cy="-48" rx="16" ry="30" transform="rotate(24 -34 -48)" fill="#fff" opacity=".65"/>`);
 const cl=(x,y,s)=>G(`translate(${x} ${y}) scale(${s})`,C(-80,10,54,'#fff')+C(-10,-26,76,'#fff')+C(74,4,60,'#fff')+R(-134,8,266,58,29,'#fff'));
 const col=['#ff6b6b','#ffa94d','#ffe066','#69db7c','#4dabf7','#9775fa'];
 return`<defs>${LG('k',[[0,'#bfe9ff'],[1,'#fff0f7']])}</defs>`+R(0,0,W,H,0,'url(#k)')
 +col.map((c,i)=>C(CX,1500,1290-i*44,'none',`stroke="${c}" stroke-width="45"`)).join('')+C(CX,1500,1042,'#fff')
 +P(`M0 ${H}V1300C200 1230 360 1290 520 1340C800 1420 1240 1420 1530 1340C1720 1290 1880 1230 ${W} 1300V${H}Z`,'#ffd6e7')
 +rep(60,()=>{const s=q()>.5,x=(q()>.5?90+q()*330:W-420+q()*330).toFixed(),y=(560+q()*780).toFixed(),c=col[Math.floor(q()*6)];return s?C(x,y,9,c):`<rect x="${x}" y="${y}" width="26" height="12" rx="4" fill="${c}" transform="rotate(${(q()*180).toFixed()} ${x} ${y})"/>`})
 +bal(250,650,1.15,'#ff6b6b','#d94848')+bal(130,860,1,'#4dabf7','#2b86d0')+bal(350,900,.95,'#ffd43b','#e0ae00')+bal(1800,640,1.15,'#9775fa','#7452d8')+bal(1925,860,1,'#69db7c','#3fb457')+bal(1700,900,.95,'#ffa94d','#e6842a')
 +cl(1800,190,1.15)+cl(620,110,.7)+cl(260,1330,1.1)+cl(1790,1340,1.1)+badge(118,96,330,258,'#ff6b6b')
 +R(CX-540,700,1080,170,85,'#fff8dc','stroke="#ffa94d" stroke-width="9"')+line(1276,560,'#9775fa')},
 t:{y:436,s:166,f:'Baloo Bhaijaan 2',w:800,c:'#e8468a',st:'#fff'},sub:{y:586,s:43,c:'#5a4a80'},to:{y:668,s:54,c:'#2b86d0'},n:{y:818,s:104,f:'Baloo Bhaijaan 2',w:800,c:'#6a45cf',mw:960},r:{y:966,s:56,c:'#4b3f6b',l:80},ml:{y:1130,s:46,c:'#2b86d0'},m:{y:1222,s:76,f:'Baloo Bhaijaan 2',w:800,c:'#e8468a',mw:560}},

{name:'كأس التفوق',bg:()=>{const q=rng(11);return`<defs>${LG('g',GOLD,1,1)}${LG('g2',[[0,'#ffe9a8'],[.5,'#e3ab3a'],[1,'#a86f14']],1,0)}${LG('r',[[0,'#c22338'],[1,'#7a0f22']],1,1)}</defs>`+R(0,0,W,H,0,'#fffaf3')
 +P(`M0 0H640C520 330 640 640 470 960C400 1100 420 1290 560 ${H}H0Z`,'url(#g)')+P(`M0 0H608C488 330 608 640 438 960C368 1100 388 1290 520 ${H}H0Z`,'url(#r)')
 +P(`M0 420C190 560 330 620 540 560C500 720 420 900 330 1060C200 1010 90 960 0 860Z`,'#fff','opacity=".07"')
 +rep(46,()=>star(+(40+q()*430).toFixed(),+(400+q()*1000).toFixed(),+(5+q()*13).toFixed(),'#f3d27a',4,.3))
 +P(`M${W} 0V300C1960 170 1850 90 1690 0Z`,'url(#g)')+P(`M${W} 0V262C1968 146 1872 74 1734 0Z`,'url(#r)')+P(`M${W} ${H}V${H-300}C1960 ${H-170} 1850 ${H-90} 1690 ${H}Z`,'url(#g)')+P(`M${W} ${H}V${H-262}C1968 ${H-146} 1872 ${H-74} 1734 ${H}Z`,'url(#r)')
 +G('translate(245 850) scale(1.12)',P('M-104 -150C-210 -160 -200 20 -70 34M104 -150C210 -160 200 20 70 34','none','stroke="url(#g2)" stroke-width="24"')+P('M-122 -190H122C120 -40 90 70 0 90C-90 70 -120 -40 -122 -190Z','url(#g2)')+`<ellipse cy="-190" rx="122" ry="24" fill="#ffe9a8"/><ellipse cy="-190" rx="100" ry="15" fill="#a86f14"/>`+P('M-22 84H22L32 170H-32Z','url(#g2)')+P('M-76 170H76L92 208H-92Z','url(#g2)')+R(-116,208,232,74,12,'#3a0a12')+R(-60,228,120,34,6,'url(#g2)')+star(0,-60,56,'#fff6da')+P('M-88 -160C-84 -80 -70 -10 -44 30','none','stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".6"'))
 +badge(96,96,340,266,'#f3d27a')+R(690,700,1130,168,20,'#fff','stroke="url(#g)" stroke-width="7"')+P('M975 1276H1535','none','stroke="#b57e1d" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 14"')},
 cx:1255,t:{y:350,s:200,f:'Lalezar',w:400,c:'#a3182c',sh:'#f3d27a'},sub:{y:480,s:56,c:'#8a5d10'},to:{y:612,s:64,c:'#a3182c'},n:{y:814,s:112,f:'Lalezar',w:400,c:'#3a0a12',mw:1050},r:{y:960,s:58,c:'#4a2a2e',l:84},ml:{y:1130,s:48,c:'#8a5d10'},m:{y:1228,s:84,f:'Lalezar',w:400,c:'#a3182c',mw:560}},

{name:'عالم البحار',bg:()=>{const q=rng(17),
 fish=(x,y,k,a,c,d,l)=>G(`translate(${x} ${y}) rotate(${a}) scale(${k})`,P('M78 0L150 -56C136 -20 136 20 150 56Z',d)+P('M-10 -58C10 -104 56 -96 70 -84C52 -72 44 -56 40 -44Z',d)+P('M0 52C10 86 40 90 54 82C44 70 38 58 36 46Z',d)+P('M-112 0C-84 -66 20 -82 88 0C20 82 -84 66 -112 0Z',c)+P('M-34 -56C-16 -20 -16 20 -34 56C-20 62 -4 64 8 62C28 22 28 -22 8 -62C-4 -64 -20 -62 -34 -56Z',l)+C(-72,-12,14,'#fff')+C(-75,-12,7,'#1c2b3a')+P('M-98 16C-90 24 -80 24 -74 18','none','stroke="#1c2b3a" stroke-width="5" stroke-linecap="round"')),
 coral=(x,y,k,c)=>G(`translate(${x} ${y}) scale(${k})`,P('M0 0V-150M0 -50C-60 -60 -70 -110 -66 -160M0 -84C56 -94 66 -140 62 -190M-60 -110C-100 -120 -106 -150 -104 -176M58 -140C94 -146 104 -172 102 -200M0 -140C-20 -180 -10 -210 -14 -236','none',`stroke="${c}" stroke-width="30" stroke-linecap="round"`)),
 weed=(x,k,c)=>G(`translate(${x} ${H}) scale(${k})`,P('M0 0C-50 -90 50 -160 0 -250C-40 -330 30 -380 10 -450C60 -380 30 -320 46 -250C80 -150 20 -90 50 0Z',c)),
 bub=(x,y,r)=>C(x,y,r,'#fff','opacity=".28"')+C(x,y,r,'none','stroke="#fff" stroke-width="4" opacity=".8"')+C(x-r*.35,y-r*.35,r*.2,'#fff');
 return`<defs>${LG('s',[[0,'#7fe3f0'],[.5,'#27a9c9'],[1,'#0c5f8f']])}</defs>`+R(0,0,W,H,0,'url(#s)')+rep(7,i=>P(`M${180+i*290} -20H${300+i*290}L${120+i*310} 1250H${-120+i*310}Z`,'#fff','opacity=".1"'))
 +weed(60,1.35,'#1f8f6a')+weed(170,1,'#36b37e')+weed(1890,1.25,'#1f8f6a')+weed(1770,.9,'#36b37e')
 +P(`M0 ${H}V1330C260 1270 520 1350 800 1360C1200 1376 1500 1290 1760 1300C1890 1304 1990 1330 ${W} 1340V${H}Z`,'#f5d9a0')+P(`M0 ${H}V1395C400 1350 900 1420 1300 1400C1600 1386 1850 1370 ${W} 1396V${H}Z`,'#e8c27c')
 +R(CX-650,150,1300,1190,90,'#fffef8','opacity=".96"')+R(CX-624,176,1248,1138,72,'none','stroke="#27a9c9" stroke-width="6"')
 +coral(300,1400,1,'#ff6f61')+coral(1700,1410,1.05,'#ff9a3d')+coral(1960,1420,.8,'#e85d9b')
 +rep(26,i=>bub(+(i%2?50+q()*280:W-330+q()*280).toFixed(),+(420+q()*860).toFixed(),+(8+q()*20).toFixed()))
 +fish(200,600,1.15,-8,'#ffb02e','#f07c1c','#fff')+fish(230,900,.8,6,'#ff7f9d','#e04e78','#ffe0e8')+G('translate(1840 0) scale(-1 1) translate(-1840 0)',fish(1830,560,1.05,-6,'#5b6fe0','#3d4db8','#ffe066')+fish(1810,860,.82,8,'#3cc48a','#1f8f6a','#e8fff4'))
 // سلحفاة
 +G('translate(1830 250) rotate(-14)',P('M-90 40C-150 60 -166 110 -140 128C-110 124 -80 90 -62 62ZM80 46C130 70 140 110 116 124C90 118 66 90 54 64ZM-86 -36C-140 -70 -160 -60 -160 -40C-140 -14 -110 -8 -88 -10Z','#7cc36a')+C(142,-6,44,'#7cc36a')+C(156,-16,8,'#1c2b3a')+P('M146 14C156 20 168 18 174 10','none','stroke="#1c2b3a" stroke-width="5" stroke-linecap="round"')+`<ellipse rx="116" ry="80" fill="#3f8f4f"/><ellipse rx="98" ry="64" fill="#58ad62"/>`+P('M-34 -34H34L58 0L34 34H-34L-58 0Z','#3f8f4f')+P('M-34 -34L-52 -58M34 -34L52 -58M58 0H98M-58 0H-98M34 34L52 58M-34 34L-52 58','none','stroke="#3f8f4f" stroke-width="9"'))
 +star(470,1376,42,'#ff7a59',5,.55,-70)+star(1540,1392,34,'#e85d9b',5,.55,-50)+badge(96,90,330,258,'#27a9c9')
 +R(CX-550,694,1100,170,85,'#eafafd','stroke="#27a9c9" stroke-width="8"')+line(1262,540,'#0c5f8f')},
 t:{y:350,s:178,f:'Lalezar',w:400,c:'#0c6f9f'},sub:{y:478,s:55,c:'#d9582f'},to:{y:612,s:62,c:'#0c6f9f'},n:{y:808,s:110,f:'Lalezar',w:400,c:'#0b4a70',mw:980},r:{y:956,s:56,c:'#214458',l:82},ml:{y:1120,s:46,c:'#0c6f9f'},m:{y:1214,s:80,f:'Lalezar',w:400,c:'#d9582f',mw:540}},

{name:'إكليل أخضر وذهبي',bg:()=>{
 const branch=rep(11,i=>{const a=(121+i*8.6)*Math.PI/180,x=CX+800*Math.cos(a),y=690+560*Math.sin(a),dx=-800*Math.sin(a),dy=560*Math.cos(a),r=Math.atan2(dy,dx)*180/Math.PI,l=106-i*3;return leaf(+x.toFixed(),+y.toFixed(),l,+(r-34).toFixed(),'url(#g)','#a8741a')+leaf(+x.toFixed(),+y.toFixed(),l,+(r+34).toFixed(),'#1f7a55','#0f5439')+(i%3==1?C((x+30*Math.cos(a)).toFixed(),(y+30*Math.sin(a)).toFixed(),11,'#c8372d'):'')});
 let arc='';for(let a=117;a<=210;a+=3){const t=a*Math.PI/180;arc+=(arc?'L':'M')+(CX+800*Math.cos(t)).toFixed()+' '+(690+560*Math.sin(t)).toFixed()}
 const br=P(arc,'none','stroke="#a8741a" stroke-width="8" stroke-linecap="round"')+branch;
 return`<defs>${LG('g',GOLD,1,1)}${LG('e',[[0,'#17805a'],[1,'#07402c']],1,1)}</defs>`+R(0,0,W,H,0,'url(#e)')
 +R(56,56,W-112,H-112,46,'url(#g)')+R(70,70,W-140,H-140,36,'#fffdf4')+R(96,96,W-192,H-192,24,'none','stroke="#1f7a55" stroke-width="4"')
 +br+G(`translate(${W} 0) scale(-1 1)`,br)
 // تاج
 +G('translate(1730 270)',P('M-118 62L-140 -60L-66 0L0 -104L66 0L140 -60L118 62Z','url(#g)','stroke="#a8741a" stroke-width="5" stroke-linejoin="round"')+R(-122,62,244,40,12,'url(#g)','stroke="#a8741a" stroke-width="5"')+C(-142,-68,17,'#c8372d')+C(0,-116,20,'#1f7a55')+C(142,-68,17,'#c8372d')+C(-64,82,11,'#1f7a55')+C(0,82,13,'#c8372d')+C(64,82,11,'#1f7a55')+star(0,16,32,'#fff6d0'))
 +badge(134,134,330,258,'#d9a53a')
 +R(CX-560,694,1120,170,24,'#fff','stroke="url(#g)" stroke-width="7"')+line(1262,560,'#a8741a')},
 t:{y:350,s:192,f:'Aref Ruqaa',w:700,c:'#0d5a3e'},sub:{y:484,s:54,c:'#86601a'},to:{y:614,s:60,c:'#0d5a3e'},n:{y:808,s:106,f:'Aref Ruqaa',w:700,c:'#0b3f2c',mw:1000},r:{y:954,s:56,c:'#24453a',l:82},ml:{y:1122,s:46,c:'#86601a'},m:{y:1230,s:78,f:'Aref Ruqaa',w:700,c:'#0d5a3e',mw:560}},

{name:'زهري وذهبي',bg:()=>{const q=rng(41),wv=(d,f)=>P(d,f)+P(d.replace(/V\d+H.*$/,''),'none','stroke="url(#g)" stroke-width="7"');
 return`<defs>${LG('g',GOLD,1,1)}${LG('b',[[0,'#fffafc'],[1,'#fde8ef']],1,1)}${LG('v1',[[0,'#f9c6d6'],[1,'#ee91ae']],1,.3)}${LG('v2',[[0,'#ec86a6'],[1,'#cf4a78']],1,.3)}${LG('v3',[[0,'#c94573'],[1,'#8a1f47']],1,.3)}${LG('pg',[[0,'#fffdf5'],[1,'#f1e2bd']])}${RG('gl',[[0,'#ffe9a0'],[1,'#ffe9a0']])}</defs>`+R(0,0,W,H,0,'url(#b)')
 +wv(`M0 1120C260 1010 420 1290 760 1330C1140 1370 1420 1240 1680 1130C1840 1060 1960 1060 2048 1100V1448H0Z`,'url(#v1)')+wv(`M0 1220C240 1130 460 1350 800 1380C1180 1408 1460 1310 1720 1220C1860 1170 1970 1170 2048 1200V1448H0Z`,'url(#v2)')+wv(`M0 1320C260 1250 520 1410 860 1424C1200 1436 1520 1390 1760 1320C1880 1286 1980 1290 2048 1310V1448H0Z`,'url(#v3)')
 +P(`M${W} 0V470C1960 440 1900 330 1760 260C1600 180 1440 170 1330 0Z`,'url(#v1)')+P(`M${W} 470C1960 440 1900 330 1760 260C1600 180 1440 170 1330 0`,'none','stroke="url(#g)" stroke-width="7"')+P(`M${W} 0V340C1970 310 1920 230 1800 170C1680 112 1560 110 1480 0Z`,'url(#v2)')+P(`M${W} 340C1970 310 1920 230 1800 170C1680 112 1560 110 1480 0`,'none','stroke="url(#g)" stroke-width="6"')+P(`M${W} 0V210C1980 190 1940 130 1850 90C1760 52 1680 60 1620 0Z`,'url(#v3)')
 +P(`M0 0H420C330 90 150 70 90 190C50 280 60 380 0 450Z`,'url(#v2)','opacity=".9"')+P(`M420 0C330 90 150 70 90 190C50 280 60 380 0 450`,'none','stroke="url(#g)" stroke-width="7"')
 // كتاب مفتوح طالع منه نجوم
 +G('translate(1740 1070) scale(1.12)',P('M-196 40C-140 6 -50 10 0 46C50 10 140 6 196 40V150C140 122 50 124 0 158C-50 124 -140 122 -196 150Z','#a32c57')+P('M-182 14C-130 -18 -46 -12 0 26V138C-46 104 -130 100 -182 126Z','url(#pg)','stroke="#b57e1d" stroke-width="4"')+P('M182 14C130 -18 46 -12 0 26V138C46 104 130 100 182 126Z','url(#pg)','stroke="#b57e1d" stroke-width="4"')+P('M-154 34C-116 16 -66 20 -26 44M-154 62C-116 44 -66 48 -26 72M-154 90C-116 72 -66 76 -26 100M154 34C116 16 66 20 26 44M154 62C116 44 66 48 26 72M154 90C116 72 66 76 26 100','none','stroke="#f3b0c5" stroke-width="6" stroke-linecap="round"')
  +[[0,-120,50],[-84,-190,30],[88,-200,34],[-30,-262,26],[48,-320,22],[-92,-318,16],[104,-90,18],[-100,-84,16]].map(a=>star(a[0],a[1],a[2],'url(#g)')).join(''))
 +rep(26,i=>star(+(i%2?70+q()*260:W-400+q()*340).toFixed(),+(520+q()*470).toFixed(),+(6+q()*11).toFixed(),'#dba93f',4,.3))
 +badge(118,108,330,258,'#d9a53a')+R(CX-560,690,1120,170,85,'#fff','stroke="url(#g)" stroke-width="7"')+line(1262,560,'#b57e1d')},
 t:{y:335,s:200,f:'Aref Ruqaa',w:700,c:'#98264f'},sub:{y:478,s:54,c:'#86601a'},to:{y:610,s:62,c:'#b03561'},n:{y:806,s:108,f:'Aref Ruqaa',w:700,c:'#741a3b',mw:1020},r:{y:950,s:56,c:'#54303e',l:82},ml:{y:1122,s:46,c:'#86601a'},m:{y:1228,s:78,f:'Aref Ruqaa',w:700,c:'#98264f',mw:540}},
];
const FONTS=['900 40px Cairo','800 40px Cairo','700 40px Cairo','400 40px "Aref Ruqaa"','700 40px "Aref Ruqaa"','400 40px Lalezar','700 40px Marhey','800 40px "Baloo Bhaijaan 2"'];
const pics={};
const load=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src});
const pic=i=>pics[i]||=load('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${DESIGNS[i].bg()}</svg>`));
const logoBox=[[118,108,330,258],[118,108,330,258],[118,96,330,258],[76,82,330,258],[110,106,330,258],[118,96,330,258],[96,96,340,266],[96,90,330,258],[134,134,330,258],[118,108,330,258]];
// لونين اللوجو في كل شهادة: لون القبعة والاسم، ولون الشرابة واللفافة
const LOGO_COLORS=[['#1d2b5e','#d99a22'],['#17609a','#f0562a'],['#0e8790','#ff6440'],['#2e7d32','#f58a1f'],['#a92f55','#d99a3a'],['#6a45cf','#f0508f'],['#a3182c','#dba02c'],['#0c6f9f','#ff7050'],['#0d5a3e','#d39a2a'],['#b03561','#d9a02e']];
// إمضاء المعلمة: رقعة مايلة بحبر أزرق وشرطة تحتها
function sign(x,t,cx,y,mw){
  let s=94;const F=()=>x.font=`400 ${s}px "Aref Ruqaa", Cairo, Tahoma, sans-serif`;F();while(s>40&&x.measureText(t).width>mw*.86){s-=2;F()}
  const w=x.measureText(t).width;x.save();x.translate(cx,y+10);x.transform(1,-.07,-.2,1,0,0);x.fillStyle='#1b349a';x.fillText(t,0,0);
  const l=-w/2-s*.35,e=w/2+s*.3,b=s*.34;x.beginPath();x.moveTo(l+s*.2,b-s*.1);x.bezierCurveTo(l-s*.35,b+s*.18,l+w*.3,b+s*.2,e,b-s*.16);x.bezierCurveTo(l+w*.45,b+s*.27,l-s*.5,b+s*.3,l+s*.2,b-s*.1);x.fill();x.restore();
}
const logos={},hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),pale=(c,k)=>'#'+hx(c).map(v=>Math.round(255-(255-v)*k).toString(16).padStart(2,'0')).join('');
const logoSvg=(m,a,s=pale(a,.5),l=pale(m,.62))=>`<svg xmlns="http://www.w3.org/2000/svg" width="1188" height="912" viewBox="0 0 1188 912" fill-rule="evenodd"><path d="${LOGO.s}" fill="${s}"/><path d="${LOGO.a}" fill="${a}"/><path d="${LOGO.m}" fill="${m}"/><path d="${LOGO.l}" fill="${l}"/><path d="M936 494C900 520 896 602 930 632M990 506C950 500 928 536 934 570C940 602 968 608 986 594V560H940" fill="none" stroke="${m}" stroke-width="5" stroke-linecap="round" opacity=".7"/></svg>`;
const logoPic=i=>logos[i]||=load('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(logoSvg(...LOGO_COLORS[i])));
// سطر المادة: «تقديرًا للتفوق الدراسي في مادة» وبعده اسم المادة أو مكانها الفاضي
const REASON='تقديرًا للتفوق الدراسي في مادة';
function reason(x,d,sub){
  const cx=d.cx||CX;let s=d.r.s,a,b,g;
  do{x.font=`700 ${s}px "Cairo", Cairo, Tahoma, sans-serif`;a=x.measureText(REASON).width;b=sub?x.measureText(sub).width:s*6;g=s*.3;if(a+g+b<=(d.r.mw||1160)||s<=30)break;s-=2}while(true);
  const right=cx+(a+g+b)/2;return{s,y:d.r.y-(d.r.s-s)*.3,textX:right-a/2,subX:right-a-g-b/2,subW:b};
}
// v = {name, subject, teacher, g:'' | 'm' | 'f', hint:true يورّي مكان الأسماء}
async function drawCert(cv,i,v,width){
  if(DESIGNS[i].img)return drawPhoto(cv,i,v,width);
  const d=DESIGNS[i],[bg,lg]=await Promise.all([pic(i),logoPic(i),...FONTS.map(f=>document.fonts.load(f,'شهادة'))]),k=width/W,x=cv.getContext('2d');
  cv.width=width;cv.height=Math.round(H*k);x.setTransform(k,0,0,k,0,0);x.drawImage(bg,0,0,W,H);
  const [bx,by,bw,bh]=logoBox[i],lw=bw-44,lh=lw*lg.height/lg.width;x.drawImage(lg,bx+22,by+(bh-lh)/2,lw,lh);
  x.direction='rtl';x.textAlign='center';x.textBaseline='alphabetic';x.lineJoin='round';
  const cx=d.cx||CX;
  const say=(t,o,mw=1300)=>{let s=o.s;const F=()=>x.font=`${o.w||700} ${s}px "${o.f||'Cairo'}", Cairo, Tahoma, sans-serif`;F();while(s>24&&x.measureText(t).width>(o.mw||mw)){s-=2;F()}
    const y=o.y-(o.s-s)*.3;if(o.st){x.strokeStyle=o.st;x.lineWidth=s*.14;x.strokeText(t,cx,y)}if(o.sh){x.fillStyle=o.sh;x.fillText(t,cx+s*.03,y+s*.03)}x.fillStyle=o.c;x.fillText(t,cx,y)};
  say('شهادة تقدير',d.t);say('تتقدم أكاديمية بريق بخالص الشكر والتقدير',d.sub);
  say({m:'إلى الطالب',f:'إلى الطالبة'}[v.g]||'إلى الطالب / الطالبة',d.to);
  if(v.name)say(v.name,d.n);
  const q=reason(x,d,v.subject);x.fillStyle=d.r.c;x.fillText(REASON,q.textX,q.y);
  if(v.subject){x.fillStyle=d.to.c;x.fillText(v.subject,q.subX,q.y)}
  else{x.save();x.strokeStyle=d.r.c;x.lineWidth=5;x.lineCap='round';x.setLineDash([1,14]);x.beginPath();x.moveTo(q.subX-q.subW/2,q.y+4);x.lineTo(q.subX+q.subW/2,q.y+4);x.stroke();x.restore()}
  say('مع أطيب الأمنيات بدوام النجاح والتوفيق',{...d.r,y:d.r.y+d.r.l});
  say('المعلمة',{...d.ml,y:d.ml.y-10});if(v.teacher)sign(x,v.teacher,cx,d.m.y,d.m.mw);
}

// الشهادات 11 لـ 18: خلفيات مجانية من magnific.com (Designed by Magnific)، كل خلفية في ملفين bg-*a.js و bg-*b.js
// L مكان اللوجو، lc ألوانه، t العنوان، sub سطر الأكاديمية، to إلى الطالب، n الاسم، r المادة، ml كلمة المعلمة، m الإمضاء
const BGS={};
DESIGNS.push(...[
{name:'ألعاب ومدرسة',img:1,cx:1010,L:[70,60,300,232],lc:['#0277bd','#f57c1f'],bd:'#1ebec1',t:[285,175,'#f57c1f','#fff','#0aa9c9'],sub:[406,46,'#0277bd'],to:[488,54,'#e8452c'],n:[610,98,'#0b5c96',900],r:[715,46,'#23415c',66],ml:[868,42,'#0277bd'],m:[965,520],mx:890},
{name:'أدوات مدرسية',img:2,cx:1015,L:[330,262,280,216],lc:['#2f5aa8','#e8452c'],bd:'#4a72b8',t:[425,160,'#e8452c','#fff','#2f5aa8',1080],sub:[551,50,'#2f5aa8'],to:[640,58,'#e0508f'],n:[775,104,'#24498c',1000],r:[895,50,'#3b3f52',74],ml:[1055,44,'#2f5aa8'],m:[1150,600]},
{name:'أتوبيس المدرسة',img:5,cx:755,cxt:830,L:[60,50,280,216],lc:['#1a7ab0','#f57c1f'],bd:'#f5a623',t:[232,150,'#f57c1f','#fff','#0aa9c9'],sub:[361,44,'#1a7ab0'],to:[440,52,'#e8452c'],n:[555,92,'#0b5c96',980],r:[660,42,'#23415c',62],ml:[800,40,'#1a7ab0'],m:[890,460],mx:860},
{name:'صاروخ وكواكب',img:7,cx:1085,L:[60,40,300,232],lc:['#0067a3','#ee6a45'],bd:'#8f86c4',t:[325,150,'#ee6a45','#fff','#0067a3',1165],sub:[466,46,'#0067a3'],to:[550,54,'#8a5aa8'],n:[675,98,'#0a4c78',900],r:[800,46,'#2b3a55',68],ml:[960,42,'#0067a3'],m:[1055,540]},
{name:'رحلة الفضاء',img:8,cx:1035,L:[50,40,300,232],lc:['#0c5a78','#f57c1f'],bd:'#f5a623',t:[325,175,'#f57c1f','#fff','#0aa9c9'],sub:[471,50,'#0c5a78'],to:[560,58,'#e0357f'],n:[690,102,'#0a4a66',1050],r:[820,48,'#21414f',72],ml:[985,44,'#0c5a78'],m:[1085,560]},
{name:'نجوم وأطفال',img:14,cx:1080,L:[60,36,300,232],lc:['#1c8aa3','#ee7a1f'],bd:'#f5a623',t:[350,185,'#e8452c','#fff','#5b2d91'],sub:[491,52,'#1c8aa3'],to:[582,60,'#d6246e'],n:[715,108,'#5b2d91',1050],r:[845,50,'#3d3557',74],ml:[1015,44,'#1c8aa3'],m:[1115,560],mx:1230},
{name:'البومة الحكيمة',img:18,cx:1060,L:[395,470,270,212],lc:['#4e7d00','#c2602a'],bd:'#c2602a',t:[400,195,'#f7b21b','#fff','#7a3f1d'],sub:[596,48,'#a3491b',0,1150],to:[682,56,'#4e8a00'],n:[815,104,'#7a3f1d',1050],r:[940,48,'#4a3524',72],ml:[1095,44,'#4e8a00'],m:[1195,580]},
{name:'الفراشات',img:48,cx:900,L:[36,30,300,232],lc:['#5a2d91','#f0357f'],bd:'#f49ac0',t:[330,180,'#f0358c','#fff','#241063'],sub:[471,48,'#5a2d91'],to:[558,56,'#e07a00'],n:[690,102,'#241063',900],r:[815,48,'#3a2f5c',72],ml:[985,44,'#5a2d91'],m:[1085,520]}
].map(d=>({...d,n:{y:d.n[0]-4,s:Math.round(d.n[1]*.86),c:d.n[2],mw:d.n[3]},r:{y:d.r[0],s:d.r[1],c:d.r[2],l:d.r[3],mw:1040},m:{y:d.m[0],mw:d.m[1]}})));
DESIGNS.slice(10).forEach(d=>{LOGO_COLORS.push(d.lc);logoBox.push(d.L)});
const part=f=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=f;s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.append(s)});
const bgFile=n=>Promise.all(['a','b'].map(p=>part(`bg-${n}${p}.js`)));
async function drawPhoto(cv,i,v,width){
  const d=DESIGNS[i],[bg,lg]=await Promise.all([pics[i]||(pics[i]=bgFile(d.img).then(()=>load('data:image/webp;base64,'+BGS[d.img].join(''))).catch(e=>{delete pics[i];throw e})),logoPic(i),...FONTS.map(f=>document.fonts.load(f,'شهادة'))]),k=width/W,x=cv.getContext('2d');
  cv.width=width;cv.height=Math.round(H*k);x.setTransform(k,0,0,k,0,0);x.imageSmoothingQuality='high';x.drawImage(bg,0,0,W,H);
  const [bx,by,bw,bh]=d.L,lw=bw-40,lh=lw*lg.height/lg.width,q0=32;
  x.beginPath();x.moveTo(bx+q0,by);x.arcTo(bx+bw,by,bx+bw,by+bh,q0);x.arcTo(bx+bw,by+bh,bx,by+bh,q0);x.arcTo(bx,by+bh,bx,by,q0);x.arcTo(bx,by,bx+bw,by,q0);x.closePath();
  x.fillStyle='#fff';x.fill();x.lineWidth=8;x.strokeStyle=d.bd;x.stroke();x.drawImage(lg,bx+20,by+(bh-lh)/2,lw,lh);
  x.direction='rtl';x.textAlign='center';x.textBaseline='alphabetic';x.lineJoin='round';
  const say=(t,y,s0,c,o={})=>{let s=s0;const F=()=>x.font=`${o.w||700} ${s}px "Cairo", Tahoma, sans-serif`;F();while(s>24&&x.measureText(t).width>(o.mw||1100)){s-=2;F()}
    const X=o.x||d.cx;y-=(s0-s)*.3;if(o.st){x.strokeStyle=o.sh;x.lineWidth=s*.3;x.strokeText(t,X+s*.015,y+s*.05);x.strokeStyle=o.st;x.lineWidth=s*.13;x.strokeText(t,X,y)}x.fillStyle=c;x.fillText(t,X,y)};
  const dots=(X,y,w,c)=>{x.save();x.strokeStyle=c;x.lineWidth=5;x.lineCap='round';x.setLineDash([1,14]);x.beginPath();x.moveTo(X-w/2,y);x.lineTo(X+w/2,y);x.stroke();x.restore()};
  const T=d.t,mx=d.mx||d.cx;say('شهادة تقدير',T[0]-6,Math.round(T[1]*.78),T[2],{w:900,st:T[3],sh:T[4],x:T[5]||d.cxt});
  say('تتقدم أكاديمية بريق بخالص الشكر والتقدير',d.sub[0],d.sub[1],d.sub[2],{x:d.sub[4]});
  say({m:'إلى الطالب',f:'إلى الطالبة'}[v.g]||'إلى الطالب / الطالبة',d.to[0],d.to[1],d.to[2]);
  if(v.name)say(v.name,d.n.y,d.n.s,d.n.c,{w:800,mw:d.n.mw});
  const q=reason(x,d,v.subject);x.fillStyle=d.r.c;x.fillText(REASON,q.textX,q.y);
  if(v.subject){x.fillStyle=d.to[2];x.fillText(v.subject,q.subX,q.y)}else dots(q.subX,q.y+4,q.subW,d.r.c);
  say('مع أطيب الأمنيات بدوام النجاح والتوفيق',d.r.y+d.r.l,d.r.s,d.r.c);
  say('المعلمة',d.ml[0],d.ml[1],d.ml[2],{x:mx});if(v.teacher)sign(x,v.teacher,mx,d.m.y,d.m.mw);else dots(mx,d.m.y+10,420,d.ml[2]);
  x.direction='ltr';x.textAlign='right';x.font='700 24px Arial, sans-serif';x.lineWidth=6;x.strokeStyle='#fff';x.strokeText('Designed by Magnific',W-24,H-18);x.fillStyle='#333';x.fillText('Designed by Magnific',W-24,H-18);
}
