// node standbilder.js port folge3 ausgabeordner  -> ein Standbild je Szene (bei 80 % der Szene)
// Braucht in video.html: window.__sc=SC.map(s=>s[0]) (ab Folge 3 vorhanden)
const {chromium}=require('playwright');const [P,EP,OUT]=process.argv.slice(2);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(`http://localhost:${P}/${EP}/video.html`);await p.waitForFunction('window.__ready',{timeout:30000});
const ts=await p.evaluate(()=>window.__sc),end=await p.evaluate(()=>window.__dur);
for(let k=0;k<ts.length;k++){const t=ts[k]+((ts[k+1]??end)-ts[k])*.8;await p.evaluate(t=>renderAt(t),t);await p.screenshot({path:`${OUT}/${String(k).padStart(2,'0')}.jpg`,type:'jpeg',quality:80});}
await b.close();})();
