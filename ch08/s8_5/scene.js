// 第 8 章 8.5 SOR 超松弛：顺风多迈一步（Leon 9th Online §8.1 SOR [待核对 Leon Online Ch8/Ch9 原书]）。
// 分镜：大肥鱼问慢收敛 → SOR 顺风跨步直觉（低松弛 / GS / 超松弛三区间 + T_ω 分裂）→ Kahan 定理 det(T_ω)=(1-ω)^n 与复平面单位圆红线 0<ω<2
//       → Ostrowski–Reich SPD 定理 + 三阶 1D 泊松矩阵顺序主子式 2,3,4 → ω∈(0,2) V 字深谷曲线与滑块动画（ω_opt=4-2√2, ρ_opt=3-2√2）
//       → 三法同场 4 步竞速误差柱与 10⁻⁶ 步数对比 → 同济正定对照 + V 谷左陡右缓工程经验 → 小结与 8.6 预告。
import { base, C, F, lerp, prog, smooth, smoother, outCubic, DX, DY, OK, Plane, arrow } from '../common.js';

export const assets = {
  chars: ['claude_smile', 'claude_explain', 'claude_point', 'ds_think', 'ds_proud', 'ds_happy', 'gpt_explain', 'gpt_point'],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '第八章 · 迭代法',
    title: '8.5 SOR 超松弛',
    hi: 3,
    en: 'SUCCESSIVE OVER-RELAXATION',
    titleEnd: () => B.L('C02').s,
    titlePx: 96,
    pre: { C01: 0.3, C06: 0.4, D02: 0.4, C07: 0.3, C11: 0.5, C13: 0.5, C17: 0.5, C19: 0.4, C20: 0.4, G01: 0.5, C21: 0.5 },
    post: { D01: 0.3, C03: 0.6, C05: 0.5, C06: 0.6, C08: 0.6, C09: 0.7, C10: 0.7, C12: 0.6, C14: 0.5, C15: 0.5, C16: 0.6, C18: 0.8, C19: 0.7, C20: 0.6, G02: 0.5, C21: 0.5 },
    tail: 0.8,
  });
  const { L, cue, TL, ctx, gin, rv, texAt, ctag } = B;

  const T = {
    d1: L('D01').s,
    d1b: cue('D01', '零点九九'),
    o: L('C01').s,
    o2: cue('C01', '逐次超松弛法'),
    in1: L('C02').s,
    in2: cue('C02', '修正的方向'),
    om: L('C03').s,
    om2: cue('C03', '迈出欧米伽倍'),
    rg: L('C04').s,
    rg2: cue('C04', '低松弛'),
    ov: L('C05').s,
    ov2: cue('C05', '写开就是'),
    mat: L('C06').s,
    mat2: cue('C06', '严丝合缝'),
    d2: L('D02').s,
    d2b: cue('D02', '取三甚至取十'),
    kh: L('C07').s,
    kh2: cue('C07', '卡汉定理'),
    dt: L('C08').s,
    dt2: cue('C08', '右边是上三角阵'),
    dv: L('C09').s,
    dv2: cue('C09', '谱半径'),
    bd: L('C10').s,
    bd2: cue('C10', '零和二之间'),
    bd3: cue('C10', '必定发散'),
    or: L('C11').s,
    or2: cue('C11', '对称正定矩阵'),
    or3: L('C12').s,
    or4: cue('C12', '高斯赛德尔一定收敛'),
    ps: L('C13').s,
    ps2: cue('C13', '热传导'),
    pd: L('C14').s,
    pd2: cue('C14', '二、三、四'),
    rj: L('C15').s,
    rj2: cue('C15', '四十步'),
    rgs: L('C16').s,
    rgs2: cue('C16', '二十步'),
    vc: L('C17').s,
    vc2: cue('C17', 'V字深谷'),
    vc3: cue('C17', '解析公式'),
    wo: L('C18').s,
    wo2: cue('C18', '一点一七二'),
    wo3: cue('C18', '零点一七二'),
    rc: L('C19').s,
    rc2: cue('C19', '两倍半'),
    rc3: cue('C19', '零点零一八'),
    ovw: L('C20').s,
    ovw2: cue('C20', '一点五'),
    ovw3: cue('C20', '撞上二的时候'),
    d3: L('D03').s,
    g1: L('G01').s,
    g1b: cue('G01', '最强护身符'),
    g2: L('G02').s,
    g2b: cue('G02', '宁可稍微偏大'),
    sum: L('C21').s,
    end: L('C22').s,
  };

  TL.sfx('swoosh_in', 0.3, 0.45);
  TL.sfx('pluck', T.d1, 0.28);
  TL.sfx('sting', T.o2, 0.3);
  TL.sfx('pop', T.om2, 0.28);
  TL.sfx('pop', T.rg2, 0.26);
  TL.sfx('warp', T.ov, 0.3);
  TL.sfx('pop', T.mat, 0.28);
  TL.sfx('pluck', T.d2, 0.3);
  TL.sfx('buzz', T.d2b, 0.22);
  TL.sfx('sting', T.kh2, 0.32);
  TL.sfx('pop', T.dt, 0.28);
  TL.sfx('pop', T.dv2, 0.3);
  TL.sfx('impact', T.bd2, 0.32);
  TL.sfx('ding_hi', T.or2, 0.32);
  TL.sfx('ding', T.or4, 0.28);
  TL.sfx('whoosh', T.ps, 0.28);
  TL.sfx('ding', T.pd2, 0.28);
  TL.sfx('pop', T.rj, 0.26);
  TL.sfx('pop', T.rgs, 0.26);
  TL.sfx('warp', T.vc2, 0.32);
  TL.sfx('ding_hi', T.wo3, 0.35);
  TL.sfx('sparkle', T.rc3, 0.3);
  TL.sfx('pop', T.ovw2, 0.26);
  TL.sfx('impact', T.ovw3, 0.3);
  TL.sfx('pluck', T.d3, 0.28);
  TL.sfx('bell_soft', T.g1, 0.3);
  TL.sfx('pop', T.g2b, 0.28);
  TL.sfx('shimmer', T.sum, 0.34);
  TL.sfx('shimmer', L('C22').e + 0.2, 0.38);

  // 3×3 1D 泊松矩阵精确 ρ(T_ω)（由 Young 关系 (μ+ω-1)^2 = μ ω^2 ρ_J^2，ρ_J^2 = 1/2）
  const W_OPT = 4 - 2 * Math.SQRT2; // ≈ 1.171573
  const RHO_OPT = 3 - 2 * Math.SQRT2; // ≈ 0.171573
  function rhoPoisson(w) {
    if (w <= 0) return 1 + Math.abs(w);
    if (w >= W_OPT) return Math.abs(w - 1);
    const s = w * Math.SQRT1_2; // ω · ρ(T_J)
    const disc = Math.max(0, s * s - 4 * (w - 1));
    const root = 0.5 * (s + Math.sqrt(disc));
    return root * root;
  }

  // ── A：顺风跨步直觉 + ω 三区间 + 矩阵分裂 ──
  function shotA() {
    const a = B.win(T.d1 - 0.2, T.d2 - 0.3); if (a <= 0) return;
    ctag('逐次超松弛法 · SOR', DX, DY - 390, { px: 38, a: a * gin(T.o2), color: C.peri, font: F.serif });
    // 数轴展示：从 x^(k) 指向 x^GS 再顺风外推 ω 倍
    const gL = a * gin(T.in1) * (1 - gin(T.mat - 0.2));
    if (gL > 0) {
      const y = DY - 170, x0 = DX - 310, xGS = DX + 10, xStar = DX + 210;
      B.line2([DX - 380, y], [DX + 380, y], C.inkMid, gL * 0.5, 2);
      B.dot(x0, y, 9, C.inkMid, gL); ctag('x⁽ᵏ⁾', x0, y + 40, { px: 28, a: gL, color: C.inkMid, font: F.serif });
      B.dot(xStar, y, 10, OK, gL); ctag('真解 x*', xStar, y + 40, { px: 28, a: gL, color: OK, font: F.serif });
      const gGS = gL * gin(T.in2);
      arrow(ctx, [x0, y - 34], [xGS, y - 34], { color: C.i, width: 6, head: 20, alpha: gGS, grow: smooth(prog(B.t, T.in1, T.in2 + 0.5)) });
      B.dot(xGS, y, 9, C.i, gGS); ctag('x^GS (ω=1)', xGS, y + 40, { px: 26, a: gGS, color: C.i, font: F.serif });
      // 动态展示 ω 从 1 → 0.65（低松弛）→ 1.45（超松弛）
      let wShow = 1;
      if (B.t >= T.ov) wShow = lerp(0.65, 1.45, smoother(prog(B.t, T.ov, T.ov + 1.2)));
      else if (B.t >= T.rg2) wShow = lerp(1.0, 0.65, smoother(prog(B.t, T.rg2, T.rg2 + 1.0)));
      else if (B.t >= T.om2) wShow = lerp(1.0, 1.35, smoother(prog(B.t, T.om2, T.om2 + 1.0)));
      const xW = lerp(x0, xGS, wShow);
      const colW = wShow < 0.99 ? C.k : wShow > 1.01 ? C.peri : C.i;
      if (B.t >= T.om) {
        arrow(ctx, [x0, y - 84], [xW, y - 84], { color: colW, width: 8, head: 24, alpha: gL * gin(T.om) });
        B.dot(xW, y, 11, colW, gL * gin(T.om));
        ctag(`ω = ${wShow.toFixed(2)}`, xW, y - 122, { px: 30, a: gL * gin(T.om), color: colW, font: F.serif });
      }
      // 公式卡 + 三区间卡
      B.card(DX, DY + 10, 760, 92, gL * gin(T.om), C.peri);
      texAt('sor1', DX, DY + 10, 34, { alpha: gL * gin(T.om) * (1 - gin(T.ov2)) });
      texAt('sor2', DX, DY + 10, 34, { alpha: gL * gin(T.ov2) });
      const cards = [
        ['0 < ω < 1', '低松弛 · 稳住震荡', C.k, T.rg2],
        ['ω = 1', '高斯–赛德尔', C.i, T.rg],
        ['ω > 1', '超松弛 · 顺风加速', C.peri, T.ov],
      ];
      cards.forEach(([h, b, col, t0], i) => {
        const cx = DX - 270 + i * 270, gc = gL * gin(t0);
        B.card(cx, DY + 185, 244, 128, gc, col);
        ctag(h, cx, DY + 160, { px: 30, a: gc, color: col, font: F.serif });
        ctag(b, cx, DY + 212, { px: 23, a: gc, color: C.ink });
      });
    }
    const gm = a * gin(T.mat - 0.2);
    if (gm > 0) {
      ctag('统一矩阵分裂：A = M − N', DX, DY - 270, { px: 32, a: gm, color: C.inkMid });
      B.card(DX, DY - 130, 820, 108, gm, C.peri);
      texAt('tw', DX, DY - 130, 34, { alpha: gm, reveal: rv(T.mat, 2.2) });
      ctag('M = (1/ω)(D − ωL)，　N = (1/ω)((1 − ω)D + ωU)', DX, DY + 10, { px: 28, a: gm * gin(T.mat + 1.0), color: C.ink, font: F.serif });
      ctag('M − N = D − L − U = A', DX, DY + 95, { px: 34, a: gm * gin(T.mat2), color: OK, font: F.serif });
    }
  }

  // ── B：Kahan 定理（0 < ω < 2）与 Ostrowski–Reich 定理（SPD） ──
  function shotB() {
    const a = B.win(T.d2 - 0.2, T.ps - 0.3); if (a <= 0) return;
    const gK = a * (1 - gin(T.or - 0.2));
    if (gK > 0) {
      ctag('卡汉定理：两行算出红线', DX, DY - 390, { px: 36, a: gK * gin(T.kh2), color: C.free, font: F.serif });
      ctag('ω 取 3 或 10？一脚跨过真解越震越飞！', DX, DY - 330, { px: 28, a: gK * gin(T.d2) * (1 - gin(T.dt)), color: C.ds });
      B.card(DX, DY - 260, 740, 108, gK * gin(T.dt), C.peri);
      texAt('kdet', DX, DY - 260, 34, { alpha: gK * gin(T.dt), reveal: rv(T.dt, 2.5) });
      B.card(DX, DY - 120, 720, 96, gK * gin(T.dv2), C.free);
      texAt('krho', DX, DY - 120, 34, { alpha: gK * gin(T.dv2), reveal: rv(T.dv2, 2.0) });
      // ω 数轴绿区 (0, 2) vs 红区
      const gAx = gK * gin(T.bd);
      if (gAx > 0) {
        const y = DY + 70, X = B.axis(DX - 360, DX + 360, y, -0.5, 3.2, gAx, { ticks: [[0, '0'], [1, '1 (GS)'], [2, '2'], [3, '3']] });
        ctx.save(); ctx.globalAlpha = gAx * 0.26;
        ctx.fillStyle = OK; ctx.fillRect(X(0), y - 26, X(2) - X(0), 52);
        ctx.fillStyle = C.free; ctx.fillRect(X(-0.5), y - 26, X(0) - X(-0.5), 52); ctx.fillRect(X(2), y - 26, X(3.2) - X(2), 52);
        ctx.restore();
        ctag('安全可能区 (0, 2)', (X(0) + X(2)) / 2, y - 50, { px: 26, a: gAx * gin(T.bd2), color: OK, font: F.serif });
        ctag('必定发散', (X(2) + X(3.2)) / 2, y - 50, { px: 26, a: gAx * gin(T.bd3), color: C.free, font: F.serif });
        // 复平面单位圆展示 ω=2.1 时必然出圈
        B.specCircle(DX, DY + 240, 82, [[-1.1, 0, '-1.1']], gAx * gin(T.bd3), { title: 'ω = 2.1 必出单位圆', showBadge: false });
      }
    }
    const gO = a * gin(T.or - 0.2);
    if (gO > 0) {
      ctag('奥斯特洛夫斯基–赖希定理', DX, DY - 360, { px: 38, a: gO, color: OK, font: F.serif });
      B.card(DX, DY - 230, 820, 114, gO * gin(T.or2), OK);
      texAt('or', DX, DY - 230, 36, { alpha: gO * gin(T.or2), reveal: rv(T.or2, 2.0) });
      B.card(DX - 210, DY - 30, 380, 150, gO * gin(T.or3), C.peri);
      ctag('A 对称正定', DX - 210, DY - 62, { px: 32, a: gO * gin(T.or3), color: C.peri, font: F.serif });
      ctag('+ 0 < ω < 2 ⇒ SOR 必收敛', DX - 210, DY - 4, { px: 25, a: gO * gin(T.or3), color: C.ink });
      B.card(DX + 210, DY - 30, 380, 150, gO * gin(T.or4), OK);
      ctag('特例 ω = 1', DX + 210, DY - 62, { px: 32, a: gO * gin(T.or4), color: OK, font: F.serif });
      ctag('SPD ⇒ 高斯–赛德尔必收敛', DX + 210, DY - 4, { px: 25, a: gO * gin(T.or4), color: C.ink });
      ctag('无需严格对角占优也能兜底！', DX, DY + 130, { px: 30, a: gO * gin(T.or4 + 0.8), color: C.i });
    }
  }

  // ── C：三阶 1D 泊松矩阵 + V 字深谷 + 4 步竞速 ──
  const POIS_M = [[2, -1, 0], [-1, 2, -1], [0, -1, 2]];
  function shotC() {
    const a = B.win(T.ps - 0.2, T.g1 - 0.3); if (a <= 0) return;
    // 子镜 C1：泊松矩阵 + 正定验证 + Jacobi / GS 对比
    const g1 = a * (1 - gin(T.vc - 0.2));
    if (g1 > 0) {
      ctag('三阶一维泊松矩阵（有限差分离散）', DX, DY - 390, { px: 34, a: g1, color: C.peri, font: F.serif });
      B.mat(DX - 170, DY - 190, POIS_M, g1, {
        cw: 92, ch: 64, px: 36,
        col: (i, j) => (i === j ? C.peri : POIS_M[i][j] === -1 ? C.i : C.inkMid),
        cell: (i, j) => (i === 1 && B.t >= T.pd && B.t < T.pd2 ? { bg: C.free, a: 0.22 } : i === j ? { bg: C.peri, a: 0.14 } : null),
      });
      ctag('第二行 |2| = |−1| + |−1|（非严格对角占优）', DX + 190, DY - 245, { px: 24, a: g1 * gin(T.pd), color: C.free });
      ctag('顺序主子式：Δ₁=2, Δ₂=3, Δ₃=4 > 0', DX + 190, DY - 180, { px: 28, a: g1 * gin(T.pd2), color: OK, font: F.serif });
      ctag('✓ 对称正定！', DX + 190, DY - 125, { px: 30, a: g1 * gin(T.pd2 + 0.6), color: OK, font: F.serif });
      texAt('rJ', DX, DY + 20, 32, { alpha: g1 * gin(T.rj) });
      // 步数条对比（40 vs 20）
      const gb = g1 * gin(T.rj2);
      if (gb > 0) {
        const y0 = DY + 275;
        const sJ = smoother(prog(B.t, T.rj2, T.rj2 + 0.9)), sG = smoother(prog(B.t, T.rgs2, T.rgs2 + 0.9));
        ctx.save(); ctx.globalAlpha = gb * 0.85;
        ctx.fillStyle = C.i; ctx.fillRect(DX - 180, y0 - 150 * sJ, 100, 150 * sJ);
        ctx.fillStyle = C.j; ctx.fillRect(DX + 80, y0 - 75 * sG, 100, 75 * sG);
        ctx.restore();
        ctag('Jacobi：≈ 40 步', DX - 130, y0 + 28, { px: 26, a: gb, color: C.i });
        ctag('GS：≈ 20 步', DX + 130, y0 + 28, { px: 26, a: gb * gin(T.rgs), color: C.j });
      }
    }
    // 子镜 C2：V 字深谷曲线 + 滑块 + 竞速
    const g2 = a * gin(T.vc - 0.2);
    if (g2 > 0) {
      ctag('拉动 ω 滑块：寻找谱半径谷底', DX, DY - 395, { px: 34, a: g2, color: C.peri, font: F.serif });
      // 根据台词进度移动 ω 滑块：0.15 → 1.0 → ω_opt → 1.5 → 2.0 → 回到 ω_opt
      let wCur = 1.0;
      if (B.t < T.wo) wCur = lerp(0.25, W_OPT, smoother(prog(B.t, T.vc, T.wo)));
      else if (B.t < T.ovw) wCur = W_OPT;
      else if (B.t < T.ovw3) wCur = lerp(W_OPT, 1.5, smoother(prog(B.t, T.ovw, T.ovw2 + 0.8)));
      else if (B.t < T.d3) wCur = lerp(1.5, 2.0, smoother(prog(B.t, T.ovw3, T.ovw3 + 1.0)));
      else wCur = lerp(2.0, W_OPT, smoother(prog(B.t, T.d3, T.d3 + 0.9)));

      B.vCurve(DX - 10, DY - 85, 680, 310, rhoPoisson, wCur, g2, {
        wOpt: W_OPT,
        optLabel: 'ω_opt ≈ 1.172',
        marks: [
          { w: 1.0, v: 0.5, label: 'GS (1, 0.5)', col: C.j, dx: -52, dy: -22 },
          { w: 1.5, v: 0.5, label: 'ω=1.5', col: C.i, dx: 44, dy: -22 },
        ],
      });

      // 下方：最优公式卡（wo→rc）与 4 步竞速误差柱（rc→ovw）与 ω=2 单位圆告警（ovw3→）
      const gf = g2 * gin(T.vc3) * (1 - gin(T.rc - 0.2));
      if (gf > 0) {
        texAt('wopt', DX, DY + 190, 30, { alpha: gf, reveal: rv(T.vc3, 1.8) });
        texAt('ropt', DX, DY + 275, 30, { alpha: gf * gin(T.wo3) });
      }
      const gr = g2 * gin(T.rc - 0.2) * (1 - gin(T.ovw - 0.2));
      if (gr > 0) {
        ctag('4 步最大误差（b = [1,0,1]ᵀ）与 10⁻⁶ 步数对比', DX, DY + 148, { px: 25, a: gr, color: C.inkMid });
        B.bars(DX - 200, DY + 310, [0.25, 0.094, 0.018], 0.26, gr, {
          cols: [C.i, C.j, OK],
          labels: ['J', 'GS', 'SOR'],
          w: 62, gap: 36, hMax: 115,
          fmt: v => v.toFixed(3),
        });
        B.bars(DX + 210, DY + 310, [40, 20, 8], 42, gr * gin(T.rc2 - 0.5), {
          cols: [C.i, C.j, OK],
          labels: ['40步', '20步', '8步'],
          w: 62, gap: 36, hMax: 115,
          fmt: v => `${v}步`,
        });
      }
      const go2 = g2 * gin(T.ovw - 0.2);
      if (go2 > 0) {
        ctag('ω = 1.5 → 沿直线 ω − 1 退回 0.5', DX - 130, DY + 195, { px: 26, a: go2 * gin(T.ovw2), color: C.i });
        ctag('ω = 2 → 特征值 −1, ±i 全落单位圆，ρ = 1！', DX - 130, DY + 255, { px: 26, a: go2 * gin(T.ovw3), color: C.free });
        B.specCircle(DX + 300, DY + 225, 76, [[-1, 0, '-1'], [0, 1, 'i'], [0, -1, '-i']], go2 * gin(T.ovw3), { title: 'ω = 2', showBadge: false });
      }
    }
  }

  // ── D：同济对照 + 工程经验 + 小结与 8.6 预告 ──
  function shotD() {
    const a = B.win(T.g1 - 0.2, 1e9); if (a <= 0) return;
    const g1 = a * (1 - gin(T.sum - 0.2));
    if (g1 > 0) {
      ctag('同济 · 第五章：顺序主子式判正定', DX, DY - 340, { px: 34, a: g1, color: C.gpt, font: F.serif });
      B.card(DX, DY - 235, 760, 100, g1 * gin(T.g1b), OK);
      ctag('对称正定 = 迭代最强护身符（0 < ω < 2 必收敛）', DX, DY - 235, { px: 30, a: g1 * gin(T.g1b), color: OK, font: F.serif });
      const gg2 = g1 * gin(T.g2);
      if (gg2 > 0) {
        B.vCurve(DX, DY + 45, 560, 230, rhoPoisson, 1.24, gg2, {
          wOpt: W_OPT,
          optLabel: 'ω_opt',
          marks: [{ w: 1.24, v: rhoPoisson(1.24), label: '宁偏大一点', col: C.peri, dx: 76, dy: -16 }],
        });
        ctag('左边近乎垂直、右边斜率仅 1 → 宁稍大勿偏小（但严守 < 2）', DX, DY + 265, { px: 26, a: gg2 * gin(T.g2b), color: C.peri });
      }
    }
    const g2 = a * gin(T.sum - 0.2) * (1 - gin(T.end - 0.2));
    if (g2 > 0) {
      [
        ['SOR 顺风多迈一步：x⁽ᵏ⁺¹⁾ = (1−ω)x⁽ᵏ⁾ + ω x^GS', C.peri, T.sum],
        ['卡汉定理：0 < ω < 2 是必要生死线', C.free, cue('C21', '卡汉定理')],
        ['奥斯特洛夫斯基–赖希：SPD + (0, 2) 必收敛', OK, cue('C21', '对称正定矩阵')],
        ['泊松矩阵选 ω_opt = 4−2√2：速度飙升 5 倍', C.i, cue('C21', '选对最优欧米伽')],
      ].forEach(([s, col, t0], i) => ctag(s, DX, DY - 240 + i * 86, { px: 33, a: g2 * gin(t0), color: col, font: F.serif }));
    }
    const g3 = a * gin(T.end - 0.2);
    if (g3 > 0) {
      ctag('下一节', DX, DY - 130, { px: 34, a: g3, color: C.inkMid });
      ctag('直接法 vs 迭代法', DX, DY - 20, { px: 76, a: g3 * gin(T.end + 0.3, 0.5), color: C.peri, font: F.serif });
      ctag('雷达对照 · 自纠错 · 共轭梯度法 CG', DX, DY + 95, { px: 32, a: g3 * gin(T.end + 0.8), color: C.ink });
    }
  }

  const SECS = [
    {
      t0: T.o - 0.2, t1: T.d2 - 0.3, head: 'SOR 思想',
      items: [
        ['顺着 GS 方向迈 ω 倍', T.om2, { color: C.peri }],
        ['ω<1 低松弛 / ω=1 GS / ω>1 超松弛', T.ov],
        ['T_ω = (D−ωL)⁻¹((1−ω)D+ωU)', T.mat, { color: C.i }],
      ],
    },
    {
      t0: T.d2 - 0.2, t1: T.ps - 0.3, head: '收敛定理',
      items: [
        ['Kahan：det(T_ω)=(1−ω)ⁿ', T.dt, { color: C.free }],
        ['必要条件：0 < ω < 2', T.bd2, { color: C.free }],
        ['Ostrowski–Reich：SPD 必收敛', T.or2, { color: OK }],
        ['推论：SPD ⇒ GS 必收敛', T.or4, { color: OK }],
      ],
    },
    {
      t0: T.ps - 0.2, t1: T.sum - 0.3, head: '泊松 V 谷',
      items: [
        ['ρ(T_J) = √2/2，ρ(T_GS) = 1/2', T.rgs],
        ['ω_opt = 4−2√2 ≈ 1.172', T.wo2, { color: C.peri }],
        ['ρ_opt = 3−2√2 ≈ 0.172（8步）', T.wo3, { color: OK }],
        ['V 谷左陡右缓：宁稍大勿偏小', T.g2b, { color: C.gpt }],
      ],
    },
    { t0: T.sum - 0.2, t1: 1e9, head: '小结', items: [['0 < ω < 2 · SPD 兜底 · ω_opt', T.sum, { color: C.peri }]] },
  ];

  function draw(t) {
    B.frame(t, () => { shotA(); shotB(); shotC(); shotD(); B.left(SECS); });
  }
  return { TL, draw };
}
