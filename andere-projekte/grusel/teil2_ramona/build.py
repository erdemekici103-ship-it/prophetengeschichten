import json,re,subprocess
secs=json.load(open('sections.json'))
GAP={'r1':0.9,'r2':0.45,'r3':1.7,'r4':0.5,'r5':0.45,'g1':0.45,'g2':0.9,'r6':0.35,'g3':1.8,'r7':0.7,'r8':0}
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
WH0=0.3; WH=[('Endlich',0.12,0.84),('bist',1.2,1.44),('du',1.48,1.58),('wach.',1.66,1.98)]
t=3.0; tl={'whisper':WH0,'sections':{}}; allw=[{'w':w,'vs':WH0+a,'ve':WH0+b,'red':True,'who':'x'} for w,a,b in WH]; place={}
for n,v,_ in secs:
    ws=words_of(n); a0=max(0,ws[0]['s']-0.05); a1=ws[-1]['e']+0.2; off=t-a0
    for w in ws: allw.append({'w':w['w'],'vs':w['s']+off,'ve':w['e']+off,'red':n.startswith('g') and False,'who':n[0]})
    place[n]=(a0,a1,t); tl['sections'][n]={'s':round(t,3),'e':round(t+a1-a0,3),'w':[{'w':w['w'],'s':round(w['s']+off,3)} for w in ws]}
    t=t+(a1-a0)+GAP[n]
END=round(t+2.6,2); tl['end']=END; tl['endcard']=round(t+0.2,2)
# captions
RED={'innen.','Name.','Kreide','weg.','aufgemacht?'}
caps=[];g=[]
for i,w in enumerate(allw):
    g.append({'w':w['w'],'s':round(w['vs'],3),'red':w['red'] or w['w'] in RED,'who':w['who']})
    nxt=allw[i+1] if i+1<len(allw) else None
    if len(g)>=3 or sum(len(x['w']) for x in g)>=16 or re.search(r'[.,:!?]$',w['w']) or (nxt and nxt['who']!=w['who']) or (nxt and nxt['vs']-w['ve']>0.6):
        caps.append(g); g=[]
if g: caps.append(g)
out=[]
for k,g in enumerate(caps):
    last=[w for w in allw if abs(w['vs']-g[-1]['s'])<1e-6][0]['ve']
    e=min(caps[k+1][0]['s'] if k+1<len(caps) else 1e9, last+0.7)
    out.append({'s':g[0]['s'],'e':round(e,3),'words':g})
tl['captions']=out
json.dump(tl,open('timeline.json','w'),ensure_ascii=False)
print('Länge',END); print({n:(round(place[n][2],2),round(place[n][2]+place[n][1]-place[n][0],2)) for n,_,_ in secs})
# ---------- Mix ----------
def W(sec,word,k=0):
    ws=[w for w in tl['sections'][sec]['w'] if w['w'].strip('.,:?').lower()==word.lower()]; return ws[k]['s']
EV={'run':W('r1','Ich'),'slam':W('r1','zu'),'lock1':W('r1','Abgeschlossen'),'vib':W('r2','vibrierte'),'msg':tl['sections']['r3']['s']-0.35,
    'bell':tl['sections']['r3']['e']+0.35,'innen':W('g2','innen'),'key':W('r6','Schlüssel'),'night':tl['sections']['g3']['e']+0.2,
    'fit':W('r7','passte'),'turn':W('r8','drehte'),'creak':W('r8','Tür'),'chalk':W('r8','Kreide'),'name':W('r8','Name')}
tl['ev']={k:round(v,3) for k,v in EV.items()}; json.dump(tl,open('timeline.json','w'),ensure_ascii=False)
A1='/home/user/grusel/teil1/audio/'; inp=[];fl=[];lab=[]
def add(path,vol,at,extra='',loop=False):
    if loop: inp.extend(['-stream_loop','8'])
    inp.extend(['-i',path]); idx=inp.count('-i')-1; L=f'a{len(lab)}'; ms=int(at*1000)
    fl.append(f'[{idx}]{extra}volume={vol},adelay={ms}|{ms}[{L}]'); lab.append(f'[{L}]')
add('audio/whisper.mp3',1.3,WH0)
for n,v,_ in secs:
    a0,a1,t0=place[n]; add(f'audio/{n}.mp3',1.0,t0,f'atrim={a0:.3f}:{a1:.3f},asetpts=N/SR/TB,afade=t=out:st={a1-a0-0.08:.3f}:d=0.08,')
add(A1+'sfx_roomtone.mp3',0.22,0,f'atrim=0:{END},afade=t=out:st={END-1.2}:d=1,',loop=True)
add(A1+'sfx_steps.mp3',0.7,EV['run']-0.4,'atempo=1.6,'); add(A1+'sfx_hit.mp3',0.8,EV['slam']); add(A1+'sfx_lock.mp3',0.7,EV['lock1'])
add(A1+'sfx_heartbeat.mp3',0.6,tl['sections']['r1']['e']-0.6,'afade=t=out:st=4:d=2,')
add('audio/vibrate.wav',0.55,EV['vib']); add('audio/doorbell.wav',0.5,EV['bell'])
add(A1+'sfx_hit.mp3',0.45,EV['innen']); add(A1+'sfx_lock.mp3',0.45,EV['key'])
add(A1+'sfx_heartbeat.mp3',0.75,EV['night'],'afade=t=out:st=5:d=2,'); add(A1+'sfx_lock.mp3',0.8,EV['fit']); add(A1+'sfx_lock.mp3',0.8,EV['turn'])
add('audio/sfx_creak.mp3',0.8,EV['creak']-0.2); add('audio/sfx_chalk.mp3',0.6,EV['chalk']); add(A1+'sfx_hit.mp3',1.0,EV['name']+0.1); add(A1+'sfx_hit.mp3',0.8,tl['endcard'])
fc=';'.join(fl)+';'+''.join(lab)+f'amix=inputs={len(lab)}:normalize=0:duration=longest,aresample=48000[m]'
subprocess.run(['ffmpeg','-y','-loglevel','error',*inp,'-filter_complex',fc,'-map','[m]','-ac','2','audio/premix.wav'],check=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','audio/premix.wav','-af',f'apad=whole_dur={END},loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.84:level=false','-ar','48000','-t',str(END),'audio/mix.wav'],check=True)
print('Events',tl['ev'])
