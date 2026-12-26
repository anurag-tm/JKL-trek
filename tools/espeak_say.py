import ctypes, wave, sys, espeakng_loader as e
lib = ctypes.cdll.LoadLibrary(e.get_library_path())
AUDIO_OUTPUT_SYNCHRONOUS = 2
rate = lib.espeak_Initialize(AUDIO_OUTPUT_SYNCHRONOUS, 0, e.get_data_path().encode(), 0)
samples = []
CB = ctypes.CFUNCTYPE(ctypes.c_int, ctypes.POINTER(ctypes.c_short), ctypes.c_int, ctypes.c_void_p)
def cb(wav, n, ev):
    if wav and n > 0: samples.extend(wav[:n])
    return 0
cbf = CB(cb); lib.espeak_SetSynthCallback(cbf)
def say(text, voice, out, speed=150, pitch=50):
    samples.clear()
    lib.espeak_SetVoiceByName(voice.encode())
    lib.espeak_SetParameter(1, speed, 0)   # rate
    lib.espeak_SetParameter(3, pitch, 0)   # pitch
    b = text.encode('utf-8')
    lib.espeak_Synth(b, len(b)+1, 0, 0, 0, 0x1000|0x1, None, None)  # espeakCHARS_UTF8 | SSML? use 1=UTF8
    lib.espeak_Synchronize()
    with wave.open(out, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(rate)
        w.writeframes(ctypes.string_at((ctypes.c_short*len(samples))(*samples), len(samples)*2))
    print(out, len(samples)/rate, 's')
if __name__ == '__main__':
    say(sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]) if len(sys.argv)>4 else 150)
