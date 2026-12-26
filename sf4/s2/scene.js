// 期末分专题精讲 4 · 第 2 段 s2：一般方阵对角化 A = XDX⁻¹ 步步精讲（100% 纯 Canvas 2D，零叠字，零版权扫描图依赖）。
import { base, C, F, prog, smooth, smoother, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_explain', 'claude_point',
    'ds_ask', 'ds_shock', 'ds_proud',
    'gpt_cross', 'gpt_explain', 'gpt_point',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 4 · 特征值与对角化',
    title: '4.2 一般方阵对角化',
    hi: 3,
    en: 'DIAGONALIZATION A = XDX⁻¹',
    titleEnd: () => B.L('C03').s,
    titlePx: 74,
    lead: 1.8,
    pre: { C03: 0.25, C07: 0.25, C10: 0.25, C14: 0.25, C18: 0.25 },
    post: { C02: 0.25, C06: 0.25, G02: 0.25, C13: 0.25, G03: 0.25, C18: 0.25 },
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
    c3: s('C03'), c4: s('C04'), c5: s('C05'), d1: s('D01'), g1: s('G01'), c6: s('C06'),
    c7: s('C07'), c8: s('C08'), c9: s('C09'), g2: s('G02'),
    c10: s('C10'), c11: s('C11'), c12: s('C12'), c13: s('C13'),
    c14: s('C14'), d2: s('D02'), c15: s('C15'), c16: s('C16'), c17: s('C17'), g3: s('G03'),
    c18: s('C18'), d3: s('D03'),
  };

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('pop', T.c2, 0.26);
  TL.sfx('swoosh_in', T.c3, 0.3);
  TL.sfx('buzz', T.g1, 0.28);
  TL.sfx('ding_hi', T.c6, 0.3);
  TL.sfx('swoosh_in', T.c7, 0.3);
  TL.sfx('ding', T.c9, 0.28);
  TL.sfx('bell_soft', T.g2, 0.28);
  TL.sfx('swoosh_in', T.c10, 0.3);
  TL.sfx('ding_hi', T.c13, 0.32);
  TL.sfx('swoosh_in', T.c14, 0.3);
  TL.sfx('pop', T.c15, 0.28);
  TL.sfx('ding', T.c16, 0.3);
  TL.sfx('sparkle', T.g3, 0.34);
  TL.sfx('shimmer', T.c18, 0.32);
  TL.sfx('ding_hi', T.d3, 0.3);

  function shotIntro() {
    const a = B.win(T.c1, T.c3 - 0.15); if (a <= 0) return;
    B.qhead('一般方阵对角化 · 四步考场流水线', a * gin(T.c2), C.peri);
    [
      '1. 先观分块三角 / 行和，抢出免费特征值',
      '2. 解 (A − λI)x = 0，优先取整数特征向量',
      '3. X 的列顺序与 D 的特征值顺序严格锁死',
      '4. 先验 AX = XD 三秒防错，再用行变换求 X⁻¹',
    ].forEach((tx, i) => {
      B.xcard(tx, DX, DY - 180 + i * 95, 760, 74, a * gin(T.c2 + i * 0.4), i === 3 ? OK : C.i, 25);
    });
  }

  // 题 1：2015A Q10
  function shotQ1() {
    const a = B.win(T.c3 - 0.1, T.c7 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c4 - 0.2, T.c4 + 0.6));
    B.examCard('2015A 期末 · Q10 · 10 分', '分块下三角对角化', [
      'A = [[1, 0, 0], [−2, 1, 3], [1, 1, −1]]',
      '!分解为 A = X D X⁻¹。',
    ], a, { dock, ySide: 270, col: C.peri });

    const g1 = a * gin(T.c4);
    if (g1 > 0) {
      B.qhead('2015A Q10 · 第一行 (1,0,0) 直接拆出 λ₁ = 1！', g1, C.peri);
      B.card(DX, DY - 210, 740, 140, g1, C.i);
      texAt('q1_a', DX, DY - 210, 28, { alpha: g1 });

      const gBad = g1 * B.win(T.d1, T.c6 - 0.1);
      if (gBad > 0) {
        B.xcard('禁区：X 列序和 D 顺序绝不能放反！必须严格 AX = XD', DX, DY + 10, 760, 82, gBad * gin(T.g1), C.free, 25);
        B.cross(DX + 340, DY + 10, prog(B.t, T.g1, T.g1 + 0.4), gBad, 34);
      }

      const gX = g1 * gin(T.c5);
      if (gX > 0) {
        B.card(DX, DY + 165, 810, 165, gX, OK);
        texAt('q1_x', DX, DY + 165, 25, { alpha: gX, reveal: rv(T.c6, 1.4) });
      }
    }
  }

  // 题 2：2015B Q8 & Q9
  function shotQ2() {
    const a = B.win(T.c7 - 0.1, T.c10 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c8 - 0.2, T.c8 + 0.6));
    B.examCard('2015B Q8 · 10 分（同 模3 Q6）', '分块上三角特征空间', [
      'A = [[1, 2, 1], [0, 3, 1], [0, 5, −1]]',
      '!求全部特征值与对应特征空间。',
    ], a, { dock, ySide: 270, col: C.i });

    const g1 = a * gin(T.c8);
    if (g1 > 0) {
      B.qhead('2015B Q8 · 第一列白送 λ₁=1 与 e₁，右下块秒出 4, −2', g1, C.i);
      B.card(DX, DY - 195, 740, 140, g1, C.i);
      texAt('q2_a', DX, DY - 195, 28, { alpha: g1 });

      B.card(DX, DY + 15, 820, 108, g1 * gin(T.c9), OK);
      texAt('q2_es', DX, DY + 15, 23, { alpha: g1 * gin(T.c9), reveal: rv(T.c9, 1.8) });

      const gRec = g1 * gin(T.g2);
      if (gRec > 0) {
        B.recapCard('2015B Q9 · 同 2022A Q6', '速成版 x4', [
          '注意写清 Span 记号！2015B Q9 即 [[5,6],[-2,-2]]，速成 x4 已精讲',
        ], gRec, { y: DY + 215, w: 800 });
      }
    }
  }

  // 题 3：2023A Q3(c)
  function shotQ3() {
    const a = B.win(T.c10 - 0.1, T.c14 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c11 - 0.2, T.c11 + 0.6));
    B.examCard('2023A 期末 · Q3(c) · 18 分', '一题多用：奇异块秒出 λ=0', [
      'A = [[1, 1, 2], [0, 1, 1], [0, 2, 2]]',
      '!将 A 分解为 X D X⁻¹。',
    ], a, { dock, ySide: 270, col: OK });

    const g1 = a * gin(T.c11);
    if (g1 > 0) {
      B.qhead('2023A Q3(c) · 第一列送 λ=1，奇异块送 λ=0，迹送 λ=3', g1, OK);
      B.card(DX, DY - 205, 740, 140, g1, C.i);
      texAt('q3_a', DX, DY - 205, 28, { alpha: g1 });
      B.card(DX, DY + 55, 810, 165, g1 * gin(T.c12), OK);
      texAt('q3_x', DX, DY + 55, 25, { alpha: g1 * gin(T.c12), reveal: rv(T.c13, 1.5) });
      ctag('先验 AX = XD：三列精确伸缩 1 倍、3 倍、0 倍 ✓', DX, DY + 215, { px: 26, a: g1 * gin(T.c13), color: OK, font: F.serif });
    }
  }

  // 题 4：2024A Q3(c)
  function shotQ4() {
    const a = B.win(T.c14 - 0.1, T.c18 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c15 - 0.2, T.c15 + 0.6));
    B.examCard('2024A 期末 · Q3(c) · 20 分', '重根对角化与幂等彩蛋', [
      'A = [[2, −3, 1], [1, −2, 1], [1, −3, 2]]',
      '!分解 A = X D X⁻¹（藏二重根 λ=1）。',
    ], a, { dock, ySide: 270, col: C.peri });

    const g1 = a * gin(T.c15);
    if (g1 > 0) {
      B.qhead('2024A Q3(c) · 行和=0 捡 λ=0，A−I 秩=1 捡二重 λ=1', g1, C.peri);
      B.card(DX, DY - 200, 810, 145, g1, C.i);
      texAt('q4_a', DX, DY - 200, 26, { alpha: g1, reveal: rv(T.c16, 1.2) });
      B.card(DX, DY + 35, 820, 155, g1 * gin(T.c17), OK);
      texAt('q4_x', DX, DY + 35, 24, { alpha: g1 * gin(T.c17) });
      B.xcard('彩蛋：D = diag(0,1,1) 满足 D²=D ⇒ A²=A（幂等投影阵！）', DX, DY + 215, 780, 74, g1 * gin(T.g3), C.gpt, 24);
    }
  }

  function shotOutro() {
    const a = B.win(T.c18 - 0.1, 1e9); if (a <= 0) return;
    B.qhead('4.2 一般方阵对角化 · 考场套路卡', a, OK);
    B.card(DX, DY - 50, 810, 220, a, OK);
    ctag('① 先看分块三角和行和抢免费特征值', DX, DY - 115, { px: 26, a, color: C.ink });
    ctag('② 特征向量取整数列，X 与 D 列序严格对齐', DX, DY - 55, { px: 26, a, color: C.peri });
    ctag('③ 先验 AX = XD 再算 X⁻¹，重根必查零空间维数', DX, DY + 5, { px: 26, a, color: OK, font: F.serif });
    ctag('下一段 4.3：高次幂 Aᵏ 与 φ(A) 六大真题大满贯 →', DX, DY + 165, { px: 30, a: a * gin(T.d3), color: C.ds, font: F.serif });
  }

  function draw(t) {
    B.frame(t, () => { shotIntro(); shotQ1(); shotQ2(); shotQ3(); shotQ4(); shotOutro(); });
  }
  return { TL, draw };
}
