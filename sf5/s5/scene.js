// 期末分专题精讲 5 · 第 5 段 s5：【同济缺口演练位】合同矩阵、规范形与惯性定理（100% 纯 Canvas 2D，三关系全景图，零左栏叠字）。
import { base, C, F, lerp, prog, smoother, rgba, Plane, arrow, DX, DY, OK, I2 } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_explain', 'claude_point',
    'ds_confused', 'ds_proud', 'ds_happy',
    'gpt_explain', 'gpt_cross',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 5 · 同济缺口核心补强',
    title: '5.5 合同、规范形与惯性',
    hi: 4,
    en: 'CONGRUENCE · CANONICAL FORM · INERTIA',
    titleEnd: () => B.L('C03').s,
    titlePx: 70,
    lead: 1.8,
    pre: { C03: 0.25, D01: 0.25, C09: 0.25, C11: 0.25 },
    post: { C02: 0.25, C06: 0.25, G01: 0.25, G02: 0.25, D03: 0.25 },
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
    c1: s('C01'), c2: s('C02'), c2eq: cue('C02', 'B等于C转置A C'),
    c3: s('C03'), c3sc: cue('C03', '坐标缩放'),
    c4: s('C04'), c4can: cue('C04', 'w一平方'),
    c5: s('C05'), c5pq: cue('C05', '正惯性指数'),
    c6: s('C06'), c6iff: cue('C06', '分别相同就行'),
    d1: s('D01'), c7: s('C07'), c7no: cue('C07', '绝不相似'),
    c8: s('C08'), c8ok: cue('C08', '精确等于M一'),
    g1: s('G01'),
    c9: s('C09'), c10: s('C10'), c10c: cue('C10', '矩阵合同C转置A C'),
    d2: s('D02'), d2b: cue('D02', '合二为一'),
    g2: s('G02'), g2no: cue('G02', '必与单位阵相似'),
    c11: s('C11'), d3: s('D03'),
  };

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('pop', T.c2eq, 0.28);
  TL.sfx('swoosh_in', T.c3, 0.32);
  TL.sfx('warp', T.c3sc, 0.28);
  TL.sfx('ding_hi', T.c4can, 0.32);
  TL.sfx('pop', T.c5pq, 0.28);
  TL.sfx('ding', T.c6iff, 0.3);
  TL.sfx('pluck', T.d1, 0.25);
  TL.sfx('slam', T.c7no, 0.32);
  TL.sfx('sparkle', T.c8ok, 0.34);
  TL.sfx('bell_soft', T.g1, 0.28);
  TL.sfx('swoosh_in', T.c9, 0.32);
  TL.sfx('pop', T.c10, 0.28);
  TL.sfx('ding', T.c10c, 0.28);
  TL.sfx('sparkle', T.d2b, 0.34);
  TL.sfx('buzz', T.g2no, 0.3);
  TL.sfx('shimmer', T.c11, 0.32);
  TL.sfx('ding_hi', T.d3, 0.3);

  // Shot 1: 合同定义 B = C^T A C
  function shotIntro() {
    const a = B.win(T.c1, T.c3 - 0.15); if (a <= 0) return;
    B.qhead('5.5 同济核心：什么是真正决定二次型本性的“合同”？', a, C.peri);
    B.card(DX, DY - 125, 810, 108, a * gin(T.c2), OK);
    texAt('cong_def', DX, DY - 125, 23, { alpha: a * gin(T.c2), reveal: rv(T.c2eq, 1.8) });

    // 左：合同斜拉网格对比
    const sh = smoother(prog(B.t, T.c2, T.c2 + 2.0));
    const P = new Plane({ ox: DX - 205, oy: DY + 95, u: 28, R: 3 });
    ctx.save();
    ctx.beginPath(); ctx.rect(DX - 375, DY - 5, 340, 200); ctx.clip();
    P.grid(ctx, { M: I2, color: C.gridOld, width: 1, alpha: 0.25 * a });
    P.grid(ctx, { M: [[1, 0.5 * sh], [0.25 * sh, 1.2]], color: OK, width: 2, alpha: 0.78 * a });
    ctx.restore();
    ctag('可逆坐标系 x = Cy（允许缩放+剪切）', DX - 205, DY + 225, { px: 21, a: a * gin(T.c2), color: OK });
    B.xcard('不保特征值 · 保正负惯性指数！', DX + 195, DY + 95, 360, 110, a * gin(T.c2eq), C.peri, 23);
  }

  // Shot 2: 标准形缩放 → 规范形 + 惯性定理
  function shotCanon() {
    const a = B.win(T.c3 - 0.1, T.d1 - 0.15); if (a <= 0) return;
    B.qhead('坐标缩放 + 正前负后 → 唯一规范形 · 西尔维斯特惯性定理！', a, C.peri);
    B.card(DX, DY - 175, 810, 118, a * gin(T.c3), C.i);
    texAt('canon_form', DX, DY - 175, 22, { alpha: a * gin(T.c3), reveal: rv(T.c3sc, 2.0) });

    // 2y1^2 - 2y2^2 + 2y3^2 -> w1^2 + w2^2 - w3^2 动态卡片
    const gCan = a * gin(T.c4);
    if (gCan > 0) {
      B.xcard('标准形：2y₁² − 2y₂² + 2y₃²', DX - 210, DY - 15, 340, 84, gCan, C.peri, 22);
      arrow(ctx, [DX - 25, DY - 15], [DX + 25, DY - 15], { color: OK, width: 5, head: 14, alpha: gCan });
      B.xcard('规范形：w₁² + w₂² − w₃²', DX + 210, DY - 15, 340, 84, gCan * gin(T.c4can), OK, 22);
    }

    const gIn = a * gin(T.c5);
    if (gIn > 0) {
      B.xcard('西尔维斯特惯性定理：无论如何可逆变换，正系数个数 p 与负系数个数 q 绝对不变，p + q = r(A)！', DX, DY + 115, 810, 86, gIn, C.peri, 22);
      B.xcard('充要判定：两实对称阵合同 ⟺ (p, q) 相同（正、负、零特征值个数相同）✓', DX, DY + 225, 810, 78, gIn * gin(T.c6iff), OK, 22);
    }
  }

  // Shot 3: 合同但不相似纯整数实证 (M2 vs M1) + 2019B Q7 大团圆
  function shotCounter() {
    const a = B.win(T.d1 - 0.1, T.c9 - 0.15); if (a <= 0) return;
    B.qhead('纯整数实证：M₂ 与 M₁ 确实合同，但死活不相似！', a, C.peri);
    B.card(DX, DY - 185, 810, 128, a * gin(T.c7), C.i);
    texAt('m2_m1', DX, DY - 185, 20, { alpha: a * gin(T.c7), reveal: rv(T.c7, 2.0) });
    B.xcard('λ 分别为 {−1,1,1} vs {2,4,−2} · 迹 1 ≠ 4 · det −1 ≠ −16', DX - 80, DY - 65, 580, 62, a * gin(T.c7no), C.free, 21);
    B.stamp(DX + 305, DY - 65, false, gin(T.c7no, 0.35), a * gin(T.c7no), '✗ 不相似');

    const gWit = a * gin(T.c8);
    if (gWit > 0) {
      B.card(DX, DY + 70, 810, 128, gWit, OK);
      texAt('c_witness', DX, DY + 70, 22, { alpha: gWit, reveal: rv(T.c8ok - 1.5, 1.8) });
      B.stamp(DX + 315, DY + 195, true, gin(T.c8ok, 0.35), gWit * gin(T.c8ok), '✓ 合同');
      B.xcard('(p, q) 同为 (2, 1)，规范形同为 w₁² + w₂² − w₃²！', DX - 70, DY + 195, 590, 70, gWit * gin(T.c8ok), OK, 22);
    }
    B.xcard('回顾 2019B Q7：A₁₉、diag(2,1,−2)、diag(1,−2,2) 全部两两合同于 (2,1)！', DX, DY + 282, 810, 64, a * gin(T.g1), C.gpt, 21);
  }

  // Shot 4: 等价 / 相似 / 合同 三关系全景图 (B.triRel)
  function shotTriRel() {
    const a = B.win(T.c9 - 0.1, T.c11 - 0.15); if (a <= 0) return;
    B.qhead('全学期三大矩阵关系全景图：等价 vs 相似 vs 合同', a, C.peri);
    const stage = B.t < T.c10 ? 1 : (B.t < T.c10c ? 2 : 3);
    B.triRel(stage, a, { y: DY - 55 });

    const gSym = a * gin(T.d2);
    if (gSym > 0) {
      B.xcard('实对称矩阵结论：相似 ⇒ 同特征值 ⇒ 同 (p,q) ⇒ 必合同；但合同 ⇏ 相似！', DX, DY + 205, 810, 66, gSym, C.gpt, 21);
    }
    const gTrap = a * gin(T.g2);
    if (gTrap > 0) {
      B.xcard('高频考点：正定 ⟺ 合同于 Iₙ ✓（p=n, q=0） ·  正定 相似于 Iₙ ✗！', DX, DY + 280, 810, 64, gTrap, gTrap * gin(T.g2no) > 0.5 ? C.free : OK, 21);
    }
  }

  // Shot 5: 套路卡收尾
  function shotOutro() {
    const a = B.win(T.c11 - 0.1, 1e9); if (a <= 0) return;
    B.qhead('5.5 合同、规范形与惯性定理 · 考场套路卡', a, OK);
    [
      '① 见“规范形”：所有非零项除以 √|dᵢ| 化 ±1，正前负后绝唯一',
      '② 判“两实对称阵合同”：不算特征值具体数，只需正负惯性指数 (p, q) 相等',
      '③ 记死三关系不变量：等价看秩 r · 相似看特征值 λ · 合同看 (p, q)',
      '④ 正交变换 Qᵀ = Q⁻¹ 是“既相似又合同”的唯一交集桥梁！',
    ].forEach((tx, i) => {
      B.xcard(tx, DX, DY - 185 + i * 95, 800, 74, a * gin(T.c11 + i * 0.5), i === 3 ? OK : C.peri, 22);
    });
    ctag('下一段 5.6：高频二次型与正定判断题专练 + 第 5 集总收束 →', DX, DY + 235, { px: 27, a: a * gin(T.d3), color: C.ds, font: F.serif });
  }

  function draw(t) {
    B.frame(t, () => { shotIntro(); shotCanon(); shotCounter(); shotTriRel(); shotOutro(); });
  }
  return { TL, draw };
}
