# `sf2/s4`：完整 $A=QR$ 分解精讲

- **所属专题**：线代期末分专题精讲 SF2《正交性、正交补与 Gram–Schmidt / QR 精讲》第 4 段
- **覆盖真题（全部经原卷核对 + SymPy 验算）**：
  - **2022A Q4（12 分）**：$3\times 2$ 矩阵完整 Gram–Schmidt + $QR$ 分解（含 $Q^TA=R$ 验算）
  - **2020A Q3(4)(a)(b)（25 分大题前两问）**：完整 $4\times 2$ $QR$ 分解，并揭示原卷第 4 分量 `-4` 与答案 p.3 `+4/5`、`-4/5` 混印勘误
  - **模拟卷(2) Q6(4)**：对称阵特征向量矩阵 $X$ 的 $QR$ 分解（$r_{12}=r_{13}=0$ 免算，二重特征空间内部 GS 同时得正交阵 $Q$）
  - **回看卡**：**2018A Q7**（`ch05/s5_xb` Leon Ch5 Test B 10 原题）
- **文件清单（Stage 1）**：`lines.py`、`lines.json`、`script.json`、`math.json`、`README.md`（及 `qa_g2p.txt`）
- **校验命令**：
  ```powershell
  python sf2/s4/lines.py
  python pipeline/mathcheck.py sf2/s4
  python pipeline/g2p_lint.py sf2/s4
  ```
