// 期末分专题精讲 4 · 第 3 段 s3：高次幂 Aᵏ 与矩阵多项式 φ(A) 六大真题全覆盖（100% 纯 Canvas 2D，零叠字，零版权扫描图依赖）。
import { base, C, F, lerp, prog, smooth, smoother, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_explain', 'claude_point',
    'ds_happy', 'ds_shock', 'ds_proud',
    'gpt_cross',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 4 · 特征值与对角化',
    title: '4.3 高次幂与矩阵多项式',
    hi: 3,
    en: 'MATRIX POWERS & POLYNOMIALS',
    titleEnd: () => B.L('C03').s,
    titlePx: 72,
    lead: 1.8,
    pre: { C03: 0.25, C07: 0.25, C09: 0.25, G02: 0.25, C17: 0.25 },
    post: { C02: 0.25, C06: 0.25, D02: 0.25, C13: 0.25, C16: 0.25, C17: 0.25 },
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
    c1: s('C01'), c2: s('C02'),
    c3: s('C03'), c4: s('C04'), c5: s('C05'), c6: s('C06'),
    c7: s('C07'), c8: s('C08'), d1: s('D01'), g1: s('G01'), d2: s('D02'),
    c9: s('C09'), c10: s('C10'), c11: s('C11'), c12: s('C12'), c13: s('C13'),
    g2: s('G02'), c14: s('C14'), c15: s('C15'), c16: s('C16'),
    c17: s('C17'), d3: s('D03'),
  };

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('swoosh_in', T.c3, 0.3);
  TL.sfx('ding_hi', T.c6, 0.32);
  TL.sfx('swoosh_in', T.c7, 0.3);
  TL.sfx('crack', T.g1, 0.34);
  TL.sfx('sparkle', T.d2, 0.3);
  TL.sfx('swoosh_in', T.c9, 0.3);
  TL.sfx('pop', T.c10, 0.28);
  TL.sfx('ding_hi', T.c12 + 1.0, 0.32);
  TL.sfx('ding', T.c13 + 2.0, 0.28);
  TL.sfx('impact', T.g2, 0.32);
  TL.sfx('ding_hi', T.c14 + 1.5, 0.3);
  TL.sfx('pop', T.c15, 0.28);
  TL.sfx('pop', T.c16, 0.28);
  TL.sfx('shimmer', T.c17, 0.32);
  TL.sfx('ding_hi', T.d3, 0.3);

  function shotIntro() {
    const a = B.win(T.c1, T.c3 - 0.15); if (a <= 0) return;
    B.card(DX, DY - 130, 780, 120, a * gin(T.c1 + 0.3), C.peri);
    ctag('A⁶ · A⁷ · A¹⁰⁰ · A¹²² · A²⁰¹⁹  六大真题全覆盖！', DX, DY - 130, { px: 32, a: a * gin(T.c1 + 0.3), color: C.peri, font: F.serif });
    B.xcard('Aᵏ = X Dᵏ X⁻¹（乘方全落到对角线）', DX, DY + 35, 680, 78, a * gin(T.c2), OK, 28);
    B.xcard('φ(A) 特征值 / 行列式 → 直接代 φ(λ)，绝不硬乘！', DX, DY + 145, 740, 78, a * gin(T.c2 + 1.0), C.i, 26);
  }

  // 题 1：2020A Q3(3) A^6
  function shotQ1() {
    const a = B.win(T.c3 - 0.1, T.c7 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c4 - 0.2, T.c4 + 0.6));
    B.examCard('2020A 期末 · Q3(3) · 15 分', '下三角对角化与 A⁶', [
      'A = [[1, 0, 0], [0, 1, 0], [1, 1, 2]]',
      '!(a) 对角化 A = X D X⁻¹；(b) 求 A⁶。',
    ], a, { dock, ySide: 270, col: C.peri });

    const g1 = a * gin(T.c4);
    if (g1 > 0) {
      B.qhead('2020A Q3(3) · 下三角直读 λ = 1, 1, 2 → A⁶ = [[1,0,0],[0,1,0],[63,63,64]]', g1, C.peri);
      B.card(DX, DY - 180, 820, 150, g1, C.i);
      texAt('q1_xd', DX, DY - 180, 24, { alpha: g1, reveal: rv(T.c5, 1.4) });
      B.answer('q1_a6', DX, DY + 70, 26, g1 * gin(T.c6), { w: 800, h: 160, col: OK });
      ctag('通项：左下 2ᵏ − 1，右下 2ᵏ；代 k = 1 还原 A ✓', DX, DY + 225, { px: 25, a: g1 * gin(T.c6 + 1.5), color: OK, font: F.serif });
    }
  }

  // 题 2：2021A Q7 A^7 = A 彩蛋
  function shotQ2() {
    const a = B.win(T.c7 - 0.1, T.c9 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c8 - 0.2, T.c8 + 0.6));
    B.examCard('2021A 期末 · Q7 · 12 分', '神仙彩蛋：A⁷ 直接等于 A！', [
      'A = [[1, 0, 0], [1, 1, −1], [1, 2, −2]]',
      '!(1) 特征空间 (2) XDX⁻¹ (3) 求 A⁷。',
    ], a, { dock, ySide: 270, col: OK });

    const g1 = a * gin(T.c8);
    if (g1 > 0) {
      B.qhead('2021A Q7 · 算 Dᵏ 前先盯一眼对角线！', g1, OK);
      B.card(DX, DY - 185, 760, 145, g1, C.i);
      texAt('q2_xd', DX, DY - 185, 28, { alpha: g1 });

      const gBad = g1 * B.win(T.d1, T.g1 + 0.3);
      if (gBad > 0) {
        B.xcard('硬把三个 3×3 矩阵乘起来？停手！', DX, DY + 25, 620, 76, gBad, C.free, 28);
        B.cross(DX, DY + 25, prog(B.t, T.g1, T.g1 + 0.35), gBad, 40);
      }

      const gOk = g1 * gin(T.g1 + 0.2);
      if (gOk > 0) {
        B.answer('q2_a7', DX, DY + 65, 25, gOk, { w: 820, h: 112, col: OK });
        B.burst(DX, DY + 65, T.g1 + 0.3, OK, { r1: 220 });
        ctag('1⁷ = 1, 0⁷ = 0, (−1)⁷ = −1 ⇒ 一秒不乘直接抄回 A！', DX, DY + 205, { px: 26, a: gOk * gin(T.d2), color: C.ds, font: F.serif });
      }
    }
  }

  // 题 3：模1 Q5 实对称谱投影避根号算 A^122
  function shotQ3() {
    const a = B.win(T.c9 - 0.1, T.g2 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c10 - 0.2, T.c10 + 0.6));
    B.examCard('模拟卷一 · Q5 · 20 分综合', '谱投影免根号秒算 A¹²²', [
      'A = [[−3, 2, 4], [2, −6, 2], [4, 2, −3]]',
      '!求 QᵀAQ=D、判正定、算 A¹²² 与 A²−A 特征值。',
    ], a, { dock, ySide: 280, col: C.peri });

    const g1 = a * gin(T.c10);
    if (g1 > 0) {
      B.qhead('模1 Q5 · 谱投影 Aᵏ = 2ᵏ q₁q₁ᵀ + (−7)ᵏ(I − q₁q₁ᵀ) 零根号！', g1, C.peri);
      B.card(DX, DY - 210, 820, 145, g1, C.i);
      texAt('q3_a', DX, DY - 210, 24, { alpha: g1 });

      const gPow = g1 * gin(T.c12);
      if (gPow > 0) {
        B.card(DX, DY + 10, 810, 155, gPow, OK);
        texAt('q3_p', DX, DY + 10, 26, { alpha: gPow, reveal: rv(T.c12, 1.8) });
        B.card(DX, DY + 175, 780, 86, gPow * gin(T.c13), C.peri);
        texAt('q3_phi', DX, DY + 175, 27, { alpha: gPow * gin(T.c13) });
      }
    }
  }

  // 串联三强题 + 2018A 民间错答勘误
  function shotTrio() {
    const a = B.win(T.g2 - 0.1, T.c17 - 0.15); if (a <= 0) return;
    B.qhead('高频正卷三连串联 + 2018A 民间错答案勘误！', a, C.free);

    B.card(DX, DY - 185, 820, 148, a, C.free);
    ctag('2018A Q6 重点勘误：手写答案误算 58953 ✗ → 精确正解 56847 ✓', DX, DY - 225, { px: 25, a, color: C.free, font: F.serif });
    texAt('q4_err', DX, DY - 155, 24, { alpha: a * gin(T.c14), reveal: rv(T.c14, 1.6) });

    B.card(DX, DY + 45, 820, 128, a * gin(T.c15), OK);
    ctag('2018B Q3（λ=−1,−2,0）& 2022A Q6（对合阵 X⁻¹=X）', DX, DY + 8, { px: 25, a: a * gin(T.c15), color: OK, font: F.serif });
    texAt('q5_sum', DX, DY + 66, 26, { alpha: a * gin(T.c15) });

    ctag('完整步步展开见速成版第四段 sfx/x4，一律代 k = 1 验回原阵！', DX, DY + 205, { px: 25, a: a * gin(T.c16), color: C.i, font: F.serif });
  }

  function shotOutro() {
    const a = B.win(T.c17 - 0.1, 1e9); if (a <= 0) return;
    B.qhead('4.3 高次幂与矩阵多项式 · 考场套路卡', a, C.peri);
    B.card(DX, DY - 50, 820, 220, a, OK);
    ctag('① 先看 Dᵏ 有无 0 / ±1 捷径（如 A⁷ = A）', DX, DY - 115, { px: 26, a, color: OK, font: F.serif });
    ctag('② 实对称二重根用谱投影避开根号，通项必代 k=1 或 2 验算', DX, DY - 55, { px: 24, a, color: C.ink });
    ctag('③ φ(A) 绝不硬乘矩阵，直代 φ(λ) 并紧盯奇偶次正负号！', DX, DY + 5, { px: 25, a, color: C.peri });
    ctag('下一段 4.4：已知特征值反推子空间、秩与相似 →', DX, DY + 170, { px: 30, a: a * gin(T.d3), color: C.ds, font: F.serif });
  }

  function draw(t) {
    B.frame(t, () => { shotIntro(); shotQ1(); shotQ2(); shotQ3(); shotTrio(); shotOutro(); });
  }
  return { TL, draw };
}
