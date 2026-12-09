"""从用户给的参考图里取主色，帮你填特征卡（look）的颜色。
用法: python3 palette.py <图片> [x0,y0,x1,y1 区域（0–1 比例），可多个]
例:   python3 palette.py ref.png                      # 整张图的 8 个主色
      python3 palette.py ref.png 0.6,0,1,0.4 0.3,0.2,0.6,0.6   # 分别看头发区域、武器区域
只取颜色数值；参考图本身不进画面、不描摹。"""
import sys
from PIL import Image
im = Image.open(sys.argv[1]).convert('RGB')
regions = sys.argv[2:] or ['0,0,1,1']
for reg in regions:
    x0, y0, x1, y1 = map(float, reg.split(','))
    W, H = im.size
    crop = im.crop((int(x0 * W), int(y0 * H), int(x1 * W), int(y1 * H))).resize((160, 160))
    q = crop.quantize(colors=8, method=Image.Quantize.MEDIANCUT)
    pal = q.getpalette()[:24]; counts = sorted(q.getcolors(), reverse=True)
    print(f'区域 {reg}:')
    for n, idx in counts:
        r, g, b = pal[idx * 3:idx * 3 + 3]
        lum = 0.299 * r + 0.587 * g + 0.114 * b
        print(f'  #{r:02x}{g:02x}{b:02x}  {n * 100 / (160 * 160):4.1f}%  {"亮" if lum > 170 else "暗" if lum < 70 else "中"}')
