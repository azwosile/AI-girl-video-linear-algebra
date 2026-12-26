# `sf2/s2`：正交补 $S^\perp$ 与四基本子空间

- **所属专题**：线代期末分专题精讲 SF2《正交性、正交补与 Gram–Schmidt / QR 精讲》第 2 段
- **覆盖真题（全部经原卷核对 + SymPy 验算）**：
  - **2020A Q1(1)**、**2021A Q1(7)**、**2022A Q1(3)**、**2024A Q1(4)**、**2025 Q1(5)**：五大填空正交补秒杀（$R(A^T)^\perp = N(A)$）
  - **2018B Q4（10 分）**：四维含参子空间 $\dim S = 2 \Rightarrow a=6$，$S^\perp = \operatorname{Span}\{(-1,1,1,0)^T, (-4,2,0,1)^T\}$
  - **模拟卷(1) Q4（20 分）**：$S$ 与 $S^\perp$ 直接拼出 $\mathbb{R}^3$ 标准正交基
  - **2018A Q2(3)**（核验原卷排雷：`t=-1, 2` 增广阵皆矛盾无解，$S=\mathbb{R}^3, S^\perp=\{0\}$）& **2023A Q2**（联动 `sf1/s1`）
- **文件清单（Stage 1）**：`lines.py`、`lines.json`、`script.json`、`math.json`、`README.md`（及 `qa_g2p.txt`）
- **校验命令**：
  ```powershell
  python sf2/s2/lines.py
  python pipeline/mathcheck.py sf2/s2
  python pipeline/g2p_lint.py sf2/s2
  ```
