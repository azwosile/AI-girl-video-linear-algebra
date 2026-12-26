// 期末分专题精讲 6 · 第 1 段 s1：期末中的含参方程组与矩阵方程（100% 纯 Canvas 2D，零叠字，零版权扫描图依赖）。
import { base, C, F, prog, smooth, smoother, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'ds_confused', 'claude_explain', 'claude_point',
    'gpt_explain', 'ds_ask', 'gpt_cross', 'ds_shock',
    'gpt_point', 'ds_think',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 6 · 综合、等价与秩证明',
    title: '6.1 含参方程与矩阵方程',
    hi: 3,
    en: 'PARAMETRIC & MATRIX EQUATIONS',
    titleEnd: () => B.L('C03').s,
    titlePx: 68,
    lead: 1.8,
    pre: { C03: 0.25, C05: 0.25, C08: 0.25, C11: 0.25, C14: 0.25 },
    post: { C02: 0.25, G01: 0.25, C07: 0.25, G03: 0.25, C13: 0.25 },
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
  TL.sfx('pluck', s('D01'), 0.25);
  TL.sfx('pop', s('C02'), 0.28);
  TL.sfx('swoosh_in', s('C03'), 0.3);
  TL.sfx('ding_hi', s('G01'), 0.32);
  TL.sfx('swoosh_in', s('C05'), 0.3);
  TL.sfx('crack', s('G02'), 0.32);
  TL.sfx('ding_hi', s('C07'), 0.32);
  TL.sfx('swoosh_in', s('C08'), 0.3);
  TL.sfx('sting', s('C10'), 0.3);
  TL.sfx('sparkle', s('G03'), 0.3);
  TL.sfx('swoosh_in', s('C11'), 0.3);
  TL.sfx('sparkle', s('C12'), 0.3);
  TL.sfx('ding_hi', s('C13'), 0.32);
  TL.sfx('bell_soft', s('C14'), 0.3);
  TL.sfx('shimmer', L('C14').e + 0.1, 0.35);

  // ── 开场：Ch1-Ch3 期中比重警示 + SF6 路线 ──
  function shotIntro() {
    const a = B.win(s('C01'), s('C03') - 0.15); if (a <= 0) return;
    B.card(DX, DY - 195, 810, 115, a * gin(s('C01') + 0.2), C.peri);
    ctag('铁事实：期末卷中 Ch1–Ch3 期中内容仍固定占 25–35 分！', DX, DY - 195, { px: 27, a: a * gin(s('C01') + 0.2), color: C.peri, font: F.serif });
    ['6.1 含参/矩阵方程', '6.2 四空间/RREF', '6.3 等价PAQ/r(A*)', '6.4 秩证明压轴', '6.5 SVD/数值导航'].forEach((tx, i) => {
      B.xcard(tx, DX - 312 + i * 156, DY - 25, 148, 78, a * gin(s('C02') + i * 0.2), i === 0 ? C.peri : C.i, 17);
    });
    B.xcard('本段四连刷：2025 Q1(1) · 2021A Q2 · 2018A Q2 · 2025 Q3(1) 分块速算', DX, DY + 135, 810, 86, a * gin(s('C02')), OK, 24);
  }

  // ── 题 1：2025 Q1(1) ──
  function shotQ1() {
    const a = B.win(s('C03') - 0.1, s('C05') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C04') - 0.25, s('C04') + 0.45));
    B.examCard('2025 期末 · Q1(1)', '含参无穷解两步秒杀', [
      'A = [[1, 2, 3], [2, 1, 3], [1, 0, x]]，b = (1, 2, y)ᵀ',
      '!已知 Ax = b 有无穷多解，求 x + y',
    ], a, { dock, col: C.peri });

    const wA = a * smooth(prog(B.t, s('C04') - 0.1, s('C04') + 0.4)); if (wA <= 0) return;
    B.qhead('2025 Q1(1)：先 det A = 0 定 x，再进增广阵消元定 y！', wA);

    B.xcard('增广行消元：R₂ − 2R₁ = (0, −3, −3 | 0)，R₃ − R₁ = (0, −2, −2 | y − 1)', DX, DY - 135, 820, 82, wA * gin(s('G01')), C.i, 22);
    B.answer('q1_det', DX, DY + 45, 22, wA, { w: 820, h: 115, col: OK });
  }

  // ── 题 2：2021A Q2（10 分）──
  function shotQ2() {
    const a = B.win(s('C05') - 0.1, s('C08') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C06') - 0.25, s('C06') + 0.45));
    B.examCard('2021A 期末 · Q2 · 10 分', '含参三元方程组求全部解', [
      '−x₁ − 4x₂ + x₃ = 1，  λx₂ − 3x₃ = 3',
      'x₁ + 3x₂ + (λ + 1)x₃ = 0',
      '!求 λ 使方程组有无穷多解，并写出全部通解',
    ], a, { dock, col: C.i });

    const wA = a * smooth(prog(B.t, s('C06') - 0.1, s('C06') + 0.4)); if (wA <= 0) return;
    B.qhead('2021A Q2：两个临界值必逐一代增广阵检验相容性！', wA);

    B.card(DX, DY - 190, 820, 96, wA, C.peri);
    texAt('q2_det', DX, DY - 190, 20, { alpha: wA, reveal: rv(s('C06'), 1.2) });

    B.xcard('λ = 1 ⇒ 末行出现 0 = 4（矛盾淘汰 ✗）；  λ = −3 ⇒ 末行全零（唯一真解 ✓）', DX, DY - 55, 820, 76, wA * gin(s('G02')), C.free, 22);
    B.answer('q2_sol', DX, DY + 115, 24, wA * gin(s('C07')), { w: 780, h: 160, col: OK });
  }

  // ── 题 3：2018A Q2（20 分 + 一字变式）──
  function shotQ3() {
    const a = B.win(s('C08') - 0.1, s('C11') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C09') - 0.25, s('C09') + 0.45));
    B.examCard('2018A 期末 · Q2 · 20 分', '含参线性表示三情形 + 变式', [
      'α₁=(1,−1,1)ᵀ, α₂=(1,t,1)ᵀ, α₃=(t,1,2)ᵀ, β=(4,t²,−4)ᵀ',
      '!(1) 唯一表示；(2) 不可表示；(3) 不唯一表示与 S⊥',
    ], a, { dock, col: C.free });

    const wA = a * smooth(prog(B.t, s('C09') - 0.1, s('C09') + 0.4)); if (wA <= 0) return;
    B.qhead('2018A Q2：真卷两临界点皆矛盾无解 + β₃=+4 变式演练', wA);

    B.card(DX, DY - 175, 820, 102, wA, C.free);
    texAt('q3_det', DX, DY - 175, 20, { alpha: wA, reveal: rv(s('C10'), 1.2) });
    B.xcard('原卷实测：(1) t ≠ −1 且 t ≠ 2；(2) t = −1 或 t = 2；(3) 无解空集 ✓', DX, DY - 40, 820, 74, wA * gin(s('C10')), C.peri, 22);
    B.answer('q3_var', DX, DY + 115, 20, wA * gin(s('G03')), { w: 820, h: 112, col: OK });
  }

  // ── 题 4：2025 Q3(1) 分块矩阵方程速算 ──
  function shotQ4() {
    const a = B.win(s('C11') - 0.1, s('C14') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C12') - 0.25, s('C12') + 0.45));
    B.examCard('2025 期末 · Q3(1)', '四阶分块对角阵方程 30 秒速算', [
      'A = diag(I₂, [[3, 1], [1, 3]])',
      'B = [[0, 0], [0, 0], [5, −1], [3, 3]]',
      '!求 4×2 矩阵 X 使 AX = B',
    ], a, { dock, col: OK });

    const wA = a * smooth(prog(B.t, s('C12') - 0.1, s('C12') + 0.4)); if (wA <= 0) return;
    B.qhead('2025 Q3(1)：绝不硬算 4×4 求逆！分块降成 2×2 秒杀！', wA);

    B.xcard('I₂ X₁ = O ⇒ X₁ = O（上半块全零）；仅需解右下二阶块 A₂ X₂ = B₂！', DX, DY - 190, 810, 80, wA, C.i, 23);
    B.answer('q4_blk', DX, DY + 35, 20, wA * gin(s('C13')), { w: 820, h: 205, col: OK });
  }

  // ── 套路卡收尾 ──
  function shotOutro() {
    const a = B.win(s('C14') - 0.1, 1e9); if (a <= 0) return;
    B.qhead('6.1 含参方程组与矩阵方程 · 考场速算双卡', a, C.peri);
    [
      '① 含参方程组：先算 det A = 0 锁定全部临界点，逐个代进增广阵比秩！',
      '② 真题遇到“全部临界点皆矛盾无解”，复核秩不等式后大胆写无解！',
      '③ 高阶矩阵方程 AX = B：先扫零块拆成分块对角/三角阵，降成 2×2 速求逆！',
      '④ 算完顺手取特解 t = 0 或乘回 A 验证，10 秒锁死 100% 满分！',
    ].forEach((tx, i) => {
      B.xcard(tx, DX, DY - 180 + i * 95, 820, 74, a * gin(s('C14') + i * 0.4), i % 2 === 0 ? C.peri : OK, 22);
    });
  }

  function draw(t) {
    B.frame(t, () => { shotIntro(); shotQ1(); shotQ2(); shotQ3(); shotQ4(); shotOutro(); });
  }
  return { TL, draw };
}
