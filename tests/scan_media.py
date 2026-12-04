# Genera los medios de prueba del escáner: video falso de cámara (y4m) con un EAN-13, una foto girada y una sin código.
import sys, os
from PIL import Image, ImageDraw
import numpy as np
out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/t'; os.makedirs(out, exist_ok=True)
L = ['0001101','0011001','0010011','0111101','0100011','0110001','0101111','0111011','0110111','0001011']
G = ['0100111','0110011','0011011','0100001','0011101','0111001','0000101','0010001','0001001','0010111']
R = ['1110010','1100110','1101100','1000010','1011100','1001110','1010000','1000100','1001000','1110100']
PAR = ['LLLLLL','LLGLGG','LLGGLG','LLGGGL','LGLLGG','LGGLLG','LGGGLL','LGLGLG','LGLGGL','LGGLGL']
code = '750105530910'; code += str((10 - sum(int(c) * (3 if i % 2 else 1) for i, c in enumerate(code)) % 10) % 10)
d = [int(c) for c in code]
bits = '101' + ''.join((L if PAR[d[0]][i] == 'L' else G)[d[i + 1]] for i in range(6)) + '01010' + ''.join(R[d[i + 7]] for i in range(6)) + '101'
def frame(W, H, mod):
    im = Image.new('L', (W, H), 200); dr = ImageDraw.Draw(im); bw = len(bits) * mod; x0 = (W - bw) // 2; y0 = H // 2 - 110
    dr.rectangle([x0 - 40, y0 - 30, x0 + bw + 40, y0 + 250], fill=255)
    for i, b in enumerate(bits):
        if b == '1': dr.rectangle([x0 + i * mod, y0, x0 + (i + 1) * mod - 1, y0 + 220], fill=0)
    return im
im = frame(1280, 720, 5)
frame(2000, 1500, 7).rotate(8, fillcolor=200).convert('RGB').save(out + '/ean_photo.jpg', quality=80)
Image.new('RGB', (800, 600), (120, 140, 90)).save(out + '/nocode.jpg')
y = np.asarray(im, dtype=np.uint8); uv = np.full((360 * 640,), 128, dtype=np.uint8)
with open(out + '/ean.y4m', 'wb') as f:
    f.write(b'YUV4MPEG2 W1280 H720 F15:1 Ip A1:1 C420jpeg\n')
    for _ in range(15): f.write(b'FRAME\n' + y.tobytes() + uv.tobytes() + uv.tobytes())
open(out + '/code.txt', 'w').write(code)
