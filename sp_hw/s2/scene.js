// 课后建议习题补完篇 s2：第 3–5 章核心补完（100% 纯 Canvas 2D 构成主义矢量渲染，0 WebGL，0 外部版权图）。
import { base, C, F, lerp, prog, smoother, rgba, arrow, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_point', 'claude_explain',
    'gpt_explain', 'gpt_point',
    'ds_confused', 'ds_proud',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '课后建议习题补完篇 · 第 3–5 章',
    title: 's2 反求基、异维两基与高维施密特',
    hi: 2,
    en: 'LEON 9E HW · CH3–CH5 CORE',
    titleEnd: () => B.L('C02').s,
    titlePx: 54,
    lead: 1.8,
    pre: { C02: 0.25, C04: 0.25, C07: 0.25, C12: 0.25, C15: 0.25, D02: 0.2 },
    post: { G02: 0.2, C03: 0.2, C06: 0.2, C11: 0.2, C14: 0.2, C17: 0.2 },
    tail: 0.8,
    dir: {
      C: { x: 250, y: 1095, h: 470, in: [0.8, 1.5] },
      D: { x: 1738, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
      G: { x: 1716, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
    },
  });
  const { L, cue, TL, ctx, gin, rv, texAt, ctag, MJ } = B;
  const s = id => L(id).s;

  const T = {
    c1: s('C01'), g1: s('G01'), g1p3: cue('G01', '同样张成P三'),
    g2: s('G02'), g2ok: cue('G02', '数据完全自洽'),
    c2: s('C02'), c3: s('C03'), c3no: cue('C03', '零等于一'), c3yes: cue('C03', '三倍x一减两倍x二'),
    c4: s('C04'), d1: s('D01'),
    c5: s('C05'), c5vs: cue('C05', 'W等于V乘S'),
    c6: s('C06'), c6q8: cue('C06', '对照第八题'),
    c7: s('C07'), c8: s('C08'), c8m: cue('C08', '算子矩阵M'),
    c9: s('C09'), c9res: cue('C09', '还原出结果五、十三、七'),
    c10: s('C10'), c11: s('C11'), c11a: cue('C11', '第一行负五、负三、四'),
    c12: s('C12'), c13: s('C13'),
    c13r: cue('C13', '行空间基'), c13n: cue('C13', '零空间由第四个'), c13c: cue('C13', '列空间必须回到'), c13l: cue('C13', '左零空间观察到'),
    c14: s('C14'), c14sol: cue('C14', '五分之八、五分之三、五分之六'),
    c15: s('C15'), c15r: cue('C15', '四倍根号二'),
    c16: s('C16'), c16d: cue('C16', '分母全是三'),
    c17: s('C17'), c17d: cue('C17', '除以根号二就完成了'),
    d2: s('D02'), c18: s('C18'),
  };

  TL.sfx('swoosh_in', 0.3, 0.4);
  TL.sfx('pop', T.g1, 0.26);
  TL.sfx('bell_soft', T.g2ok, 0.28);
  TL.sfx('swoosh_in', T.c2, 0.3);
  TL.sfx('buzz', T.c3no, 0.26);
  TL.sfx('ding_hi', T.c3yes, 0.3);
  TL.sfx('swoosh_in', T.c4, 0.3);
  TL.sfx('pluck', T.d1, 0.25);
  TL.sfx('ding_hi', T.c5vs, 0.3);
  TL.sfx('pop', T.c6q8, 0.26);
  TL.sfx('swoosh_in', T.c7, 0.3);
  TL.sfx('ding', T.c8m, 0.28);
  TL.sfx('sparkle', T.c9res, 0.3);
  TL.sfx('pop', T.c10, 0.26);
  TL.sfx('ding_hi', T.c11a, 0.3);
  TL.sfx('swoosh_in', T.c12, 0.3);
  TL.sfx('pop', T.c13n, 0.24);
  TL.sfx('pop', T.c13l, 0.24);
  TL.sfx('ding_hi', T.c14sol, 0.3);
  TL.sfx('swoosh_in', T.c15, 0.3);
  TL.sfx('ding', T.c15r, 0.28);
  TL.sfx('ding', T.c16d, 0.28);
  TL.sfx('sparkle', T.c17d, 0.32);
  TL.sfx('shimmer', T.d2, 0.3);

  const lsqX = MJ.lsq[0].xhat;

  // Shot 1: 版本考据 + 3.6 Q15 勘误对照
  function shotIntro() {
    const a = B.win(T.c1, T.c2 - 0.15); if (a <= 0) return;
    const gA = a * (1 - gin(T.g2 - 0.1));
    if (gA > 0) {
      B.qhead('第 3–5 章版本考据与既有成片回看索引', gA, C.gpt);
      B.recapCard('3.2 版本题号错位 · 10e Q20 = 9e Q19', '期中特别篇 4 · 13:00', [
        '10e 在 3.2 新增 1 题，因此 10e Q20(b),(c) 对应 9e Q19(b),(c)',
        '9e Q19(c) = 3.3 Q8(c) 已在 sp4/s5（13:00）讲过，det = 1 张成 P₃',
        '9e Q19(b) {2, x², x, 2x+3} 前三项已表出 {1, x, x²}，rank = 3 张成 P₃',
      ], gA * gin(T.g1), { y: DY - 20, w: 830, col: C.gpt });
      ctag('4.3 Q2/Q4 & Test B Q9 → sf1/s4 · sp7/s3 · ep4  |  5.3 Q5 → sf3/s2', DX, DY + 215, {
        px: 21, a: gA * gin(T.g1p3), color: C.i,
      });
    }
    const gB = a * gin(T.g2 - 0.1);
    if (gB > 0) {
      B.qhead('3.6 Q15 原书自洽解 vs 2017–18 期中 Q8 负号印错', gB, C.peri);
      B.card(DX - 210, DY - 20, 380, 260, gB, C.free);
      ctag('2017–18 期中 Q8（sp6/s6 12:36）', DX - 210, DY - 110, { px: 21, a: gB, color: C.free, font: F.serif });
      ctag('a₁ = (2, 1, −3, +2)ᵀ', DX - 210, DY - 35, { px: 26, a: gB, color: C.free, font: F.serif });
      ctag('误印 +2 导致 a₄ = −a₁', DX - 210, DY + 25, { px: 22, a: gB, color: C.ink });
      ctag('秩塌缩为 2，与 U 矛盾', DX - 210, DY + 75, { px: 21, a: gB, color: C.inkMid });

      B.card(DX + 210, DY - 20, 380, 260, gB * gin(T.g2ok), OK);
      ctag('Leon 9e / 10e 原书 3.6 Q15', DX + 210, DY - 110, { px: 21, a: gB * gin(T.g2ok), color: OK, font: F.serif });
      ctag('a₁ = (2, 1, −3, −2)ᵀ', DX + 210, DY - 35, { px: 26, a: gB * gin(T.g2ok), color: OK, font: F.serif });
      ctag('a₃ = (1, 8, 3, −1)ᵀ', DX + 210, DY + 18, { px: 20, a: gB * gin(T.g2ok), color: C.ink });
      ctag('a₄ = (−2, −1, 3, 4)ᵀ', DX + 210, DY + 55, { px: 20, a: gB * gin(T.g2ok), color: C.ink });
      ctag('a₅ = (−10, −10, 12, 20)ᵀ ✓', DX + 210, DY + 92, { px: 20, a: gB * gin(T.g2ok), color: OK });
    }
  }

  // Shot 2: 3.2 Q13 双右端同步消元判 Span
  function shotSpan() {
    const a = B.win(T.c2 - 0.1, T.c4 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c3 - 0.2, T.c3 + 0.6));
    B.examCard('3.2 Q13', '双右端同步消元判断向量是否属于 Span(x₁, x₂)', [
      'x₁ = (−1, 2, 3)ᵀ,  x₂ = (3, 4, 2)ᵀ',
      '!判断 x = (2, 6, 6)ᵀ 与 y = (−9, −2, 5)ᵀ 是否属于 Span(x₁, x₂)',
    ], a, { dock, ySide: 270 });

    const g1 = a * gin(T.c3);
    if (g1 > 0) {
      B.qhead('把 x 与 y 并排写入 [x₁, x₂ | x | y]，一次消元同时判完', g1, C.peri);
      B.card(DX, DY - 115, 820, 195, g1, C.i);
      texAt('span_32', DX, DY - 115, 24, { alpha: g1, reveal: rv(T.c3, 1.8) });
      B.xcard('(a) 右端 x 末行出现 0 = 1（不相容）⇒ x ∉ Span(x₁, x₂)', DX, DY + 65, 790, 74, g1 * gin(T.c3no), C.free, 23);
      B.xcard('(b) 右端 y 末行 0 = 0（相容）⇒ y = 3x₁ − 2x₂ ∈ Span(x₁, x₂)', DX, DY + 165, 790, 74, g1 * gin(T.c3yes), OK, 23);
    }
  }

  // Shot 3: 3.5 Q7（W = VS）vs Q8（U = VS⁻¹）方向对照
  function shotTrans() {
    const a = B.win(T.c4 - 0.1, T.c7 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c5 - 0.2, T.c5 + 0.6));
    B.examCard('3.5 Q7（对比 Q8）', '已知过渡矩阵 S 反求起点基 W', [
      'v₁ = (1, 2)ᵀ,  v₂ = (2, 3)ᵀ,  S = [[3, 5], [1, −2]]',
      '!求 w₁, w₂ 使 S 为从 {w₁, w₂} 到 {v₁, v₂} 的过渡矩阵',
    ], a, { dock, ySide: 270 });

    const g1 = a * gin(T.c5);
    if (g1 > 0) {
      B.qhead('先写 Leon 定义式 S = 终点⁻¹ · 起点，方向立刻清晰', g1, C.peri);
      B.card(DX, DY - 120, 820, 170, g1, OK);
      texAt('trans_q7', DX, DY - 120, 23, { alpha: g1, reveal: rv(T.c5vs, 1.8) });
      ctag('已知终点基 V 求起点基 W：左乘 V 得 W = VS，无需对 S 求逆', DX, DY - 12, {
        px: 22, a: g1 * gin(T.c5vs), color: OK, font: F.serif,
      });

      const g8 = g1 * gin(T.c6q8);
      if (g8 > 0) {
        B.card(DX, DY + 125, 820, 165, g8, C.i);
        texAt('trans_q8', DX, DY + 125, 22, { alpha: g8, reveal: rv(T.c6q8, 1.6) });
        ctag('对比 3.5 Q8（sp5/s6）：已知起点基 V 求终点基 U，才用 U = VS⁻¹', DX, DY + 235, {
          px: 21, a: g8, color: C.i,
        });
      }
    }
  }

  // Shot 4: 4.2 Q8（同基三步路径）与 4.2 Q18(b)（异维两基 E → F）
  function shotLinTrans() {
    const a = B.win(T.c7 - 0.1, T.c12 - 0.15); if (a <= 0) return;
    // 子镜 4A：4.2 Q8
    const g8 = a * B.win(T.c7, T.c10 - 0.1);
    if (g8 > 0) {
      const dock = smoother(prog(B.t, T.c8 - 0.2, T.c8 + 0.6));
      B.examCard('4.2 Q7 & Q8', '斜基 Y 下的算子矩阵与三步求 L(x)', [
        'y₁ = (1,1,1)ᵀ,  y₂ = (1,1,0)ᵀ,  y₃ = (1,0,0)ᵀ',
        'L(c₁y₁+c₂y₂+c₃y₃) = (c₁+c₂+c₃)y₁ + (2c₁+c₃)y₂ − (2c₂+c₃)y₃',
        '!(a) 写基 Y 下矩阵 M；(b) 求 L(7,5,2)ᵀ 等像向量',
      ], g8, { dock, ySide: 270 });

      const gm = g8 * gin(T.c8);
      if (gm > 0) {
        B.qhead('4.2 Q8 · 依次令系数为 e₁, e₂, e₃ 直接读出三列得 M', gm, C.peri);
        B.card(DX, DY - 135, 810, 170, gm, C.i);
        texAt('op_42q8', DX, DY - 135, 23, { alpha: gm, reveal: rv(T.c8m, 1.8) });

        const gex = gm * gin(T.c9);
        if (gex > 0) {
          B.card(DX, DY + 95, 820, 185, gex, OK);
          texAt('op_42q8ex', DX, DY + 95, 22, { alpha: gex, reveal: rv(T.c9, 2.2) });
          ctag('其余两问同理：L(3,2,1)ᵀ = (3,6,3)ᵀ  ·  L(1,2,3)ᵀ = (9,6,1)ᵀ', DX, DY + 225, {
            px: 22, a: gex * gin(T.c9res), color: OK, font: F.serif,
          });
        }
      }
    }

    // 子镜 4B：4.2 Q18(b)
    const g18 = a * gin(T.c10 - 0.1);
    if (g18 > 0) {
      const dock = smoother(prog(B.t, T.c11 - 0.2, T.c11 + 0.6));
      B.examCard('4.2 Q18(b)', '异维线性变换 L: ℝ³ → ℝ² 两基 E → F 矩阵', [
        'L(x) = (x₁ + x₂, x₁ − x₃)ᵀ,  E = {u₁, u₂, u₃},  F = {b₁, b₂}',
        '!第 j 列 = L(uⱼ) 在目标基 F 下的坐标 [L(uⱼ)]_F',
      ], g18, { dock, ySide: 270, col: C.gpt });

      const gSol = g18 * gin(T.c11);
      if (gSol > 0) {
        B.qhead('先算三个像 L(u₁), L(u₂), L(u₃)，再统一左乘目标基逆 F⁻¹', gSol, OK);
        B.card(DX, DY - 65, 830, 185, gSol, OK);
        texAt('op_42q18', DX, DY - 65, 22, { alpha: gSol, reveal: rv(T.c11, 2.2) });
        B.xcard('验算第 1 列：−5b₁ + 3b₂ = (1, 2)ᵀ = L(u₁)；第 3 列：4b₁ − 2b₂ = (0, −2)ᵀ = L(u₃)', DX, DY + 110, 820, 74, gSol * gin(T.c11a), C.i, 20);
      }
    }
  }

  // Shot 5: 5.2 Q1(d) 四基本子空间 + 5.3 Q1(c) 最小二乘
  function shotCh5SubLsq() {
    const a = B.win(T.c12 - 0.1, T.c15 - 0.15); if (a <= 0) return;
    const g52 = a * B.win(T.c12, T.c14 - 0.1);
    if (g52 > 0) {
      B.qhead('5.2 Q1(d) · 4×4 矩阵的四个基本子空间（秩 r = 3）', g52, C.peri);
      B.card(DX, DY - 175, 820, 195, g52 * gin(T.c13), C.i);
      texAt('sub_52', DX, DY - 175, 21, { alpha: g52 * gin(T.c13), reveal: rv(T.c13, 1.8) });
      // 四子空间正交配对卡片
      [
        ['R(Aᵀ) · dim 3', '取 U 前 3 非零行', DX - 210, DY + 40, T.c13r, C.i],
        ['N(A) = R(Aᵀ)⊥ · dim 1', '自由变量 x₄ → (0,0,−1,1)ᵀ', DX + 210, DY + 40, T.c13n, OK],
        ['R(A) · dim 3', '回原矩阵 A 取前 3 主元列', DX - 210, DY + 165, T.c13c, C.peri],
        ['N(Aᵀ) = R(A)⊥ · dim 1', 'r₄ = r₁+r₂+r₃ → (−1,−1,−1,1)ᵀ', DX + 210, DY + 165, T.c13l, C.gpt],
      ].forEach(([h, d, xx, yy, t0, col]) => {
        const ga = g52 * gin(t0);
        B.card(xx, yy, 390, 96, ga, col);
        ctag(h, xx, yy - 20, { px: 22, a: ga, color: col, font: F.serif });
        ctag(d, xx, yy + 20, { px: 20, a: ga, color: C.ink });
      });
    }

    const g53 = a * gin(T.c14 - 0.1);
    if (g53 > 0) {
      B.qhead('5.3 Q1(c) · 四方程三未知数正规方程 AᵀAx̂ = Aᵀb', g53, OK);
      B.card(DX, DY - 65, 830, 195, g53, OK);
      texAt('lsq_53', DX, DY - 65, 23, { alpha: g53, reveal: rv(T.c14, 2.0) });
      B.xcard(`最小二乘解 x̂ = (${lsqX.join(', ')})ᵀ，残差 r = (3/5, −1/5, 2/5, −4/5)ᵀ 与 A 三列正交`, DX, DY + 120, 820, 76, g53 * gin(T.c14sol), C.i, 21);
    }
  }

  // Shot 6: 5.6 Q1(a)/Q2, Q3, Q8 施密特正交化与 QR 分解
  function shotGS() {
    const a = B.win(T.c15 - 0.1, T.d2 - 0.15); if (a <= 0) return;
    const g1 = a * B.win(T.c15, T.c16 - 0.1);
    if (g1 > 0) {
      B.qhead('5.6 Q1(a) & Q2(a) · 二阶施密特正交化与 QR 分解', g1, C.peri);
      B.card(DX, DY - 55, 820, 175, g1, C.peri);
      texAt('qr_56a', DX, DY - 55, 26, { alpha: g1, reveal: rv(T.c15, 2.0) });
      B.xcard('减投影 w₂ = a₂ − (q₁ᵀa₂)q₁ = (4, 4)ᵀ，单位化得 q₂，R 对角元为 √2 与 4√2', DX, DY + 115, 810, 76, g1 * gin(T.c15r), OK, 22);
    }

    const g2 = a * B.win(T.c16, T.c17 - 0.1);
    if (g2 > 0) {
      B.qhead('5.6 Q3 · ℝ³ 标准正交基（全程整数分母 3，无根号）', g2, OK);
      B.card(DX, DY - 55, 820, 195, g2, OK);
      texAt('qr_56q3', DX, DY - 55, 25, { alpha: g2, reveal: rv(T.c16, 2.0) });
      B.xcard('u₁ = (1,2,−2)ᵀ/3 · u₂ = (2,1,2)ᵀ/3 · u₃ = (−2,2,1)ᵀ/3，两两正交且模长为 1', DX, DY + 125, 810, 76, g2 * gin(T.c16d), C.i, 21);
    }

    const g3 = a * gin(T.c17 - 0.1);
    if (g3 > 0) {
      B.qhead('5.6 Q8 · ℝ⁴ 三维子空间施密特正交化（先约公因子再单位化）', g3, C.k);
      B.card(DX, DY - 50, 820, 220, g3, C.k);
      texAt('qr_56q8', DX, DY - 50, 25, { alpha: g3, reveal: rv(T.c17, 2.2) });
      B.xcard('前两根模长均为 5，第三根减去 u₁、u₂ 后剩 (0, 1, −1, 0)ᵀ，除以 √2 收工', DX, DY + 145, 810, 76, g3 * gin(T.c17d), OK, 22);
    }
  }

  // Shot 7: 收尾小结
  function shotOutro() {
    const a = B.win(T.d2 - 0.1, 1e9); if (a <= 0) return;
    B.qhead('s2 第 3–5 章补完 · 核心要点卡', a, C.peri);
    [
      '① 判张成可把多右端并排一次消元；3.2 10e Q20 对应 9e Q19',
      '② 过渡矩阵先写定义式 S = 终点⁻¹·起点：反求起点 W = VS，反求终点 U = VS⁻¹',
      '③ 异维两基矩阵 A = F⁻¹[L(u₁)…L(uₙ)]，先算像再统一左乘目标基逆',
      '④ 高维施密特每步减投影后先约去公因子再单位化，核验 QᵀQ = I',
    ].forEach((tx, i) => {
      B.xcard(tx, DX, DY - 185 + i * 95, 820, 74, a * gin(T.d2 + i * 0.45), i % 2 === 0 ? C.peri : OK, 21);
    });
    ctag('下一段 s3：第 6 章上（特征值、亏损阵与 6.3 对角化求逆辨析）→', DX, DY + 235, {
      px: 24, a: a * gin(T.c18), color: C.ds, font: F.serif,
    });
  }

  function draw(t) {
    B.frame(t, () => { shotIntro(); shotSpan(); shotTrans(); shotLinTrans(); shotCh5SubLsq(); shotGS(); shotOutro(); });
  }
  return { TL, draw };
}
