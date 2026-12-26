// 期末分专题精讲 4 · 第 4 段 s4：已知特征值反推子空间、秩与相似（100% 纯 Canvas 2D，零叠字，零版权扫描图依赖）。
import { base, C, F, prog, smooth, smoother, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_explain', 'claude_point',
    'ds_confused', 'ds_happy', 'ds_ask', 'ds_proud',
    'gpt_cross', 'gpt_explain',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 4 · 特征值与对角化',
    title: '4.4 反推子空间与秩',
    hi: 3,
    en: 'SUBSPACES & RANK FROM EIGENVALUES',
    titleEnd: () => B.L('C03').s,
    titlePx: 74,
    lead: 1.8,
    pre: { C03: 0.25, C08: 0.25, C10: 0.25, C13: 0.25 },
    post: { C02: 0.25, G01: 0.25, G02: 0.25, C12: 0.25, C13: 0.25 },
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
    c3: s('C03'), c4: s('C04'), c5: s('C05'), c6: s('C06'), c7: s('C07'), g1: s('G01'),
    c8: s('C08'), d2: s('D02'), c9: s('C09'), g2: s('G02'),
    c10: s('C10'), c11: s('C11'), d3: s('D03'), g3: s('G03'), c12: s('C12'),
    c13: s('C13'), d4: s('D04'),
  };

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('pluck', T.d1, 0.25);
  TL.sfx('pop', T.c2, 0.28);
  TL.sfx('swoosh_in', T.c3, 0.3);
  TL.sfx('pop', T.c6, 0.3);
  TL.sfx('ding_hi', T.c7, 0.32);
  TL.sfx('buzz', T.g1, 0.26);
  TL.sfx('swoosh_in', T.c8, 0.3);
  TL.sfx('ding_hi', T.c9, 0.3);
  TL.sfx('swoosh_in', T.c10, 0.3);
  TL.sfx('buzz', T.g3, 0.3);
  TL.sfx('ding', T.c12, 0.28);
  TL.sfx('shimmer', T.c13, 0.32);
  TL.sfx('ding_hi', T.d4, 0.3);

  function shotIntro() {
    const a = B.win(T.c1, T.c3 - 0.15); if (a <= 0) return;
    B.qhead('两句黄金翻译：打通特征空间与基本子空间', a * gin(T.c2), C.peri);
    B.card(DX - 210, DY, 370, 210, a * gin(T.c2), C.peri);
    ctag('λ = 0 特征向量', DX - 210, DY - 55, { px: 26, a: a * gin(T.c2), color: C.peri, font: F.serif });
    ctag('Av = 0', DX - 210, DY + 5, { px: 34, a: a * gin(T.c2), color: C.ink, font: F.serif });
    ctag('天生住在零空间 N(A)', DX - 210, DY + 62, { px: 23, a: a * gin(T.c2), color: C.inkMid });

    B.card(DX + 210, DY, 370, 210, a * gin(T.c2 + 1.0), OK);
    ctag('λ ≠ 0 特征向量', DX + 210, DY - 55, { px: 26, a: a * gin(T.c2 + 1.0), color: OK, font: F.serif });
    ctag('u = A(u / λ)', DX + 210, DY + 5, { px: 34, a: a * gin(T.c2 + 1.0), color: C.ink, font: F.serif });
    ctag('天生住在列空间 R(A)', DX + 210, DY + 62, { px: 23, a: a * gin(T.c2 + 1.0), color: C.inkMid });
  }

  // 题 1：2018A Q3
  function shotQ1() {
    const a = B.win(T.c3 - 0.1, T.c8 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c4 - 0.2, T.c4 + 0.6));
    B.examCard('2018A 期末 · Q3 · 10 分', '无具体数字反推 N(A) 与 R(A)', [
      '三阶矩阵 A 特征值为 −1, 0, 1，',
      '对应特征向量为 u, v, w，',
      '!描述 N(A) 与 R(A)。',
    ], a, { dock, ySide: 280, col: C.peri });

    const g1 = a * gin(T.c4);
    if (g1 > 0) {
      B.qhead('2018A Q3 · 包含关系 + 秩–零化度维数夹逼！', g1, C.peri);
      B.card(DX, DY - 245, 660, 82, g1, C.i);
      texAt('q1_def', DX, DY - 245, 32, { alpha: g1 });

      B.card(DX, DY - 105, 810, 96, g1 * gin(T.c6), OK);
      texAt('q1_rn', DX, DY - 105, 25, { alpha: g1 * gin(T.c6), reveal: rv(T.c6, 1.4) });

      B.answer('q1_ans', DX, DY + 60, 30, g1 * gin(T.c7), { w: 780, h: 98, col: OK });
      B.xcard('评分点：漏写“秩–零化度夹逼锁死维数”会扣 3–4 分！', DX, DY + 215, 760, 76, g1 * gin(T.g1), C.free, 24);
    }
  }

  // 题 2：2021A Q1(5)
  function shotQ2() {
    const a = B.win(T.c8 - 0.1, T.c10 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.d2 - 0.2, T.d2 + 0.6));
    B.examCard('2021A 期末 · Q1(5) · 填空', '列关系直读零解与 λ = 0', [
      '3×3 矩阵 A = (a₁, a₂, a₃)，',
      'a₁ + 3a₂ − a₃ = 0，',
      '!求 Ax=0 的一个解与 A 的一个特征值。',
    ], a, { dock, ySide: 280, col: OK });

    const g1 = a * gin(T.d2);
    if (g1 > 0) {
      B.qhead('列线性组合 → 矩阵乘向量 → 直接爆出 λ = 0', g1, OK);
      B.card(DX, DY - 85, 810, 150, g1, OK);
      texAt('q2_col', DX, DY - 85, 28, { alpha: g1, reveal: rv(T.d2, 1.5) });
      B.xcard('第一空填 (1, 3, −1)ᵀ（别填零向量！） · 第二空填 λ = 0', DX, DY + 115, 760, 78, g1 * gin(T.c9), C.gpt, 25);
    }
  }

  // 题 3：2025 Q1(4) 拓展 + [[0,1],[0,0]] 排雷
  function shotQ3() {
    const a = B.win(T.c10 - 0.1, T.c13 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c11 - 0.2, T.c11 + 0.6));
    B.examCard('2025 Q1(4) · 深度拓展', '秩与非零特征值个数的边界', [
      'A ~ diag(−1, 0, 1)，',
      '!任意 rank(A − cI) 一眼报数；',
      '?一般矩阵的秩都等于非零特征值个数吗？',
    ], a, { dock, ySide: 280, col: C.i });

    const g1 = a * gin(T.c11);
    if (g1 > 0) {
      B.qhead('避雷：“秩 = 非零特征值个数”仅限可对角化矩阵！', g1, C.free);
      B.card(DX, DY - 235, 760, 86, g1, C.i);
      texAt('q3_sim', DX, DY - 235, 30, { alpha: g1 });

      const gBad = g1 * gin(T.g3);
      if (gBad > 0) {
        B.card(DX, DY - 50, 780, 132, gBad, C.free);
        texAt('q3_bad', DX, DY - 50, 29, { alpha: gBad });
        B.stamp(DX + 305, DY - 50, false, gin(T.g3, 0.35), gBad, '✗ 反例');
      }
      B.answer('q3_rk', DX, DY + 150, 30, g1 * gin(T.c12), { w: 760, h: 94, col: OK });
      ctag('永远精确：rank(A) = n − 零特征值的几何重数！', DX, DY + 245, { px: 25, a: g1 * gin(T.c12 + 0.8), color: OK, font: F.serif });
    }
  }

  function shotOutro() {
    const a = B.win(T.c13 - 0.1, 1e9); if (a <= 0) return;
    B.qhead('4.4 反推子空间与秩 · 考场套路卡', a, C.peri);
    B.card(DX, DY - 50, 820, 220, a, OK);
    ctag('① λ=0 住进 N(A)，λ≠0 住进 R(A)，必用秩–零化度夹死维数', DX, DY - 115, { px: 24, a, color: C.ink });
    ctag('② 列线性关系直接读出 Ax=0 非零解与特征值 λ=0', DX, DY - 55, { px: 25, a, color: C.peri });
    ctag('③ “秩 = 非零 λ 个数”仅限可对角化，反例 [[0,1],[0,0]]！', DX, DY + 5, { px: 25, a, color: C.free, font: F.serif });
    ctag('下一段 4.5：亏损矩阵与代数 / 几何重数陷阱 →', DX, DY + 170, { px: 30, a: a * gin(T.d4), color: C.ds, font: F.serif });
  }

  function draw(t) {
    B.frame(t, () => { shotIntro(); shotQ1(); shotQ2(); shotQ3(); shotOutro(); });
  }
  return { TL, draw };
}
