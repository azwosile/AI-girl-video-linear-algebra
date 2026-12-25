// 第 8 章 8.4 对角占优与误差估计（Leon Online §8.2 后段 [待核对原书]：
// 严格对角占优（SDD）定义与 3×3 实战 A=[[5,-1,1],[1,4,-1],[1,1,5]]、‖T_J‖∞ = 1/2 < 1 与 ‖T_GS‖∞ ≤ ‖T_J‖∞ < 1、
// 三角不等式 + 等比级数推出先验误差界与后验误差界、k=22 步预估、k=2 真误差 0.1 ≤ 后验 0.4 ≤ 先验 0.7、
// 残差停机陷阱 cond(A) 与慢收敛 ρ=0.999 放大千倍陷阱、工程双保险停机标准）。
import { base, C, F, lerp, prog, smooth, smoother, DX, DY, OK } from '../common.js';

export const assets = {
  chars: ['claude_smile', 'claude_explain', 'claude_point', 'ds_think', 'ds_proud', 'gpt_cross', 'gpt_explain'],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '第八章 · 迭代法',
    title: '8.4 对角占优与误差',
    hi: 3,
    en: 'DIAGONAL DOMINANCE & BOUNDS',
    titleEnd: () => B.L('C02').s,
    pre: { C02: 0.25, D01: 0.25, C12: 0.3, D02: 0.25, G01: 0.25, G02: 0.3, C17: 0.3 },
    post: { C01: 0.3, C06: 0.4, C09: 0.35, C11: 0.4, C13: 0.35, C15: 0.4, G01: 0.35, C16: 0.35, G02: 0.3, C17: 0.35 },
  });
  const { L, cue, TL, ctx, gin, rv, texAt, ctag } = B;
  const T = {
    o: L('C01').s, sdd: L('C02').s, sdd2: cue('C02', '严格对角占优'),
    ex: L('C03').s, ex2: cue('C03', '精确解'),
    cmp: L('C04').s, r1: cue('C04', '第一行五大于二'), r2: cue('C04', '第二行四大于二'), r3: cue('C04', '第三行五大于二'),
    tj: L('C05').s, tj2: cue('C05', '无穷范数是二分之一'),
    tgs: L('C06').s, tgs2: cue('C06', '全员绿灯'),
    d1: L('D01').s, c7: L('C07').s, tri: L('C08').s, tri2: cue('C08', '三角不等式'),
    geo: L('C09').s, geo2: cue('C09', '等比级数'),
    pri: L('C10').s, pri2: cue('C10', '先验误差界'),
    pos: L('C11').s, pos2: cue('C11', '后验误差界'),
    run1: L('C12').s, run1b: cue('C12', '五分之七'),
    k22: L('C13').s, k22b: cue('C13', '二十二步'),
    run2: L('C14').s, run2b: cue('C14', '零点四'),
    chk: L('C15').s, chkP: cue('C15', '先验界是零点七'), chkQ: cue('C15', '后验界立刻收紧'), chkT: cue('C15', '真实误差其实只有零点一'),
    d2: L('D02').s, g1: L('G01').s, g1R: cue('G01', '残差小'), g1C: cue('G01', '条件数'),
    slw: L('C16').s, slwK: cue('C16', '高达一千'),
    g2: L('G02').s, g2D: cue('G02', '双保险停机'),
    sum: L('C17').s, sum2: cue('C17', '先验和后验'), sum3: cue('C17', '别只看残差'),
    end: L('C18').s,
  };

  TL.sfx('swoosh_in', 0.3, 0.45);
  TL.sfx('pop', T.sdd2, 0.28); TL.sfx('pop', T.ex, 0.26);
  TL.sfx('click', T.r1, 0.25); TL.sfx('click', T.r2, 0.25); TL.sfx('click', T.r3, 0.25);
  TL.sfx('ding', T.tj2, 0.3); TL.sfx('ding_hi', T.tgs2, 0.32);
  TL.sfx('pluck', T.d1, 0.28); TL.sfx('pop', T.tri2, 0.26); TL.sfx('whoosh', T.geo2, 0.28);
  TL.sfx('ding', T.pri2, 0.28); TL.sfx('ding_hi', T.pos2, 0.3);
  TL.sfx('click', T.run1b, 0.25); TL.sfx('sting', T.k22b, 0.3); TL.sfx('click', T.run2b, 0.25);
  TL.sfx('ding', T.chkP, 0.25); TL.sfx('ding', T.chkQ, 0.26); TL.sfx('ding_hi', T.chkT, 0.32);
  TL.sfx('pluck', T.d2, 0.28); TL.sfx('crack', T.g1R, 0.32); TL.sfx('impact', T.slwK, 0.3);
  TL.sfx('bell_soft', T.g2D, 0.32); TL.sfx('shimmer', T.sum, 0.32); TL.sfx('shimmer', L('C18').e + 0.2, 0.36);

  // ── Shot A：严格对角占优定义 + 3×3 逐行橙色主对角条压过其余块之和 + ‖T_J‖∞ = 1/2 ──
  function shotA() {
    const a = B.win(T.o - 0.2, T.d1 - 0.3); if (a <= 0) return;
    ctag('一眼判收敛：严格对角占优（SDD）', DX, DY - 385, { px: 34, a: a * gin(T.sdd), color: OK, font: F.serif });
    B.card(DX, DY - 295, 740, 88, a * gin(T.sdd), OK);
    texAt('sdd_def', DX, DY - 295, 34, { alpha: a * gin(T.sdd), reveal: rv(T.sdd, 1.2) });

    // 左：3×3 矩阵格子（橙色高亮主对角元）
    const gEx = a * gin(T.ex);
    if (gEx > 0) {
      const Arows = [['5', '−1', '1'], ['1', '4', '−1'], ['1', '1', '5']];
      ctag('3×3 实战矩阵 A', DX - 210, DY - 175, { px: 26, a: gEx, color: C.inkMid });
      B.mat(DX - 210, DY - 50, Arows, gEx, {
        cw: 84, ch: 64, px: 32,
        col: (i, j) => (i === j ? C.peri : C.ink),
        cell: (i, j) => (i === j ? { bg: C.peri, a: 0.26, box: C.peri } : { bg: C.inkMid, a: 0.1 }),
      });
      ctag('b = (5, 4, 7)ᵀ    x* = (1, 1, 1)ᵀ', DX - 210, DY + 95, { px: 24, a: gEx * gin(T.ex2), color: OK, font: F.serif });
    }

    // 右：逐行橙色主对角条 vs 灰色非对角绝对值之和（精准对应 C04 台词）
    const gCmp = a * gin(T.cmp);
    if (gCmp > 0) {
      ctag('橙色 |aᵢᵢ|  vs  灰色 Σ|aᵢⱼ|', DX + 210, DY - 175, { px: 24, a: gCmp, color: C.peri });
      const rows = [
        ['行1', 5, 2, T.r1, '5 > 2 ✓'],
        ['行2', 4, 2, T.r2, '4 > 2 ✓'],
        ['行3', 5, 2, T.r3, '5 > 2 ✓'],
      ];
      rows.forEach(([lb, diagV, offV, t0, txt], i) => {
        const ra = gCmp * gin(t0); if (ra <= 0) return;
        const yy = DY - 105 + i * 74;
        const xBase = DX + 75, sc = 42;
        ctag(lb, xBase - 42, yy + 10, { px: 22, a: ra, color: C.inkMid });
        ctx.save(); ctx.globalAlpha = ra * 0.9;
        ctx.fillStyle = C.peri; ctx.fillRect(xBase, yy - 12, diagV * sc, 20);
        ctx.fillStyle = C.inkMid; ctx.globalAlpha = ra * 0.55; ctx.fillRect(xBase, yy + 12, offV * sc, 16);
        ctx.restore();
        ctag(txt, xBase + diagV * sc + 58, yy + 6, { px: 22, a: ra, color: OK, font: F.serif });
      });
    }

    // 下方：‖T_J‖∞ = 1/2 < 1 与 ‖T_GS‖∞ ≤ ‖T_J‖∞ < 1 全员绿灯
    const gT = a * gin(T.tj);
    if (gT > 0) {
      B.card(DX, DY + 215, 800, 126, gT, OK);
      texAt('tj_norm', DX, DY + 185, 30, { alpha: gT * gin(T.tj2 - 0.3) });
      texAt('tgs_norm', DX, DY + 245, 30, { alpha: gT * gin(T.tgs) });
    }
  }

  // ── Shot B：压缩映射等比级数 → 先验误差界 & 后验误差界两把停机尺 ──
  function shotB() {
    const a = B.win(T.d1 - 0.2, T.run1 - 0.3); if (a <= 0) return;
    ctag('不知道真解 x*，怎么知道离它多远？', DX, DY - 385, { px: 34, a, color: C.peri, font: F.serif });
    texAt('step_con', DX, DY - 295, 34, { alpha: a * gin(T.tri) });

    // 等比缩水步长示意图：每步乘 ‖T‖ 的串联阶梯线段
    const gSeg = a * gin(T.geo);
    if (gSeg > 0) {
      const yLine = DY - 175;
      let sx = DX - 320;
      const lens = [260, 130, 65, 32, 16];
      const cols = [C.peri, C.i, OK, OK, OK];
      lens.forEach((len, i) => {
        const sa = gSeg * gin(T.geo + i * 0.25);
        if (sa <= 0) return;
        B.line2([sx, yLine], [sx + len - 6, yLine], cols[i], sa, 10);
        if (i < 3) ctag(i === 0 ? 'd₁' : i === 1 ? '‖T‖d₁' : '‖T‖²d₁', sx + len / 2, yLine - 30, { px: 22, a: sa, color: cols[i], font: F.serif });
        sx += len;
      });
      ctag('… → x*', sx + 48, yLine, { px: 26, a: gSeg * gin(T.geo2), color: OK, font: F.serif });
      ctag('等比级数总和 = 首项 / (1 − ‖T‖)', DX, yLine + 44, { px: 24, a: gSeg * gin(T.geo2), color: C.inkMid });
    }

    // 先验界 & 后验界双卡
    const gPri = a * gin(T.pri), gPos = a * gin(T.pos);
    if (gPri > 0) {
      B.card(DX, DY - 15, 790, 128, gPri, C.peri);
      ctag('① 先验误差界（刚走第 1 步就能预算总步数）', DX, DY - 54, { px: 24, a: gPri, color: C.peri, font: F.serif });
      texAt('prior_bd', DX, DY + 10, 32, { alpha: gPri, reveal: rv(T.pri2, 1.1) });
    }
    if (gPos > 0) {
      B.card(DX, DY + 150, 790, 128, gPos, OK);
      ctag('② 后验误差界（边算边看最新步长，通常更紧！）', DX, DY + 111, { px: 24, a: gPos, color: OK, font: F.serif });
      texAt('post_bd', DX, DY + 175, 32, { alpha: gPos, reveal: rv(T.pos2, 1.1) });
    }
  }

  // ── Shot C：3×3 实战算 k=1, k=2 与 k=22 预报 + 误差界标尺对比 (0.1 ≤ 0.4 ≤ 0.7) ──
  function shotC() {
    const a = B.win(T.run1 - 0.2, T.d2 - 0.3); if (a <= 0) return;
    ctag('3×3 实战测尺：‖T_J‖∞ = 0.5', DX, DY - 385, { px: 34, a, color: OK, font: F.serif });

    // 左：迭代记录表
    const rows = [
      ['k', 'x₁', 'x₂', 'x₃', '步长'],
      ['0', '0', '0', '0', '—'],
      ['1', '1.00', '1.00', '1.40', '1.4'],
      ['2', '0.92', '1.10', '1.00', '0.4'],
    ];
    B.mat(DX - 165, DY - 175, rows, a, {
      cw: 88, ch: 54, px: 24, bracket: false,
      fade: (i) => (i <= 1 ? 1 : i === 2 ? gin(T.run1b) : gin(T.run2)),
      col: (i, j) => (i === 0 ? C.inkMid : j === 4 ? C.peri : i === 3 ? OK : C.ink),
      cell: (i, j) => (i >= 2 && j === 4 ? { bg: C.peri, a: 0.16 } : null),
    });

    // 右上：k = 22 步先验预报卡片
    const gK = a * gin(T.k22);
    if (gK > 0) {
      B.card(DX + 245, DY - 175, 375, 165, gK, C.peri);
      ctag('先验预算（精度 10⁻⁶）', DX + 245, DY - 225, { px: 24, a: gK, color: C.peri, font: F.serif });
      texAt('k22_eq', DX + 245, DY - 160, 21, { alpha: gK });
      ctag('k = 22 步稳妥达标 ✓', DX + 245, DY - 115, { px: 24, a: gK * gin(T.k22b), color: OK, font: F.serif });
    }

    // 下方：k = 2 三条误差柱状标尺对比 0.10 ≤ 0.40 ≤ 0.70
    const gChk = a * gin(T.chk);
    if (gChk > 0) {
      const vPri = B.t >= T.chkP ? 0.70 : 0.001;
      const vPos = B.t >= T.chkQ ? 0.40 : 0.001;
      const vTru = B.t >= T.chkT ? 0.10 : 0.001;
      B.bars(DX, DY + 195, [vTru, vPos, vPri], 0.85, gChk, {
        cols: [OK, C.i, C.peri],
        labels: ['真实误差 0.10', '后验界 0.40', '先验界 0.70'],
        w: 110, gap: 80, hMax: 180, fmt: v => (v < 0.01 ? '' : v.toFixed(2)),
      });
      ctag('k = 2：真实误差 0.10  ≤  后验界 0.40  ≤  先验界 0.70', DX, DY + 285, { px: 28, a: gChk * gin(T.chkT), color: OK, font: F.serif });
    }
  }

  // ── Shot D：两大停机陷阱（残差 × cond(A) 与慢收敛放大千倍）+ 工程双保险 ──
  function shotD() {
    const a = B.win(T.d2 - 0.2, T.sum - 0.3); if (a <= 0) return;
    ctag('两大停机陷阱与工程双保险', DX, DY - 385, { px: 34, a, color: C.free, font: F.serif });

    // 陷阱 1：残差小 ≠ 误差小（回忆 7.4b 条件数）
    const g1 = a * gin(T.g1);
    if (g1 > 0) {
      B.card(DX - 210, DY - 175, 400, 210, g1, C.free);
      ctag('陷阱 ① 残差小 ≠ 误差小', DX - 210, DY - 245, { px: 26, a: g1, color: C.free, font: F.serif });
      texAt('cond_trap', DX - 210, DY - 165, 28, { alpha: g1 * gin(T.g1C) });
      ctag('病态矩阵：‖r‖=10⁻⁸ 仍可能错离谱', DX - 210, DY - 98, { px: 22, a: g1 * gin(T.g1C), color: C.inkMid });
    }

    // 陷阱 2：慢收敛 ρ = 0.999 放大系数高达 1000
    const g2 = a * gin(T.slw);
    if (g2 > 0) {
      B.card(DX + 210, DY - 175, 400, 210, g2, C.peri);
      ctag('陷阱 ② 慢收敛步长欺骗', DX + 210, DY - 245, { px: 26, a: g2, color: C.peri, font: F.serif });
      texAt('amp_trap', DX + 210, DY - 165, 28, { alpha: g2 });
      ctag('步长 10⁻⁶ × 1000 → 真误差 10⁻³！', DX + 210, DY - 98, { px: 22, a: g2 * gin(T.slwK), color: C.free, font: F.serif });
    }

    // 底部：工程双保险停机标准
    const gD = a * gin(T.g2);
    if (gD > 0) {
      B.card(DX, DY + 125, 810, 190, gD, OK);
      ctag('工程双保险停机准则（+ 最大迭代上限）', DX, DY + 65, { px: 28, a: gD * gin(T.g2D), color: OK, font: F.serif });
      texAt('dual_stop', DX, DY + 135, 26, { alpha: gD * gin(T.g2D) });
      ctag('严格对角占优讨喜之处：把 cond(A) 也一起压住了！', DX, DY + 195, { px: 23, a: gD * gin(T.g2 + 4.0), color: C.gpt });
    }
  }

  // ── Shot E：小结 + 下一节 SOR 预告 ──
  function shotE() {
    const a = B.win(T.sum - 0.2, 1e9); if (a <= 0) return;
    const g1 = a * (1 - gin(T.end - 0.2));
    [
      ['严格对角占优：A 可逆 + Jacobi/GS 全员绿灯', OK, T.sum],
      ['‖T‖ < 1：先验预算总步数，后验实时紧估真误差', C.peri, T.sum2],
      ['停机双保险：步长 + 残差 + 上限，严防病态与慢收敛', C.free, T.sum3],
    ].forEach(([txt, col, t0], i) => ctag(txt, DX, DY - 210 + i * 95, { px: 32, a: g1 * gin(t0), color: col, font: F.serif }));

    const g2 = a * gin(T.end - 0.2);
    ctag('下一节', DX, DY - 130, { px: 32, a: g2, color: C.inkMid });
    ctag('SOR 超松弛迭代', DX, DY - 20, { px: 82, a: g2 * gin(T.end + 0.4, 0.5), color: C.peri, font: F.serif });
    ctag('给高斯–赛德尔装上涡轮增压！', DX, DY + 80, { px: 34, a: g2 * gin(T.end + 0.9), color: OK });
  }

  const SECS = [
    { t0: T.sdd - 0.2, t1: T.d1 - 0.3, head: '严格对角占优', items: [['|aᵢᵢ| > Σ|aᵢⱼ|', T.sdd2, { color: OK }], ['3×3 例：‖T_J‖∞ = ½', T.tj2, { color: C.peri }], ['‖T_GS‖∞ ≤ ‖T_J‖∞ < 1', T.tgs2, { color: OK }]] },
    { t0: T.d1 - 0.2, t1: T.run1 - 0.3, head: '两条停机尺', items: [['步长按 ‖T‖ 等比缩水', T.geo2], ['先验界：预算总步数', T.pri2, { color: C.peri }], ['后验界：实时更紧', T.pos2, { color: OK }]] },
    { t0: T.run1 - 0.2, t1: T.d2 - 0.3, head: '实战验算', items: [['先验预报 k = 22 步', T.k22b, { color: C.peri }], ['k=2: 0.1 ≤ 0.4 ≤ 0.7', T.chkT, { color: OK }]] },
    { t0: T.d2 - 0.2, t1: T.sum - 0.3, head: '停机陷阱', items: [['残差小 × cond(A) 陷阱', T.g1C, { color: C.free }], ['ρ=0.999 步长放大千倍', T.slwK, { color: C.peri }], ['双保险 + 迭代上限', T.g2D, { color: OK }]] },
    { t0: T.sum - 0.2, t1: 1e9, head: '小结', items: [['SDD 绿灯 + 双保险停机', T.sum, { color: OK }]] },
  ];

  function draw(t) {
    B.frame(t, () => { shotA(); shotB(); shotC(); shotD(); shotE(); B.left(SECS); });
  }
  return { TL, draw };
}
