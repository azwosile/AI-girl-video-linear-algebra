# `sp_hw/s2` · 第 3–5 章课后建议习题核心补完

- **回看卡与勘误说明**：
  - `3.2 Q19(b),(c)`（9e）= `3.2 Q20(b),(c)`（10e）版本题号错位辨析，其中 9e 19(c) / 3.3 Q8(c) 回看 `sp4/s5`（`13:00`）；
  - `3.6 Q15` 原书数据自洽解（对比 `sp6/s6` 讲过的 2017–18 期中 Q8 负号印错）；
  - `4.3 Q2/Q4`、`Ch4 Test B Q9`、`5.3 Q5` 回看 `sf1/s4`、`sp7/s3`、`ch04/s4_xb`、`sf3/s2`。
- **本段重点精讲**：
  1. `3.2 Q13`：双右端增广矩阵 $[x_1, x_2 \mid x \mid y]$ 一次消元同步判张成；
  2. `3.5 Q7`：已知过渡矩阵反求起点基 $W = VS$（对比 Q8 的 $U = VS^{-1}$）；
  3. `4.2 Q7/Q8` 同基算子矩阵与三步求 $L(x)$，及 `4.2 Q18(b)` 异维两基 $E\to F$ 矩阵 $A = F^{-1}[L(u_1),L(u_2),L(u_3)]$；
  4. `5.2 Q1(d)` 4×4 矩阵四个基本子空间与 `5.3 Q1(c)` 三元正规方程；
  5. `5.6 Q1(a)/Q2, Q3, Q8`：$\mathbb{R}^2/\mathbb{R}^3/\mathbb{R}^4$ 施密特正交化与 $QR$ 分解。
- **校验命令**：
  - `E:\AI\ComfyUI-aki-v3.2\python\python.exe pipeline/mathcheck.py sp_hw/s2`
  - `E:\AI\TTS\GPT-SoVITS-v2pro-20261006nvidia50x0\runtime\python.exe pipeline/g2p_lint.py sp_hw/s2`
  - `node pipeline/tex_build.mjs sp_hw/s2`
  - `node pipeline/test/dryrun.mjs sp_hw/s2`
