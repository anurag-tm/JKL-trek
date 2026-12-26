#!/usr/bin/env python3
"""Rebuild the offline voice prompts in web/audio/{hi,en}/*.mp3.

Needs: pip install espeakng-loader, and ffmpeg on PATH.
"""
import subprocess, os, sys, tempfile
TMP = tempfile.mkdtemp()
CHIME = os.path.join(TMP, 'chime.wav')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from espeak_say import say
CLIPS = {
 'start':        ('मार्गदर्शन शुरू। रास्ते पर चलते रहिए।', 'Guidance started. Follow the trail.'),
 'left':         ('आगे बाएँ मुड़िए', 'Turn left ahead'),
 'right':        ('आगे दाएँ मुड़िए', 'Turn right ahead'),
 'slight_left':  ('आगे हल्का बाएँ', 'Bear left ahead'),
 'slight_right': ('आगे हल्का दाएँ', 'Bear right ahead'),
 'sharp_left':   ('आगे तेज़ बाएँ मोड़', 'Sharp left ahead'),
 'sharp_right':  ('आगे तेज़ दाएँ मोड़', 'Sharp right ahead'),
 'off_route':    ('आप रास्ते से हट गए हैं। नक्शा देखिए।', 'You are off the trail. Check the map.'),
 'back_on_route':('आप फिर से रास्ते पर हैं', 'You are back on the trail'),
 'arrived':      ('आप मंज़िल पर पहुँच गए हैं', 'You have arrived'),
}
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'web', 'audio')
for lang in ('hi', 'en'): os.makedirs(f'{out}/{lang}', exist_ok=True)
# short two-note chime played before each prompt
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','lavfi','-i','sine=frequency=880:duration=0.12','-f','lavfi','-i','sine=frequency=1320:duration=0.16',
  '-filter_complex','[0][1]concat=n=2:v=0:a=1,afade=t=out:st=0.2:d=0.08,volume=0.5,aresample=22050',CHIME], check=True)
for key, (hi, en) in CLIPS.items():
    for lang, text, voice, speed in (('hi', hi, 'hi', 135), ('en', en, 'en-us', 150)):
        wav = os.path.join(TMP, f'{lang}_{key}.wav')
        say(text, voice, wav, speed)
        subprocess.run(['ffmpeg','-loglevel','error','-y','-i',CHIME,'-i',wav,
          '-filter_complex','[0]aresample=22050[c];[1]aresample=22050,loudnorm=I=-16:TP=-1.5[v];[c]apad=pad_dur=0.12[cp];[cp][v]concat=n=2:v=0:a=1',
          '-ac','1','-ar','22050','-b:a','40k', f'{out}/{lang}/{key}.mp3'], check=True)
print('done')
