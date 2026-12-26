# `sf2/s1`：点积、夹角、投影与平面方程

- **所属专题**：线代期末分专题精讲 SF2《正交性、正交补与 Gram–Schmidt / QR 精讲》第 1 段
- **覆盖真题（全部经原卷核对 + SymPy 验算）**：
  - **2020A Q1(3)** & **2024A Q1(3)**：向量夹角公式 $\cos\theta = \frac{v^Tw}{\|v\|\|w\|}$ 与 $\operatorname{Span}(\alpha,\beta)$ 标准正交基
  - **2023A Q1(4)**：向量投影 $p = \frac{v^Tw}{w^Tw}w = (\tfrac{1}{2},\tfrac{1}{2},0)^T$（纠正分母漏平方坑）
  - **2015B Q5（10 分）**：点 $(1,2)$ 到直线 $4x-3y=0$ 距离 $\frac{2}{5}$（往法向量 $N$ 投影长度推导）
  - **2025 Q1(7)** & **模拟卷(2) Q8（10 分）**：已知法向量平面 $2x+3y+4z=13$ 与过三点叉积平面 $x+9y-6z=23$
  - **回看卡**：**2020A Q1(2)**（`ch05/s5_1b` Leon §5.1 例 7 原题）
- **文件清单（Stage 1）**：`lines.py`、`lines.json`、`script.json`、`math.json`、`README.md`（及 `qa_g2p.txt`）
- **校验命令**：
  ```powershell
  python sf2/s1/lines.py
  python pipeline/mathcheck.py sf2/s1
  python pipeline/g2p_lint.py sf2/s1
  ```
