# sf5/s4 【同济缺口演练位】拉格朗日配方法化标准形

- **覆盖考点**：同济第六版第五章 §6 拉格朗日配方法；含平方项重做 **2019B Q7**（$C_{19}^T A_{19} C_{19} = \operatorname{diag}(1,-2,2)$，揭示标准形不唯一）与 **2023A Q5**（$\operatorname{diag}(1,1,3)$）；纯交叉项无平方项平方差代换 $g = 2x_1x_2 + 2x_1x_3 - 2x_2x_3 \to \operatorname{diag}(2,-2,2)$；规范反解 $x = Cy$ 与 $\det C \neq 0$ 阅卷警示。
- **验算**：`python pipeline/mathcheck.py sf5/s4` + `python pipeline/g2p_lint.py sf5/s4`。
