// 期末分专题精讲 4 · 第 6 段 s6：特征值核心证明题精讲与 SF4 总收束（100% 纯 Canvas 2D，零叠字，零版权扫描图依赖）。
import { base, C, F, prog, smooth, smoother, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_explain', 'claude_point',
    'ds_ask', 'ds_proud',
    'gpt_explain', 'gpt_point', 'gpt_cross',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 4 · 特征值与对角化',
    title: '4.6 特征值核心证明',
    hi: 3,
    en: 'EIGENVALUE PROOFS & WRAP-UP',
    titleEnd: () => B.L('C02').s,
    titlePx: 74,
    lead: 1.8,
    pre: { C02: 0.25, C07: 0.25, C10: 0.25, C15: 0.3 },
    post: { C01: 0.2, C06: 0.25, G01: 0.25, G03: 0.25, C15: 0.25 },
    tail: 0.9,
    dir: {
      C: { x: 250, y: 1095, h: 470, in: [0.8, 1.5] },
      D: { x: 1738, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
      G: { x: 1716, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
    },
  });
  const { L, cue, TL, gin, rv, texAt, ctag } = B;
  const s = id => L(id).s;

  const T = {
    c1: s('C01'),
    c2: s('C02'), c3: s('C03'), c4: s('C04'), c5: s('C05'), c6: s('C06'),
    c7: s('C07'), d1: s('D01'), c8: s('C08'), c9: s('C09'), g1: s('G01'),
    c10: s('C10'), c11: s('C11'), c12: s('C12'), c13: s('C13'), c14: s('C14'),
    d2: s('D02'), g2: s('G02'), g3: s('G03'),
    c15: s('C15'), d3: s('D03'),
  };

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('swoosh_in', T.c2, 0.3);
  TL.sfx('pop', T.c3, 0.28);
  TL.sfx('pop', T.c4, 0.28);
  TL.sfx('ding_hi', T.c6 + 1.0, 0.32);
  TL.sfx('swoosh_in', T.c7, 0.3);
  TL.sfx('ding_hi', T.c9 + 0.5, 0.32);
  TL.sfx('bell_soft', T.g1, 0.28);
  TL.sfx('swoosh_in', T.c10, 0.3);
  TL.sfx('pop', T.c12, 0.28);
  TL.sfx('ding_hi', T.c14, 0.32);
  TL.sfx('pop', T.g2, 0.28);
  TL.sfx('buzz', T.g3, 0.25);
  TL.sfx('sparkle', T.c15, 0.34);
  TL.sfx('swell', T.d3, 0.32);

  // 证明 1：可逆 ⇔ λᵢ ≠ 0 与 1/λ
  function shotP1() {
    const a = B.win(T.c2 - 0.1, T.c7 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c3 - 0.2, T.c3 + 0.6));
    B.examCard('2025 Q7(2) · 2024A Q6 · 模2 Q7', '证明一：可逆 ⇔ λᵢ ≠ 0 与 1/λ', [
      '(1) 证明 A 可逆 ⇔ 所有特征值 λᵢ ≠ 0；',
      '!(2) 若 A 可逆，证 1/λ 是 A⁻¹ 的特征值。',
    ], a, { dock, ySide: 270, col: C.peri });

    const g1 = a * gin(T.c3);
    if (g1 > 0) {
      B.qhead('第一问两条满分证法 + 第二问必标 λ ≠ 0、x ≠ 0！', g1, C.peri);
      B.card(DX, DY - 230, 810, 96, g1, C.i);
      ctag('路线一（定义式）', DX - 300, DY - 255, { px: 20, a: g1, color: C.i });
      texAt('p1_def', DX, DY - 215, 25, { alpha: g1 });

      B.card(DX, DY - 95, 810, 108, g1 * gin(T.c4), OK);
      ctag('路线二（行列式）', DX - 300, DY - 125, { px: 20, a: g1 * gin(T.c4), color: OK });
      texAt('p1_det', DX, DY - 85, 27, { alpha: g1 * gin(T.c4) });

      B.answer('p1_inv', DX, DY + 95, 26, g1 * gin(T.c5), { w: 820, h: 120, col: C.peri });
      ctag('采分点：左乘 A⁻¹ 后除以 λ，必须显式交代 λ ≠ 0！', DX, DY + 225, { px: 25, a: g1 * gin(T.c6), color: C.free, font: F.serif });
    }
  }

  // 证明 2：2019B Q3(2) A^{-1} 也可对角化
  function shotP2() {
    const a = B.win(T.c7 - 0.1, T.c10 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c8 - 0.2, T.c8 + 0.6));
    B.examCard('2019B 期末 · Q3(2) · 10 分', '证明二：A 可对角化 ⇒ A⁻¹ 也可对角化', [
      'A 可逆且特征向量 ξ₁, …, ξₙ 线性无关，',
      '!证明 A⁻¹ 也可对角化！',
    ], a, { dock, ySide: 270, col: OK });

    const g1 = a * gin(T.c8);
    if (g1 > 0) {
      B.qhead('穿脱袜子法则两行秒杀：A⁻¹ = X D⁻¹ X⁻¹', g1, OK);
      B.answer('p2_diag', DX, DY - 95, 29, g1 * gin(T.c9 - 0.3), { w: 810, h: 112, col: OK });
      ctag('过渡矩阵 X 原封不动，特征值全部取倒数！', DX, DY + 20, { px: 26, a: g1 * gin(T.c9 + 0.8), color: C.peri, font: F.serif });

      B.card(DX, DY + 165, 820, 140, g1 * gin(T.g1), C.gpt);
      texAt('p2_ex', DX, DY + 165, 23, { alpha: g1 * gin(T.g1) });
    }
  }

  // 证明 3：2019B Q6(2) 相异特征值特征向量线性无关
  function shotP3() {
    const a = B.win(T.c10 - 0.1, T.c15 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c11 - 0.2, T.c11 + 0.6));
    B.examCard('2019B 期末 · Q6(2) · 10 分', '证明三：相异特征值特征向量无关', [
      'ξ₁, ξ₂ 为 A 对应于 λ₁ ≠ λ₂ 的特征向量，',
      '!证明 ξ₁, ξ₂ 线性无关（及 k 个推广）。',
    ], a, { dock, ySide: 270, col: C.i });

    const g1 = a * gin(T.c11);
    if (g1 > 0) {
      B.qhead('标准套路：列组合式 → 左乘 A → (②) − λ₁(①) 消元！', g1, C.i);
      B.card(DX, DY - 200, 680, 145, g1, C.i);
      texAt('p3_sys', DX, DY - 200, 29, { alpha: g1, reveal: rv(T.c12, 1.4) });

      B.answer('p3_sub', DX, DY - 15, 24, g1 * gin(T.c13), { w: 820, h: 98, col: OK });

      B.xcard('推广到 k 个：左乘 A 减 λ_k 倍原式 + 数学归纳法满级通杀！', DX, DY + 125, 780, 74, g1 * gin(T.g2), C.gpt, 24);
      B.xcard('三大隐藏踩分点：λ≠0 · ξᵢ≠0 · 不同 λ 特征向量之和不再是特征向量', DX, DY + 230, 810, 74, g1 * gin(T.g3), C.free, 23);
    }
  }

  // SF4 全集收官
  function shotBye() {
    const a = B.win(T.c15 - 0.1, 1e9); if (a <= 0) return;
    ctag('期末专题四 · 全六段通关！', DX, DY - 195, { px: 60, a: a * gin(T.c15), color: C.peri, font: F.serif });
    B.burst(DX, DY - 195, T.c15 + 0.15, C.peri, { r1: 260, n: 22 });
    const rows = [
      '4.1 迹/det/提公因式速算 · 4.2 A = XDX⁻¹ 步步规范',
      '4.3 Aᵏ 捷径与 φ(A) 直代 · 4.4 特征值反推 N(A)/R(A)',
      '4.5 亏损重数三步判据 · 4.6 可逆/倒数/相异无关证明',
    ];
    rows.forEach((r, i) => {
      B.xcard(r, DX, DY - 75 + i * 82, 790, 64, a * gin(T.c15 + 0.4 + i * 0.4), i === 2 ? OK : C.i, 24);
    });
    ctag('下一集 · 专题五：实对称、二次型、正定与拉格朗日配方法 →', DX, DY + 215, { px: 28, a: a * gin(T.d3), color: OK, font: F.serif });
  }

  function draw(t) {
    B.frame(t, () => { shotP1(); shotP2(); shotP3(); shotBye(); });
  }
  return { TL, draw };
}
