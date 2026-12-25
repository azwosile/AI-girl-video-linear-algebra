// 第 8 章 8.3 矩阵分裂与收敛充要条件（Leon Online §8.2 [待核对原书]：
// A = M − N 统一分裂、T = M⁻¹N、e^(k) = T^k e^(0)、lim T^k = O <=> ρ(T) < 1 充要证明、
// 不可对角化亏损阵 J = [[1/2, 1], [0, 1/2]] 指数压倒多项式伏笔第 9 章 Jordan、
// ρ(T) ≤ ‖T‖ 与反例 T = [[0, 2], [1/8, 0]]（‖T‖∞ = 2 但 ρ = 0.5）、收敛速度 3.3 步 vs 229 步）。
import { base, C, F, lerp, prog, smooth, smoother, DX, DY, OK } from '../common.js';

export const assets = {
  chars: ['claude_smile', 'claude_explain', 'claude_point', 'ds_think', 'ds_confused', 'ds_proud', 'gpt_explain'],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '第八章 · 迭代法',
    title: '8.3 分裂与谱半径',
    hi: 3,
    en: 'SPLITTING & SPECTRAL RADIUS',
    titleEnd: () => B.L('C02').s,
    pre: { C02: 0.25, C07: 0.3, C10: 0.3, D02: 0.25, C15: 0.3, C18: 0.3, G01: 0.3 },
    post: { C01: 0.3, C04: 0.35, C06: 0.4, C09: 0.4, C11: 0.4, C14: 0.4, C17: 0.4, C18: 0.35, G01: 0.3 },
  });
  const { L, cue, TL, ctx, gin, rv, texAt, ctag } = B;
  const T = {
    o: L('C01').s, sp: L('C02').s, sp2: cue('C02', '矩阵分裂'), spMN: cue('C02', 'M减N'),
    tc: L('C03').s, tc2: cue('C03', '迭代矩阵T'), fam: L('C04').s,
    err: L('C05').s, err2: cue('C05', '第k步误差'),
    thm: L('C06').s, thm2: cue('C06', '谱半径严格小于一'), d1: L('D01').s,
    nec: L('C07').s, nec2: L('C08').s, necL: cue('C08', '拉姆达的k次方'), necC: L('C09').s, necC2: cue('C09', '圆上或者圆外'),
    suf: L('C10').s, sufD: cue('C10', '可对角化'), suf2: L('C11').s, sufE: cue('C11', '指数衰减'),
    d2: L('D02').s, def: L('C12').s, defK: L('C13').s, def2: cue('C13', 'k等于二'), def10: cue('C13', 'k等于十'), defP: cue('C13', '压倒多项式'),
    jor: L('C14').s, jor2: cue('C14', '若尔当标准形'),
    nm: L('C15').s, nm2: cue('C15', '从属矩阵范数'),
    cex: L('C16').s, cexN: cue('C16', '无穷范数等于二'), cexR: cue('C16', '谱半径只有零点五'),
    cexP: L('C17').s, cexP2: cue('C17', '四分之一'), cexD: cue('C17', '判死刑'),
    spd: L('C18').s, spdA: cue('C18', '三点三步'), spdB: cue('C18', '二百二十九步'),
    g1: L('G01').s, d3: L('D03').s, d3R: cue('D03', '谱半径小于一'), d3N: cue('D03', '范数小于一'),
    end: L('C19').s,
  };

  TL.sfx('swoosh_in', 0.3, 0.45);
  TL.sfx('pop', T.sp2, 0.28); TL.sfx('pop', T.tc2, 0.28); TL.sfx('click', T.fam, 0.25);
  TL.sfx('sting', T.err2, 0.3); TL.sfx('ding_hi', T.thm2, 0.32); TL.sfx('pluck', T.d1, 0.28);
  TL.sfx('pop', T.nec, 0.28); TL.sfx('crack', T.necL, 0.3); TL.sfx('glitch', T.necC2, 0.28);
  TL.sfx('ding', T.sufD, 0.28); TL.sfx('ding_hi', T.sufE, 0.3);
  TL.sfx('pluck', T.d2, 0.28); TL.sfx('pop', T.def, 0.28); TL.sfx('click', T.def2, 0.25); TL.sfx('ding', T.def10, 0.28); TL.sfx('shimmer', T.jor2, 0.32);
  TL.sfx('pop', T.nm2, 0.28); TL.sfx('sting', T.cexN, 0.3); TL.sfx('ding', T.cexR, 0.28); TL.sfx('ding_hi', T.cexP2, 0.3);
  TL.sfx('pop', T.spdA, 0.26); TL.sfx('impact', T.spdB, 0.3);
  TL.sfx('bell_soft', T.g1, 0.3); TL.sfx('shimmer', T.d3, 0.32); TL.sfx('shimmer', L('C19').e + 0.2, 0.36);

  // ── Shot A：矩阵分裂统一框架 + 误差递推 + 核心充要定理 ──
  function shotA() {
    const a = B.win(T.o - 0.2, T.nec - 0.3); if (a <= 0) return;
    ctag('迭代法的统一引擎：矩阵分裂', DX, DY - 385, { px: 36, a: a * gin(T.sp), color: C.peri, font: F.serif });
    texAt('split_mn', DX, DY - 300, 36, { alpha: a * gin(T.spMN), reveal: rv(T.spMN, 1.2) });
    texAt('iter_tc', DX, DY - 210, 32, { alpha: a * gin(T.tc), reveal: rv(T.tc, 1.2) });

    // 三张分裂零件卡片（Jacobi / GS / SOR）在讲完 C04、进入 C05 误差前展示
    const gFam = a * gin(T.fam) * (1 - gin(T.err - 0.2));
    if (gFam > 0) {
      [
        ['Jacobi', 'M = D', C.peri, -260],
        ['Gauss–Seidel', 'M = D − L', OK, 0],
        ['SOR (8.5)', 'M = ω⁻¹D − L', C.i, 260],
      ].forEach(([name, eq, col, dx], idx) => {
        const fa = gFam * gin(T.fam + idx * 1.1);
        B.card(DX + dx, DY - 40, 235, 130, fa, col);
        ctag(name, DX + dx, DY - 68, { px: 26, a: fa, color: col, font: F.serif });
        ctag(eq, DX + dx, DY - 15, { px: 26, a: fa, color: C.ink, font: F.serif });
      });
    }

    // 误差方程 + 充要定理卡片
    const gE = a * gin(T.err);
    if (gE > 0) {
      B.card(DX, DY - 55, 640, 96, gE, C.i);
      texAt('err_tk', DX, DY - 55, 42, { alpha: gE, reveal: rv(T.err2, 1.0) });
    }
    const gT = a * gin(T.thm);
    if (gT > 0) {
      B.card(DX, DY + 115, 780, 126, gT, OK);
      ctag('第 8 章核心定理（当且仅当）', DX, DY + 75, { px: 24, a: gT, color: OK });
      texAt('iff_thm', DX, DY + 135, 40, { alpha: gT * gin(T.thm2 - 0.3), reveal: rv(T.thm2 - 0.3, 1.1) });
    }
  }

  // ── Shot B：复平面单位圆上的必要性（|λ|≥1 拉爆）与充分性（可对角化塌缩）──
  function shotB() {
    const a = B.win(T.nec - 0.2, T.d2 - 0.3); if (a <= 0) return;
    const isSuf = gin(T.suf - 0.2);
    const gNec = a * (1 - isSuf);
    const gSuf = a * isSuf;

    // 必要性阶段：圆上/圆外特征值导致发散
    if (gNec > 0) {
      ctag('必要性：若存在 |λ| ≥ 1，必发散！', DX, DY - 385, { px: 34, a: gNec, color: C.free, font: F.serif });
      B.specCircle(DX - 175, DY - 40, 185, [[1.35, 0.25, 'λ₁ (|λ|>1)'], [-1.0, 0, 'λ₂ (|λ|=1)'], [0.4, -0.3, 'λ₃']], gNec, {
        maxVal: 1.65, title: '复平面单位圆 |z| = 1', titleCol: C.ink,
        badgeText: '圆上/圆外 → 永不归零 ✗',
      });
      // 右侧展示 e^(k) = λ^k v 放大柱条
      const pGrow = smoother(prog(B.t, T.necL, T.necC2 + 1.2));
      const h1 = lerp(1.0, 1.37, pGrow), h2 = lerp(1.0, 1.88, pGrow), h3 = lerp(1.0, 2.58, pGrow);
      B.bars(DX + 245, DY + 75, [1.0, h1, h2, h3], 3.0, gNec * gin(T.nec2), {
        cols: [C.inkMid, C.peri, C.free, C.free],
        labels: ['k=0', 'k=1', 'k=2', 'k=3'],
        w: 58, gap: 22, hMax: 210, fmt: v => v.toFixed(1),
      });
      B.card(DX, DY + 250, 760, 88, gNec * gin(T.necL), C.free);
      texAt('nec_eq', DX, DY + 250, 32, { alpha: gNec * gin(T.necL) });
    }

    // 充分性阶段（可对角化）：全部特征值落在单位圆内部，误差圆塌缩
    if (gSuf > 0) {
      ctag('充分性（可对角化）：所有 |λᵢ| < 1', DX, DY - 385, { px: 34, a: gSuf, color: OK, font: F.serif });
      const shrink = smoother(prog(B.t, T.sufE, T.sufE + 2.2));
      const sFac = lerp(1.0, 0.16, shrink);
      const eigs = [
        [0.62 * sFac, 0.36 * sFac, shrink < 0.4 ? 'λ₁' : 'λ₁ᵏ→0'],
        [0.62 * sFac, -0.36 * sFac, shrink < 0.4 ? 'λ₂' : ''],
        [-0.48 * sFac, 0, shrink < 0.4 ? 'λ₃' : ''],
      ];
      B.specCircle(DX, DY - 55, 200, eigs, gSuf, {
        maxVal: 1.35, title: shrink > 0.2 ? '指数衰减：全部塌缩进原点！' : '全部特征值严格在圆内',
        titleCol: OK, badgeText: shrink > 0.5 ? 'Dᵏ → O  ⇒  Tᵏ → O ✓' : 'ρ(T) < 1 ✓',
      });
      B.card(DX, DY + 245, 760, 92, gSuf * gin(T.sufD), OK);
      texAt('diag_eq', DX, DY + 245, 34, { alpha: gSuf * gin(T.sufD), reveal: rv(T.sufD, 1.1) });
    }
  }

  // ── Shot C：亏损矩阵 J = [[1/2, 1], [0, 1/2]] 指数压倒多项式 + 第 9 章伏笔 ──
  function shotC() {
    const a = B.win(T.d2 - 0.2, T.nm - 0.3); if (a <= 0) return;
    ctag('亏损矩阵怎么办？（第 9 章 Jordan 伏笔）', DX, DY - 385, { px: 34, a, color: C.peri, font: F.serif });
    texAt('jordan_j', DX - 210, DY - 275, 34, { alpha: a * gin(T.def) });
    texAt('jordan_jk', DX + 165, DY - 275, 32, { alpha: a * gin(T.defK), reveal: rv(T.defK, 1.2) });

    // 右上角元素 k*(1/2)^(k-1) 随 k 变化的柱状图：k=1(1.0), k=2(1.0), k=4(0.5), k=6(0.188), k=10(0.020)
    const gBar = a * gin(T.defK);
    if (gBar > 0) {
      const vals = [1.0, 1.0, 0.5, 0.188, 0.020];
      const showN = B.t < T.def2 ? 1 : B.t < T.def10 ? 3 : 5;
      const curVals = vals.map((v, i) => (i < showN ? v : 0.001));
      B.bars(DX - 125, DY + 110, curVals, 1.15, gBar, {
        cols: [C.peri, C.peri, C.i, OK, OK],
        labels: ['k=1', 'k=2', 'k=4', 'k=6', 'k=10'],
        w: 66, gap: 28, hMax: 220, fmt: v => (v < 0.01 ? '' : v < 0.05 ? '0.02' : v.toFixed(2)),
      });
      ctag('右上角：k·(1/2)ᵏ⁻¹ 先翘头再跌零', DX - 125, DY - 150, { px: 24, a: gBar, color: C.inkMid });

      // 右侧实时展示 J^k 数值方块
      const kIdx = B.t < T.def2 ? 1 : B.t < T.def10 ? 2 : 10;
      const matRows = kIdx === 1
        ? [['0.5', '1.0'], ['0', '0.5']]
        : kIdx === 2
          ? [['0.25', '1.0'], ['0', '0.25']]
          : [['0.001', '0.020'], ['0', '0.001']];
      ctag(`J^${kIdx} =`, DX + 245, DY - 110, { px: 30, a: gBar, color: kIdx === 10 ? OK : C.peri, font: F.serif });
      B.mat(DX + 245, DY - 5, matRows, gBar, {
        cw: 112, ch: 68, px: 28,
        col: (i, j) => (i === 0 && j === 1 ? (kIdx === 10 ? OK : C.peri) : C.ink),
        cell: (i, j) => (i === 0 && j === 1 ? { bg: kIdx === 10 ? OK : C.peri, a: 0.22 } : null),
      });
    }

    const gJ = a * gin(T.jor);
    if (gJ > 0) {
      B.card(DX, DY + 245, 780, 92, gJ, C.peri);
      ctag('指数衰减终究压倒多项式！  →  第 9 章：若尔当标准形', DX, DY + 245, { px: 28, a: gJ * gin(T.defP), color: C.peri, font: F.serif });
    }
  }

  // ── Shot D：ρ(T) ≤ ‖T‖ 与反例 T = [[0,2],[1/8,0]]（外范数圆包着内谱半径圆）──
  function shotD() {
    const a = B.win(T.nm - 0.2, T.spd - 0.3); if (a <= 0) return;
    ctag('偷懒快检桥梁：谱半径 ≤ 任意从属范数', DX, DY - 385, { px: 34, a, color: C.i, font: F.serif });
    B.card(DX, DY - 295, 780, 88, a, C.i);
    texAt('norm_pf', DX, DY - 295, 30, { alpha: a, reveal: rv(T.nm, 1.3) });

    const gC = a * gin(T.cex);
    if (gC > 0) {
      texAt('cex_t', DX - 225, DY - 125, 24, { alpha: gC });
      texAt('cex_pow', DX - 225, DY + 25, 26, { alpha: gC * gin(T.cexP2) });
      B.card(DX - 225, DY + 155, 380, 84, gC * gin(T.cexD), C.free);
      ctag('‖T‖ > 1 绝不能判死刑！', DX - 225, DY + 155, { px: 26, a: gC * gin(T.cexD), color: C.free, font: F.serif });

      // 右侧复平面：‖T‖∞ = 2 蓝色外圆包裹 ρ = 0.5 绿色谱圆
      B.specCircle(DX + 225, DY + 15, 170, [[0.5, 0, '+1/2'], [-0.5, 0, '−1/2']], gC * gin(T.cexN), {
        maxVal: 2.25, title: '范数圆包住谱圆', titleCol: C.i,
        normRadius: 2.0, normLabel: '‖T‖∞ = 2 > 1',
        badgeText: 'ρ(T) = 0.5 < 1 照样收敛 ✓',
      });
    }
  }

  // ── Shot E：收敛速度 3.3 步 vs 229 步 + 同济对照 + 小结 + 下一节预告 ──
  function shotE() {
    const a = B.win(T.spd - 0.2, 1e9); if (a <= 0) return;
    const g1 = a * (1 - gin(T.d3 - 0.2));
    if (g1 > 0) {
      ctag('谱半径决定收敛速度（每多 1 位十进制精度）', DX, DY - 375, { px: 32, a: g1, color: C.peri, font: F.serif });
      texAt('rate_eq', DX, DY - 290, 36, { alpha: g1 });
      const vB = B.t >= T.spdB ? 229 : 1;
      B.bars(DX - 180, DY + 115, [3.3, vB], 250, g1 * gin(T.spdA), {
        cols: [OK, C.free],
        labels: ['ρ = 0.5', 'ρ = 0.99'],
        w: 110, gap: 90, hMax: 270, fmt: v => (v < 2 ? '' : v < 10 ? '3.3 步' : '229 步'),
      });
      // 右侧 G01 几何总结卡片
      const gG = g1 * gin(T.g1);
      if (gG > 0) {
        B.card(DX + 230, DY - 10, 380, 250, gG, C.gpt);
        ctag('同济第五章串联', DX + 230, DY - 95, { px: 28, a: gG, color: C.gpt, font: F.serif });
        ctag('特征值决定 Tᵏ 极限', DX + 230, DY - 35, { px: 25, a: gG, color: C.ink });
        ctag('范数圆盘永远包在', DX + 230, DY + 20, { px: 24, a: gG, color: C.i });
        ctag('谱半径圆盘外头', DX + 230, DY + 62, { px: 24, a: gG, color: OK });
      }
    }

    const g2 = a * gin(T.d3 - 0.2) * (1 - gin(T.end - 0.2));
    [
      ['矩阵分裂：A = M − N，T = M⁻¹N', C.peri, T.d3],
      ['收敛充要条件：ρ(T) < 1（单位圆内）', OK, T.d3R],
      ['偷懒充分快检：‖T‖ < 1（反例不逆推）', C.i, T.d3N],
      ['亏损矩阵同样指数归零（伏笔第 9 章）', C.ink, cue('D03', '亏损矩阵')],
    ].forEach(([txt, col, t0], i) => ctag(txt, DX, DY - 230 + i * 86, { px: 34, a: g2 * gin(t0), color: col, font: F.serif }));

    const g3 = a * gin(T.end - 0.2);
    ctag('下一节', DX, DY - 130, { px: 32, a: g3, color: C.inkMid });
    ctag('对角占优与停机尺', DX, DY - 20, { px: 76, a: g3 * gin(T.end + 0.4, 0.5), color: OK, font: F.serif });
    ctag('迭代跑多少步才能放心收工？', DX, DY + 80, { px: 34, a: g3 * gin(T.end + 0.9), color: C.peri });
  }

  const SECS = [
    { t0: T.sp - 0.2, t1: T.nec - 0.3, head: '统一分裂', items: [['A = M − N → T = M⁻¹N', T.tc2, { color: C.peri }], ['e⁽ᵏ⁾ = Tᵏ e⁽⁰⁾', T.err2], ['充要：ρ(T) < 1', T.thm2, { color: OK }]] },
    { t0: T.nec - 0.2, t1: T.d2 - 0.3, head: '单位圆证明', items: [['|λ|≥1：沿 v 拉爆', T.necL, { color: C.free }], ['可对角化：XDᵏX⁻¹→O', T.sufD, { color: OK }]] },
    { t0: T.d2 - 0.2, t1: T.nm - 0.3, head: '亏损矩阵', items: [['Jᵏ 右上角 k·(½)ᵏ⁻¹', T.def2, { color: C.peri }], ['指数压倒多项式', T.defP, { color: OK }], ['伏笔：第 9 章 Jordan', T.jor2]] },
    { t0: T.nm - 0.2, t1: T.spd - 0.3, head: '范数桥梁', items: [['ρ(T) ≤ ‖T‖（充分）', T.nm2, { color: C.i }], ['反例：‖T‖∞=2 但 ρ=0.5', T.cexR, { color: OK }], ['‖T‖>1 不能判死刑', T.cexD, { color: C.free }]] },
    { t0: T.spd - 0.2, t1: 1e9, head: '速度与小结', items: [['ρ=0.5: 3.3 步/位', T.spdA, { color: OK }], ['ρ=0.99: 229 步/位', T.spdB, { color: C.free }]] },
  ];

  function draw(t) {
    B.frame(t, () => { shotA(); shotB(); shotC(); shotD(); shotE(); B.left(SECS); });
  }
  return { TL, draw };
}
