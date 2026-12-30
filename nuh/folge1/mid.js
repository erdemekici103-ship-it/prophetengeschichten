// ---------- sets (Nuh) ----------
PALM_PLACEHOLDER
function hills(y,col,amp=50,ph=0){x.beginPath();x.moveTo(-600,y+200);for(let X=-600;X<=1700;X+=40)x.lineTo(X,y+Math.sin(X/280+ph)*amp);x.lineTo(1700,2300);x.lineTo(-600,2300);x.fillStyle=col;x.fill();}
function ark(X,Y,s,prog=1,cabin=1){x.save();x.translate(X,Y);x.scale(s,s);
  const hull=()=>{x.beginPath();x.moveTo(-460,-200);x.lineTo(460,-200);x.quadraticCurveTo(440,0,330,60);x.lineTo(-330,60);x.quadraticCurveTo(-440,0,-460,-200);x.closePath();};
  if(prog<1){x.strokeStyle='#5a3a1e';x.lineWidth=14;for(let i=0;i<=12;i++){const px=-430+i*72;x.beginPath();x.moveTo(px,-200);x.quadraticCurveTo(px*.9,20,px*.72,60);x.stroke();}x.lineWidth=12;x.beginPath();x.moveTo(-330,60);x.lineTo(330,60);x.stroke();
    x.save();hull();x.clip();const top=lerp(60,-200,prog);rect(-470,top,940,300,'#8a5a2e');for(let r=0;r<9;r++)rect(-470,60-r*29,940,3,'rgba(0,0,0,.25)');x.restore();
    for(let i=0;i<4;i++){rect(-480+i*320,-260,10,330,'#6a4a2a');}rect(-490,-150,980,8,'#6a4a2a');}
  else{hull();x.fillStyle='#8a5a2e';x.fill();for(let r=0;r<9;r++)rect(-470,60-r*29,940,3,'rgba(0,0,0,.22)');x.save();hull();x.clip();rect(-470,-60,940,140,'rgba(0,0,0,.18)');x.restore();
    if(cabin){rect(-260,-330,520,130,'#7a4e28');poly([[-290,-330],[0,-420],[290,-330]],'#5a3a1e');for(let i=0;i<4;i++)rr(-200+i*120,-300,50,50,6,'#2a1a0e');}}
  x.restore();}
function mocker(X,Y,s,i,laugh=1){person(X,Y,s,{robe:['#6a3a3a','#3a4a6a','#5a5a3a','#4a3a5a','#6a4a2a'][i%5],head:i%2?'turban':'cap',hc:i%2?'#d8ccb4':'#3a2a1a',aR:-1.9-Math.sin(T*8+i)*.15*laugh,aL:.3,bob:Math.abs(Math.sin(T*9+i))*6*laugh,dir:i%2?-1:1,belt:i%3==0?'#c9993a':null});}
function buildSite(prog,mock){sky([[0,'#5aa0d0'],[.6,'#f0d8a8'],[1,'#f4e0b8']]);glow(850,420,300,'rgba(255,250,220,.7)');ell(850,420,70,70,'#fff6d8');
  L(.3,()=>hills(1100,'#b8a070',40,1));L(.6,()=>{hills(1260,'#9a8a5a',30,2);});
  L(1,()=>{ark(540,1240,1.0,prog,prog>=1);rect(-600,1300,2280,900,'#8a7a4a');for(let i=0;i<12;i++)rect(80+i*80,1290,50,10,'#6a4a2a');
   if(mock)for(let i=0;i<4;i++){const X=((T*60+i*300)%1500)-200;mocker(X,1640+(i%2)*40,1.05,i,mock);}});}
function idols(){sky([[0,'#2a1c4a'],[.55,'#b05a5a'],[1,'#f0a070']]);glow(540,1150,600,'rgba(255,180,120,.5)');
  L(.3,()=>{hills(1150,'#6a3a48',40);for(let i=0;i<7;i++){const X=-100+i*200,h=120+H(i)*100;rect(X,1180-h,150,h+40,'#4a2a38');}});
  L(1,()=>{rect(-600,1400,2280,900,'#3a2030');for(let i=0;i<5;i++){const X=140+i*200,h=320+H(i*3)*160;rr(X-50,1420-h,100,h,30,'#5a4a50');ell(X,1420-h,60,60,'#6a5a60');rect(X-70,1400,140,30,'#4a3a40');}
   for(let i=0;i<3;i++)person(250+i*280,1750,1.1,{robe:['#5a2a2a','#2a3a5a','#4a4a2a'][i],head:'cap',hc:'#2a1a10',aR:-2.4,aL:-2.2,dir:i%2?-1:1});});}
function timelapse(t){const k=(t*0.9)%1;const day=Math.sin(k*Math.PI*2)*.5+.5;
  sky([[0,`rgb(${20+80*day|0},${30+120*day|0},${60+150*day|0})`],[1,`rgb(${60+180*day|0},${50+150*day|0},${70+110*day|0})`]]);stars(120,4,1-day);
  const a=k*Math.PI*2;ell(540+Math.cos(a-Math.PI/2)*520,1100+Math.sin(a-Math.PI/2)*600,70,70,'#ffe6a0');ell(540+Math.cos(a+Math.PI/2)*520,1100+Math.sin(a+Math.PI/2)*600,55,55,'#eef0f8');
  L(1,()=>{hills(1200,'#1a1424',40);for(let i=0;i<8;i++){const X=-100+i*170,h=120+H(i)*120;rect(X,1300-h,140,h+600,'#120e1a');}});}
function leaders(){sky([[0,'#e0a060'],[1,'#f4d098']]);L(.3,()=>{columns('#c89a5a','#d8aa6a',4,500,1300,330,-40);});L(.6,()=>rect(-600,1300,2280,900,'#a87a48'));
  L(1,()=>{const R=['#7a2a2a','#2a3a6a','#5a2a5a','#2a5a3a'];for(let i=0;i<4;i++){const X=180+i*240;person(X,1660+(i%2)*30,1.3,{robe:R[i],head:'turban',hc:'#f0e6d0',aR:i==1?-1.7+Math.sin(T*3)*.08:.9,aL:i==1?.2:-.9,belt:'#d9b34a',dir:i<2?1:-1});}});}
function revelation(dim){sky([[0,'#0a1230'],[1,'#3a3a5a']]);stars(100,6,.8);rays(540,-250,'rgba(255,240,200,.85)',.55,7,.45,2400);glow(540,1250,500,'rgba(255,240,200,.35)');
  L(1,()=>{rect(-600,1350,2280,900,'#2a2838');for(let i=0;i<7;i++){x.save();x.translate(400+i*40,1330-i*16);x.rotate(-.05+i*.02);rr(-220,-16,440,32,8,i%2?'#8a5a2e':'#7a4e28');x.restore();}
   x.save();x.translate(760,1300);x.rotate(.5);rect(-6,-90,12,140,'#4a3018');rect(-30,-100,60,30,'#8a8a8a');x.restore();});
  if(dim)rect(0,0,1080,1920,`rgba(0,0,0,${dim})`);}
function oven(bub,storm){sky([[0,'#1a1e2a'],[1,'#4a4a50']]);for(let i=0;i<8;i++){const X=((H(i)*1400+T*20*(1+H(i*2)))%1600)-300;ell(X,200+H(i*3)*500,260,90,'rgba(30,32,44,.9)');}
  if(storm>0&&Math.sin(T*7)>.96){rect(0,0,1080,1920,'rgba(230,240,255,.35)');}
  L(1,()=>{rect(-600,1400,2280,900,'#3a3226');x.beginPath();x.moveTo(300,1420);x.quadraticCurveTo(300,1020,540,1000);x.quadraticCurveTo(780,1020,780,1420);x.closePath();x.fillStyle='#9a6a44';x.fill();x.fillStyle='rgba(0,0,0,.15)';x.fillRect(540,1000,240,420);
   ell(540,1010,110,26,'#2a1a10');
   if(bub>0){for(let i=0;i<40;i++){const life=((T*1.2+H(i))%1),ang=-Math.PI/2+(H(i*3)-.5)*1.6,v=220+H(i*5)*260;const px=540+Math.cos(ang)*v*life*bub,py=1005+Math.sin(ang)*v*life*bub+700*life*life*bub;x.globalAlpha=(1-life)*.9*bub;ell(px,py,10,14,'#9cc8e8');}x.globalAlpha=1;
    x.globalAlpha=bub;ell(540,1000,120,30,'#7ab0d8');x.globalAlpha=1;
    rect(-600,1420+((1-bub)*80),2280,40*bub,'rgba(120,170,210,.6)');}});}
function animal(X,Y,s,kind,col,bob){x.save();x.translate(X,Y-bob);x.scale(s,s);
  if(kind==='bird'){ell(0,-40,40,26,col);ell(34,-60,18,18,col);poly([[48,-62],[70,-58],[48,-54]],'#e0a030');x.restore();return;}
  const L1=kind==='big'?90:60;for(const lx of[-50,-20,30,55])rect(lx,-L1,16,L1,shade(col,.8));ell(0,-L1-30,90,50,col);ell(80,-L1-60,34,30,col);
  if(kind==='big'){rect(100,-L1-56,18,80,col);ell(60,-L1-70,30,40,shade(col,.85));}
  if(kind==='horn'){poly([[80,-L1-88],[96,-L1-130],[100,-L1-86]],'#e8dcc0');}
  x.restore();}
function boarding(){sky([[0,'#3a3a4a'],[1,'#6a6a70']]);for(let i=0;i<6;i++)ell(((H(i)*1400+T*30)%1600)-300,220+H(i*3)*400,300,90,'rgba(40,42,52,.8)');
  L(.6,()=>{ark(620,1240,1.15,1,1);});
  L(1,()=>{rect(-600,1420,2280,900,'#4a4232');x.save();x.translate(300,1430);x.rotate(-.28);rect(0,-20,520,30,'#6a4a2a');x.restore();
   const A=[['big','#8a8a90'],['horn','#a07a4a'],['small','#c8a060'],['bird','#e8e8e8'],['small','#6a4a3a'],['horn','#d0c0a0']];
   for(let i=0;i<A.length;i++){const p=((T*.12+i/A.length)%1);const px=lerp(-150,760,p),py=lerp(1720,1340,clamp((px-280)/480));for(let j=0;j<2;j++)animal(px-j*90,py+j*14,.75-(A[i][0]=='big'?0:.15),A[i][0],A[i][1],Math.abs(Math.sin(T*6+i+j))*8);}});}
function rain(a=1,ang=.18){x.save();x.strokeStyle=`rgba(200,215,240,${.35*a})`;x.lineWidth=2;for(let i=0;i<140;i++){const px=(H(i)*1400+T*200*ang)%1400-160,py=(H(i*2)*2000+T*1500)%2000-40;x.beginPath();x.moveTo(px,py);x.lineTo(px-ang*70,py+70);x.stroke();}x.restore();}
function waves(amp,col,y,ph,spd){x.beginPath();x.moveTo(-600,2300);for(let X=-600;X<=1700;X+=20){x.lineTo(X,y+Math.sin(X/230+T*spd+ph)*amp+Math.sin(X/97+T*spd*1.7)*amp*.25);}x.lineTo(1700,2300);x.closePath();x.fillStyle=col;x.fill();}
function storm(boat){sky([[0,'#05070f'],[1,'#1a2232']]);for(let i=0;i<8;i++)ell(((H(i)*1400+T*40)%1600)-300,150+H(i*3)*450,320,100,'rgba(20,24,36,.95)');
  const fl=Math.sin(T*5.3)>.93||Math.sin(T*3.1+1)>.97;if(fl){rect(0,0,1080,1920,'rgba(220,230,255,.4)');x.strokeStyle='#eef4ff';x.lineWidth=5;x.beginPath();let lx=300+H(Math.floor(T*2))*500,ly=0;x.moveTo(lx,ly);for(let k=0;k<7;k++){lx+=(H(k+Math.floor(T*2))-.5)*120;ly+=110;x.lineTo(lx,ly);}x.stroke();}
  L(.4,()=>waves(160,'#1a2c44',1000,0,1.2));
  if(boat)L(.8,()=>{const by=1150+Math.sin(T*1.3)*90,rot=Math.sin(T*1.3+.8)*.09;x.save();x.translate(540,by);x.rotate(rot);x.translate(-540,-by);ark(540,by,.95,1,1);x.restore();});
  else L(.8,()=>{x.beginPath();x.moveTo(600,1500);x.lineTo(700,1000);x.lineTo(820,920);x.lineTo(900,1060);x.lineTo(1000,1500);x.closePath();x.fillStyle='#14181f';x.fill();});
  L(1,()=>{waves(140,'#0f1e34',1300,2,1.5);waves(110,'#0a1628',1520,4,1.8);});rain(1,.25);}
// ---------- timeline ----------
const h1=SE.h1,n1=SE.n1,n2=SE.n2,n3=SE.n3,n4=SE.n4,q1=SE.q1,n5=SE.n5,n6=SE.n6,n7=SE.n7,q2=SE.q2,n8=SE.n8,n9=SE.n9;
const tUndH=wt('h1','und'),tDoch7=wt('n7','Doch'),tUnd5=wt('n5','Und'),tUnd6=wt('n6','und');
const SC=[
 [0,t=>{cam(1.12-.06*seg(t,0,tUndH));buildSite(.55,0);}],
 [tUndH-.05,t=>{cam(1.0+.08*seg(t,tUndH,n1.s));buildSite(.6,1);}],
 [n1.s-.1,t=>{cam(1.02+.08*seg(t,n1.s,n2.s));idols();}],
 [n2.s-.1,t=>{cam(1.0);timelapse(t-n2.s);}],
 [n3.s-.1,t=>{cam(1.0+.12*seg(t,n3.s,n4.s),0,60*seg(t,n3.s,n4.s));leaders();}],
 [n4.s-.1,t=>{cam(1.02+.05*seg(t,n4.s,q1.e));revelation(q1.s<t?.45*seg(t,q1.s-.2,q1.s+.3):0);}],
 [n5.s-.1,t=>{cam(1.04);buildSite(lerp(.6,1,seg(t,n5.s,tUnd5+.3)),seg(t,tUnd5-.2,tUnd5+.2));}],
 [n6.s-.1,t=>{cam(1.0+.12*seg(t,n6.s,n7.s));oven(seg(t,tUnd6+.3,tUnd6+1.4),1);}],
 [n7.s-.1,t=>{cam(1.04+.04*seg(t,n7.s,q2.s));boarding();}],
 [q2.s-.15,t=>{cam(1.03);boarding();rain(1);rect(0,0,1080,1920,'rgba(0,0,0,.5)');}],
 [n8.s-.1,t=>{cam(1.0+.1*seg(t,n8.s,n9.s));storm(1);}],
 [n9.s-.1,t=>{cam(1.06+.08*seg(t,n9.s,TL.endcard));storm(0);}],
 [TL.endcard-.05,t=>{cam(1.1);storm(0);rect(0,0,1080,1920,`rgba(0,0,0,${.55+.25*seg(t,TL.endcard,TL.endcard+.6)})`);}],
];
const K=[[wt('h1','riesiges'),tUndH-.05,'Ein riesiges Schiff.','gold'],[wt('h1','lachen'),n1.s-.1,'Sie lachten.','red'],
 [wt('n1','Dient'),n2.s-.1,'Nur Allah!','gold'],[wt('n2','tausend'),wt('n2','fünfzig')-.05,'1000 Jahre …',''],[wt('n2','fünfzig'),n3.s-.1,'950 Jahre.','gold'],
 [wt('n3','Mensch'),wt('n3','wir',1)-.05,'Nur ein Mensch?',''],[wt('n3','Lügner'),n4.s-.1,'Lügner!','red'],
 [wt('n5','spotteten'),n6.s-.1,'Gespottet.','red'],[wt('n6','Ofen'),n7.s-.1,'Der Ofen brodelte!','gold'],
 [wt('n7','Paar'),tDoch7-.05,'Je ein Paar.',''],[wt('n7','wenige'),q2.s-.15,'Nur wenige.','gold'],
 [wt('n8','Wogen'),n9.s-.1,'Wogen wie Berge.','gold'],[wt('n9','Sohn'),TL.endcard-.1,'Sein Sohn …','red']];
const C=[[n1.s+.1,wt('n1','Dient')-.1,'Die Reise von Nuh · Folge 1',560],[n2.s+.1,n2.e+.3,'Sure 29:14',560],[n3.s+.05,wt('n3','Mensch')-.1,'Die Anführer',560],
 [n4.s,q1.s-.2,'Allahs Eingebung',560],[wt('n6','Befehl'),wt('n6','Ofen')-.1,'Allahs Befehl',560],[n9.s+.05,wt('n9','Sohn')-.1,'Abseits …',560]];
const Q=[{sec:'q1',ref:'Sure 11:37',pre:'',post:' …'},{sec:'q2',ref:'Sure 11:41',post:' …'}];
