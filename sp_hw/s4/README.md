# `sp_hw/s4` · 第 6 章（下）二次型作图、正定分解与全套收官

- **本段重点精讲**：
  1. `6.6 Q3(a)`：$x^2 + xy + y^2 - 6 = 0$ 经纯旋转 $\theta = 45^\circ$（$\det Q = +1$）化为标准椭圆 $\frac{x'^2}{4} + \frac{y'^2}{12} = 1$ 与作图；
  2. `6.6 Q3(c)`：$-3x^2 + 6xy + 5y^2 - 24 = 0$ 经纯旋转 $\theta = \arctan 3 \approx 71.6^\circ$（$\det Q = +1$）化为双曲线 $\frac{x'^2}{4} - \frac{y'^2}{6} = 1$ 与渐近线作图（附 10e 换题注记）；
  3. `6.7 Q3`：4 阶三对角矩阵无行交换 $LU$ 分解（主元 $2, \frac{3}{2}, \frac{4}{3}, \frac{5}{4}$；顺序主子式 $2, 3, 4, 5$）与定理 6.7.1 正定判定；
  4. `6.7 Q4(d)`：3 阶对称正定矩阵 $LDL^T$ 分解与 Cholesky 因子 $L_1 = LD^{1/2}$；
  5. 全套 25 组建议习题收尾总结。
- **校验命令**：
  - `E:\AI\ComfyUI-aki-v3.2\python\python.exe pipeline/mathcheck.py sp_hw/s4`
  - `E:\AI\TTS\GPT-SoVITS-v2pro-20261006nvidia50x0\runtime\python.exe pipeline/g2p_lint.py sp_hw/s4`
  - `node pipeline/tex_build.mjs sp_hw/s4`
  - `node pipeline/test/dryrun.mjs sp_hw/s4`
