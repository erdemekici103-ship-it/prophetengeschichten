const {chromium}=require('playwright');const fs=require('fs');
const font=fs.readFileSync('/home/user/muhammad/fonts/Anton-Regular.ttf').toString('base64');
const H=n=>{const s=Math.sin(n*12.9898+78.233)*43758.5453;return s-Math.floor(s)};
let stars='';for(let i=0;i<90;i++)if(Math.hypot(H(i)*1080-540,H(i*2+5)*600-365)>280)stars+=`<circle cx="${H(i)*1080}" cy="${H(i*2+5)*600}" r="${1.5+H(i*7)*3}" fill="#fff4d6" opacity="${.3+.6*H(i*3)}"/>`;
function svg(text){
 const mx=540,my=text?340:375,R=text?215:265;
 // Sichel: grosser Kreis minus versetzter Kreis
 const moon=`<mask id="m"><rect width="1080" height="1080" fill="#000"/><circle cx="${mx}" cy="${my}" r="${R}" fill="#fff"/><circle cx="${mx+R*.36}" cy="${my-R*.2}" r="${R*.8}" fill="#000"/></mask>
 <circle cx="${mx}" cy="${my}" r="${R*2}" fill="url(#mg)"/><circle cx="${mx}" cy="${my}" r="${R}" fill="url(#gold)" mask="url(#m)"/>`;
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 1080 1080"><defs>
 <linearGradient id="sky" x2="0" y2="1"><stop offset="0" stop-color="#071237"/><stop offset=".42" stop-color="#17306b"/><stop offset=".66" stop-color="#d9824a"/><stop offset="1" stop-color="#ffc56e"/></linearGradient>
 <linearGradient id="gold" x2="1" y2="1"><stop offset="0" stop-color="#ffeaa8"/><stop offset="1" stop-color="#f0b43c"/></linearGradient>
 <radialGradient id="mg"><stop offset="0" stop-color="#ffd98a" stop-opacity=".38"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
 <radialGradient id="hg"><stop offset="0" stop-color="#fff3c4"/><stop offset=".35" stop-color="#ffd070" stop-opacity=".7"/><stop offset="1" stop-color="#ffb050" stop-opacity="0"/></radialGradient>
 <linearGradient id="path" x2="0" y2="1"><stop offset="0" stop-color="#fffbe6"/><stop offset="1" stop-color="#ffc64f"/></linearGradient>
 <linearGradient id="d1" x2="0" y2="1"><stop offset="0" stop-color="#7c3f4c"/><stop offset="1" stop-color="#3c1d3c"/></linearGradient>
 <linearGradient id="d2" x2="0" y2="1"><stop offset="0" stop-color="#43224a"/><stop offset="1" stop-color="#150d2c"/></linearGradient>
 <filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="20"/></filter></defs>
 <rect width="1080" height="1080" fill="url(#sky)"/>${stars}${moon}
 <ellipse cx="560" cy="712" rx="420" ry="190" fill="url(#hg)"/>
 <path d="M0 690Q260 640 560 716Q820 660 1080 700V1080H0Z" fill="url(#d1)"/>
 <path d="M0 790Q240 730 520 800T1080 780V1080H0Z" fill="url(#d2)"/>
 <g id="p"><path d="M553 712C640 748 700 772 610 812C500 860 330 880 380 1080H720C640 930 790 870 770 800C750 748 650 735 567 712Z" fill="#ffcf6a" opacity=".55" filter="url(#b)"/>
 <path d="M553 712C640 748 700 772 610 812C500 860 330 880 380 1080H720C640 930 790 870 770 800C750 748 650 735 567 712Z" fill="url(#path)"/></g>
 ${text?`<text x="540" y="690" text-anchor="middle" font-family="Anton" font-size="185" letter-spacing="4" fill="#fff6dc" stroke="#0a1233" stroke-width="22" paint-order="stroke" stroke-linejoin="round">DIE REISE</text>`:''}
 </svg>`}
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1080}});
const css=`<style>@font-face{font-family:Anton;src:url(data:font/ttf;base64,${font})}body{margin:0}svg{display:block}</style>`;
const src={};
for(const [n,t] of [['a',0],['b',1]]){await p.setContent(css+svg(t));await p.evaluate(()=>document.fonts.load('80px Anton'));const buf=await p.screenshot({path:`profilbild-${n}.png`});src[n]=buf.toString('base64');}
await p.setViewportSize({width:1100,height:560});
await p.setContent(`<body style="margin:0;background:#111;display:flex;gap:20px;align-items:center;padding:20px">`+['a','b'].map(n=>[380,96].map(s=>`<img src="data:image/png;base64,${src[n]}" width=${s} height=${s} style="border-radius:50%">`).join('')).join(''));
await p.waitForTimeout(500);await p.screenshot({path:process.argv[2]});await b.close()})();
