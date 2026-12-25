// 第九章公用骨架（100% Canvas 2D，严禁 WebGL，适配 Colab WebCodecs 40fps 渲染）：
// 继承 ../ch08/common.js 全部导出与能力，并新增 5 个第 9 章专用构成主义 3B1B 组件：
//   1. B.jordanBlock(x, y, blocks, opts)   — 阶梯若尔当分块矩阵（主对角 λ 与上副对角 1 高亮，支持逐块熄灭/闪烁）
//   2. B.dominoChain(x, y, nodes, step, opts) — 多米诺传送带箭头链（v_3 → v_2 → v_1 → 0，step 驱动推格动画与熄灭）
//   3. B.onionKer(cx, cy, dims, opts)      — 核空间嵌套洋葱圈 ker(N) ⊂ ker(N²) ⊂ …（支持维度标注与逐层点亮）
//   4. B.youngDiagram(x, y, rows, opts)    — 杨图点阵 + 竖读块长标注（横排 d_k 颗点，竖列高度 = 块阶数）
//   5. B.shearGrid(cx, cy, lam, t, opts)   — 2D 剪切 + 伸缩网格动画（回扣 6.3a，可对比剥离 λI 后的幂零水平推格）
import {
  base as base8, C, F, lerp, prog, smooth, smoother, outCubic, outBack,
  win, rgba, Plane, arrow, eqLine, eqFoot, target, LX, DX, DY, DR, OK, I2, lerpM, neg,
} from '../ch08/common.js';

export {
  C, F, lerp, prog, smooth, smoother, outCubic, outBack,
  win, rgba, Plane, arrow, eqLine, eqFoot, target, LX, DX, DY, DR, OK, I2, lerpM, neg,
};

export function base(R, o) {
  const B = base8(R, o);
  const { ctx, K } = B;

  // ── 1. 阶梯若尔当分块矩阵 ──
  // blocks: [{ lam: '2', size: 3, col?: C.peri, dim?: 0..1, label?: 'J₃(2)' }, ...]
  // opts: { a=1, cell=56, px=28, showZeros=true, title=null, colOne=OK, hiOne=1, extIdx=null, bracket=true }
  B.jordanBlock = (x, y, blocks = [], opts = {}) => {
    const a = opts.a ?? 1;
    if (a <= 0 || !blocks || !blocks.length) return null;
    const n = blocks.reduce((s, b) => s + Math.max(1, b.size || 1), 0);
    const cell = opts.cell ?? (n <= 3 ? 68 : n === 4 ? 58 : 48);
    const px = opts.px ?? Math.max(20, Math.round(cell * 0.44));
    const W = n * cell, H = n * cell;
    const x0 = x - W / 2, y0 = y - H / 2;
    const showZeros = opts.showZeros !== false;
    const colOne = opts.colOne ?? OK;
    const hiOne = opts.hiOne ?? 1;

    // 计算各块起始偏移
    const spans = [];
    let off = 0;
    for (const b of blocks) {
      const sz = Math.max(1, b.size || 1);
      spans.push({ start: off, size: sz, lam: b.lam ?? 'λ', col: b.col ?? C.peri, dim: b.dim ?? 1, label: b.label ?? null });
      off += sz;
    }

    const at = (i, j) => [x0 + (j + 0.5) * cell, y0 + (i + 0.5) * cell];

    ctx.save();
    // 背景板
    ctx.globalAlpha = a * 0.72;
    ctx.fillStyle = rgba(C.paperHi, 0.88);
    ctx.fillRect(x0 - 8, y0 - 8, W + 16, H + 16);

    // 块外零元素（淡化）
    if (showZeros) {
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          const inBlock = spans.some(sp => i >= sp.start && i < sp.start + sp.size && j >= sp.start && j < sp.start + sp.size);
          if (!inBlock) {
            const [cx, cy] = at(i, j);
            K.tag('0', cx, cy, { align: 'center', w: 700, px: Math.max(16, px - 6), a: a * 0.24, color: C.inkMid, font: F.serif });
          }
        }
      }
    }

    // 逐块绘制底框、对角 λ、上副对角 1、块内零
    for (let bi = 0; bi < spans.length; bi++) {
      const sp = spans[bi];
      const ba = a * Math.max(0.08, Math.min(1, sp.dim));
      const bx = x0 + sp.start * cell + 3;
      const by = y0 + sp.start * cell + 3;
      const bw = sp.size * cell - 6;

      // 块区域浅底 + 构成主义实线框
      ctx.globalAlpha = ba * 0.16;
      ctx.fillStyle = sp.col;
      ctx.fillRect(bx, by, bw, bw);
      ctx.globalAlpha = ba * 0.9;
      ctx.strokeStyle = sp.col;
      ctx.lineWidth = 3;
      ctx.strokeRect(bx, by, bw, bw);

      for (let r = 0; r < sp.size; r++) {
        for (let c = 0; c < sp.size; c++) {
          const [cx, cy] = at(sp.start + r, sp.start + c);
          if (r === c) {
            // 主对角 λ
            ctx.globalAlpha = ba * 0.22;
            ctx.fillStyle = sp.col;
            ctx.fillRect(cx - cell * 0.4, cy - cell * 0.4, cell * 0.8, cell * 0.8);
            K.tag(neg(sp.lam), cx, cy, { align: 'center', w: 900, px, a: ba, color: sp.col, font: F.serif });
          } else if (c === r + 1) {
            // 上副对角 1
            const a1 = ba * Math.max(0, Math.min(1, hiOne));
            if (a1 > 0.02) {
              ctx.globalAlpha = a1 * 0.24;
              ctx.fillStyle = colOne;
              ctx.fillRect(cx - cell * 0.36, cy - cell * 0.36, cell * 0.72, cell * 0.72);
              K.tag('1', cx, cy, { align: 'center', w: 900, px, a: a1, color: colOne, font: F.serif });
            } else if (showZeros) {
              K.tag('0', cx, cy, { align: 'center', w: 700, px: Math.max(16, px - 6), a: ba * 0.28, color: C.inkMid, font: F.serif });
            }
          } else if (showZeros) {
            K.tag('0', cx, cy, { align: 'center', w: 700, px: Math.max(16, px - 6), a: ba * 0.28, color: C.inkMid, font: F.serif });
          }
        }
      }

      if (sp.label) {
        K.tag(sp.label, bx + bw + 14, by + bw / 2, { align: 'left', w: 900, px: 22, a: ba, color: sp.col, font: F.serif });
      }
    }

    // 矩阵外方括号
    if (opts.bracket !== false) {
      ctx.globalAlpha = a * 0.92;
      ctx.strokeStyle = opts.bcol ?? C.ink;
      ctx.lineWidth = 3.5;
      const e = 14, pad = 10;
      ctx.beginPath();
      ctx.moveTo(x0 - pad + e, y0 - pad); ctx.lineTo(x0 - pad, y0 - pad); ctx.lineTo(x0 - pad, y0 + H + pad); ctx.lineTo(x0 - pad + e, y0 + H + pad);
      ctx.moveTo(x0 + W + pad - e, y0 - pad); ctx.lineTo(x0 + W + pad, y0 - pad); ctx.lineTo(x0 + W + pad, y0 + H + pad); ctx.lineTo(x0 + W + pad - e, y0 + H + pad);
      ctx.stroke();
    }
    ctx.restore();

    if (opts.title) {
      K.tag(opts.title, x, y0 - 34, { align: 'center', w: 900, px: opts.titlePx ?? 26, a, color: opts.titleCol ?? C.ink, font: F.serif });
    }
    return { x0, y0, W, H, at, spans };
  };

  // ── 2. 多米诺传送带箭头链：nodes = ['v₃', 'v₂', 'v₁', '0']（默认从左到右推向 0）──
  // step: 连续进度 [0, nodes.length - 1]，高亮已激活的推格箭头与移动光点
  // opts: { a=1, gap=160, r=36, col=C.peri, colZero=C.inkMid, opLabel='N', subLabels=[], vertical=false, belt=true }
  B.dominoChain = (x, y, nodes = ['v₃', 'v₂', 'v₁', '0'], step = 0, opts = {}) => {
    const a = opts.a ?? 1;
    if (a <= 0 || !nodes || !nodes.length) return null;
    const m = nodes.length;
    const vertical = Boolean(opts.vertical);
    const gap = opts.gap ?? (vertical ? 115 : Math.min(175, Math.floor(680 / Math.max(1, m - 1))));
    const r = opts.r ?? 36;
    const col = opts.col ?? C.peri;
    const colZero = opts.colZero ?? C.inkMid;
    const opLabel = opts.opLabel ?? 'N';
    const subLabels = opts.subLabels || [];
    const st = Math.max(0, Math.min(m - 1, step));

    const pos = nodes.map((_, i) => {
      const d = (i - (m - 1) / 2) * gap;
      return vertical ? [x, y + d] : [x + d, y];
    });

    ctx.save();
    // 传送带底轨
    if (opts.belt !== false && m > 1) {
      const p0 = pos[0], p1 = pos[m - 1];
      ctx.globalAlpha = a * 0.22;
      ctx.strokeStyle = col;
      ctx.lineWidth = vertical ? r * 1.4 : r * 1.4;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke();
    }

    // 箭头连接（顺链推进）
    for (let i = 0; i < m - 1; i++) {
      const p = pos[i], q = pos[i + 1];
      const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1;
      const ux = dx / L, uy = dy / L;
      const s0 = [p[0] + ux * (r + 8), p[1] + uy * (r + 8)];
      const s1 = [q[0] - ux * (r + 10), q[1] - uy * (r + 10)];
      const segP = Math.max(0, Math.min(1, st - i));
      const lit = segP > 0.02;
      arrow(ctx, s0, s1, {
        color: lit ? col : C.inkMid,
        width: lit ? 5.5 : 3,
        head: lit ? 18 : 14,
        alpha: a * (lit ? 0.95 : 0.35),
        grow: lit ? Math.max(0.2, smooth(segP)) : 1,
      });
      // 算子标号
      if (opLabel) {
        const mx = (s0[0] + s1[0]) / 2 + (vertical ? 34 : 0);
        const my = (s0[1] + s1[1]) / 2 + (vertical ? 0 : -26);
        K.tag(opLabel, mx, my, { align: 'center', w: 900, px: 22, a: a * (lit ? 0.95 : 0.45), color: lit ? col : C.inkMid, font: F.serif });
      }
    }

    // 节点圆盘（最后一个若是 '0' 则用虚线靶心）
    for (let i = 0; i < m; i++) {
      const [px, py] = pos[i];
      const lb = String(nodes[i]);
      const isZero = lb === '0' || lb === 'O';
      const active = i <= Math.floor(st + 1e-6);
      const isCur = Math.abs(i - st) < 0.55;
      const nc = isZero ? (active ? OK : colZero) : (active ? col : C.inkMid);

      ctx.globalAlpha = a * 0.9;
      ctx.fillStyle = C.paperHi;
      ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();

      ctx.globalAlpha = a * (active ? 0.24 : 0.08);
      ctx.fillStyle = nc;
      ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();

      ctx.globalAlpha = a * (active ? 0.95 : 0.45);
      ctx.strokeStyle = nc;
      ctx.lineWidth = isCur ? 4.5 : 3;
      if (isZero) ctx.setLineDash([6, 5]);
      ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);

      K.tag(lb, px, py, { align: 'center', w: 900, px: opts.nodePx ?? 28, a: a * (active ? 1 : 0.55), color: nc, font: F.serif });
      if (subLabels[i]) {
        K.tag(subLabels[i], px + (vertical ? -r - 22 : 0), py + (vertical ? 0 : r + 26), {
          align: vertical ? 'right' : 'center', w: 700, px: 20, a: a * (active ? 0.9 : 0.45), color: C.inkMid, font: F.serif,
        });
      }
    }

    // 移动光珠（在 step > 0 时指示当前脉冲位置）
    if (st > 0.02 && st < m - 1 - 0.02) {
      const idx = Math.floor(st), frac = smooth(st - idx);
      const bx = lerp(pos[idx][0], pos[idx + 1][0], frac);
      const by = lerp(pos[idx][1], pos[idx + 1][1], frac);
      ctx.globalAlpha = a * 0.95;
      ctx.fillStyle = OK;
      ctx.beginPath(); ctx.arc(bx, by, 9, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    if (opts.title) {
      K.tag(opts.title, x, y - (vertical ? ((m - 1) * gap) / 2 + r + 38 : r + 58), {
        align: 'center', w: 900, px: 26, a, color: opts.titleCol ?? C.ink, font: F.serif,
      });
    }
    return { pos };
  };

  // ── 3. 核空间嵌套洋葱圈 ker(N) ⊂ ker(N²) ⊂ … ⊂ ker(Nᵐ) ──
  // dims: 各层核空间维数数组 [dim ker(N), dim ker(N²), ...]，例如 [1, 2, 3] 或 [2, 3, 4]
  // opts: { a=1, rMin=56, rMax=200, labels=null, activeLayer=99, cols=null, title=null, showDelta=true }
  B.onionKer = (cx, cy, dims = [1, 2, 3], opts = {}) => {
    const a = opts.a ?? 1;
    if (a <= 0 || !dims || !dims.length) return null;
    const m = dims.length;
    const rMin = opts.rMin ?? 58;
    const rMax = opts.rMax ?? 205;
    const activeLayer = opts.activeLayer ?? m;
    const palette = opts.cols || [OK, C.peri, C.i, C.j];
    const showDelta = opts.showDelta !== false;
    const sups = ['', '²', '³', '⁴', '⁵'];

    const radii = dims.map((_, k) => (m === 1 ? rMax * 0.65 : lerp(rMin, rMax, k / (m - 1))));

    ctx.save();
    // 从外到内画同心圆环，保证内圈盖在外圈之上
    for (let k = m - 1; k >= 0; k--) {
      const r = radii[k];
      const lit = k < activeLayer;
      const col = palette[k % palette.length];
      const ka = a * (lit ? 1 : 0.22);

      ctx.globalAlpha = ka * 0.13;
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();

      ctx.globalAlpha = ka * 0.88;
      ctx.strokeStyle = col;
      ctx.lineWidth = k === Math.floor(activeLayer - 1) ? 4 : 2.5;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    }

    // 原点 {0}
    B.dot(cx, cy, 6, C.ink, a);
    K.tag('{0}', cx, cy + 20, { align: 'center', w: 700, px: 18, a: a * 0.75, color: C.inkMid, font: F.serif });

    // 每层标签与维数增量 d_k
    for (let k = 0; k < m; k++) {
      const r = radii[k];
      const lit = k < activeLayer;
      const col = palette[k % palette.length];
      const ka = a * (lit ? 1 : 0.25);
      const prev = k === 0 ? 0 : dims[k - 1];
      const dk = dims[k] - prev;
      const lb = (opts.labels && opts.labels[k]) || `ker(N${sups[k] ?? `^${k + 1}`})`;
      const rMid = k === 0 ? r * 0.56 : (radii[k - 1] + r) / 2;
      const ang = -Math.PI / 2 + (k % 2 === 0 ? 0.0 : 0.0);
      const tx = cx + Math.cos(ang) * rMid;
      const ty = cy + Math.sin(ang) * rMid;
      K.tag(`${lb} (${dims[k]})`, tx, ty, { align: 'center', w: 900, px: 20, a: ka, color: col, font: F.serif });
      if (showDelta) {
        K.tag(`d${k + 1}=${dk}`, cx + r - 28, cy + (k - (m - 1) / 2) * 28, { align: 'center', w: 900, px: 19, a: ka * 0.9, color: col, font: F.serif });
      }
    }
    ctx.restore();

    if (opts.title) {
      K.tag(opts.title, cx, cy - rMax - 36, { align: 'center', w: 900, px: 26, a, color: opts.titleCol ?? C.ink, font: F.serif });
    }
    return { radii };
  };

  // ── 4. 杨图点阵（Ferrers 图）：rows = [d_1, d_2, ...]，每行横向摆 d_k 个方格，每列高度即块阶数 ──
  // opts: { a=1, cell=46, gap=6, col=C.peri, colRead=OK, showRowLabels=true, showColHeights=true, title=null, readP=1 }
  B.youngDiagram = (x, y, rows = [2, 1, 1], opts = {}) => {
    const a = opts.a ?? 1;
    if (a <= 0 || !rows || !rows.length) return null;
    const maxCols = Math.max(...rows, 1);
    const nRows = rows.length;
    const cell = opts.cell ?? 46;
    const gap = opts.gap ?? 6;
    const step = cell + gap;
    const W = maxCols * step - gap;
    const H = nRows * step - gap;
    const x0 = x - W / 2, y0 = y - H / 2;
    const col = opts.col ?? C.peri;
    const colRead = opts.colRead ?? OK;
    const readP = Math.max(0, Math.min(1, opts.readP ?? 1));

    // 计算每一列的高度（即各 Jordan 块阶数）
    const colHeights = [];
    for (let c = 0; c < maxCols; c++) {
      let h = 0;
      for (let r = 0; r < nRows; r++) if (c < rows[r]) h++;
      colHeights.push(h);
    }

    ctx.save();
    for (let r = 0; r < nRows; r++) {
      const cnt = rows[r];
      for (let c = 0; c < cnt; c++) {
        const gx = x0 + c * step, gy = y0 + r * step;
        ctx.globalAlpha = a * 0.24;
        ctx.fillStyle = col;
        ctx.fillRect(gx, gy, cell, cell);
        ctx.globalAlpha = a * 0.92;
        ctx.strokeStyle = col;
        ctx.lineWidth = 3;
        ctx.strokeRect(gx, gy, cell, cell);
        // 中心小圆点
        B.dot(gx + cell / 2, gy + cell / 2, 6, col, a * 0.9);
      }
      if (opts.showRowLabels !== false) {
        K.tag(`d${r + 1}=${cnt}`, x0 - 18, y0 + r * step + cell / 2, {
          align: 'right', w: 900, px: 22, a: a * 0.9, color: C.inkMid, font: F.serif,
        });
      }
    }

    // 竖读块长括号与高度数字
    if (opts.showColHeights !== false && readP > 0.02) {
      for (let c = 0; c < maxCols; c++) {
        const h = colHeights[c];
        const gx = x0 + c * step;
        const gyBot = y0 + h * step - gap;
        ctx.globalAlpha = a * readP * 0.85;
        ctx.strokeStyle = colRead;
        ctx.lineWidth = 3;
        ctx.strokeRect(gx - 3, y0 - 3, cell + 6, h * step - gap + 6);
        K.tag(`${h}阶`, gx + cell / 2, gyBot + 26, {
          align: 'center', w: 900, px: 22, a: a * readP, color: colRead, font: F.serif,
        });
      }
    }
    ctx.restore();

    if (opts.title) {
      K.tag(opts.title, x, y0 - 34, { align: 'center', w: 900, px: 24, a, color: opts.titleCol ?? C.ink, font: F.serif });
    }
    return { colHeights, x0, y0, W, H };
  };

  // ── 5. 2D 剪切 + 伸缩网格动画（回扣 6.3a，对比 A=[[λ,1],[0,λ]] 与剥离 λI 后的 N=[[0,1],[0,0]]）──
  // cx, cy: 中心；lam: 对角伸缩因子；t: 变形进度 [0, 1]
  // opts: { a=1, r=180, shear=1, u=62, showEig=true, showPush=true, title=null, colGrid=C.gridNew }
  B.shearGrid = (cx, cy, lam = 2, t = 0, opts = {}) => {
    const a = opts.a ?? 1;
    if (a <= 0) return null;
    const r = opts.r ?? 185;
    const u = opts.u ?? 62;
    const shear = opts.shear ?? 1;
    const s = Math.max(0, Math.min(1, t));
    const M = [[lerp(1, lam, s), lerp(0, shear, s)], [0, lerp(1, lam, s)]];
    const P = new Plane({ ox: cx, oy: cy, u, R: Math.ceil(r / u) + 1 });

    ctx.save();
    // 圆形局部窗口裁切（不依赖全局大圆 D）
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
    ctx.globalAlpha = a * 0.85;
    ctx.fillStyle = C.paperHi;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

    P.grid(ctx, { M: I2, color: C.gridOld, width: 1.2, alpha: 0.16 * a });
    // 单位正方形变形阴影
    const sq = [[0, 0], [1, 0], [1, 1], [0, 1]].map(p => P.S(p, M));
    ctx.globalAlpha = 0.2 * a;
    ctx.fillStyle = C.peri;
    ctx.beginPath(); sq.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.closePath(); ctx.fill();

    P.grid(ctx, { M, color: opts.colGrid ?? C.gridNew, width: 2, alpha: 0.55 * a });
    P.axes(ctx, { M: I2, color: C.inkMid, width: 2, alpha: 0.5 * a });

    // 唯一特征线（x 轴）
    if (opts.showEig !== false) {
      B.line2([cx - r, cy], [cx + r, cy], OK, a * 0.85, 3, [10, 8]);
    }
    ctx.restore();

    // 外圆框
    ctx.save(); ctx.globalAlpha = a * 0.7; ctx.strokeStyle = C.inkMid; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke(); ctx.restore();

    // 基向量 e1 (沿特征线伸缩) 与 e2 (被推偏一格)
    const O = P.S([0, 0]);
    const pe1 = P.S([1, 0], M);
    const pe2 = P.S([0, 1], M);
    if (Math.hypot(pe1[0] - O[0], pe1[1] - O[1]) > 4) {
      arrow(ctx, O, pe1, { color: OK, width: 6, head: 18, alpha: a });
      K.tag(s > 0.5 ? (lam === 0 ? 'Ne₁=0' : 'Ae₁') : 'e₁', pe1[0] + 12, pe1[1] + 24, { align: 'center', w: 900, px: 22, a, color: OK, font: F.serif });
    } else {
      B.dot(O[0], O[1], 8, OK, a);
      K.tag('Ne₁=0', O[0] - 42, O[1] + 24, { align: 'center', w: 900, px: 20, a, color: OK, font: F.serif });
    }
    if (Math.hypot(pe2[0] - O[0], pe2[1] - O[1]) > 4) {
      arrow(ctx, O, pe2, { color: C.peri, width: 6, head: 18, alpha: a });
      K.tag(s > 0.5 ? (lam === 0 ? 'Ne₂=e₁' : 'Ae₂') : 'e₂', pe2[0] + 28, pe2[1] - 16, { align: 'center', w: 900, px: 22, a, color: C.peri, font: F.serif });
    }

    // 水平滑出一格的虚线箭头（强调 +e₁ 剪切分项）
    if (opts.showPush !== false && s > 0.25 && lam !== 0) {
      const pPure = P.S([0, lam]);
      const pPush = P.S([shear * s, lam]);
      if (Math.hypot(pPush[0] - pPure[0], pPush[1] - pPure[1]) > 14) {
        arrow(ctx, pPure, pPush, { color: C.free, width: 4, head: 14, alpha: a * smooth((s - 0.25) / 0.75), dash: [6, 5] });
        K.tag('+e₁', (pPure[0] + pPush[0]) / 2, pPure[1] - 20, { align: 'center', w: 900, px: 20, a: a * s, color: C.free, font: F.serif });
      }
    }

    if (opts.title) {
      K.tag(opts.title, cx, cy - r - 32, { align: 'center', w: 900, px: 24, a, color: opts.titleCol ?? C.ink, font: F.serif });
    }
    return { M, P };
  };

  return B;
}
