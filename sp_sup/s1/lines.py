# -*- coding: utf-8 -*-
"""同济与进阶补遗篇 s1：合同矩阵、拉格朗日配方法与二次型规范形（同济第六版第五章 §5–§6：
合同矩阵 B = CᵀAC（C 可逆）、有平方项配方法例 1 f = x₁² + 2x₂² + 2x₃² + 2x₁x₂ + 2x₁x₃ + 6x₂x₃ → y₁² + y₂² − 3y₃² → 规范形 z₁² + z₂² − z₃²、
无平方项平方差代换例 2 g = 2x₁x₂ + 2x₁x₃ − 6x₂x₃ → 2y₁² − 2y₂² + 6y₃² → 规范形 z₁² − z₂² + z₃²、
正负惯性指数 p = 2, q = 1 与合同但不相似的直击对比）台词源（唯一真源）。
3B1B 画面：歪椭圆通过剪切而非刚性旋转变成标准形；纯交叉项 2x₁x₂ 经 45° 平方差替身裂出正负双曲轴；再经坐标缩放归一到 ±1 模板。
状态：试点台词（配音待用户更换新声线，渲染后续走 Colab）。
运行：python sp_sup/s1/lines.py → script.json / lines.json
"""
import json
from pathlib import Path

LINES = [
    dict(
        id='C01',
        pose='claude_smile',
        sub='欢迎来到同济与进阶补遗篇第一集。第 6 章我们用正交变换把二次型转到主轴，今天补齐同济第五章最常考的另一套大招：合同矩阵、配方法与规范形。',
        read='欢迎来到同济与进阶补遗篇第一集。第六章我们用正交变换把二次型转到主轴，今天补齐同济第五章最常考的另一套大招：合同矩阵、配方法，与规范形。',
    ),
    dict(
        id='C02',
        pose='claude_explain',
        sub='回顾一下：二次型 f(x) = xᵀAx 中 A 是实对称矩阵。如果我们不做正交变换，只做一个一般的“可逆线性变换” x = Cy，会发生什么？',
        read='回顾一下：二次型中A是实对称矩阵。如果我们不做正交变换，只做一个一般的可逆线性变换，x等于C乘y，会发生什么？',
    ),
    dict(
        id='C03',
        pose='claude_point',
        sub='直接代入：xᵀAx = (Cy)ᵀ A (Cy) = yᵀ (Cᵀ A C) y。新矩阵 B = CᵀAC，我们就说 B 与 A 合同。',
        read='直接代入，新矩阵B等于C转置乘A再乘C。满足这个关系，而且C可逆，我们就说B与A合同。',
    ),
    dict(
        id='D01',
        mood='think',
        pose='ds_confused',
        sub='咦？相似是 P⁻¹AP，合同是 CᵀAC，长得好像！什么时候它俩是一回事？',
        read='咦？相似是P逆A P，合同是C转置A C，长得好像！什么时候它俩是一回事呢？',
    ),
    dict(
        id='C04',
        pose='claude_smile',
        sub='只有当变换矩阵是正交矩阵 Q 时，Qᵀ = Q⁻¹，合同和相似才重合。一般可逆变换允许拉伸和剪切，所以合同通常不保特征值。',
        read='只有当变换矩阵是正交矩阵Q的时候，Q转置等于Q逆，合同和相似才重合。一般可逆变换允许拉伸和剪切，所以合同通常不保特征值。',
    ),
    dict(
        id='C05',
        pose='claude_explain',
        sub='好处是：不要求正交，我们就不用费劲去求特征值和施密特了！用中学就会的配方，就能把二次型化成标准形——这就是拉格朗日配方法。',
        read='好处是：不要求正交，我们就不用费劲去求特征值和施密特了！用中学就会的配方，就能把二次型化成标准形，这就是拉格朗日配方法。',
    ),
    dict(
        id='C06',
        pose='claude_point',
        sub='先看第一种情况：有平方项。例 1：f = x₁² + 2x₂² + 2x₃² + 2x₁x₂ + 2x₁x₃ + 6x₂x₃，对称矩阵 A₁ = [[1, 1, 1], [1, 2, 3], [1, 3, 2]]。',
        read='先看第一种情况，有平方项。例一：f等于x一平方，加二x二平方，加二x三平方，加二x一x二，加二x一x三，加六x二x三。对称矩阵A一写在屏幕右侧。',
    ),
    dict(
        id='C07',
        pose='claude_explain',
        sub='第一步，把所有含 x₁ 的项打包配成一个完全平方：(x₁ + x₂ + x₃)²。展开会多出 x₂² + x₃² + 2x₂x₃，把它们减掉。',
        read='第一步，把所有含x一的项打包，配成一个完全平方：x一加x二加x三，整体的平方。展开会多出x二平方、x三平方，还有二x二x三，把它们减掉。',
    ),
    dict(
        id='C08',
        pose='claude_point',
        sub='剩下的部分不再含 x₁，化简成 x₂² + 4x₂x₃ + x₃²。继续对 x₂ 配方：(x₂ + 2x₃)² − 3x₃²。',
        read='剩下的部分不再含x一，化简成x二平方，加四x二x三，加x三平方。继续对x二配方，得到x二加二x三的平方，减三倍x三平方。',
    ),
    dict(
        id='C09',
        pose='claude_explain',
        sub='大功告成！f = (x₁ + x₂ + x₃)² + (x₂ + 2x₃)² − 3x₃²。令 y₁ = x₁ + x₂ + x₃，y₂ = x₂ + 2x₃，y₃ = x₃，就得到标准形 y₁² + y₂² − 3y₃²。',
        read='大功告成！令y一等于x一加x二加x三，y二等于x二加二x三，y三等于x三，就得到标准形：y一平方，加y二平方，减三倍y三平方。',
    ),
    dict(
        id='D02',
        mood='think',
        pose='ds_think',
        sub='那变换矩阵 C₁ 直接把这三个式子的系数抄下来就行吗？',
        read='那变换矩阵C一，直接把这三个式子的系数抄下来就行吗？',
    ),
    dict(
        id='G01',
        pose='gpt_cross',
        sub='千万别抄反！你写出来的是 y = U x，其中 U 是上三角阵 [[1, 1, 1], [0, 1, 2], [0, 0, 1]]。题目要的是 x = C₁ y，必须求逆！',
        read='千万别抄反！你写出来的是y等于U乘x，U是上三角阵。题目要的是x等于C一乘y，必须反解求逆！',
    ),
    dict(
        id='C10',
        pose='claude_point',
        sub='反解一下：x₃ = y₃，x₂ = y₂ − 2y₃，x₁ = y₁ − y₂ + y₃，所以 C₁ = U⁻¹ = [[1, −1, 1], [0, 1, −2], [0, 0, 1]]，行列式是 1，保证可逆。',
        read='反解一下：x三等于y三，x二等于y二减二y三，x一等于y一减y二加y三。所以C一是U逆，行列式等于一，保证可逆。',
    ),
    dict(
        id='C11',
        pose='claude_explain',
        sub='再走一步就是“规范形”：把每个非零平方项的系数缩成 +1 或 −1。令 z₁ = y₁，z₂ = y₂，z₃ = √3 y₃，f 就化成 z₁² + z₂² − z₃²。',
        read='再走一步，就是规范形：把每个非零平方项的系数，都缩成正一或者负一。令z三等于根号三倍的y三，f就化成z一平方，加z二平方，减z三平方。',
    ),
    dict(
        id='D03',
        mood='think',
        pose='ds_confused',
        sub='等一下！如果原式里一个平方项都没有，全是交叉项，还怎么配方？',
        read='等一下！如果原式里一个平方项都没有，全是交叉项，还怎么配方呢？',
    ),
    dict(
        id='C12',
        pose='claude_smile',
        sub='好问题！看例 2：g = 2x₁x₂ + 2x₁x₃ − 6x₂x₃，对应矩阵 A₂ = [[0, 1, 1], [1, 0, −3], [1, −3, 0]]，对角线上全是零。',
        read='好问题！看例二：g等于二x一x二，加二x一x三，减六x二x三。对应的矩阵A二，对角线上全是零。',
    ),
    dict(
        id='C13',
        pose='claude_point',
        sub='秘诀叫“平方差代换”：挑一个交叉项，比如 2x₁x₂，先令 x₁ = u₁ + u₂，x₂ = u₁ − u₂，x₃ = u₃。',
        read='秘诀叫作平方差代换：挑一个交叉项，比如二x一x二，先令x一等于u一加u二，x二等于u一减u二，x三保持等于u三。',
    ),
    dict(
        id='C14',
        pose='claude_explain',
        sub='代入后 2x₁x₂ 立刻裂成 2u₁² − 2u₂²！整个二次型变成 2u₁² − 2u₂² − 4u₁u₃ + 8u₂u₃，平方项出现了！',
        read='代入以后，二x一x二立刻裂成二u一平方减二u二平方！整个二次型变成二u一平方，减二u二平方，减四u一u三，加八u二u三，平方项出现了！',
    ),
    dict(
        id='C15',
        pose='claude_point',
        sub='接下来照搬例 1 配方：2(u₁ − u₃)² − 2(u₂ − 2u₃)² + 6u₃²。令 y₁ = u₁ − u₃，y₂ = u₂ − 2u₃，y₃ = u₃，得到标准形 2y₁² − 2y₂² + 6y₃²。',
        read='接下来照搬例一配方，得到二倍u一减u三的平方，减二倍u二减二u三的平方，加六倍u三平方。换元就得到标准形：二y一平方，减二y二平方，加六y三平方。',
    ),
    dict(
        id='C16',
        pose='claude_explain',
        sub='把两步变换矩阵相乘，得到总变换 x = C₂ y，其中 C₂ = [[1, 1, 3], [1, −1, −1], [0, 0, 1]]，行列式为 −2 非零。验证 C₂ᵀ A₂ C₂ 恰好是 diag(2, −2, 6)。',
        read='把两步变换矩阵相乘，得到总变换x等于C二乘y，C二的行列式是负二，非零。验证C二转置A二C二，恰好是对角阵二、负二、六。',
    ),
    dict(
        id='C17',
        pose='claude_point',
        sub='再缩放系数，例 2 的规范形是 z₁² − z₂² + z₃²：两个正平方项、一个负平方项，正惯性指数 p = 2，负惯性指数 q = 1。',
        read='再缩放系数，例二的规范形是z一平方，减z二平方，加z三平方：两个正平方项，一个负平方项，正惯性指数p等于二，负惯性指数q等于一。',
    ),
    dict(
        id='G02',
        pose='gpt_proud',
        sub='画龙点睛来了！对比刚才的 A₁ 和 A₂：两者的规范形都是两个正、一个负，按同济惯性定理，A₁ 与 A₂ 一定合同！',
        read='画龙点睛来了！对比刚才的A一和A二：两者的规范形都是两个正、一个负，按同济惯性定理，A一与A二一定合同！',
    ),
    dict(
        id='G03',
        pose='gpt_explain',
        sub='但算一下行列式和迹：det A₁ = −3、tr A₁ = 5；det A₂ = −6、tr A₂ = 0。行列式和迹都不一样，所以它们绝不相似！这就是合同与相似最硬核的区别。',
        read='可是算一下行列式和迹：A一行列式负三、迹是五；A二行列式负六、迹是零。行列式和迹都不一样，所以它们绝不相似！这就是合同与相似最硬核的区别。',
    ),
    dict(
        id='D04',
        mood='easy',
        pose='ds_proud',
        sub='明白了！有平方项就直接配，没平方项就用平方差造出来；写矩阵一定要写成 x = C y，还要记得补上没变的变量！',
        read='明白了！有平方项就直接配，没平方项就用平方差造出来；写矩阵一定要写成x等于C y，还要记得补上没变的变量！',
    ),
    dict(
        id='C18',
        pose='claude_smile',
        sub='总结得滴水不漏。下一节我们把“等价、相似、合同”三种关系彻底摊开对比，并证明惯性定理为什么能锁死 p 和 q。',
        read='总结得滴水不漏。下一节，我们把等价、相似、合同三种关系彻底摊开对比，并证明惯性定理为什么能锁死p和q。',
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
