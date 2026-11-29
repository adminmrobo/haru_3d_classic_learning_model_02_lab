**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 하루의 실험실 EP.06 : 주판봇의 고전 머신러닝

> 조수 하루의 3차원 실험실 · EP.06 · 2층 실험대 (4, 0, 10)
> 나누고, 묶고, 줄이고, 재 보기 — 하루가 주판봇의 주판을 보고 '고전'을 떠올리고, 주판봇과 주판알 다섯 줄로 고전 머신러닝 다섯 가지를 튕겨 봅니다.

페이지: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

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

---

<a id="en"></a>

# Haru's Lab EP.06: AbaBot's Classical Machine Learning

> Assistant Haru's 3D Lab · EP.06 · 2F experiment table (4, 0, 10)
> Divide, Group, Reduce, Measure — seeing AbaBot's abacus, Haru thinks of "classical," and with AbaBot flicks five classical machine learning methods on five rows of abacus beads.

Page: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html

## Language

This series is available in the Korean original and six foreign-language editions.

- How to choose: use the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on your first visit to the Korean page, if your browser language is supported, it switches to that language edition. Opening a translated address opens it as is.
- Append something like `?lang=en` to the address to open that language directly.
- Language edition files are named `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers

| Key numbers | Value | Meaning | Original value in reproduction code |
|---|---|---|---|
| Support vectors | **3 / 80** | Beads setting the board (margin 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA axes 2 | **0.989** | Share kept by the two axes (0.842 + 0.147) | `pca.keep2` 0.989 |
| Degree 12 error | **0.565** | AbaBot's degree 12 → Haru's degree 3 is 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Other results: kernel floor line 0.683 → 1.000 after lifting · KNN unseen beads k=1 0.875 → k=15 0.950 · K-means three moves from the start, 18 of 20 random starts gave the same answer (the other 2 were 4.48× worse) · with 120 points, degree 12 error 0.100.

All data is **sample data** made from abacus beads in AbaBot's warehouse (seed 6).

## Parts (40 lines: Haru 21 · AbaBot 19)

| # | Part | Scene |
|---|---|---|
| 0 | Situation in comics | Four comic panels → coordinate grid grows (Genspark pixel art) |
| 1 | Intro: the abacus brings up the classics | 3D abacus, five rows with method names and results |
| 2 | The widest road: SVM | 3D board and margin board, 3 support beads |
| 3 | Lift the ring: the kernel | 3D floor ring → bowl shape → flat board |
| 4 | Neighbors vote: KNN | 3D neighborhood sphere + k–accuracy curve |
| 5 | The group's center: K-means | 3D center movement + 20 random starts |
| 6 | Keep only the big picture: PCA | 3D point cloud → PC plane → floor shadow |
| 7 | Too simple vs. too sensitive | Curve fitting → U-shaped error → 3D data size × degree landscape |
| 8 | Timeline abacus: sources and history | 3D year bars |
| 9 | Code and results | Results table |
| 10 | Summary and costs | Back to the 3D abacus |

## Folder

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Rebuild (the top folder of the repo; `fruitfly-lab-expressions` must be next to it):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Sources

- Original idea: five infographic cards for SVM, KNN, K-means, PCA, and bias–variance (MindFrame Labs, 08~12/60). No original images, numbers, or logos were used; the data was newly generated and recalculated.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Art: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 哈鲁的实验室 EP.06：算盘宝的经典机器学习

> 助手哈鲁的三维实验室 · EP.06 · 二层实验台 (4, 0, 10)
> 分、聚、降、测 — 哈鲁看到算盘宝的算盘，想起了“经典”，与算盘宝一起拨动五列算盘珠，体验经典机器学习的五种方法。

页面：https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html

## 语言

本系列有韩文原版和 6 种外语版本可供阅读。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次访问韩文页面时，若浏览器语言为受支持语言，会切换到该语言版本。通过译文地址访问时则直接打开。
- 在地址末尾加上 `?lang=en` 之类即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字

| 核心数字 | 数值 | 含义 | 复现代码原始值 |
|---|---|---|---|
| 支持向量 | **3 / 80** | 决定隔板的珠子（间隔 2.673） | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA 轴 2 个 | **0.989** | 两个轴保留的部分（0.842 + 0.147） | `pca.keep2` 0.989 |
| 12 次项误差 | **0.565** | 算盘宝的 12 次项 → 哈鲁的 3 次项为 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

其他结果：核地面直线 0.683 → 抬起后 1.000 · KNN 未见过的珠子 k=1 0.875 → k=15 0.950 · K-means 移动 3 次，随机起始 20 次中 18 次相同（其余 2 次差 4.48 倍）· 点有 120 个时 12 次项误差 0.100。

所有数据都是用算盘宝仓库的算盘珠制作的**示例数据**（种子 6）。

## 章节（台词 40 句：哈鲁 21 · 算盘宝 19）

| # | 章节 | 场景 |
|---|---|---|
| 0 | 漫画中的情境 | 漫画四幅 → 坐标网格生长（Genspark 像素风） |
| 1 | 开场：看着算盘，想到经典 | 三维算盘，五列对应方法名与结果 |
| 2 | 最宽的路：SVM | 三维隔板与间隔板，支持向量 3 颗 |
| 3 | 抬起圆环时：核 | 三维地面圆环 → 碗状 → 水平板 |
| 4 | 邻居的投票：KNN | 三维邻居范围 + k–正确率曲线 |
| 5 | 群体的中心：K-means | 三维中心移动 + 随机起始 20 次 |
| 6 | 只保留大的走向：PCA | 三维点云 → PC 平面 → 地面影子 |
| 7 | 过于简单 vs 过于敏感 | 拟合曲线 → U 形误差 → 三维数据量 × 次数地形 |
| 8 | 年表算盘：来源与历史 | 三维年份柱状图 |
| 9 | 代码与结果 | 结果表 |
| 10 | 总结与代价 | 回到三维算盘 |

## 文件夹

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

重新生成（仓库顶层文件夹，旁边需要 `fruitfly-lab-expressions`）：

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## 出处

- 原创构思：SVM、KNN、K-means、PCA、偏置–方差信息图卡片五张（MindFrame Labs，08~12/60）。未使用原图、数字或标志，而是重新生成数据并重新计算。
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- 画面：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# ハルの実験室 EP.06：アバボットの古典機械学習

> 助手ハルの3次元実験室 · EP.06 · 2階の実験台 (4, 0, 10)
> 分けて、まとめて、減らして、測る — ハルがアバボットのそろばんを見て「古典」を思い出し、アバボットとそろばん玉5本で古典機械学習の5つの方法を弾いてみます。

ページ: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方: 画面最上部のメニューにある 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語ページに初めて入ったとき、ブラウザの言語が対応言語なら、その言語版へ移動します。翻訳版のアドレスで開いた場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主要な数字

| 主要な数字 | 値 | 意味 | 再現コードの元の値 |
|---|---|---|---|
| サポートベクター | **3 / 80** | 板を決めた玉（余白 2.673） | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA の軸2つ | **0.989** | 軸2つが残した分（0.842 + 0.147） | `pca.keep2` 0.989 |
| 次数12 の誤差 | **0.565** | アバボットの次数12 → ハルの次数3 は 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

その他の結果: カーネルの底の直線 0.683 → 持ち上げると 1.000 · KNN 初めて見る玉 k=1 0.875 → k=15 0.950 · K-means 出発点3回の移動、ランダムな出発点20回のうち18回が同じ答え（残り2回は 4.48 倍悪い）· 点が120個あれば次数12 の誤差 0.100。

すべてのデータはアバボットの倉庫のそろばん玉で作った**例データ**です（シード 6）。

## パート（せりふ40個: ハル 21 · アバボット 19）

| # | パート | 場面 |
|---|---|---|
| 0 | マンガで見る状況 | マンガ4コマ → 座標格子が伸びる（Genspark ドット絵） |
| 1 | 導入：そろばんを見て古典 | 3次元そろばン、5本の軸に方法名と結果 |
| 2 | 最も広い道: SVM | 3次元の板・余白の板、サポート 3個 |
| 3 | 輪を持ち上げると: カーネル | 3次元の底の輪 → お椀の形 → 水平な板 |
| 4 | 隣人の投票: KNN | 3次元の隣人の球 + k–正解率の曲線 |
| 5 | 群れの中心: K-means | 3次元の中心の移動 + ランダムな出発点20回 |
| 6 | 大きな流れだけ残す: PCA | 3次元の点群 → PC の平面 → 底の影 |
| 7 | 単純すぎ vs 敏感すぎ | 曲線を合わせる → U字の誤差 → 3次元のデータ量 × 次数の地形 |
| 8 | 年表そろばん: 出典と歴史 | 3次元の年の棒グラフ |
| 9 | コードと結果 | 結果の表 |
| 10 | まとめと代償 | 3次元そろばんに戻る |

## フォルダ

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

作り直す（リポジトリの一番上のフォルダで、横に `fruitfly-lab-expressions` が必要）:

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## 出典

- 原作の着想：SVM·KNN·K-means·PCA·バイアス–バリアンスのインフォグラフィックカード5枚（MindFrame Labs, 08〜12/60）。原画の図・数値・ロゴは使わず、データを新しく作って計算し直しました。
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- 絵: キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Haru laboratoriyasi EP.06: AbaBot klassik mashinaviy oʻrganishi

> Yordamchi Haruning 3D laboratoriyasi · EP.06 · 2-qavat stoli (4, 0, 10)
> Boʻl, guruhla, qisqartir, oʻlcha — Haru AbaBotning hisobini koʻrib «klassik»ni eslaydi va AbaBot bilan hisob donalarining beshta qatorida klassik mashinaviy oʻrganishning beshta usulini sinab koʻradi.

Sahifa: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html

## Til

Bu seriya koreys asl nusxasi va 6 ta chet el tilidagi versiyada koʻrilishi mumkin.

- Tanlash: sahifa yuqorisidagi menyudagi 🌐 til tanlovi yoki pastki oʻngdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda saqlanadi.
- Avtomatik oʻtish: koreys sahifasiga birinchi kirganingizda brauzer tili qoʻllab-quvvatlanadigan boʻlsa oʻsha tildagi versiyaga oʻtiladi. Tarjima manzili orqali kirilsa, oʻsha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshib, shu tilda darhol ochish mumkin.
- Til versiya fayli `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar

| Asosiy raqamlar | Qiymat | Maʼnosi | Qayta ishlab chiqarish kodidagi asl qiymat |
|---|---|---|---|
| Tayanch vektorlar | **3 / 80** | Tekislikni belgilagan munchoqlar (chegara 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA oʻqlari 2 ta | **0.989** | Ikki oʻq qoldirgan ulush (0.842 + 0.147) | `pca.keep2` 0.989 |
| Daraja 12 xatosi | **0.565** | AbaBotning 12-darajasi → Haruning 3-darajasi 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Boshqa natijalar: yadro pol toʻgʻri chizigʻi 0.683 → koʻtargandan keyin 1.000 · KNN yangi munchoq k=1 0.875 → k=15 0.950 · K-means boshlangʻich nuqtani 3 marta siljitdi, tasodifiy boshlanishning 20 tasidan 18 tasi bir xil javob berdi (qolgan 2 tasi 4.48 baravar yomon) · nuqta 120 ta boʻlsa, 12-daraja xatosi 0.100.

Barcha maʼlumotlar AbaBot omboridagi hisob donalaridan yasalgan **namunaviy maʼlumot** (urugʻ 6).

## Qismlar (40 replika: Haru 21 · AbaBot 19)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komiksda vaziyat | Komiks 4 kadr → koordinata toʻri oʻsadi (Genspark piksel-art) |
| 1 | Kirish: hisobni koʻrib klassik | 3D hisob, beshta qatorda usul nomlari va natijalar |
| 2 | Eng keng yoʻl: SVM | 3D taxta va boʻshliq taxtasi, tayanch 3 dona |
| 3 | Halqani koʻtarsak: yadro | 3D polda halqa → kosa shakli → tekis taxta |
| 4 | Qoʻshnilar ovozi: KNN | 3D qoʻshnilar sharsimon hududi + k–aniqlik egri chizigʻi |
| 5 | Guruh markazi: K-means | 3D markaz koʻchishi + tasodifiy boshlanish 20 marta |
| 6 | Katta oqimni qoldirish: PCA | 3D nuqtalar bulutı → PC tekisligi → polda soya |
| 7 | Juda sodda va juda sezgir | Egri chiziq moslash → U shaklidagi xato → 3D maʼlumot hajmi × daraja relyefi |
| 8 | Vaqt chizigʻi hisobi: manba va tarix | 3D yil ustunlari |
| 9 | Kod va natija | Natijalar jadvali |
| 10 | Xulosa va narx | 3D hisobga qaytish |

## Papka

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Qayta yaratish (repozitoriya yuqori papkasida, yonida `fruitfly-lab-expressions` boʻlishi kerak):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Manba

- Asl gʻoya: SVM·KNN·K-means·PCA·siljish–dispersiya infografika kartalari beshta (MindFrame Labs, 08~12/60). Asl rasm, raqam va logotiplar ishlatilmagan; maʼlumot yangidan yasalib qayta hisoblangan.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Rasmlar: belgilar toʻplami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# Лаборатория Хару EP.06: Классическое машинное обучение Ботокомпа

> 3D-лаборатория ассистента Хару · EP.06 · стол на 2 этаже (4, 0, 10)
> Разбиваем, группируем, сжимаем и измеряем — глядя на счёты Ботокомпа, Хару вспоминает «классику», и вместе с Ботокомпом пять рядов косточек проигрывают пять классических методов машинного обучения.

Страница: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html

## Язык

Эту серию можно смотреть на корейском языке (оригинал) и ещё на шести языках.

- Как выбрать: в меню вверху выберите язык в поле 🌐 или нажмите баннер 🌐 справа внизу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, открывается версия на этом языке. Если адрес уже ведёт на перевод, открывается он.
- Чтобы открыть сразу на нужном языке, допишите к адресу что-то вроде `?lang=en`.
- Файлы переводов называются `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые числа

| Ключевые числа | Значение | Смысл | Исходное значение в воспроизведении кода |
|---|---|---|---|
| Опорные векторы | **3 / 80** | Бусины, определившие пластину (зазор 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| Оси PCA | **0.989** | Доля, оставшаяся после двух осей (0.842 + 0.147) | `pca.keep2` 0.989 |
| Ошибка степени 12 | **0.565** | Степень 12 у АбаБота → степень 3 у Хару даёт 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Остальные результаты: ядро — прямая на полу 0.683 → после подъёма 1.000 · KNN на незнакомых бусинах k=1 0.875 → k=15 0.950 · K-means — старт сдвинут 3 раза, одинаковый ответ в 18 из 20 случайных стартов (остальные 2 — в 4.48 раза хуже) · при 120 точках ошибка степени 12 — 0.100.

Все данные — **примерные**, созданы из косточек складa Ботокомпа (seed 6).

## Части (40 реплик: Хару 21 · Ботокомп 19)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Комикс из 4 кадров → растёт координатная сетка (пиксельный арт Genspark) |
| 1 | Вступление: счёты — значит, классика | 3D-счёты: на пяти рядах названия методов и результаты |
| 2 | Самая широкая дорога: SVM | 3D-перегородка и зазор, 3 опорных косточки |
| 3 | Поднимаем кольцо: ядро | 3D-кольцо на полу → чаша → плоская перегородка |
| 4 | Голосование соседей: KNN | 3D-облако соседей + кривая точности по k |
| 5 | Центр группы: K-means | 3D-перенос центров + 20 случайных стартов |
| 6 | Оставить главный поток: PCA | 3D-облако точек → плоскость PC → тень на полу |
| 7 | Слишком просто или слишком чутко | Кривая через точки → U-образная ошибка → 3D-рельеф: размер данных × степень |
| 8 | Счёты истории: источники и даты | 3D-столбики лет |
| 9 | Код и результаты | Таблица результатов |
| 10 | Итог и цена | Возвращаемся к 3D-счётам |

## Папка

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Пересборка (из корневой папки репозитория; рядом нужна папка `fruitfly-lab-expressions`):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Источник

- Исходная идея: пять инфографических карточек про SVM, KNN, K-means, PCA и смещение–дисперсию (MindFrame Labs, 08–12/60). Оригинальные рисунки, цифры и логотипы не использованы: данные созданы заново и пересчитаны.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Рисунки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm của Haru EP.06: Học máy cổ điển của AbaBot

> Phòng thí nghiệm 3 chiều của trợ lý Haru · EP.06 · Bàn thí nghiệm tầng 2 (4, 0, 10)
> Chia, gom nhóm, rút gọn và đo lường — Haru nhìn bàn tính của AbaBot và nhớ đến "cổ điển", rồi cùng AbaBot gảy năm hàng hạt để xem năm phương pháp học máy cổ điển.

Trang: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html

## Ngôn ngữ

Bộ này có bản tiếng Hàn gốc và 6 bản ngoại ngữ.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được trình duyệt ghi nhớ.
- Tự chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Con số chính

| Con số chính | Giá trị | Ý nghĩa | Giá trị gốc khi chạy lại mã |
|---|---|---|---|
| Vector hỗ trợ | **3 / 80** | Hạt quyết định tấm chắn (lề 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| Hai trục PCA | **0.989** | Phần hai trục giữ lại (0.842 + 0.147) | `pca.keep2` 0.989 |
| Sai số bậc 12 | **0.565** | Bậc 12 của AbaBot → bậc 3 của Haru là 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Kết quả khác: đường thẳng sàn của kernel 0.683 → 1.000 sau khi nâng · KNN hạt chưa thấy k=1 0.875 → k=15 0.950 · K-means dời 3 lần, 20 lần khởi đầu ngẫu nhiên thì 18 lần cùng đáp án (2 lần còn lại tệ hơn 4.48 lần) · với 120 điểm, sai số bậc 12 là 0.100.

Mọi dữ liệu đều là **dữ liệu ví dụ** làm từ hạt bàn tính trong kho của AbaBot (hạt giống 6).

## Phần (40 lời thoại: Haru 21 · AbaBot 19)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống trong truyện tranh | Bốn khung truyện tranh → lưới tọa độ lớn dần (pixel art Genspark) |
| 1 | Mở đầu: nhìn bàn tính, nhớ đến cổ điển | Bàn tính 3D, năm hàng có tên phương pháp và kết quả |
| 2 | Con đường rộng nhất: SVM | Mặt phẳng 3D và tấm chắn lề, 3 hạt support |
| 3 | Nâng vòng lên: kernel | Vòng sàn 3D → hình bát → tấm phẳng ngang |
| 4 | Phiếu bầu của láng giềng: KNN | Quả cầu láng giềng 3D + đường cong độ chính xác theo k |
| 5 | Tâm của nhóm: K-means | Tâm 3D di chuyển + 20 lần khởi đầu ngẫu nhiên |
| 6 | Chỉ giữ dòng chính: PCA | Đám mây điểm 3D → mặt phẳng PC → bóng trên sàn |
| 7 | Quá đơn giản vs quá nhạy | Khớp đường cong → sai số hình chữ U → địa hình cỡ dữ liệu × bậc 3D |
| 8 | Bàn tính niên biểu: nguồn và lịch sử | Cột năm 3D |
| 9 | Mã và kết quả | Bảng kết quả |
| 10 | Tổng kết và cái giá phải trả | Quay lại bàn tính 3D |

## Thư mục

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Làm lại (thư mục gốc của kho, cần `fruitfly-lab-expressions` ở cạnh):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Nguồn

- Ý tưởng gốc: năm thẻ infographic về SVM·KNN·K-means·PCA·độ lệch–phương sai (MindFrame Labs, 08~12/60). Không dùng hình, số hay logo gốc; dữ liệu được làm mới và tính lại.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Haru's Lab EP.06: AbaBot's Classical Machine Learning

> Assistant Haru's 3D Lab · EP.06 · 2F experiment table (4, 0, 10)
> Divide, Group, Reduce, Measure — seeing AbaBot's abacus, Haru thinks of "classical," and with AbaBot flicks five classical machine learning methods on five rows of abacus beads.

Page: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html

## Language

This series is available in the Korean original and six foreign-language editions.

- How to choose: use the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on your first visit to the Korean page, if your browser language is supported, it switches to that language edition. Opening a translated address opens it as is.
- Append something like `?lang=en` to the address to open that language directly.
- Language edition files are named `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers

| Key numbers | Value | Meaning | Original value in reproduction code |
|---|---|---|---|
| Support vectors | **3 / 80** | Beads setting the board (margin 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA axes 2 | **0.989** | Share kept by the two axes (0.842 + 0.147) | `pca.keep2` 0.989 |
| Degree 12 error | **0.565** | AbaBot's degree 12 → Haru's degree 3 is 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Other results: kernel floor line 0.683 → 1.000 after lifting · KNN unseen beads k=1 0.875 → k=15 0.950 · K-means three moves from the start, 18 of 20 random starts gave the same answer (the other 2 were 4.48× worse) · with 120 points, degree 12 error 0.100.

All data is **sample data** made from abacus beads in AbaBot's warehouse (seed 6).

## Parts (40 lines: Haru 21 · AbaBot 19)

| # | Part | Scene |
|---|---|---|
| 0 | Situation in comics | Four comic panels → coordinate grid grows (Genspark pixel art) |
| 1 | Intro: the abacus brings up the classics | 3D abacus, five rows with method names and results |
| 2 | The widest road: SVM | 3D board and margin board, 3 support beads |
| 3 | Lift the ring: the kernel | 3D floor ring → bowl shape → flat board |
| 4 | Neighbors vote: KNN | 3D neighborhood sphere + k–accuracy curve |
| 5 | The group's center: K-means | 3D center movement + 20 random starts |
| 6 | Keep only the big picture: PCA | 3D point cloud → PC plane → floor shadow |
| 7 | Too simple vs. too sensitive | Curve fitting → U-shaped error → 3D data size × degree landscape |
| 8 | Timeline abacus: sources and history | 3D year bars |
| 9 | Code and results | Results table |
| 10 | Summary and costs | Back to the 3D abacus |

## Folder

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Rebuild (the top folder of the repo; `fruitfly-lab-expressions` must be next to it):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Sources

- Original idea: five infographic cards for SVM, KNN, K-means, PCA, and bias–variance (MindFrame Labs, 08~12/60). No original images, numbers, or logos were used; the data was newly generated and recalculated.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Art: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Haru's Lab EP.06: AbaBot's Classical Machine Learning

> Assistant Haru's 3D Lab · EP.06 · 2F experiment table (4, 0, 10)
> Divide, Group, Reduce, Measure — seeing AbaBot's abacus, Haru thinks of "classical," and with AbaBot flicks five classical machine learning methods on five rows of abacus beads.

Page: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html

## Language

This series is available in the Korean original and six foreign-language editions.

- How to choose: use the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on your first visit to the Korean page, if your browser language is supported, it switches to that language edition. Opening a translated address opens it as is.
- Append something like `?lang=en` to the address to open that language directly.
- Language edition files are named `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers

| Key numbers | Value | Meaning | Original value in reproduction code |
|---|---|---|---|
| Support vectors | **3 / 80** | Beads setting the board (margin 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA axes 2 | **0.989** | Share kept by the two axes (0.842 + 0.147) | `pca.keep2` 0.989 |
| Degree 12 error | **0.565** | AbaBot's degree 12 → Haru's degree 3 is 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Other results: kernel floor line 0.683 → 1.000 after lifting · KNN unseen beads k=1 0.875 → k=15 0.950 · K-means three moves from the start, 18 of 20 random starts gave the same answer (the other 2 were 4.48× worse) · with 120 points, degree 12 error 0.100.

All data is **sample data** made from abacus beads in AbaBot's warehouse (seed 6).

## Parts (40 lines: Haru 21 · AbaBot 19)

| # | Part | Scene |
|---|---|---|
| 0 | Situation in comics | Four comic panels → coordinate grid grows (Genspark pixel art) |
| 1 | Intro: the abacus brings up the classics | 3D abacus, five rows with method names and results |
| 2 | The widest road: SVM | 3D board and margin board, 3 support beads |
| 3 | Lift the ring: the kernel | 3D floor ring → bowl shape → flat board |
| 4 | Neighbors vote: KNN | 3D neighborhood sphere + k–accuracy curve |
| 5 | The group's center: K-means | 3D center movement + 20 random starts |
| 6 | Keep only the big picture: PCA | 3D point cloud → PC plane → floor shadow |
| 7 | Too simple vs. too sensitive | Curve fitting → U-shaped error → 3D data size × degree landscape |
| 8 | Timeline abacus: sources and history | 3D year bars |
| 9 | Code and results | Results table |
| 10 | Summary and costs | Back to the 3D abacus |

## Folder

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Rebuild (the top folder of the repo; `fruitfly-lab-expressions` must be next to it):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Sources

- Original idea: five infographic cards for SVM, KNN, K-means, PCA, and bias–variance (MindFrame Labs, 08~12/60). No original images, numbers, or logos were used; the data was newly generated and recalculated.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Art: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 哈鲁的实验室 EP.06：算盘宝的经典机器学习

> 助手哈鲁的三维实验室 · EP.06 · 二层实验台 (4, 0, 10)
> 分、聚、降、测 — 哈鲁看到算盘宝的算盘，想起了“经典”，与算盘宝一起拨动五列算盘珠，体验经典机器学习的五种方法。

页面：https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html

## 语言

本系列有韩文原版和 6 种外语版本可供阅读。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次访问韩文页面时，若浏览器语言为受支持语言，会切换到该语言版本。通过译文地址访问时则直接打开。
- 在地址末尾加上 `?lang=en` 之类即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字

| 核心数字 | 数值 | 含义 | 复现代码原始值 |
|---|---|---|---|
| 支持向量 | **3 / 80** | 决定隔板的珠子（间隔 2.673） | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA 轴 2 个 | **0.989** | 两个轴保留的部分（0.842 + 0.147） | `pca.keep2` 0.989 |
| 12 次项误差 | **0.565** | 算盘宝的 12 次项 → 哈鲁的 3 次项为 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

其他结果：核地面直线 0.683 → 抬起后 1.000 · KNN 未见过的珠子 k=1 0.875 → k=15 0.950 · K-means 移动 3 次，随机起始 20 次中 18 次相同（其余 2 次差 4.48 倍）· 点有 120 个时 12 次项误差 0.100。

所有数据都是用算盘宝仓库的算盘珠制作的**示例数据**（种子 6）。

## 章节（台词 40 句：哈鲁 21 · 算盘宝 19）

| # | 章节 | 场景 |
|---|---|---|
| 0 | 漫画中的情境 | 漫画四幅 → 坐标网格生长（Genspark 像素风） |
| 1 | 开场：看着算盘，想到经典 | 三维算盘，五列对应方法名与结果 |
| 2 | 最宽的路：SVM | 三维隔板与间隔板，支持向量 3 颗 |
| 3 | 抬起圆环时：核 | 三维地面圆环 → 碗状 → 水平板 |
| 4 | 邻居的投票：KNN | 三维邻居范围 + k–正确率曲线 |
| 5 | 群体的中心：K-means | 三维中心移动 + 随机起始 20 次 |
| 6 | 只保留大的走向：PCA | 三维点云 → PC 平面 → 地面影子 |
| 7 | 过于简单 vs 过于敏感 | 拟合曲线 → U 形误差 → 三维数据量 × 次数地形 |
| 8 | 年表算盘：来源与历史 | 三维年份柱状图 |
| 9 | 代码与结果 | 结果表 |
| 10 | 总结与代价 | 回到三维算盘 |

## 文件夹

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

重新生成（仓库顶层文件夹，旁边需要 `fruitfly-lab-expressions`）：

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## 出处

- 原创构思：SVM、KNN、K-means、PCA、偏置–方差信息图卡片五张（MindFrame Labs，08~12/60）。未使用原图、数字或标志，而是重新生成数据并重新计算。
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- 画面：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# ハルの実験室 EP.06：アバボットの古典機械学習

> 助手ハルの3次元実験室 · EP.06 · 2階の実験台 (4, 0, 10)
> 分けて、まとめて、減らして、測る — ハルがアバボットのそろばんを見て「古典」を思い出し、アバボットとそろばん玉5本で古典機械学習の5つの方法を弾いてみます。

ページ: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方: 画面最上部のメニューにある 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語ページに初めて入ったとき、ブラウザの言語が対応言語なら、その言語版へ移動します。翻訳版のアドレスで開いた場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主要な数字

| 主要な数字 | 値 | 意味 | 再現コードの元の値 |
|---|---|---|---|
| サポートベクター | **3 / 80** | 板を決めた玉（余白 2.673） | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA の軸2つ | **0.989** | 軸2つが残した分（0.842 + 0.147） | `pca.keep2` 0.989 |
| 次数12 の誤差 | **0.565** | アバボットの次数12 → ハルの次数3 は 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

その他の結果: カーネルの底の直線 0.683 → 持ち上げると 1.000 · KNN 初めて見る玉 k=1 0.875 → k=15 0.950 · K-means 出発点3回の移動、ランダムな出発点20回のうち18回が同じ答え（残り2回は 4.48 倍悪い）· 点が120個あれば次数12 の誤差 0.100。

すべてのデータはアバボットの倉庫のそろばん玉で作った**例データ**です（シード 6）。

## パート（せりふ40個: ハル 21 · アバボット 19）

| # | パート | 場面 |
|---|---|---|
| 0 | マンガで見る状況 | マンガ4コマ → 座標格子が伸びる（Genspark ドット絵） |
| 1 | 導入：そろばんを見て古典 | 3次元そろばン、5本の軸に方法名と結果 |
| 2 | 最も広い道: SVM | 3次元の板・余白の板、サポート 3個 |
| 3 | 輪を持ち上げると: カーネル | 3次元の底の輪 → お椀の形 → 水平な板 |
| 4 | 隣人の投票: KNN | 3次元の隣人の球 + k–正解率の曲線 |
| 5 | 群れの中心: K-means | 3次元の中心の移動 + ランダムな出発点20回 |
| 6 | 大きな流れだけ残す: PCA | 3次元の点群 → PC の平面 → 底の影 |
| 7 | 単純すぎ vs 敏感すぎ | 曲線を合わせる → U字の誤差 → 3次元のデータ量 × 次数の地形 |
| 8 | 年表そろばん: 出典と歴史 | 3次元の年の棒グラフ |
| 9 | コードと結果 | 結果の表 |
| 10 | まとめと代償 | 3次元そろばんに戻る |

## フォルダ

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

作り直す（リポジトリの一番上のフォルダで、横に `fruitfly-lab-expressions` が必要）:

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## 出典

- 原作の着想：SVM·KNN·K-means·PCA·バイアス–バリアンスのインフォグラフィックカード5枚（MindFrame Labs, 08〜12/60）。原画の図・数値・ロゴは使わず、データを新しく作って計算し直しました。
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- 絵: キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Haru laboratoriyasi EP.06: AbaBot klassik mashinaviy oʻrganishi

> Yordamchi Haruning 3D laboratoriyasi · EP.06 · 2-qavat stoli (4, 0, 10)
> Boʻl, guruhla, qisqartir, oʻlcha — Haru AbaBotning hisobini koʻrib «klassik»ni eslaydi va AbaBot bilan hisob donalarining beshta qatorida klassik mashinaviy oʻrganishning beshta usulini sinab koʻradi.

Sahifa: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html

## Til

Bu seriya koreys asl nusxasi va 6 ta chet el tilidagi versiyada koʻrilishi mumkin.

- Tanlash: sahifa yuqorisidagi menyudagi 🌐 til tanlovi yoki pastki oʻngdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda saqlanadi.
- Avtomatik oʻtish: koreys sahifasiga birinchi kirganingizda brauzer tili qoʻllab-quvvatlanadigan boʻlsa oʻsha tildagi versiyaga oʻtiladi. Tarjima manzili orqali kirilsa, oʻsha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshib, shu tilda darhol ochish mumkin.
- Til versiya fayli `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar

| Asosiy raqamlar | Qiymat | Maʼnosi | Qayta ishlab chiqarish kodidagi asl qiymat |
|---|---|---|---|
| Tayanch vektorlar | **3 / 80** | Tekislikni belgilagan munchoqlar (chegara 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA oʻqlari 2 ta | **0.989** | Ikki oʻq qoldirgan ulush (0.842 + 0.147) | `pca.keep2` 0.989 |
| Daraja 12 xatosi | **0.565** | AbaBotning 12-darajasi → Haruning 3-darajasi 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Boshqa natijalar: yadro pol toʻgʻri chizigʻi 0.683 → koʻtargandan keyin 1.000 · KNN yangi munchoq k=1 0.875 → k=15 0.950 · K-means boshlangʻich nuqtani 3 marta siljitdi, tasodifiy boshlanishning 20 tasidan 18 tasi bir xil javob berdi (qolgan 2 tasi 4.48 baravar yomon) · nuqta 120 ta boʻlsa, 12-daraja xatosi 0.100.

Barcha maʼlumotlar AbaBot omboridagi hisob donalaridan yasalgan **namunaviy maʼlumot** (urugʻ 6).

## Qismlar (40 replika: Haru 21 · AbaBot 19)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komiksda vaziyat | Komiks 4 kadr → koordinata toʻri oʻsadi (Genspark piksel-art) |
| 1 | Kirish: hisobni koʻrib klassik | 3D hisob, beshta qatorda usul nomlari va natijalar |
| 2 | Eng keng yoʻl: SVM | 3D taxta va boʻshliq taxtasi, tayanch 3 dona |
| 3 | Halqani koʻtarsak: yadro | 3D polda halqa → kosa shakli → tekis taxta |
| 4 | Qoʻshnilar ovozi: KNN | 3D qoʻshnilar sharsimon hududi + k–aniqlik egri chizigʻi |
| 5 | Guruh markazi: K-means | 3D markaz koʻchishi + tasodifiy boshlanish 20 marta |
| 6 | Katta oqimni qoldirish: PCA | 3D nuqtalar bulutı → PC tekisligi → polda soya |
| 7 | Juda sodda va juda sezgir | Egri chiziq moslash → U shaklidagi xato → 3D maʼlumot hajmi × daraja relyefi |
| 8 | Vaqt chizigʻi hisobi: manba va tarix | 3D yil ustunlari |
| 9 | Kod va natija | Natijalar jadvali |
| 10 | Xulosa va narx | 3D hisobga qaytish |

## Papka

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Qayta yaratish (repozitoriya yuqori papkasida, yonida `fruitfly-lab-expressions` boʻlishi kerak):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Manba

- Asl gʻoya: SVM·KNN·K-means·PCA·siljish–dispersiya infografika kartalari beshta (MindFrame Labs, 08~12/60). Asl rasm, raqam va logotiplar ishlatilmagan; maʼlumot yangidan yasalib qayta hisoblangan.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Rasmlar: belgilar toʻplami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# Лаборатория Хару EP.06: Классическое машинное обучение Ботокомпа

> 3D-лаборатория ассистента Хару · EP.06 · стол на 2 этаже (4, 0, 10)
> Разбиваем, группируем, сжимаем и измеряем — глядя на счёты Ботокомпа, Хару вспоминает «классику», и вместе с Ботокомпом пять рядов косточек проигрывают пять классических методов машинного обучения.

Страница: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html

## Язык

Эту серию можно смотреть на корейском языке (оригинал) и ещё на шести языках.

- Как выбрать: в меню вверху выберите язык в поле 🌐 или нажмите баннер 🌐 справа внизу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, открывается версия на этом языке. Если адрес уже ведёт на перевод, открывается он.
- Чтобы открыть сразу на нужном языке, допишите к адресу что-то вроде `?lang=en`.
- Файлы переводов называются `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые числа

| Ключевые числа | Значение | Смысл | Исходное значение в воспроизведении кода |
|---|---|---|---|
| Опорные векторы | **3 / 80** | Бусины, определившие пластину (зазор 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| Оси PCA | **0.989** | Доля, оставшаяся после двух осей (0.842 + 0.147) | `pca.keep2` 0.989 |
| Ошибка степени 12 | **0.565** | Степень 12 у АбаБота → степень 3 у Хару даёт 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Остальные результаты: ядро — прямая на полу 0.683 → после подъёма 1.000 · KNN на незнакомых бусинах k=1 0.875 → k=15 0.950 · K-means — старт сдвинут 3 раза, одинаковый ответ в 18 из 20 случайных стартов (остальные 2 — в 4.48 раза хуже) · при 120 точках ошибка степени 12 — 0.100.

Все данные — **примерные**, созданы из косточек складa Ботокомпа (seed 6).

## Части (40 реплик: Хару 21 · Ботокомп 19)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Комикс из 4 кадров → растёт координатная сетка (пиксельный арт Genspark) |
| 1 | Вступление: счёты — значит, классика | 3D-счёты: на пяти рядах названия методов и результаты |
| 2 | Самая широкая дорога: SVM | 3D-перегородка и зазор, 3 опорных косточки |
| 3 | Поднимаем кольцо: ядро | 3D-кольцо на полу → чаша → плоская перегородка |
| 4 | Голосование соседей: KNN | 3D-облако соседей + кривая точности по k |
| 5 | Центр группы: K-means | 3D-перенос центров + 20 случайных стартов |
| 6 | Оставить главный поток: PCA | 3D-облако точек → плоскость PC → тень на полу |
| 7 | Слишком просто или слишком чутко | Кривая через точки → U-образная ошибка → 3D-рельеф: размер данных × степень |
| 8 | Счёты истории: источники и даты | 3D-столбики лет |
| 9 | Код и результаты | Таблица результатов |
| 10 | Итог и цена | Возвращаемся к 3D-счётам |

## Папка

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Пересборка (из корневой папки репозитория; рядом нужна папка `fruitfly-lab-expressions`):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Источник

- Исходная идея: пять инфографических карточек про SVM, KNN, K-means, PCA и смещение–дисперсию (MindFrame Labs, 08–12/60). Оригинальные рисунки, цифры и логотипы не использованы: данные созданы заново и пересчитаны.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Рисунки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm của Haru EP.06: Học máy cổ điển của AbaBot

> Phòng thí nghiệm 3 chiều của trợ lý Haru · EP.06 · Bàn thí nghiệm tầng 2 (4, 0, 10)
> Chia, gom nhóm, rút gọn và đo lường — Haru nhìn bàn tính của AbaBot và nhớ đến "cổ điển", rồi cùng AbaBot gảy năm hàng hạt để xem năm phương pháp học máy cổ điển.

Trang: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html

## Ngôn ngữ

Bộ này có bản tiếng Hàn gốc và 6 bản ngoại ngữ.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được trình duyệt ghi nhớ.
- Tự chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Con số chính

| Con số chính | Giá trị | Ý nghĩa | Giá trị gốc khi chạy lại mã |
|---|---|---|---|
| Vector hỗ trợ | **3 / 80** | Hạt quyết định tấm chắn (lề 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| Hai trục PCA | **0.989** | Phần hai trục giữ lại (0.842 + 0.147) | `pca.keep2` 0.989 |
| Sai số bậc 12 | **0.565** | Bậc 12 của AbaBot → bậc 3 của Haru là 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Kết quả khác: đường thẳng sàn của kernel 0.683 → 1.000 sau khi nâng · KNN hạt chưa thấy k=1 0.875 → k=15 0.950 · K-means dời 3 lần, 20 lần khởi đầu ngẫu nhiên thì 18 lần cùng đáp án (2 lần còn lại tệ hơn 4.48 lần) · với 120 điểm, sai số bậc 12 là 0.100.

Mọi dữ liệu đều là **dữ liệu ví dụ** làm từ hạt bàn tính trong kho của AbaBot (hạt giống 6).

## Phần (40 lời thoại: Haru 21 · AbaBot 19)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống trong truyện tranh | Bốn khung truyện tranh → lưới tọa độ lớn dần (pixel art Genspark) |
| 1 | Mở đầu: nhìn bàn tính, nhớ đến cổ điển | Bàn tính 3D, năm hàng có tên phương pháp và kết quả |
| 2 | Con đường rộng nhất: SVM | Mặt phẳng 3D và tấm chắn lề, 3 hạt support |
| 3 | Nâng vòng lên: kernel | Vòng sàn 3D → hình bát → tấm phẳng ngang |
| 4 | Phiếu bầu của láng giềng: KNN | Quả cầu láng giềng 3D + đường cong độ chính xác theo k |
| 5 | Tâm của nhóm: K-means | Tâm 3D di chuyển + 20 lần khởi đầu ngẫu nhiên |
| 6 | Chỉ giữ dòng chính: PCA | Đám mây điểm 3D → mặt phẳng PC → bóng trên sàn |
| 7 | Quá đơn giản vs quá nhạy | Khớp đường cong → sai số hình chữ U → địa hình cỡ dữ liệu × bậc 3D |
| 8 | Bàn tính niên biểu: nguồn và lịch sử | Cột năm 3D |
| 9 | Mã và kết quả | Bảng kết quả |
| 10 | Tổng kết và cái giá phải trả | Quay lại bàn tính 3D |

## Thư mục

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Làm lại (thư mục gốc của kho, cần `fruitfly-lab-expressions` ở cạnh):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Nguồn

- Ý tưởng gốc: năm thẻ infographic về SVM·KNN·K-means·PCA·độ lệch–phương sai (MindFrame Labs, 08~12/60). Không dùng hình, số hay logo gốc; dữ liệu được làm mới và tính lại.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 哈鲁的实验室 EP.06：算盘宝的经典机器学习

> 助手哈鲁的三维实验室 · EP.06 · 二层实验台 (4, 0, 10)
> 分、聚、降、测 — 哈鲁看到算盘宝的算盘，想起了“经典”，与算盘宝一起拨动五列算盘珠，体验经典机器学习的五种方法。

页面：https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html

## 语言

本系列有韩文原版和 6 种外语版本可供阅读。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次访问韩文页面时，若浏览器语言为受支持语言，会切换到该语言版本。通过译文地址访问时则直接打开。
- 在地址末尾加上 `?lang=en` 之类即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字

| 核心数字 | 数值 | 含义 | 复现代码原始值 |
|---|---|---|---|
| 支持向量 | **3 / 80** | 决定隔板的珠子（间隔 2.673） | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA 轴 2 个 | **0.989** | 两个轴保留的部分（0.842 + 0.147） | `pca.keep2` 0.989 |
| 12 次项误差 | **0.565** | 算盘宝的 12 次项 → 哈鲁的 3 次项为 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

其他结果：核地面直线 0.683 → 抬起后 1.000 · KNN 未见过的珠子 k=1 0.875 → k=15 0.950 · K-means 移动 3 次，随机起始 20 次中 18 次相同（其余 2 次差 4.48 倍）· 点有 120 个时 12 次项误差 0.100。

所有数据都是用算盘宝仓库的算盘珠制作的**示例数据**（种子 6）。

## 章节（台词 40 句：哈鲁 21 · 算盘宝 19）

| # | 章节 | 场景 |
|---|---|---|
| 0 | 漫画中的情境 | 漫画四幅 → 坐标网格生长（Genspark 像素风） |
| 1 | 开场：看着算盘，想到经典 | 三维算盘，五列对应方法名与结果 |
| 2 | 最宽的路：SVM | 三维隔板与间隔板，支持向量 3 颗 |
| 3 | 抬起圆环时：核 | 三维地面圆环 → 碗状 → 水平板 |
| 4 | 邻居的投票：KNN | 三维邻居范围 + k–正确率曲线 |
| 5 | 群体的中心：K-means | 三维中心移动 + 随机起始 20 次 |
| 6 | 只保留大的走向：PCA | 三维点云 → PC 平面 → 地面影子 |
| 7 | 过于简单 vs 过于敏感 | 拟合曲线 → U 形误差 → 三维数据量 × 次数地形 |
| 8 | 年表算盘：来源与历史 | 三维年份柱状图 |
| 9 | 代码与结果 | 结果表 |
| 10 | 总结与代价 | 回到三维算盘 |

## 文件夹

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

重新生成（仓库顶层文件夹，旁边需要 `fruitfly-lab-expressions`）：

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## 出处

- 原创构思：SVM、KNN、K-means、PCA、偏置–方差信息图卡片五张（MindFrame Labs，08~12/60）。未使用原图、数字或标志，而是重新生成数据并重新计算。
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- 画面：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Haru's Lab EP.06: AbaBot's Classical Machine Learning

> Assistant Haru's 3D Lab · EP.06 · 2F experiment table (4, 0, 10)
> Divide, Group, Reduce, Measure — seeing AbaBot's abacus, Haru thinks of "classical," and with AbaBot flicks five classical machine learning methods on five rows of abacus beads.

Page: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html

## Language

This series is available in the Korean original and six foreign-language editions.

- How to choose: use the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on your first visit to the Korean page, if your browser language is supported, it switches to that language edition. Opening a translated address opens it as is.
- Append something like `?lang=en` to the address to open that language directly.
- Language edition files are named `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers

| Key numbers | Value | Meaning | Original value in reproduction code |
|---|---|---|---|
| Support vectors | **3 / 80** | Beads setting the board (margin 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA axes 2 | **0.989** | Share kept by the two axes (0.842 + 0.147) | `pca.keep2` 0.989 |
| Degree 12 error | **0.565** | AbaBot's degree 12 → Haru's degree 3 is 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Other results: kernel floor line 0.683 → 1.000 after lifting · KNN unseen beads k=1 0.875 → k=15 0.950 · K-means three moves from the start, 18 of 20 random starts gave the same answer (the other 2 were 4.48× worse) · with 120 points, degree 12 error 0.100.

All data is **sample data** made from abacus beads in AbaBot's warehouse (seed 6).

## Parts (40 lines: Haru 21 · AbaBot 19)

| # | Part | Scene |
|---|---|---|
| 0 | Situation in comics | Four comic panels → coordinate grid grows (Genspark pixel art) |
| 1 | Intro: the abacus brings up the classics | 3D abacus, five rows with method names and results |
| 2 | The widest road: SVM | 3D board and margin board, 3 support beads |
| 3 | Lift the ring: the kernel | 3D floor ring → bowl shape → flat board |
| 4 | Neighbors vote: KNN | 3D neighborhood sphere + k–accuracy curve |
| 5 | The group's center: K-means | 3D center movement + 20 random starts |
| 6 | Keep only the big picture: PCA | 3D point cloud → PC plane → floor shadow |
| 7 | Too simple vs. too sensitive | Curve fitting → U-shaped error → 3D data size × degree landscape |
| 8 | Timeline abacus: sources and history | 3D year bars |
| 9 | Code and results | Results table |
| 10 | Summary and costs | Back to the 3D abacus |

## Folder

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Rebuild (the top folder of the repo; `fruitfly-lab-expressions` must be next to it):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Sources

- Original idea: five infographic cards for SVM, KNN, K-means, PCA, and bias–variance (MindFrame Labs, 08~12/60). No original images, numbers, or logos were used; the data was newly generated and recalculated.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Art: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 哈鲁的实验室 EP.06：算盘宝的经典机器学习

> 助手哈鲁的三维实验室 · EP.06 · 二层实验台 (4, 0, 10)
> 分、聚、降、测 — 哈鲁看到算盘宝的算盘，想起了“经典”，与算盘宝一起拨动五列算盘珠，体验经典机器学习的五种方法。

页面：https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html

## 语言

本系列有韩文原版和 6 种外语版本可供阅读。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次访问韩文页面时，若浏览器语言为受支持语言，会切换到该语言版本。通过译文地址访问时则直接打开。
- 在地址末尾加上 `?lang=en` 之类即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字

| 核心数字 | 数值 | 含义 | 复现代码原始值 |
|---|---|---|---|
| 支持向量 | **3 / 80** | 决定隔板的珠子（间隔 2.673） | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA 轴 2 个 | **0.989** | 两个轴保留的部分（0.842 + 0.147） | `pca.keep2` 0.989 |
| 12 次项误差 | **0.565** | 算盘宝的 12 次项 → 哈鲁的 3 次项为 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

其他结果：核地面直线 0.683 → 抬起后 1.000 · KNN 未见过的珠子 k=1 0.875 → k=15 0.950 · K-means 移动 3 次，随机起始 20 次中 18 次相同（其余 2 次差 4.48 倍）· 点有 120 个时 12 次项误差 0.100。

所有数据都是用算盘宝仓库的算盘珠制作的**示例数据**（种子 6）。

## 章节（台词 40 句：哈鲁 21 · 算盘宝 19）

| # | 章节 | 场景 |
|---|---|---|
| 0 | 漫画中的情境 | 漫画四幅 → 坐标网格生长（Genspark 像素风） |
| 1 | 开场：看着算盘，想到经典 | 三维算盘，五列对应方法名与结果 |
| 2 | 最宽的路：SVM | 三维隔板与间隔板，支持向量 3 颗 |
| 3 | 抬起圆环时：核 | 三维地面圆环 → 碗状 → 水平板 |
| 4 | 邻居的投票：KNN | 三维邻居范围 + k–正确率曲线 |
| 5 | 群体的中心：K-means | 三维中心移动 + 随机起始 20 次 |
| 6 | 只保留大的走向：PCA | 三维点云 → PC 平面 → 地面影子 |
| 7 | 过于简单 vs 过于敏感 | 拟合曲线 → U 形误差 → 三维数据量 × 次数地形 |
| 8 | 年表算盘：来源与历史 | 三维年份柱状图 |
| 9 | 代码与结果 | 结果表 |
| 10 | 总结与代价 | 回到三维算盘 |

## 文件夹

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

重新生成（仓库顶层文件夹，旁边需要 `fruitfly-lab-expressions`）：

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## 出处

- 原创构思：SVM、KNN、K-means、PCA、偏置–方差信息图卡片五张（MindFrame Labs，08~12/60）。未使用原图、数字或标志，而是重新生成数据并重新计算。
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- 画面：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# ハルの実験室 EP.06：アバボットの古典機械学習

> 助手ハルの3次元実験室 · EP.06 · 2階の実験台 (4, 0, 10)
> 分けて、まとめて、減らして、測る — ハルがアバボットのそろばんを見て「古典」を思い出し、アバボットとそろばん玉5本で古典機械学習の5つの方法を弾いてみます。

ページ: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方: 画面最上部のメニューにある 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語ページに初めて入ったとき、ブラウザの言語が対応言語なら、その言語版へ移動します。翻訳版のアドレスで開いた場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主要な数字

| 主要な数字 | 値 | 意味 | 再現コードの元の値 |
|---|---|---|---|
| サポートベクター | **3 / 80** | 板を決めた玉（余白 2.673） | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA の軸2つ | **0.989** | 軸2つが残した分（0.842 + 0.147） | `pca.keep2` 0.989 |
| 次数12 の誤差 | **0.565** | アバボットの次数12 → ハルの次数3 は 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

その他の結果: カーネルの底の直線 0.683 → 持ち上げると 1.000 · KNN 初めて見る玉 k=1 0.875 → k=15 0.950 · K-means 出発点3回の移動、ランダムな出発点20回のうち18回が同じ答え（残り2回は 4.48 倍悪い）· 点が120個あれば次数12 の誤差 0.100。

すべてのデータはアバボットの倉庫のそろばん玉で作った**例データ**です（シード 6）。

## パート（せりふ40個: ハル 21 · アバボット 19）

| # | パート | 場面 |
|---|---|---|
| 0 | マンガで見る状況 | マンガ4コマ → 座標格子が伸びる（Genspark ドット絵） |
| 1 | 導入：そろばんを見て古典 | 3次元そろばン、5本の軸に方法名と結果 |
| 2 | 最も広い道: SVM | 3次元の板・余白の板、サポート 3個 |
| 3 | 輪を持ち上げると: カーネル | 3次元の底の輪 → お椀の形 → 水平な板 |
| 4 | 隣人の投票: KNN | 3次元の隣人の球 + k–正解率の曲線 |
| 5 | 群れの中心: K-means | 3次元の中心の移動 + ランダムな出発点20回 |
| 6 | 大きな流れだけ残す: PCA | 3次元の点群 → PC の平面 → 底の影 |
| 7 | 単純すぎ vs 敏感すぎ | 曲線を合わせる → U字の誤差 → 3次元のデータ量 × 次数の地形 |
| 8 | 年表そろばん: 出典と歴史 | 3次元の年の棒グラフ |
| 9 | コードと結果 | 結果の表 |
| 10 | まとめと代償 | 3次元そろばんに戻る |

## フォルダ

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

作り直す（リポジトリの一番上のフォルダで、横に `fruitfly-lab-expressions` が必要）:

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## 出典

- 原作の着想：SVM·KNN·K-means·PCA·バイアス–バリアンスのインフォグラフィックカード5枚（MindFrame Labs, 08〜12/60）。原画の図・数値・ロゴは使わず、データを新しく作って計算し直しました。
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- 絵: キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Haru laboratoriyasi EP.06: AbaBot klassik mashinaviy oʻrganishi

> Yordamchi Haruning 3D laboratoriyasi · EP.06 · 2-qavat stoli (4, 0, 10)
> Boʻl, guruhla, qisqartir, oʻlcha — Haru AbaBotning hisobini koʻrib «klassik»ni eslaydi va AbaBot bilan hisob donalarining beshta qatorida klassik mashinaviy oʻrganishning beshta usulini sinab koʻradi.

Sahifa: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html

## Til

Bu seriya koreys asl nusxasi va 6 ta chet el tilidagi versiyada koʻrilishi mumkin.

- Tanlash: sahifa yuqorisidagi menyudagi 🌐 til tanlovi yoki pastki oʻngdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda saqlanadi.
- Avtomatik oʻtish: koreys sahifasiga birinchi kirganingizda brauzer tili qoʻllab-quvvatlanadigan boʻlsa oʻsha tildagi versiyaga oʻtiladi. Tarjima manzili orqali kirilsa, oʻsha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshib, shu tilda darhol ochish mumkin.
- Til versiya fayli `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar

| Asosiy raqamlar | Qiymat | Maʼnosi | Qayta ishlab chiqarish kodidagi asl qiymat |
|---|---|---|---|
| Tayanch vektorlar | **3 / 80** | Tekislikni belgilagan munchoqlar (chegara 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA oʻqlari 2 ta | **0.989** | Ikki oʻq qoldirgan ulush (0.842 + 0.147) | `pca.keep2` 0.989 |
| Daraja 12 xatosi | **0.565** | AbaBotning 12-darajasi → Haruning 3-darajasi 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Boshqa natijalar: yadro pol toʻgʻri chizigʻi 0.683 → koʻtargandan keyin 1.000 · KNN yangi munchoq k=1 0.875 → k=15 0.950 · K-means boshlangʻich nuqtani 3 marta siljitdi, tasodifiy boshlanishning 20 tasidan 18 tasi bir xil javob berdi (qolgan 2 tasi 4.48 baravar yomon) · nuqta 120 ta boʻlsa, 12-daraja xatosi 0.100.

Barcha maʼlumotlar AbaBot omboridagi hisob donalaridan yasalgan **namunaviy maʼlumot** (urugʻ 6).

## Qismlar (40 replika: Haru 21 · AbaBot 19)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komiksda vaziyat | Komiks 4 kadr → koordinata toʻri oʻsadi (Genspark piksel-art) |
| 1 | Kirish: hisobni koʻrib klassik | 3D hisob, beshta qatorda usul nomlari va natijalar |
| 2 | Eng keng yoʻl: SVM | 3D taxta va boʻshliq taxtasi, tayanch 3 dona |
| 3 | Halqani koʻtarsak: yadro | 3D polda halqa → kosa shakli → tekis taxta |
| 4 | Qoʻshnilar ovozi: KNN | 3D qoʻshnilar sharsimon hududi + k–aniqlik egri chizigʻi |
| 5 | Guruh markazi: K-means | 3D markaz koʻchishi + tasodifiy boshlanish 20 marta |
| 6 | Katta oqimni qoldirish: PCA | 3D nuqtalar bulutı → PC tekisligi → polda soya |
| 7 | Juda sodda va juda sezgir | Egri chiziq moslash → U shaklidagi xato → 3D maʼlumot hajmi × daraja relyefi |
| 8 | Vaqt chizigʻi hisobi: manba va tarix | 3D yil ustunlari |
| 9 | Kod va natija | Natijalar jadvali |
| 10 | Xulosa va narx | 3D hisobga qaytish |

## Papka

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Qayta yaratish (repozitoriya yuqori papkasida, yonida `fruitfly-lab-expressions` boʻlishi kerak):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Manba

- Asl gʻoya: SVM·KNN·K-means·PCA·siljish–dispersiya infografika kartalari beshta (MindFrame Labs, 08~12/60). Asl rasm, raqam va logotiplar ishlatilmagan; maʼlumot yangidan yasalib qayta hisoblangan.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Rasmlar: belgilar toʻplami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# Лаборатория Хару EP.06: Классическое машинное обучение Ботокомпа

> 3D-лаборатория ассистента Хару · EP.06 · стол на 2 этаже (4, 0, 10)
> Разбиваем, группируем, сжимаем и измеряем — глядя на счёты Ботокомпа, Хару вспоминает «классику», и вместе с Ботокомпом пять рядов косточек проигрывают пять классических методов машинного обучения.

Страница: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html

## Язык

Эту серию можно смотреть на корейском языке (оригинал) и ещё на шести языках.

- Как выбрать: в меню вверху выберите язык в поле 🌐 или нажмите баннер 🌐 справа внизу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, открывается версия на этом языке. Если адрес уже ведёт на перевод, открывается он.
- Чтобы открыть сразу на нужном языке, допишите к адресу что-то вроде `?lang=en`.
- Файлы переводов называются `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые числа

| Ключевые числа | Значение | Смысл | Исходное значение в воспроизведении кода |
|---|---|---|---|
| Опорные векторы | **3 / 80** | Бусины, определившие пластину (зазор 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| Оси PCA | **0.989** | Доля, оставшаяся после двух осей (0.842 + 0.147) | `pca.keep2` 0.989 |
| Ошибка степени 12 | **0.565** | Степень 12 у АбаБота → степень 3 у Хару даёт 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Остальные результаты: ядро — прямая на полу 0.683 → после подъёма 1.000 · KNN на незнакомых бусинах k=1 0.875 → k=15 0.950 · K-means — старт сдвинут 3 раза, одинаковый ответ в 18 из 20 случайных стартов (остальные 2 — в 4.48 раза хуже) · при 120 точках ошибка степени 12 — 0.100.

Все данные — **примерные**, созданы из косточек складa Ботокомпа (seed 6).

## Части (40 реплик: Хару 21 · Ботокомп 19)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Комикс из 4 кадров → растёт координатная сетка (пиксельный арт Genspark) |
| 1 | Вступление: счёты — значит, классика | 3D-счёты: на пяти рядах названия методов и результаты |
| 2 | Самая широкая дорога: SVM | 3D-перегородка и зазор, 3 опорных косточки |
| 3 | Поднимаем кольцо: ядро | 3D-кольцо на полу → чаша → плоская перегородка |
| 4 | Голосование соседей: KNN | 3D-облако соседей + кривая точности по k |
| 5 | Центр группы: K-means | 3D-перенос центров + 20 случайных стартов |
| 6 | Оставить главный поток: PCA | 3D-облако точек → плоскость PC → тень на полу |
| 7 | Слишком просто или слишком чутко | Кривая через точки → U-образная ошибка → 3D-рельеф: размер данных × степень |
| 8 | Счёты истории: источники и даты | 3D-столбики лет |
| 9 | Код и результаты | Таблица результатов |
| 10 | Итог и цена | Возвращаемся к 3D-счётам |

## Папка

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Пересборка (из корневой папки репозитория; рядом нужна папка `fruitfly-lab-expressions`):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Источник

- Исходная идея: пять инфографических карточек про SVM, KNN, K-means, PCA и смещение–дисперсию (MindFrame Labs, 08–12/60). Оригинальные рисунки, цифры и логотипы не использованы: данные созданы заново и пересчитаны.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Рисунки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm của Haru EP.06: Học máy cổ điển của AbaBot

> Phòng thí nghiệm 3 chiều của trợ lý Haru · EP.06 · Bàn thí nghiệm tầng 2 (4, 0, 10)
> Chia, gom nhóm, rút gọn và đo lường — Haru nhìn bàn tính của AbaBot và nhớ đến "cổ điển", rồi cùng AbaBot gảy năm hàng hạt để xem năm phương pháp học máy cổ điển.

Trang: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html

## Ngôn ngữ

Bộ này có bản tiếng Hàn gốc và 6 bản ngoại ngữ.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được trình duyệt ghi nhớ.
- Tự chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Con số chính

| Con số chính | Giá trị | Ý nghĩa | Giá trị gốc khi chạy lại mã |
|---|---|---|---|
| Vector hỗ trợ | **3 / 80** | Hạt quyết định tấm chắn (lề 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| Hai trục PCA | **0.989** | Phần hai trục giữ lại (0.842 + 0.147) | `pca.keep2` 0.989 |
| Sai số bậc 12 | **0.565** | Bậc 12 của AbaBot → bậc 3 của Haru là 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Kết quả khác: đường thẳng sàn của kernel 0.683 → 1.000 sau khi nâng · KNN hạt chưa thấy k=1 0.875 → k=15 0.950 · K-means dời 3 lần, 20 lần khởi đầu ngẫu nhiên thì 18 lần cùng đáp án (2 lần còn lại tệ hơn 4.48 lần) · với 120 điểm, sai số bậc 12 là 0.100.

Mọi dữ liệu đều là **dữ liệu ví dụ** làm từ hạt bàn tính trong kho của AbaBot (hạt giống 6).

## Phần (40 lời thoại: Haru 21 · AbaBot 19)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống trong truyện tranh | Bốn khung truyện tranh → lưới tọa độ lớn dần (pixel art Genspark) |
| 1 | Mở đầu: nhìn bàn tính, nhớ đến cổ điển | Bàn tính 3D, năm hàng có tên phương pháp và kết quả |
| 2 | Con đường rộng nhất: SVM | Mặt phẳng 3D và tấm chắn lề, 3 hạt support |
| 3 | Nâng vòng lên: kernel | Vòng sàn 3D → hình bát → tấm phẳng ngang |
| 4 | Phiếu bầu của láng giềng: KNN | Quả cầu láng giềng 3D + đường cong độ chính xác theo k |
| 5 | Tâm của nhóm: K-means | Tâm 3D di chuyển + 20 lần khởi đầu ngẫu nhiên |
| 6 | Chỉ giữ dòng chính: PCA | Đám mây điểm 3D → mặt phẳng PC → bóng trên sàn |
| 7 | Quá đơn giản vs quá nhạy | Khớp đường cong → sai số hình chữ U → địa hình cỡ dữ liệu × bậc 3D |
| 8 | Bàn tính niên biểu: nguồn và lịch sử | Cột năm 3D |
| 9 | Mã và kết quả | Bảng kết quả |
| 10 | Tổng kết và cái giá phải trả | Quay lại bàn tính 3D |

## Thư mục

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Làm lại (thư mục gốc của kho, cần `fruitfly-lab-expressions` ở cạnh):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Nguồn

- Ý tưởng gốc: năm thẻ infographic về SVM·KNN·K-means·PCA·độ lệch–phương sai (MindFrame Labs, 08~12/60). Không dùng hình, số hay logo gốc; dữ liệu được làm mới và tính lại.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# ハルの実験室 EP.06：アバボットの古典機械学習

> 助手ハルの3次元実験室 · EP.06 · 2階の実験台 (4, 0, 10)
> 分けて、まとめて、減らして、測る — ハルがアバボットのそろばんを見て「古典」を思い出し、アバボットとそろばん玉5本で古典機械学習の5つの方法を弾いてみます。

ページ: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方: 画面最上部のメニューにある 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語ページに初めて入ったとき、ブラウザの言語が対応言語なら、その言語版へ移動します。翻訳版のアドレスで開いた場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主要な数字

| 主要な数字 | 値 | 意味 | 再現コードの元の値 |
|---|---|---|---|
| サポートベクター | **3 / 80** | 板を決めた玉（余白 2.673） | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA の軸2つ | **0.989** | 軸2つが残した分（0.842 + 0.147） | `pca.keep2` 0.989 |
| 次数12 の誤差 | **0.565** | アバボットの次数12 → ハルの次数3 は 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

その他の結果: カーネルの底の直線 0.683 → 持ち上げると 1.000 · KNN 初めて見る玉 k=1 0.875 → k=15 0.950 · K-means 出発点3回の移動、ランダムな出発点20回のうち18回が同じ答え（残り2回は 4.48 倍悪い）· 点が120個あれば次数12 の誤差 0.100。

すべてのデータはアバボットの倉庫のそろばん玉で作った**例データ**です（シード 6）。

## パート（せりふ40個: ハル 21 · アバボット 19）

| # | パート | 場面 |
|---|---|---|
| 0 | マンガで見る状況 | マンガ4コマ → 座標格子が伸びる（Genspark ドット絵） |
| 1 | 導入：そろばんを見て古典 | 3次元そろばン、5本の軸に方法名と結果 |
| 2 | 最も広い道: SVM | 3次元の板・余白の板、サポート 3個 |
| 3 | 輪を持ち上げると: カーネル | 3次元の底の輪 → お椀の形 → 水平な板 |
| 4 | 隣人の投票: KNN | 3次元の隣人の球 + k–正解率の曲線 |
| 5 | 群れの中心: K-means | 3次元の中心の移動 + ランダムな出発点20回 |
| 6 | 大きな流れだけ残す: PCA | 3次元の点群 → PC の平面 → 底の影 |
| 7 | 単純すぎ vs 敏感すぎ | 曲線を合わせる → U字の誤差 → 3次元のデータ量 × 次数の地形 |
| 8 | 年表そろばん: 出典と歴史 | 3次元の年の棒グラフ |
| 9 | コードと結果 | 結果の表 |
| 10 | まとめと代償 | 3次元そろばんに戻る |

## フォルダ

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

作り直す（リポジトリの一番上のフォルダで、横に `fruitfly-lab-expressions` が必要）:

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## 出典

- 原作の着想：SVM·KNN·K-means·PCA·バイアス–バリアンスのインフォグラフィックカード5枚（MindFrame Labs, 08〜12/60）。原画の図・数値・ロゴは使わず、データを新しく作って計算し直しました。
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- 絵: キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Haru's Lab EP.06: AbaBot's Classical Machine Learning

> Assistant Haru's 3D Lab · EP.06 · 2F experiment table (4, 0, 10)
> Divide, Group, Reduce, Measure — seeing AbaBot's abacus, Haru thinks of "classical," and with AbaBot flicks five classical machine learning methods on five rows of abacus beads.

Page: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html

## Language

This series is available in the Korean original and six foreign-language editions.

- How to choose: use the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on your first visit to the Korean page, if your browser language is supported, it switches to that language edition. Opening a translated address opens it as is.
- Append something like `?lang=en` to the address to open that language directly.
- Language edition files are named `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers

| Key numbers | Value | Meaning | Original value in reproduction code |
|---|---|---|---|
| Support vectors | **3 / 80** | Beads setting the board (margin 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA axes 2 | **0.989** | Share kept by the two axes (0.842 + 0.147) | `pca.keep2` 0.989 |
| Degree 12 error | **0.565** | AbaBot's degree 12 → Haru's degree 3 is 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Other results: kernel floor line 0.683 → 1.000 after lifting · KNN unseen beads k=1 0.875 → k=15 0.950 · K-means three moves from the start, 18 of 20 random starts gave the same answer (the other 2 were 4.48× worse) · with 120 points, degree 12 error 0.100.

All data is **sample data** made from abacus beads in AbaBot's warehouse (seed 6).

## Parts (40 lines: Haru 21 · AbaBot 19)

| # | Part | Scene |
|---|---|---|
| 0 | Situation in comics | Four comic panels → coordinate grid grows (Genspark pixel art) |
| 1 | Intro: the abacus brings up the classics | 3D abacus, five rows with method names and results |
| 2 | The widest road: SVM | 3D board and margin board, 3 support beads |
| 3 | Lift the ring: the kernel | 3D floor ring → bowl shape → flat board |
| 4 | Neighbors vote: KNN | 3D neighborhood sphere + k–accuracy curve |
| 5 | The group's center: K-means | 3D center movement + 20 random starts |
| 6 | Keep only the big picture: PCA | 3D point cloud → PC plane → floor shadow |
| 7 | Too simple vs. too sensitive | Curve fitting → U-shaped error → 3D data size × degree landscape |
| 8 | Timeline abacus: sources and history | 3D year bars |
| 9 | Code and results | Results table |
| 10 | Summary and costs | Back to the 3D abacus |

## Folder

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Rebuild (the top folder of the repo; `fruitfly-lab-expressions` must be next to it):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Sources

- Original idea: five infographic cards for SVM, KNN, K-means, PCA, and bias–variance (MindFrame Labs, 08~12/60). No original images, numbers, or logos were used; the data was newly generated and recalculated.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Art: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 哈鲁的实验室 EP.06：算盘宝的经典机器学习

> 助手哈鲁的三维实验室 · EP.06 · 二层实验台 (4, 0, 10)
> 分、聚、降、测 — 哈鲁看到算盘宝的算盘，想起了“经典”，与算盘宝一起拨动五列算盘珠，体验经典机器学习的五种方法。

页面：https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html

## 语言

本系列有韩文原版和 6 种外语版本可供阅读。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次访问韩文页面时，若浏览器语言为受支持语言，会切换到该语言版本。通过译文地址访问时则直接打开。
- 在地址末尾加上 `?lang=en` 之类即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字

| 核心数字 | 数值 | 含义 | 复现代码原始值 |
|---|---|---|---|
| 支持向量 | **3 / 80** | 决定隔板的珠子（间隔 2.673） | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA 轴 2 个 | **0.989** | 两个轴保留的部分（0.842 + 0.147） | `pca.keep2` 0.989 |
| 12 次项误差 | **0.565** | 算盘宝的 12 次项 → 哈鲁的 3 次项为 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

其他结果：核地面直线 0.683 → 抬起后 1.000 · KNN 未见过的珠子 k=1 0.875 → k=15 0.950 · K-means 移动 3 次，随机起始 20 次中 18 次相同（其余 2 次差 4.48 倍）· 点有 120 个时 12 次项误差 0.100。

所有数据都是用算盘宝仓库的算盘珠制作的**示例数据**（种子 6）。

## 章节（台词 40 句：哈鲁 21 · 算盘宝 19）

| # | 章节 | 场景 |
|---|---|---|
| 0 | 漫画中的情境 | 漫画四幅 → 坐标网格生长（Genspark 像素风） |
| 1 | 开场：看着算盘，想到经典 | 三维算盘，五列对应方法名与结果 |
| 2 | 最宽的路：SVM | 三维隔板与间隔板，支持向量 3 颗 |
| 3 | 抬起圆环时：核 | 三维地面圆环 → 碗状 → 水平板 |
| 4 | 邻居的投票：KNN | 三维邻居范围 + k–正确率曲线 |
| 5 | 群体的中心：K-means | 三维中心移动 + 随机起始 20 次 |
| 6 | 只保留大的走向：PCA | 三维点云 → PC 平面 → 地面影子 |
| 7 | 过于简单 vs 过于敏感 | 拟合曲线 → U 形误差 → 三维数据量 × 次数地形 |
| 8 | 年表算盘：来源与历史 | 三维年份柱状图 |
| 9 | 代码与结果 | 结果表 |
| 10 | 总结与代价 | 回到三维算盘 |

## 文件夹

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

重新生成（仓库顶层文件夹，旁边需要 `fruitfly-lab-expressions`）：

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## 出处

- 原创构思：SVM、KNN、K-means、PCA、偏置–方差信息图卡片五张（MindFrame Labs，08~12/60）。未使用原图、数字或标志，而是重新生成数据并重新计算。
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- 画面：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# ハルの実験室 EP.06：アバボットの古典機械学習

> 助手ハルの3次元実験室 · EP.06 · 2階の実験台 (4, 0, 10)
> 分けて、まとめて、減らして、測る — ハルがアバボットのそろばんを見て「古典」を思い出し、アバボットとそろばん玉5本で古典機械学習の5つの方法を弾いてみます。

ページ: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方: 画面最上部のメニューにある 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語ページに初めて入ったとき、ブラウザの言語が対応言語なら、その言語版へ移動します。翻訳版のアドレスで開いた場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主要な数字

| 主要な数字 | 値 | 意味 | 再現コードの元の値 |
|---|---|---|---|
| サポートベクター | **3 / 80** | 板を決めた玉（余白 2.673） | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA の軸2つ | **0.989** | 軸2つが残した分（0.842 + 0.147） | `pca.keep2` 0.989 |
| 次数12 の誤差 | **0.565** | アバボットの次数12 → ハルの次数3 は 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

その他の結果: カーネルの底の直線 0.683 → 持ち上げると 1.000 · KNN 初めて見る玉 k=1 0.875 → k=15 0.950 · K-means 出発点3回の移動、ランダムな出発点20回のうち18回が同じ答え（残り2回は 4.48 倍悪い）· 点が120個あれば次数12 の誤差 0.100。

すべてのデータはアバボットの倉庫のそろばん玉で作った**例データ**です（シード 6）。

## パート（せりふ40個: ハル 21 · アバボット 19）

| # | パート | 場面 |
|---|---|---|
| 0 | マンガで見る状況 | マンガ4コマ → 座標格子が伸びる（Genspark ドット絵） |
| 1 | 導入：そろばんを見て古典 | 3次元そろばン、5本の軸に方法名と結果 |
| 2 | 最も広い道: SVM | 3次元の板・余白の板、サポート 3個 |
| 3 | 輪を持ち上げると: カーネル | 3次元の底の輪 → お椀の形 → 水平な板 |
| 4 | 隣人の投票: KNN | 3次元の隣人の球 + k–正解率の曲線 |
| 5 | 群れの中心: K-means | 3次元の中心の移動 + ランダムな出発点20回 |
| 6 | 大きな流れだけ残す: PCA | 3次元の点群 → PC の平面 → 底の影 |
| 7 | 単純すぎ vs 敏感すぎ | 曲線を合わせる → U字の誤差 → 3次元のデータ量 × 次数の地形 |
| 8 | 年表そろばん: 出典と歴史 | 3次元の年の棒グラフ |
| 9 | コードと結果 | 結果の表 |
| 10 | まとめと代償 | 3次元そろばんに戻る |

## フォルダ

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

作り直す（リポジトリの一番上のフォルダで、横に `fruitfly-lab-expressions` が必要）:

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## 出典

- 原作の着想：SVM·KNN·K-means·PCA·バイアス–バリアンスのインフォグラフィックカード5枚（MindFrame Labs, 08〜12/60）。原画の図・数値・ロゴは使わず、データを新しく作って計算し直しました。
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- 絵: キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Haru laboratoriyasi EP.06: AbaBot klassik mashinaviy oʻrganishi

> Yordamchi Haruning 3D laboratoriyasi · EP.06 · 2-qavat stoli (4, 0, 10)
> Boʻl, guruhla, qisqartir, oʻlcha — Haru AbaBotning hisobini koʻrib «klassik»ni eslaydi va AbaBot bilan hisob donalarining beshta qatorida klassik mashinaviy oʻrganishning beshta usulini sinab koʻradi.

Sahifa: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html

## Til

Bu seriya koreys asl nusxasi va 6 ta chet el tilidagi versiyada koʻrilishi mumkin.

- Tanlash: sahifa yuqorisidagi menyudagi 🌐 til tanlovi yoki pastki oʻngdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda saqlanadi.
- Avtomatik oʻtish: koreys sahifasiga birinchi kirganingizda brauzer tili qoʻllab-quvvatlanadigan boʻlsa oʻsha tildagi versiyaga oʻtiladi. Tarjima manzili orqali kirilsa, oʻsha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshib, shu tilda darhol ochish mumkin.
- Til versiya fayli `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar

| Asosiy raqamlar | Qiymat | Maʼnosi | Qayta ishlab chiqarish kodidagi asl qiymat |
|---|---|---|---|
| Tayanch vektorlar | **3 / 80** | Tekislikni belgilagan munchoqlar (chegara 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA oʻqlari 2 ta | **0.989** | Ikki oʻq qoldirgan ulush (0.842 + 0.147) | `pca.keep2` 0.989 |
| Daraja 12 xatosi | **0.565** | AbaBotning 12-darajasi → Haruning 3-darajasi 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Boshqa natijalar: yadro pol toʻgʻri chizigʻi 0.683 → koʻtargandan keyin 1.000 · KNN yangi munchoq k=1 0.875 → k=15 0.950 · K-means boshlangʻich nuqtani 3 marta siljitdi, tasodifiy boshlanishning 20 tasidan 18 tasi bir xil javob berdi (qolgan 2 tasi 4.48 baravar yomon) · nuqta 120 ta boʻlsa, 12-daraja xatosi 0.100.

Barcha maʼlumotlar AbaBot omboridagi hisob donalaridan yasalgan **namunaviy maʼlumot** (urugʻ 6).

## Qismlar (40 replika: Haru 21 · AbaBot 19)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komiksda vaziyat | Komiks 4 kadr → koordinata toʻri oʻsadi (Genspark piksel-art) |
| 1 | Kirish: hisobni koʻrib klassik | 3D hisob, beshta qatorda usul nomlari va natijalar |
| 2 | Eng keng yoʻl: SVM | 3D taxta va boʻshliq taxtasi, tayanch 3 dona |
| 3 | Halqani koʻtarsak: yadro | 3D polda halqa → kosa shakli → tekis taxta |
| 4 | Qoʻshnilar ovozi: KNN | 3D qoʻshnilar sharsimon hududi + k–aniqlik egri chizigʻi |
| 5 | Guruh markazi: K-means | 3D markaz koʻchishi + tasodifiy boshlanish 20 marta |
| 6 | Katta oqimni qoldirish: PCA | 3D nuqtalar bulutı → PC tekisligi → polda soya |
| 7 | Juda sodda va juda sezgir | Egri chiziq moslash → U shaklidagi xato → 3D maʼlumot hajmi × daraja relyefi |
| 8 | Vaqt chizigʻi hisobi: manba va tarix | 3D yil ustunlari |
| 9 | Kod va natija | Natijalar jadvali |
| 10 | Xulosa va narx | 3D hisobga qaytish |

## Papka

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Qayta yaratish (repozitoriya yuqori papkasida, yonida `fruitfly-lab-expressions` boʻlishi kerak):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Manba

- Asl gʻoya: SVM·KNN·K-means·PCA·siljish–dispersiya infografika kartalari beshta (MindFrame Labs, 08~12/60). Asl rasm, raqam va logotiplar ishlatilmagan; maʼlumot yangidan yasalib qayta hisoblangan.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Rasmlar: belgilar toʻplami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# Лаборатория Хару EP.06: Классическое машинное обучение Ботокомпа

> 3D-лаборатория ассистента Хару · EP.06 · стол на 2 этаже (4, 0, 10)
> Разбиваем, группируем, сжимаем и измеряем — глядя на счёты Ботокомпа, Хару вспоминает «классику», и вместе с Ботокомпом пять рядов косточек проигрывают пять классических методов машинного обучения.

Страница: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html

## Язык

Эту серию можно смотреть на корейском языке (оригинал) и ещё на шести языках.

- Как выбрать: в меню вверху выберите язык в поле 🌐 или нажмите баннер 🌐 справа внизу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, открывается версия на этом языке. Если адрес уже ведёт на перевод, открывается он.
- Чтобы открыть сразу на нужном языке, допишите к адресу что-то вроде `?lang=en`.
- Файлы переводов называются `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые числа

| Ключевые числа | Значение | Смысл | Исходное значение в воспроизведении кода |
|---|---|---|---|
| Опорные векторы | **3 / 80** | Бусины, определившие пластину (зазор 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| Оси PCA | **0.989** | Доля, оставшаяся после двух осей (0.842 + 0.147) | `pca.keep2` 0.989 |
| Ошибка степени 12 | **0.565** | Степень 12 у АбаБота → степень 3 у Хару даёт 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Остальные результаты: ядро — прямая на полу 0.683 → после подъёма 1.000 · KNN на незнакомых бусинах k=1 0.875 → k=15 0.950 · K-means — старт сдвинут 3 раза, одинаковый ответ в 18 из 20 случайных стартов (остальные 2 — в 4.48 раза хуже) · при 120 точках ошибка степени 12 — 0.100.

Все данные — **примерные**, созданы из косточек складa Ботокомпа (seed 6).

## Части (40 реплик: Хару 21 · Ботокомп 19)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Комикс из 4 кадров → растёт координатная сетка (пиксельный арт Genspark) |
| 1 | Вступление: счёты — значит, классика | 3D-счёты: на пяти рядах названия методов и результаты |
| 2 | Самая широкая дорога: SVM | 3D-перегородка и зазор, 3 опорных косточки |
| 3 | Поднимаем кольцо: ядро | 3D-кольцо на полу → чаша → плоская перегородка |
| 4 | Голосование соседей: KNN | 3D-облако соседей + кривая точности по k |
| 5 | Центр группы: K-means | 3D-перенос центров + 20 случайных стартов |
| 6 | Оставить главный поток: PCA | 3D-облако точек → плоскость PC → тень на полу |
| 7 | Слишком просто или слишком чутко | Кривая через точки → U-образная ошибка → 3D-рельеф: размер данных × степень |
| 8 | Счёты истории: источники и даты | 3D-столбики лет |
| 9 | Код и результаты | Таблица результатов |
| 10 | Итог и цена | Возвращаемся к 3D-счётам |

## Папка

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Пересборка (из корневой папки репозитория; рядом нужна папка `fruitfly-lab-expressions`):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Источник

- Исходная идея: пять инфографических карточек про SVM, KNN, K-means, PCA и смещение–дисперсию (MindFrame Labs, 08–12/60). Оригинальные рисунки, цифры и логотипы не использованы: данные созданы заново и пересчитаны.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Рисунки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm của Haru EP.06: Học máy cổ điển của AbaBot

> Phòng thí nghiệm 3 chiều của trợ lý Haru · EP.06 · Bàn thí nghiệm tầng 2 (4, 0, 10)
> Chia, gom nhóm, rút gọn và đo lường — Haru nhìn bàn tính của AbaBot và nhớ đến "cổ điển", rồi cùng AbaBot gảy năm hàng hạt để xem năm phương pháp học máy cổ điển.

Trang: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html

## Ngôn ngữ

Bộ này có bản tiếng Hàn gốc và 6 bản ngoại ngữ.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được trình duyệt ghi nhớ.
- Tự chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Con số chính

| Con số chính | Giá trị | Ý nghĩa | Giá trị gốc khi chạy lại mã |
|---|---|---|---|
| Vector hỗ trợ | **3 / 80** | Hạt quyết định tấm chắn (lề 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| Hai trục PCA | **0.989** | Phần hai trục giữ lại (0.842 + 0.147) | `pca.keep2` 0.989 |
| Sai số bậc 12 | **0.565** | Bậc 12 của AbaBot → bậc 3 của Haru là 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Kết quả khác: đường thẳng sàn của kernel 0.683 → 1.000 sau khi nâng · KNN hạt chưa thấy k=1 0.875 → k=15 0.950 · K-means dời 3 lần, 20 lần khởi đầu ngẫu nhiên thì 18 lần cùng đáp án (2 lần còn lại tệ hơn 4.48 lần) · với 120 điểm, sai số bậc 12 là 0.100.

Mọi dữ liệu đều là **dữ liệu ví dụ** làm từ hạt bàn tính trong kho của AbaBot (hạt giống 6).

## Phần (40 lời thoại: Haru 21 · AbaBot 19)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống trong truyện tranh | Bốn khung truyện tranh → lưới tọa độ lớn dần (pixel art Genspark) |
| 1 | Mở đầu: nhìn bàn tính, nhớ đến cổ điển | Bàn tính 3D, năm hàng có tên phương pháp và kết quả |
| 2 | Con đường rộng nhất: SVM | Mặt phẳng 3D và tấm chắn lề, 3 hạt support |
| 3 | Nâng vòng lên: kernel | Vòng sàn 3D → hình bát → tấm phẳng ngang |
| 4 | Phiếu bầu của láng giềng: KNN | Quả cầu láng giềng 3D + đường cong độ chính xác theo k |
| 5 | Tâm của nhóm: K-means | Tâm 3D di chuyển + 20 lần khởi đầu ngẫu nhiên |
| 6 | Chỉ giữ dòng chính: PCA | Đám mây điểm 3D → mặt phẳng PC → bóng trên sàn |
| 7 | Quá đơn giản vs quá nhạy | Khớp đường cong → sai số hình chữ U → địa hình cỡ dữ liệu × bậc 3D |
| 8 | Bàn tính niên biểu: nguồn và lịch sử | Cột năm 3D |
| 9 | Mã và kết quả | Bảng kết quả |
| 10 | Tổng kết và cái giá phải trả | Quay lại bàn tính 3D |

## Thư mục

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Làm lại (thư mục gốc của kho, cần `fruitfly-lab-expressions` ở cạnh):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Nguồn

- Ý tưởng gốc: năm thẻ infographic về SVM·KNN·K-means·PCA·độ lệch–phương sai (MindFrame Labs, 08~12/60). Không dùng hình, số hay logo gốc; dữ liệu được làm mới và tính lại.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Haru laboratoriyasi EP.06: AbaBot klassik mashinaviy oʻrganishi

> Yordamchi Haruning 3D laboratoriyasi · EP.06 · 2-qavat stoli (4, 0, 10)
> Boʻl, guruhla, qisqartir, oʻlcha — Haru AbaBotning hisobini koʻrib «klassik»ni eslaydi va AbaBot bilan hisob donalarining beshta qatorida klassik mashinaviy oʻrganishning beshta usulini sinab koʻradi.

Sahifa: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html

## Til

Bu seriya koreys asl nusxasi va 6 ta chet el tilidagi versiyada koʻrilishi mumkin.

- Tanlash: sahifa yuqorisidagi menyudagi 🌐 til tanlovi yoki pastki oʻngdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda saqlanadi.
- Avtomatik oʻtish: koreys sahifasiga birinchi kirganingizda brauzer tili qoʻllab-quvvatlanadigan boʻlsa oʻsha tildagi versiyaga oʻtiladi. Tarjima manzili orqali kirilsa, oʻsha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshib, shu tilda darhol ochish mumkin.
- Til versiya fayli `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar

| Asosiy raqamlar | Qiymat | Maʼnosi | Qayta ishlab chiqarish kodidagi asl qiymat |
|---|---|---|---|
| Tayanch vektorlar | **3 / 80** | Tekislikni belgilagan munchoqlar (chegara 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA oʻqlari 2 ta | **0.989** | Ikki oʻq qoldirgan ulush (0.842 + 0.147) | `pca.keep2` 0.989 |
| Daraja 12 xatosi | **0.565** | AbaBotning 12-darajasi → Haruning 3-darajasi 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Boshqa natijalar: yadro pol toʻgʻri chizigʻi 0.683 → koʻtargandan keyin 1.000 · KNN yangi munchoq k=1 0.875 → k=15 0.950 · K-means boshlangʻich nuqtani 3 marta siljitdi, tasodifiy boshlanishning 20 tasidan 18 tasi bir xil javob berdi (qolgan 2 tasi 4.48 baravar yomon) · nuqta 120 ta boʻlsa, 12-daraja xatosi 0.100.

Barcha maʼlumotlar AbaBot omboridagi hisob donalaridan yasalgan **namunaviy maʼlumot** (urugʻ 6).

## Qismlar (40 replika: Haru 21 · AbaBot 19)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komiksda vaziyat | Komiks 4 kadr → koordinata toʻri oʻsadi (Genspark piksel-art) |
| 1 | Kirish: hisobni koʻrib klassik | 3D hisob, beshta qatorda usul nomlari va natijalar |
| 2 | Eng keng yoʻl: SVM | 3D taxta va boʻshliq taxtasi, tayanch 3 dona |
| 3 | Halqani koʻtarsak: yadro | 3D polda halqa → kosa shakli → tekis taxta |
| 4 | Qoʻshnilar ovozi: KNN | 3D qoʻshnilar sharsimon hududi + k–aniqlik egri chizigʻi |
| 5 | Guruh markazi: K-means | 3D markaz koʻchishi + tasodifiy boshlanish 20 marta |
| 6 | Katta oqimni qoldirish: PCA | 3D nuqtalar bulutı → PC tekisligi → polda soya |
| 7 | Juda sodda va juda sezgir | Egri chiziq moslash → U shaklidagi xato → 3D maʼlumot hajmi × daraja relyefi |
| 8 | Vaqt chizigʻi hisobi: manba va tarix | 3D yil ustunlari |
| 9 | Kod va natija | Natijalar jadvali |
| 10 | Xulosa va narx | 3D hisobga qaytish |

## Papka

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Qayta yaratish (repozitoriya yuqori papkasida, yonida `fruitfly-lab-expressions` boʻlishi kerak):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Manba

- Asl gʻoya: SVM·KNN·K-means·PCA·siljish–dispersiya infografika kartalari beshta (MindFrame Labs, 08~12/60). Asl rasm, raqam va logotiplar ishlatilmagan; maʼlumot yangidan yasalib qayta hisoblangan.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Rasmlar: belgilar toʻplami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Haru's Lab EP.06: AbaBot's Classical Machine Learning

> Assistant Haru's 3D Lab · EP.06 · 2F experiment table (4, 0, 10)
> Divide, Group, Reduce, Measure — seeing AbaBot's abacus, Haru thinks of "classical," and with AbaBot flicks five classical machine learning methods on five rows of abacus beads.

Page: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html

## Language

This series is available in the Korean original and six foreign-language editions.

- How to choose: use the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on your first visit to the Korean page, if your browser language is supported, it switches to that language edition. Opening a translated address opens it as is.
- Append something like `?lang=en` to the address to open that language directly.
- Language edition files are named `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers

| Key numbers | Value | Meaning | Original value in reproduction code |
|---|---|---|---|
| Support vectors | **3 / 80** | Beads setting the board (margin 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA axes 2 | **0.989** | Share kept by the two axes (0.842 + 0.147) | `pca.keep2` 0.989 |
| Degree 12 error | **0.565** | AbaBot's degree 12 → Haru's degree 3 is 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Other results: kernel floor line 0.683 → 1.000 after lifting · KNN unseen beads k=1 0.875 → k=15 0.950 · K-means three moves from the start, 18 of 20 random starts gave the same answer (the other 2 were 4.48× worse) · with 120 points, degree 12 error 0.100.

All data is **sample data** made from abacus beads in AbaBot's warehouse (seed 6).

## Parts (40 lines: Haru 21 · AbaBot 19)

| # | Part | Scene |
|---|---|---|
| 0 | Situation in comics | Four comic panels → coordinate grid grows (Genspark pixel art) |
| 1 | Intro: the abacus brings up the classics | 3D abacus, five rows with method names and results |
| 2 | The widest road: SVM | 3D board and margin board, 3 support beads |
| 3 | Lift the ring: the kernel | 3D floor ring → bowl shape → flat board |
| 4 | Neighbors vote: KNN | 3D neighborhood sphere + k–accuracy curve |
| 5 | The group's center: K-means | 3D center movement + 20 random starts |
| 6 | Keep only the big picture: PCA | 3D point cloud → PC plane → floor shadow |
| 7 | Too simple vs. too sensitive | Curve fitting → U-shaped error → 3D data size × degree landscape |
| 8 | Timeline abacus: sources and history | 3D year bars |
| 9 | Code and results | Results table |
| 10 | Summary and costs | Back to the 3D abacus |

## Folder

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Rebuild (the top folder of the repo; `fruitfly-lab-expressions` must be next to it):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Sources

- Original idea: five infographic cards for SVM, KNN, K-means, PCA, and bias–variance (MindFrame Labs, 08~12/60). No original images, numbers, or logos were used; the data was newly generated and recalculated.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Art: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 哈鲁的实验室 EP.06：算盘宝的经典机器学习

> 助手哈鲁的三维实验室 · EP.06 · 二层实验台 (4, 0, 10)
> 分、聚、降、测 — 哈鲁看到算盘宝的算盘，想起了“经典”，与算盘宝一起拨动五列算盘珠，体验经典机器学习的五种方法。

页面：https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html

## 语言

本系列有韩文原版和 6 种外语版本可供阅读。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次访问韩文页面时，若浏览器语言为受支持语言，会切换到该语言版本。通过译文地址访问时则直接打开。
- 在地址末尾加上 `?lang=en` 之类即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字

| 核心数字 | 数值 | 含义 | 复现代码原始值 |
|---|---|---|---|
| 支持向量 | **3 / 80** | 决定隔板的珠子（间隔 2.673） | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA 轴 2 个 | **0.989** | 两个轴保留的部分（0.842 + 0.147） | `pca.keep2` 0.989 |
| 12 次项误差 | **0.565** | 算盘宝的 12 次项 → 哈鲁的 3 次项为 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

其他结果：核地面直线 0.683 → 抬起后 1.000 · KNN 未见过的珠子 k=1 0.875 → k=15 0.950 · K-means 移动 3 次，随机起始 20 次中 18 次相同（其余 2 次差 4.48 倍）· 点有 120 个时 12 次项误差 0.100。

所有数据都是用算盘宝仓库的算盘珠制作的**示例数据**（种子 6）。

## 章节（台词 40 句：哈鲁 21 · 算盘宝 19）

| # | 章节 | 场景 |
|---|---|---|
| 0 | 漫画中的情境 | 漫画四幅 → 坐标网格生长（Genspark 像素风） |
| 1 | 开场：看着算盘，想到经典 | 三维算盘，五列对应方法名与结果 |
| 2 | 最宽的路：SVM | 三维隔板与间隔板，支持向量 3 颗 |
| 3 | 抬起圆环时：核 | 三维地面圆环 → 碗状 → 水平板 |
| 4 | 邻居的投票：KNN | 三维邻居范围 + k–正确率曲线 |
| 5 | 群体的中心：K-means | 三维中心移动 + 随机起始 20 次 |
| 6 | 只保留大的走向：PCA | 三维点云 → PC 平面 → 地面影子 |
| 7 | 过于简单 vs 过于敏感 | 拟合曲线 → U 形误差 → 三维数据量 × 次数地形 |
| 8 | 年表算盘：来源与历史 | 三维年份柱状图 |
| 9 | 代码与结果 | 结果表 |
| 10 | 总结与代价 | 回到三维算盘 |

## 文件夹

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

重新生成（仓库顶层文件夹，旁边需要 `fruitfly-lab-expressions`）：

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## 出处

- 原创构思：SVM、KNN、K-means、PCA、偏置–方差信息图卡片五张（MindFrame Labs，08~12/60）。未使用原图、数字或标志，而是重新生成数据并重新计算。
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- 画面：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# ハルの実験室 EP.06：アバボットの古典機械学習

> 助手ハルの3次元実験室 · EP.06 · 2階の実験台 (4, 0, 10)
> 分けて、まとめて、減らして、測る — ハルがアバボットのそろばんを見て「古典」を思い出し、アバボットとそろばん玉5本で古典機械学習の5つの方法を弾いてみます。

ページ: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方: 画面最上部のメニューにある 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語ページに初めて入ったとき、ブラウザの言語が対応言語なら、その言語版へ移動します。翻訳版のアドレスで開いた場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主要な数字

| 主要な数字 | 値 | 意味 | 再現コードの元の値 |
|---|---|---|---|
| サポートベクター | **3 / 80** | 板を決めた玉（余白 2.673） | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA の軸2つ | **0.989** | 軸2つが残した分（0.842 + 0.147） | `pca.keep2` 0.989 |
| 次数12 の誤差 | **0.565** | アバボットの次数12 → ハルの次数3 は 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

その他の結果: カーネルの底の直線 0.683 → 持ち上げると 1.000 · KNN 初めて見る玉 k=1 0.875 → k=15 0.950 · K-means 出発点3回の移動、ランダムな出発点20回のうち18回が同じ答え（残り2回は 4.48 倍悪い）· 点が120個あれば次数12 の誤差 0.100。

すべてのデータはアバボットの倉庫のそろばん玉で作った**例データ**です（シード 6）。

## パート（せりふ40個: ハル 21 · アバボット 19）

| # | パート | 場面 |
|---|---|---|
| 0 | マンガで見る状況 | マンガ4コマ → 座標格子が伸びる（Genspark ドット絵） |
| 1 | 導入：そろばんを見て古典 | 3次元そろばン、5本の軸に方法名と結果 |
| 2 | 最も広い道: SVM | 3次元の板・余白の板、サポート 3個 |
| 3 | 輪を持ち上げると: カーネル | 3次元の底の輪 → お椀の形 → 水平な板 |
| 4 | 隣人の投票: KNN | 3次元の隣人の球 + k–正解率の曲線 |
| 5 | 群れの中心: K-means | 3次元の中心の移動 + ランダムな出発点20回 |
| 6 | 大きな流れだけ残す: PCA | 3次元の点群 → PC の平面 → 底の影 |
| 7 | 単純すぎ vs 敏感すぎ | 曲線を合わせる → U字の誤差 → 3次元のデータ量 × 次数の地形 |
| 8 | 年表そろばん: 出典と歴史 | 3次元の年の棒グラフ |
| 9 | コードと結果 | 結果の表 |
| 10 | まとめと代償 | 3次元そろばんに戻る |

## フォルダ

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

作り直す（リポジトリの一番上のフォルダで、横に `fruitfly-lab-expressions` が必要）:

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## 出典

- 原作の着想：SVM·KNN·K-means·PCA·バイアス–バリアンスのインフォグラフィックカード5枚（MindFrame Labs, 08〜12/60）。原画の図・数値・ロゴは使わず、データを新しく作って計算し直しました。
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- 絵: キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Haru laboratoriyasi EP.06: AbaBot klassik mashinaviy oʻrganishi

> Yordamchi Haruning 3D laboratoriyasi · EP.06 · 2-qavat stoli (4, 0, 10)
> Boʻl, guruhla, qisqartir, oʻlcha — Haru AbaBotning hisobini koʻrib «klassik»ni eslaydi va AbaBot bilan hisob donalarining beshta qatorida klassik mashinaviy oʻrganishning beshta usulini sinab koʻradi.

Sahifa: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html

## Til

Bu seriya koreys asl nusxasi va 6 ta chet el tilidagi versiyada koʻrilishi mumkin.

- Tanlash: sahifa yuqorisidagi menyudagi 🌐 til tanlovi yoki pastki oʻngdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda saqlanadi.
- Avtomatik oʻtish: koreys sahifasiga birinchi kirganingizda brauzer tili qoʻllab-quvvatlanadigan boʻlsa oʻsha tildagi versiyaga oʻtiladi. Tarjima manzili orqali kirilsa, oʻsha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshib, shu tilda darhol ochish mumkin.
- Til versiya fayli `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar

| Asosiy raqamlar | Qiymat | Maʼnosi | Qayta ishlab chiqarish kodidagi asl qiymat |
|---|---|---|---|
| Tayanch vektorlar | **3 / 80** | Tekislikni belgilagan munchoqlar (chegara 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA oʻqlari 2 ta | **0.989** | Ikki oʻq qoldirgan ulush (0.842 + 0.147) | `pca.keep2` 0.989 |
| Daraja 12 xatosi | **0.565** | AbaBotning 12-darajasi → Haruning 3-darajasi 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Boshqa natijalar: yadro pol toʻgʻri chizigʻi 0.683 → koʻtargandan keyin 1.000 · KNN yangi munchoq k=1 0.875 → k=15 0.950 · K-means boshlangʻich nuqtani 3 marta siljitdi, tasodifiy boshlanishning 20 tasidan 18 tasi bir xil javob berdi (qolgan 2 tasi 4.48 baravar yomon) · nuqta 120 ta boʻlsa, 12-daraja xatosi 0.100.

Barcha maʼlumotlar AbaBot omboridagi hisob donalaridan yasalgan **namunaviy maʼlumot** (urugʻ 6).

## Qismlar (40 replika: Haru 21 · AbaBot 19)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komiksda vaziyat | Komiks 4 kadr → koordinata toʻri oʻsadi (Genspark piksel-art) |
| 1 | Kirish: hisobni koʻrib klassik | 3D hisob, beshta qatorda usul nomlari va natijalar |
| 2 | Eng keng yoʻl: SVM | 3D taxta va boʻshliq taxtasi, tayanch 3 dona |
| 3 | Halqani koʻtarsak: yadro | 3D polda halqa → kosa shakli → tekis taxta |
| 4 | Qoʻshnilar ovozi: KNN | 3D qoʻshnilar sharsimon hududi + k–aniqlik egri chizigʻi |
| 5 | Guruh markazi: K-means | 3D markaz koʻchishi + tasodifiy boshlanish 20 marta |
| 6 | Katta oqimni qoldirish: PCA | 3D nuqtalar bulutı → PC tekisligi → polda soya |
| 7 | Juda sodda va juda sezgir | Egri chiziq moslash → U shaklidagi xato → 3D maʼlumot hajmi × daraja relyefi |
| 8 | Vaqt chizigʻi hisobi: manba va tarix | 3D yil ustunlari |
| 9 | Kod va natija | Natijalar jadvali |
| 10 | Xulosa va narx | 3D hisobga qaytish |

## Papka

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Qayta yaratish (repozitoriya yuqori papkasida, yonida `fruitfly-lab-expressions` boʻlishi kerak):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Manba

- Asl gʻoya: SVM·KNN·K-means·PCA·siljish–dispersiya infografika kartalari beshta (MindFrame Labs, 08~12/60). Asl rasm, raqam va logotiplar ishlatilmagan; maʼlumot yangidan yasalib qayta hisoblangan.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Rasmlar: belgilar toʻplami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# Лаборатория Хару EP.06: Классическое машинное обучение Ботокомпа

> 3D-лаборатория ассистента Хару · EP.06 · стол на 2 этаже (4, 0, 10)
> Разбиваем, группируем, сжимаем и измеряем — глядя на счёты Ботокомпа, Хару вспоминает «классику», и вместе с Ботокомпом пять рядов косточек проигрывают пять классических методов машинного обучения.

Страница: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html

## Язык

Эту серию можно смотреть на корейском языке (оригинал) и ещё на шести языках.

- Как выбрать: в меню вверху выберите язык в поле 🌐 или нажмите баннер 🌐 справа внизу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, открывается версия на этом языке. Если адрес уже ведёт на перевод, открывается он.
- Чтобы открыть сразу на нужном языке, допишите к адресу что-то вроде `?lang=en`.
- Файлы переводов называются `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые числа

| Ключевые числа | Значение | Смысл | Исходное значение в воспроизведении кода |
|---|---|---|---|
| Опорные векторы | **3 / 80** | Бусины, определившие пластину (зазор 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| Оси PCA | **0.989** | Доля, оставшаяся после двух осей (0.842 + 0.147) | `pca.keep2` 0.989 |
| Ошибка степени 12 | **0.565** | Степень 12 у АбаБота → степень 3 у Хару даёт 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Остальные результаты: ядро — прямая на полу 0.683 → после подъёма 1.000 · KNN на незнакомых бусинах k=1 0.875 → k=15 0.950 · K-means — старт сдвинут 3 раза, одинаковый ответ в 18 из 20 случайных стартов (остальные 2 — в 4.48 раза хуже) · при 120 точках ошибка степени 12 — 0.100.

Все данные — **примерные**, созданы из косточек складa Ботокомпа (seed 6).

## Части (40 реплик: Хару 21 · Ботокомп 19)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Комикс из 4 кадров → растёт координатная сетка (пиксельный арт Genspark) |
| 1 | Вступление: счёты — значит, классика | 3D-счёты: на пяти рядах названия методов и результаты |
| 2 | Самая широкая дорога: SVM | 3D-перегородка и зазор, 3 опорных косточки |
| 3 | Поднимаем кольцо: ядро | 3D-кольцо на полу → чаша → плоская перегородка |
| 4 | Голосование соседей: KNN | 3D-облако соседей + кривая точности по k |
| 5 | Центр группы: K-means | 3D-перенос центров + 20 случайных стартов |
| 6 | Оставить главный поток: PCA | 3D-облако точек → плоскость PC → тень на полу |
| 7 | Слишком просто или слишком чутко | Кривая через точки → U-образная ошибка → 3D-рельеф: размер данных × степень |
| 8 | Счёты истории: источники и даты | 3D-столбики лет |
| 9 | Код и результаты | Таблица результатов |
| 10 | Итог и цена | Возвращаемся к 3D-счётам |

## Папка

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Пересборка (из корневой папки репозитория; рядом нужна папка `fruitfly-lab-expressions`):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Источник

- Исходная идея: пять инфографических карточек про SVM, KNN, K-means, PCA и смещение–дисперсию (MindFrame Labs, 08–12/60). Оригинальные рисунки, цифры и логотипы не использованы: данные созданы заново и пересчитаны.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Рисунки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm của Haru EP.06: Học máy cổ điển của AbaBot

> Phòng thí nghiệm 3 chiều của trợ lý Haru · EP.06 · Bàn thí nghiệm tầng 2 (4, 0, 10)
> Chia, gom nhóm, rút gọn và đo lường — Haru nhìn bàn tính của AbaBot và nhớ đến "cổ điển", rồi cùng AbaBot gảy năm hàng hạt để xem năm phương pháp học máy cổ điển.

Trang: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html

## Ngôn ngữ

Bộ này có bản tiếng Hàn gốc và 6 bản ngoại ngữ.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được trình duyệt ghi nhớ.
- Tự chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Con số chính

| Con số chính | Giá trị | Ý nghĩa | Giá trị gốc khi chạy lại mã |
|---|---|---|---|
| Vector hỗ trợ | **3 / 80** | Hạt quyết định tấm chắn (lề 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| Hai trục PCA | **0.989** | Phần hai trục giữ lại (0.842 + 0.147) | `pca.keep2` 0.989 |
| Sai số bậc 12 | **0.565** | Bậc 12 của AbaBot → bậc 3 của Haru là 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Kết quả khác: đường thẳng sàn của kernel 0.683 → 1.000 sau khi nâng · KNN hạt chưa thấy k=1 0.875 → k=15 0.950 · K-means dời 3 lần, 20 lần khởi đầu ngẫu nhiên thì 18 lần cùng đáp án (2 lần còn lại tệ hơn 4.48 lần) · với 120 điểm, sai số bậc 12 là 0.100.

Mọi dữ liệu đều là **dữ liệu ví dụ** làm từ hạt bàn tính trong kho của AbaBot (hạt giống 6).

## Phần (40 lời thoại: Haru 21 · AbaBot 19)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống trong truyện tranh | Bốn khung truyện tranh → lưới tọa độ lớn dần (pixel art Genspark) |
| 1 | Mở đầu: nhìn bàn tính, nhớ đến cổ điển | Bàn tính 3D, năm hàng có tên phương pháp và kết quả |
| 2 | Con đường rộng nhất: SVM | Mặt phẳng 3D và tấm chắn lề, 3 hạt support |
| 3 | Nâng vòng lên: kernel | Vòng sàn 3D → hình bát → tấm phẳng ngang |
| 4 | Phiếu bầu của láng giềng: KNN | Quả cầu láng giềng 3D + đường cong độ chính xác theo k |
| 5 | Tâm của nhóm: K-means | Tâm 3D di chuyển + 20 lần khởi đầu ngẫu nhiên |
| 6 | Chỉ giữ dòng chính: PCA | Đám mây điểm 3D → mặt phẳng PC → bóng trên sàn |
| 7 | Quá đơn giản vs quá nhạy | Khớp đường cong → sai số hình chữ U → địa hình cỡ dữ liệu × bậc 3D |
| 8 | Bàn tính niên biểu: nguồn và lịch sử | Cột năm 3D |
| 9 | Mã và kết quả | Bảng kết quả |
| 10 | Tổng kết và cái giá phải trả | Quay lại bàn tính 3D |

## Thư mục

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Làm lại (thư mục gốc của kho, cần `fruitfly-lab-expressions` ở cạnh):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Nguồn

- Ý tưởng gốc: năm thẻ infographic về SVM·KNN·K-means·PCA·độ lệch–phương sai (MindFrame Labs, 08~12/60). Không dùng hình, số hay logo gốc; dữ liệu được làm mới và tính lại.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Лаборатория Хару EP.06: Классическое машинное обучение Ботокомпа

> 3D-лаборатория ассистента Хару · EP.06 · стол на 2 этаже (4, 0, 10)
> Разбиваем, группируем, сжимаем и измеряем — глядя на счёты Ботокомпа, Хару вспоминает «классику», и вместе с Ботокомпом пять рядов косточек проигрывают пять классических методов машинного обучения.

Страница: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html

## Язык

Эту серию можно смотреть на корейском языке (оригинал) и ещё на шести языках.

- Как выбрать: в меню вверху выберите язык в поле 🌐 или нажмите баннер 🌐 справа внизу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, открывается версия на этом языке. Если адрес уже ведёт на перевод, открывается он.
- Чтобы открыть сразу на нужном языке, допишите к адресу что-то вроде `?lang=en`.
- Файлы переводов называются `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые числа

| Ключевые числа | Значение | Смысл | Исходное значение в воспроизведении кода |
|---|---|---|---|
| Опорные векторы | **3 / 80** | Бусины, определившие пластину (зазор 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| Оси PCA | **0.989** | Доля, оставшаяся после двух осей (0.842 + 0.147) | `pca.keep2` 0.989 |
| Ошибка степени 12 | **0.565** | Степень 12 у АбаБота → степень 3 у Хару даёт 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Остальные результаты: ядро — прямая на полу 0.683 → после подъёма 1.000 · KNN на незнакомых бусинах k=1 0.875 → k=15 0.950 · K-means — старт сдвинут 3 раза, одинаковый ответ в 18 из 20 случайных стартов (остальные 2 — в 4.48 раза хуже) · при 120 точках ошибка степени 12 — 0.100.

Все данные — **примерные**, созданы из косточек складa Ботокомпа (seed 6).

## Части (40 реплик: Хару 21 · Ботокомп 19)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Комикс из 4 кадров → растёт координатная сетка (пиксельный арт Genspark) |
| 1 | Вступление: счёты — значит, классика | 3D-счёты: на пяти рядах названия методов и результаты |
| 2 | Самая широкая дорога: SVM | 3D-перегородка и зазор, 3 опорных косточки |
| 3 | Поднимаем кольцо: ядро | 3D-кольцо на полу → чаша → плоская перегородка |
| 4 | Голосование соседей: KNN | 3D-облако соседей + кривая точности по k |
| 5 | Центр группы: K-means | 3D-перенос центров + 20 случайных стартов |
| 6 | Оставить главный поток: PCA | 3D-облако точек → плоскость PC → тень на полу |
| 7 | Слишком просто или слишком чутко | Кривая через точки → U-образная ошибка → 3D-рельеф: размер данных × степень |
| 8 | Счёты истории: источники и даты | 3D-столбики лет |
| 9 | Код и результаты | Таблица результатов |
| 10 | Итог и цена | Возвращаемся к 3D-счётам |

## Папка

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Пересборка (из корневой папки репозитория; рядом нужна папка `fruitfly-lab-expressions`):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Источник

- Исходная идея: пять инфографических карточек про SVM, KNN, K-means, PCA и смещение–дисперсию (MindFrame Labs, 08–12/60). Оригинальные рисунки, цифры и логотипы не использованы: данные созданы заново и пересчитаны.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Рисунки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Haru's Lab EP.06: AbaBot's Classical Machine Learning

> Assistant Haru's 3D Lab · EP.06 · 2F experiment table (4, 0, 10)
> Divide, Group, Reduce, Measure — seeing AbaBot's abacus, Haru thinks of "classical," and with AbaBot flicks five classical machine learning methods on five rows of abacus beads.

Page: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html

## Language

This series is available in the Korean original and six foreign-language editions.

- How to choose: use the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on your first visit to the Korean page, if your browser language is supported, it switches to that language edition. Opening a translated address opens it as is.
- Append something like `?lang=en` to the address to open that language directly.
- Language edition files are named `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers

| Key numbers | Value | Meaning | Original value in reproduction code |
|---|---|---|---|
| Support vectors | **3 / 80** | Beads setting the board (margin 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA axes 2 | **0.989** | Share kept by the two axes (0.842 + 0.147) | `pca.keep2` 0.989 |
| Degree 12 error | **0.565** | AbaBot's degree 12 → Haru's degree 3 is 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Other results: kernel floor line 0.683 → 1.000 after lifting · KNN unseen beads k=1 0.875 → k=15 0.950 · K-means three moves from the start, 18 of 20 random starts gave the same answer (the other 2 were 4.48× worse) · with 120 points, degree 12 error 0.100.

All data is **sample data** made from abacus beads in AbaBot's warehouse (seed 6).

## Parts (40 lines: Haru 21 · AbaBot 19)

| # | Part | Scene |
|---|---|---|
| 0 | Situation in comics | Four comic panels → coordinate grid grows (Genspark pixel art) |
| 1 | Intro: the abacus brings up the classics | 3D abacus, five rows with method names and results |
| 2 | The widest road: SVM | 3D board and margin board, 3 support beads |
| 3 | Lift the ring: the kernel | 3D floor ring → bowl shape → flat board |
| 4 | Neighbors vote: KNN | 3D neighborhood sphere + k–accuracy curve |
| 5 | The group's center: K-means | 3D center movement + 20 random starts |
| 6 | Keep only the big picture: PCA | 3D point cloud → PC plane → floor shadow |
| 7 | Too simple vs. too sensitive | Curve fitting → U-shaped error → 3D data size × degree landscape |
| 8 | Timeline abacus: sources and history | 3D year bars |
| 9 | Code and results | Results table |
| 10 | Summary and costs | Back to the 3D abacus |

## Folder

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Rebuild (the top folder of the repo; `fruitfly-lab-expressions` must be next to it):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Sources

- Original idea: five infographic cards for SVM, KNN, K-means, PCA, and bias–variance (MindFrame Labs, 08~12/60). No original images, numbers, or logos were used; the data was newly generated and recalculated.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Art: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 哈鲁的实验室 EP.06：算盘宝的经典机器学习

> 助手哈鲁的三维实验室 · EP.06 · 二层实验台 (4, 0, 10)
> 分、聚、降、测 — 哈鲁看到算盘宝的算盘，想起了“经典”，与算盘宝一起拨动五列算盘珠，体验经典机器学习的五种方法。

页面：https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html

## 语言

本系列有韩文原版和 6 种外语版本可供阅读。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次访问韩文页面时，若浏览器语言为受支持语言，会切换到该语言版本。通过译文地址访问时则直接打开。
- 在地址末尾加上 `?lang=en` 之类即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字

| 核心数字 | 数值 | 含义 | 复现代码原始值 |
|---|---|---|---|
| 支持向量 | **3 / 80** | 决定隔板的珠子（间隔 2.673） | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA 轴 2 个 | **0.989** | 两个轴保留的部分（0.842 + 0.147） | `pca.keep2` 0.989 |
| 12 次项误差 | **0.565** | 算盘宝的 12 次项 → 哈鲁的 3 次项为 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

其他结果：核地面直线 0.683 → 抬起后 1.000 · KNN 未见过的珠子 k=1 0.875 → k=15 0.950 · K-means 移动 3 次，随机起始 20 次中 18 次相同（其余 2 次差 4.48 倍）· 点有 120 个时 12 次项误差 0.100。

所有数据都是用算盘宝仓库的算盘珠制作的**示例数据**（种子 6）。

## 章节（台词 40 句：哈鲁 21 · 算盘宝 19）

| # | 章节 | 场景 |
|---|---|---|
| 0 | 漫画中的情境 | 漫画四幅 → 坐标网格生长（Genspark 像素风） |
| 1 | 开场：看着算盘，想到经典 | 三维算盘，五列对应方法名与结果 |
| 2 | 最宽的路：SVM | 三维隔板与间隔板，支持向量 3 颗 |
| 3 | 抬起圆环时：核 | 三维地面圆环 → 碗状 → 水平板 |
| 4 | 邻居的投票：KNN | 三维邻居范围 + k–正确率曲线 |
| 5 | 群体的中心：K-means | 三维中心移动 + 随机起始 20 次 |
| 6 | 只保留大的走向：PCA | 三维点云 → PC 平面 → 地面影子 |
| 7 | 过于简单 vs 过于敏感 | 拟合曲线 → U 形误差 → 三维数据量 × 次数地形 |
| 8 | 年表算盘：来源与历史 | 三维年份柱状图 |
| 9 | 代码与结果 | 结果表 |
| 10 | 总结与代价 | 回到三维算盘 |

## 文件夹

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

重新生成（仓库顶层文件夹，旁边需要 `fruitfly-lab-expressions`）：

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## 出处

- 原创构思：SVM、KNN、K-means、PCA、偏置–方差信息图卡片五张（MindFrame Labs，08~12/60）。未使用原图、数字或标志，而是重新生成数据并重新计算。
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- 画面：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# ハルの実験室 EP.06：アバボットの古典機械学習

> 助手ハルの3次元実験室 · EP.06 · 2階の実験台 (4, 0, 10)
> 分けて、まとめて、減らして、測る — ハルがアバボットのそろばんを見て「古典」を思い出し、アバボットとそろばん玉5本で古典機械学習の5つの方法を弾いてみます。

ページ: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方: 画面最上部のメニューにある 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語ページに初めて入ったとき、ブラウザの言語が対応言語なら、その言語版へ移動します。翻訳版のアドレスで開いた場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主要な数字

| 主要な数字 | 値 | 意味 | 再現コードの元の値 |
|---|---|---|---|
| サポートベクター | **3 / 80** | 板を決めた玉（余白 2.673） | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA の軸2つ | **0.989** | 軸2つが残した分（0.842 + 0.147） | `pca.keep2` 0.989 |
| 次数12 の誤差 | **0.565** | アバボットの次数12 → ハルの次数3 は 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

その他の結果: カーネルの底の直線 0.683 → 持ち上げると 1.000 · KNN 初めて見る玉 k=1 0.875 → k=15 0.950 · K-means 出発点3回の移動、ランダムな出発点20回のうち18回が同じ答え（残り2回は 4.48 倍悪い）· 点が120個あれば次数12 の誤差 0.100。

すべてのデータはアバボットの倉庫のそろばん玉で作った**例データ**です（シード 6）。

## パート（せりふ40個: ハル 21 · アバボット 19）

| # | パート | 場面 |
|---|---|---|
| 0 | マンガで見る状況 | マンガ4コマ → 座標格子が伸びる（Genspark ドット絵） |
| 1 | 導入：そろばんを見て古典 | 3次元そろばン、5本の軸に方法名と結果 |
| 2 | 最も広い道: SVM | 3次元の板・余白の板、サポート 3個 |
| 3 | 輪を持ち上げると: カーネル | 3次元の底の輪 → お椀の形 → 水平な板 |
| 4 | 隣人の投票: KNN | 3次元の隣人の球 + k–正解率の曲線 |
| 5 | 群れの中心: K-means | 3次元の中心の移動 + ランダムな出発点20回 |
| 6 | 大きな流れだけ残す: PCA | 3次元の点群 → PC の平面 → 底の影 |
| 7 | 単純すぎ vs 敏感すぎ | 曲線を合わせる → U字の誤差 → 3次元のデータ量 × 次数の地形 |
| 8 | 年表そろばん: 出典と歴史 | 3次元の年の棒グラフ |
| 9 | コードと結果 | 結果の表 |
| 10 | まとめと代償 | 3次元そろばんに戻る |

## フォルダ

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

作り直す（リポジトリの一番上のフォルダで、横に `fruitfly-lab-expressions` が必要）:

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## 出典

- 原作の着想：SVM·KNN·K-means·PCA·バイアス–バリアンスのインフォグラフィックカード5枚（MindFrame Labs, 08〜12/60）。原画の図・数値・ロゴは使わず、データを新しく作って計算し直しました。
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- 絵: キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Haru laboratoriyasi EP.06: AbaBot klassik mashinaviy oʻrganishi

> Yordamchi Haruning 3D laboratoriyasi · EP.06 · 2-qavat stoli (4, 0, 10)
> Boʻl, guruhla, qisqartir, oʻlcha — Haru AbaBotning hisobini koʻrib «klassik»ni eslaydi va AbaBot bilan hisob donalarining beshta qatorida klassik mashinaviy oʻrganishning beshta usulini sinab koʻradi.

Sahifa: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html

## Til

Bu seriya koreys asl nusxasi va 6 ta chet el tilidagi versiyada koʻrilishi mumkin.

- Tanlash: sahifa yuqorisidagi menyudagi 🌐 til tanlovi yoki pastki oʻngdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda saqlanadi.
- Avtomatik oʻtish: koreys sahifasiga birinchi kirganingizda brauzer tili qoʻllab-quvvatlanadigan boʻlsa oʻsha tildagi versiyaga oʻtiladi. Tarjima manzili orqali kirilsa, oʻsha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshib, shu tilda darhol ochish mumkin.
- Til versiya fayli `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar

| Asosiy raqamlar | Qiymat | Maʼnosi | Qayta ishlab chiqarish kodidagi asl qiymat |
|---|---|---|---|
| Tayanch vektorlar | **3 / 80** | Tekislikni belgilagan munchoqlar (chegara 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA oʻqlari 2 ta | **0.989** | Ikki oʻq qoldirgan ulush (0.842 + 0.147) | `pca.keep2` 0.989 |
| Daraja 12 xatosi | **0.565** | AbaBotning 12-darajasi → Haruning 3-darajasi 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Boshqa natijalar: yadro pol toʻgʻri chizigʻi 0.683 → koʻtargandan keyin 1.000 · KNN yangi munchoq k=1 0.875 → k=15 0.950 · K-means boshlangʻich nuqtani 3 marta siljitdi, tasodifiy boshlanishning 20 tasidan 18 tasi bir xil javob berdi (qolgan 2 tasi 4.48 baravar yomon) · nuqta 120 ta boʻlsa, 12-daraja xatosi 0.100.

Barcha maʼlumotlar AbaBot omboridagi hisob donalaridan yasalgan **namunaviy maʼlumot** (urugʻ 6).

## Qismlar (40 replika: Haru 21 · AbaBot 19)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komiksda vaziyat | Komiks 4 kadr → koordinata toʻri oʻsadi (Genspark piksel-art) |
| 1 | Kirish: hisobni koʻrib klassik | 3D hisob, beshta qatorda usul nomlari va natijalar |
| 2 | Eng keng yoʻl: SVM | 3D taxta va boʻshliq taxtasi, tayanch 3 dona |
| 3 | Halqani koʻtarsak: yadro | 3D polda halqa → kosa shakli → tekis taxta |
| 4 | Qoʻshnilar ovozi: KNN | 3D qoʻshnilar sharsimon hududi + k–aniqlik egri chizigʻi |
| 5 | Guruh markazi: K-means | 3D markaz koʻchishi + tasodifiy boshlanish 20 marta |
| 6 | Katta oqimni qoldirish: PCA | 3D nuqtalar bulutı → PC tekisligi → polda soya |
| 7 | Juda sodda va juda sezgir | Egri chiziq moslash → U shaklidagi xato → 3D maʼlumot hajmi × daraja relyefi |
| 8 | Vaqt chizigʻi hisobi: manba va tarix | 3D yil ustunlari |
| 9 | Kod va natija | Natijalar jadvali |
| 10 | Xulosa va narx | 3D hisobga qaytish |

## Papka

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Qayta yaratish (repozitoriya yuqori papkasida, yonida `fruitfly-lab-expressions` boʻlishi kerak):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Manba

- Asl gʻoya: SVM·KNN·K-means·PCA·siljish–dispersiya infografika kartalari beshta (MindFrame Labs, 08~12/60). Asl rasm, raqam va logotiplar ishlatilmagan; maʼlumot yangidan yasalib qayta hisoblangan.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Rasmlar: belgilar toʻplami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# Лаборатория Хару EP.06: Классическое машинное обучение Ботокомпа

> 3D-лаборатория ассистента Хару · EP.06 · стол на 2 этаже (4, 0, 10)
> Разбиваем, группируем, сжимаем и измеряем — глядя на счёты Ботокомпа, Хару вспоминает «классику», и вместе с Ботокомпом пять рядов косточек проигрывают пять классических методов машинного обучения.

Страница: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html

## Язык

Эту серию можно смотреть на корейском языке (оригинал) и ещё на шести языках.

- Как выбрать: в меню вверху выберите язык в поле 🌐 или нажмите баннер 🌐 справа внизу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, открывается версия на этом языке. Если адрес уже ведёт на перевод, открывается он.
- Чтобы открыть сразу на нужном языке, допишите к адресу что-то вроде `?lang=en`.
- Файлы переводов называются `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые числа

| Ключевые числа | Значение | Смысл | Исходное значение в воспроизведении кода |
|---|---|---|---|
| Опорные векторы | **3 / 80** | Бусины, определившие пластину (зазор 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| Оси PCA | **0.989** | Доля, оставшаяся после двух осей (0.842 + 0.147) | `pca.keep2` 0.989 |
| Ошибка степени 12 | **0.565** | Степень 12 у АбаБота → степень 3 у Хару даёт 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Остальные результаты: ядро — прямая на полу 0.683 → после подъёма 1.000 · KNN на незнакомых бусинах k=1 0.875 → k=15 0.950 · K-means — старт сдвинут 3 раза, одинаковый ответ в 18 из 20 случайных стартов (остальные 2 — в 4.48 раза хуже) · при 120 точках ошибка степени 12 — 0.100.

Все данные — **примерные**, созданы из косточек складa Ботокомпа (seed 6).

## Части (40 реплик: Хару 21 · Ботокомп 19)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Комикс из 4 кадров → растёт координатная сетка (пиксельный арт Genspark) |
| 1 | Вступление: счёты — значит, классика | 3D-счёты: на пяти рядах названия методов и результаты |
| 2 | Самая широкая дорога: SVM | 3D-перегородка и зазор, 3 опорных косточки |
| 3 | Поднимаем кольцо: ядро | 3D-кольцо на полу → чаша → плоская перегородка |
| 4 | Голосование соседей: KNN | 3D-облако соседей + кривая точности по k |
| 5 | Центр группы: K-means | 3D-перенос центров + 20 случайных стартов |
| 6 | Оставить главный поток: PCA | 3D-облако точек → плоскость PC → тень на полу |
| 7 | Слишком просто или слишком чутко | Кривая через точки → U-образная ошибка → 3D-рельеф: размер данных × степень |
| 8 | Счёты истории: источники и даты | 3D-столбики лет |
| 9 | Код и результаты | Таблица результатов |
| 10 | Итог и цена | Возвращаемся к 3D-счётам |

## Папка

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Пересборка (из корневой папки репозитория; рядом нужна папка `fruitfly-lab-expressions`):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Источник

- Исходная идея: пять инфографических карточек про SVM, KNN, K-means, PCA и смещение–дисперсию (MindFrame Labs, 08–12/60). Оригинальные рисунки, цифры и логотипы не использованы: данные созданы заново и пересчитаны.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Рисунки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm của Haru EP.06: Học máy cổ điển của AbaBot

> Phòng thí nghiệm 3 chiều của trợ lý Haru · EP.06 · Bàn thí nghiệm tầng 2 (4, 0, 10)
> Chia, gom nhóm, rút gọn và đo lường — Haru nhìn bàn tính của AbaBot và nhớ đến "cổ điển", rồi cùng AbaBot gảy năm hàng hạt để xem năm phương pháp học máy cổ điển.

Trang: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html

## Ngôn ngữ

Bộ này có bản tiếng Hàn gốc và 6 bản ngoại ngữ.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được trình duyệt ghi nhớ.
- Tự chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Con số chính

| Con số chính | Giá trị | Ý nghĩa | Giá trị gốc khi chạy lại mã |
|---|---|---|---|
| Vector hỗ trợ | **3 / 80** | Hạt quyết định tấm chắn (lề 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| Hai trục PCA | **0.989** | Phần hai trục giữ lại (0.842 + 0.147) | `pca.keep2` 0.989 |
| Sai số bậc 12 | **0.565** | Bậc 12 của AbaBot → bậc 3 của Haru là 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Kết quả khác: đường thẳng sàn của kernel 0.683 → 1.000 sau khi nâng · KNN hạt chưa thấy k=1 0.875 → k=15 0.950 · K-means dời 3 lần, 20 lần khởi đầu ngẫu nhiên thì 18 lần cùng đáp án (2 lần còn lại tệ hơn 4.48 lần) · với 120 điểm, sai số bậc 12 là 0.100.

Mọi dữ liệu đều là **dữ liệu ví dụ** làm từ hạt bàn tính trong kho của AbaBot (hạt giống 6).

## Phần (40 lời thoại: Haru 21 · AbaBot 19)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống trong truyện tranh | Bốn khung truyện tranh → lưới tọa độ lớn dần (pixel art Genspark) |
| 1 | Mở đầu: nhìn bàn tính, nhớ đến cổ điển | Bàn tính 3D, năm hàng có tên phương pháp và kết quả |
| 2 | Con đường rộng nhất: SVM | Mặt phẳng 3D và tấm chắn lề, 3 hạt support |
| 3 | Nâng vòng lên: kernel | Vòng sàn 3D → hình bát → tấm phẳng ngang |
| 4 | Phiếu bầu của láng giềng: KNN | Quả cầu láng giềng 3D + đường cong độ chính xác theo k |
| 5 | Tâm của nhóm: K-means | Tâm 3D di chuyển + 20 lần khởi đầu ngẫu nhiên |
| 6 | Chỉ giữ dòng chính: PCA | Đám mây điểm 3D → mặt phẳng PC → bóng trên sàn |
| 7 | Quá đơn giản vs quá nhạy | Khớp đường cong → sai số hình chữ U → địa hình cỡ dữ liệu × bậc 3D |
| 8 | Bàn tính niên biểu: nguồn và lịch sử | Cột năm 3D |
| 9 | Mã và kết quả | Bảng kết quả |
| 10 | Tổng kết và cái giá phải trả | Quay lại bàn tính 3D |

## Thư mục

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Làm lại (thư mục gốc của kho, cần `fruitfly-lab-expressions` ở cạnh):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Nguồn

- Ý tưởng gốc: năm thẻ infographic về SVM·KNN·K-means·PCA·độ lệch–phương sai (MindFrame Labs, 08~12/60). Không dùng hình, số hay logo gốc; dữ liệu được làm mới và tính lại.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Phòng thí nghiệm của Haru EP.06: Học máy cổ điển của AbaBot

> Phòng thí nghiệm 3 chiều của trợ lý Haru · EP.06 · Bàn thí nghiệm tầng 2 (4, 0, 10)
> Chia, gom nhóm, rút gọn và đo lường — Haru nhìn bàn tính của AbaBot và nhớ đến "cổ điển", rồi cùng AbaBot gảy năm hàng hạt để xem năm phương pháp học máy cổ điển.

Trang: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html

## Ngôn ngữ

Bộ này có bản tiếng Hàn gốc và 6 bản ngoại ngữ.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được trình duyệt ghi nhớ.
- Tự chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Con số chính

| Con số chính | Giá trị | Ý nghĩa | Giá trị gốc khi chạy lại mã |
|---|---|---|---|
| Vector hỗ trợ | **3 / 80** | Hạt quyết định tấm chắn (lề 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| Hai trục PCA | **0.989** | Phần hai trục giữ lại (0.842 + 0.147) | `pca.keep2` 0.989 |
| Sai số bậc 12 | **0.565** | Bậc 12 của AbaBot → bậc 3 của Haru là 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Kết quả khác: đường thẳng sàn của kernel 0.683 → 1.000 sau khi nâng · KNN hạt chưa thấy k=1 0.875 → k=15 0.950 · K-means dời 3 lần, 20 lần khởi đầu ngẫu nhiên thì 18 lần cùng đáp án (2 lần còn lại tệ hơn 4.48 lần) · với 120 điểm, sai số bậc 12 là 0.100.

Mọi dữ liệu đều là **dữ liệu ví dụ** làm từ hạt bàn tính trong kho của AbaBot (hạt giống 6).

## Phần (40 lời thoại: Haru 21 · AbaBot 19)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống trong truyện tranh | Bốn khung truyện tranh → lưới tọa độ lớn dần (pixel art Genspark) |
| 1 | Mở đầu: nhìn bàn tính, nhớ đến cổ điển | Bàn tính 3D, năm hàng có tên phương pháp và kết quả |
| 2 | Con đường rộng nhất: SVM | Mặt phẳng 3D và tấm chắn lề, 3 hạt support |
| 3 | Nâng vòng lên: kernel | Vòng sàn 3D → hình bát → tấm phẳng ngang |
| 4 | Phiếu bầu của láng giềng: KNN | Quả cầu láng giềng 3D + đường cong độ chính xác theo k |
| 5 | Tâm của nhóm: K-means | Tâm 3D di chuyển + 20 lần khởi đầu ngẫu nhiên |
| 6 | Chỉ giữ dòng chính: PCA | Đám mây điểm 3D → mặt phẳng PC → bóng trên sàn |
| 7 | Quá đơn giản vs quá nhạy | Khớp đường cong → sai số hình chữ U → địa hình cỡ dữ liệu × bậc 3D |
| 8 | Bàn tính niên biểu: nguồn và lịch sử | Cột năm 3D |
| 9 | Mã và kết quả | Bảng kết quả |
| 10 | Tổng kết và cái giá phải trả | Quay lại bàn tính 3D |

## Thư mục

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Làm lại (thư mục gốc của kho, cần `fruitfly-lab-expressions` ở cạnh):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Nguồn

- Ý tưởng gốc: năm thẻ infographic về SVM·KNN·K-means·PCA·độ lệch–phương sai (MindFrame Labs, 08~12/60). Không dùng hình, số hay logo gốc; dữ liệu được làm mới và tính lại.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="en"></a>

# Haru's Lab EP.06: AbaBot's Classical Machine Learning

> Assistant Haru's 3D Lab · EP.06 · 2F experiment table (4, 0, 10)
> Divide, Group, Reduce, Measure — seeing AbaBot's abacus, Haru thinks of "classical," and with AbaBot flicks five classical machine learning methods on five rows of abacus beads.

Page: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html

## Language

This series is available in the Korean original and six foreign-language editions.

- How to choose: use the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on your first visit to the Korean page, if your browser language is supported, it switches to that language edition. Opening a translated address opens it as is.
- Append something like `?lang=en` to the address to open that language directly.
- Language edition files are named `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Key numbers

| Key numbers | Value | Meaning | Original value in reproduction code |
|---|---|---|---|
| Support vectors | **3 / 80** | Beads setting the board (margin 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA axes 2 | **0.989** | Share kept by the two axes (0.842 + 0.147) | `pca.keep2` 0.989 |
| Degree 12 error | **0.565** | AbaBot's degree 12 → Haru's degree 3 is 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Other results: kernel floor line 0.683 → 1.000 after lifting · KNN unseen beads k=1 0.875 → k=15 0.950 · K-means three moves from the start, 18 of 20 random starts gave the same answer (the other 2 were 4.48× worse) · with 120 points, degree 12 error 0.100.

All data is **sample data** made from abacus beads in AbaBot's warehouse (seed 6).

## Parts (40 lines: Haru 21 · AbaBot 19)

| # | Part | Scene |
|---|---|---|
| 0 | Situation in comics | Four comic panels → coordinate grid grows (Genspark pixel art) |
| 1 | Intro: the abacus brings up the classics | 3D abacus, five rows with method names and results |
| 2 | The widest road: SVM | 3D board and margin board, 3 support beads |
| 3 | Lift the ring: the kernel | 3D floor ring → bowl shape → flat board |
| 4 | Neighbors vote: KNN | 3D neighborhood sphere + k–accuracy curve |
| 5 | The group's center: K-means | 3D center movement + 20 random starts |
| 6 | Keep only the big picture: PCA | 3D point cloud → PC plane → floor shadow |
| 7 | Too simple vs. too sensitive | Curve fitting → U-shaped error → 3D data size × degree landscape |
| 8 | Timeline abacus: sources and history | 3D year bars |
| 9 | Code and results | Results table |
| 10 | Summary and costs | Back to the 3D abacus |

## Folder

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Rebuild (the top folder of the repo; `fruitfly-lab-expressions` must be next to it):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Sources

- Original idea: five infographic cards for SVM, KNN, K-means, PCA, and bias–variance (MindFrame Labs, 08~12/60). No original images, numbers, or logos were used; the data was newly generated and recalculated.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Art: character pack [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="zh"></a>

# 哈鲁的实验室 EP.06：算盘宝的经典机器学习

> 助手哈鲁的三维实验室 · EP.06 · 二层实验台 (4, 0, 10)
> 分、聚、降、测 — 哈鲁看到算盘宝的算盘，想起了“经典”，与算盘宝一起拨动五列算盘珠，体验经典机器学习的五种方法。

页面：https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html

## 语言

本系列有韩文原版和 6 种外语版本可供阅读。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次访问韩文页面时，若浏览器语言为受支持语言，会切换到该语言版本。通过译文地址访问时则直接打开。
- 在地址末尾加上 `?lang=en` 之类即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 核心数字

| 核心数字 | 数值 | 含义 | 复现代码原始值 |
|---|---|---|---|
| 支持向量 | **3 / 80** | 决定隔板的珠子（间隔 2.673） | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA 轴 2 个 | **0.989** | 两个轴保留的部分（0.842 + 0.147） | `pca.keep2` 0.989 |
| 12 次项误差 | **0.565** | 算盘宝的 12 次项 → 哈鲁的 3 次项为 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

其他结果：核地面直线 0.683 → 抬起后 1.000 · KNN 未见过的珠子 k=1 0.875 → k=15 0.950 · K-means 移动 3 次，随机起始 20 次中 18 次相同（其余 2 次差 4.48 倍）· 点有 120 个时 12 次项误差 0.100。

所有数据都是用算盘宝仓库的算盘珠制作的**示例数据**（种子 6）。

## 章节（台词 40 句：哈鲁 21 · 算盘宝 19）

| # | 章节 | 场景 |
|---|---|---|
| 0 | 漫画中的情境 | 漫画四幅 → 坐标网格生长（Genspark 像素风） |
| 1 | 开场：看着算盘，想到经典 | 三维算盘，五列对应方法名与结果 |
| 2 | 最宽的路：SVM | 三维隔板与间隔板，支持向量 3 颗 |
| 3 | 抬起圆环时：核 | 三维地面圆环 → 碗状 → 水平板 |
| 4 | 邻居的投票：KNN | 三维邻居范围 + k–正确率曲线 |
| 5 | 群体的中心：K-means | 三维中心移动 + 随机起始 20 次 |
| 6 | 只保留大的走向：PCA | 三维点云 → PC 平面 → 地面影子 |
| 7 | 过于简单 vs 过于敏感 | 拟合曲线 → U 形误差 → 三维数据量 × 次数地形 |
| 8 | 年表算盘：来源与历史 | 三维年份柱状图 |
| 9 | 代码与结果 | 结果表 |
| 10 | 总结与代价 | 回到三维算盘 |

## 文件夹

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

重新生成（仓库顶层文件夹，旁边需要 `fruitfly-lab-expressions`）：

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## 出处

- 原创构思：SVM、KNN、K-means、PCA、偏置–方差信息图卡片五张（MindFrame Labs，08~12/60）。未使用原图、数字或标志，而是重新生成数据并重新计算。
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- 画面：角色包 [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ja"></a>

# ハルの実験室 EP.06：アバボットの古典機械学習

> 助手ハルの3次元実験室 · EP.06 · 2階の実験台 (4, 0, 10)
> 分けて、まとめて、減らして、測る — ハルがアバボットのそろばんを見て「古典」を思い出し、アバボットとそろばん玉5本で古典機械学習の5つの方法を弾いてみます。

ページ: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方: 画面最上部のメニューにある 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語ページに初めて入ったとき、ブラウザの言語が対応言語なら、その言語版へ移動します。翻訳版のアドレスで開いた場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 主要な数字

| 主要な数字 | 値 | 意味 | 再現コードの元の値 |
|---|---|---|---|
| サポートベクター | **3 / 80** | 板を決めた玉（余白 2.673） | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA の軸2つ | **0.989** | 軸2つが残した分（0.842 + 0.147） | `pca.keep2` 0.989 |
| 次数12 の誤差 | **0.565** | アバボットの次数12 → ハルの次数3 は 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

その他の結果: カーネルの底の直線 0.683 → 持ち上げると 1.000 · KNN 初めて見る玉 k=1 0.875 → k=15 0.950 · K-means 出発点3回の移動、ランダムな出発点20回のうち18回が同じ答え（残り2回は 4.48 倍悪い）· 点が120個あれば次数12 の誤差 0.100。

すべてのデータはアバボットの倉庫のそろばん玉で作った**例データ**です（シード 6）。

## パート（せりふ40個: ハル 21 · アバボット 19）

| # | パート | 場面 |
|---|---|---|
| 0 | マンガで見る状況 | マンガ4コマ → 座標格子が伸びる（Genspark ドット絵） |
| 1 | 導入：そろばんを見て古典 | 3次元そろばン、5本の軸に方法名と結果 |
| 2 | 最も広い道: SVM | 3次元の板・余白の板、サポート 3個 |
| 3 | 輪を持ち上げると: カーネル | 3次元の底の輪 → お椀の形 → 水平な板 |
| 4 | 隣人の投票: KNN | 3次元の隣人の球 + k–正解率の曲線 |
| 5 | 群れの中心: K-means | 3次元の中心の移動 + ランダムな出発点20回 |
| 6 | 大きな流れだけ残す: PCA | 3次元の点群 → PC の平面 → 底の影 |
| 7 | 単純すぎ vs 敏感すぎ | 曲線を合わせる → U字の誤差 → 3次元のデータ量 × 次数の地形 |
| 8 | 年表そろばん: 出典と歴史 | 3次元の年の棒グラフ |
| 9 | コードと結果 | 結果の表 |
| 10 | まとめと代償 | 3次元そろばんに戻る |

## フォルダ

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

作り直す（リポジトリの一番上のフォルダで、横に `fruitfly-lab-expressions` が必要）:

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## 出典

- 原作の着想：SVM·KNN·K-means·PCA·バイアス–バリアンスのインフォグラフィックカード5枚（MindFrame Labs, 08〜12/60）。原画の図・数値・ロゴは使わず、データを新しく作って計算し直しました。
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- 絵: キャラクターパック [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="uz"></a>

# Haru laboratoriyasi EP.06: AbaBot klassik mashinaviy oʻrganishi

> Yordamchi Haruning 3D laboratoriyasi · EP.06 · 2-qavat stoli (4, 0, 10)
> Boʻl, guruhla, qisqartir, oʻlcha — Haru AbaBotning hisobini koʻrib «klassik»ni eslaydi va AbaBot bilan hisob donalarining beshta qatorida klassik mashinaviy oʻrganishning beshta usulini sinab koʻradi.

Sahifa: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html

## Til

Bu seriya koreys asl nusxasi va 6 ta chet el tilidagi versiyada koʻrilishi mumkin.

- Tanlash: sahifa yuqorisidagi menyudagi 🌐 til tanlovi yoki pastki oʻngdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda saqlanadi.
- Avtomatik oʻtish: koreys sahifasiga birinchi kirganingizda brauzer tili qoʻllab-quvvatlanadigan boʻlsa oʻsha tildagi versiyaga oʻtiladi. Tarjima manzili orqali kirilsa, oʻsha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshib, shu tilda darhol ochish mumkin.
- Til versiya fayli `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy raqamlar

| Asosiy raqamlar | Qiymat | Maʼnosi | Qayta ishlab chiqarish kodidagi asl qiymat |
|---|---|---|---|
| Tayanch vektorlar | **3 / 80** | Tekislikni belgilagan munchoqlar (chegara 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| PCA oʻqlari 2 ta | **0.989** | Ikki oʻq qoldirgan ulush (0.842 + 0.147) | `pca.keep2` 0.989 |
| Daraja 12 xatosi | **0.565** | AbaBotning 12-darajasi → Haruning 3-darajasi 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Boshqa natijalar: yadro pol toʻgʻri chizigʻi 0.683 → koʻtargandan keyin 1.000 · KNN yangi munchoq k=1 0.875 → k=15 0.950 · K-means boshlangʻich nuqtani 3 marta siljitdi, tasodifiy boshlanishning 20 tasidan 18 tasi bir xil javob berdi (qolgan 2 tasi 4.48 baravar yomon) · nuqta 120 ta boʻlsa, 12-daraja xatosi 0.100.

Barcha maʼlumotlar AbaBot omboridagi hisob donalaridan yasalgan **namunaviy maʼlumot** (urugʻ 6).

## Qismlar (40 replika: Haru 21 · AbaBot 19)

| # | Qism | Sahna |
|---|---|---|
| 0 | Komiksda vaziyat | Komiks 4 kadr → koordinata toʻri oʻsadi (Genspark piksel-art) |
| 1 | Kirish: hisobni koʻrib klassik | 3D hisob, beshta qatorda usul nomlari va natijalar |
| 2 | Eng keng yoʻl: SVM | 3D taxta va boʻshliq taxtasi, tayanch 3 dona |
| 3 | Halqani koʻtarsak: yadro | 3D polda halqa → kosa shakli → tekis taxta |
| 4 | Qoʻshnilar ovozi: KNN | 3D qoʻshnilar sharsimon hududi + k–aniqlik egri chizigʻi |
| 5 | Guruh markazi: K-means | 3D markaz koʻchishi + tasodifiy boshlanish 20 marta |
| 6 | Katta oqimni qoldirish: PCA | 3D nuqtalar bulutı → PC tekisligi → polda soya |
| 7 | Juda sodda va juda sezgir | Egri chiziq moslash → U shaklidagi xato → 3D maʼlumot hajmi × daraja relyefi |
| 8 | Vaqt chizigʻi hisobi: manba va tarix | 3D yil ustunlari |
| 9 | Kod va natija | Natijalar jadvali |
| 10 | Xulosa va narx | 3D hisobga qaytish |

## Papka

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Qayta yaratish (repozitoriya yuqori papkasida, yonida `fruitfly-lab-expressions` boʻlishi kerak):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Manba

- Asl gʻoya: SVM·KNN·K-means·PCA·siljish–dispersiya infografika kartalari beshta (MindFrame Labs, 08~12/60). Asl rasm, raqam va logotiplar ishlatilmagan; maʼlumot yangidan yasalib qayta hisoblangan.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Rasmlar: belgilar toʻplami [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="ru"></a>

# Лаборатория Хару EP.06: Классическое машинное обучение Ботокомпа

> 3D-лаборатория ассистента Хару · EP.06 · стол на 2 этаже (4, 0, 10)
> Разбиваем, группируем, сжимаем и измеряем — глядя на счёты Ботокомпа, Хару вспоминает «классику», и вместе с Ботокомпом пять рядов косточек проигрывают пять классических методов машинного обучения.

Страница: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html

## Язык

Эту серию можно смотреть на корейском языке (оригинал) и ещё на шести языках.

- Как выбрать: в меню вверху выберите язык в поле 🌐 или нажмите баннер 🌐 справа внизу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, открывается версия на этом языке. Если адрес уже ведёт на перевод, открывается он.
- Чтобы открыть сразу на нужном языке, допишите к адресу что-то вроде `?lang=en`.
- Файлы переводов называются `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Ключевые числа

| Ключевые числа | Значение | Смысл | Исходное значение в воспроизведении кода |
|---|---|---|---|
| Опорные векторы | **3 / 80** | Бусины, определившие пластину (зазор 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| Оси PCA | **0.989** | Доля, оставшаяся после двух осей (0.842 + 0.147) | `pca.keep2` 0.989 |
| Ошибка степени 12 | **0.565** | Степень 12 у АбаБота → степень 3 у Хару даёт 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Остальные результаты: ядро — прямая на полу 0.683 → после подъёма 1.000 · KNN на незнакомых бусинах k=1 0.875 → k=15 0.950 · K-means — старт сдвинут 3 раза, одинаковый ответ в 18 из 20 случайных стартов (остальные 2 — в 4.48 раза хуже) · при 120 точках ошибка степени 12 — 0.100.

Все данные — **примерные**, созданы из косточек складa Ботокомпа (seed 6).

## Части (40 реплик: Хару 21 · Ботокомп 19)

| # | Часть | Сцена |
|---|---|---|
| 0 | Ситуация в комиксе | Комикс из 4 кадров → растёт координатная сетка (пиксельный арт Genspark) |
| 1 | Вступление: счёты — значит, классика | 3D-счёты: на пяти рядах названия методов и результаты |
| 2 | Самая широкая дорога: SVM | 3D-перегородка и зазор, 3 опорных косточки |
| 3 | Поднимаем кольцо: ядро | 3D-кольцо на полу → чаша → плоская перегородка |
| 4 | Голосование соседей: KNN | 3D-облако соседей + кривая точности по k |
| 5 | Центр группы: K-means | 3D-перенос центров + 20 случайных стартов |
| 6 | Оставить главный поток: PCA | 3D-облако точек → плоскость PC → тень на полу |
| 7 | Слишком просто или слишком чутко | Кривая через точки → U-образная ошибка → 3D-рельеф: размер данных × степень |
| 8 | Счёты истории: источники и даты | 3D-столбики лет |
| 9 | Код и результаты | Таблица результатов |
| 10 | Итог и цена | Возвращаемся к 3D-счётам |

## Папка

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Пересборка (из корневой папки репозитория; рядом нужна папка `fruitfly-lab-expressions`):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Источник

- Исходная идея: пять инфографических карточек про SVM, KNN, K-means, PCA и смещение–дисперсию (MindFrame Labs, 08–12/60). Оригинальные рисунки, цифры и логотипы не использованы: данные созданы заново и пересчитаны.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Рисунки: набор персонажей [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0

---

<a id="vi"></a>

# Phòng thí nghiệm của Haru EP.06: Học máy cổ điển của AbaBot

> Phòng thí nghiệm 3 chiều của trợ lý Haru · EP.06 · Bàn thí nghiệm tầng 2 (4, 0, 10)
> Chia, gom nhóm, rút gọn và đo lường — Haru nhìn bàn tính của AbaBot và nhớ đến "cổ điển", rồi cùng AbaBot gảy năm hàng hạt để xem năm phương pháp học máy cổ điển.

Trang: https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html

## Ngôn ngữ

Bộ này có bản tiếng Hàn gốc và 6 bản ngoại ngữ.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được trình duyệt ghi nhớ.
- Tự chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/haru_3d_classic_learning_model_02_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Con số chính

| Con số chính | Giá trị | Ý nghĩa | Giá trị gốc khi chạy lại mã |
|---|---|---|---|
| Vector hỗ trợ | **3 / 80** | Hạt quyết định tấm chắn (lề 2.673) | `svm.n_support` 3 · `svm.margin` 2.673 |
| Hai trục PCA | **0.989** | Phần hai trục giữ lại (0.842 + 0.147) | `pca.keep2` 0.989 |
| Sai số bậc 12 | **0.565** | Bậc 12 của AbaBot → bậc 3 của Haru là 0.117 | `bias_variance.total[11]` 0.565 · `[2]` 0.117 |

Kết quả khác: đường thẳng sàn của kernel 0.683 → 1.000 sau khi nâng · KNN hạt chưa thấy k=1 0.875 → k=15 0.950 · K-means dời 3 lần, 20 lần khởi đầu ngẫu nhiên thì 18 lần cùng đáp án (2 lần còn lại tệ hơn 4.48 lần) · với 120 điểm, sai số bậc 12 là 0.100.

Mọi dữ liệu đều là **dữ liệu ví dụ** làm từ hạt bàn tính trong kho của AbaBot (hạt giống 6).

## Phần (40 lời thoại: Haru 21 · AbaBot 19)

| # | Phần | Cảnh |
|---|---|---|
| 0 | Tình huống trong truyện tranh | Bốn khung truyện tranh → lưới tọa độ lớn dần (pixel art Genspark) |
| 1 | Mở đầu: nhìn bàn tính, nhớ đến cổ điển | Bàn tính 3D, năm hàng có tên phương pháp và kết quả |
| 2 | Con đường rộng nhất: SVM | Mặt phẳng 3D và tấm chắn lề, 3 hạt support |
| 3 | Nâng vòng lên: kernel | Vòng sàn 3D → hình bát → tấm phẳng ngang |
| 4 | Phiếu bầu của láng giềng: KNN | Quả cầu láng giềng 3D + đường cong độ chính xác theo k |
| 5 | Tâm của nhóm: K-means | Tâm 3D di chuyển + 20 lần khởi đầu ngẫu nhiên |
| 6 | Chỉ giữ dòng chính: PCA | Đám mây điểm 3D → mặt phẳng PC → bóng trên sàn |
| 7 | Quá đơn giản vs quá nhạy | Khớp đường cong → sai số hình chữ U → địa hình cỡ dữ liệu × bậc 3D |
| 8 | Bàn tính niên biểu: nguồn và lịch sử | Cột năm 3D |
| 9 | Mã và kết quả | Bảng kết quả |
| 10 | Tổng kết và cái giá phải trả | Quay lại bàn tính 3D |

## Thư mục

```
index.html              완성 페이지 (한 파일)
data/classic_run.json   실험 기록 (tools/experiment.py, 시드 6)
data/haru_lines.json    대사 · 화자 / haru_exp.json 표정 / comic.json 만화 4장
data/sprites.json       하루 7장 · 주판봇 10장 표정 (캐릭터 팩, WebP)
images/cover.webp       표지 (Genspark 16비트 픽셀아트, 원본 images/src/)
images/comic/           만화 4장 (Genspark) c01_abacus · c02_classic · c03_five_rods · c04_grid (.webp)
tools/                  experiment.py · sprites.py · write_lines.py · build_page.py · page_template.html · scenes_main.js · helpers3d.js · comic.js · end.js
```

Làm lại (thư mục gốc của kho, cần `fruitfly-lab-expressions` ở cạnh):

```
python3 tools/experiment.py && python3 tools/sprites.py && python3 tools/write_lines.py && python3 tools/build_page.py
```

## Nguồn

- Ý tưởng gốc: năm thẻ infographic về SVM·KNN·K-means·PCA·độ lệch–phương sai (MindFrame Labs, 08~12/60). Không dùng hình, số hay logo gốc; dữ liệu được làm mới và tính lại.
- K. Pearson (1901). On lines and planes of closest fit to systems of points in space. *Philosophical Magazine*.
- E. Fix & J. L. Hodges (1951). Discriminatory analysis, nonparametric discrimination. USAF School of Aviation Medicine.
- J. MacQueen (1967). Some methods for classification and analysis of multivariate observations. *Berkeley Symposium*.
- S. Geman, E. Bienenstock & R. Doursat (1992). Neural networks and the bias/variance dilemma. *Neural Computation*.
- C. Cortes & V. Vapnik (1995). Support-vector networks. *Machine Learning*.
- Hình: bộ nhân vật [fruitfly-lab-expressions](https://adminmrobo.github.io/fruitfly-lab-expressions/) · [AHNBOAT LAB](https://www.ahnboat.xyz/)

Reon Ahn's Page © 2022 Reon Ahn · CC BY-NC 4.0
