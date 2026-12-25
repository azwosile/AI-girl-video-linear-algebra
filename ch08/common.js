// 第八章公用骨架（继承 ../ch07/common.js 全部导出与能力，并新增 4 个第 8 章专用 3B1B 动画组件）：
//   1. B.sparseGrid(cx, cy, size, fillFrac, a, opts)  — 带状稀疏矩阵网格（fillFrac 0→1 演示 LU 填满灾难 vs 迭代保零）
//   2. B.iterPath(P, pts, kProg, col, a, opts)        — 2D 坐标系迭代轨迹（折线/阶梯/同步跳点 + 箭头 + 标号）
//   3. B.specCircle(cx, cy, r, eigs, a, opts)         — 复平面单位圆 |z|=1 + 特征值点（圆内 OK / 圆外 C.free 告警）
//   4. B.vCurve(cx, cy, w, h, fn, wCur, a, opts)      — ω∈(0,2) 对 ρ(T_ω) 的 V 字谷底曲线 + 滑块与最优 ω_opt 标尺
import {
  base as base7, load3D, C, F, lerp, prog, smooth, smoother, outCubic, outBack,
  win, rgba, Plane, arrow, LX, DX, DY, DR, OK, I2, lerpM, neg,
} from '../ch07/common.js';
import { eqLine, eqFoot, target } from '../engine/la2d/plane.js';

export {
  load3D, C, F, lerp, prog, smooth, smoother, outCubic, outBack,
  win, rgba, Plane, arrow, eqLine, eqFoot, target, LX, DX, DY, DR, OK, I2, lerpM, neg,
};

export function base(R, o) {
  const B = base7(R, o);
  const { ctx, K } = B;

  // ── 1. 带状稀疏矩阵网格：fillFrac ∈ [0, 1] 演示 LU 消元把零填满成实心三角形 vs 迭代保持稀疏亮格 ──
  // opts: { n=14, bw=1, extraBand=5, colBand=C.peri, colFill=C.free, colZero=C.inkMid, label=null, bracket=true }
  B.sparseGrid = (cx, cy, size, fillFrac = 0, a = 1, opts = {}) => {
    if (a <= 0) return;
    const n = Math.max(4, opts.n ?? 14);
    const bw = opts.bw ?? 1;
    const extraBand = opts.extraBand ?? Math.max(3, Math.floor(n * 0.35));
    const ff = Math.max(0, Math.min(1, fillFrac));
    const cell = size / n;
    const x0 = cx - size / 2, y0 = cy - size / 2;
    const colBand = opts.colBand ?? C.peri;
    const colFill = opts.colFill ?? C.free;
    const colZero = opts.colZero ?? C.inkMid;

    ctx.save();
    // 底板
    ctx.globalAlpha = a * 0.72;
    ctx.fillStyle = rgba(C.paperHi, 0.85);
    ctx.fillRect(x0 - 6, y0 - 6, size + 12, size + 12);

    // 逐格渲染：原始五点/带状非零格保持亮橙；带内零格随 fillFrac 从左上向右下逐行填满成红
    const bandWidth = extraBand;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const d = Math.abs(i - j);
        const isOrig = d <= bw || d === bandWidth;
        const inEnv = d <= bandWidth;
        const gx = x0 + j * cell + 1.5, gy = y0 + i * cell + 1.5, gw = Math.max(2, cell - 3);
        if (isOrig) {
          ctx.globalAlpha = a * 0.92;
          ctx.fillStyle = colBand;
          ctx.fillRect(gx, gy, gw, gw);
        } else if (inEnv && ff > 0) {
          // 沿消元进度 k = min(i, j) 从左上角逐步扩散填满
          const ord = (Math.min(i, j) + (d / (bandWidth + 1)) * 0.65) / n;
          const local = smooth(prog(ff, ord * 0.85, ord * 0.85 + 0.18));
          if (local > 0.01) {
            ctx.globalAlpha = a * 0.75 * local;
            ctx.fillStyle = colFill;
            ctx.fillRect(gx, gy, gw, gw);
          } else {
            ctx.globalAlpha = a * 0.14;
            ctx.fillStyle = colZero;
            ctx.fillRect(gx, gy, gw, gw);
          }
        } else {
          ctx.globalAlpha = a * 0.12;
          ctx.fillStyle = colZero;
          ctx.fillRect(gx, gy, gw, gw);
        }
      }
    }
    // 方括号外框
    if (opts.bracket !== false) {
      ctx.globalAlpha = a * 0.9;
      ctx.strokeStyle = C.ink;
      ctx.lineWidth = 3;
      const e = 14, pad = 8;
      ctx.beginPath();
      ctx.moveTo(x0 - pad + e, y0 - pad); ctx.lineTo(x0 - pad, y0 - pad); ctx.lineTo(x0 - pad, y0 + size + pad); ctx.lineTo(x0 - pad + e, y0 + size + pad);
      ctx.moveTo(x0 + size + pad - e, y0 - pad); ctx.lineTo(x0 + size + pad, y0 - pad); ctx.lineTo(x0 + size + pad, y0 + size + pad); ctx.lineTo(x0 + size + pad - e, y0 + size + pad);
      ctx.stroke();
    }
    ctx.restore();
    if (opts.label) {
      K.tag(opts.label, cx, y0 + size + 36, { align: 'center', w: 900, px: opts.labelPx ?? 28, a, color: opts.labelCol ?? C.ink, font: F.serif });
    }
  };

  // ── 2. 2D 坐标系迭代轨迹：pts = [[x0, y0], [x1, y1], ...]；kProg ∈ [0, pts.length - 1] ──
  // opts: { stair=false, arrows=true, labels=true, labelPrefix='x', r=7, width=4, dash=null, disc=null, maxLabels=4, labelOffsets={} }
  B.iterPath = (P, pts, kProg, col = C.peri, a = 1, opts = {}) => {
    if (a <= 0 || !pts || !pts.length) return;
    const maxSeg = Math.max(0, pts.length - 1);
    const kp = Math.max(0, Math.min(maxSeg, kProg));
    const stair = Boolean(opts.stair);
    const showArrows = opts.arrows !== false;
    const showLabels = opts.labels !== false;
    const pref = opts.labelPrefix ?? 'x';
    const r = opts.r ?? 7;
    const width = opts.width ?? 4;
    const dash = opts.dash ?? null;
    const maxLabels = opts.maxLabels ?? pts.length;
    const sups = ['⁽⁰⁾', '⁽¹⁾', '⁽²⁾', '⁽³⁾', '⁽⁴⁾', '⁽⁵⁾', '⁽⁶⁾', '⁽⁷⁾', '⁽⁸⁾'];

    const scrPts = pts.map(p => P.S(p));

    ctx.save();
    if (opts.disc) K.clip(opts.disc);

    // 逐段绘制连线或阶梯（先水平改 x₁ 再竖直改 x₂）
    const fullSegs = Math.floor(kp);
    const frac = kp - fullSegs;
    for (let i = 0; i < maxSeg; i++) {
      const segP = i < fullSegs ? 1 : (i === fullSegs ? frac : 0);
      if (segP <= 0.001) continue;
      const p0 = pts[i], p1 = pts[i + 1];
      const s0 = scrPts[i], s1 = scrPts[i + 1];
      if (stair) {
        const sm = P.S([p1[0], p0[1]]);
        const g1 = smooth(Math.min(1, segP * 2));
        const g2 = smooth(Math.max(0, (segP - 0.5) * 2));
        if (g1 > 0.01) {
          const mid = [lerp(s0[0], sm[0], g1), lerp(s0[1], sm[1], g1)];
          if (showArrows && Math.hypot(mid[0] - s0[0], mid[1] - s0[1]) > 14) {
            arrow(ctx, s0, mid, { color: col, width, head: 14, alpha: a * 0.9, halo: null, dash });
          } else {
            B.line2(s0, mid, col, a * 0.9, width, dash);
          }
        }
        if (g2 > 0.01) {
          const end = [lerp(sm[0], s1[0], g2), lerp(sm[1], s1[1], g2)];
          if (showArrows && Math.hypot(end[0] - sm[0], end[1] - sm[1]) > 14) {
            arrow(ctx, sm, end, { color: col, width, head: 14, alpha: a * 0.9, halo: null, dash });
          } else {
            B.line2(sm, end, col, a * 0.9, width, dash);
          }
        }
      } else {
        const end = [lerp(s0[0], s1[0], smooth(segP)), lerp(s0[1], s1[1], smooth(segP))];
        if (showArrows && Math.hypot(end[0] - s0[0], end[1] - s0[1]) > 16) {
          arrow(ctx, s0, end, { color: col, width, head: 16, alpha: a * 0.9, halo: null, dash });
        } else {
          B.line2(s0, end, col, a * 0.9, width, dash);
        }
      }
    }

    // 绘制已到达的点
    const reached = Math.floor(kp + 1e-6);
    for (let i = 0; i <= reached && i < pts.length; i++) {
      const [sx, sy] = scrPts[i];
      const isCur = i === reached;
      B.dot(sx, sy, isCur ? r + 2 : r, col, a);
      if (isCur) {
        ctx.save(); ctx.globalAlpha = a * 0.55; ctx.strokeStyle = C.ink; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(sx, sy, r + 6, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      }
    }
    ctx.restore();

    // 标签（放在裁切外避免截断）
    if (showLabels) {
      for (let i = 0; i <= reached && i < pts.length && i < maxLabels; i++) {
        const [sx, sy] = scrPts[i];
        const off = (opts.labelOffsets && opts.labelOffsets[i]) || [i % 2 === 0 ? 22 : -26, i % 2 === 0 ? -24 : 28];
        const lb = (opts.customLabels && opts.customLabels[i]) || `${pref}${sups[i] ?? `(${i})`}`;
        K.tag(lb, sx + off[0], sy + off[1], { align: 'center', w: 900, px: opts.labelPx ?? 24, a, color: col, font: F.serif });
      }
    }
  };

  // ── 3. 复平面单位圆 |z| = 1 + 特征值点 eigs = [[re, im, label?], ...] ──
  // opts: { maxVal=null, showAxis=true, title=null, rhoRadius=true, pulseT=null }
  B.specCircle = (cx, cy, r, eigs = [], a = 1, opts = {}) => {
    if (a <= 0) return;
    const list = eigs || [];
    const rho = list.reduce((m, e) => Math.max(m, Math.hypot(e[0] || 0, e[1] || 0)), 0);
    const scaleMax = opts.maxVal ?? Math.max(1.35, rho * 1.15);
    const unitPx = r / scaleMax;
    const toScr = (re, im) => [cx + re * unitPx, cy - im * unitPx];

    ctx.save();
    // 复平面坐标轴
    if (opts.showAxis !== false) {
      B.line2([cx - r - 18, cy], [cx + r + 22, cy], C.inkMid, a * 0.5, 2);
      B.line2([cx, cy - r - 18], [cx, cy + r + 18], C.inkMid, a * 0.5, 2);
      K.tag('Re', cx + r + 28, cy + 4, { px: 20, a: a * 0.7, color: C.inkMid, font: F.serif });
      K.tag('Im', cx + 10, cy - r - 20, { px: 20, a: a * 0.7, color: C.inkMid, font: F.serif });
    }

    // 单位圆 |z| = 1（圆内淡绿安全区）
    ctx.globalAlpha = a * 0.14;
    ctx.fillStyle = OK;
    ctx.beginPath(); ctx.arc(cx, cy, unitPx, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = a * 0.9;
    ctx.strokeStyle = OK;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, unitPx, 0, Math.PI * 2); ctx.stroke();
    K.tag('|z| = 1', cx + unitPx * 0.72 + 24, cy - unitPx * 0.72 - 14, { align: 'center', w: 900, px: 22, a: a * 0.85, color: OK, font: F.serif });

    // 可选画谱半径虚线圆 ρ(T)
    if (opts.rhoRadius !== false && rho > 1e-4) {
      const safe = rho < 1 - 1e-9;
      ctx.globalAlpha = a * 0.65;
      ctx.strokeStyle = safe ? C.peri : C.free;
      ctx.lineWidth = 2.5;
      ctx.setLineDash([8, 6]);
      ctx.beginPath(); ctx.arc(cx, cy, rho * unitPx, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
    }

    // 可选外部范数圆盘 ||T||
    if (opts.normRadius != null && opts.normRadius > 0) {
      const nr = Math.min(r * 1.05, opts.normRadius * unitPx);
      ctx.globalAlpha = a * 0.55;
      ctx.strokeStyle = C.i;
      ctx.lineWidth = 2.5;
      ctx.setLineDash([4, 6]);
      ctx.beginPath(); ctx.arc(cx, cy, nr, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      if (opts.normLabel) K.tag(opts.normLabel, cx, cy - nr - 18, { align: 'center', w: 900, px: 22, a: a * 0.9, color: C.i, font: F.serif });
    }
    ctx.restore();

    // 绘制各特征值点
    for (let i = 0; i < list.length; i++) {
      const [re, im, lb] = list[i];
      const mag = Math.hypot(re || 0, im || 0);
      const inside = mag < 1 - 1e-9;
      const col = inside ? OK : C.free;
      const [sx, sy] = toScr(re || 0, im || 0);
      B.dot(sx, sy, 8, col, a);
      ctx.save(); ctx.globalAlpha = a * 0.85; ctx.strokeStyle = C.ink; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(sx, sy, 12, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      if (lb) {
        const dy = im >= 0 ? -24 : 26;
        K.tag(lb, sx, sy + dy, { align: 'center', w: 900, px: 22, a, color: col, font: F.serif });
      }
    }

    if (opts.title) {
      K.tag(opts.title, cx, cy - r - 48, { align: 'center', w: 900, px: 28, a, color: opts.titleCol ?? C.ink, font: F.serif });
    }
    if (opts.showBadge !== false && list.length > 0) {
      const safe = rho < 1 - 1e-9;
      const badge = opts.badgeText ?? (safe ? `ρ = ${rho.toFixed(3)} < 1 ✓` : `ρ = ${rho.toFixed(2)} ≥ 1 ✗`);
      K.tag(badge, cx, cy + r + 34, { align: 'center', w: 900, px: 26, a, color: safe ? OK : C.free, font: F.serif });
    }
    return { toScr, unitPx, rho };
  };

  // ── 4. ω ∈ (0, 2) 对 ρ(T_ω) 的 V 字谷底曲线 + 滑块与最优 ω_opt 标尺 ──
  // fn(w) 返回 ρ(T_ω)；wCur 当前滑块位置；opts: { wOpt, yMax=1.2, colCurve=C.peri, colCur=C.i, label=null, marks=[] }
  B.vCurve = (cx, cy, w, h, fn, wCur, a = 1, opts = {}) => {
    if (a <= 0) return;
    const x0 = cx - w / 2, x1 = cx + w / 2;
    const yBot = cy + h / 2, yTop = cy - h / 2;
    const yMax = opts.yMax ?? 1.2;
    const toX = om => x0 + (Math.max(0, Math.min(2, om)) / 2) * w;
    const toY = v => yBot - (Math.max(0, Math.min(yMax, v)) / yMax) * h;

    ctx.save();
    // 坐标轴与背景参考线 ρ = 1
    B.line2([x0 - 12, yBot], [x1 + 24, yBot], C.inkMid, a * 0.7, 2.5);
    B.line2([x0, yBot + 10], [x0, yTop - 22], C.inkMid, a * 0.7, 2.5);
    // ρ = 1 收敛红线
    const y1 = toY(1);
    B.line2([x0, y1], [x1, y1], C.free, a * 0.65, 2, [10, 8]);
    K.tag('ρ = 1（发散线）', x1 - 95, y1 - 18, { align: 'center', w: 900, px: 20, a: a * 0.85, color: C.free });

    // ω 刻度 0, 1, 2
    for (const [om, lb] of [[0, '0'], [1, '1 (GS)'], [2, '2']]) {
      const sx = toX(om);
      B.line2([sx, yBot - 6], [sx, yBot + 6], C.inkMid, a * 0.7, 2);
      K.tag(lb, sx, yBot + 26, { align: 'center', w: 900, px: 22, a: a * 0.85, color: om === 1 ? C.j : C.inkMid, font: F.serif });
    }
    K.tag('ω', x1 + 32, yBot + 4, { px: 24, a: a * 0.85, color: C.inkMid, font: F.serif });
    K.tag('ρ(T_ω)', x0 + 26, yTop - 28, { align: 'center', w: 900, px: 24, a: a * 0.85, color: C.inkMid, font: F.serif });

    // 绘制 V 字谷底曲线
    const N = opts.n ?? 180;
    ctx.globalAlpha = a;
    ctx.strokeStyle = opts.colCurve ?? C.peri;
    ctx.lineWidth = opts.width ?? 4.5;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    let started = false;
    for (let i = 1; i < N; i++) {
      const om = (2 * i) / N;
      const val = fn(om);
      if (!isFinite(val)) continue;
      const sx = toX(om), sy = toY(val);
      if (!started) { ctx.moveTo(sx, sy); started = true; } else ctx.lineTo(sx, sy);
    }
    ctx.stroke();

    // 最优 ω_opt 标尺
    if (opts.wOpt != null && isFinite(opts.wOpt)) {
      const xo = toX(opts.wOpt), vo = fn(opts.wOpt), yo = toY(vo);
      B.line2([xo, yBot], [xo, yo], OK, a * 0.75, 2.5, [6, 5]);
      B.dot(xo, yo, 8, OK, a);
      K.tag(opts.optLabel ?? `ω_opt ≈ ${opts.wOpt.toFixed(3)}`, xo, yo - 28, { align: 'center', w: 900, px: 22, a, color: OK, font: F.serif });
    }

    // 额外静态标记点（如 GS、Jacobi 等）
    for (const m of (opts.marks || [])) {
      const xm = toX(m.w), ym = toY(m.v);
      B.dot(xm, ym, 6, m.col ?? C.j, a);
      if (m.label) K.tag(m.label, xm + (m.dx ?? 0), ym + (m.dy ?? -24), { align: 'center', w: 900, px: 20, a, color: m.col ?? C.j, font: F.serif });
    }

    // 移动滑块点 wCur
    if (wCur != null && isFinite(wCur)) {
      const wc = Math.max(0.02, Math.min(1.98, wCur));
      const xc = toX(wc), vc = fn(wc), yc = toY(vc);
      const colCur = vc < 1 ? (opts.colCur ?? C.i) : C.free;
      B.line2([xc, yBot], [xc, yc], colCur, a * 0.6, 2, [5, 5]);
      B.dot(xc, yc, 10, colCur, a);
      ctx.globalAlpha = a; ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(xc, yc, 14, 0, Math.PI * 2); ctx.stroke();
      K.tag(`ω=${wc.toFixed(2)}, ρ=${vc.toFixed(3)}`, xc, yc - 34, { align: 'center', w: 900, px: 22, a, color: colCur, font: F.serif });
    }
    ctx.restore();

    if (opts.label) {
      K.tag(opts.label, cx, yTop - 54, { align: 'center', w: 900, px: 28, a, color: C.ink, font: F.serif });
    }
    return { toX, toY };
  };

  return B;
}
