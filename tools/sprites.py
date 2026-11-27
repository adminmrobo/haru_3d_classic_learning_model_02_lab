"""캐릭터 팩(adminmrobo/fruitfly-lab-expressions)을 옆 폴더에 받아 두고 실행 → data/sprites.json
하루 표정 7장 + 주판봇 표정 10장(216px)과 만화용 얼굴(96px)을 WebP data URI로 만든다."""
from PIL import Image
import base64, io, json
SRC = "../fruitfly-lab-expressions/images/"
M = {"neutral": "haru/E07_explaining", "happy": "haru/E01_joy", "point": "haru/E08_guiding",
     "surprise": "haru/E04_surprise", "think": "haru/E09_thinking", "cheer": "haru/E12_cheering",
     "wink": "haru/E10_confirming",
     # 주판봇: 지침서 5.2 짝 + 전용 표정 3장(자랑 E16 · 반짝 E19 · 땀 픽셀 E20)
     "jup_neutral": "jupanbot/E07_explaining", "jup_happy": "jupanbot/E01_joy", "jup_point": "jupanbot/E08_guiding",
     "jup_surprise": "jupanbot/E04_surprise", "jup_think": "jupanbot/E09_thinking", "jup_cheer": "jupanbot/E12_cheering",
     "jup_wink": "jupanbot/E10_confirming", "jup_proud": "jupanbot/E16_proud", "jup_sparkle": "jupanbot/E19_sparkle_eyes",
     "jup_sweat": "jupanbot/E20_sweat_drop",
     # 만화 장면용 얼굴
     "haru": "haru/E01_joy", "jup": "jupanbot/E16_proud"}
FACE = {"haru": (.18, .02, .82, .66), "jup": (.12, .02, .88, .78)}
out, tot = {}, 0
for k, f in M.items():
    im = Image.open(SRC + f + ".png").convert("RGBA")
    n = 96 if k in FACE else 216
    if k in FACE:                                   # 얼굴 쪽만 잘라 정사각형으로
        w, h = im.size; a, b, c2, d = FACE[k]; im = im.crop((int(w * a), int(h * b), int(w * c2), int(h * d)))
    bg = Image.new("RGBA", im.size, (212, 212, 214, 255)); bg.alpha_composite(im)
    img = bg.convert("RGB").resize((n, n), Image.LANCZOS)
    b = io.BytesIO(); img.save(b, "WEBP", quality=72, method=6)
    out[k] = "data:image/webp;base64," + base64.b64encode(b.getvalue()).decode(); tot += len(b.getvalue())
json.dump(out, open("data/sprites.json", "w")); print("sprites", len(out), "장", tot, "bytes")
