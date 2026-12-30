# `sp_hw/s1` · 第 1–2 章课后建议习题核心补完

- **回看卡覆盖**（指向现有 25 集成片）：`1.2 Q8/Q10`（`sp1/s2,s3`）、`1.3 Q11/Q13`（`sp1/s4`, `sp6/s4`）、`1.5 Q3/5/6/15/29`（`sp2/s3,s4`, `sp7/s1`）、`Ch2 Test B Q2`（`ch02/s2_xb`）。
- **本段重点精讲**：
  1. `Ch1 Test B Q5(a),(b)`：左乘行变换 $EA=B$ 与右乘列变换 $AF=C$；
  2. `2.1 Q3(g)` 多零 4 阶行列式展开、`2.2 Q4` 含参奇异条件（$c=5,-3$）与 `2.2 Q2(b)` 辨析（$\det B_1+\det B_2=20$ vs $\det(B_1+B_2)=40$）；
  3. `2.3 Q9`：已知 $4\times 4$ 伴随矩阵 $\operatorname{adj} A$ 反求 $\det A=2$ 与原矩阵 $A$（附奇偶阶开方符号区别）；
  4. `Ch2 Test B Q3`：4 阶帕斯卡矩阵 $LU$ 分解（$U=L^T$）与 $\det A=1$。
- **校验命令**：
  - `E:\AI\ComfyUI-aki-v3.2\python\python.exe pipeline/mathcheck.py sp_hw/s1`
  - `E:\AI\TTS\GPT-SoVITS-v2pro-20261006nvidia50x0\runtime\python.exe pipeline/g2p_lint.py sp_hw/s1`
  - `node pipeline/tex_build.mjs sp_hw/s1`
  - `node pipeline/test/dryrun.mjs sp_hw/s1`
