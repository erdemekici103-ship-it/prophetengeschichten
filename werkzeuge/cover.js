// node cover.js port folge3 outdir t chip kickTop kickGold bottomHTML
const {chromium}=require('playwright');const [P,EP,OUT,TT,CHIP,K1,K2,BOT]=process.argv.slice(2);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(`http://localhost:${P}/${EP}/video.html`);await p.waitForFunction('window.__ready',{timeout:60000});
await p.evaluate(([TT,CHIP,K1,K2,BOT])=>{renderAt(+TT);
 for(const id of['cap','chip','fl','quote','src','end'])document.getElementById(id).style.display='none';
 const k=document.getElementById('kick');k.className='';k.style.opacity=1;k.style.transform='none';k.style.top='280px';k.style.fontSize='140px';
 k.innerHTML=K1+'<br><span style="color:#f4c24f">'+K2+'</span>';
 const d=document.createElement('div');d.style.cssText='position:absolute;left:0;right:0;top:150px;text-align:center';
 d.innerHTML='<span style="display:inline-block;background:rgba(22,14,8,.85);border:3px solid #d9b36a;color:#f3dfb0;font-weight:800;font-size:34px;letter-spacing:4px;padding:12px 30px;border-radius:999px">'+CHIP+'</span>';
 document.body.appendChild(d);
 const e=document.createElement('div');e.style.cssText='position:absolute;left:40px;right:40px;top:1660px;text-align:center;font-family:Anton;font-size:68px;color:#fff4dc;text-shadow:0 6px 0 rgba(0,0,0,.4),0 0 30px #000';
 e.innerHTML=BOT;document.body.appendChild(e);},[TT,CHIP,K1,K2,BOT]);
await p.screenshot({path:OUT+'/cover.png'});await b.close();})();
