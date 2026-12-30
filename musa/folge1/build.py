import json,re,subprocess,array
F=1.07
secs=json.load(open('sections.json'))
GAP={'n1':2.2,'n2':0.35,'q1':0.5,'n3':0.4,'n4':0.4,'n5':0.25,'q2':0.5,'n6':0.5,'n7':0.5,'n8':0}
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
for n,_ in secs:
    ws=words_of(n); a0=max(0,ws[0]['s']-0.05); a1=ws[-1]['e']+0.15; dur=(a1-a0)/F
    for w in ws: allw.append({'w':w['w'],'vs':t+(w['s']-a0)/F,'ve':t+(w['e']-a0)/F,'q':n.startswith('q'),'sec':n})
    place[n]=(a0,a1,t); tl['sections'][n]={'s':round(t,3),'e':round(t+dur,3),'w':[{'w':w['w'],'s':round(t+(w['s']-a0)/F,3)} for w in ws]}
    t=t+dur+GAP[n]
tl['title']=round(tl['sections']['n1']['e']+0.15,2)
tl['endcard']=round(t+0.35,2); END=round(tl['endcard']+2.9,2); tl['end']=END
caps=[];g=[]
for i,w in enumerate(allw):
    if w['q']: continue
    g.append({'w':w['w'],'s':round(w['vs'],3)})
    nxt=allw[i+1] if i+1<len(allw) else None
    if len(g)>=3 or sum(len(x['w']) for x in g)>=16 or re.search(r'[.,:!?]$',w['w']) or (nxt and (nxt['sec']!=w['sec'] or nxt['vs']-w['ve']>0.6)):
        caps.append(g); g=[]
if g: caps.append(g)
out=[]
for k,g in enumerate(caps):
    last=[w for w in allw if abs(w['vs']-g[-1]['s'])<2e-3][0]['ve']
    e=min(caps[k+1][0]['s'] if k+1<len(caps) else 1e9, last+0.6)
    out.append({'s':g[0]['s'],'e':round(e,3),'words':g})
tl['captions']=out
FIX={'q2':{'nicht!':'nicht.','uns,':'uns'},'n7':{'Spur!':'Spur.'}}
for sec,m in FIX.items():
    for w in tl['sections'][sec]['w']: w['w']=m.get(w['w'],w['w'])
for g in out:
    for w in g['words']: w['w']={'Spur!':'Spur.'}.get(w['w'],w['w'])
json.dump(tl,open('timeline.json','w'),ensure_ascii=False)
S=tl['sections'];print('Länge',END,'Titel',tl['title'],'Endkarte',tl['endcard']);print({n:(S[n]['s'],S[n]['e']) for n,_ in secs})
def peak(f):
    raw=subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-f','s16le','-'],capture_output=True).stdout
    d=array.array('h',raw);return max(abs(x) for x in d)/32768
inp=[];fl=[];lab=[]
def add(path,at,vol,extra='',loop=False,norm=True):
    if __import__('os').environ.get('NOSFX') and 'sfx_' in path: return
    g=vol/peak(path) if norm else vol
    if loop: inp.extend(['-stream_loop','8'])
    inp.extend(['-i',path]);i=inp.count('-i')-1;ms=max(0,int(at*1000));L=f'a{len(lab)}'
    fl.append(f'[{i}]{extra}volume={g:.3f},adelay={ms}|{ms}[{L}]');lab.append(f'[{L}]')
for n,_ in secs:
    a0,a1,t0=place[n]; add(f'audio/{n}.mp3',t0,1.0,f'atrim={a0:.3f}:{a1:.3f},asetpts=N/SR/TB,atempo={F},afade=t=out:st={(a1-a0)/F-0.06:.3f}:d=0.06,',norm=False)
import os
if os.environ.get('NOSFX'):
    fc=';'.join(fl)+';'+''.join(lab)+f'amix=inputs={len(lab)}:normalize=0:duration=longest,aresample=48000[m]'
A='audio/sfx_'
SFX=not os.environ.get('NOSFX')
def amb(name,a,b,vol):
    if not SFX: return
    d=b-a; add(A+name+'.mp3',a,vol,f'atrim=0:{d:.2f},afade=t=in:d=0.5,afade=t=out:st={max(0,d-0.6):.2f}:d=0.6,',loop=True)
T=tl['title'];N2=S['n2']['s'];Q1=S['q1']['s'];N3=S['n3']['s'];N4=S['n4']['s'];N5=S['n5']['s'];N6=S['n6']['s'];N7=S['n7']['s'];N8=S['n8']['s']
amb('night',0,T,0.25);amb('march',0.3,T,0.35)
add(A+'wind.mp3',T-0.3,0.45);add(A+'hit.mp3',T,0.55)
amb('night',T+2.2,Q1,0.2);amb('river',Q1,N5,0.22);add(A+'splash.mp3',N3+1.2,0.45)
amb('hall',N5,N6,0.22);amb('night',N6,N7,0.15);add(A+'lamp.mp3',N6+0.4,0.4)
amb('wind',N7,N8,0.12);add(A+'steps.mp3',N7+0.3,0.3)
amb('hall',N8,tl['endcard'],0.2);add(A+'baby.mp3',N8+2.0,0.22)
add(A+'hit.mp3',tl['endcard'],0.5)
fc=';'.join(fl)+';'+''.join(lab)+f'amix=inputs={len(lab)}:normalize=0:duration=longest,aresample=48000[m]'
subprocess.run(['ffmpeg','-y','-loglevel','error',*inp,'-filter_complex',fc,'-map','[m]','-ac','2','audio/premix.wav'],check=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','audio/premix.wav','-af',f'apad=whole_dur={END},loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.84:level=false','-ar','48000','-t',str(END),'audio/mix.wav'],check=True)
