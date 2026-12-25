// 期末特别篇公用骨架（100% 纯 Canvas 2D，严禁 WebGL / three.js，不依赖任何版权扫描图）：
// 继承 ../sp/common.js 全部导出（B.recipe, B.qhead, B.answer, B.combo, B.burst, B.flash, B.drill, B.mat, SBoard 等），
// 并透传 eqLine / eqFoot / target 与新增 4 个期末专用构成主义 3B1B 轻组件：
//   1. B.examCard(tag, title, lines, a, opts)  — 高清向量排版题干卡（左栏停靠 / 圆盘中央双态，带考期分值红章，零外部版权图片依赖）
//   2. B.recapCard(tag, refEp, summary, a)     — 30 秒回看卡（指向 s4_xb / s5_xb / s6_7 / s6_xb 等正片已讲原题）
//   3. B.triRel(stage, a)                      — 等价(PAQ) / 相似(P⁻¹AP) / 合同(CᵀAC) 三关系嵌套全景对照卡（x5 / x6 / x8 共用）
//   4. B.compSq(steps, stepIdx, a)             — 拉格朗日配方法逐项收拢进完全平方括号动效（x5 共用）
import {
  base as baseSP, SBoard, MBoard, fmtNum,
  C, F, lerp, prog, smooth, smoother, outCubic, outBack, win, rgba,
  Plane, arrow, LX, DX, DY, DR, OK, I2, lerpM, neg,
} from '../sp/common.js';
import { eqLine, eqFoot, target } from '../engine/la2d/plane.js';

export {
  SBoard, MBoard, fmtNum,
  C, F, lerp, prog, smooth, smoother, outCubic, outBack, win, rgba,
  Plane, arrow, eqLine, eqFoot, target, LX, DX, DY, DR, OK, I2, lerpM, neg,
};

export function base(R, o) {
  const B = baseSP(R, o);
  const { ctx, K } = B;

  // ── 1. 高清向量排版题干卡（替代版权扫描图，左栏停靠 / 圆盘中央双态，带考期分值红章）──
  // tag: 考期与分值红章（如 '2025 期末 · Q4 · 12 分'）
  // title: 题目简标（如 '线性算子与基下矩阵'）
  // lines: 题干行数组（字符串），支持高亮行前缀 '!'（橙色）或 '?'（蓝绿提示）
  // opts: { dock=0 (0=圆盘中央, 1=左栏停靠), x, y, w, px, col=C.peri, stampCol=C.peri, sub=null }
  B.examCard = (tag, title, lines = [], a = 1, opts = {}) => {
    if (a <= 0) return null;
    const dock = Math.max(0, Math.min(1, opts.dock ?? 0));
    const list = Array.isArray(lines) ? lines : [String(lines)];
    const wBig = opts.wBig ?? opts.w ?? 820;
    const wSide = opts.wSide ?? 560;
    const w = lerp(wBig, wSide, dock);
    const px = lerp(opts.px ?? 27, opts.pxSide ?? 22, dock);
    const lh = px * 1.62;
    const h = 112 + list.length * lh + (opts.sub ? 36 : 0);
    const bx = opts.xBig ?? DX;
    const by = opts.yBig ?? (DY - 30);
    const sx = opts.xSide ?? (LX + wSide / 2 - 12);
    const sy = opts.ySide ?? (195 + h / 2);
    const x = opts.x ?? lerp(bx, sx, dock);
    const y = opts.y ?? lerp(by, sy, dock);
    const col = opts.col ?? C.peri;
    const stampCol = opts.stampCol ?? C.free;

    ctx.save();
    ctx.globalAlpha = a;
    // 阴影与构成主义双框底板
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.fillRect(x - w / 2 + 10, y - h / 2 + 12, w, h);
    ctx.fillStyle = rgba(C.paperHi, 0.94);
    ctx.fillRect(x - w / 2, y - h / 2, w, h);
    ctx.fillStyle = col;
    ctx.fillRect(x - w / 2, y - h / 2, 10, h);
    ctx.strokeStyle = col;
    ctx.lineWidth = 3;
    ctx.strokeRect(x - w / 2, y - h / 2, w, h);

    // 顶栏标题
    const tx = x - w / 2 + 28;
    const ty = y - h / 2 + 38;
    ctx.font = F.serif(lerp(30, 24, dock), 900);
    ctx.fillStyle = col;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(title || '历年真题', tx, ty);

    // 考期分值角章（右上角微斜红章）
    if (tag) {
      const fs = lerp(22, 18, dock);
      ctx.font = F.sans(fs, 900);
      const tw = ctx.measureText(tag).width + 26;
      ctx.save();
      ctx.translate(x + w / 2 - tw / 2 - 14, y - h / 2 + 30);
      ctx.rotate(-0.03);
      ctx.fillStyle = stampCol;
      ctx.fillRect(-tw / 2, -fs * 0.78, tw, fs * 1.56);
      ctx.fillStyle = C.paperHi;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(tag, 0, 1);
      ctx.restore();
    }

    // 分隔线
    ctx.globalAlpha = a * 0.35;
    ctx.strokeStyle = col;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(tx, y - h / 2 + 66);
    ctx.lineTo(x + w / 2 - 22, y - h / 2 + 66);
    ctx.stroke();

    // 题干逐行排版
    ctx.globalAlpha = a;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    list.forEach((raw, i) => {
      let line = String(raw);
      let lcol = C.ink;
      if (line.startsWith('!')) { line = line.slice(1); lcol = C.peri; }
      else if (line.startsWith('?')) { line = line.slice(1); lcol = OK; }
      ctx.font = F.sans(px, lcol === C.ink ? 500 : 700);
      ctx.fillStyle = lcol;
      ctx.fillText(line, tx, y - h / 2 + 94 + i * lh);
    });

    if (opts.sub) {
      ctx.font = F.sans(Math.max(18, px - 4), 700);
      ctx.fillStyle = C.gpt;
      ctx.fillText(opts.sub, tx, y + h / 2 - 24);
    }
    ctx.restore();
    return { x, y, w, h, bottom: y + h / 2 };
  };

  // ── 2. 30 秒回看卡（指向正片已讲透原题，避免重复讲解）──
  // tag: 原题标签（如 '2018A Q4 · 2020A Q3(1)'）
  // refEp: 跳转集数（如 '第 4 集复习下 s4_xb'）
  // summary: 结论或题型数组/字符串
  B.recapCard = (tag, refEp, summary, a = 1, opts = {}) => {
    if (a <= 0) return null;
    const x = opts.x ?? DX;
    const y = opts.y ?? DY;
    const w = opts.w ?? 830;
    const lines = Array.isArray(summary) ? summary : [String(summary)];
    const h = 156 + lines.length * 46;
    const col = opts.col ?? C.i;

    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = rgba(C.paperHi, 0.92);
    ctx.fillRect(x - w / 2, y - h / 2, w, h);
    ctx.strokeStyle = col;
    ctx.lineWidth = 3.5;
    ctx.setLineDash([12, 6]);
    ctx.strokeRect(x - w / 2, y - h / 2, w, h);
    ctx.setLineDash([]);

    // 顶部“回看卡”徽章
    ctx.fillStyle = col;
    ctx.fillRect(x - w / 2, y - h / 2, w, 54);
    K.tag(`↺ 回看卡 · ${tag}`, x - w / 2 + 20, y - h / 2 + 28, { px: 22, a, color: C.paperHi, w: 900 });
    K.tag(`直达 → ${refEp}`, x + w / 2 - 20, y - h / 2 + 28, { align: 'right', px: 20, a, color: C.paperHi, w: 900 });

    lines.forEach((l, i) => {
      K.tag(l, x, y - h / 2 + 96 + i * 46, { align: 'center', w: 700, px: 26, a, color: C.ink, font: F.serif });
    });

    K.tag('已于正片完整精讲，本片不重复耗时，考前按需跳转回看', x, y + h / 2 - 28, {
      align: 'center', w: 700, px: 20, a: a * 0.8, color: C.inkMid,
    });
    ctx.restore();
    return { x, y, w, h };
  };

  // ── 3. 等价 / 相似 / 合同 三关系嵌套全景对照卡（x5 / x6 / x8 复用）──
  // stage: 0..3（0=全灰预览，1=高亮等价，2=+相似，3=+合同及实对称交汇=正交变换）
  B.triRel = (stage = 3, a = 1, opts = {}) => {
    if (a <= 0) return null;
    const cx = opts.x ?? DX;
    const cy = opts.y ?? (DY - 10);
    const st = Math.max(0, Math.min(3, stage));

    ctx.save();
    // 外圈：等价（最宽，保秩）
    const a1 = a * (st >= 1 ? 1 : 0.25);
    ctx.globalAlpha = a1 * 0.12;
    ctx.fillStyle = C.i;
    ctx.beginPath(); ctx.ellipse(cx, cy, 395, 255, 0, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = a1 * 0.9;
    ctx.strokeStyle = C.i; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.ellipse(cx, cy, 395, 255, 0, 0, Math.PI * 2); ctx.stroke();
    K.tag('矩阵等价  B = PAQ（仅保秩 r）', cx, cy - 210, { align: 'center', w: 900, px: 26, a: a1, color: C.i, font: F.serif });
    K.tag('标准形：diag(E_r, O) · 允行+列变换', cx, cy - 172, { align: 'center', w: 700, px: 20, a: a1 * 0.85, color: C.inkMid });

    // 左内圈：相似（保特征值/迹/行列式/秩）
    const a2 = a * (st >= 2 ? 1 : 0.2);
    ctx.globalAlpha = a2 * 0.16;
    ctx.fillStyle = C.peri;
    ctx.beginPath(); ctx.ellipse(cx - 125, cy + 35, 220, 155, 0, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = a2 * 0.92;
    ctx.strokeStyle = C.peri; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.ellipse(cx - 125, cy + 35, 220, 155, 0, 0, Math.PI * 2); ctx.stroke();
    K.tag('相似', cx - 185, cy - 30, { align: 'center', w: 900, px: 28, a: a2, color: C.peri, font: F.serif });
    K.tag('B = P⁻¹AP', cx - 185, cy + 12, { align: 'center', w: 900, px: 24, a: a2, color: C.ink, font: F.serif });
    K.tag('保 λ / tr / det / r', cx - 185, cy + 54, { align: 'center', w: 700, px: 20, a: a2, color: C.inkMid });

    // 右内圈：合同（保正负惯性指数 p, q 与秩）
    const a3 = a * (st >= 3 ? 1 : 0.2);
    ctx.globalAlpha = a3 * 0.16;
    ctx.fillStyle = OK;
    ctx.beginPath(); ctx.ellipse(cx + 125, cy + 35, 220, 155, 0, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = a3 * 0.92;
    ctx.strokeStyle = OK; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.ellipse(cx + 125, cy + 35, 220, 155, 0, 0, Math.PI * 2); ctx.stroke();
    K.tag('合同', cx + 185, cy - 30, { align: 'center', w: 900, px: 28, a: a3, color: OK, font: F.serif });
    K.tag('B = CᵀAC', cx + 185, cy + 12, { align: 'center', w: 900, px: 24, a: a3, color: C.ink, font: F.serif });
    K.tag('保惯性指数 (p, q)', cx + 185, cy + 54, { align: 'center', w: 700, px: 20, a: a3, color: C.inkMid });

    // 交集中心：正交相似 = 既相似又合同（Q⁻¹ = Qᵀ）
    if (st >= 3) {
      B.card(cx, cy + 35, 168, 92, a3, C.gpt);
      K.tag('正交变换', cx, cy + 14, { align: 'center', w: 900, px: 22, a: a3, color: C.gpt, font: F.serif });
      K.tag('QᵀAQ = Q⁻¹AQ', cx, cy + 48, { align: 'center', w: 900, px: 18, a: a3, color: C.ink, font: F.serif });
    }
    ctx.restore();
    return { cx, cy };
  };

  // ── 4. 拉格朗日配方法逐项收拢进完全平方括号动效（x5 复用）──
  // steps: [{ tag: '第1步', expr: '...', note?: '...', col?: C.peri }, ...]
  // stepIdx: 当前高亮到第几步（0-indexed，可浮点用于过渡）
  B.compSq = (steps = [], stepIdx = 0, a = 1, opts = {}) => {
    if (a <= 0 || !steps || !steps.length) return null;
    const cx = opts.x ?? DX;
    const y0 = opts.y ?? (DY - 210);
    const w = opts.w ?? 790;
    const rowH = opts.rowH ?? 104;
    const gap = opts.gap ?? 18;
    const cur = Math.max(0, Math.min(steps.length - 1, stepIdx));
    const shown = Math.floor(cur + 1e-6);

    ctx.save();
    for (let i = 0; i <= shown && i < steps.length; i++) {
      const st = steps[i];
      const isCur = i === shown;
      const sa = a * (isCur ? 1 : 0.72);
      const col = st.col ?? (isCur ? OK : C.peri);
      const yy = y0 + i * (rowH + gap);

      // 外卡与左侧高亮条
      ctx.globalAlpha = sa * 0.92;
      ctx.fillStyle = rgba(C.paperHi, 0.92);
      ctx.fillRect(cx - w / 2, yy - rowH / 2, w, rowH);
      ctx.fillStyle = col;
      ctx.fillRect(cx - w / 2, yy - rowH / 2, 8, rowH);
      ctx.strokeStyle = col;
      ctx.lineWidth = isCur ? 3.5 : 2;
      ctx.strokeRect(cx - w / 2, yy - rowH / 2, w, rowH);

      // 步数徽标
      K.tag(st.tag || `步骤 ${i + 1}`, cx - w / 2 + 24, yy - 22, { px: 20, a: sa, color: col, w: 900 });
      // 主表达式（方括号收拢视觉）
      K.tag(st.expr || '', cx, yy + 6, { align: 'center', w: 900, px: opts.px ?? 27, a: sa, color: C.ink, font: F.serif });
      if (st.note) {
        K.tag(st.note, cx + w / 2 - 20, yy - 22, { align: 'right', px: 20, a: sa * 0.9, color: C.inkMid });
      }
      // 步间向下箭头
      if (i < shown) {
        arrow(ctx, [cx, yy + rowH / 2 + 2], [cx, yy + rowH / 2 + gap - 2], { color: col, width: 3, head: 10, alpha: a * 0.7 });
      }
    }
    ctx.restore();
    return { yEnd: y0 + shown * (rowH + gap) + rowH / 2 };
  };

  return B;
}
