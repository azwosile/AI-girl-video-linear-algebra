// 期末分专题精讲 5 · 第 6 段 s6：二次型与正定高频判断题专练 + SF5 总收束（100% 纯 Canvas 2D，零左栏叠字，零版权扫描图依赖）。
import { base, C, F, prog, smoother, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_point', 'claude_explain',
    'ds_proud', 'ds_confused', 'ds_shock',
    'gpt_cross', 'gpt_explain',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 5 · 实对称、二次型与正定',
    title: '5.6 高频判断与总收束',
    hi: 4,
    en: 'TRUE/FALSE DRILLS & SF5 RECAP',
    titleEnd: () => B.L('C02').s,
    titlePx: 72,
    lead: 1.8,
    pre: { C02: 0.25, C04: 0.25, C06: 0.25, C08: 0.25, C10: 0.25, C12: 0.25 },
    post: { C03: 0.25, C05: 0.25, C07: 0.25, G01: 0.25, G02: 0.25, D04: 0.25 },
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
    c1: s('C01'),
    c2: s('C02'), d1: s('D01'), d1i: cue('D01', '二阶负单位阵'), c3: s('C03'),
    c4: s('C04'), c5: s('C05'), c5ok: cue('C05', '顺序主子式全正'),
    c6: s('C06'), d2: s('D02'), c7: s('C07'), c7pd: cue('C07', '对称且正定'),
    c8: s('C08'), c9: s('C09'), g1: s('G01'), g1nec: cue('G01', '必要条件'),
    c10: s('C10'), d3: s('D03'), c11: s('C11'), c11neg: cue('C11', '二次型等于负二'),
    g2: s('G02'), g2s: cue('G02', '判半正定'),
    c12: s('C12'), c13: s('C13'), d4: s('D04'),
  };

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('swoosh_in', T.c2, 0.3);
  TL.sfx('slam', T.d1i, 0.34);
  TL.sfx('swoosh_in', T.c4, 0.3);
  TL.sfx('ding_hi', T.c5ok, 0.34);
  TL.sfx('swoosh_in', T.c6, 0.3);
  TL.sfx('pluck', T.d2, 0.25);
  TL.sfx('slam', T.c7pd, 0.34);
  TL.sfx('swoosh_in', T.c8, 0.3);
  TL.sfx('ding_hi', T.c9, 0.32);
  TL.sfx('buzz', T.g1nec, 0.3);
  TL.sfx('swoosh_in', T.c10, 0.3);
  TL.sfx('pluck', T.d3, 0.25);
  TL.sfx('slam', T.c11neg, 0.34);
  TL.sfx('buzz', T.g2s, 0.32);
  TL.sfx('shimmer', T.c12, 0.32);
  TL.sfx('sparkle', T.c13, 0.32);
  TL.sfx('ding_hi', T.d4, 0.32);

  // Shot 1: 开场六题计分牌
  function shotIntro() {
    const a = B.win(T.c1, T.c2 - 0.15); if (a <= 0) return;
    B.qhead('5.6 高频判断六连刷 · 专杀二次型与正定概念坑！', a, C.peri);
    [
      'Q1 · det A > 0 必正定？',
      'Q2 · A 正定 ⇒ A⁻¹ 正定？',
      'Q3 · 任意对称阵定义内积？',
      'Q4 · aᵢᵢ > 0 且 CᵀAC 正定？',
      'Q5 · 实方阵 λᵢ > 0 必正定？',
      'Q6 · 顺序主子式 ≥ 0 判半正定？',
    ].forEach((tx, i) => {
      const col = i % 2, row = Math.floor(i / 2);
      B.xcard(tx, DX - 195 + col * 390, DY - 115 + row * 118, 365, 86, a * gin(T.c1 + 0.3 + i * 0.35), C.peri, 21);
    });
  }

  // Q1: 2020A Q2(5)(c)
  function shotQ1() {
    const a = B.win(T.c2 - 0.1, T.c4 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.d1 - 0.2, T.d1 + 0.6));
    B.examCard('2020A 期末 · Q2(5)(c)', '判断题 ① · 行列式 > 0 陷阱', [
      '若 n 阶对称矩阵 A 满足 det A > 0，',
      '!则 A 必为正定矩阵？',
    ], a, { dock, ySide: 280 });

    const g1 = a * gin(T.d1);
    if (g1 > 0) {
      B.qhead('秒杀反例：偶数阶负定矩阵行列式一律 > 0！', g1, C.free);
      B.card(DX, DY - 40, 800, 145, g1, C.free);
      texAt('tf1_ce', DX, DY - 40, 23, { alpha: g1, reveal: rv(T.d1i, 1.5) });
      B.stamp(DX, DY + 115, false, gin(T.d1i, 0.35), g1, '✗ 错');
      B.xcard('必须 Δ₁, Δ₂, …, Δₙ 全部 > 0，缺一不可！', DX, DY + 230, 760, 74, g1 * gin(T.c3), C.peri, 24);
    }
  }

  // Q2: 2022A Q1(9) & 2020A Q2(5)(d)
  function shotQ2() {
    const a = B.win(T.c4 - 0.1, T.c6 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c5 - 0.2, T.c5 + 0.6));
    B.examCard('2022A Q1(9) · 2020A Q2(5)(d)', '判断题 ② · 正定阵的逆阵', [
      '若 A 对称正定，则 A 可逆，',
      '!且 A⁻¹ 仍为对称正定矩阵？',
    ], a, { dock, ySide: 280, col: OK });

    const g1 = a * gin(T.c5);
    if (g1 > 0) {
      B.qhead('三条闭环：可逆 (det>0) + 对称 ((A⁻¹)ᵀ=A⁻¹) + 特征值 1/λᵢ > 0', g1, OK);
      B.card(DX, DY - 45, 810, 145, g1, OK);
      texAt('tf2_inv', DX, DY - 45, 23, { alpha: g1, reveal: rv(T.c5, 2.0) });
      B.stamp(DX, DY + 120, true, gin(T.c5ok, 0.35), g1 * gin(T.c5ok), '✓ 对');
      B.xcard('数值实测：A = [[2,1],[1,2]] ⇒ A⁻¹ 主子式 2/3, 1/3 全正！', DX, DY + 235, 780, 72, g1 * gin(T.c5ok), C.i, 23);
    }
  }

  // Q3: 模3 Q1(10)
  function shotQ3() {
    const a = B.win(T.c6 - 0.1, T.c8 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.d2 - 0.2, T.d2 + 0.6));
    B.examCard('模拟卷三 · Q1(10)', '判断题 ③ · 加权内积充要条件', [
      '对任意 n 阶实对称矩阵 A，',
      '!⟨x, y⟩ = xᵀAy 都定义 ℝⁿ 上的内积？',
    ], a, { dock, ySide: 280 });

    const g1 = a * gin(T.d2);
    if (g1 > 0) {
      B.qhead('少给核心公理：必须“对称 且 正定”！', g1, C.free);
      B.card(DX, DY - 45, 810, 122, g1, C.free);
      texAt('tf3_ce', DX, DY - 45, 22, { alpha: g1, reveal: rv(T.d2, 1.8) });
      B.stamp(DX, DY + 105, false, gin(T.c7pd, 0.35), g1 * gin(T.c7), '✗ 错');
      B.xcard('仅对称不保正定性：−I₂ 给出负值，diag(1,0) 非零向量给 0！', DX, DY + 225, 790, 76, g1 * gin(T.c7pd), C.peri, 23);
    }
  }

  // Q4: a_ii > 0 & C^T A C PD + 必要不充分反例
  function shotQ4() {
    const a = B.win(T.c8 - 0.1, T.c10 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c9 - 0.2, T.c9 + 0.6));
    B.examCard('典型真题链', '判断题 ④ · 主对角元与合同保正定', [
      'A 对称正定 ⇒ 主对角元 aᵢᵢ > 0，',
      '!且对任意可逆 C，CᵀAC 也正定？',
    ], a, { dock, ySide: 280, col: OK });

    const g1 = a * gin(T.c9);
    if (g1 > 0) {
      B.qhead('代 x = eᵢ 与 y ≠ 0 ⇒ Cy ≠ 0，两半全对！', g1, OK);
      B.card(DX, DY - 155, 810, 102, g1, OK);
      texAt('tf4_pf', DX, DY - 155, 20, { alpha: g1, reveal: rv(T.c9, 1.8) });
      B.stamp(DX, DY - 42, true, gin(T.c9, 0.35), g1, '✓ 对');

      const gBad = g1 * gin(T.g1);
      if (gBad > 0) {
        B.card(DX, DY + 95, 800, 138, gBad, C.free);
        texAt('tf4_bad', DX, DY + 95, 24, { alpha: gBad, reveal: rv(T.g1nec, 1.5) });
        ctag('防坑 ①：aᵢᵢ > 0 只是必要非充分！防坑 ②：C 不可逆时仅保半正定！', DX, DY + 215, {
          px: 22, a: gBad, color: C.gpt, font: F.serif,
        });
      }
    }
  }

  // Q5 & Q6: 非对称全正特征值 + 半正定反例
  function shotQ56() {
    const a = B.win(T.c10 - 0.1, T.c12 - 0.15); if (a <= 0) return;
    const g5 = a * (1 - gin(T.g2 - 0.15));
    if (g5 > 0) {
      const dock = smoother(prog(B.t, T.d3 - 0.2, T.d3 + 0.6));
      B.examCard('最高危字眼陷阱', '判断题 ⑤ · 丢掉“对称”前提！', [
        '实方阵 A 的所有特征值都严格 > 0，',
        '!则 A 一定是正定矩阵？',
      ], g5, { dock, ySide: 280, col: C.free });

      const gs = g5 * gin(T.c11);
      if (gs > 0) {
        B.qhead('硬前提：正定必先对称 A = Aᵀ！上三角全正也能扔出负值！', gs, C.free);
        B.card(DX, DY - 35, 810, 155, gs, C.free);
        texAt('tf5_ce', DX, DY - 35, 22, { alpha: gs, reveal: rv(T.c11, 1.8) });
        B.stamp(DX, DY + 135, false, gin(T.c11neg, 0.35), gs * gin(T.c11neg), '✗ 错');
      }
    }

    const g6 = a * gin(T.g2 - 0.15);
    if (g6 > 0) {
      B.qhead('判断题 ⑥ · 偷换“顺序主子式 ≥ 0 判半正定”？立刻打假！', g6, C.free);
      B.card(DX, DY - 40, 780, 125, g6, C.free);
      texAt('tf6_ce', DX, DY - 40, 26, { alpha: g6, reveal: rv(T.g2s, 1.6) });
      B.stamp(DX, DY + 115, false, gin(T.g2s, 0.35), g6, '✗ 错');
      B.xcard('半正定正解：所有各阶主子式 ≥ 0，或特征值全 ≥ 0！', DX, DY + 225, 780, 74, g6, OK, 23);
    }
  }

  // Shot 7: SF5 六段大总结 + 预告 SF6
  function shotOutro() {
    const a = B.win(T.c12 - 0.1, 1e9); if (a <= 0) return;
    B.qhead('第五集通关！实对称、二次型、正定与同济补强全图', a, OK);
    [
      '5.1 正交对角化：交叉 ÷ 2 · 重根施密特',
      '5.2 正定与含参：顺序主子式 Δₖ > 0 取交集',
      '5.3 消元一条龙：LU → LDLᵀ → Cholesky',
      '5.4 同济配方法：有平方归拢 · 无平方平方差',
      '5.5 合同规范形：惯性 (p,q) · 等价/相似/合同',
      '5.6 概念反例库：−I₂ · diag(0,−1) · [[1,4],[0,1]]',
    ].forEach((tx, i) => {
      const col = i % 2, row = Math.floor(i / 2);
      const tStart = i < 3 ? T.c12 + i * 0.6 : T.c13 + (i - 3) * 0.6;
      B.xcard(tx, DX - 198 + col * 396, DY - 135 + row * 112, 376, 86, a * gin(tStart), i >= 3 ? OK : C.peri, 19);
    });
    ctag('下集大结局 SF6：全学期综合、矩阵等价与秩证明压轴 →', DX, DY + 245, { px: 27, a: a * gin(T.d4), color: C.ds, font: F.serif });
  }

  function draw(t) {
    B.frame(t, () => { shotIntro(); shotQ1(); shotQ2(); shotQ3(); shotQ4(); shotQ56(); shotOutro(); });
  }
  return { TL, draw };
}
