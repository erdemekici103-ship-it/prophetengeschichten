#!/usr/bin/env python3
"""Automatische Video-QC. Aufruf: python3 qc.py video.mp4 [--format vertical|horizontal] [--audio ja|nein]
Prüft technische Werte, Lautheit, Schwarzbilder, eingefrorene Bilder und erstellt einen Kontaktbogen.
Exit-Code 0 = bestanden, 1 = Fehler gefunden."""
import json, subprocess, sys, re, os, argparse
ap=argparse.ArgumentParser(); ap.add_argument('video'); ap.add_argument('--format',default='vertical')
ap.add_argument('--audio',default='ja'); a=ap.parse_args()
def run(c): return subprocess.run(c,capture_output=True,text=True)
pr=json.loads(run(['ffprobe','-v','error','-print_format','json','-show_streams','-show_format',a.video]).stdout)
v=[s for s in pr['streams'] if s['codec_type']=='video']; au=[s for s in pr['streams'] if s['codec_type']=='audio']
fehler=[]; info=[]
if not v: print('FEHLER: kein Videostream'); sys.exit(1)
v=v[0]; w,h=v['width'],v['height']; fps=eval(v['r_frame_rate']); dur=float(pr['format']['duration'])
info.append(f"Video: {w}x{h}, {fps:.2f} fps, {v['codec_name']}, {v.get('pix_fmt')}, Dauer {dur:.2f} s, {os.path.getsize(a.video)/1e6:.1f} MB")
soll=(1080,1920) if a.format=='vertical' else None
if soll and (w,h)!=soll: fehler.append(f'Auflösung {w}x{h} ≠ {soll[0]}x{soll[1]}')
if a.format=='horizontal' and (w,h) not in [(1920,1080),(3840,2160)]: fehler.append(f'Auflösung {w}x{h} nicht 1920x1080/3840x2160')
if v['codec_name']!='h264': fehler.append('Videocodec nicht H.264')
if v.get('pix_fmt')!='yuv420p': fehler.append('pix_fmt nicht yuv420p')
if round(fps) not in (24,25,30,60): fehler.append(f'ungewöhnliche fps {fps}')
if a.audio=='ja':
    if not au: fehler.append('kein Audiostream')
    else:
        x=au[0]; info.append(f"Audio: {x['codec_name']}, {x['sample_rate']} Hz, {x.get('channels')} Kanäle")
        if x['codec_name']!='aac': fehler.append('Audiocodec nicht AAC')
        e=run(['ffmpeg','-nostats','-i',a.video,'-af','ebur128=peak=true','-f','null','-']).stderr
        I=re.findall(r'I:\s+(-?[\d.]+) LUFS',e); P=re.findall(r'Peak:\s+(-?[\d.]+) dBFS',e)
        if I:
            lufs=float(I[-1]); info.append(f'Lautheit: {lufs} LUFS integriert, True Peak {P[-1] if P else "?"} dBTP')
            if abs(lufs+14)>1: fehler.append(f'Lautheit {lufs} LUFS (Soll −14 ±1)')
            if P and float(P[-1])>-1.0: fehler.append(f'True Peak {P[-1]} dBTP > −1')
bd=run(['ffmpeg','-nostats','-i',a.video,'-vf','blackdetect=d=0.5:pic_th=0.98','-an','-f','null','-']).stderr
schwarz=re.findall(r'black_start:([\d.]+) black_end:([\d.]+)',bd)
if schwarz: fehler.append(f'Schwarzbild-Abschnitte ≥0,5 s: {schwarz}')
fz=run(['ffmpeg','-nostats','-i',a.video,'-vf','freezedetect=n=0.001:d=2.5','-an','-f','null','-']).stderr
st=re.findall(r'freeze_start: ([\d.]+)',fz); en=re.findall(r'freeze_end: ([\d.]+)',fz)
if st: info.append(f'WARNUNG Standbild ≥2,5 s ab: {st} (bis {en}) – Diashow-Gefahr prüfen')
sheet=os.path.splitext(a.video)[0]+'_kontaktbogen.jpg'; n=16; step=max(dur/n,0.1)
run(['ffmpeg','-y','-loglevel','error','-i',a.video,'-vf',f'fps=1/{step:.3f},scale=270:-2,tile=4x4','-frames:v','1',sheet])
info.append(f'Kontaktbogen: {sheet}')
print('\n'.join(info)); print('ERGEBNIS:', 'BESTANDEN' if not fehler else 'FEHLER')
for f in fehler: print(' -',f)
sys.exit(1 if fehler else 0)
