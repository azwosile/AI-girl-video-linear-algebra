// 期末分专题精讲 6 · 第 4 段 s4：全学期高频证明压轴精讲（100% 纯 Canvas 2D，零叠字，零版权扫描图依赖）。
import { base, C, F, prog, smooth, smoother, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_point', 'claude_explain',
    'gpt_explain', 'gpt_cross', 'gpt_point',
    'ds_confused', 'ds_ask',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 6 · 综合、等价与秩证明',
    title: '6.4 秩与空间证明压轴',
    hi: 3,
    en: 'RANK & SUBSPACE PROOFS',
    titleEnd: () => B.L('C02').s,
    titlePx: 68,
    lead: 1.8,
    pre: { C02: 0.25, C05: 0.25, C08: 0.25, C11: 0.25, C13: 0.25 },
    post: { C01: 0.25, G01: 0.25, C07: 0.25, C10: 0.25, G03: 0.25 },
    tail: 0.8,
    dir: {
      C: { x: 250, y: 1095, h: 470, in: [0.8, 1.5] },
      D: { x: 1738, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
      G: { x: 1716, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
    },
  });
  const { L, TL, gin, rv, texAt, ctag } = B;
  const s = id => L(id).s;

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('swoosh_in', s('C02'), 0.3);
  TL.sfx('ding_hi', s('C04'), 0.32);
  TL.sfx('sparkle', s('G01'), 0.28);
  TL.sfx('swoosh_in', s('C05'), 0.3);
  TL.sfx('crack', s('G02'), 0.32);
  TL.sfx('ding_hi', s('C07'), 0.32);
  TL.sfx('swoosh_in', s('C08'), 0.3);
  TL.sfx('ding_hi', s('C10'), 0.32);
  TL.sfx('swoosh_in', s('C11'), 0.3);
  TL.sfx('ding_hi', s('C12'), 0.32);
  TL.sfx('sparkle', s('G03'), 0.3);
  TL.sfx('bell_soft', s('C13'), 0.3);
  TL.sfx('shimmer', L('C13').e + 0.1, 0.35);

  // ── 母题 1：AB = O => r(A) + r(B) <= n ──
  function shotQ1() {
    const a = B.win(s('C02') - 0.1, s('C05') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C03') - 0.25, s('C03') + 0.45));
    B.examCard('2018B Q7 · 2023A Q7 · 模3', '三度复现母题：AB = O', [
      'A, B 为 n 阶方阵且 AB = O',
      '!证明：rank(A) + rank(B) ≤ n',
    ], a, { dock, col: C.peri });

    const wA = a * smooth(prog(B.t, s('C03') - 0.1, s('C03') + 0.4)); if (wA <= 0) return;
    B.qhead('母题 ①：按列拆 B ⇒ R(B) ⊆ N(A) 四行证毕！', wA);

    B.xcard('起手钥匙：AB = [Ab₁, …, Abₙ] = O ⇒ 每列 bⱼ ∈ N(A) ⇒ R(B) ⊆ N(A)', DX, DY - 180, 820, 80, wA, C.i, 22);
    B.answer('q1_ab', DX, DY - 5, 20, wA * gin(s('C04')), { w: 820, h: 112, col: OK });
    B.xcard('等号边界例：全 1 秩 1 阵 × 循环差秩 2 阵 = O，恰好 1 + 2 = 3 ✓', DX, DY + 150, 810, 78, wA * gin(s('G01')), C.gpt, 22);
  }

  // ── 母题 2：r(A + B) <= r(A) + r(B) ──
  function shotQ2() {
    const a = B.win(s('C05') - 0.1, s('C08') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C06') - 0.25, s('C06') + 0.45));
    B.examCard('官方模拟卷(3) · Q7(1)', '矩阵和的秩不等式', [
      'A, B 为任意同型 m × n 矩阵',
      '!证明：rank(A + B) ≤ rank(A) + rank(B)',
    ], a, { dock, col: C.i });

    const wA = a * smooth(prog(B.t, s('C06') - 0.1, s('C06') + 0.4)); if (wA <= 0) return;
    B.qhead('母题 ②：绝不用行列式！用列空间包含 R(A+B) ⊆ R(A)+R(B)', wA);

    const gTrap = a * B.win(s('D01'), s('C06') + 0.2);
    if (gTrap > 0) {
      B.xcard('爆雷警告：A, B 未必方阵，且 det(A+B) ≠ det A + det B ✗', DX, DY - 210, 800, 78, gTrap, C.free, 23);
    }
    B.answer('q2_sum', DX, DY - 25, 18, wA, { w: 820, h: 118, col: OK });
    ctag('交空间维数 dim(R(A) ∩ R(B)) ≥ 0，一步封神 ✓', DX, DY + 135, { px: 25, a: wA * gin(s('C07')), color: OK, font: F.serif });
  }

  // ── 母题 3：2020A Q4（可逆阵保线性无关）──
  function shotQ3() {
    const a = B.win(s('C08') - 0.1, s('C11') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C09') - 0.25, s('C09') + 0.45));
    B.examCard('2020A 期末 · Q4 · 10 分', '可逆阵保持线性无关', [
      'x₁, x₂, x₃ ∈ ℝ⁴ 线性无关，A 为 4×4 非奇异阵',
      '!令 yᵢ = Axᵢ，证明 y₁, y₂, y₃ 线性无关',
    ], a, { dock, col: OK });

    const wA = a * smooth(prog(B.t, s('C09') - 0.1, s('C09') + 0.4)); if (wA <= 0) return;
    B.qhead('母题 ③：设组合为零 → 提 A → 左乘 A⁻¹ 脱外衣！', wA);

    B.answer('q3_ind', DX, DY - 25, 19, wA, { w: 820, h: 120, col: OK });
    ctag('等价写法：A 可逆 ⇒ N(A) = {0} ⇒ 括号内必为零 ⇒ c₁=c₂=c₃=0 ✓', DX, DY + 135, { px: 24, a: wA * gin(s('C10')), color: C.peri, font: F.serif });
  }

  // ── 母题 4：2021A Q8(b) & 2025 Q7(1)（N(A) = N(AᵀA)）──
  function shotQ4() {
    const a = B.win(s('C11') - 0.1, s('C13') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C12') - 0.25, s('C12') + 0.45));
    B.examCard('2021A Q8(b) · 2025 Q7(1)', '压轴神证：N(A) = N(AᵀA)', [
      'A 为任意 m × n 实矩阵',
      '!证明：Ax = 0 与 AᵀAx = 0 同解（N(A) = N(AᵀA)）',
    ], a, { dock, col: C.peri });

    const wA = a * smooth(prog(B.t, s('C12') - 0.1, s('C12') + 0.4)); if (wA <= 0) return;
    B.qhead('母题 ④：严禁消掉 Aᵀ！左乘 xᵀ 配范数 ‖Ax‖² = 0 秒杀！', wA);

    B.xcard('(⇒) Ax = 0 左乘 Aᵀ 立得 AᵀAx = 0（2 秒拿一半步骤分）', DX, DY - 185, 810, 74, wA, C.i, 23);
    B.answer('q4_ata', DX, DY - 20, 21, wA, { w: 820, h: 118, col: OK });
    B.xcard('推论红利：rank(AᵀA) = rank(A) ⇒ A 列满秩 ⇔ 正规方程 AᵀA 可逆！', DX, DY + 145, 810, 78, wA * gin(s('G03')), C.gpt, 23);
  }

  // ── 四大证明钥匙卡收尾 ──
  function shotOutro() {
    const a = B.win(s('C13') - 0.1, 1e9); if (a <= 0) return;
    B.qhead('6.4 秩与空间证明压轴 · 四把破题金钥匙', a, C.peri);
    [
      '🔑 ① AB = O  →  按列拆 B，证 R(B) ⊆ N(A) + 秩零化度定理',
      '🔑 ② r(A + B)  →  证 R(A + B) ⊆ R(A) + R(B) + 维数公式',
      '🔑 ③ 可逆阵保无关  →  设 ΣcᵢAxᵢ = 0，提 A 后左乘 A⁻¹ 脱外衣',
      '🔑 ④ N(A) = N(AᵀA)  →  反向左乘 xᵀ 写成 (Ax)ᵀ(Ax) = ‖Ax‖² = 0！',
    ].forEach((tx, i) => {
      B.xcard(tx, DX, DY - 180 + i * 95, 820, 74, a * gin(s('C13') + i * 0.4), i % 2 === 0 ? C.peri : OK, 22);
    });
  }

  function draw(t) {
    B.frame(t, () => { shotQ1(); shotQ2(); shotQ3(); shotQ4(); shotOutro(); });
  }
  return { TL, draw };
}
