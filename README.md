# 하루의 실험실 EP.06 : 주판봇의 고전 머신러닝

> 조수 하루의 3차원 실험실 · EP.06 · 2층 실험대 (4, 0, 10)
> 나누고, 묶고, 줄이고, 재 보기 — 하루가 주판봇의 주판을 보고 '고전'을 떠올리고, 주판봇과 주판알 다섯 줄로 고전 머신러닝 다섯 가지를 튕겨 봅니다.

페이지: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/

## 핵심 숫자

| 핵심 숫자 | 값 | 뜻 | 재현 코드 원래 값 |
|---|---|---|---|
| 서포트 벡터 | **3 / 80** | 판을 정한 알 (여백 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA 축 2개 | **0.989** | 축 두 개가 남긴 몫 (0.842 + 0.147) | `pca.keep2` 0.989 |
| 차수 12 오차 | **0.565** | 주판봇의 차수 12 → 하루의 차수 3은 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

그 밖의 결과: 커널 바닥 직선 0.683 → 들어 올린 뒤 1.000 · KNN 처음 보는 알 k=1 0.875 → k=15 0.950 · K-means 시작 3번 옮김, 무작위 시작 20번 중 18번 같은 답(나머지 2번은 4.48배 나쁨) · 점이 120개면 차수 12 오차 0.100.

모든 데이터는 주판봇 창고의 주판알로 만든 **예시 데이터**입니다(시드 6).

## 파트 (대사 40개: 하루 21 · 주판봇 19)

| # | 파트 | 장면 |
|---|---|---|
| 0 | 만화로 보는 상황 | 만화 4장 → 좌표 격자가 자라남 (Genspark 픽셀아트) |
| 1 | 인트로: 주판을 보니 고전 | 3D 주판, 다섯 줄에 방법 이름과 결과 |
| 2 | 가장 넓은 길: SVM | 3D 판·여백 판, 서포트 3알 |
| 3 | 고리를 들어 올리면: 커널 | 3D 바닥 고리 → 그릇 모양 → 수평 판 |
| 4 | 이웃의 투표: KNN | 3D 이웃 공 + k–정확도 곡선 |
| 5 | 무리의 중심: K-means | 3D 중심 이동 + 무작위 시작 20번 |
| 6 | 큰 흐름만 남기기: PCA | 3D 점구름 → PC 평면 → 바닥 그림자 |
| 7 | 너무 단순 vs 너무 예민 | 곡선 맞히기 → U자 오차 → 3D 데이터 크기 × 차수 지형 |
| 8 | 연표 주판: 출처와 역사 | 3D 연도 막대 |
| 9 | 코드와 결과 | 결과 표 |
| 10 | 정리와 대가 | 3D 주판으로 돌아옴 |

## 폴더

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

다시 만들기 (저장소 맨 위 폴더, 옆에 `fruitfly-lab-expressions` 필요):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## 출처

- 원작 아이디어: SVM·KNN·K-means·PCA·편향–분산 인포그래픽 카드 다섯 장(MindFrame Labs, 08~12/60). 원본 그림·숫자·로고는 쓰지 않았고, 데이터를 새로 만들어 다시 계산했습니다.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- 그림: 캐릭터 팩 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0
