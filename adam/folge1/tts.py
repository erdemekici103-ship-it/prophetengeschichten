import json,sys,base64,requests
V='kkJxCnlRCckmfFvzDW5Q'
S=dict(json.load(open('sections.json')))
for n in (sys.argv[1:] or S):
    r=requests.post(f'https://api.elevenlabs.io/v1/text-to-speech/{V}/with-timestamps?output_format=mp3_44100_192',headers={'xi-api-key':'x'},json={'text':S[n],'model_id':'eleven_v3','language_code':'de','voice_settings':{'stability':0.0,'similarity_boost':0.8}},timeout=180)
    r.raise_for_status();d=r.json()
    open(f'audio/{n}.mp3','wb').write(base64.b64decode(d['audio_base64']));json.dump(d['alignment'],open(f'audio/{n}.json','w'))
    s=requests.post('https://api.elevenlabs.io/v1/speech-to-text',headers={'xi-api-key':'x'},data={'model_id':'scribe_v1','language_code':'de'},files={'file':open(f'audio/{n}.mp3','rb')},timeout=180).json()
    print(n,'|',s.get('text'))
