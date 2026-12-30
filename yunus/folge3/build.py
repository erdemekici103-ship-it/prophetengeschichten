import json,re,subprocess,sys
F=float(sys.argv[1]) if len(sys.argv)>1 else 1.07
secs=[n for n,_ in json.load(open('sections.json'))]
GAP={'h1':0.35,'a1':0.3,'q1':0.4,'a2':0.3,'q2':0.4,'a3':0.3,'q3':0.4,'a4':0.35,'a5':0.35,'a6':0.3,'q4':0.4,'c1':0}
def words_of(n):
    al=json.load(open(f'audio/{n}.json'));out=[];cur='';s=None;inb=False;pe=0
    for c,a,b in zip(al['characters'],al['character_start_times_seconds'],al['character_end_times_seconds']):
        if c=='[': inb=True; continue
        if inb:
            if c==']': inb=False
            continue
        if c.isspace() or c=='…':
            if cur: out.append({'w':cur,'s':s,'e':pe}); cur=''
            continue
        if not cur: s=a
        cur+=c; pe=b
    if cur: out.append({'w':cur,'s':s,'e':pe})
    return out
SEG=[]
for n in secs:
    W=words_of(n);st=0
    for k in range(len(W)-1):
        if W[k+1]['s']-W[k]['e']>0.4: SEG.append((n,st,k,0.22));st=k+1
    SEG.append((n,st,len(W)-1,GAP[n]))
t=0.25;tl={'sections':{}};allw=[];place=[]
def onset(n):
    o=subprocess.run(['ffmpeg','-hide_banner','-i',f'audio/{n}.mp3','-af','silencedetect=n=-35dB:d=0.05','-f','null','-'],capture_output=True,text=True).stderr
    m=re.search(r'silence_start: 0\b.*?silence_end: ([\d.]+)',o,re.S);return float(m[1]) if m else 0
for n,a,b,gap in SEG:
    ws=words_of(n)[a:b+1];a0=max(0,ws[0]['s']-0.06)
    if a==0: a0=max(0,min(a0,onset(n)-0.04))
    a1=ws[-1]['e']+0.15;dur=(a1-a0)/F
    S=tl['sections'].setdefault(n,{'s':round(t,3),'w':[]})
    for w in ws:
        vs=t+(w['s']-a0)/F;allw.append({'w':w['w'],'vs':vs,'ve':t+(w['e']-a0)/F,'q':n.startswith('q'),'sec':n})
        S['w'].append({'w':w['w'],'s':round(vs,3)})
    S['e']=round(t+dur,3);place.append((n,a0,a1,t));t+=dur+gap
tl['endcard']=round(t+0.3,2);END=round(tl['endcard']+1.9,2);tl['end']=END
caps=[];g=[]
for i,w in enumerate(allw):
    if w['q']: continue
    g.append({'w':w['w'],'s':round(w['vs'],3)})
    nxt=allw[i+1] if i+1<len(allw) else None
    if len(g)>=3 or sum(len(x['w']) for x in g)>=15 or re.search(r'[.,:!?]$',w['w']) or (nxt and (nxt['sec']!=w['sec'] or nxt['vs']-w['ve']>0.5)):
        caps.append((g,w['ve']));g=[]
if g: caps.append((g,allw[-1]['ve']))
tl['captions']=[{'s':g[0]['s'],'e':round(min(caps[k+1][0][0]['s'] if k+1<len(caps) else 1e9,ve+0.5),3),'words':g} for k,(g,ve) in enumerate(caps)]
json.dump(tl,open('timeline.json','w'),ensure_ascii=False)
print('Länge',END);print({n:(v['s'],v['e']) for n,v in tl['sections'].items()})
inp=[];fl=[]
for i,(n,a0,a1,t0) in enumerate(place):
    inp+=['-i',f'audio/{n}.mp3'];ms=int(t0*1000)
    fl.append(f'[{i}]atrim={a0:.3f}:{a1:.3f},asetpts=N/SR/TB,atempo={F},afade=t=in:d=0.03,afade=t=out:st={(a1-a0)/F-0.06:.3f}:d=0.06,adelay={ms}|{ms}[a{i}]')
fc=';'.join(fl)+';'+''.join(f'[a{i}]' for i in range(len(place)))+f'amix=inputs={len(place)}:normalize=0:duration=longest,aresample=48000[m]'
subprocess.run(['ffmpeg','-y','-loglevel','error',*inp,'-filter_complex',fc,'-map','[m]','-ac','2','audio/premix.wav'],check=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','audio/premix.wav','-af',f'apad=whole_dur={END},loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.84:level=false','-ar','48000','-t',str(END),'audio/mix.wav'],check=True)
