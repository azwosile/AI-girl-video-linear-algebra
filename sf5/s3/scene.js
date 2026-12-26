// 期末分专题精讲 5 · 第 3 段 s3：LDLᵀ 与 Cholesky 分解（100% 纯 Canvas 2D，零左栏叠字，零版权扫描图依赖）。
import { base, C, F, lerp, prog, smoother, arrow, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_explain', 'claude_point',
    'ds_confused', 'ds_proud',
    'gpt_explain', 'gpt_cross',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 5 · 实对称、二次型与正定',
    title: '5.3 LDLᵀ 与乔列斯基',
    hi: 4,
    en: 'LU · LDLᵀ · CHOLESKY',
    titleEnd: () => B.L('C03').s,
    titlePx: 72,
    lead: 1.8,
    pre: { C03: 0.25, C07: 0.25, G01: 0.25, D01: 0.25, C10: 0.25 },
    post: { C02: 0.25, C06: 0.25, C09: 0.25, G02: 0.25, D02: 0.25 },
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
    c1: s('C01'), c2: s('C02'), c2d: cue('C02', '提出主元对角阵D'), c2ch: cue('C02', '乔列斯基分解'),
    c3: s('C03'), c4: s('C04'), c5: s('C05'),
    c6: s('C06'), c6p: cue('C06', '前k个主元'), c6ch: cue('C06', '乔列斯基因子L一'),
    c7: s('C07'), g1: s('G01'), c8: s('C08'), c9: s('C09'), c9ok: cue('C09', '分毫不差'),
    d1: s('D01'), g2: s('G02'), g2n: cue('G02', '负主元'),
    c10: s('C10'), d2: s('D02'),
  };

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('pop', T.c2d, 0.28);
  TL.sfx('ding_hi', T.c2ch, 0.3);
  TL.sfx('swoosh_in', T.c3, 0.32);
  TL.sfx('pop', T.c4, 0.26);
  TL.sfx('ding', T.c5, 0.3);
  TL.sfx('ding_hi', T.c6ch, 0.32);
  TL.sfx('swoosh_in', T.c7, 0.32);
  TL.sfx('swoosh_soft', T.g1, 0.28);
  TL.sfx('ding', T.c8, 0.28);
  TL.sfx('ding_hi', T.c9ok, 0.34);
  TL.sfx('pluck', T.d1, 0.25);
  TL.sfx('buzz', T.g2, 0.32);
  TL.sfx('slam', T.g2n, 0.3);
  TL.sfx('shimmer', T.c10, 0.32);
  TL.sfx('ding_hi', T.d2, 0.3);

  // Shot 1: 三步剥洋葱链条
  function shotIntro() {
    const a = B.win(T.c1, T.c3 - 0.15); if (a <= 0) return;
    B.qhead('对称正定消元三连剥洋葱：一次手算全搞定！', a, C.peri);
    B.card(DX, DY - 135, 810, 108, a * gin(T.c2), C.i);
    texAt('chain_eq', DX, DY - 135, 25, { alpha: a * gin(T.c2), reveal: rv(T.c2, 2.2) });
    [
      '① 纯倍加消元 → A = LU',
      '② 提出主元 D → A = LDLᵀ',
      '③ 主元开方 √D → L₁L₁ᵀ',
    ].forEach((t, i) => {
      B.xcard(t, DX - 265 + i * 265, DY + 95, 248, 96, a * gin(T.c2 + i * 1.4), i === 2 ? OK : C.peri, 21);
    });
  }

  // Shot 2: 2019B Q5 (LU -> LDL^T -> Cholesky + 顺序主子式 4,36,108)
  function shot2019() {
    const a = B.win(T.c3 - 0.1, T.c7 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c4 - 0.2, T.c4 + 0.6));
    B.examCard('2019B 期末 · Q5 · 10 分', '对称正定阵的 LU → LDLᵀ → Cholesky', [
      'A = [[4, 2, −2], [2, 10, 2], [−2, 2, 5]]',
      '!(1) 消元写成 A = LU；',
      '?(2) 贯通出 LDLᵀ、顺序主子式与 Cholesky L₁。',
    ], a, { dock, ySide: 280 });

    // C04–C05 消元进位动画
    const gElim = a * B.win(T.c4, T.c6 - 0.1);
    if (gElim > 0) {
      B.qhead('纯倍加消元两轮直出 L 和 U！', gElim, C.peri);
      const r2 = B.t >= T.c5;
      B.card(DX - 210, DY - 135, 340, 195, gElim, C.i);
      const curM = r2 ? [[4, 2, -2], [0, 9, 3], [0, 0, 3]] : [[4, 2, -2], [0, 9, 3], [0, 3, 4]];
      B.mat(DX - 210, DY - 135, curM, { px: 32, a: gElim });
      ctag(r2 ? 'R₃ − (1/3)R₂ → U 完工！' : 'R₂−(1/2)R₁ · R₃+(1/2)R₁', DX - 210, DY - 10, {
        px: 22, a: gElim, color: r2 ? OK : C.peri, font: F.serif,
      });

      const gl = gElim * gin(T.c5);
      if (gl > 0) {
        arrow(ctx, [DX - 25, DY - 135], [DX + 35, DY - 135], { color: OK, width: 5, head: 15, alpha: gl });
        B.card(DX + 210, DY - 135, 340, 195, gl, OK);
        B.mat(DX + 210, DY - 135, [[1, 0, 0], ['1/2', 1, 0], ['-1/2', '1/3', 1]], { px: 30, a: gl });
        ctag('乘数直接填进单位下三角 L', DX + 210, DY - 10, { px: 22, a: gl, color: OK, font: F.serif });
      }
      B.card(DX, DY + 135, 810, 155, gElim * gin(T.c5), OK);
      texAt('lu19', DX, DY + 135, 22, { alpha: gElim * gin(T.c5) });
    }

    // C06 LDL^T & Cholesky
    const gCh = a * gin(T.c6 - 0.1);
    if (gCh > 0) {
      B.qhead('提出主元 D = diag(4, 9, 3) → 开方得 Cholesky L₁！', gCh, OK);
      B.card(DX, DY - 180, 810, 108, gCh, C.peri);
      texAt('ldl19', DX, DY - 180, 26, { alpha: gCh, reveal: rv(T.c6, 1.5) });
      ctag('4 = Δ₁ · 4×9 = 36 = Δ₂ · 4×9×3 = 108 = Δ₃ ✓', DX, DY - 92, {
        px: 23, a: gCh * gin(T.c6p), color: C.i, font: F.serif,
      });
      const gL1 = gCh * gin(T.c6ch);
      if (gL1 > 0) {
        B.card(DX, DY + 90, 780, 190, gL1, OK);
        texAt('chol19', DX, DY + 90, 25, { alpha: gL1, reveal: rv(T.c6ch, 1.5) });
      }
    }
  }

  // Shot 3: 2024A Q5 (回看卡 + 三连问贯通)
  function shot2024() {
    const a = B.win(T.c7 - 0.1, T.d1 - 0.15); if (a <= 0) return;
    // G01 回看卡独占圆盘，避免与 examCard 交叉
    const gRecap = a * B.win(T.g1, T.c8 - 0.1);
    if (gRecap > 0) {
      B.recapCard('2024A · Q5 · 12 分', '第 6 集 s6_xb', [
        'A = [[4, 2, 2], [2, 10, 10], [2, 10, 14]]（Leon Ch6 测验 B 第 5 题原阵）',
        '(a) 顺序主子式 4, 36, 144 > 0  (b) LDLᵀ  (c) 全整数 Cholesky！',
      ], gRecap);
    }

    const gMain = a * (1 - B.win(T.g1, T.c8 - 0.1));
    if (gMain > 0) {
      const dock = smoother(prog(B.t, T.c8 - 0.2, T.c8 + 0.6));
      B.examCard('2024A 期末 · Q5 · 12 分', '正定 · LDLᵀ · Cholesky 三连问', [
        'A = [[4, 2, 2], [2, 10, 10], [2, 10, 14]]',
        '!(a) 不用特征值证正定；(b) 求 LDLᵀ；(c) 求 Cholesky。',
      ], gMain, { dock, ySide: 280 });

      const gSol = gMain * gin(T.c8 - 0.1);
      if (gSol > 0) {
        B.qhead('2024A Q5 · 一次消元贯通三问，全整数完美收官！', gSol, OK);
        B.card(DX, DY - 215, 810, 82, gSol, C.i);
        texAt('min24', DX, DY - 215, 25, { alpha: gSol, reveal: rv(T.c8, 1.4) });
        const gL = gSol * gin(T.c9);
        if (gL > 0) {
          B.card(DX, DY - 40, 810, 165, gL, C.peri);
          texAt('ldl24', DX, DY - 40, 23, { alpha: gL, reveal: rv(T.c9, 1.4) });
          B.card(DX, DY + 175, 810, 175, gL * gin(T.c9ok - 2.5), OK);
          texAt('chol24', DX, DY + 175, 22, { alpha: gL * gin(T.c9ok - 2.5), reveal: rv(T.c9ok - 2.0, 1.6) });
          ctag('每行平方和：4, 1²+3²=10, 1²+3²+2²=14 ✓', DX, DY + 282, {
            px: 22, a: gL * gin(T.c9ok), color: OK, font: F.serif,
          });
        }
      }
    }
  }

  // Shot 4: 双铁前提防坑 + 套路卡
  function shotBoundaryOutro() {
    const a = B.win(T.d1 - 0.1, 1e9); if (a <= 0) return;
    const gWarn = a * (1 - gin(T.c10 - 0.15));
    if (gWarn > 0) {
      B.qhead('警报：不是任何 LU 都能变 LDLᵀ 与 Cholesky！', gWarn, C.free);
      B.xcard('✗ 误区：任意 A = LU 都能提出 D 写成 LDLᵀ？', DX, DY - 155, 790, 84, gWarn, C.free, 25);
      B.stamp(DX + 275, DY - 155, false, gin(T.g2, 0.35), gWarn * gin(T.g2), '✗ 禁区');
      B.xcard('铁前提 ①：矩阵 A 必须对称（A = Aᵀ），否则 U 提不出 Lᵀ', DX, DY + 10, 790, 92, gWarn * gin(T.g2), C.peri, 24);
      B.xcard('铁前提 ②：全程纯倍加无行交换，且主元全正（遇负主元无法开方！）', DX, DY + 135, 790, 92, gWarn * gin(T.g2n), C.gpt, 24);
    }

    const gEnd = a * gin(T.c10 - 0.15);
    if (gEnd > 0) {
      B.qhead('5.3 LDLᵀ 与 Cholesky · 考场套路卡', gEnd, OK);
      [
        '① 对称阵纯倍加消元：乘数填 L、主元填 D、自动成 A = LDLᵀ',
        '② 前 k 个主元之积 = 顺序主子式 Δₖ（正定 ⟺ 主元全正）',
        '③ Cholesky L₁ = L D^(1/2)，必验 L₁ 每行平方和 = A 主对角元',
      ].forEach((tx, i) => {
        B.xcard(tx, DX, DY - 135 + i * 105, 800, 78, gEnd * gin(T.c10 + i * 0.6), i === 2 ? OK : C.peri, 23);
      });
      ctag('下一段 5.4：【同济核心演练】拉格朗日配方法 →', DX, DY + 235, { px: 29, a: gEnd * gin(T.d2), color: C.ds, font: F.serif });
    }
  }

  function draw(t) {
    B.frame(t, () => { shotIntro(); shot2019(); shot2024(); shotBoundaryOutro(); });
  }
  return { TL, draw };
}
