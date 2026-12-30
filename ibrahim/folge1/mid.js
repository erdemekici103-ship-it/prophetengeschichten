// ---------- sets (Ibrahim) ----------
PALM_PLACEHOLDER
function statue(X,Y,s,crack=0,fall=0,seed=0){x.save();x.translate(X,Y);x.scale(s,s);const c='#8a7a6a',d='#6a5a4c';
  const parts=[[-70,-40,140,40,d],[-45,-260,90,220,c],[-80,-250,35,150,c],[45,-250,35,150,c],[-40,-340,80,80,c]];
  parts.forEach((p,i)=>{const f=fall*(i+1)/5;x.save();x.translate(p[0]+p[2]/2+(H(i+seed)-.5)*160*f,p[1]+p[3]/2+f*(-p[1]*0.9));x.rotate((H(i*3+seed)-.5)*2.2*f);
   if(i==4){ell(0,0,p[2]/2,p[3]/2,p[4]);}else rr(-p[2]/2,-p[3]/2,p[2],p[3],10,p[4]);
   if(crack>0&&i>0){x.strokeStyle=`rgba(20,14,10,${crack})`;x.lineWidth=4;x.beginPath();x.moveTo(-p[2]*.3,-p[3]*.4);x.lineTo(p[2]*.1,-p[3]*.05);x.lineTo(-p[2]*.15,p[3]*.2);x.lineTo(p[2]*.25,p[3]*.4);x.stroke();}
   x.restore();});
  rr(-30,-320,60,14,6,'rgba(0,0,0,.25)');x.restore();}
function temple(dim=0,crack=0,fall=0,people=1){sky([[0,'#1a0e08'],[1,'#3a2210']]);L(.35,()=>{columns('#6a4a2a','#8a6438',5,150,1500,300,-60);lightShafts(.14);});
  L(.7,()=>{rect(-600,1480,2280,800,'#3a2410');for(let i=0;i<8;i++)rect(-600,1480+i*46,2280,4,'rgba(0,0,0,.25)');});
  L(1,()=>{for(let i=0;i<4;i++){const X=[150,330,750,930][i];statue(X,1480,.9,crack,fall,i*7);}statue(540,1480,1.6,0,0,99);glow(540,1000,500,'rgba(255,170,90,.18)');
   if(people)for(let i=0;i<5;i++){const X=120+i*210;x.save();x.translate(X,1800);x.rotate(people>1?0:-.35);x.translate(-X,-1800);person(X,1800,1.1,{robe:['#5a2a2a','#2a3a5a','#4a4a2a','#4a2a4a','#3a4a4a'][i],head:i%2?'turban':'cap',hc:i%2?'#d8ccb4':'#2a1a10',aR:people>1?-2.6:-1.3,aL:people>1?-2.4:-1.2,dir:-1});x.restore();}});
  if(dim)rect(0,0,1080,1920,`rgba(0,0,0,${dim})`);}
function ring(torch=0,red=0){sky([[0,'#05060f'],[1,'#1a1420']]);stars(80,3,.7);
  L(.7,()=>{rect(-600,1150,2280,1000,'#1c1612');glow(540,1350,420,'rgba(255,230,170,.55)');ell(540,1360,200,60,'rgba(255,235,190,.35)');});
  L(1,()=>{const n=12;const P=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2;P.push([540+Math.cos(a)*440,1360+Math.sin(a)*170,a]);}
   P.sort((a,b)=>a[1]-b[1]).forEach(([px,py,a],i)=>{const s=lerp(.65,1.15,(py-1190)/340);person(px,py+120*s,s,{robe:['#3a2a2a','#2a2a3a','#3a3a2a'][i%3],head:i%2?'turban':'cap',hc:i%2?'#a89c88':'#1a120c',dir:Math.cos(a)>0?-1:1,torch:torch&&i%3==0,aR:torch&&i%3==0?-.6:-.1});});});
  if(red>0){x.save();x.globalCompositeOperation='multiply';x.globalAlpha=red;rect(0,0,1080,1920,'#ff4020');x.restore();}}
function crowd(arms,bg='hall'){if(bg==='hall'){sky([[0,'#2a1608'],[1,'#4a2a10']]);L(.35,()=>{columns('#6a4a2a','#8a6438',4,200,1500,330,-40);});}
  else{sky([[0,'#2a1c4a'],[.6,'#b05a5a'],[1,'#e8905a']]);}
  L(.7,()=>rect(-600,1500,2280,900,'#3a2410'));
  L(1,()=>{for(let r=0;r<2;r++)for(let i=0;i<6;i++){const X=60+i*190+r*90,Y=1620+r*200,s=1+r*.25;person(X,Y,s,{robe:['#5a2a2a','#2a3a5a','#4a4a2a','#4a2a4a','#3a4a4a','#6a4a2a'][(i+r)%6],head:(i+r)%2?'turban':'cap',hc:(i+r)%2?'#d8ccb4':'#2a1a10',aR:-2.5*arms+Math.sin(T*6+i)*.15*arms,aL:-2.3*arms,bob:Math.abs(Math.sin(T*7+i+r))*6*arms,dir:-1});}});}
function gate(leave){sky([[0,'#e0905a'],[1,'#f6c890']]);glow(540,900,600,'rgba(255,220,160,.5)');
  L(.4,()=>{rect(140,500,800,1000,'#8a6a42');rect(100,460,880,60,'#a07a4a');rect(380,880,320,620,'#1a0e06');for(let i=0;i<3;i++)statue(460+i*80,1500,.5,0,0,i);});
  L(.7,()=>rect(-600,1500,2280,900,'#b08050'));
  L(1,()=>{for(let i=0;i<5;i++){const X=420+i*70+((T-0)*80*(1+i*.1))%700,Y=1700+(i%2)*60;person(X,Y,1.05,{robe:['#5a2a2a','#2a3a5a','#4a4a2a','#4a2a4a','#3a4a4a'][i],head:i%2?'turban':'cap',hc:i%2?'#d8ccb4':'#2a1a10',bob:Math.abs(Math.sin(T*7+i))*6,dir:1});}});}
function ruins(){temple(0,1,1,2);}
function bigStatue(){sky([[0,'#0e0806'],[1,'#22140a']]);L(.4,()=>{columns('#3a2a1a','#4a3622',4,200,1500,330,-40);});L(.7,()=>rect(-600,1480,2280,800,'#2a1a0c'));
  L(1,()=>{for(let i=0;i<10;i++){x.save();x.translate(150+H(i)*800,1500+H(i*2)*80);x.rotate(H(i*3)*3);rr(-40,-25,80+H(i)*40,50,10,'#6a5a4c');x.restore();}statue(540,1480,1.9,0,0,99);glow(540,900,500,'rgba(255,190,110,.2)');});
  rect(0,0,1080,1920,'rgba(0,0,0,.5)');}
function bigFire(X,Y,w,inten){glow(X,Y-200,900*inten,'rgba(255,110,30,.6)');glow(X,Y-100,500*inten,'rgba(255,200,80,.5)');
  for(let i=0;i<14;i++){const fx=X+(H(i)-.5)*w,s=(3+H(i*3)*5)*inten;flame(fx,Y,s,i*7);}
  for(let i=0;i<50;i++){const life=((T*.6+H(i))%1),px=X+(H(i*3)-.5)*w+Math.sin(T*3+i)*40*life,py=Y-life*1200*inten;x.globalAlpha=(1-life)*.9*inten;ell(px,py,5,5,'#ffb050');}x.globalAlpha=1;}
function fireBuild(wall,fire,dark){sky([[0,'#05060f'],[1,'#1c1410']]);stars(60,9,.6);
  L(.7,()=>{rect(-600,1400,2280,900,'#1c140e');});
  L(1,()=>{const hgt=wall*360;for(let r=0;r<Math.ceil(wall*6);r++)for(let k=0;k<7;k++){const yy=1400-r*60-60;if(yy<1400-hgt)continue;rr(160+k*110+(r%2)*40,yy,104,56,8,(r+k)%2?'#6a5a4a':'#5a4a3c');}
   if(fire>0)bigFire(540,1400-hgt+20,700,fire);});
  if(dark>0)rect(0,0,1080,1920,`rgba(0,0,0,${dark})`);}
// ---------- timeline ----------
const h1=SE.h1,n1=SE.n1,q1=SE.q1,n2=SE.n2,n3=SE.n3,n4=SE.n4,n5=SE.n5,n6=SE.n6,q2=SE.q2,n7=SE.n7,n8=SE.n8;
const tUndH=wt('h1','Und'),tSchlug=wt('n4','schlug'),tStk=wt('n4','Stücke'),tAlle=wt('n4','Alle'),tMan=wt('n5','Man'),tHast=wt('n6','Hast');
const SC=[
 [0,t=>{cam(1.06+.06*seg(t,0,tUndH));ring(0,0);}],
 [tUndH-.05,t=>{cam(1.0+.1*seg(t,tUndH,n1.s));fireBuild(1,seg(t,tUndH,tUndH+1),0);}],
 [n1.s-.1,t=>{cam(1.02+.08*seg(t,n1.s,q1.s));temple(0,0,0,1);}],
 [q1.s-.15,t=>{cam(1.08+.04*seg(t,q1.s,q1.e),0,-60);temple(.5,0,0,0);}],
 [n2.s-.1,t=>{cam(1.0+.08*seg(t,n2.s,n3.s));crowd(1,'hall');}],
 [n3.s-.1,t=>{cam(1.04+.06*seg(t,n3.s,n4.s));gate(1);}],
 [n4.s-.1,t=>{cam(1.04+.06*seg(t,n4.s,n5.s));temple(.15,seg(t,tSchlug-.1,tSchlug+.4),seg(t,tStk-.2,tStk+.7),0);}],
 [n5.s-.1,t=>{cam(1.0+.08*seg(t,n5.s,n6.s));temple(.1,1,1,2);}],
 [n6.s-.1,t=>{cam(1.02+.08*seg(t,n6.s,q2.s));ring(0,0);}],
 [q2.s-.15,t=>{cam(1.04+.04*seg(t,q2.s,q2.e));bigStatue();}],
 [n7.s-.1,t=>{cam(1.04+.06*seg(t,n7.s,n8.s));ring(1,.35*seg(t,wt('n7','Verbrennt'),wt('n7','Verbrennt')+.4));}],
 [n8.s-.1,t=>{cam(1.0+.12*seg(t,n8.s,TL.endcard));fireBuild(seg(t,n8.s,wt('n8','entfachten')),seg(t,wt('n8','entfachten'),wt('n8','Feuersbrand')+.6),.6*seg(t,wt('n8','hinein'),TL.endcard));}],
 [TL.endcard-.05,t=>{cam(1.12);fireBuild(1,1,.75+.1*seg(t,TL.endcard,TL.endcard+.6));}],
];
const K=[[wt('h1','allein'),tUndH-.05,'Allein.',''],[wt('h1','verbrennen'),n1.s-.1,'Verbrennen.','red'],
 [wt('n1','Statuen'),q1.s-.15,'Statuen.',''],[wt('n2','Väter'),n3.s-.1,'Unsere Väter!',''],
 [wt('n3','Allah'),wt('n3','List')-.05,'Bei Allah …','gold'],[wt('n3','List'),n4.s-.1,'Eine List.',''],
 [tStk,tAlle-.05,'In Stücke.','red'],[wt('n4','größten'),n5.s-.1,'Außer dem größten.','gold'],
 [wt('n5','Wer'),tMan-.05,'Wer?','red'],[wt('n5','Ibrahim'),n6.s-.1,'Ibrahim!','gold'],
 [tHast,q2.s-.15,'Hast du das getan?',''],[wt('n7','Verbrennt'),n8.s-.1,'Verbrennt ihn!','red'],
 [wt('n8','Feuersbrand'),wt('n8','hinein')-.05,'Ein Feuersbrand.','red'],[wt('n8','hinein'),TL.endcard-.1,'… und hinein.','']];
const C=[[n1.s+.1,wt('n1','Statuen')-.1,'Die Reise von Ibrahim · Folge 1',560],[n2.s+.05,wt('n2','Väter')-.1,'Sein Volk',560],[wt('n3','Götzen')-.2,n4.s-.1,'Nachdem sie gingen …',1250],
 [n6.s+.05,tHast-.1,'Vor allen Augen',560],[n8.s+.05,wt('n8','Feuersbrand')-.1,'Ein Bau aus Stein',560]];
const Q=[{sec:'q1',ref:'Sure 21:52'},{sec:'q2',ref:'Sure 21:63'}];
