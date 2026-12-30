# Korrigiert Untertitel-Wörter, die laut Spracherkennung >0,25 s zu früh/spät leuchten (nur Teil 1 des Videos, vor der Endkarte)
import json
d=json.load(open('/tmp/claude-0/s/585671767946/scratchpad/sttm2.json'));tl=json.load(open('timeline.json'))
sw=[w for w in d['words'] if w['type']=='word'];j=0;n=0
for g in tl['captions']:
  for c in g['words']:
    for k in range(j,min(j+30,len(sw))):
      if sw[k]['text'].strip('.,:?!…„“').lower()==c['w'].strip('.,:?!…„“').lower():
        if abs(c['s']-sw[k]['start'])>0.25 and c['s']<tl['endcard']: c['s']=round(sw[k]['start']-0.05,3);n+=1
        j=k+1;break
  g['s']=g['words'][0]['s']
json.dump(tl,open('timeline.json','w'),ensure_ascii=False);print('korrigiert',n)
