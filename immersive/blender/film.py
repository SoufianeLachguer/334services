"""Put the rendered band of each frame on one full still (feathered edges) and encode the loop.
usage: python film.py FRAMES_DIR STILL.png OUT_PREFIX   (needs Pillow and ffmpeg)"""
import subprocess, sys
from PIL import Image

src, still, out = sys.argv[1:4]
base = Image.open(still).convert("RGB")
W, H = base.size
top, bottom, soft = round(H * .30) + 2, round(H * .86) - 2, 24   # band given to anim.py: 0.14,0.70 from the bottom
mask = Image.new("L", (1, H), 0)
for y in range(H):
    mask.putpixel((0, y), max(0, min(255, round(255 * min(y - top, bottom - y) / soft))))
mask = mask.resize((W, H))
common = ["ffmpeg", "-y", "-loglevel", "error"]
raw = subprocess.Popen(common + ["-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", "24", "-i", "-", "-an",
    "-vf", "hqdn3d=0:0:3:3,format=yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
    "-c:v", "libx264", "-preset", "slow", "-crf", "21", "-g", "72", "-movflags", "+faststart", out + ".mp4"], stdin=subprocess.PIPE)
for f in range(288):
    raw.stdin.write(Image.composite(Image.open(f"{src}/{f:04d}.png").convert("RGB"), base, mask).tobytes())
raw.stdin.close()
raw.wait()
Image.composite(Image.open(f"{src}/0060.png").convert("RGB"), base, mask).save(out + ".webp", quality=84)
