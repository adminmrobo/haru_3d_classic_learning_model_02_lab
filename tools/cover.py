"""임시 표지·썸네일 — 캐릭터 팩 3D 전신(하루 explain, 주판봇 hold)을 흰 좌표 격자 위에 놓는다.
Genspark 픽셀아트 표지가 오면 images/cover.webp를 그 그림으로 바꾸고 이 스크립트는 다시 돌리지 않는다."""
from PIL import Image, ImageDraw, ImageFont
SRC = "../fruitfly-lab-expressions/images/3d/"
W, H = 960, 540
im = Image.new("RGB", (W, H), "#fbfaf7"); d = ImageDraw.Draw(im)
for x in range(0, W, 24): d.line([(x, 0), (x, H)], fill="#e8edf4" if x % 48 else "#dce3ec")
for y in range(0, H, 24): d.line([(0, y), (W, y)], fill="#e8edf4" if y % 48 else "#dce3ec")
ox, oy = 90, 470
for col, dx, dy in (("#e4572e", 300, 0), ("#2a9d6f", 0, -300), ("#1f8fd6", -60, 50)):
    d.line([(ox, oy), (ox + dx, oy + dy)], fill=col, width=6)
F = lambda s, w="Bold": ImageFont.truetype(f"/usr/share/fonts/opentype/noto/NotoSansCJK-{w}.ttc", s)
# 주판알 다섯 줄 (적갈색)
for j in range(5):
    x = 520 + j * 70; d.line([(x, 90), (x, 250)], fill="#8B5A2B", width=4)
    for k in range(4): d.ellipse([x - 18, 200 - k * 22, x + 18, 214 - k * 22], fill="#D2603C", outline="#2E2A24", width=2)
    d.ellipse([x - 18, 104, x + 18, 118], fill="#D2603C", outline="#2E2A24", width=2)
d.rectangle([500, 80, 860, 260], outline="#8B5A2B", width=8); d.line([(500, 140), (860, 140)], fill="#8B5A2B", width=6)
for name, box in (("jupanbot/pose_hold.webp", (560, 220, 860, 520)), ("haru/pose_explain.webp", (230, 150, 560, 520))):
    p = Image.open(SRC + name).convert("RGBA"); p.thumbnail((box[2] - box[0], box[3] - box[1]))
    im.paste(p, (box[0] + (box[2] - box[0] - p.width) // 2, box[3] - p.height), p)
d.text((32, 26), "EP.06", font=F(26), fill="#957cc9")
d.text((32, 60), "주판봇의 고전 머신러닝", font=F(40), fill="#18202c")
d.text((32, 112), "SVM · KNN · K-means · PCA · 편향과 분산", font=F(20, "Medium"), fill="#6b7686")
im.save("images/cover.webp", "WEBP", quality=82)
im.resize((960, 540)).save("images/thumb_ep06.webp", "WEBP", quality=80)
print("cover", im.size)
