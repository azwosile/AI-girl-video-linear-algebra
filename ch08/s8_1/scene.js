// 第 8 章 8.1 为什么迭代：Jacobi 迭代法（Leon Online §8.1 [待核对原书]：稀疏矩阵填满灾难、Jacobi 分量迭代、收敛例 vs 换行发散例、A = D − L − U、e^(k) = T_J^k e^(0)、ρ(T_J) < 1、严格对角占优）。
// 分镜：百万阶稀疏矩阵 LU 填满灾难 vs 迭代保零 → 二维两直线交点 + Jacobi 同步快照跳格收紧 (1,1) → 交换两行对角变 1 后向外螺旋炸飞
//       → 矩阵分裂 A = D − L − U 与误差方程 e^(k) = T_J^k e^(0) → 复平面单位圆对比 ρ=0.289 vs ρ=3.46 → 范数与严格对角占优安全绿卡 → 同济对照与小结。
import { base, C, F, lerp, prog, smooth, smoother, DX, DY, OK, Plane, eqLine, target } from '../common.js';

export const assets = {
  chars: ['claude_smile', 'claude_explain', 'claude_point', 'ds_confused', 'ds_happy', 'ds_shock', 'ds_think', 'gpt_explain', 'gpt_point'],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '第八章 · 迭代法',
    title: '8.1 雅可比迭代',
    hi: 3,
    en: 'JACOBI ITERATION',
    titleEnd: () => B.L('C02').s,
    pre: { C02: 0.25, C06: 0.35, C11: 0.35, C13: 0.35, C16: 0.3, C19: 0.3, G01: 0.35, C22: 0.3 },
    post: { C01: 0.35, C04: 0.35, C05: 0.35, C09: 0.45, C10: 0.4, C12: 0.4, C15: 0.4, C18: 0.4, C21: 0.35, G02: 0.3, C22: 0.35 },
  });
  const { L, cue, TL, ctx, gin, rv, texAt, ctag } = B;
  const T = {
    o: L('C01').s, c2: L('C02').s, sp: L('C03').s, sp2: cue('C03', '五六个橙色'),
    fill: L('C04').s, fill2: cue('C04', '填满灾难'), d1: L('D01').s, c5: L('C05').s, c5b: cue('C05', '稀疏乘法'),
    ex: L('C06').s, ex2: cue('C06', '精确解'), eq: L('C07').s, eq2: cue('C07', '第二条方程'),
    k1: L('C08').s, k1b: cue('C08', '四分之五'), k2: L('C09').s, k2b: cue('C09', '第三步'),
    geo: L('C10').s, geo2: cue('C10', '越收越紧'), d2: L('D02').s,
    bad: L('C11').s, bad2: cue('C11', '变成了两个一'), badit: L('C12').s, badit2: cue('C12', '负十一'), badit3: cue('C12', '三十七'),
    d3: L('D03').s,
    spl: L('C13').s, spl2: cue('C13', 'D减L减U'), m1: L('C14').s, m1b: cue('C14', '迭代矩阵'),
    err: L('C15').s, err2: cue('C15', '第k步误差'),
    rho: L('C16').s, rho2: cue('C16', '谱半径'), rg: L('C17').s, rb: L('C18').s, rb2: cue('C18', '单位圆外头'),
    d4: L('D04').s, nm: L('C19').s, sdd: L('C20').s, sdd2: cue('C20', '严格对角占优'), sdd3: L('C21').s,
    tj: L('G01').s, tj2: L('G02').s, sum: L('C22').s, end: L('C23').s,
  };

  TL.sfx('swoosh_in', 0.3, 0.45);
  TL.sfx('pop', T.sp2, 0.28); TL.sfx('crack', T.fill2, 0.3); TL.sfx('pluck', T.d1, 0.28); TL.sfx('ding', T.c5b, 0.28);
  TL.sfx('pop', T.ex, 0.28); TL.sfx('pop', T.eq, 0.26); TL.sfx('click', T.k1b, 0.25); TL.sfx('click', T.k2, 0.25); TL.sfx('click', T.k2b, 0.25); TL.sfx('ding_hi', T.geo2, 0.3);
  TL.sfx('pluck', T.d2, 0.28); TL.sfx('sting', T.bad, 0.28); TL.sfx('glitch', T.badit2, 0.28); TL.sfx('impact', T.badit3, 0.32); TL.sfx('pluck', T.d3, 0.3);
  TL.sfx('whoosh', T.spl, 0.28); TL.sfx('pop', T.m1b, 0.28); TL.sfx('sting', T.err2, 0.3);
  TL.sfx('ding', T.rho2, 0.3); TL.sfx('pop', T.rg, 0.28); TL.sfx('crack', T.rb2, 0.3);
  TL.sfx('pluck', T.d4, 0.28); TL.sfx('pop', T.nm, 0.28); TL.sfx('ding_hi', T.sdd3, 0.3);
  TL.sfx('bell_soft', T.tj, 0.3); TL.sfx('pop', T.tj2, 0.25); TL.sfx('shimmer', T.sum, 0.32); TL.sfx('shimmer', L('C23').e + 0.2, 0.36);

  // ── Shot A：稀疏矩阵 LU 填满灾难 vs 迭代保零 ──
  function shotA() {
    const a = B.win(T.o - 0.2, T.ex - 0.3); if (a <= 0) return;
    const g0 = a * (1 - gin(T.sp - 0.2));
    ctag('Leon 官网拓展 · 第 8 章', DX, DY - 240, { px: 34, a: g0 * gin(T.o + 0.2), color: C.inkMid });
    ctag('为什么需要迭代法？', DX, DY - 130, { px: 56, a: g0 * gin(T.c2), color: C.peri, font: F.serif });
    texAt('lu_ops', DX, DY + 20, 44, { alpha: g0 * gin(T.c2 + 1.0) });

    const gs = a * gin(T.sp - 0.2); if (gs <= 0) return;
    const fillP = smoother(prog(B.t, T.fill, T.fill2 + 1.2));
    const gLeft = gs;
    const gRight = gs * gin(T.c5);
    // 左：LU 消元填满
    B.sparseGrid(gRight > 0.05 ? DX - 210 : DX, DY - 40, 320, fillP, gLeft, {
      n: 14, bw: 1, extraBand: 5,
      label: fillP > 0.2 ? 'LU 消元：零被填满（内存爆炸）' : '百万阶稀疏矩阵（99.9% 是零）',
      labelCol: fillP > 0.2 ? C.free : C.peri, labelPx: 24,
    });
    // 右：迭代法保持稀疏
    if (gRight > 0) {
      B.sparseGrid(DX + 210, DY - 40, 320, 0, gRight, {
        n: 14, bw: 1, extraBand: 5, colBand: OK,
        label: '迭代法：只做稀疏乘法（零不变）', labelCol: OK, labelPx: 24,
      });
      ctag('x⁽⁰⁾ → x⁽¹⁾ → x⁽²⁾ → … → x*', DX, DY + 230, { px: 34, a: gRight * gin(T.c5b), color: OK, font: F.serif });
    }
    ctag('填满灾难（Fill-in）', gRight > 0.05 ? DX - 210 : DX, DY - 245, { px: 30, a: gs * gin(T.fill2), color: C.free, font: F.serif });
  }

  // ── Shot B：二维收敛例 Jacobi 同步快照跳格 ──
  const Pgood = new Plane({ ox: DX - 220, oy: DY + 240, u: 210, R: 3 });
  const PTS_GOOD = [[0, 0], [5 / 4, 4 / 3], [11 / 12, 11 / 12], [49 / 48, 37 / 36], [1, 1]];
  function shotB(D) {
    const a = B.win(T.ex - 0.2, T.bad - 0.3); if (a <= 0) return;
    B.card(DX, DY - 340, 820, 120, a * gin(T.ex), C.peri);
    texAt('sys1', DX - 240, DY - 340, 32, { alpha: a * gin(T.ex) });
    texAt('jac1', DX + 130, DY - 340, 28, { alpha: a * gin(T.eq), reveal: rv(T.eq, 1.4) });

    const gp = a * gin(T.ex + 0.5); if (gp <= 0) return;
    ctx.save(); B.K.clip(D);
    Pgood.grid(ctx, { color: C.gridOld, width: 1.2, alpha: 0.14 * gp });
    Pgood.axes(ctx, { color: C.inkMid, width: 2.2, alpha: 0.6 * gp });
    // 两条方程直线：4x+y=5, x+3y=4
    eqLine(ctx, Pgood, 4, 1, 5, { color: C.i, width: 3.5, alpha: 0.85 * gp });
    eqLine(ctx, Pgood, 1, 3, 4, { color: C.j, width: 3.5, alpha: 0.85 * gp });
    ctx.restore();

    target(ctx, Pgood.S([1, 1]), { color: OK, r: 12, alpha: gp * gin(T.ex2) });
    ctag('x* = (1, 1)', Pgood.S([1, 1])[0] - 86, Pgood.S([1, 1])[1] - 36, { px: 24, a: gp * gin(T.ex2), color: OK, font: F.serif });

    // 按台词推进迭代步数 kProg 0 -> 1 -> 2 -> 3 -> 4
    let kp = 0;
    if (B.t >= T.k1b) kp = lerp(0, 1, smoother(prog(B.t, T.k1b, T.k1b + 1.1)));
    if (B.t >= T.k2) kp = lerp(1, 2, smoother(prog(B.t, T.k2, T.k2 + 1.1)));
    if (B.t >= T.k2b) kp = lerp(2, 3, smoother(prog(B.t, T.k2b, T.k2b + 1.1)));
    if (B.t >= T.geo2) kp = lerp(3, 4, smoother(prog(B.t, T.geo2, T.geo2 + 1.2)));
    B.iterPath(Pgood, PTS_GOOD, kp, C.peri, gp, {
      disc: D, maxLabels: 4,
      labelOffsets: { 0: [-28, 28], 1: [42, -26], 2: [-52, 24], 3: [48, 24] },
    });

    // 右侧读数表
    const rows = [
      ['k', 'x₁⁽ᵏ⁾', 'x₂⁽ᵏ⁾'],
      ['0', '0', '0'],
      ['1', '1.250', '1.333'],
      ['2', '0.917', '0.917'],
      ['3', '1.021', '1.028'],
    ];
    B.mat(DX + 265, DY + 25, rows, gp * gin(T.k1), {
      cw: 108, ch: 50, px: 24, bracket: false,
      fade: (i) => (i <= 1 ? 1 : i === 2 ? gin(T.k1b) : i === 3 ? gin(T.k2) : gin(T.k2b)),
      col: (i, j) => (i === 0 ? C.inkMid : i === 4 && j > 0 ? OK : C.ink),
    });
    ctag('误差 < 3%', DX + 265, DY + 195, { px: 28, a: gp * gin(T.d2), color: OK, font: F.serif });
  }

  // ── Shot C：交换两行后剧烈发散 ──
  const Pbad = new Plane({ ox: DX - 90, oy: DY + 95, u: 7.2, R: 60 });
  const PTS_BAD = [[0, 0], [4, 5], [-11, -11], [37, 49]];
  function shotC(D) {
    const a = B.win(T.bad - 0.2, T.spl - 0.3); if (a <= 0) return;
    B.card(DX, DY - 340, 820, 120, a, C.free);
    texAt('sysbad', DX - 240, DY - 340, 32, { alpha: a });
    texAt('jacbad', DX + 125, DY - 340, 28, { alpha: a * gin(T.badit) });

    ctx.save(); B.K.clip(D);
    Pbad.axes(ctx, { color: C.inkMid, width: 2, alpha: 0.55 * a });
    eqLine(ctx, Pbad, 1, 3, 4, { color: C.j, width: 2.5, alpha: 0.6 * a });
    eqLine(ctx, Pbad, 4, 1, 5, { color: C.i, width: 2.5, alpha: 0.6 * a });
    ctx.restore();

    let kp = 0;
    if (B.t >= T.badit) kp = lerp(0, 1, smoother(prog(B.t, T.badit + 1.0, T.badit + 2.0)));
    if (B.t >= T.badit2) kp = lerp(1, 2, smoother(prog(B.t, T.badit2, T.badit2 + 1.0)));
    if (B.t >= T.badit3) kp = lerp(2, 3, smoother(prog(B.t, T.badit3, T.badit3 + 1.1)));
    B.iterPath(Pbad, PTS_BAD, kp, C.free, a * gin(T.badit), {
      disc: D, maxLabels: 4,
      labelOffsets: { 0: [-24, 24], 1: [34, -22], 2: [-42, 26], 3: [-50, -24] },
    });

    const rows = [
      ['k', 'x₁', 'x₂'],
      ['1', '4', '5'],
      ['2', '−11', '−11'],
      ['3', '37', '49'],
    ];
    B.mat(DX + 280, DY + 45, rows, a * gin(T.badit), {
      cw: 94, ch: 52, px: 26, bracket: false,
      fade: (i) => (i <= 1 ? 1 : i === 2 ? gin(T.badit2) : gin(T.badit3)),
      col: (i) => (i === 0 ? C.inkMid : C.free),
    });
    ctag('螺旋炸飞！', DX + 280, DY + 205, { px: 32, a: a * gin(T.d3), color: C.free, font: F.serif });
  }

  // ── Shot D：矩阵分裂 A = D − L − U 与误差方程 ──
  function shotD() {
    const a = B.win(T.spl - 0.2, T.rho - 0.3); if (a <= 0) return;
    ctag('矩阵分裂视角', DX, DY - 385, { px: 36, a, color: C.peri, font: F.serif });
    texAt('split', DX, DY - 300, 44, { alpha: a * gin(T.spl2), reveal: rv(T.spl2, 1.1) });

    // 彩色三角块示意 A = D - L - U
    const gM = a * gin(T.spl2 + 0.3) * (1 - gin(T.err - 0.2));
    if (gM > 0) {
      const pat = [['d₁', '−u', '−u'], ['−l', 'd₂', '−u'], ['−l', '−l', 'd₃']];
      B.mat(DX, DY - 150, pat, gM, {
        cw: 84, ch: 56, px: 28,
        col: (i, j) => (i === j ? C.peri : i > j ? C.j : C.i),
        cell: (i, j) => (i === j ? { bg: C.peri, a: 0.22 } : i > j ? { bg: C.j, a: 0.14 } : { bg: C.i, a: 0.14 }),
      });
    }
    texAt('mat_it', DX, DY + 25, 36, { alpha: a * gin(T.m1) });
    B.card(DX, DY + 135, 760, 88, a * gin(T.m1b), C.peri);
    texAt('tj_def', DX, DY + 135, 32, { alpha: a * gin(T.m1b) });

    const ge = a * gin(T.err);
    if (ge > 0) {
      B.card(DX, DY - 135, 720, 108, ge, OK);
      texAt('err_eq', DX, DY - 135, 38, { alpha: ge, reveal: rv(T.err2, 1.1) });
      ctag('每走一步，误差乘一次 T_J', DX, DY - 40, { px: 28, a: ge * gin(T.err2), color: OK });
    }
  }

  // ── Shot E：复平面单位圆对比好顺序 vs 坏顺序 ──
  function shotE() {
    const a = B.win(T.rho - 0.2, T.nm - 0.3); if (a <= 0) return;
    B.card(DX, DY - 365, 680, 86, a, C.peri);
    texAt('rho_cond', DX, DY - 365, 36, { alpha: a * gin(T.rho2) });

    const gG = a * gin(T.rg), gB = a * gin(T.rb);
    B.specCircle(DX - 220, DY - 40, 175, [[0.2887, 0, '+√3/6'], [-0.2887, 0, '−√3/6']], gG, {
      maxVal: 1.35, title: '好顺序 A', titleCol: OK,
      badgeText: 'ρ ≈ 0.289 < 1 ✓',
    });
    texAt('tj_good', DX - 220, DY + 235, 24, { alpha: gG });

    B.specCircle(DX + 220, DY - 40, 175, [[3.464, 0, '+2√3'], [-3.464, 0, '−2√3']], gB, {
      maxVal: 4.0, title: '交换两行后', titleCol: C.free,
      badgeText: 'ρ ≈ 3.46 > 1 ✗',
    });
    texAt('tj_bad', DX + 220, DY + 235, 24, { alpha: gB });
  }

  // ── Shot F：范数与严格对角占优安全绿卡 ──
  function shotF() {
    const a = B.win(T.nm - 0.2, T.tj - 0.3); if (a <= 0) return;
    ctag('免算特征值的安全绿卡', DX, DY - 380, { px: 36, a, color: OK, font: F.serif });
    B.card(DX, DY - 285, 520, 82, a, C.i);
    texAt('norm_bd', DX, DY - 285, 36, { alpha: a });

    const gs = a * gin(T.sdd);
    if (gs > 0) {
      B.card(DX, DY - 155, 760, 96, gs, OK);
      texAt('sdd', DX, DY - 155, 32, { alpha: gs, reveal: rv(T.sdd, 1.3) });
      ctag('严格对角占优（SDD）', DX, DY - 60, { px: 30, a: gs * gin(T.sdd2), color: OK, font: F.serif });
    }
    const ge = a * gin(T.sdd3);
    if (ge > 0) {
      // 行对比条形示意：行 1（4 vs 1）、行 2（3 vs 1）
      B.bars(DX - 180, DY + 205, [4, 1], 5, ge, { cols: [C.peri, C.inkMid], labels: ['|a₁₁|=4', '|a₁₂|=1'], w: 72, gap: 36, hMax: 170 });
      B.bars(DX + 180, DY + 205, [3, 1], 5, ge, { cols: [C.peri, C.inkMid], labels: ['|a₂₂|=3', '|a₂₁|=1'], w: 72, gap: 36, hMax: 170 });
      texAt('sdd_ex', DX, DY + 285, 30, { alpha: ge });
    }
  }

  // ── Shot G：同济对照 + 小结 + 下一节预告 ──
  function shotG() {
    const a = B.win(T.tj - 0.2, 1e9); if (a <= 0) return;
    const g1 = a * (1 - gin(T.sum - 0.2));
    ctag('同济第六版串联', DX, DY - 310, { px: 36, a: g1, color: C.gpt, font: F.serif });
    ctag('第三章换行凑对角占优  +  第五章特征值判收敛', DX, DY - 210, { px: 30, a: g1 * gin(T.tj + 0.8), color: C.ink });
    B.card(DX, DY - 70, 720, 100, g1 * gin(T.tj2), C.i);
    ctag('避坑：严格对角占优只是充分条件，非必要！', DX, DY - 70, { px: 30, a: g1 * gin(T.tj2), color: C.i, font: F.serif });

    const g2 = a * gin(T.sum - 0.2) * (1 - gin(T.end - 0.2));
    [
      ['大稀疏矩阵 → 迭代避开填满灾难', C.ink, T.sum],
      ['A = D − L − U  →  T_J = D⁻¹(L + U)', C.peri, cue('C22', 'D减L减U')],
      ['收敛充要：ρ(T_J) < 1', OK, cue('C22', '谱半径小于一')],
      ['免算特征值快检：严格对角占优', C.i, cue('C22', '严格对角占优')],
    ].forEach(([txt, col, t0], i) => ctag(txt, DX, DY - 240 + i * 82, { px: 34, a: g2 * gin(t0), color: col, font: F.serif }));

    const g3 = a * gin(T.end - 0.2);
    ctag('下一节', DX, DY - 130, { px: 32, a: g3, color: C.inkMid });
    ctag('高斯–赛德尔迭代', DX, DY - 25, { px: 82, a: g3 * gin(T.end + 0.4, 0.5), color: C.peri, font: F.serif });
    ctag('算出来，就立刻用！', DX, DY + 80, { px: 36, a: g3 * gin(T.end + 0.9), color: OK });
  }

  const SECS = [
    { t0: T.sp - 0.2, t1: T.ex - 0.3, head: '稀疏与迭代', items: [['LU 填满灾难 ⅓n³', T.fill2, { color: C.free }], ['迭代保零，只做稀疏乘法', T.c5b, { color: OK }]] },
    { t0: T.ex - 0.2, t1: T.spl - 0.3, head: '雅可比实战', items: [['按对角元解出 xᵢ', T.eq], ['好顺序：3 步逼近 (1,1)', T.k2b, { color: OK }], ['交换两行：剧烈发散！', T.badit2, { color: C.free }]] },
    { t0: T.spl - 0.2, t1: T.nm - 0.3, head: '分裂与谱半径', items: [['A = D − L − U', T.spl2, { color: C.peri }], ['e⁽ᵏ⁾ = T_Jᵏ e⁽⁰⁾', T.err2], ['生死线：ρ(T_J) < 1', T.rho2, { color: OK }]] },
    { t0: T.nm - 0.2, t1: T.sum - 0.3, head: '对角占优', items: [['ρ(T_J) ≤ ‖T_J‖ < 1', T.nm, { color: C.i }], ['|aᵢᵢ| > Σ|aᵢⱼ| 必收敛', T.sdd2, { color: OK }], ['充分不必要', T.tj2, { color: C.gpt }]] },
    { t0: T.sum - 0.2, t1: 1e9, head: '小结', items: [['生死线 ρ(T_J) < 1', T.sum, { color: C.peri }]] },
  ];

  function draw(t) {
    B.frame(t, D => { shotA(); shotB(D); shotC(D); shotD(); shotE(); shotF(); shotG(); B.left(SECS); });
  }
  return { TL, draw };
}
