import json,subprocess,array
CH=[round(2.9+i*0.42,3) for i in range(12)]
EV={'chops':CH,'scrape':8.0,'eggcut':9.8,'eggopen':10.5,'lift':14.0,'plop':17.0,'pour0':18.0,'pour1':20.6,
    'top':[21.6,22.2,22.9,23.5],'sprinkle':24.3,'nori':25.2,'bowl':26.6,'sticks':27.9,
    'sc':[0,2.6,8.9,12.4,16.4,21.0,26.0],'end':31.0}
json.dump(EV,open('timeline.json','w'))
END=EV['end']
def peak(f):
    raw=subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-f','s16le','-'],capture_output=True).stdout
    d=array.array('h',raw);return max(abs(x) for x in d)/32768
inp=[];fl=[];lab=[]
def add(n,at,vol,onset=0,extra='',loop=False):
    f=f'audio/sfx_{n}.mp3';g=vol/peak(f)
    if loop: inp.extend(['-stream_loop','6'])
    inp.extend(['-i',f]);i=inp.count('-i')-1;ms=max(0,int((at-onset)*1000));L=f'a{len(lab)}'
    fl.append(f'[{i}]{extra}volume={g:.3f},adelay={ms}|{ms}[{L}]');lab.append(f'[{L}]')
for k,c in enumerate(CH): add('chop',c,0.75,0.02,f'asetrate=44100*{1+((k*7)%5-2)*0.03:.3f},aresample=44100,')
add('scrape',EV['scrape'],0.5,0.14)
add('egg',EV['eggcut'],0.6,0.44)
add('boil',12.4,0.35,0,f'atrim=0:4.0,afade=t=in:d=0.3,afade=t=out:st=3.6:d=0.4,',loop=True)
add('lift',EV['lift'],0.5,0.37)
add('plop',EV['plop'],0.6,0.22)
add('pour',EV['pour0'],0.55,0,'afade=t=out:st=2.4:d=0.6,')
for t in EV['top']: add('place',t,0.45,0.04)
add('sprinkle',EV['sprinkle'],0.45,0.02); add('nori',EV['nori'],0.5,0.02)
add('bowl',EV['bowl'],0.7,0.04); add('sticks',EV['sticks'],0.55,0.07)
add('amb',0,0.05,0,f'atrim=0:{END},afade=t=out:st={END-1}:d=1,',loop=True)
fc=';'.join(fl)+';'+''.join(lab)+f'amix=inputs={len(lab)}:normalize=0:duration=longest,aresample=48000[m]'
subprocess.run(['ffmpeg','-y','-loglevel','error',*inp,'-filter_complex',fc,'-map','[m]','-ac','2','audio/premix.wav'],check=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','audio/premix.wav','-af',f'apad=whole_dur={END},acompressor=threshold=-26dB:ratio=4:attack=3:release=120:makeup=8,loudnorm=I=-14:TP=-1.5:LRA=11,volume=6.6dB,alimiter=limit=0.74:attack=2:release=60:level=false','-ar','48000','-t',str(END),'audio/mix.wav'],check=True)
print('ok',END)
