// 期末分专题精讲 3 · 第 2 段 s2：直线与二次曲线数据拟合（100% 纯 Canvas 2D，含 2018B Q6 抛物线 vs 民间错答直线残差对比动画，零左栏叠字）。
import { base, C, F, lerp, prog, smoother, rgba, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_explain', 'claude_point',
    'ds_confused', 'ds_shock', 'ds_proud',
    'gpt_cross', 'gpt_point',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 3 · 最小二乘与数据拟合',
    title: '3.2 直线与二次曲线拟合',
    hi: 4,
    en: 'LINEAR & QUADRATIC LEAST SQUARES FIT',
    titleEnd: () => B.L('C03').s,
    titlePx: 70,
    lead: 1.8,
    pre: { C03: 0.25, C06: 0.25, G01: 0.25, C11: 0.25 },
    post: { C02: 0.25, C05: 0.25, C08: 0.25, C10: 0.25, D03: 0.25 },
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
    c1: s('C01'), d1: s('D01'), c2: s('C02'), c2q: cue('C02', '多添一列x平方'),
    c3: s('C03'), c4: s('C04'), c4o: cue('C04', '天生正交'),
    c5: s('C05'), c5ans: cue('C05', '三分之四和二分之三'),
    c6: s('C06'), c7: s('C07'), c7no: cue('C07', '不再是对角阵'),
    c8: s('C08'), c8ans: cue('C08', '一点八和二点九'),
    g1: s('G01'), g1q: cue('G01', '二次抛物线公式'),
    d2: s('D02'), d2l: cue('D02', '直线零点九x加一点三'),
    g2: s('G02'), g2ss: cue('G02', '残差平方和二点七'),
    c9: s('C09'), c9m: cue('C09', '三列设计矩阵'),
    c10: s('C10'), c10ss: cue('C10', '降到二点四五'),
    c11: s('C11'), d3: s('D03'),
  };

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('pluck', T.d1, 0.25);
  TL.sfx('pop', T.c2q, 0.28);
  TL.sfx('swoosh_in', T.c3, 0.32);
  TL.sfx('ding', T.c4o, 0.28);
  TL.sfx('ding_hi', T.c5ans, 0.32);
  TL.sfx('swoosh_in', T.c6, 0.32);
  TL.sfx('pop', T.c7no, 0.28);
  TL.sfx('ding_hi', T.c8ans, 0.32);
  TL.sfx('sting', T.g1, 0.32);
  TL.sfx('pluck', T.d2, 0.25);
  TL.sfx('buzz', T.g2ss, 0.32);
  TL.sfx('pop', T.c9m, 0.28);
  TL.sfx('sparkle', T.c10ss, 0.35);
  TL.sfx('shimmer', T.c11, 0.32);
  TL.sfx('ding_hi', T.d3, 0.3);

  // 辅助：纯 Canvas 2D 数据拟合散点坐标系 + 曲线 + 残差竖线/残差正方形面积
  function drawFitPlot(box, cfg, a) {
    if (a <= 0) return;
    const { x, y, w, h } = box;
    const { xmin, xmax, ymin, ymax, pts, curves } = cfg;
    const mx = vx => x - w / 2 + 46 + ((vx - xmin) / (xmax - xmin)) * (w - 76);
    const my = vy => y + h / 2 - 34 - ((vy - ymin) / (ymax - ymin)) * (h - 62);

    ctx.save();
    ctx.globalAlpha = a;
    // 底卡
    ctx.fillStyle = rgba(C.paperHi, 0.94);
    ctx.strokeStyle = C.i;
    ctx.lineWidth = 2.5;
    ctx.fillRect(x - w / 2, y - h / 2, w, h);
    ctx.strokeRect(x - w / 2, y - h / 2, w, h);

    // 坐标轴
    const x0 = mx(0), y0 = my(0);
    ctx.strokeStyle = rgba(C.inkMid, 0.45);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - w / 2 + 34, y0); ctx.lineTo(x + w / 2 - 18, y0);
    ctx.moveTo(x0, y + h / 2 - 24); ctx.lineTo(x0, y - h / 2 + 18);
    ctx.stroke();

    // 绘制每条拟合曲线与残差
    for (const cv of curves) {
      if (cv.a <= 0) continue;
      ctx.save();
      ctx.globalAlpha = a * cv.a;
      // 残差正方形或残差竖线
      if (cv.showSquares) {
        const pxPerUnitY = (h - 62) / (ymax - ymin);
        for (const [px, py] of pts) {
          const fy = cv.fn(px);
          const sx = mx(px), sy1 = my(py), sy2 = my(fy);
          const side = Math.abs(sy2 - sy1);
          const topY = Math.min(sy1, sy2);
          ctx.fillStyle = rgba(cv.col, 0.22);
          ctx.strokeStyle = rgba(cv.col, 0.85);
          ctx.lineWidth = 2;
          // 正方形向右/左展开，视觉直观表达残差平方和
          const dir = cv.sqDir ?? 1;
          ctx.fillRect(dir > 0 ? sx : sx - side, topY, side, side);
          ctx.strokeRect(dir > 0 ? sx : sx - side, topY, side, side);
        }
      } else if (cv.showRes) {
        ctx.strokeStyle = rgba(cv.col, 0.78);
        ctx.lineWidth = 3;
        ctx.setLineDash([5, 4]);
        for (const [px, py] of pts) {
          ctx.beginPath();
          ctx.moveTo(mx(px), my(py));
          ctx.lineTo(mx(px), my(cv.fn(px)));
          ctx.stroke();
        }
        ctx.setLineDash([]);
      }
      // 拟合曲线
      ctx.strokeStyle = cv.col;
      ctx.lineWidth = cv.width ?? 4;
      if (cv.dash) ctx.setLineDash(cv.dash);
      ctx.beginPath();
      const N = 64;
      const drawN = Math.max(2, Math.round(N * (cv.grow ?? 1)));
      for (let i = 0; i <= drawN; i++) {
        const vx = lerp(xmin, xmax, i / N);
        const vy = cv.fn(vx);
        const sx = mx(vx), sy = my(vy);
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
      ctx.restore();
    }

    // 数据点
    for (const [px, py] of pts) {
      const sx = mx(px), sy = my(py);
      ctx.fillStyle = C.ink;
      ctx.beginPath(); ctx.arc(sx, sy, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = C.paperHi;
      ctx.beginPath(); ctx.arc(sx, sy, 2.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  // Shot 1: 设计矩阵模板 + 英文关键词
  function shotIntro() {
    const a = B.win(T.c1, T.c3 - 0.15); if (a <= 0) return;
    B.qhead('数据拟合统一模板：先抄目标函数，第一列永远全 1！', a, C.peri);
    B.card(DX, DY - 105, 810, 175, a * gin(T.c2), C.i);
    texAt('des_lin', DX, DY - 105, 22, { alpha: a * gin(T.c2), reveal: rv(T.c2, 2.2) });
    [
      'linear（一次直线）→ 2 列 [1, x]',
      'quadratic（二次抛物线）→ 3 列 [1, x, x²]',
      'cubic（三次曲线）→ 4 列 [1, x, x², x³]',
    ].forEach((tx, i) => {
      B.xcard(tx, DX, DY + 58 + i * 74, 780, 58, a * gin(T.c2 + 1.2 + i * 0.6), i === 1 ? OK : C.peri, 22);
    });
  }

  // Shot 2: 2025 Q5 直线拟合（对称横坐标对角阵）
  function shot2025() {
    const a = B.win(T.c3 - 0.1, T.c6 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c4 - 0.2, T.c4 + 0.6));
    B.examCard('2025 期末最新卷 · Q5 · 9 分', '三点对称直线拟合', [
      '数据点：(−1, 0),  (0, 1),  (1, 3)',
      '!求最佳最小二乘直线 f(x) = a + bx。',
    ], a, { dock, ySide: 280 });

    const g1 = a * gin(T.c4);
    if (g1 > 0) {
      B.qhead('2025 Q5 · x = −1, 0, 1 对称和为 0 ⇒ AᵀA 直接对角！', g1, OK);
      const grow = prog(B.t, T.c5, T.c5ans + 1.2);
      drawFitPlot({ x: DX, y: DY - 105, w: 720, h: 265 }, {
        xmin: -1.5, xmax: 1.5, ymin: -0.5, ymax: 3.6,
        pts: [[-1, 0], [0, 1], [1, 3]],
        curves: [{ fn: x => 4 / 3 + 1.5 * x, col: OK, a: gin(T.c5), grow, showRes: grow > 0.7 }],
      }, g1);
      B.card(DX, DY + 135, 810, 130, g1 * gin(T.c4o), OK);
      texAt('q25_sol', DX, DY + 135, 24, { alpha: g1 * gin(T.c4o), reveal: rv(T.c5, 1.8) });
      ctag('残差 r = (1/6, −1/3, 1/6)ᵀ：和为 0，首减尾为 0 ✓', DX, DY + 240, {
        px: 23, a: g1 * gin(T.c5ans + 1.5), color: OK, font: F.serif,
      });
    }
  }

  // Shot 3: 2022A Q5 四点直线拟合
  function shot2022() {
    const a = B.win(T.c6 - 0.1, T.g1 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c7 - 0.2, T.c7 + 0.6));
    B.examCard('2022A 期末 · Q5 · 12 分', '增加第 4 点 (2, 9) 的直线拟合', [
      '数据点：(−1, 0), (0, 1), (1, 3), (2, 9)',
      '!与 2025 卷仅差第 4 点，x 之和 ≠ 0！',
    ], a, { dock, ySide: 280 });

    const g1 = a * gin(T.c7);
    if (g1 > 0) {
      B.qhead('2022A Q5 · Σx = 2 ≠ 0，伴随求逆秒出 y = 1.8 + 2.9x', g1, C.peri);
      const grow = prog(B.t, T.c8, T.c8ans + 1.2);
      drawFitPlot({ x: DX, y: DY - 105, w: 720, h: 265 }, {
        xmin: -1.5, xmax: 2.5, ymin: -1.5, ymax: 10.0,
        pts: [[-1, 0], [0, 1], [1, 3], [2, 9]],
        curves: [
          { fn: x => 4 / 3 + 1.5 * x, col: C.inkMid, a: 0.55, dash: [8, 6], width: 2.5 },
          { fn: x => 1.8 + 2.9 * x, col: C.peri, a: gin(T.c8), grow, showRes: grow > 0.7 },
        ],
      }, g1);
      B.card(DX, DY + 135, 810, 130, g1, C.peri);
      texAt('q22_sol', DX, DY + 135, 24, { alpha: g1, reveal: rv(T.c8, 1.8) });
      ctag('残差 r = (1.1, −0.8, −1.7, 1.4)ᵀ，与两列内积均为 0 ✓', DX, DY + 240, {
        px: 23, a: g1 * gin(T.c8ans + 1.2), color: OK, font: F.serif,
      });
    }
  }

  // Shot 4: 2018B Q6 重磅排雷 — 二次抛物线正解 vs 民间错答直线残差方块对比动画！
  function shot2018B() {
    const a = B.win(T.g1 - 0.1, T.c11 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.d2 - 0.2, T.d2 + 0.6));
    B.examCard('2018B 期末 · Q6 · 10 分 · 纠偏', '审题排雷：quadratic 二次拟合！', [
      '数据点：(0, 0), (−1, 1), (1, 3), (2, 3)',
      '!Find the best QUADRATIC least squares fit!',
      '?民间答案 PDF p.13 错按直线算出 0.9x + 1.3！',
    ], a, { dock, ySide: 280, col: C.free });

    const gPlot = a * gin(T.d2 - 0.05);
    if (gPlot > 0) {
      const isQuad = B.t >= T.c10;
      B.qhead(
        isQuad ? '2018B Q6 · 正解抛物线 vs 民间错答直线：残差平方和 2.45 < 2.70！'
          : '2018B Q6 · 现场抓包：民间答案 PDF 漏看 quadratic 错算直线！',
        gPlot, isQuad ? OK : C.free,
      );

      // 实时散点 + 残差正方形对比画布
      const linA = gin(T.d2l);
      const quadA = gin(T.c10);
      const quadGrow = prog(B.t, T.c10, T.c10ss);
      drawFitPlot({ x: DX, y: DY - 110, w: 740, h: 270 }, {
        xmin: -1.6, xmax: 2.7, ymin: -1.2, ymax: 4.5,
        pts: [[0, 0], [-1, 1], [1, 3], [2, 3]],
        curves: [
          {
            fn: x => 1.3 + 0.9 * x, col: C.free, a: linA * (quadA > 0 ? 0.55 : 1),
            dash: [10, 7], width: 3.5, showSquares: true, sqDir: -1,
          },
          {
            fn: x => 21 / 20 + (13 / 20) * x + 0.25 * x * x, col: OK, a: quadA,
            grow: quadGrow, width: 4.5, showSquares: quadGrow > 0.65, sqDir: 1,
          },
        ],
      }, gPlot);

      // 曲线图例标签
      ctag('红虚线 & 左红方块：错答直线 (SS = 2.70)', DX - 185, DY - 222, { px: 19, a: gPlot * linA, color: C.free, font: F.serif });
      ctag('绿实线 & 右绿方块：正解抛物线 (SS = 2.45)', DX + 190, DY - 222, { px: 19, a: gPlot * quadA, color: OK, font: F.serif });

      // 下方卡片按时间平滑切换：错答红卡 -> 正规方程三阶卡 -> 正解绿卡
      const gBad = gPlot * B.win(T.d2l, T.c9 - 0.1);
      if (gBad > 0) {
        B.card(DX, DY + 130, 810, 118, gBad, C.free);
        texAt('q18_bad', DX, DY + 130, 26, { alpha: gBad });
        B.stamp(DX + 295, DY + 130, false, gin(T.g2ss, 0.35), gBad * gin(T.g2), '✗ 漏看二次');
        B.xcard('英文必盯关键词：linear (2 列) · quadratic (3 列) · cubic (4 列)', DX, DY + 238, 790, 68, gBad * gin(T.g2), C.gpt, 22);
      }

      const gMat = gPlot * B.win(T.c9 - 0.1, T.c10 - 0.1);
      if (gMat > 0) {
        B.card(DX, DY + 140, 810, 165, gMat, C.i);
        texAt('q18_mat', DX, DY + 140, 23, { alpha: gMat, reveal: rv(T.c9m, 2.0) });
      }

      const gGood = gPlot * gin(T.c10 - 0.1);
      if (gGood > 0) {
        B.card(DX, DY + 135, 810, 125, gGood, OK);
        texAt('q18_good', DX, DY + 135, 24, { alpha: gGood, reveal: rv(T.c10, 1.8) });
        B.stamp(DX + 300, DY + 245, true, gin(T.c10ss, 0.35), gGood * gin(T.c10ss), '✓ 正解');
        B.xcard('残差 r = (7/20)(−3, 1, 3, −1)ᵀ 与 [1, x, x²] 三列全部正交！', DX - 75, DY + 245, 620, 68, gGood * gin(T.c10ss), OK, 21);
      }
    }
  }

  // Shot 5: 套路卡收尾
  function shotOutro() {
    const a = B.win(T.c11 - 0.1, 1e9); if (a <= 0) return;
    B.qhead('3.2 直线与二次曲线拟合 · 考场套路卡', a, OK);
    [
      '① 第一步盯死题干：linear 写 2 列 [1, x] · quadratic 写 3 列 [1, x, x²]',
      '② 设计矩阵第一列永远全 1 对应常数项 c₀，切勿漏列或把 x, y 列反',
      '③ 横坐标对称相加为 0 时（如 −1, 0, 1），AᵀA 秒变对角阵直接口算',
      '④ 算完必查 Aᵀr = 0，切勿盲信民间手抄答案！',
    ].forEach((tx, i) => {
      B.xcard(tx, DX, DY - 185 + i * 95, 800, 74, a * gin(T.c11 + i * 0.5), i === 0 ? C.free : OK, 22);
    });
    ctag('下一段 3.3：QR 法与标准正交列秒杀技巧 →', DX, DY + 235, { px: 28, a: a * gin(T.d3), color: C.ds, font: F.serif });
  }

  function draw(t) {
    B.frame(t, () => { shotIntro(); shot2025(); shot2022(); shot2018B(); shotOutro(); });
  }
  return { TL, draw };
}
