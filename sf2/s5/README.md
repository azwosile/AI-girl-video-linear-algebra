# `sf2/s5`：正交矩阵与正交组理论证明

- **所属专题**：线代期末分专题精讲 SF2《正交性、正交补与 Gram–Schmidt / QR 精讲》第 5 段
- **覆盖真题（全部经原卷核对 + 数值实例 SymPy 验算）**：
  - **2015A Q2（10 分）**：二维旋转矩阵 $R(\theta)$ 可逆且 $R^{-1}=R^T$
  - **2015B Q7（15 分）**：标准正交基 $\{x_1, x_2\}$ 展开免求逆与帕塞瓦尔恒等式 $c_1^2+c_2^2=\|y\|^2$
  - **2022A Q7（14 分）** & **2015A Q9（10 分）**：正交矩阵实特征值 $|\lambda|=1$ 与 $|\det Q|=1$；非零正交向量组线性无关（纠正答案 p.32 把正交组误写为 $\langle v_i,v_i\rangle=1$）
  - **模拟卷(3) Q8**：正交补对偶律 $(U+W)^\perp = U^\perp \cap W^\perp$ 双向包含证明 + SF2 总检清单
- **文件清单（Stage 1）**：`lines.py`、`lines.json`、`script.json`、`math.json`、`README.md`（及 `qa_g2p.txt`）
- **校验命令**：
  ```powershell
  python sf2/s5/lines.py
  python pipeline/mathcheck.py sf2/s5
  python pipeline/g2p_lint.py sf2/s5
  ```
