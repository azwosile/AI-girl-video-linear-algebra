# -*- coding: utf-8 -*-
"""期末特别篇 6（sf6）第 4 段 s4：全学期高频证明压轴精讲。
覆盖真题（全部经原卷核对 + 典型矩阵实例 sympy 100% 独立验算）：
  1) 2018B Q7 / 2023A Q7 / 模3 Q7(2)：AB = O ⇒ rank(A) + rank(B) ≤ n（B 的列空间落进 N(A) + 秩–零化度）；
  2) 模3 Q7(1)：rank(A + B) ≤ rank(A) + rank(B)（列空间包含 R(A+B) ⊆ R(A) + R(B)，严禁乱写行列式！）；
  3) 2020A Q4（10 分）：x1,x2,x3 ∈ R^4 线性无关且 A 为 4×4 非奇异阵 ⇒ Ax1, Ax2, Ax3 线性无关（提取公因子 A 左乘 A^{-1}）；
  4) 2021A Q8(b) / 2025 Q7(1)：任意 m×n 实矩阵 N(A) = N(A^T A)（正向左乘 A^T，反向左乘 x^T 配范数 ‖Ax‖^2=0，白嫖 rank(A^T A)=rank(A)）。
运行：python sf6/s4/lines.py → script.json / lines.json
"""
import json
from pathlib import Path

LINES = [
    dict(
        id='C01',
        pose='claude_smile',
        sub='第四段直攻全学期最值钱的“秩与空间证明压轴”！2018B、2020A、2021A、2023A、2025 加上模拟卷三，四大高频母题把每年的证明大题全包圆了！',
        read='第四段直攻全学期最值钱的秩与空间证明压轴！二零一八B、二零二零A、二零二一A、二零二三A、二零二五加上官方样卷三，四大高频母题把每年的证明大题全包圆了！',
    ),
    # 证明 1：AB = O ⇒ rank(A) + rank(B) ≤ n
    dict(
        id='C02',
        pose='claude_point',
        sub='第一母题三度原题复现——2018B 第 7 题、2023A 第 7 题、模拟卷三第 7(2) 题：设 A、B 为 n 阶方阵且 AB = O，证明 rank(A) + rank(B) ≤ n。',
        read='第一母题三度原题复现，二零一八B卷第七题、二零二三A卷第七题、官方样卷三第七题第二问，设A和B都是n阶方阵且A B等于零矩阵，证明A的秩加B的秩不超过n。',
    ),
    dict(
        id='C03',
        pose='claude_explain',
        sub='起手钥匙：把 B 按列拆开成 [b₁, …, bₙ]！因为 AB = [Ab₁, …, Abₙ] = O，说明 B 的每一列都满足 Abⱼ = 0，全部落在 A 的零空间 N(A) 里！',
        read='起手钥匙，把B按列拆开！因为A B等于零矩阵，说明B的每一列左乘A都是零向量，也就是说B的每一列全都落在A的零空间里！',
    ),
    dict(
        id='C04',
        pose='claude_explain',
        sub='因为 N(A) 是子空间，所以 B 的整个列空间 R(B) 都包含于 N(A)！于是维数立得 rank(B) = dim R(B) ≤ dim N(A) = n − rank(A)，移项即证 rank(A) + rank(B) ≤ n！',
        read='因为A的零空间是子空间，所以B的整个列空间都包含在A的零空间里！直接比维数，B的秩不超过A零空间的维数，而零空间维数等于n减A的秩，移项四行证毕！',
    ),
    dict(
        id='G01',
        pose='gpt_explain',
        sub='顺手用三阶例子摸摸等号边界：取秩 1 阵 A = [[1, 1, 1], [1, 1, 1], [1, 1, 1]] 和秩 2 阵 B = [[1, 0, −1], [−1, 1, 0], [0, −1, 1]]，一乘 AB = O，恰好卡在 1 + 2 = 3 的等号上！',
        read='顺手用三阶例子摸摸等号边界，取秩一矩阵A和秩二矩阵B，一乘恰好为零矩阵，两秩之和一加二正好卡在等号三上！',
    ),
    # 证明 2：rank(A + B) ≤ rank(A) + rank(B)（模3 Q7(1)）
    dict(
        id='C05',
        pose='claude_point',
        sub='第二母题——模拟卷三第 7(1) 题，也是考研头号常客：对任意同型 m × n 矩阵 A、B，证明 rank(A + B) ≤ rank(A) + rank(B)。',
        read='第二母题，官方样卷三第七题第一问，也是考研头号常客，对任意同型矩阵A和B，证明A加B的秩不超过A的秩加B的秩。',
    ),
    dict(
        id='D01',
        mood='panic',
        pose='ds_confused',
        sub='这题是不是两边取个行列式，再用 det(A + B) 来推呀？',
        read='这题是不是两边取个行列式，用行列式来推呀？',
    ),
    dict(
        id='G02',
        pose='gpt_cross',
        sub='双重爆雷！第一，A、B 根本未必是方阵，哪来的行列式？第二，就算方阵，det(A + B) 也绝不等于 det A + det B！',
        read='双重爆雷！第一，A和B根本未必是方阵，哪来的行列式？第二，就算是方阵，和的行列式也绝不等于行列式之和！',
    ),
    dict(
        id='C06',
        pose='claude_explain',
        sub='正确起手钥匙依然是列空间包含！矩阵 A + B 的每一列都是 aⱼ + bⱼ，显然属于和空间 R(A) + R(B)，因此整个列空间 R(A + B) ⊆ R(A) + R(B)！',
        read='正确起手钥匙依然是列空间包含！A加B的每一列都是A和B对应列之和，显然落在两个列空间的和空间里，所以A加B的列空间包含在R A加R B里！',
    ),
    dict(
        id='C07',
        pose='claude_explain',
        sub='取维数立刻收尾：rank(A + B) = dim R(A + B) ≤ dim(R(A) + R(B)) = dim R(A) + dim R(B) − dim(R(A) ∩ R(B)) ≤ rank(A) + rank(B)！注意交空间维数非负，一步封神！',
        read='取维数立刻收尾，A加B的秩不超过两列空间和的维数，再由维数公式减去交空间维数，由于交空间维数非负，立刻得到不超过A的秩加B的秩，一步封神！',
    ),
    # 证明 3：2020A Q4（可逆阵保线性无关）
    dict(
        id='C08',
        pose='claude_point',
        sub='第三母题——2020A 卷第 4 题，10 分：已知 x₁、x₂、x₃ ∈ ℝ⁴ 线性无关，A 是 4 × 4 非奇异矩阵，令 yᵢ = Axᵢ，证明 y₁、y₂、y₃ 也线性无关！',
        read='第三母题，二零二零A卷第四题，十分，已知四维空间里三个向量线性无关，A是四阶非奇异矩阵，证明左乘A之后的三个像向量依然线性无关！',
    ),
    dict(
        id='C09',
        pose='claude_explain',
        sub='线性无关证明永远从定义起手：设 c₁y₁ + c₂y₂ + c₃y₃ = 0。代入 yᵢ = Axᵢ 并用矩阵分配律把 A 提到最前面，得 A(c₁x₁ + c₂x₂ + c₃x₃) = 0！',
        read='线性无关证明永远从定义起手，设三个系数乘像向量之和等于零向量。代入定义并用分配律把矩阵A提到最前面，写成A乘以括号里三个原向量的线性组合等于零！',
    ),
    dict(
        id='C10',
        pose='claude_smile',
        sub='因为 A 非奇异（可逆），两边左乘 A⁻¹（或等价说 N(A) = {0}），立刻脱掉外衣得 c₁x₁ + c₂x₂ + c₃x₃ = 0！再由 x₁、x₂、x₃ 线性无关，强制 c₁ = c₂ = c₃ = 0，证毕！',
        read='因为A非奇异可逆，两边左乘A逆立刻脱掉外衣，得到括号里原向量的线性组合等于零！再由已知原向量组线性无关，强制三个系数全为零，三行证毕！',
    ),
    # 证明 4：2021A Q8(b) / 2025 Q7(1) N(A) = N(A^T A)
    dict(
        id='C11',
        pose='claude_point',
        sub='第四母题压轴——2021A 第 8(b) 题与 2025 最新卷第 7(1) 题双年命中：对任意 m × n 实矩阵 A，证明 Ax = 0 与 AᵀAx = 0 同解，即 N(A) = N(AᵀA)！',
        read='第四母题压轴，二零二一A卷第八题第二问与二零二五最新卷第七题第一问双年命中，对任意m行n列实矩阵A，证明A x等于零与A转置A x等于零同解，也就是两者的零空间相等！',
    ),
    dict(
        id='D02',
        mood='think',
        pose='ds_ask',
        sub='正向 Ax = 0 两边左乘 Aᵀ 立得 AᵀAx = 0。反向从 AᵀAx = 0 出发，绝不能消掉 Aᵀ，而是两边左乘 xᵀ 对吧？',
        read='正向A x等于零两边左乘A转置立得A转置A x等于零。反向从A转置A x等于零出发，绝不能消掉A转置，而是两边左乘x转置，对吧？',
    ),
    dict(
        id='C12',
        pose='claude_smile',
        sub='完全记牢了！由 AᵀAx = 0 左乘 xᵀ，写成 xᵀAᵀAx = (Ax)ᵀ(Ax) = ‖Ax‖² = 0！实向量长度平方为零必是零向量，所以 Ax = 0！',
        read='完全记牢了！由A转置A x等于零左乘x转置，改写成A x的长度平方等于零！实向量长度平方为零必然是零向量，立刻推出A x等于零！',
    ),
    dict(
        id='G03',
        pose='gpt_point',
        sub='再补两条必拿的推论红利：由 N(A) = N(AᵀA) 立即推出 rank(AᵀA) = rank(A)，所以只要 A 列满秩，方阵 AᵀA 就一定满秩可逆——把第 3 章秩理论和第 5 章最小二乘彻底串成一条线！',
        read='再补两条必拿的推论红利，由两零空间相等立即推出A转置A的秩等于A的秩，所以只要A列满秩，正规方程的系数阵就一定满秩可逆，把第三章秩理论和第五章最小二乘彻底串成一条线！',
    ),
    # 收束
    dict(
        id='C13',
        pose='claude_point',
        sub='第四段套路卡：见 AB = O 把 R(B) 塞进 N(A)；见 A + B 用列空间和的维数公式；见可逆阵保无关先提 A 再左乘 A⁻¹；见 AᵀAx = 0 永远左乘 xᵀ 配范数！最后一段带你看全课高阶拓展导航！',
        read='第四段套路卡，见A B等于零把B的列空间塞进A的零空间；见A加B用列空间和的维数公式；见可逆阵保无关先提A再左乘A逆；见A转置A x等于零永远左乘x转置配范数！最后一段带你看全课高阶拓展导航！',
    ),
]

if __name__ == '__main__':
    here = Path(__file__).resolve().parent
    for l in LINES:
        l.setdefault('read', l['sub'])
        l.setdefault('mood', None)
    ids = [l['id'] for l in LINES]
    assert len(ids) == len(set(ids)), '台词 id 重复'
    (here / 'script.json').write_text(
        json.dumps({l['id']: [l['read'], l['mood']] for l in LINES}, ensure_ascii=False, indent=1),
        encoding='utf-8',
    )
    (here / 'lines.json').write_text(
        json.dumps(LINES, ensure_ascii=False, indent=1),
        encoding='utf-8',
    )
    print(len(LINES), 'lines,', sum(len(l['read']) for l in LINES), 'chars')
