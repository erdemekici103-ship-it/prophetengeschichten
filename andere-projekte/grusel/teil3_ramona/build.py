import json,re,subprocess
secs=json.load(open('sections.json'))
GAP={'r1':0.5,'r2':0.4,'r3':0.9,'r4':0.5,'r5':0.6,'r6':0.4,'r7':0.25,'w1':2.2,'g1':1.9,'q1':0}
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
t=0.45; tl={'sections':{}}; allw=[]; place={}
for n,v,_ in secs:
    ws=words_of(n); a0=max(0,ws[0]['s']-0.05); a1=ws[-1]['e']+0.2; off=t-a0
    for w in ws: allw.append({'w':w['w'],'vs':w['s']+off,'ve':w['e']+off,'red':n=='w1','who':n[0]})
    place[n]=(a0,a1,t); tl['sections'][n]={'s':round(t,3),'e':round(t+a1-a0,3),'w':[{'w':w['w'],'s':round(w['s']+off,3)} for w in ws]}
    t=t+(a1-a0)+GAP[n]
END=round(t+2.4,2); tl['end']=END; tl['endcard']=round(tl['sections']['q1']['s']-0.35,2)
RED={'Name.','durchgestrichen.','weg.','Hinter','mir.','ausgezogen.','Stück.'}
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
def W(sec,word,k=0):
    ws=[w for w in tl['sections'][sec]['w'] if w['w'].strip('.,:?').lower()==word.lower()]; return ws[k]['s']
S=tl['sections']
EV={'slam':W('r4','zu'),'pack':W('r4','packte'),'go':W('r4','Noch'),'turn':W('r5','drehte'),'stuck':W('r5','bewegte'),
    'knock':W('r6','es')+0.35,'spin':W('r6','Hinter')-1.2,'open':W('r7','Tür'),'wh':S['w1']['s'],'cut':S['w1']['e']+0.25,
    'later':S['w1']['e']+0.45,'day':S['g1']['s']-0.9,'pan':S['g1']['e']+0.1,'soft':S['g1']['e']+0.9}
tl['ev']={k:round(v,3) for k,v in EV.items()}
json.dump(tl,open('timeline.json','w'),ensure_ascii=False)
print('Länge',END,'Endkarte',tl['endcard']); print({n:(S[n]['s'],S[n]['e']) for n,_,_ in secs}); print(tl['ev'])
A1='/home/user/grusel/teil1/audio/'; A2='/home/user/grusel/teil2_ramona/audio/'; inp=[];fl=[];lab=[]
def add(path,vol,at,extra='',loop=False):
    if loop: inp.extend(['-stream_loop','8'])
    inp.extend(['-i',path]); idx=inp.count('-i')-1; L=f'a{len(lab)}'; ms=int(at*1000)
    fl.append(f'[{idx}]{extra}volume={vol},adelay={ms}|{ms}[{L}]'); lab.append(f'[{L}]')
for n,v,_ in secs:
    a0,a1,t0=place[n]; add(f'audio/{n}.mp3',1.3 if n=='w1' else 1.0,t0,f'atrim={a0:.3f}:{a1:.3f},asetpts=N/SR/TB,afade=t=out:st={a1-a0-0.08:.3f}:d=0.08,')
add(A1+'sfx_roomtone.mp3',0.22,0,f'atrim=0:{EV["cut"]},afade=t=out:st={EV["cut"]-0.3:.2f}:d=0.3,',loop=True)
add(A1+'sfx_roomtone.mp3',0.15,EV['day'],f'atrim=0:{END-EV["day"]:.2f},afade=t=in:d=0.6,afade=t=out:st={END-EV["day"]-1.2:.2f}:d=1,',loop=True)
add(A1+'sfx_heartbeat.mp3',0.55,S['r2']['s'],'afade=t=out:st=4:d=2,')
add(A1+'sfx_hit.mp3',0.9,EV['slam']); add(A1+'sfx_steps.mp3',0.6,EV['go']-0.2,'atempo=1.4,')
add(A1+'sfx_lock.mp3',0.8,EV['turn']); add(A1+'sfx_lock.mp3',0.6,EV['stuck']+0.2)
add(A1+'knock3x.wav',1.0,EV['knock']); add(A1+'sfx_heartbeat.mp3',0.8,EV['knock']+1.4,'afade=t=out:st=4:d=1.5,')
add(A2+'sfx_creak.mp3',0.9,EV['open']-0.2); add(A1+'sfx_hit.mp3',1.0,EV['cut']-0.1)
add(A1+'knock3x.wav',0.3,EV['soft']); add(A1+'sfx_hit.mp3',0.7,tl['endcard'])
fc=';'.join(fl)+';'+''.join(lab)+f'amix=inputs={len(lab)}:normalize=0:duration=longest,aresample=48000[m]'
subprocess.run(['ffmpeg','-y','-loglevel','error',*inp,'-filter_complex',fc,'-map','[m]','-ac','2','audio/premix.wav'],check=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','audio/premix.wav','-af',f'apad=whole_dur={END},loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.84:level=false','-ar','48000','-t',str(END),'audio/mix.wav'],check=True)
