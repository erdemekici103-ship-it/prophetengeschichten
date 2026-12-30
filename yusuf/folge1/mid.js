// ---------- sets (Yusuf) ----------
function palm(X,Y,s,col){x.save();x.translate(X,Y);x.scale(s,s);x.strokeStyle=col;x.lineWidth=16;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(14,-160,0,-320);x.stroke();for(let k=0;k<7;k++){x.save();x.translate(0,-320);x.rotate(-2.6+k*.75+Math.sin(T+k)*.04);ell(70,0,80,13,col);x.restore();}x.restore();}

function stoneRing(X,Y,rx,ry,dark){for(let i=0;i<22;i++){const a=i/22*Math.PI*2,px=X+Math.cos(a)*rx,py=Y+Math.sin(a)*ry;ell(px,py,rx*.16,ry*.22,i%2?'#7a6a58':'#8a7a66');}ell(X,Y,rx*.86,ry*.82,dark);}
function wellTop(){rect(-600,-600,2280,3200,grad(0,1920,[[0,'#2a2418'],[1,'#141008']]));for(let i=0;i<60;i++)ell(H(i)*1200-60,H(i*2)*1920,6+H(i*3)*14,4+H(i*4)*8,'rgba(255,240,200,.06)');
  L(1,()=>{stoneRing(540,1000,430,430,'#000');const g=x.createRadialGradient(540,1000,0,540,1000,380);g.addColorStop(0,'#000');g.addColorStop(1,'#120e0a');x.fillStyle=g;x.beginPath();x.arc(540,1000,368,0,7);x.fill();
   for(let r=0;r<3;r++){x.strokeStyle=`rgba(200,210,255,${.05+.04*Math.sin(T*2+r)})`;x.lineWidth=3;x.beginPath();x.arc(540,1000,80+r*60+Math.sin(T+r)*6,0,7);x.stroke();}
   ell(540,1000,40,40,'rgba(200,215,255,.12)');});
  x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.18;poly([[0,0],[500,0],[700,1920],[300,1920]],'rgba(190,205,255,.5)');x.restore();}
function wellSide(night=1,beam=0,rope=0){if(night)sky([[0,'#05081a'],[.6,'#1a2448'],[1,'#3a3450']]);else sky([[0,'#e8b070'],[.6,'#f4d098'],[1,'#f6deb0']]);
  if(night){stars(120,4,1);}
  if(beam>0){rays(540,-250,'rgba(255,240,200,.85)',beam*.6,7,.45,2400);glow(540,1150,500,'rgba(255,240,200,.4)',beam);}
  L(.3,()=>{x.beginPath();x.moveTo(-600,1260);for(let X=-600;X<=1700;X+=40)x.lineTo(X,1180+Math.sin(X/260)*60);x.lineTo(1700,2200);x.lineTo(-600,2200);x.fillStyle=night?'#2a2236':'#d8a868';x.fill();});
  L(.6,()=>{rect(-600,1300,2280,900,night?'#1e1828':'#c89858');});
  L(1,()=>{const c1=night?'#4a4258':'#9a8a72',c2=night?'#3a3448':'#7a6a56';rect(330,1100,420,300,c1);for(let r=0;r<5;r++)for(let k=0;k<6;k++)rr(330+k*70+(r%2)*35-35,1100+r*60,66,56,8,(r+k)%2?c1:c2);ell(540,1100,210,46,c2);ell(540,1100,180,34,'#000');
   rect(340,880,20,230,'#3a2614');rect(720,880,20,230,'#3a2614');rect(320,870,440,22,'#4a3018');
   if(rope>0){x.strokeStyle='#c8a870';x.lineWidth=7;x.beginPath();x.moveTo(540,892);x.lineTo(540,892+rope*220);x.stroke();}
   else{x.strokeStyle='#c8a870';x.lineWidth=7;x.beginPath();x.moveTo(540,892);x.lineTo(540,1000);x.stroke();}});}
function tents(){sky([[0,'#3a2a5a'],[.5,'#e0906a'],[1,'#f8d098']]);glow(540,1150,600,'rgba(255,210,150,.6)');ell(540,1170,90,90,'#ffe6b8');
  L(.3,()=>{x.beginPath();x.moveTo(-600,1260);for(let X=-600;X<=1700;X+=40)x.lineTo(X,1200+Math.sin(X/300+1)*50);x.lineTo(1700,2200);x.lineTo(-600,2200);x.fillStyle='#b8785a';x.fill();});
  L(.7,()=>{rect(-600,1330,2280,900,'#9a6044');const tent=(X,Y,s,c)=>{x.save();x.translate(X,Y);x.scale(s,s);poly([[-200,0],[0,-180],[200,0]],c);poly([[0,-180],[200,0],[60,0]],'rgba(0,0,0,.18)');poly([[-40,0],[0,-90],[40,0]],'#2a1810');x.restore();};
   tent(250,1340,1.1,'#5a3a2a');tent(760,1360,1.3,'#6a4430');tent(520,1320,.8,'#4a3022');});
  L(1,()=>{palm(980,1700,1.4,'#2a1418');for(let i=0;i<5;i++)ell(150+i*200,1800+H(i)*40,60,14,'rgba(0,0,0,.2)');});}
function dreamSky(p,bow){sky([[0,'#020414'],[.6,'#0e1a40'],[1,'#1a2850']]);stars(160,7,.7);
  const cx=540,cy=420;const pts=[];for(let i=0;i<11;i++){const a=Math.PI*(1.05+i/10*.9);pts.push([cx+Math.cos(a)*430,cy+250+Math.sin(a)*300]);}
  pts.forEach(([px,py],i)=>{const k=clamp(p*12-i);if(k<=0)return;const dy=bow*(60+20*Math.sin(i));x.save();x.translate(px,py+dy);x.scale(k,k);glow(0,0,70,'rgba(255,245,200,.7)');x.fillStyle='#fff6d0';x.beginPath();for(let j=0;j<10;j++){const r=j%2?10:26,a=j/10*Math.PI*2-Math.PI/2;x.lineTo(Math.cos(a)*r,Math.sin(a)*r);}x.closePath();x.fill();x.restore();});
  const sk=clamp(p*12-11);if(sk>0){x.save();x.globalAlpha=sk;glow(300,330+bow*90,260,'rgba(255,190,80,.9)');ell(300,330+bow*90,70,70,'#ffd070');
   const o=document.createElement('canvas');o.width=o.height=200;const ox=o.getContext('2d');ox.fillStyle='#f6ecd0';ox.beginPath();ox.arc(100,100,60,0,7);ox.fill();ox.globalCompositeOperation='destination-out';ox.beginPath();ox.arc(125,85,52,0,7);ox.fill();glow(780,330+bow*90,200,'rgba(240,235,210,.4)');x.drawImage(o,680,230+bow*90);x.restore();}
  rect(0,560,1080,1400,'rgba(0,0,0,.35)');}
function tentInside(dim=0){sky([[0,'#2a1608'],[1,'#3a2210']]);
  L(.4,()=>{for(let i=0;i<9;i++){poly([[540,-200],[-400+i*240,2000],[-280+i*240,2000]],i%2?'#6a3a1e':'#7a4626');}});
  L(.8,()=>{rect(-600,1500,2280,800,'#4a2a14');for(let i=0;i<10;i++)rect(-600+i*230,1520,200,600,i%2?'#8a3a2a':'#6a2a22');for(let i=0;i<10;i++)rect(-600,1560+i*40,2280,4,'rgba(255,220,160,.08)');});
  L(1,()=>{const lx=540,ly=1380;glow(lx,ly-120,900,'rgba(255,170,80,.45)');x.save();x.translate(lx,ly);x.fillStyle='#c9993a';x.beginPath();x.moveTo(-110,-20);x.quadraticCurveTo(-100,50,0,52);x.quadraticCurveTo(90,50,105,-5);x.quadraticCurveTo(130,-20,160,-64);x.quadraticCurveTo(130,-30,100,-26);x.quadraticCurveTo(0,-42,-110,-20);x.fill();ell(-5,-26,104,16,'#e9c25a');x.restore();flame(lx+160,ly-64,1.6,1);});
  if(dim)rect(0,0,1080,1920,`rgba(0,0,0,${dim})`);}
function campfire(){sky([[0,'#04060f'],[1,'#141626']]);stars(100,11,.7);
  L(.4,()=>{x.beginPath();x.moveTo(-600,1250);for(let X=-600;X<=1700;X+=40)x.lineTo(X,1190+Math.sin(X/240)*50);x.lineTo(1700,2200);x.lineTo(-600,2200);x.fillStyle='#16121e';x.fill();});
  L(1,()=>{rect(-600,1400,2280,800,'#1e1612');glow(540,1350,900,'rgba(255,120,40,.4)');for(let k=0;k<6;k++){x.save();x.translate(540,1440);x.rotate(-.9+k*.36);rr(-12,-110,24,130,8,'#3a2414');x.restore();}
   for(let k=0;k<5;k++)flame(500+k*20,1420,2.6-Math.abs(k-2)*.4,k*3);
   for(let i=0;i<30;i++){const life=((T*.7+H(i))%1),px=540+(H(i*3)-.5)*160+Math.sin(T*3+i)*30*life,py=1330-life*700;x.globalAlpha=(1-life)*.9;ell(px,py,4,4,'#ffb050');}x.globalAlpha=1;
   for(let i=0;i<8;i++){const a=i/8*Math.PI*2;ell(540+Math.cos(a)*300,1470+Math.sin(a)*60,40,14,'rgba(0,0,0,.35)');}});}
function desertPath(){sky([[0,'#f0b878'],[.6,'#f6d498'],[1,'#f8e2b8']]);glow(880,500,400,'rgba(255,240,200,.6)');ell(880,500,80,80,'#fff2d0');
  L(.3,()=>{x.beginPath();x.moveTo(-600,1100);for(let X=-600;X<=1700;X+=40)x.lineTo(X,1060+Math.sin(X/280+2)*50);x.lineTo(1700,2200);x.lineTo(-600,2200);x.fillStyle='#d8a060';x.fill();
   x.save();x.translate(540,1080);x.scale(.4,.4);rect(-200,-120,400,120,'#8a7a62');ell(0,-120,200,44,'#6a5a46');rect(-190,-330,16,220,'#4a3018');rect(174,-330,16,220,'#4a3018');rect(-210,-340,420,20,'#5a3a20');x.restore();});
  L(.7,()=>{rect(-600,1200,2280,900,'#c88e50');x.beginPath();x.moveTo(440,2000);x.quadraticCurveTo(600,1500,530,1110);x.lineTo(550,1110);x.quadraticCurveTo(700,1500,700,2000);x.fillStyle='#b07a40';x.fill();});
  L(1,()=>{for(let i=0;i<10;i++){const k=i/10,yy=lerp(1880,1250,k),xx=lerp(580,540,k)+(i%2?14:-14),s=lerp(1.3,.4,k);ell(xx,yy,13*s,24*s,'rgba(80,50,20,.4)');}palm(80,1800,1.5,'#4a3018');});}
function shirt(stain){sky([[0,'#2a1a3a'],[.5,'#b0505a'],[1,'#e8804a']]);glow(540,1150,600,'rgba(255,150,80,.55)');
  L(.3,()=>{x.beginPath();x.moveTo(-600,1220);for(let X=-600;X<=1700;X+=40)x.lineTo(X,1170+Math.sin(X/250)*40);x.lineTo(1700,2200);x.lineTo(-600,2200);x.fillStyle='#6a3038';x.fill();
   const tent=(X,Y,s,c)=>{poly([[X-200*s,Y],[X,Y-180*s],[X+200*s,Y]],c);};tent(300,1230,.7,'#3a1a22');tent(800,1240,.9,'#3a1a22');});
  L(1,()=>{rect(-600,1300,2280,900,'#8a4a34');x.save();x.translate(540,1420);x.rotate(-.06);
   x.fillStyle='#e8dcc4';x.beginPath();x.moveTo(-120,-160);x.lineTo(-260,-110);x.lineTo(-220,-20);x.lineTo(-130,-50);x.lineTo(-140,170);x.lineTo(140,170);x.lineTo(130,-50);x.lineTo(220,-20);x.lineTo(260,-110);x.lineTo(120,-160);x.quadraticCurveTo(0,-110,-120,-160);x.fill();
   x.fillStyle='rgba(0,0,0,.12)';x.fillRect(0,-140,140,310);
   if(stain>0){x.globalAlpha=stain;x.fillStyle='#5a1a16';x.beginPath();x.ellipse(-30,40,70,46,.4,0,7);x.fill();x.beginPath();x.ellipse(40,-10,40,30,-.3,0,7);x.fill();x.beginPath();x.ellipse(-70,100,30,22,0,0,7);x.fill();}
   x.restore();});}
function wellBelow(drop){rect(-600,-600,2280,3200,'#050403');
  L(1,()=>{const g=x.createRadialGradient(540,330,0,540,330,700);g.addColorStop(0,'rgba(220,230,255,.55)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(-600,-400,2280,1600);
   ell(540,330,240,240,'#9ab0d8');ell(540,330,240,240,'rgba(255,255,255,.12)');stars(20,3,.6);
   for(let r=0;r<16;r++){const yy=330+260+r*95;const w=520+r*34;for(let k=0;k<6;k++)rr(540-w/2+k*w/6+(r%2)*20,yy,w/6-8,85,10,`rgba(${60-r*3},${52-r*3},${44-r*2},1)`);}
   x.save();x.beginPath();x.rect(0,0,1080,1920);x.restore();
   for(let i=0;i<2;i++)ell(540+(i?60:-60),330,16,30,'#0a0a0a');
   const by=lerp(300,980,drop);x.strokeStyle='#c8a870';x.lineWidth=6;x.beginPath();x.moveTo(540,250);x.lineTo(540,by);x.stroke();
   x.save();x.translate(540,by);x.rotate(Math.sin(T*2)*.06);poly([[-60,0],[60,0],[48,110],[-48,110]],'#6a4a2a');rect(-62,0,124,12,'#3a2414');x.strokeStyle='#3a2414';x.lineWidth=6;x.beginPath();x.arc(0,0,60,Math.PI,0);x.stroke();x.restore();});
  rect(0,1500,1080,420,grad(1500,1920,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.9)']]));}
// ---------- timeline ----------
const h1=SE.h1,n1=SE.n1,q1=SE.q1,n2=SE.n2,n3=SE.n3,n4=SE.n4,n5=SE.n5,n6=SE.n6,q2=SE.q2,n7=SE.n7;
const tUndH=wt('h1','Und'),tSie3=wt('n3','Sie'),tTotet=wt('n4','Tötet'),tDoch5=wt('n5','Doch'),tMit=wt('n6','Mit'),tSie6=wt('n6','Sie'),tKam=wt('n7','kam'),tSonst=wt('n2','Sonst');
const SC=[
 [0,t=>{cam(1.0+.18*seg(t,0,tUndH));wellTop();}],
 [tUndH-.05,t=>{cam(1.12-.08*seg(t,tUndH,n1.s),0,40);wellSide(1,0,0);}],
 [n1.s-.1,t=>{cam(1.02+.08*seg(t,n1.s,q1.s),-30*seg(t,n1.s,q1.s));tents();}],
 [q1.s-.15,t=>{cam(1.02+.04*seg(t,q1.s,q1.e));dreamSky(seg(t,wt('q1','elf')-.2,wt('q1','Mond')+.3),seg(t,wt('q1','niederwerfen')-.2,wt('q1','niederwerfen')+.8));}],
 [n2.s-.1,t=>{cam(1.0+.1*seg(t,n2.s,tSonst));tentInside();}],
 [tSonst-.05,t=>{cam(1.14-.06*seg(t,tSonst,n3.s),0,-60);tentInside(.35);}],
 [n3.s-.1,t=>{cam(1.0+.12*seg(t,n3.s,n4.s));campfire();}],
 [n4.s-.1,t=>{cam(1.04+.1*seg(t,n4.s,n5.s),0,-80*seg(t,n4.s,n5.s));desertPath();}],
 [n5.s-.1,t=>{cam(1.04);wellSide(0,0,seg(t,n5.s,n5.s+1.4));}],
 [tDoch5-.05,t=>{cam(1.0+.1*seg(t,tDoch5,n6.s));wellSide(1,seg(t,tDoch5+.1,tDoch5+1.0),1);}],
 [n6.s-.1,t=>{cam(1.02+.06*seg(t,n6.s,tSie6));shirt(seg(t,wt('n6','Blut')-.3,wt('n6','Blut')+.4));}],
 [tSie6-.05,t=>{cam(1.12,0,40);shirt(1);rect(0,0,1080,1920,'rgba(10,0,0,.25)');}],
 [q2.s-.15,t=>{cam(1.03);tentInside(.55);}],
 [n7.s-.1,t=>{cam(1.0+.08*seg(t,n7.s,TL.endcard));wellBelow(seg(t,tKam,n7.e+.6));}],
 [TL.endcard-.05,t=>{cam(1.08);wellBelow(1);rect(0,0,1080,1920,`rgba(0,0,0,${.55+.25*seg(t,TL.endcard,TL.endcard+.6)})`);}],
];
const K=[[wt('h1','tief'),tUndH-.05,'Ganz unten.',''],[wt('h1','Brüder'),n1.s-.1,'Seine Brüder.','red'],
 [wt('n2','Erzähle'),tSonst-.05,'Erzähl es nicht!','gold'],[wt('n2','List'),n3.s-.1,'Eine List.',''],
 [wt('n3','Neid'),tSie3-.05,'Neid.','red'],[wt('n3','lieber'),n4.s-.1,'Lieber als wir?',''],
 [tTotet,wt('n4','werft')-.05,'Tötet ihn nicht …',''],[wt('n4','Tiefe'),n5.s-.1,'In den Brunnen.','gold'],
 [wt('n5','genau'),tDoch5-.05,'Genau das.','red'],
 [wt('n6','falschem'),tSie6-.05,'Falsches Blut.','red'],[wt('n6','Wolf'),q2.s-.15,'Der Wolf?','gold'],
 [wt('n7','Eimer'),TL.endcard-.1,'Ein Eimer …','gold']];
const C=[[n1.s+.1,q1.s-.2,'Die Reise von Yusuf · Folge 1',560],[n2.s+.05,wt('n2','Erzähle')-.1,'Sein Vater',560],[n3.s+.05,wt('n3','Neid')-.1,'Seine Brüder',560],
 [wt('n5','Allah')-.1,n5.e+.2,'Allahs Eingebung',560],[n6.s+.05,wt('n6','falschem')-.1,'Am Abend',560],[n7.s+.05,wt('n7','Eimer')-.1,'Tief unten im Brunnen',560]];
const Q=[{sec:'q1',ref:'Sure 12:4',map:{'Mond':'Mond,'}},{sec:'q2',cut:'Nein!',ref:'Sure 12:18',map:{'So':'(So','es,':'es,)','zu':'(zu','üben.':'üben).'}}];
