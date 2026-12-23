"""Nine rounded bars that follow the voice, one RGB picture per frame: python3 bars.py sound.wav(16 kHz mono) out.rgb"""
import sys, wave
import numpy as np
from PIL import Image, ImageDraw
w = wave.open(sys.argv[1]); a = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768
N, F, SR, BG = 9, 30, 16000, (23, 18, 15); W, H = 216, 64; win = np.hanning(1024); ed = np.geomspace(120, 3800, N + 1) / (SR / 1024); lv = np.zeros(N); order = [4, 3, 5, 2, 6, 1, 7, 0, 8]
with open(sys.argv[2], "wb") as f:
    for n in range(2362):
        i = int(n / F * SR); x = a[i:i + 1024]; x = np.pad(x, (0, 1024 - len(x))); s = np.abs(np.fft.rfft(x * win))
        e = np.array([np.sqrt((s[int(p):max(int(q), int(p) + 1)] ** 2).mean()) for p, q in zip(ed, ed[1:])]); v = np.zeros(N); v[order] = np.clip(np.log10(1 + e * 1.6) / 1.6, 0, 1)
        if n % 2 == 0: lv = np.maximum(v, lv * 0.72)
        im = Image.new("RGB", (W * 2, H * 2), BG); d = ImageDraw.Draw(im)
        for k in range(N):
            h = 10 + lv[k] * (H * 2 - 14); c = k * 48 + 12; d.rounded_rectangle([c, H - h / 2, c + 20, H + h / 2], 10, fill=(233, 228, 224))
        f.write(im.resize((W, H), Image.LANCZOS).tobytes())
