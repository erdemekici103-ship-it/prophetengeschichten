const {chromium}=require('playwright');const {spawn}=require('child_process');
const [url,out,dur,fps]=[process.argv[2],process.argv[3],+process.argv[4],+(process.argv[5]||30)];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(url);await p.waitForFunction('window.__ready',{timeout:60000});
const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(fps),'-i','-','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p',out]);
const st=+(process.argv[6]||0);const N=Math.round(dur*fps);const t0=Date.now();
for(let f=0;f<N;f++){await p.evaluate(t=>renderAt(t),st+f/fps);const buf=await p.screenshot({type:'jpeg',quality:92});
 if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));
 if(f%150==0)console.log(f,'/',N,((Date.now()-t0)/1000).toFixed(0)+'s');}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('fertig',out);})();
