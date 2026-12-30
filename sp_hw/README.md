# `sp_hw/` · Leon 课后建议习题补完篇工程目录

本目录用于承载独立特别篇 **《Leon 课后建议习题补完篇》**，对应教材主线为 Leon《Linear Algebra with Applications》第 9 版（第 1–6 章最终核定的 **25 组建议习题**，不含第 6.2 节，100% 契合本校第 6 章 PPT 范围与期末考纲），与已冻结的 25 集成片（`ch01`–`ch09`、`spx`/`sp1`–`sp7`、`sfx`/`sf1`–`sf7`）完全解耦。

- **GitHub Release 成片下载**：[sp_hw](https://github.com/azwosile/AI-girl-video-linear-algebra/releases/tag/sp_hw)（1080p60 / 720p60 双码率成片 `18:54` 与 16:9 / 4:3 封面）
- **制作报告**：[docs/特别篇_Leon建议习题补完篇_制作报告.md](../docs/特别篇_Leon建议习题补完篇_制作报告.md)
- **配套制作计划**：[docs/特别篇_Leon建议习题补完篇_制作计划.md](../docs/特别篇_Leon建议习题补完篇_制作计划.md)
- **配套全解与 25 集精确索引**：[docs/Leon课后建议习题精解与视频索引手册.md](../docs/Leon课后建议习题精解与视频索引手册.md)

## 分段总览

| 分段 | 主题 | 重点精讲题 | 工程文件（完整就绪） |
|---|---|---|---|
| `s1/` | 第 1–2 章核心补完 | Ch1 Test B Q5(a)(b) 右乘列变换、2.1 Q3(g)、2.2 Q2(b) 辨析 & Q4、2.3 Q9 伴随反求原阵、Ch2 Test B Q3 帕斯卡 LU | `README.md`、`lines.py`、`lines.json`、`script.json`、`math.json`、`tex.json`、`index.html`、`scene.js` |
| `s2/` | 第 3–5 章核心补完 | 3.2 Q13 & Q19(9e)/Q20(10e) 版本对照、3.5 Q7 反求起点基、4.2 Q8 & Q18(b)、5.2 Q1(d)、5.3 Q1(c)、5.6 Q1(a)/Q2/Q3/Q8 | 同上 |
| `s3/` | 第 6 章（上）特征值与对角化 | 6.1 Q1(i),(j) 相异实根与三重根亏损阵、6.3 Q1(e),(f) 对角化、6.3 Q2(e),(f) 求 $A^6$、6.3 Q3(e) 求逆与 1(f) 奇异无逆辨析 | 同上 |
| `s4/` | 第 6 章（下）二次型作图与正定分解 | 6.6 Q3(a),(c) 椭圆与双曲线旋转标准形与作图、6.7 Q3 三对角 LU 判正定、6.7 Q4(d) $LDL^T$ 与 Cholesky、全套 25 组收尾总结 | 同上 |

## 校验命令（项目根目录执行）

```powershell
$PY = "E:\AI\ComfyUI-aki-v3.2\python\python.exe"
$GSV_PY = "E:\AI\TTS\GPT-SoVITS-v2pro-20261006nvidia50x0\runtime\python.exe"

# 1. 由唯一真源生成 lines.json 与 script.json
& $PY sp_hw/s1/lines.py
& $PY sp_hw/s2/lines.py
& $PY sp_hw/s3/lines.py
& $PY sp_hw/s4/lines.py

# 2. 全 25 组习题独立 SymPy 验算（71/71 PASS）
& $PY sp_hw/verify.py

# 3. 逐段执行流水线数学验算
& $PY pipeline/mathcheck.py sp_hw/s1
& $PY pipeline/mathcheck.py sp_hw/s2
& $PY pipeline/mathcheck.py sp_hw/s3
& $PY pipeline/mathcheck.py sp_hw/s4

# 4. 配音前多音字发音审查（4/4 段 0 错句）
& $GSV_PY pipeline/g2p_lint.py sp_hw/s1 sp_hw/s2 sp_hw/s3 sp_hw/s4

# 5. 生成离线 TeX 路径缓存（tex_cache.json 由 .gitignore 忽略）
node pipeline/tex_build.mjs sp_hw/s1
node pipeline/tex_build.mjs sp_hw/s2
node pipeline/tex_build.mjs sp_hw/s3
node pipeline/tex_build.mjs sp_hw/s4

# 6. 无浏览器干跑检查（0 报错、0 NaN、节奏与立绘窗口全通过）
node pipeline/test/dryrun.mjs sp_hw/s1
node pipeline/test/dryrun.mjs sp_hw/s2
node pipeline/test/dryrun.mjs sp_hw/s3
node pipeline/test/dryrun.mjs sp_hw/s4
```

> 说明：本目录 4 段均采用 100% 纯 Canvas 2D 构成主义矢量渲染，直接复用 `/engine/` 与 `/sfx/common.js`（0 WebGL、0 版权原图依赖）；全 4 段已完成 Fish Audio（`s2.1-pro-free`）配音、Paraformer-large 全量 ASR 复核、Colab 渲染与双码率封装，并发布至 [Release `sp_hw`](https://github.com/azwosile/AI-girl-video-linear-algebra/releases/tag/sp_hw)。
