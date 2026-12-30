import json,re,subprocess
OLD=json.load(open('/home/user/grusel/teil1/captions.json'))
oldw_all=[w for g in OLD for w in g['words']]; oldw=oldw_all[:-4]; WH=oldw_all[-4:]
red={w['w'] for w in oldw if w.get('red')}
secs=json.load(open('sections.json'))
def words_of(n):
    al=json.load(open(f'audio/{n}.json')); ch,st,en=al['characters'],al['character_start_times_seconds'],al['character_end_times_seconds']
    out=[];cur='';s=None;inb=False;pe=0
    for c,a,b in zip(ch,st,en):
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
W={n:words_of(n) for n,_ in secs}
# old tokens per section (s1 has '3:17' token instead of 'drei Uhr siebzehn' -> 3 vs 4 tokens)
cnt=[len(W[n]) for n,_ in secs]; cnt_old=cnt[:]; cnt_old[0]-=1
assert sum(cnt_old)==len(oldw),(sum(cnt_old),len(oldw))
i=0; old_rng=[]; old_sent=[]
for k,(n,_) in enumerate(secs):
    ws=oldw[i:i+cnt_old[k]]; old_rng.append((ws[0]['s'],ws[-1]['e'])); old_sent.append(ws); i+=cnt_old[k]
# place new sections: keep old gaps between sections
PAD=0.05; place={}; t=old_rng[0][0]; anchors=[]
for k,(n,_) in enumerate(secs):
    ws=W[n]; a0=ws[0]['s']-PAD; a1=ws[-1]['e']+0.15
    if k>0: t=prev_end+max(0.35,old_rng[k][0]-old_rng[k-1][1])
    place[n]=(a0,a1,t)                       # trim a0..a1, starts at video time t
    off=t-a0; 
    for w in ws: w['vs']=w['s']+off; w['ve']=w['e']+off
    # anchors: section start/end + sentence starts (matched by index, except s1 interior)
    anchors.append((old_rng[k][0],ws[0]['vs'])); anchors.append((old_rng[k][1],ws[-1]['ve']))
    if k>0:
        ow=old_sent[k]
        for j in range(1,len(ws)):
            if re.search(r'[.:!?]$',ws[j-1]['w']): anchors.append((ow[j]['s'],ws[j]['vs']))
    prev_end=ws[-1]['ve']
anchors.sort()
OLD_END=69.0; last_old,last_new=anchors[-1]
NEW_END=round(last_new+(OLD_END-last_old),2)
anchors=[(0,0)]+anchors+[(OLD_END,NEW_END)]
def n2o(x):  # new->old
    for (o0,n0),(o1,n1) in zip(anchors,anchors[1:]):
        if n0<=x<=n1: return o0+(o1-o0)*((x-n0)/(n1-n0) if n1>n0 else 0)
    return OLD_END
def o2n(x):
    for (o0,n0),(o1,n1) in zip(anchors,anchors[1:]):
        if o0<=x<=o1: return n0+(n1-n0)*((x-o0)/(o1-o0) if o1>o0 else 0)
    return NEW_END
json.dump({'anchors':anchors,'end':NEW_END},open('warp.json','w'))
# captions: groups of <=3 words / 18 chars, break after punctuation
caps=[];g=[]
allw=[w for n,_ in secs for w in W[n]]
for w in allw:
    g.append({'w':w['w'],'s':round(w['vs'],3),'red':w['w'] in red})
    if w['w']=='siebzehn' or len(g)>=3 or sum(len(x['w']) for x in g)>=16 or re.search(r'[.,:!?]$',w['w']):
        caps.append(g); g=[]
if g: caps.append(g)
caps.append([{'w':w['w'],'s':None,'old':w['s'],'red':True} for w in WH])
for w in caps[-1]: w['s']=round(o2n(w.pop('old')),3)
out=[]
for k,g in enumerate(caps):
    e=min(caps[k+1][0]['s'],g[-1]['s']+2.5) if k+1<len(caps) else o2n(65.1)
    out.append({'s':g[0]['s'],'e':e,'words':g})
json.dump(out,open('captions.json','w'),ensure_ascii=False)
# audio mix: narration + whisper + sfx (old times mapped)
O=lambda x:int(round(o2n(x)*1000))
inp=[];fl=[];lab=[]
for k,(n,_) in enumerate(secs):
    a0,a1,t=place[n]; inp+=['-i',f'audio/{n}.mp3']; idx=len(inp)//2-1
    fl.append(f'[{idx}]atrim={max(0,a0):.3f}:{a1:.3f},asetpts=N/SR/TB,afade=t=out:st={a1-a0-0.08:.3f}:d=0.08,adelay={int(t*1000)}|{int(t*1000)}[n{k}]'); lab.append(f'[n{k}]')
A='/home/user/grusel/teil1/audio/'
def add(f,vol,ms,extra='',loop=False):
    global inp
    if loop: inp+=['-stream_loop','8']
    inp+=['-i',A+f]; idx=len([x for x in inp if x=='-i'])-1
    L=f's{len(lab)}'; fl.append(f'[{idx}]{extra}volume={vol},adelay={ms}|{ms}[{L}]'); lab.append(f'[{L}]')
add('whisper.mp3',1.3,O(62.7))
add('sfx_roomtone.mp3',0.22,0,f'atrim=0:{NEW_END},afade=t=out:st={o2n(64.8):.2f}:d=0.5,',loop=True)
add('knock3x.wav',0.45,O(1.75));add('knock3x.wav',1.0,O(31.15));add('knock3x.wav',0.6,O(45.0))
add('sfx_hit.mp3',0.8,O(4.1));add('sfx_hit.mp3',0.7,O(43.0));add('sfx_hit.mp3',1.0,O(65.1))
add('sfx_fridge.mp3',0.7,O(20.85));add('sfx_drip.mp3',0.6,O(22.9));add('sfx_wake.mp3',0.7,O(30.05))
add('sfx_steps.mp3',0.6,O(37.45));add('sfx_lock.mp3',0.6,O(39.1))
add('sfx_heartbeat.mp3',0.8,O(55.8));add('sfx_heartbeat.mp3',0.8,O(60.6),'afade=t=out:st=3:d=1.5,')
fc=';'.join(fl)+';'+''.join(lab)+f'amix=inputs={len(lab)}:normalize=0:duration=longest,aresample=48000[m]'
subprocess.run(['ffmpeg','-y','-loglevel','error',*inp,'-filter_complex',fc,'-map','[m]','-ac','2','audio/premix.wav'],check=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','audio/premix.wav','-af',f'apad=whole_dur={NEW_END},loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.84:level=false','-ar','48000','-t',str(NEW_END),'audio/mix.wav'],check=True)
print('neue Länge',NEW_END,'| Flüstern bei',round(o2n(62.7),2),'| Klopfen',[round(o2n(x),2) for x in (1.75,31.15,45.0)],'| Endkarte',round(o2n(65.1),2))
print('Abschnitte:',{n:round(place[n][2],2) for n,_ in secs})
