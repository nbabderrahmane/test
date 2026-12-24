// Art-direction study: isometric block kit for Noss-Noss. Units: cells (x,y) and storeys (z).
const TW=36,TH=18,ZH=8;
const P={paper:'#FFF7EA',ink:'#1B1612',you:'#1F5FA6',youD:'#174A82',cream:'#FFF3DC',money:'#FFB81C',
 chaux:'#FBF6EA',creme:'#F1E3C6',sable:'#E2CFA8',ciment:'#C9C2B6',brique:'#C98B6B',terre:'#C96F4A',
 trot:'#E6DCC8',trot2:'#DDD1BA',road:'#77736F',line:'#F4EFE2',pelouse:'#A9BE7C',feuille:'#5C8A4A',feuille2:'#7BA35C',pin:'#4C7350',tronc:'#8A6A4C',
 taxi:'#D6372B',bougain:'#C2417F',vitre:'#4A5560',volet:'#7C8A78',nuit:'#2B2A33',caf:'#4A2C1A',lait:'#EBCFA3',zinc:'#A9A8A4',lit:'#FFD56B'};
let night=0;
const iso=(x,y,z)=>[(x-y)*TW/2,(x+y)*TH/2-(z||0)*ZH];
function mul(h,r,g,b){const n=parseInt(h.slice(1),16);return `rgb(${(n>>16)*r|0},${(n>>8&255)*g|0},${(n&255)*b|0})`}
const L=h=>mul(h,.93,.90,.86),R=h=>mul(h,.70,.69,.76);
function poly(c,p,f,s,w){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w||1;c.lineJoin='round';c.stroke()}}
function box(c,x0,y0,z0,x1,y1,z1,col,o){o=o||{};
 const a=iso(x0,y1,z0),b=iso(x1,y1,z0),d=iso(x1,y0,z0),A=iso(x0,y1,z1),B=iso(x1,y1,z1),D=iso(x1,y0,z1),E=iso(x0,y0,z1);
 if(o.line)poly(c,[a,b,d,D,E,A],null,P.ink,o.line*2);
 poly(c,[a,b,B,A],o.l||L(col));poly(c,[b,d,D,B],o.r||R(col));poly(c,[A,B,D,E],o.t||col);}
const flat=(c,x0,y0,x1,y1,z,col)=>poly(c,[iso(x0,y0,z),iso(x1,y0,z),iso(x1,y1,z),iso(x0,y1,z)],col);
const fy=(c,x0,x1,y,z0,z1,col)=>poly(c,[iso(x0,y,z0),iso(x1,y,z0),iso(x1,y,z1),iso(x0,y,z1)],col); // on the lit face
const fx=(c,x,y0,y1,z0,z1,col)=>poly(c,[iso(x,y0,z0),iso(x,y1,z0),iso(x,y1,z1),iso(x,y0,z1)],col); // on the shaded face
const shadow=(c,x0,y0,x1,y1,h)=>{const s=h*.22;poly(c,[iso(x0,y0),iso(x1,y0),iso(x1+s,y0+s*.2),iso(x1+s,y1+s*.2),iso(x0+s,y1+s*.2),iso(x0,y1)],'rgba(43,42,75,.17)')};
const h2=(x,y)=>{let h=(Math.imul(x+50,374761393)+Math.imul(y+50,668265263))>>>0;h=Math.imul(h^h>>>13,1274126177)>>>0;return (h^h>>>16)>>>0};
// generic building. o: floors, col, bal(cony), shop colour, sign, roof ('dish','wash','tank'), set(back)
function bat(c,x,y,o){const w=o.w||1,d=o.d||1,f=o.f,col=o.col,X=x+w,Y=y+d,s=o.seed||h2(x*3|0,y*3|0);
 const top=o.set?f-1:f;box(c,x,y,0,X,Y,top,col);
 const n=Math.max(2,Math.round(w*2.4)),m=Math.max(2,Math.round(d*2.4));
 for(let z=o.shop?1:0;z<top;z++){
  for(let i=0;i<n;i++){const u=x+(i+.25)*w/n,on=night&&((s>>(z*3+i))&3)<2;fy(c,u,u+.5*w/n,Y,z+.28,z+(o.bal?.86:.78),on?P.lit:P.vitre);if(o.volet&&!on)fy(c,u,u+.5*w/n,Y,z+.52,z+.78,P.volet)}
  for(let i=0;i<m;i++){const v=y+(i+.25)*d/m,on=night&&((s>>(z*2+i+5))&3)<1;fx(c,X,v,v+.5*d/m,z+.28,z+.78,on?mul(P.lit,.9,.85,.8):'#3B4350')}
  if(o.bal&&z>0){box(c,x+.06,Y,z+.02,X-.06,Y+.13,z+.12,col);fy(c,x+.06,X-.06,Y+.13,z+.12,z+.34,o.rail||'rgba(255,253,246,.92)')}}
 if(o.shop){fy(c,x+.08,X-.08,Y,0,.72,night?P.lit:'#38332F');
  const k=Math.round(w*6);for(let i=0;i<k;i++){const u=x+.05+i*(w-.1)/k,e=u+(w-.1)/k;poly(c,[iso(u,Y,.95),iso(e,Y,.95),iso(e,Y+.24,.7),iso(u,Y+.24,.7)],i&1?'#FFFDF6':o.shop)}
  if(o.sign)fy(c,x+.15,X-.15,Y+.01,.98,1.2,o.sign)}
 if(o.set){flat(c,x,y,X,Y,top,P.sable);box(c,x+.12,y+.1,top,X-.18,Y-.22,f,col);fy(c,x+.25,x+.45,Y-.22,top+.25,top+.8,P.vitre);fy(c,x+.58,x+.75,Y-.22,top+.25,top+.8,P.vitre)}
 else{flat(c,x+.07,y+.07,X-.07,Y-.07,f,o.roofc||'#DCCFB6');}
 const r=o.roof||'';const z=f;
 if(r.includes('c'))box(c,x+.15,y+.15,z,x+.42,y+.42,z+.5,col);
 if(r.includes('w')){box(c,X-.75,y+.3,z,X-.72,y+.33,z+.6,P.ink);box(c,X-.2,y+.3,z,X-.17,y+.33,z+.6,P.ink);[['#F6F0E2',.7],['#C98B6B',.53],['#F6F0E2',.38]].forEach(q=>fy(c,X-q[1],X-q[1]+.13,y+.32,z+.15,z+.55,q[0]))}
 if(r.includes('d')){dish(c,X-.3,Y-.3,z);} if(r.includes('D')){dish(c,x+.35,Y-.25,z)}
 if(r.includes('t')){box(c,X-.42,y+.15,z+.15,X-.15,y+.42,z+.6,P.ciment)}}
function dish(c,x,y,z){const p=iso(x,y,z);c.fillStyle='#6b665f';c.fillRect(p[0]-.5,p[1]-4,1,4);c.save();c.translate(p[0],p[1]-5.5);c.rotate(-.6);c.beginPath();c.ellipse(0,0,3.2,2.3,0,0,7);c.fillStyle='#F4F1EA';c.fill();c.strokeStyle='#8f8a82';c.lineWidth=.6;c.stroke();c.restore()}
function tree(c,x,y,h,col,s){s=s||.32;shadow(c,x-s,y-s,x+s,y+s,h);box(c,x-.05,y-.05,0,x+.05,y+.05,h*.55,P.tronc);box(c,x-s,y-s,h*.45,x+s,y+s,h*.85,col||P.feuille);box(c,x-s*.6,y-s*.6,h*.85,x+s*.6,y+s*.6,h*1.08,col||P.feuille)}
function palm(c,x,y,h){shadow(c,x-.05,y-.05,x+.05,y+.05,h);box(c,x-.055,y-.055,0,x+.055,y+.055,h,P.tronc);
 const t=iso(x,y,h);[[-1,-.15],[-.72,-.62],[0,-.85],[.72,-.62],[1,-.15],[.62,.45],[-.62,.45],[0,.62]].forEach((q,i)=>{const a=t[0]+q[0]*7,b=t[1]+q[1]*6-2,e=t[0]+q[0]*12,f=t[1]+q[1]*8+3;c.strokeStyle=i%2?P.feuille2:P.pin;c.lineWidth=3;c.lineJoin='miter';c.beginPath();c.moveTo(t[0],t[1]-1);c.lineTo(a,b);c.lineTo(e,f);c.stroke()})}
function wheel(c,x,y,r,z,o){const p=[];for(let i=0;i<14;i++){const a=i/14*6.283;p.push(iso(x+Math.cos(a)*r,y,z+Math.sin(a)*r*TW/2/ZH*1.12))}poly(c,p,o||'#24211F');const q=[];for(let i=0;i<10;i++){const a=i/10*6.283;q.push(iso(x+Math.cos(a)*r*.45,y,z+Math.sin(a)*r*.5*TW/2/ZH*1.12))}poly(c,q,'#D8D2C6')}
// two-tone noss-noss glass, the signature
function glass(c,X,Y,s){c.fillStyle=P.ink;c.fillRect(X-s*.62,Y-s*1.6,s*1.24,s*1.72);c.fillStyle='#FFFDF6';c.fillRect(X-s*.45,Y-s*1.42,s*.9,s*.28);c.fillStyle=P.lait;c.fillRect(X-s*.45,Y-s*1.14,s*.9,s*.56);c.fillStyle=P.caf;c.fillRect(X-s*.45,Y-s*.58,s*.9,s*.55)}
function machine(c,x,y,z,k){k=k||1;box(c,x,y,z,x+.34*k,y+.3*k,z+.75*k,'#D9D6CF',{line:.6});fy(c,x+.05*k,x+.29*k,y+.3*k,z+.12*k,z+.42*k,'#24211F');box(c,x+.02*k,y,z+.75*k,x+.32*k,y+.28*k,z+.9*k,'#38332F')}
function taxi(c,x,y,col){shadow(c,x-.5,y-.22,x+.5,y+.22,.6);wheel(c,x-.3,y+.23,.09,.16);wheel(c,x+.3,y+.23,.09,.16);
 box(c,x-.52,y-.22,.14,x+.52,y+.22,.55,(col||P.taxi),{line:.5});box(c,x-.3,y-.19,.55,x+.24,y+.19,.92,(col||P.taxi));fy(c,x-.26,x-.05,y+.19,.6,.86,'#33404A');fy(c,x,x+.2,y+.19,.6,.86,'#33404A');fx(c,x+.24,y-.15,y+.15,.6,.86,'#28323B');
 if(!col)box(c,x-.22,y-.16,.98,x+.16,y+.16,1.04,'#E9E4D8');if(!col)box(c,x-.1,y-.1,1.04,x+.06,y+.1,1.16,P.cream);fx(c,x+.52,y-.18,y-.08,.32,.44,P.lit);fx(c,x+.52,y+.08,y+.18,.32,.44,P.lit);wheel(c,x-.3,y+.23,.09,.16);wheel(c,x+.3,y+.23,.09,.16)}
// the cart: two big wheels, blue plinth, striped awning, machine
function cart(c,x,y,o){o=o||{};const S=o.s||1,X=v=>x+v*S,Y=v=>y+v*S,Z=v=>v*S;shadow(c,X(-.62),Y(-.34),X(.62),Y(.34),1.6*S);
 box(c,X(-.98),Y(-.26),Z(.62),X(-.6),Y(-.2),Z(.72),P.tronc);box(c,X(-.98),Y(.2),Z(.62),X(-.6),Y(.26),Z(.72),P.tronc);
 box(c,X(-.6),Y(-.32),Z(.42),X(.6),Y(.32),Z(1.12),P.you,{line:.8*S});fy(c,X(-.6),X(.6),Y(.32),Z(.82),Z(1.12),P.cream);fx(c,X(.6),Y(-.32),Y(.32),Z(.82),Z(1.12),R(P.cream));
 flat(c,X(-.6),Y(-.32),X(.6),Y(.32),Z(1.12),'#E9D3A8');
 [[-.54,-.28],[.5,-.28]].forEach(q=>box(c,X(q[0]),Y(q[1]),Z(1.12),X(q[0]+.04),Y(q[1]+.04),Z(2.95),P.ink));
 machine(c,X(-.42),Y(-.1),Z(1.12),S*1.3);for(let i=0;i<4;i++){const p=iso(X(.12+i*.11),Y(.18),Z(1.12));glass(c,p[0],p[1],2.1*S)}
 [[-.54,.25],[.5,.25]].forEach(q=>box(c,X(q[0]),Y(q[1]),Z(1.12),X(q[0]+.04),Y(q[1]+.04),Z(2.72),P.ink));
 const n=6,a=-.7,w=1.4/n;poly(c,[iso(X(-.7),Y(-.42),Z(3.05)),iso(X(.7),Y(-.42),Z(3.05)),iso(X(.7),Y(.5),Z(2.72)),iso(X(.7),Y(.5),Z(2.55)),iso(X(-.7),Y(.5),Z(2.55)),iso(X(-.7),Y(.5),Z(2.72))],P.ink,P.ink,1.8*S);
 for(let i=0;i<n;i++){const u=X(a+i*w),v=X(a+(i+1)*w),k=i&1?P.cream:P.you;poly(c,[iso(u,Y(-.42),Z(3.05)),iso(v,Y(-.42),Z(3.05)),iso(v,Y(.5),Z(2.72)),iso(u,Y(.5),Z(2.72))],k);poly(c,[iso(u,Y(.5),Z(2.72)),iso(v,Y(.5),Z(2.72)),iso(v,Y(.5),Z(2.55)),iso(u,Y(.5),Z(2.55))],L(k))}
 wheel(c,X(-.3),Y(.35),.21*S,Z(.46));wheel(c,X(.3),Y(.35),.21*S,Z(.46))}
// the car: long side lit, boot at the right end, hatch raised, warm light inside
function car(c,x,y,o){o=o||{};const S=o.s||1,X=v=>x+v*S,Y=v=>y+v*S,Z=v=>v*S,B=P.you;shadow(c,X(-.95),Y(-.34),X(.8),Y(.34),1*S);
 box(c,X(-.95),Y(-.34),Z(.22),X(.8),Y(.34),Z(.85),B,{line:.8*S});            // body
 box(c,X(-.42),Y(-.3),Z(.85),X(.72),Y(.3),Z(1.42),B,{line:.7*S});              // cabin
 flat(c,X(-.95),Y(-.34),X(-.42),Y(.34),Z(.85),B);
 fy(c,X(-.36),X(.0),Y(.3),Z(.93),Z(1.34),'#33404A');fy(c,X(.08),X(.5),Y(.3),Z(.93),Z(1.34),'#33404A');
 fy(c,X(-.95),X(.8),Y(.34),Z(.42),Z(.5),P.cream);
 // boot opening: warm inside on the shaded end
 fx(c,X(.8),Y(-.28),Y(.28),Z(.45),Z(.85),P.lit);fx(c,X(.72),Y(-.26),Y(.26),Z(.85),Z(1.42),P.lit);
 flat(c,X(.72),Y(-.34),X(.8),Y(.34),Z(.85),P.cream);
 box(c,X(.8),Y(-.3),Z(.42),X(1.12),Y(.3),Z(.52),'#E9D3A8',{line:.6*S});       // shelf pulled out
 machine(c,X(.8),Y(-.26),Z(.52),S*.85);for(let i=0;i<3;i++){const p=iso(X(.86+i*.09),Y(.12+(i%2)*.1),Z(.52));glass(c,p[0],p[1],2*S)}
 // raised hatch
 const a=iso(X(.7),Y(-.32),Z(1.42)),b=iso(X(.7),Y(.32),Z(1.42)),d=iso(X(1.22),Y(.32),Z(2.2)),e=iso(X(1.22),Y(-.32),Z(2.2));
 poly(c,[a,b,d,e],B,P.ink,1.6*S);const k=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];const m=(u,v)=>k(k(a,e,u),k(b,d,u),v);
 poly(c,[m(.25,.15),m(.25,.85),m(.8,.85),m(.8,.15)],'#BFD0DC');poly(c,[b,d,[d[0],d[1]+2*S],[b[0],b[1]+2*S]],P.youD);
 wheel(c,X(-.6),Y(.36),.17*S,Z(.32));wheel(c,X(.45),Y(.36),.17*S,Z(.32))}
// people: 3 blocks; o: body, legs, skin, hair, robe, bag, cap, vest, cup, mood
function man(c,x,y,o){const p=iso(x,y,0),k=o.s||1;c.save();c.translate(p[0],p[1]);c.scale(k,k);
 const r=(X,Y,w,h,f)=>{c.fillStyle=f;c.fillRect(X,Y,w,h)};r(-4,-1.2,8.5,2.4,'rgba(43,42,75,.25)');
 c.fillStyle=P.ink;if(o.robe){c.fillRect(-4.2,-13.2,8.4,13.6)}else{c.fillRect(-3.8,-13.2,7.6,13.6)}c.fillRect(-3.2,-19.8,6.4,7.2);
 if(o.robe){r(-3.4,-12.4,4.4,12,o.body);r(1,-12.4,2.4,12,R(o.body));r(-.5,-12.4,1,6,'rgba(27,22,18,.3)')}
 else{r(-3,-5.2,2.7,4.8,o.legs);r(.3,-5.2,2.7,4.8,o.legs);r(-3,-12.4,4,7.4,o.body);r(1,-12.4,2,7.4,R(o.body))}
 r(-2.4,-18.4,3.4,5.2,o.skin);r(1,-18.4,1.4,5.2,R(o.skin));
 r(-2.6,-19,5.2,o.scarf?2:1.9,o.hair);if(o.scarf){r(-2.6,-19,1.3,6.4,o.hair);r(1.4,-19,1.4,6.4,R(o.hair));r(-2.6,-13.6,5.2,1.4,o.hair)}if(o.long)r(1.2,-19,1.6,6.5,o.hair);
 if(o.cap){r(-3.6,-17.6,4,1,o.hair)}r(-1.7,-16.2,.9,1.1,P.ink);r(-.1,-16.2,.9,1.1,P.ink);if(o.must)r(-1.8,-14.7,2.4,.8,'#2a211c');
 if(o.bag){r(2.6,-12,2.6,6.4,P.ink);r(2.9,-11.6,2,5.4,o.bag)}if(o.vest){r(-3,-9.4,6,1.2,'#FFFDF6')}
 if(o.badge)r(-1.6,-9.8,1.6,2.2,'#FFFDF6');if(o.apron){r(-2.6,-9.6,3.6,6.4,P.cream)}
 if(o.cup)glass(c,-5,-7,2.2);c.restore()}
const SK=['#E9BE94','#C98F62','#A8714A','#7C4F34'];
const CL={chauffeur:{body:'#8A7358',legs:'#4A4440',skin:SK[1],hair:'#3B332E',cap:1,must:1,cup:1},
 etudiante:{body:'#D9A441',legs:'#5B5560',skin:SK[0],hair:'#33231B',long:1,bag:'#B5564A',cup:1},
 djellaba:{body:'#EFE6D4',skin:SK[2],hair:'#8f8a84',robe:1,cup:1},
 ouvrier:{body:'#E07B2A',legs:'#5B5048',skin:SK[2],hair:'#F2C14E',cap:1,vest:1},
 employee:{body:'#6E5A78',legs:'#38333A',skin:SK[1],hair:'#5F7F78',scarf:1,badge:1},
 toi:{body:P.you,legs:'#38333A',skin:SK[1],hair:'#2a211c',apron:1}};
const pave=(c,x0,y0,x1,y1)=>{for(let x=x0;x<x1;x++)for(let y=y0;y<y1;y++)flat(c,x,y,x+1,y+1,0,(x+y)&1?P.trot:P.trot2)};
const lamp=(c,x,y)=>{box(c,x,y,0,x+.05,y+.05,2.6,'#5E5A55');box(c,x-.02,y,2.55,x+.35,y+.05,2.65,'#5E5A55');if(night){const p=iso(x+.33,y,2.5);c.fillStyle=P.lit;c.fillRect(p[0]-2,p[1],4,2)}};
// four street sets. The street runs along x; houses at y<0, our place at (0,.55), road y 1.35..2.75
function set(c,q,who){
 const g=q==='verte'||q==='calif';
 for(let x=-9;x<10;x++)for(let y=-9;y<1;y++)flat(c,x,y,x+1,y+1,0,(q==='verte'&&y<-1)?P.pelouse:(x+y)&1?P.trot:P.trot2);
 flat(c,-12,1.2,12,1.3,0,'#C9BCA4');flat(c,-12,1.3,12,2.9,0,P.road);for(let x=-12;x<12;x+=1)flat(c,x+.2,2.06,x+.75,2.14,0,P.line);
 flat(c,-12,2.9,12,3,0,'#C9BCA4');for(let x=-9;x<10;x++)for(let y=3;y<9;y++)flat(c,x,y,x+1,y+1,0,(q==='verte'||q==='calif')&&y>3?P.pelouse:(x+y)&1?P.trot:P.trot2);
 const A=[];const add=(k,f)=>A.push([k,f]);
 if(q==='maarif'){const shops=['#2F7A55','#B5564A','#8A5A36','#7A6A9A','#2F7A55','#C48A2A','#B5564A'];
  for(let x=-7;x<6;x++){shadow(c,x,-1,x+1,0,4);
   add(x-1.5,()=>bat(c,x,-3.2,{f:5+h2(x,9)%2,col:[P.chaux,P.creme][h2(x,3)%2],roof:['c','cd','t'][h2(x,5)%3]}));
   add(x-.5,()=>bat(c,x,-1,{f:4+h2(x,2)%2,col:[P.chaux,P.chaux,P.creme,'#F6EBDD'][h2(x,7)%4],bal:h2(x,1)%3?1:0,volet:h2(x,1)%3?0:1,shop:shops[(x+7)%7],sign:['#FFFDF6','#38332F'][h2(x,8)%2],set:h2(x,4)%2,roof:['c','d','cd'][h2(x,6)%3]}))}
  [-4.4,-2.3,2.6].forEach(x=>add(x+1.1,()=>tree(c,x,.85,2.1,P.feuille)));add(-3.2,()=>lamp(c,-3.3,.95));}
 if(q==='ghallef'){for(let x=-7;x<6;x++){const f=2+h2(x,2)%2;
   add(x-2.5,()=>bat(c,x,-3.4,{f:3+h2(x,9)%2,col:[P.chaux,P.creme,P.brique][h2(x,3)%3],roof:'dw'}));
   if(x<1)add(x-.5,()=>{shadow(c,x,-1,x+1,0,f);bat(c,x,-1,{f,col:[P.chaux,P.creme,'#EBD9BF',P.ciment][h2(x,7)%4],volet:1,shop:['#8A5A36','#2F7A55','#B5564A'][h2(x,4)%3],roof:['d','Dd','w','dw'][h2(x,6)%4]})});
   else add(x-.5,()=>{// joutia: low stalls under patched sheet roofs
     box(c,x,-1.6,0,x+1,.05,.9,'#B7A78E');fy(c,x+.06,x+.94,.05,.05,.75,night?P.lit:'#38332F');[.12,.36,.6].forEach((u,i)=>fy(c,x+u,x+u+.18,.06,.12,.32+.1*i,['#C48A2A','#B5564A','#7BA35C'][(i+x+9)%3]));
     const rc=[P.zinc,'#B98264','#C7C2B8','#8FA38C'];for(let i=0;i<2;i++)for(let j=0;j<3;j++){const k=h2(x*2+i,j),z=.95+(k%3)*.09;box(c,x+i*.5,-1.65+j*.62,z,x+i*.5+.52,-1.65+j*.62+.66,z+.06,rc[k%4])}})}
  add(-2,()=>{});add(-2.9,()=>lamp(c,-3,.95));add(20,()=>{c.strokeStyle='rgba(27,22,18,.55)';c.lineWidth=.6;const a=iso(-6,.05,2.3),b=iso(-3,.95,2.6);c.beginPath();c.moveTo(...a);c.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+9,b[0],b[1]);c.stroke()});}
 if(q==='calif'){for(let x=-8;x<6;x+=2){const v=h2(x,3)%3;add(x-2,()=>{for(let i=0;i<2;i++)palm(c,x+.3+i,-4.2,3.2+(h2(x,i)%3)*.4)});
   add(x-.6,()=>{flat(c,x,-3.2,x+2,-.4,0,P.pelouse);shadow(c,x+.3,-2.4,x+1.6,-1,2);box(c,x+.3,-2.5,0,x+1.7,-1.1,1.1,P.chaux);fy(c,x+.45,x+1.0,-1.1,.12,.85,'#4A5560');fy(c,x+1.2,x+1.4,-1.1,0,.8,P.tronc);
     box(c,x+(v?.3:.8),-2.5,1.1,x+(v?1.2:1.7),-1.35,2.1,'#FFFDF6');fy(c,x+(v?.42:.92),x+(v?1.05:1.55),-1.35,1.35,1.8,'#4A5560');flat(c,x+(v?.37:.87),-2.43,x+(v?1.13:1.63),-1.42,2.1,'#DCCFB6');
     tree(c,x+1.85,-.9,1.5,P.feuille2,.18);
     box(c,x,-.35,0,x+2,-.22,.72,P.creme);fy(c,x+.75,x+1.25,-.22,0,.66,'#5B4636');
     [0,.18,.36,1.35,1.55].forEach((u,i)=>box(c,x+u+.05,-.42,.5,x+u+.3,-.12,.86+(i%2)*.14,v===1?P.feuille:P.bougain))})}
  [-5.2,-2.2,2.9].forEach(x=>add(x+1.1,()=>palm(c,x,.8,3.4)));}
 if(q==='verte'){for(let x=-9;x<7;x+=.8)add(x-6,()=>tree(c,x,-5+(h2(x*10|0,1)%5)*.12,3.6+(h2(x*10|0,2)%4)*.35,P.pin,.34));
  for(let x=-8;x<6;x+=3){add(x-1,()=>{shadow(c,x,-2.6,x+2,-1.3,3);bat(c,x,-2.6,{w:2,d:1.2,f:4,col:P.chaux,bal:1,rail:P.terre,roof:'c',set:1})});
   add(x+1.6,()=>tree(c,x+2.5,-1.4,1.7,P.feuille2,.3));add(x+.4,()=>box(c,x,-.4,0,x+2.8,-.2,.3,P.feuille))}
  [-3.6,-1.6,2.4,4.4].forEach(x=>add(x+1.1,()=>tree(c,x,.85,1.7,P.feuille2,.24)));}
 A.sort((a,b)=>a[0]-b[0]).forEach(a=>{if(a[0]<=1.05)a[1]()});
 return ()=>{A.forEach(a=>{if(a[0]>1.05)a[1]()})}}
function scene(cv,w,h,q,o){o=o||{};night=o.t==='soir'?1:0;const k=o.k||2;cv.width=w*k;cv.height=h*k;cv.style.width=w+'px';cv.style.height=h+'px';const c=cv.getContext('2d');
 const z=o.z||2,ox=w*(o.ax||.46),oy=h*(o.ay||.63);const at=iso(0,.6,.6);const T=()=>c.setTransform(k*z,0,0,k*z,k*(ox-at[0]*z),k*(oy-at[1]*z));T();
 const front=set(c,q);front();
 if(q==='maarif'||q==='ghallef'){const X=.75,Y=3.3;shadow(c,X-.4,Y-.1,X+.4,Y+.1,.8);wheel(c,X-.26,Y,.12,.24);wheel(c,X+.32,Y,.12,.24);box(c,X-.34,Y-.07,.3,X+.3,Y+.07,.5,'#5E7A6C',{line:.7});box(c,X-.36,Y-.09,.5,X+.02,Y+.09,.76,'#38332F');box(c,X+.22,Y-.05,.45,X+.32,Y+.05,1.25,'#5E7A6C');box(c,X+.18,Y-.2,1.25,X+.28,Y+.2,1.34,'#38332F')}
 else{box(c,.5,3.3,0,1.3,3.65,.4,P.ciment);box(c,.56,3.35,.4,1.24,3.6,.85,P.feuille)}
 // near side, kept low
 if(o.taxi!==0)taxi(c,o.tx||-2.2,1.75,q==='verte'?'#EDE8DC':0);
 c.setTransform(1,0,0,1,0,0);const tint={matin:'#FFEBCF',midi:0,aprem:'#FFE3AE',soir:'#9490BC',pluie:'#C3CCD6'}[o.t||'midi'];
 if(tint){c.globalCompositeOperation='multiply';c.fillStyle=tint;c.fillRect(0,0,cv.width,cv.height);c.globalCompositeOperation='source-over'}
 T();
 if(night){// lights are repainted flat over the tint
  const p=iso(.1,.75,0);c.fillStyle='rgba(255,213,107,.30)';c.beginPath();c.ellipse(p[0],p[1],38,19,0,0,7);c.fill();c.fillStyle='rgba(255,213,107,.35)';c.beginPath();c.ellipse(p[0],p[1],27,13,0,0,7);c.fill();relight(c,q)}
 if(o.t==='pluie'){[[-1.9,1.7,.8],[1.7,2.4,.6],[2.3,.6,.4]].forEach(q=>poly(c,[iso(q[0]-q[2],q[1]),iso(q[0],q[1]-q[2]*.5),iso(q[0]+q[2],q[1]),iso(q[0],q[1]+q[2]*.5)],'rgba(222,232,240,.6)'))}
 flat(c,-1.15,.12,1.35,1.12,0,'rgba(255,184,28,'+(night?.35:.28)+')');
 (o.people||[]).filter(p=>p[1]<.5).forEach(p=>man(c,p[0],p[1],Object.assign({},CL[p[2]],p[3])));
 if(o.car)car(c,-.15,.6,{s:1.05});else cart(c,0,.55,{s:1.15});
 (o.people||[]).filter(p=>p[1]>=.5).forEach(p=>man(c,p[0],p[1],Object.assign({},CL[p[2]],p[3])));
 (o.coins||[]).forEach(q=>{const p=iso(q[0],q[1],q[2]);coin(c,p[0],p[1],q[3])});
 if(o.t==='pluie'){c.setTransform(k,0,0,k,0,0);c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=1.3;c.beginPath();for(let i=0;i<44;i++){const x=(i*73)%w,y=(i*131)%h;c.moveTo(x,y);c.lineTo(x-4,y+11)}c.stroke()}
 night=0}
function relight(c,q){// evening: a few windows of the front row, re-lit after the tint
 if(q==='maarif')for(let x=-6;x<5;x++){const f=4+h2(x,2)%2,t=h2(x,4)%2?f-1:f;fy(c,x+.12,x+.88,0,.05,.66,P.lit);for(let z=1;z<t;z++)for(let i=0;i<2;i++)if((h2(x*7+i,z)%5)<2){const u=x+(i+.25)*.5;fy(c,u,u+.25,0,z+.34,z+.84,P.lit)}}}
function coin(c,x,y,t){c.font='800 7.5px Roboto,system-ui,sans-serif';const w=c.measureText(t).width+7;c.fillStyle=P.ink;c.fillRect(x-w/2-1,y-10,w+2,11.4);c.fillStyle=P.money;c.fillRect(x-w/2,y-9,w,9.4);c.fillStyle=P.ink;c.textAlign='center';c.fillText(t,x,y-2)}
