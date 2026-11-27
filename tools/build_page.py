"""index.html 만들기 — 틀에 실험 데이터·대사·그림·장면 코드를 넣는다.

순서 (저장소 맨 위 폴더에서)
  1) python3 tools/experiment.py      # data/classic_run.json (시드 6)
  2) python3 tools/sprites.py         # 캐릭터 팩 → data/sprites.json (../fruitfly-lab-expressions 필요)
  3) python3 tools/write_lines.py     # data/haru_lines.json · haru_exp.json · comic.json
  4) python3 tools/build_page.py      # index.html
"""
import json, os

run = json.load(open("data/classic_run.json", encoding="utf-8"))
sprites = open("data/sprites.json", encoding="utf-8").read()
s = open("tools/page_template.html", encoding="utf-8").read()
s = s.replace("__SCENES__", open("tools/helpers3d.js", encoding="utf-8").read() + open("tools/scenes_main.js", encoding="utf-8").read())
s = s.replace("__HARU__", sprites)
data = {k: run[k] for k in ("svm", "kernel", "knn", "kmeans", "pca", "bias_variance")}
s = s.replace("__DATA__", json.dumps(data, ensure_ascii=False, separators=(",", ":")))
lines = json.load(open("data/haru_lines.json", encoding="utf-8"))
comic = json.load(open("data/comic.json", encoding="utf-8"))          # 0번 파트: 만화로 보는 상황
lines = [{"t": comic["t"], "code": [], "who": comic["who"], "lines": [[x, x] for x in comic["lines"]]}] + lines
exp = [comic["exp"]] + json.load(open("data/haru_exp.json", encoding="utf-8"))
comic["img"] = [x if os.path.exists(f"images/comic/{x}.webp") else None for x in comic["img"]]   # 아직 없는 그림은 표지로 대신
head = (f"const COMIC={json.dumps({k: comic[k] for k in ('img', 'faces', 'alt')}, ensure_ascii=False)},"
        f"COMIC_BASE=\"images/comic/\",COVER_SRC=\"images/cover.webp\";\n")
s = s.replace("__COMIC__", head + open("tools/comic.js", encoding="utf-8").read())
s = s.replace("__EXP__", json.dumps(exp))
# 클리어 이벤트: 주판알 카드 6장(값은 실험 기록에서)
sv, kr, kn, km, pc, bv = (run[k] for k in ("svm", "kernel", "knn", "kmeans", "pca", "bias_variance"))
f3 = lambda v: f"{v:.3f}"
cards = [
    {"name": "SVM", "val": f"{sv['n_support']} / 80", "note": f"여백 {f3(sv['margin'])}", "col": "sum"},
    {"name": "커널", "val": f3(kr["lifted_acc"]), "note": f"바닥 직선 {f3(kr['flat_acc'])}", "col": "cyan"},
    {"name": "KNN", "val": f3(kn["best_test_acc"]), "note": f"이웃 {kn['best_k']}알 · 처음 보는 알", "col": "drop"},
    {"name": "K-means", "val": f"{km['hit_best']} / 20", "note": "같은 답에 닿은 시작", "col": "plain"},
    {"name": "PCA", "val": f3(pca := pc["keep2"]), "note": "축 2개가 남긴 몫", "col": "vio"},
    {"name": "편향·분산", "val": f3(bv["total"][11]), "note": f"차수 12 · 차수 3은 {f3(bv['total'][2])}", "col": "sum"},
]
lab = "https://adminmrobo.github.io/ahn_boat_lab_town/haru3d.html"
end = {"title": "EP.06 CLEAR!", "sub": "주판알 다섯 줄 · 고전 머신러닝을 모두 튕겼어요", "cards": cards, "gain": "주판알 {n}개 획득!",
       "line": "EP.06 완주! 주판알 여섯 개를 모았어요. 딸깍!",
       "links": [["↺ 처음부터", ""], ["2층 실험실 ↗", lab], ["AHNBOAT LAB ↗", "https://www.ahnboat.xyz/"]],
       "alt": f"EP.06 클리어: 서포트 {sv['n_support']}/80, 커널 {f3(kr['lifted_acc'])}, KNN {f3(kn['best_test_acc'])}, K-means {km['hit_best']}/20, PCA {f3(pca)}, 차수 12 오차 {f3(bv['total'][11])}(차수 3은 {f3(bv['total'][2])})."}
s = s.replace("__END__", f"const END={json.dumps(end, ensure_ascii=False)};\n" + open("tools/end.js", encoding="utf-8").read())
s = s.replace("__SCRIPT__", json.dumps(lines, ensure_ascii=False, separators=(",", ":")))
open("index.html", "w", encoding="utf-8").write(s)
print("index.html", len(s.encode()), "bytes")
