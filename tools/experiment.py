"""EP.06 주판봇의 고전 머신러닝 — 다섯 장면 재현 코드

하루가 주판봇의 주판을 보고 '고전'을 떠올리고, 주판봇이 고전 머신러닝 다섯 가지를 소개한다.
데이터는 모두 주판봇 창고의 주판알(가상 데이터)로 만든다. 시드 고정(6).
실행: python3 tools/experiment.py  → data/classic_run.json  (두 번 실행해 같은 파일인지 확인)
"""
import json, warnings
from pathlib import Path
import numpy as np
from sklearn.svm import SVC
from sklearn.neighbors import KNeighborsClassifier
from sklearn.cluster import KMeans
from sklearn.decomposition import PCA

SEED = 6
warnings.filterwarnings("ignore")
rng = np.random.default_rng(SEED)
OUT = Path(__file__).resolve().parent.parent / "data" / "classic_run.json"
R = lambda v, n=3: round(float(v), n)
L = lambda a, n=2: np.round(np.asarray(a, float), n).tolist()

# ── 1. SVM: 주판알(적갈색) vs 유리구슬 — 축 x 지름, y 무게, z 광택 (0~10 눈금) ──
n = 40
bead = rng.normal([3.0, 3.5, 3.0], 0.75, (n, 3))      # 주판알: 작고 가볍고 광택 적음
marb = rng.normal([6.8, 6.2, 7.0], 0.75, (n, 3))      # 유리구슬: 크고 무겁고 반짝
Xs = np.vstack([bead, marb]); ys = np.r_[np.zeros(n), np.ones(n)]
svm = SVC(kernel="linear", C=1000).fit(Xs, ys)        # 거의 딱딱한 여백
w, b = svm.coef_[0], svm.intercept_[0]
svm_soft = SVC(kernel="linear", C=0.05).fit(Xs, ys)   # 부드러운 여백
ws = svm_soft.coef_[0]
svm_part = {
    "axes": ["지름", "무게", "광택"], "bead": L(bead), "marble": L(marb),
    "w": L(w, 4), "b": R(b, 4),
    "margin": R(2 / np.linalg.norm(w)),
    "support_idx": svm.support_.tolist(), "n_support": int(len(svm.support_)),
    "train_acc": R(svm.score(Xs, ys)),
    "soft": {"C": 0.05, "w": L(ws, 4), "b": R(svm_soft.intercept_[0], 4),
             "margin": R(2 / np.linalg.norm(ws)), "n_support": int(len(svm_soft.support_)),
             "train_acc": R(svm_soft.score(Xs, ys))},
}

# ── 1-2. 커널: 바닥에 고리 모양으로 놓인 알 — 안쪽(주판알)과 바깥쪽(구슬) ──
m = 120
r_in = rng.uniform(0, 1.0, m); r_out = rng.uniform(1.8, 2.6, m)
t_in = rng.uniform(0, 2 * np.pi, m); t_out = rng.uniform(0, 2 * np.pi, m)
ring = np.vstack([np.c_[r_in * np.cos(t_in), r_in * np.sin(t_in)],
                  np.c_[r_out * np.cos(t_out), r_out * np.sin(t_out)]])
yr = np.r_[np.zeros(m), np.ones(m)]
flat = SVC(kernel="linear", C=1).fit(ring, yr)                    # 바닥에서 직선 하나
lift = np.c_[ring, (ring ** 2).sum(1)]                            # 높이 = x² + z²
lifted = SVC(kernel="linear", C=1000).fit(lift, yr)               # 들어 올린 뒤 평면 하나
rbf = SVC(kernel="rbf", C=1, gamma=1).fit(ring, yr)
kernel_part = {
    "ring": L(ring), "label": yr.astype(int).tolist(),
    "flat_acc": R(flat.score(ring, yr)), "lifted_acc": R(lifted.score(lift, yr)),
    "rbf_acc": R(rbf.score(ring, yr)),
    "flat_w": L(flat.coef_[0], 4), "flat_b": R(flat.intercept_[0], 4),
    "lift_plane_height": R(-lifted.intercept_[0] / lifted.coef_[0][2], 3),
}

# ── 2. KNN: 새로 들어온 알 하나 — 이웃 k개의 투표 ────────────────────
nk = 150
A = rng.normal([4.0, 4.0, 4.0], 1.3, (nk, 3)); B = rng.normal([6.0, 6.0, 6.0], 1.3, (nk, 3))
Xk = np.vstack([A, B]); yk = np.r_[np.zeros(nk), np.ones(nk)]
idx = rng.permutation(2 * nk); tr, te = idx[:220], idx[220:]
ks = list(range(1, 62, 2))
acc_tr, acc_te = [], []
for k in ks:
    c = KNeighborsClassifier(k).fit(Xk[tr], yk[tr])
    acc_tr.append(R(c.score(Xk[tr], yk[tr]))); acc_te.append(R(c.score(Xk[te], yk[te])))
best_k = ks[int(np.argmax(acc_te))]
new = np.array([5.0, 4.6, 5.2])                              # 새로 들어온 알
d = np.linalg.norm(Xk[tr] - new, axis=1); order = np.argsort(d)
votes = {}
for k in (1, 5, 15):
    nb = order[:k]
    votes[str(k)] = {"bead": int((yk[tr][nb] == 0).sum()), "marble": int((yk[tr][nb] == 1).sum()),
                     "radius": R(d[nb[-1]])}
knn_part = {
    "train_pts": L(Xk[tr]), "train_label": yk[tr].astype(int).tolist(), "new": new.tolist(),
    "ks": ks, "train_acc": acc_tr, "test_acc": acc_te, "best_k": best_k,
    "best_test_acc": R(max(acc_te)), "k1_train_acc": acc_tr[0], "k1_test_acc": acc_te[0],
    "votes": votes, "test_n": len(te),
}

# ── 3. K-means: 이름표 없는 알 90개 — 주판 세 벌이 섞였다 ─────────────
centers = np.array([[2.5, 6.5, 3.0], [7.0, 7.0, 7.0], [5.0, 2.0, 7.5]])
Xm = np.vstack([rng.normal(c, 0.7, (30, 3)) for c in centers])
init = np.array([[1.0, 4.0, 1.0], [8.5, 9.0, 4.0], [8.5, 3.5, 9.0]])
path, cur = [init.copy()], init.copy()
inertia = []
for it in range(20):
    lab = np.argmin(((Xm[:, None] - cur[None]) ** 2).sum(2), 1)
    inertia.append(R(((Xm - cur[lab]) ** 2).sum(), 1))
    nxt = np.array([Xm[lab == j].mean(0) for j in range(3)])
    if np.allclose(nxt, cur): break
    cur = nxt; path.append(cur.copy())
final_lab = np.argmin(((Xm[:, None] - cur[None]) ** 2).sum(2), 1)
# 시작점에 따라: 무작위 시작 20번(각 1회)
runs = [KMeans(3, init="random", n_init=1, random_state=s).fit(Xm).inertia_ for s in range(20)]
best = min(runs)
kmeans_part = {
    "points": L(Xm), "path": [L(p) for p in path], "labels": final_lab.tolist(),
    "iterations": len(path) - 1, "inertia": inertia,
    "random_starts": [R(v, 1) for v in runs],
    "hit_best": int(sum(abs(v - best) < 1e-6 for v in runs)), "worst_over_best": R(max(runs) / best, 2),
}

# ── 4. PCA: 비스듬한 선반 위 알 120개 → 큰 흐름만 남기기 ────────────────
t1 = rng.normal(0, 2.2, 120); t2 = rng.normal(0, 0.9, 120); t3 = rng.normal(0, 0.25, 120)
u1 = np.array([2, 1, 1.5]) / np.linalg.norm([2, 1, 1.5])
u2 = np.cross(u1, [0, 1, 0]); u2 /= np.linalg.norm(u2)
u3 = np.cross(u1, u2)
Xp = 5 + np.outer(t1, u1) + np.outer(t2, u2) + np.outer(t3, u3)
pca = PCA(3).fit(Xp)
Z2 = PCA(2).fit(Xp)
rec = Z2.inverse_transform(Z2.transform(Xp))
pca_part = {
    "points": L(Xp), "mean": L(pca.mean_), "components": L(pca.components_, 4),
    "ratio": [R(v) for v in pca.explained_variance_ratio_],
    "keep2": R(pca.explained_variance_ratio_[:2].sum()),
    "proj2": L(Z2.transform(Xp)), "recon_rmse": R(np.sqrt(((Xp - rec) ** 2).sum(1).mean())),
}

# ── 5. 편향과 분산: 주판봇의 곡선 맞히기 (주판알 소리 크기 예시) ─────────
f = lambda x: np.sin(2 * np.pi * x)
sig = 0.3; xg = np.linspace(0, 1, 60); degs = list(range(1, 13)); reps = 200

def bv(nn, rr):
    P = np.zeros((len(degs), rr, len(xg))); first = None
    for r in range(rr):
        x = np.linspace(0, 1, nn); y = f(x) + rng.normal(0, sig, nn)   # 같은 간격의 x, 소리만 새로 잼
        if first is None: first = (x, y)
        for i, dg in enumerate(degs):
            P[i, r] = np.polynomial.Polynomial.fit(x, y, dg)(xg)
    mean = P.mean(1)
    b2 = ((mean - f(xg)) ** 2).mean(1); va = P.var(1).mean(1)
    return b2, va, P, first

b2, va, P, first = bv(15, reps)
tot = b2 + va + sig ** 2
bi = int(np.argmin(tot))
one = {str(dg): L(P[degs.index(dg), 0], 3) for dg in (1, 4, 12)}          # 데이터 한 벌로 맞힌 곡선
sizes = [15, 20, 30, 60, 120]
surface = []
for nn in sizes:
    if nn == 15:                                   # 본 실험(200번)과 같은 값을 지형 첫 줄로
        surface.append([R(min(x, 3.0), 3) for x in tot]); continue
    b, v, _, _ = bv(nn, 100)
    surface.append([R(min(x, 3.0), 3) for x in (b + v + sig ** 2)])          # 3D 지형 높이(위 3에서 자름)
bv_part = {
    "n": 15, "noise_var": R(sig ** 2), "reps": reps, "degrees": degs,
    "bias2": [R(x, 3) for x in b2], "variance": [R(min(x, 99), 3) for x in va],
    "total": [R(min(x, 99), 3) for x in tot], "best_degree": degs[bi], "best_total": R(tot[bi]),
    "deg1_total": R(tot[0]), "deg12_total": R(min(tot[-1], 99)),
    "sample_x": L(first[0], 3), "sample_y": L(first[1], 3),
    "xgrid": L(xg, 3), "truth": L(f(xg), 3), "one_fit": one,
    "sizes": sizes, "surface": surface,
    "best_degree_by_size": [degs[int(np.argmin(row))] for row in surface],
}

run = {"seed": SEED, "svm": svm_part, "kernel": kernel_part, "knn": knn_part,
       "kmeans": kmeans_part, "pca": pca_part, "bias_variance": bv_part}
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps(run, ensure_ascii=False, separators=(",", ":")))

if __name__ == "__main__":
    s = svm_part
    print("SVM 여백", s["margin"], "서포트", s["n_support"], "정확도", s["train_acc"], "| 부드러운", s["soft"])
    print("커널 바닥 직선", kernel_part["flat_acc"], "들어 올림", kernel_part["lifted_acc"], "RBF", kernel_part["rbf_acc"])
    print("KNN k=1 학습/시험", knn_part["k1_train_acc"], knn_part["k1_test_acc"], "최고 k", best_k, knn_part["best_test_acc"], "투표", votes)
    print("KNN 시험 정확도", dict(zip(ks, acc_te)))
    print("K-means 반복", kmeans_part["iterations"], "관성", inertia, "무작위 20번", kmeans_part["random_starts"], "최선 횟수", kmeans_part["hit_best"])
    print("PCA 비율", pca_part["ratio"], "2개 남김", pca_part["keep2"], "복원 오차", pca_part["recon_rmse"])
    print("편향²", bv_part["bias2"]); print("분산", bv_part["variance"]); print("총오차", bv_part["total"])
    print("최적 차수", bv_part["best_degree"], bv_part["best_total"], "크기별 최적 차수", bv_part["best_degree_by_size"])
    print("파일", OUT.stat().st_size // 1024, "KB")
