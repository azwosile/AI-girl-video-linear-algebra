// 期末分专题精讲 4 · 第 1 段 s1：特征多项式速算与性质秒杀（100% 纯 Canvas 2D，零叠字，零版权扫描图依赖）。
import { base, C, F, lerp, prog, smooth, smoother, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_explain', 'claude_point',
    'ds_confused', 'ds_ask', 'ds_happy', 'ds_proud',
    'gpt_point', 'gpt_explain',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 4 · 特征值与对角化',
    title: '4.1 特征多项式速算',
    hi: 3,
    en: 'CHARACTERISTIC POLYNOMIAL & SHORTCUTS',
    titleEnd: () => B.L('C03').s,
    titlePx: 74,
    lead: 1.8,
    pre: { C03: 0.25, C06: 0.25, C12: 0.25, C14: 0.25, C16: 0.25 },
    post: { C02: 0.25, C05: 0.25, G02: 0.25, D04: 0.2, G03: 0.25, C16: 0.25 },
    tail: 0.8,
    dir: {
      C: { x: 250, y: 1095, h: 470, in: [0.8, 1.5] },
      D: { x: 1738, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
      G: { x: 1716, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
    },
  });
  const { L, cue, TL, gin, rv, texAt, ctag } = B;
  const s = id => L(id).s;

  const T = {
    c1: s('C01'), d1: s('D01'), c2: s('C02'),
    c3: s('C03'), d2: s('D02'), c4: s('C04'), c5: s('C05'),
    c6: s('C06'), c7: s('C07'), c8: s('C08'), d3: s('D03'),
    g1: s('G01'), g1ok: cue('G01', '立得第三根'),
    c9: s('C09'), c10: s('C10'), c11: s('C11'), g2: s('G02'),
    c12: s('C12'), c13: s('C13'), d4: s('D04'),
    c14: s('C14'), c15: s('C15'), g3: s('G03'),
    c16: s('C16'), d5: s('D05'),
  };

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('pluck', T.d1, 0.25);
  TL.sfx('swoosh_in', T.c3, 0.3);
  TL.sfx('pop', T.c4, 0.28);
  TL.sfx('ding_hi', T.c5, 0.32);
  TL.sfx('swoosh_in', T.c6, 0.3);
  TL.sfx('ding', T.c7 + 1.0, 0.28);
  TL.sfx('pluck', T.d3, 0.25);
  TL.sfx('ding_hi', T.g1ok, 0.32);
  TL.sfx('pop', T.c11, 0.28);
  TL.sfx('swoosh_in', T.c12, 0.3);
  TL.sfx('ding_hi', T.c13 + 1.5, 0.32);
  TL.sfx('swoosh_in', T.c14, 0.3);
  TL.sfx('ding_hi', T.c15 + 1.0, 0.32);
  TL.sfx('bell_soft', T.g3, 0.28);
  TL.sfx('shimmer', T.c16, 0.32);
  TL.sfx('ding_hi', T.d5, 0.3);

  function shotIntro() {
    const a = B.win(T.c1, T.c3 - 0.15); if (a <= 0) return;
    B.card(DX, DY - 150, 740, 120, a * gin(T.c1 + 0.3), C.peri);
    ctag('11 / 11 套期末卷全考 · 常年占 15–25 分！', DX, DY - 150, { px: 32, a: a * gin(T.c1 + 0.3), color: C.peri, font: F.serif });
    ['定义代回 Ax = λx', '迹与行列式补全', '行列变换提公因式'].forEach((t, i) => {
      B.xcard(t, DX - 255 + i * 255, DY + 65, 235, 92, a * gin(T.c2 + i * 0.45), i === 1 ? OK : C.i, 23);
    });
  }

  // 题 1：2025 Q1(3)
  function shotQ1() {
    const a = B.win(T.c3 - 0.1, T.c6 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c4 - 0.2, T.c4 + 0.6));
    B.examCard('2025 期末 · Q1(3)', '已知特征向量反求参数', [
      'A = [[3, 1], [k, −1]]，(1, 1)ᵀ 为特征向量，',
      '!求参数 k 与对应特征值 λ。',
      '?套路：直接代回 Ax = λx！',
    ], a, { dock, ySide: 280 });

    const g1 = a * gin(T.c4);
    if (g1 > 0) {
      B.qhead('2025 Q1(3) · 定义式 Ax = λx 两行直出', g1, C.peri);
      B.card(DX, DY - 135, 760, 150, g1, C.i);
      texAt('q1_def', DX, DY - 135, 32, { alpha: g1, reveal: rv(T.c4, 1.5) });
      B.answer('q1_ans', DX, DY + 95, 29, g1 * gin(T.c5), { w: 760, h: 96, col: OK });
      ctag('双验：det A = −3 − 5 = −8 = 4 × (−2) ✓', DX, DY + 225, { px: 26, a: g1 * gin(T.c5 + 1.5), color: OK, font: F.serif });
    }
  }

  // 题 2 & 3：2024A Q1(10) & 2022A Q1(7) 姊妹题
  function shotQ23() {
    const a = B.win(T.c6 - 0.1, T.c12 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c7 - 0.2, T.c7 + 0.6));
    B.examCard('2024A Q1(10) · 2022A Q1(7)', '跨年同阵姊妹神题', [
      'A = [[1, −2, 2], [−2, −2, 4], [2, 4, −2]]',
      '2024A：求 λ₁ + λ₂ + λ₃',
      '!2022A：已知 A−2I 与 A+7I 奇异，求全部 λ',
    ], a, { dock, ySide: 290, col: C.i });

    const g1 = a * gin(T.c7);
    if (g1 > 0) {
      B.qhead('迹秒杀第三根 + 行变换提公因式双验！', g1, C.peri);
      B.card(DX, DY - 220, 790, 142, g1, C.i);
      texAt('q2_mat', DX, DY - 220, 27, { alpha: g1 });

      const gTr = g1 * gin(T.g1) * (1 - gin(T.c11 - 0.15));
      if (gTr > 0) {
        B.card(DX, DY - 15, 810, 96, gTr, OK);
        texAt('q2_tr', DX, DY - 15, 25, { alpha: gTr, reveal: rv(T.g1, 1.5) });
        B.xcard('双保险：A − 2I 三行成比例，rank = 1 ⇒ λ=2 至少二重根！', DX, DY + 145, 760, 78, gTr * gin(T.c9), C.peri, 24);
      }

      const gFac = g1 * gin(T.c11 - 0.15);
      if (gFac > 0) {
        B.card(DX, DY - 15, 780, 110, gFac, OK);
        ctag('R₂ + R₃ → (0, 2−λ, 2−λ) 提公因式，再 C₂ − C₃ 降阶：', DX, DY - 42, { px: 24, a: gFac, color: C.i, font: F.serif });
        texAt('q2_fac', DX, DY + 12, 30, { alpha: gFac, reveal: rv(T.c11, 1.5) });
        B.xcard('秘籍：只做倍加最安全，换行记变号，绝不盲展三次方程！', DX, DY + 150, 760, 74, gFac * gin(T.g2), C.gpt, 24);
      }
    }
  }

  // 题 4：2023A Q1(8)
  function shotQ4() {
    const a = B.win(T.c12 - 0.1, T.c14 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c13 - 0.2, T.c13 + 0.5));
    B.examCard('2023A 期末 · Q1(8)', '矩阵多项式行列式三秒秒杀', [
      '三阶矩阵 A 的特征值为 0, 1, 2，',
      '!求 det(A² − A + I)。',
    ], a, { dock, ySide: 270, col: OK });

    const g1 = a * gin(T.c13);
    if (g1 > 0) {
      B.qhead('两步铁律：φ(A) 特征值为 φ(λ) · det = 全部特征值乘积', g1, OK);
      B.answer('q4_det', DX, DY - 20, 25, g1, { w: 820, h: 112, col: OK });
      B.burst(DX, DY - 20, T.c13 + 1.5, OK, { r1: 210 });
      ctag('根本不必知道矩阵 A 的任何元素！', DX, DY + 135, { px: 28, a: g1 * gin(T.d4), color: C.ds, font: F.serif });
    }
  }

  // 题 5：2025 Q1(4)
  function shotQ5() {
    const a = B.win(T.c14 - 0.1, T.c16 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c15 - 0.2, T.c15 + 0.5));
    B.examCard('2025 期末 · Q1(4)', '相似矩阵平移后的秩', [
      'A 相似于 D = diag(−1, 0, 1)，',
      '!求 rank(A − 2I)。',
      '?变式：求 rank(A − I)？',
    ], a, { dock, ySide: 280, col: C.peri });

    const g1 = a * gin(T.c15);
    if (g1 > 0) {
      B.qhead('相似平移保持秩：A − cI ~ D − cI', g1, C.peri);
      B.answer('q5_sim', DX, DY - 90, 28, g1, { w: 780, h: 98, col: OK });
      B.card(DX, DY + 95, 780, 108, g1 * gin(T.g3), C.gpt);
      texAt('q5_var', DX, DY + 95, 28, { alpha: g1 * gin(T.g3) });
      ctag('撞上特征值 1 → 坍出 1 维零空间，秩降为 2！', DX, DY + 205, { px: 25, a: g1 * gin(T.g3 + 1.0), color: C.gpt, font: F.serif });
    }
  }

  // 套路卡收尾
  function shotOutro() {
    const a = B.win(T.c16 - 0.1, 1e9); if (a <= 0) return;
    B.qhead('4.1 特征多项式速算 · 考场套路卡', a, C.peri);
    [
      '① 已知特征向量反求参数 → 直接代回 Ax = λx',
      '② 已知部分特征值 → 用 Σλ = tr(A) 与 Πλ = det(A) 补全',
      '③ 求 det φ(A) → 直接连乘 φ(λᵢ)，绝不硬乘矩阵',
      '④ 相似阵求 rank(A − cI) → 直接看 diag(λᵢ − c) 非零元个数',
    ].forEach((tx, i) => {
      B.xcard(tx, DX, DY - 185 + i * 95, 790, 74, a * gin(T.c16 + i * 0.5), i % 2 === 0 ? C.peri : OK, 24);
    });
    ctag('下一段 4.2：一般方阵对角化 A = XDX⁻¹ 步步精讲 →', DX, DY + 235, { px: 30, a: a * gin(T.d5), color: C.ds, font: F.serif });
  }

  function draw(t) {
    B.frame(t, () => { shotIntro(); shotQ1(); shotQ23(); shotQ4(); shotQ5(); shotOutro(); });
  }
  return { TL, draw };
}
