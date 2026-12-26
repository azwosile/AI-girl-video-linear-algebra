// 期末分专题精讲 4 · 第 5 段 s5：亏损矩阵与代数/几何重数陷阱（100% 纯 Canvas 2D，零叠字，零版权扫描图依赖）。
import { base, C, F, lerp, prog, smooth, smoother, Plane, arrow, DX, DY, OK, I2 } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_explain', 'claude_point',
    'ds_think', 'ds_ask', 'ds_proud',
    'gpt_cross', 'gpt_point', 'gpt_explain',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 4 · 特征值与对角化',
    title: '4.5 亏损矩阵与重数陷阱',
    hi: 3,
    en: 'DEFECTIVE MATRICES & MULTIPLICITY',
    titleEnd: () => B.L('C02').s,
    titlePx: 72,
    lead: 1.8,
    pre: { C02: 0.25, C07: 0.25, G02: 0.25, C12: 0.25 },
    post: { C01: 0.2, C06: 0.25, C11: 0.25, G03: 0.25, C12: 0.25 },
    tail: 0.8,
    dir: {
      C: { x: 250, y: 1095, h: 470, in: [0.8, 1.5] },
      D: { x: 1738, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
      G: { x: 1716, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
    },
  });
  const { L, cue, TL, ctx, gin, rv, texAt, ctag } = B;
  const s = id => L(id).s;

  const T = {
    c1: s('C01'), c2: s('C02'), d1: s('D01'), c3: s('C03'), c4: s('C04'),
    c5: s('C05'), g1: s('G01'), c6: s('C06'),
    c7: s('C07'), c8: s('C08'), c9: s('C09'), d2: s('D02'), c10: s('C10'), c11: s('C11'),
    g2: s('G02'), g3: s('G03'), c12: s('C12'), d3: s('D03'),
  };

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('swoosh_in', T.c2, 0.3);
  TL.sfx('slam', T.c3 + 0.4, 0.32);
  TL.sfx('pop', T.c4, 0.28);
  TL.sfx('warp', T.c5 + 0.5, 0.3);
  TL.sfx('bell_soft', T.g1, 0.28);
  TL.sfx('swoosh_in', T.c7, 0.3);
  TL.sfx('ding_hi', T.c9, 0.3);
  TL.sfx('ding', T.c10 + 1.2, 0.28);
  TL.sfx('slam', T.c11 + 0.6, 0.32);
  TL.sfx('sparkle', T.g3, 0.32);
  TL.sfx('shimmer', T.c12, 0.32);
  TL.sfx('ding_hi', T.d3, 0.3);

  // 题 1：2019B Q1(5) & 模3 Q1(4) + 剪切网格动效
  function shotDefective() {
    const a = B.win(T.c2 - 0.1, T.c7 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c3 - 0.2, T.c3 + 0.6));
    B.examCard('2019B Q1(5) · 模3 Q1(4)', '代数重数 vs 几何重数', [
      '若 λ 是 A 的 k 重特征值，',
      '!则必存在 k 个线性无关的特征向量？（T/F）',
    ], a, { dock, ySide: 270, col: C.free });

    const g1 = a * gin(T.c3);
    if (g1 > 0) {
      B.qhead('铁不等式：1 ≤ 几何重数 m_g ≤ 代数重数 m_a', g1, C.peri);
      B.card(DX, DY - 245, 780, 86, g1, C.peri);
      texAt('ineq', DX, DY - 245, 29, { alpha: g1 });

      // C05: [[2,1],[0,2]] 剪切网格 + 反例卡
      const gSh = g1 * gin(T.c5) * (1 - gin(T.c6 - 0.15));
      if (gSh > 0) {
        B.card(DX, DY - 105, 810, 118, gSh, C.free);
        texAt('j2', DX, DY - 105, 24, { alpha: gSh });

        // 纯 Canvas 2D 剪切网格（唯一特征线 x 轴）
        const sh = smoother(prog(B.t, T.c5 + 0.4, T.c5 + 2.4));
        const P = new Plane({ ox: DX - 165, oy: DY + 135, u: 38, R: 3 });
        ctx.save();
        ctx.beginPath(); ctx.arc(DX - 165, DY + 135, 118, 0, Math.PI * 2); ctx.clip();
        P.grid(ctx, { M: I2, color: C.gridOld, width: 1, alpha: 0.2 * gSh });
        P.grid(ctx, { M: [[lerp(1, 1.4, sh), lerp(0, 0.8, sh)], [0, lerp(1, 1.4, sh)]], color: C.free, width: 2, alpha: 0.65 * gSh });
        B.line2([DX - 285, DY + 135], [DX - 45, DY + 135], OK, gSh, 3.5, [8, 6]);
        ctx.restore();
        arrow(ctx, P.S([0, 0]), P.S([1.4, 0]), { color: OK, width: 5, head: 14, alpha: gSh });
        ctag('唯一特征线 e₁（亏损！）', DX - 165, DY + 275, { px: 22, a: gSh, color: C.free, font: F.serif });

        B.xcard('防误区：有重根未必亏损（如 I₂、2024A Q3）！', DX + 195, DY + 135, 420, 110, gSh * gin(T.g1), OK, 22);
      }

      // C06: 三阶亏损对照
      const g3 = g1 * gin(T.c6 - 0.15);
      if (g3 > 0) {
        B.card(DX, DY + 10, 820, 165, g3, C.free);
        texAt('j3', DX, DY + 10, 26, { alpha: g3 });
        ctag('左：λ=2 代数 2 几何 1（缺 1 根） · 右：λ=2 代数 3 几何 1（缺 2 根）', DX, DY + 160, { px: 24, a: g3, color: C.free, font: F.serif });
      }
    }
  }

  // 题 2：模3 Q6 四连问
  function shotM3Q6() {
    const a = B.win(T.c7 - 0.1, T.g2 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c8 - 0.2, T.c8 + 0.6));
    B.examCard('模拟卷三 · Q6 · 四连问', '亏损判定 · 平移 · 相似', [
      'A = [[1, 2, 1], [0, 3, 1], [0, 5, −1]]',
      '(1) 特征值与特征空间；(2) 是否亏损？',
      '!(3) A + 3I 特征值与空间；(4) A ~ A + I？',
    ], a, { dock, ySide: 280, col: OK });

    const g1 = a * gin(T.c8);
    if (g1 > 0) {
      B.qhead('模3 Q6 · 互异单根不亏损 · 平移特征空间不变', g1, OK);
      B.card(DX, DY - 215, 760, 138, g1, C.i);
      texAt('m3_a', DX, DY - 215, 27, { alpha: g1 });
      B.xcard('(2) 互异三根 1, 4, −2 ⇒ 必可对角化，不亏损！ ✓', DX, DY - 70, 740, 68, g1 * gin(T.c9), OK, 25);

      B.card(DX, DY + 55, 810, 88, g1 * gin(T.c10), C.peri);
      texAt('m3_sh', DX, DY + 55, 25, { alpha: g1 * gin(T.c10), reveal: rv(T.c10, 1.4) });

      B.card(DX, DY + 185, 810, 88, g1 * gin(T.c11), C.free);
      texAt('m3_tr', DX, DY + 185, 27, { alpha: g1 * gin(T.c11) });
      B.stamp(DX + 335, DY + 185, false, gin(T.c11 + 0.5, 0.35), g1 * gin(T.c11), '✗ 不相似');
    }
  }

  // 三步判定流 + 实对称绿卡 + 套路卡
  function shotFlow() {
    const a = B.win(T.g2 - 0.1, 1e9); if (a <= 0) return;
    const gFlow = a * (1 - gin(T.c12 - 0.15));
    if (gFlow > 0) {
      B.qhead('一般方阵可对角化 · 三步考场判定流 + 实对称绿卡', gFlow, C.gpt);
      [
        ['Step 1', '特征值全互异？ → 直接可对角化！', OK],
        ['Step 2', '有 k 重根 λ₀ → 立即算 rank(A − λ₀I)', C.i],
        ['Step 3', 'n − rank = k 全成立则可对角化，缺一个即亏损！', C.peri],
        ['绿卡 ★', '实对称矩阵 (Aᵀ = A) 永远不亏损，必可正交对角化！', C.gpt],
      ].forEach(([tg, tx, col], i) => {
        const gi = gFlow * gin(i === 3 ? T.g3 : T.g2 + i * 0.6);
        B.xcard(`${tg}  ${tx}`, DX, DY - 175 + i * 105, 800, 78, gi, col, 25);
      });
    }

    const gOut = a * gin(T.c12 - 0.15);
    if (gOut > 0) {
      B.qhead('4.5 亏损矩阵与重数陷阱 · 考场套路卡', gOut, C.peri);
      B.card(DX, DY - 50, 820, 210, gOut, C.peri);
      ctag('1 ≤ m_g = n − rank(A − λI) ≤ m_a（每个重根取等 ⇔ 可对角化）', DX, DY - 105, { px: 24, a: gOut, color: C.ink });
      ctag('平移 A + cI：特征值 + c，特征空间纹丝不动', DX, DY - 42, { px: 25, a: gOut, color: OK });
      ctag('实对称永不亏损 · 亏损头号反例 [[2,1],[0,2]]', DX, DY + 18, { px: 25, a: gOut, color: C.free, font: F.serif });
      ctag('最后一段 4.6：特征值核心证明题精讲大收官 →', DX, DY + 165, { px: 30, a: gOut * gin(T.d3), color: C.ds, font: F.serif });
    }
  }

  function draw(t) {
    B.frame(t, () => { shotDefective(); shotM3Q6(); shotFlow(); });
  }
  return { TL, draw };
}
