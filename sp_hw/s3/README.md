# `sp_hw/s3` · 第 6 章（上）特征值与对角化

- **回看卡覆盖**：`6.3 Q1(e)` 原矩阵对角化指向 `sf4/s2`（`04:52`，`2015A Q10`）；亏损矩阵理论衔接 `ep6`、`sf4/s5` 与 `ep9`。
- **本段重点精讲**：
  1. `6.1 Q1(i),(j)`：相异实特征值 $0, 1, 2$ vs 三重根 $\lambda = -1$ 的亏损矩阵（代数重数 3、几何重数 1，可逆但不可对角化）；
  2. `6.3 Q1(e), 2(e), 3(e)`：分块下三角阵对角化、$D^6 = 64I_3 + \operatorname{diag}(-63,0,0)$ 拆项求 $A_e^6$，以及非奇异求逆 $A_e^{-1} = XD^{-1}X^{-1}$；
  3. `6.3 Q1(f), 2(f)` 与 `Q3` 非奇异限定辨析：秩 1 外积 $uv^T$ 对角化、$A_f^6 = 32A_f$，客观注明 `1(f)` 奇异无逆；
  4. 概念辨析：“可对角化”与“可逆”互不蕴含（对照 `6.1 Q1(j)` 与 `6.3 Q1(f)`）。
- **校验命令**：
  - `E:\AI\ComfyUI-aki-v3.2\python\python.exe pipeline/mathcheck.py sp_hw/s3`
  - `E:\AI\TTS\GPT-SoVITS-v2pro-20261006nvidia50x0\runtime\python.exe pipeline/g2p_lint.py sp_hw/s3`
  - `node pipeline/tex_build.mjs sp_hw/s3`
  - `node pipeline/test/dryrun.mjs sp_hw/s3`
