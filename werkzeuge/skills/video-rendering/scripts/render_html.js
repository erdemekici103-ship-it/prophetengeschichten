// Deterministischer HTML→MP4-Renderer (Playwright + FFmpeg).
// Seite muss window.renderAt(t) (darf async sein) und window.__ready=true bereitstellen.
// Aufruf: node render_html.js <url> <out.mp4> <dauer_s> [fps=30] [start_s=0] [breite=1080] [hoehe=1920]
const {chromium}=require('playwright');const {spawn}=require('child_process');
const [url,out]=[process.argv[2],process.argv[3]];
const dur=+process.argv[4], fps=+(process.argv[5]||30), st=+(process.argv[6]||0);
const W=+(process.argv[7]||1080), H=+(process.argv[8]||1920);
if(!url||!out||!dur){console.error('Aufruf: node render_html.js <url> <out.mp4> <dauer_s> [fps] [start] [w] [h]');process.exit(1);}
(async()=>{
  const b=await chromium.launch();
  const p=await b.newPage({viewport:{width:W,height:H}});
  let errors=0; p.on('pageerror',e=>{errors++;console.log('SEITENFEHLER',e.message);});
  await p.goto(url); await p.waitForFunction('window.__ready===true',{timeout:120000});
  await p.evaluate(()=>document.fonts&&document.fonts.ready);
  const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(fps),'-i','-',
    '-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-r',String(fps),'-movflags','+faststart',out]);
  ff.stderr.on('data',d=>process.stderr.write(d));
  const N=Math.round(dur*fps), t0=Date.now();
  for(let f=0;f<N;f++){
    await p.evaluate(async t=>{await window.renderAt(t);},st+f/fps);
    const buf=await p.screenshot({type:'jpeg',quality:92});
    if(!ff.stdin.write(buf)) await new Promise(r=>ff.stdin.once('drain',r));
    if(f%150===0) console.log(`${f}/${N} Frames, ${((Date.now()-t0)/1000).toFixed(0)} s`);
  }
  ff.stdin.end(); const code=await new Promise(r=>ff.on('close',r)); await b.close();
  if(code!==0||errors){console.error(`FEHLER: ffmpeg=${code}, Seitenfehler=${errors}`);process.exit(2);}
  console.log('fertig',out,`${N} Frames in ${((Date.now()-t0)/1000).toFixed(1)} s`);
})();
