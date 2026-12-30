import json,re,subprocess
secs=json.load(open('sections.json'))
GAP={'e1':0.8,'e2':0.4,'e3':0.3,'f1':0.8,'e4':0.4,'m1':0.5,'e5':1.2,'e6':0.5,'e7':0}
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
t=0.4; tl={'sections':{}}; allw=[]; place={}
for n,v,_ in secs:
    ws=words_of(n); a0=max(0,ws[0]['s']-0.05); a1=ws[-1]['e']+0.2; off=t-a0
    for w in ws: allw.append({'w':w['w'],'vs':w['s']+off,'ve':w['e']+off,'who':n[0]})
    place[n]=(a0,a1,t); tl['sections'][n]={'s':round(t,3),'e':round(t+a1-a0,3),'w':[{'w':w['w'],'s':round(w['s']+off,3)} for w in ws]}
    t=t+(a1-a0)+GAP[n]
tl['endcard']=round(t+0.9,2); END=round(tl['endcard']+2.8,2); tl['end']=END
RED={'dreimal','zurück.','Auge.','Kopf.','gezogen.','nass.','Bitte.'}
caps=[];g=[]
for i,w in enumerate(allw):
    g.append({'w':w['w'],'s':round(w['vs'],3),'red':w['w'] in RED,'who':w['who']})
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
S=tl['sections']
def W(sec,word,k=0):
    ws=[w for w in S[sec]['w'] if w['w'].strip('.,:?-').lower()==word.lower()]; return ws[k]['s']
EV={'auge':W('e2','Auge'),'morgen':W('e4','Morgen'),'kopf':W('e4','Kopf'),'tonne':W('e5','Mülltonne'),'fenster':W('e5','Fenster'),
    'wake':W('e6','aufgewacht'),'pull':W('e6','gezogen'),'beside':W('e7','Puppe'),'nass':W('e7','nass')}
tl['ev']={k:round(v,3) for k,v in EV.items()}
json.dump(tl,open('timeline.json','w'),ensure_ascii=False)
print('Länge',END,'Endkarte',tl['endcard']); print({n:(S[n]['s'],S[n]['e']) for n,_,_ in secs}); print(tl['ev'])
A1='/home/user/grusel/teil1/audio/'; inp=[];fl=[];lab=[]
def add(path,vol,at,extra='',loop=False):
    if loop: inp.extend(['-stream_loop','8'])
    inp.extend(['-i',path]); idx=inp.count('-i')-1; L=f'a{len(lab)}'; ms=int(at*1000)
    fl.append(f'[{idx}]{extra}volume={vol},adelay={ms}|{ms}[{L}]'); lab.append(f'[{L}]')
for n,v,_ in secs:
    a0,a1,t0=place[n]; add(f'audio/{n}.mp3',1.0,t0,f'atrim={a0:.3f}:{a1:.3f},asetpts=N/SR/TB,afade=t=out:st={a1-a0-0.08:.3f}:d=0.08,')
m0=S['e2']['s']-0.3; m1=S['f1']['e']+0.4
add('audio/sfx_markt.mp3',0.35,m0,f'atrim=0:{m1-m0:.2f},afade=t=in:d=0.5,afade=t=out:st={m1-m0-0.8:.2f}:d=0.8,',loop=True)
add(A1+'sfx_roomtone.mp3',0.2,0,f'atrim=0:{m0},afade=t=out:st={m0-0.4:.2f}:d=0.4,',loop=True)
add(A1+'sfx_roomtone.mp3',0.2,m1,f'atrim=0:{END-m1:.2f},afade=t=in:d=0.5,afade=t=out:st={END-m1-1.2:.2f}:d=1,',loop=True)
add(A1+'sfx_hit.mp3',0.6,EV['kopf']); add(A1+'sfx_steps.mp3',0.4,S['e5']['s']-0.2)
add('audio/sfx_tonne.mp3',0.8,EV['tonne']+0.5); add('audio/sfx_decke.mp3',0.8,EV['pull']-0.6)
add(A1+'sfx_heartbeat.mp3',0.7,EV['beside']-0.3,'afade=t=out:st=4:d=2,'); add(A1+'sfx_drip.mp3',0.8,EV['nass']+0.2)
add(A1+'sfx_hit.mp3',0.9,tl['endcard'])
fc=';'.join(fl)+';'+''.join(lab)+f'amix=inputs={len(lab)}:normalize=0:duration=longest,aresample=48000[m]'
subprocess.run(['ffmpeg','-y','-loglevel','error',*inp,'-filter_complex',fc,'-map','[m]','-ac','2','audio/premix.wav'],check=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','audio/premix.wav','-af',f'apad=whole_dur={END},loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.84:level=false','-ar','48000','-t',str(END),'audio/mix.wav'],check=True)
