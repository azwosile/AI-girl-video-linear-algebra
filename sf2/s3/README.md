# `sf2/s3`：Gram–Schmidt 构造标准正交基

- **所属专题**：线代期末分专题精讲 SF2《正交性、正交补与 Gram–Schmidt / QR 精讲》第 3 段
- **覆盖真题（全部经原卷核对 + SymPy 验算）**：
  - **2025 Q1(6)**：快速两向量标准正交基
  - **2021A Q3（10 分）**：先删线性相关列 $a_3 = 2a_1 + a_2$，再对 $\{a_1, a_2\}$ 用同济“先正交、化整数、最后单位化”技巧
  - **2023A Q3(b)**：$R(A)$ 必取原矩阵主元列 $\{a_1, a_2\}$，切忌拿 RREF 列做 GS
  - **2018B Q5(3)**：由 RREF $U$ 直接读出 3 维行空间基并 3 步整数化 GS
  - **模拟卷(2) Q4（10 分）**：$R(A^T)$ 与 $N(A)$ 正交化拼出 $\mathbb{R}^4$ 标准正交基
- **文件清单（Stage 1）**：`lines.py`、`lines.json`、`script.json`、`math.json`、`README.md`（及 `qa_g2p.txt`）
- **校验命令**：
  ```powershell
  python sf2/s3/lines.py
  python pipeline/mathcheck.py sf2/s3
  python pipeline/g2p_lint.py sf2/s3
  ```
