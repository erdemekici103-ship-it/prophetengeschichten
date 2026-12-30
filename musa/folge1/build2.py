import json,re,subprocess
F=1.09
exec(open('build.py').read().split('t=0.4')[0].split('secs=json.load')[0])
src=open('build.py').read(); exec(src[src.find('def words_of'):src.find('t=0.4')])
F=1.09
SEG=[('h1',0,9,0.45),('h1',10,15,0.55),('n1',0,0,0.3),('n1',1,8,0.5),('n1',9,99,0.5),('n2',0,6,0.45),('n2',7,99,0.35),
('q1',0,99,0.4),('n3',0,99,0.35),('n4',0,99,0.35),('n5',0,99,0.2),('q2',0,99,0.45),('n6',0,99,0.45),('n7',0,99,0.4),('n8',0,99,0)]
t=0.25;tl={'sections':{}};allw=[];place=[]
SEG2=[]
for n,a,b,gap in SEG:
    W=words_of(n);b=min(b,len(W)-1);st=a
    for k in range(a,b):
        if W[k+1]['s']-W[k]['e']>0.45: SEG2.append((n,st,k,0.33));st=k+1
    SEG2.append((n,st,b,gap))
for n,a,b,gap in SEG2:
    ws=words_of(n)[a:b+1];a0=max(0,ws[0]['s']-0.06);a1=ws[-1]['e']+0.15;dur=(a1-a0)/F
    S=tl['sections'].setdefault(n,{'s':round(t,3),'w':[]})
    for w in ws:
        vs=t+(w['s']-a0)/F;allw.append({'w':w['w'],'vs':vs,'ve':t+(w['e']-a0)/F,'q':n.startswith('q'),'sec':n})
        S['w'].append({'w':w['w'],'s':round(vs,3)})
    S['e']=round(t+dur,3);place.append((n,a0,a1,t));t+=dur+gap
tl['endcard']=round(t+0.3,2);END=round(tl['endcard']+2.4,2);tl['end']=END
caps=[];g=[]
for i,w in enumerate(allw):
    if w['q']: continue
    g.append({'w':w['w'],'s':round(w['vs'],3)})
    nxt=allw[i+1] if i+1<len(allw) else None
    if len(g)>=3 or sum(len(x['w']) for x in g)>=15 or re.search(r'[.,:!?]$',w['w']) or (nxt and (nxt['sec']!=w['sec'] or nxt['vs']-w['ve']>0.5)):
        caps.append((g,w['ve']));g=[]
out=[]
for k,(g,ve) in enumerate(caps):
    e=min(caps[k+1][0][0]['s'] if k+1<len(caps) else 1e9, ve+0.5)
    out.append({'s':g[0]['s'],'e':round(e,3),'words':g})
tl['captions']=out
FIX={'nicht!':'nicht.','uns,':'uns','Spur!':'Spur.'}
for sec in('q2','n7'):
    for w in tl['sections'][sec]['w']:
        if not(sec=='q2' and w['w']=='nicht!' and False): w['w']=FIX.get(w['w'],w['w'])
for g in out:
    for w in g['words']: w['w']=FIX.get(w['w'],w['w'])
json.dump(tl,open('timeline.json','w'),ensure_ascii=False)
print('Länge',END);print({n:(v['s'],v['e']) for n,v in tl['sections'].items()})
inp=[];fl=[]
for i,(n,a0,a1,t0) in enumerate(place):
    inp+=['-i',f'audio/{n}.mp3'];ms=int(t0*1000)
    fl.append(f'[{i}]atrim={a0:.3f}:{a1:.3f},asetpts=N/SR/TB,atempo={F},afade=t=in:d=0.03,afade=t=out:st={(a1-a0)/F-0.06:.3f}:d=0.06,adelay={ms}|{ms}[a{i}]')
fc=';'.join(fl)+';'+''.join(f'[a{i}]' for i in range(len(place)))+f'amix=inputs={len(place)}:normalize=0:duration=longest,aresample=48000[m]'
subprocess.run(['ffmpeg','-y','-loglevel','error',*inp,'-filter_complex',fc,'-map','[m]','-ac','2','audio/premix.wav'],check=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','audio/premix.wav','-af',f'apad=whole_dur={END},loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.84:level=false','-ar','48000','-t',str(END),'audio/mix.wav'],check=True)
