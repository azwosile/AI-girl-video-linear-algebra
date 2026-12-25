// 第 8 章 8.2 Gauss–Seidel：算出来就立刻用（Leon Online §8.1 中段 [待核对原书]：
// 分量即时更新、(D−L)x^(k+1)=Ux^(k)+b、下三角前代不用求逆、同例速度翻倍 ρ(T_GS)=1/12=ρ(T_J)^2、
// 经典 3×3 反例 T_J^3=O 而 ρ(T_GS)=2 发散、SDD 与 SPD 通行证、GPU 并行权衡）。
import { base, C, F, lerp, prog, smooth, smoother, DX, DY, OK, Plane, eqLine, target } from '../common.js';

export const assets = {
  chars: ['claude_smile', 'claude_explain', 'claude_point', 'ds_happy', 'ds_confused', 'ds_proud', 'ds_shock', 'gpt_cross', 'gpt_explain'],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '第八章 · 迭代法',
    title: '8.2 高斯–赛德尔',
    hi: 3,
    en: 'GAUSS-SEIDEL METHOD',
    titleEnd: () => B.L('C02').s,
    pre: { C02: 0.25, C08: 0.35, C11: 0.3, G01: 0.35, C17: 0.35, G02: 0.3, C18: 0.3 },
    post: { C01: 0.3, C06: 0.4, C07: 0.4, C09: 0.35, C10: 0.35, C13: 0.4, C15: 0.4, C16: 0.4, C17: 0.35, C18: 0.35 },
  });
  const { L, cue, TL, ctx, gin, rv, texAt, ctag } = B;
  const T = {
    o: L('C01').s, c2: L('C02').s, ex: L('C03').s, k1: L('C04').s, k1b: cue('C04', '十二分之十一'),
    k2: L('C05').s, k2b: cue('C05', '一百四十四分'), k3: L('C06').s, geo: L('C07').s, geo2: cue('C07', '阶梯折线'),
    d1: L('D01').s, m1: L('C08').s, m2: L('C09').s, d2: L('D02').s, fwd: L('C10').s, fwd2: cue('C10', '前代'),
    tgs: L('C11').s, rho: L('C12').s, rho2: cue('C12', '平方'), dbl: L('C13').s,
    d3: L('D03').s, g1: L('G01').s, cxA: L('C14').s, cxJ: L('C15').s, cxJ2: cue('C15', '零矩阵'),
    cxG: L('C16').s, cxG2: cue('C16', '谱半径等于二'), d4: L('D04').s,
    pass: L('C17').s, pass2: cue('C17', '对称正定'), gpu: L('G02').s, gpu2: cue('G02', '显卡并行'),
    sum: L('C18').s, end: L('C19').s,
  };

  TL.sfx('swoosh_in', 0.3, 0.45);
  TL.sfx('pop', T.c2, 0.28); TL.sfx('click', T.k1, 0.25); TL.sfx('ding', T.k1b, 0.28); TL.sfx('click', T.k2, 0.25); TL.sfx('ding', T.k2b, 0.28); TL.sfx('ding_hi', T.k3, 0.3);
  TL.sfx('whoosh', T.geo2, 0.28); TL.sfx('pluck', T.d1, 0.28); TL.sfx('pop', T.m2, 0.28); TL.sfx('pluck', T.d2, 0.28); TL.sfx('ding', T.fwd2, 0.28);
  TL.sfx('pop', T.tgs, 0.28); TL.sfx('sting', T.rho2, 0.3); TL.sfx('pluck', T.d3, 0.28);
  TL.sfx('crack', T.g1, 0.3); TL.sfx('pop', T.cxA, 0.28); TL.sfx('ding_hi', T.cxJ2, 0.3); TL.sfx('impact', T.cxG2, 0.32); TL.sfx('pluck', T.d4, 0.28);
  TL.sfx('ding', T.pass, 0.28); TL.sfx('ding', T.pass2, 0.28); TL.sfx('bell_soft', T.gpu, 0.3);
  TL.sfx('shimmer', T.sum, 0.32); TL.sfx('shimmer', L('C19').e + 0.2, 0.36);

  // ── Shot A：Jacobi 跳格 vs Gauss–Seidel 阶梯折线同屏对比 ──
  const P = new Plane({ ox: DX - 230, oy: DY + 235, u: 210, R: 3 });
  const PTS_J = [[0, 0], [5 / 4, 4 / 3], [11 / 12, 11 / 12], [49 / 48, 37 / 36]];
  const PTS_GS = [[0, 0], [5 / 4, 11 / 12], [49 / 48, 143 / 144], [577 / 576, 1727 / 1728]];
  function shotA(D) {
    const a = B.win(T.o - 0.2, T.m1 - 0.3); if (a <= 0) return;
    B.card(DX, DY - 345, 780, 96, a * gin(T.c2), OK);
    texAt('gs_eq', DX, DY - 345, 30, { alpha: a * gin(T.c2), reveal: rv(T.c2, 1.3) });

    const gp = a * gin(T.ex - 0.2); if (gp <= 0) return;
    ctx.save(); B.K.clip(D);
    P.grid(ctx, { color: C.gridOld, width: 1.2, alpha: 0.14 * gp });
    P.axes(ctx, { color: C.inkMid, width: 2.2, alpha: 0.6 * gp });
    eqLine(ctx, P, 4, 1, 5, { color: C.i, width: 3.2, alpha: 0.8 * gp });
    eqLine(ctx, P, 1, 3, 4, { color: C.j, width: 3.2, alpha: 0.8 * gp });
    ctx.restore();
    target(ctx, P.S([1, 1]), { color: C.ink, r: 11, alpha: gp });

    // 淡灰虚线显示 Jacobi 轨迹作对比
    B.iterPath(P, PTS_J, 3, C.peri, gp * 0.42, { disc: D, dash: [8, 6], labels: false, arrows: false, r: 5, width: 3 });

    // 高亮绿色阶梯显示 Gauss–Seidel
    let kp = 0;
    if (B.t >= T.k1) kp = lerp(0, 1, smoother(prog(B.t, T.k1, T.k1b + 0.9)));
    if (B.t >= T.k2) kp = lerp(1, 2, smoother(prog(B.t, T.k2, T.k2b + 0.8)));
    if (B.t >= T.k3) kp = lerp(2, 3, smoother(prog(B.t, T.k3, T.k3 + 1.0)));
    B.iterPath(P, PTS_GS, kp, OK, gp, {
      disc: D, stair: true, maxLabels: 3,
      labelOffsets: { 0: [-28, 28], 1: [44, 28], 2: [52, -26] },
    });

    // 右侧对比数值表
    const rows = [
      ['k', 'GS x₁', 'GS x₂'],
      ['1', '1.250', '0.917'],
      ['2', '1.021', '0.993'],
      ['3', '1.002', '0.999'],
    ];
    B.mat(DX + 265, DY + 15, rows, gp * gin(T.k1), {
      cw: 105, ch: 52, px: 24, bracket: false,
      fade: (i) => (i <= 1 ? 1 : i === 2 ? gin(T.k2) : gin(T.k3)),
      col: (i, j) => (i === 0 ? C.inkMid : j > 0 ? OK : C.ink),
    });
    ctag('淡橙=雅可比  青绿=GS阶梯', DX + 250, DY + 175, { px: 22, a: gp * gin(T.geo), color: C.inkMid });
  }

  // ── Shot B：矩阵形式 (D − L)x^(k+1) = Ux^(k) + b 与前代、速度翻倍 ──
  function shotB() {
    const a = B.win(T.m1 - 0.2, T.g1 - 0.3); if (a <= 0) return;
    ctag('下三角前代：无需显式求逆', DX, DY - 385, { px: 34, a, color: OK, font: F.serif });
    texAt('gs_mat', DX, DY - 300, 38, { alpha: a * gin(T.m2 - 0.2), reveal: rv(T.m2, 1.0) });
    texAt('tgs_def', DX, DY - 210, 32, { alpha: a * gin(T.m2 + 1.2) });

    // 下三角前代逐行亮灯动画
    const gf = a * gin(T.fwd) * (1 - gin(T.tgs - 0.2));
    if (gf > 0) {
      const litRow = Math.min(2, Math.floor(prog(B.t, T.fwd2, T.fwd2 + 2.4) * 3));
      const DL = [['d₁', '0', '0'], ['−l₂₁', 'd₂', '0'], ['−l₃₁', '−l₃₂', 'd₃']];
      B.mat(DX, DY - 20, DL, gf, {
        cw: 96, ch: 64, px: 30,
        col: (i, j) => (j > i ? C.inkMid : i <= litRow ? OK : C.ink),
        cell: (i, j) => (i === litRow && j <= i ? { bg: OK, a: 0.28, box: OK } : null),
      });
      ctag('从上往下逐行代出 → 就是“算完就用”', DX, DY + 135, { px: 28, a: gf * gin(T.fwd2), color: OK });
    }

    // 二阶例迭代矩阵与速度翻倍
    const gt = a * gin(T.tgs - 0.2);
    if (gt > 0) {
      texAt('tgs_ex', DX - 180, DY - 30, 34, { alpha: gt });
      B.specCircle(DX + 210, DY - 20, 145, [[0, 0, '0'], [1 / 12, 0, '1/12']], gt * gin(T.rho), {
        maxVal: 1.25, title: 'T_GS 谱圆', titleCol: OK,
        badgeText: 'ρ = 1/12 ≈ 0.083 ✓',
      });
      B.card(DX, DY + 195, 760, 88, gt * gin(T.rho2), C.peri);
      texAt('rho_sq', DX, DY + 195, 32, { alpha: gt * gin(T.rho2) });
      ctag('1 步 GS ≈ 2 步雅可比（速度翻倍！）', DX, DY + 280, { px: 30, a: gt * gin(T.dbl), color: C.peri, font: F.serif });
    }
  }

  // ── Shot C：经典 3×3 反例（Jacobi 3 步精确归零 vs GS ρ=2 发散）──
  function shotC() {
    const a = B.win(T.g1 - 0.2, T.pass - 0.3); if (a <= 0) return;
    ctag('经典反例：GS 不总是更好！', DX, DY - 385, { px: 36, a, color: C.free, font: F.serif });
    texAt('cex_A', DX, DY - 295, 30, { alpha: a * gin(T.cxA) });

    const gJ = a * gin(T.cxJ), gG = a * gin(T.cxG);
    // 左：Jacobi 3 步归零
    B.specCircle(DX - 235, DY - 50, 145, [[0, 0, '0 (三重)']], gJ, {
      maxVal: 1.35, title: 'Jacobi：3 步必中！', titleCol: OK,
      badgeText: 'T_J³ = O，ρ = 0 ✓',
    });
    texAt('cex_TJ', DX - 235, DY + 195, 20, { alpha: gJ });

    // 右：GS 发散
    B.specCircle(DX + 235, DY - 50, 145, [[0, 0, '0'], [2, 0, '2 (二重)']], gG, {
      maxVal: 2.5, title: 'Gauss–Seidel：翻倍炸飞！', titleCol: C.free,
      badgeText: 'ρ(T_GS) = 2 > 1 ✗',
    });
    texAt('cex_TGS', DX + 235, DY + 195, 20, { alpha: gG });
  }

  // ── Shot D：两张通行证 + GPU 并行对照 + 小结 ──
  function shotD() {
    const a = B.win(T.pass - 0.2, 1e9); if (a <= 0) return;
    const g1 = a * (1 - gin(T.sum - 0.2));
    ctag('两张硬核通行证', DX, DY - 375, { px: 36, a: g1, color: OK, font: F.serif });
    B.card(DX - 215, DY - 215, 390, 150, g1 * gin(T.pass), OK);
    ctag('① 严格对角占优', DX - 215, DY - 245, { px: 30, a: g1 * gin(T.pass), color: OK, font: F.serif });
    ctag('Jacobi & GS 双收敛', DX - 215, DY - 190, { px: 26, a: g1 * gin(T.pass), color: C.ink });

    B.card(DX + 215, DY - 215, 390, 150, g1 * gin(T.pass2), C.peri);
    ctag('② 对称正定 (SPD)', DX + 215, DY - 245, { px: 30, a: g1 * gin(T.pass2), color: C.peri, font: F.serif });
    ctag('GS 必收敛（即使 J 发散）', DX + 215, DY - 190, { px: 25, a: g1 * gin(T.pass2), color: C.ink });

    const gG = g1 * gin(T.gpu);
    if (gG > 0) {
      B.card(DX, DY + 35, 780, 170, gG, C.gpt);
      ctag('同济第五章 SPD  +  工程并行权衡', DX, DY - 15, { px: 28, a: gG, color: C.gpt, font: F.serif });
      ctag('Jacobi：各行独立 → GPU 天然并行', DX, DY + 40, { px: 26, a: gG * gin(T.gpu2), color: C.i });
      ctag('Gauss–Seidel：按行依赖 → 串行排队', DX, DY + 88, { px: 26, a: gG * gin(T.gpu2), color: C.inkMid });
    }

    const g2 = a * gin(T.sum - 0.2) * (1 - gin(T.end - 0.2));
    [
      ['算完就用 = (D − L) 下三角前代', OK, T.sum],
      ['常见提速约 2 倍，但不保证处处优于雅可比', C.peri, cue('C18', '但不保证')],
      ['安全通行证：严格对角占优 / 对称正定', C.i, cue('C18', '严格对角占优')],
    ].forEach(([txt, col, t0], i) => ctag(txt, DX, DY - 200 + i * 90, { px: 34, a: g2 * gin(t0), color: col, font: F.serif }));

    const g3 = a * gin(T.end - 0.2);
    ctag('下一节', DX, DY - 130, { px: 32, a: g3, color: C.inkMid });
    ctag('矩阵分裂与谱半径生死线', DX, DY - 20, { px: 68, a: g3 * gin(T.end + 0.4, 0.5), color: C.peri, font: F.serif });
    ctag('彻底证明 ρ(T) < 1', DX, DY + 80, { px: 34, a: g3 * gin(T.end + 0.9), color: OK });
  }

  const SECS = [
    { t0: T.c2 - 0.2, t1: T.m1 - 0.3, head: '算完就用', items: [['新 x₁ 立刻代进下式', T.k1b, { color: OK }], ['3 步误差 < 0.2%', T.k3], ['几何：阶梯折线滑向交点', T.geo2]] },
    { t0: T.m1 - 0.2, t1: T.g1 - 0.3, head: '矩阵与提速', items: [['(D−L)x⁽ᵏ⁺¹⁾ = Ux⁽ᵏ⁾+b', T.m2], ['下三角前代，不求逆', T.fwd2, { color: OK }], ['ρ(T_GS) = ρ(T_J)² 翻倍', T.rho2, { color: C.peri }]] },
    { t0: T.g1 - 0.2, t1: T.pass - 0.3, head: '反例警示', items: [['3×3 反例：T_J³ = O', T.cxJ2, { color: OK }], ['但 ρ(T_GS) = 2 发散', T.cxG2, { color: C.free }]] },
    { t0: T.pass - 0.2, t1: T.sum - 0.3, head: '通行证与并行', items: [['SDD：两者双收敛', T.pass, { color: OK }], ['SPD：GS 必收敛', T.pass2, { color: C.peri }], ['GPU 并行仍看 Jacobi', T.gpu2, { color: C.i }]] },
    { t0: T.sum - 0.2, t1: 1e9, head: '小结', items: [['下三角前代，SDD/SPD 必稳', T.sum, { color: OK }]] },
  ];

  function draw(t) {
    B.frame(t, D => { shotA(D); shotB(); shotC(); shotD(); B.left(SECS); });
  }
  return { TL, draw };
}
