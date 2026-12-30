// 课后建议习题补完篇 s4：第 6 章（下）二次型作图、正定分解与全套收官（100% 纯 Canvas 2D 构成主义矢量渲染，0 WebGL，0 外部版权图）。
import { base, C, F, lerp, prog, smoother, rgba, arrow, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_point', 'claude_explain',
    'gpt_point', 'gpt_explain',
    'ds_confused', 'ds_proud',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '课后建议习题补完篇 · 第 6 章（下）',
    title: 's4 二次型旋转作图与正定分解',
    hi: 2,
    en: 'LEON 9E HW · 6.6 CONICS & 6.7 SPD',
    titleEnd: () => B.L('C03').s,
    titlePx: 54,
    lead: 1.8,
    pre: { C03: 0.25, C06: 0.25, C08: 0.25, C11: 0.25, D02: 0.25 },
    post: { C02: 0.2, C05: 0.2, G02: 0.2, C10: 0.2, C12: 0.2 },
    tail: 0.8,
    dir: {
      C: { x: 250, y: 1095, h: 470, in: [0.8, 1.5] },
      D: { x: 1738, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
      G: { x: 1716, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
    },
  });
  const { L, cue, TL, ctx, gin, rv, texAt, ctag, MJ } = B;
  const s = id => L(id).s;

  const T = {
    c1: s('C01'), c2: s('C02'), c2z: cue('C02', '交叉项消失'),
    c3: s('C03'), c3ev: cue('C03', '二分之三和二分之一'),
    c4: s('C04'), c4q: cue('C04', '拼成正交矩阵Q'),
    d1: s('D01'),
    g1: s('G01'), g1neg: cue('G01', '行列式等于负一'), g1pos: cue('G01', '逆时针旋转四十五度'),
    c5: s('C05'), c5std: cue('C05', '四分之x撇平方加十二分之y撇平方等于一'), c5v: cue('C05', '标出四个顶点'),
    c6: s('C06'), c6hyp: cue('C06', '立刻判断曲线是双曲线'),
    c7: s('C07'), c7ang: cue('C07', '逆时针旋转约七十一点六度'), c7std: cue('C07', '四分之x撇平方减六分之y撇平方等于一'), c7as: cue('C07', '先画渐近线'),
    g2: s('G02'),
    c8: s('C08'),
    c9: s('C09'), c9p2: cue('C09', '主元变成二分之三'), c9p3: cue('C09', '主元变成三分之四'), c9p4: cue('C09', '主元变成四分之五'),
    c10: s('C10'), c10m: cue('C10', '顺序主子式恰好是二、三、四、五'),
    c11: s('C11'), c11u: cue('C11', '主对角元依次为九、三、二'),
    c12: s('C12'), c12lt: cue('C12', '等于L的转置'), c12ch: cue('C12', '乔列斯基因子'),
    d2: s('D02'), c13: s('C13'),
  };

  TL.sfx('swoosh_in', 0.3, 0.4);
  TL.sfx('ding', T.c2z, 0.26);
  TL.sfx('swoosh_in', T.c3, 0.3);
  TL.sfx('ding', T.c3ev, 0.26);
  TL.sfx('pluck', T.d1, 0.25);
  TL.sfx('buzz', T.g1neg, 0.26);
  TL.sfx('ding_hi', T.g1pos, 0.3);
  TL.sfx('sparkle', T.c5v, 0.3);
  TL.sfx('swoosh_in', T.c6, 0.3);
  TL.sfx('ding', T.c6hyp, 0.28);
  TL.sfx('pop', T.c7ang, 0.26);
  TL.sfx('sparkle', T.c7as, 0.3);
  TL.sfx('bell_soft', T.g2, 0.26);
  TL.sfx('swoosh_in', T.c8, 0.3);
  TL.sfx('pop', T.c9p2, 0.24);
  TL.sfx('pop', T.c9p3, 0.24);
  TL.sfx('pop', T.c9p4, 0.24);
  TL.sfx('ding_hi', T.c10m, 0.3);
  TL.sfx('swoosh_in', T.c11, 0.3);
  TL.sfx('ding', T.c12lt, 0.28);
  TL.sfx('sparkle', T.c12ch, 0.32);
  TL.sfx('shimmer', T.d2, 0.3);

  const minors67 = MJ.posdef[0].minors;
  const minors67d = MJ.posdef[1].minors;

  // 纯 Canvas 2D 绘制旋转椭圆（6.6 Q3(a): x'^2/4 + y'^2/12 = 1，逆时针转 45°）
  function drawConicEllipse(cx, cy, rotP, showVerts, a) {
    if (a <= 0) return;
    const u = 38; // 1 数学单位 = 38 px
    const theta = Math.PI / 4; // +45 deg counterclockwise (in math coords, y upward)
    const ang = theta * smoother(rotP);
    const toScr = (x, y) => [cx + x * u, cy - y * u];

    ctx.save();
    ctx.globalAlpha = a;
    // 原始 x, y 坐标轴
    ctx.strokeStyle = rgba(C.inkMid, 0.45);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 195, cy); ctx.lineTo(cx + 195, cy);
    ctx.moveTo(cx, cy - 175); ctx.lineTo(cx, cy + 175);
    ctx.stroke();
    ctag('x', cx + 185, cy + 20, { px: 19, a: a * 0.75, color: C.inkMid });
    ctag('y', cx + 16, cy - 165, { px: 19, a: a * 0.75, color: C.inkMid });

    // 旋转后的新轴 x' (cos a, sin a), y' (-sin a, cos a)
    const ca = Math.cos(ang), sa = Math.sin(ang);
    arrow(ctx, toScr(-3.8 * ca, -3.8 * sa), toScr(4.1 * ca, 4.1 * sa), { color: OK, width: 3.5, head: 13, alpha: a });
    arrow(ctx, toScr(4.1 * sa, -4.1 * ca), toScr(-4.3 * sa, 4.3 * ca), { color: C.i, width: 3.5, head: 13, alpha: a });
    if (rotP > 0.2) {
      const lx = toScr(4.35 * ca, 4.35 * sa), ly = toScr(-4.55 * sa, 4.55 * ca);
      ctag("x'", lx[0], lx[1], { px: 21, a, color: OK, font: F.serif });
      ctag("y'", ly[0], ly[1], { px: 21, a, color: C.i, font: F.serif });
      // 45° 旋转角弧
      ctx.strokeStyle = C.peri; ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, 48, -ang, 0);
      ctx.stroke();
      ctag('45°', cx + 64, cy - 22, { px: 19, a, color: C.peri, font: F.serif });
    }

    // 绘制椭圆：x' = 2 cos t, y' = 2*sqrt(3) sin t，旋回原坐标 (x, y) = Q(ang) (x', y')
    const rx = 2, ry = 2 * Math.sqrt(3);
    ctx.beginPath();
    for (let k = 0; k <= 96; k++) {
      const phi = (k / 96) * Math.PI * 2;
      const xp = rx * Math.cos(phi), yp = ry * Math.sin(phi);
      const x = ca * xp - sa * yp, y = sa * xp + ca * yp;
      const [sx, sy] = toScr(x, y);
      if (k === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    ctx.closePath();
    ctx.fillStyle = rgba(C.peri, 0.14);
    ctx.fill();
    ctx.strokeStyle = C.peri;
    ctx.lineWidth = 4;
    ctx.stroke();

    if (showVerts > 0) {
      const va = a * showVerts;
      [[rx, 0, OK, 'a=2'], [-rx, 0, OK, null], [0, ry, C.i, 'b=2√3'], [0, -ry, C.i, null]].forEach(([xp, yp, col, lbl]) => {
        const [sx, sy] = toScr(ca * xp - sa * yp, sa * xp + ca * yp);
        B.dot(sx, sy, 6.5, col, va);
        if (lbl) ctag(lbl, sx + (xp ? 34 : -48), sy + (xp ? 22 : -14), { px: 19, a: va, color: col, font: F.serif });
      });
    }
    ctx.restore();
  }

  // 纯 Canvas 2D 绘制旋转双曲线（6.6 Q3(c): x'^2/4 - y'^2/6 = 1，逆时针转 arctan 3 ≈ 71.57°）
  function drawConicHyperbola(cx, cy, rotP, showAsym, a) {
    if (a <= 0) return;
    const u = 35;
    const theta = Math.atan(3);
    const ang = theta * smoother(rotP);
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const toScr = (x, y) => [cx + x * u, cy - y * u];

    ctx.save();
    ctx.globalAlpha = a;
    // 裁剪框，防止双曲线分支越界
    ctx.beginPath();
    ctx.rect(cx - 210, cy - 175, 420, 350);
    ctx.clip();

    // 原坐标轴
    ctx.strokeStyle = rgba(C.inkMid, 0.45);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 205, cy); ctx.lineTo(cx + 205, cy);
    ctx.moveTo(cx, cy - 170); ctx.lineTo(cx, cy + 170);
    ctx.stroke();

    // 新轴 x', y'
    arrow(ctx, toScr(-4.5 * ca, -4.5 * sa), toScr(4.5 * ca, 4.5 * sa), { color: OK, width: 3.2, head: 12, alpha: a });
    arrow(ctx, toScr(4.2 * sa, -4.2 * ca), toScr(-4.2 * sa, 4.2 * ca), { color: C.i, width: 3.2, head: 12, alpha: a });

    // 渐近线 y' = ±(sqrt(6)/2) x'
    const m = Math.sqrt(6) / 2;
    if (showAsym > 0) {
      ctx.save();
      ctx.globalAlpha = a * showAsym * 0.78;
      ctx.strokeStyle = C.free;
      ctx.lineWidth = 2.4;
      ctx.setLineDash([8, 6]);
      for (const sgn of [1, -1]) {
        const p1 = toScr(ca * (-5) - sa * (sgn * m * -5), sa * (-5) + ca * (sgn * m * -5));
        const p2 = toScr(ca * 5 - sa * (sgn * m * 5), sa * 5 + ca * (sgn * m * 5));
        ctx.beginPath(); ctx.moveTo(...p1); ctx.lineTo(...p2); ctx.stroke();
      }
      ctx.restore();
    }

    // 两支双曲线 x' = ±2 cosh s, y' = sqrt(6) sinh s
    const aSemi = 2, bSemi = Math.sqrt(6);
    ctx.strokeStyle = C.peri;
    ctx.lineWidth = 4;
    for (const sgn of [1, -1]) {
      ctx.beginPath();
      for (let k = 0; k <= 64; k++) {
        const sv = -1.45 + (k / 64) * 2.9;
        const xp = sgn * aSemi * Math.cosh(sv), yp = bSemi * Math.sinh(sv);
        const [sx, sy] = toScr(ca * xp - sa * yp, sa * xp + ca * yp);
        if (k === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
      const [vx, vy] = toScr(ca * (sgn * aSemi), sa * (sgn * aSemi));
      B.dot(vx, vy, 6.5, OK, a);
    }

    // 旋转角弧
    if (rotP > 0.2) {
      ctx.strokeStyle = C.i; ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, 42, -ang, 0);
      ctx.stroke();
    }
    ctx.restore();

    if (rotP > 0.2) {
      ctag('θ = arctan 3 ≈ 71.6°', cx + 115, cy - 148, { px: 19, a, color: C.i, font: F.serif });
      ctag("实轴 x' ∥ (1,3)ᵀ", cx - 125, cy + 150, { px: 19, a, color: OK, font: F.serif });
    }
  }

  // Shot 1: 开场 + 二次曲线旋转统一公式
  function shotIntro() {
    const a = B.win(T.c1, T.c3 - 0.15); if (a <= 0) return;
    B.qhead('第 6 章（下）收官：6.6 圆锥曲线旋转作图 + 6.7 三对角正定与 LDLᵀ', a, C.peri);
    const rp = prog(B.t, T.c2, T.c2z + 1.5);
    drawConicEllipse(DX, DY - 40, rp, 0, a * gin(T.c1 + 0.3));
    const gf = a * gin(T.c2);
    if (gf > 0) {
      B.card(DX, DY + 190, 820, 96, gf, OK);
      texAt('qf_gen', DX, DY + 190, 24, { alpha: gf, reveal: rv(T.c2, 2.0) });
    }
  }

  // Shot 2: 6.6 Q3(a) 椭圆旋转标准形与 det Q = +1 辨析
  function shot66a() {
    const a = B.win(T.c3 - 0.1, T.c6 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c4 - 0.2, T.c4 + 0.6));
    B.examCard('6.6 Q3(a)', '圆锥曲线旋转化标准形与作图（椭圆）', [
      'x² + xy + y² − 6 = 0',
      '!求旋转变换 Q（det Q = +1）、标准形并作图',
    ], a, { dock, ySide: 270 });

    // C03–G01: 对称阵、特征值与 det Q = -1 vs +1 对比
    const gPre = a * B.win(T.c3 + 0.3, T.c5 - 0.1);
    if (gPre > 0) {
      B.qhead('6.6 Q3(a) · 写对称阵 → 求单位特征向量 → 核验 det Q = +1', gPre, C.peri);
      B.card(DX, DY - 205, 810, 128, gPre, C.i);
      texAt('q66a_mat', DX, DY - 205, 25, { alpha: gPre, reveal: rv(T.c3ev, 1.5) });

      const gq = gPre * gin(T.c4);
      if (gq > 0) {
        B.card(DX, DY - 25, 810, 130, gq, OK);
        texAt('q66a_q', DX, DY - 25, 25, { alpha: gq, reveal: rv(T.c4q, 1.5) });
      }

      const gDet = gPre * gin(T.g1);
      if (gDet > 0) {
        B.card(DX - 205, DY + 145, 385, 135, gDet * gin(T.g1neg), C.free);
        ctag('若取 q₂ = (1, −1)ᵀ/√2', DX - 205, DY + 115, { px: 21, a: gDet * gin(T.g1neg), color: C.free, font: F.serif });
        ctag('det Q = −1（带镜像反射）', DX - 205, DY + 162, { px: 21, a: gDet * gin(T.g1neg), color: C.ink });
        B.card(DX + 205, DY + 145, 385, 135, gDet * gin(T.g1pos), OK);
        ctag('取 q₂ = (−1, 1)ᵀ/√2', DX + 205, DY + 115, { px: 21, a: gDet * gin(T.g1pos), color: OK, font: F.serif });
        ctag('det Q = +1（纯逆时针 45°）', DX + 205, DY + 162, { px: 21, a: gDet * gin(T.g1pos), color: C.ink });
      }
    }

    // C05: 标准形与旋转椭圆作图
    const gPlot = a * gin(T.c5 - 0.1);
    if (gPlot > 0) {
      B.qhead('6.6 Q3(a) · 椭圆标准形 x′²/4 + y′²/12 = 1（45° 旋转作图）', gPlot, OK);
      B.card(DX, DY - 245, 780, 94, gPlot, OK);
      texAt('q66a_std', DX, DY - 245, 27, { alpha: gPlot, reveal: rv(T.c5std, 1.5) });
      const rp = prog(B.t, T.c5, T.c5 + 1.8);
      drawConicEllipse(DX, DY + 35, rp, gin(T.c5v), gPlot);
    }
  }

  // Shot 3: 6.6 Q3(c) 双曲线旋转标准形与作图 + 10e 对照
  function shot66c() {
    const a = B.win(T.c6 - 0.1, T.c8 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c7 - 0.2, T.c7 + 0.6));
    B.examCard('6.6 Q3(c)', '圆锥曲线旋转化标准形与作图（双曲线）', [
      '−3x² + 6xy + 5y² − 24 = 0',
      '!交叉项 6 ÷ 2 = 3 ⇒ 特征值 6, −4（双曲线）',
    ], a, { dock, ySide: 270, col: C.peri });

    const g1 = a * B.win(T.c6 + 0.3, T.c7 - 0.1);
    if (g1 > 0) {
      B.qhead('6.6 Q3(c) · 特征值一正一负（6 与 −4）直接判定双曲线', g1, C.peri);
      B.card(DX, DY - 75, 820, 165, g1, C.peri);
      texAt('q66c_mat', DX, DY - 75, 24, { alpha: g1, reveal: rv(T.c6, 1.8) });
      B.xcard('λ₁ = 6 > 0，λ₂ = −4 < 0 ⇒ 旋转后为标准双曲线', DX, DY + 95, 760, 74, g1 * gin(T.c6hyp), OK, 24);
    }

    const g2 = a * gin(T.c7 - 0.1);
    if (g2 > 0) {
      B.qhead('6.6 Q3(c) · 逆时针旋转 arctan 3 ≈ 71.6°，先画渐近线再描两支', g2, OK);
      B.card(DX - 190, DY - 215, 450, 118, g2, C.i);
      texAt('q66c_q', DX - 190, DY - 215, 16, { alpha: g2, reveal: rv(T.c7, 1.6) });
      B.card(DX + 230, DY - 215, 360, 118, g2 * gin(T.c7std), OK);
      texAt('q66c_std', DX + 230, DY - 215, 19, { alpha: g2 * gin(T.c7std), reveal: rv(T.c7std, 1.5) });

      const rp = prog(B.t, T.c7ang, T.c7ang + 1.8);
      drawConicHyperbola(DX, DY + 38, rp, gin(T.c7as), g2);

      const g10 = g2 * gin(T.g2);
      if (g10 > 0) {
        B.xcard('版本对照：Leon 10e 第 3(c) 题换为 6x² − 4xy + 3y² − 28 = 0（特征值 7, 2，椭圆）', DX, DY + 232, 825, 62, g10, C.gpt, 19);
      }
    }
  }

  // Shot 4: 6.7 Q3 四阶三对角矩阵 LU 分解与正定判定
  function shot67q3() {
    const a = B.win(T.c8 - 0.1, T.c11 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c9 - 0.2, T.c9 + 0.6));
    B.examCard('6.7 Q3', '4 阶对称三对角矩阵 LU 分解与正定判定', [
      'A 主对角全 2，紧邻上下副对角全 −1，其余全 0',
      '!(a) 求 LU 分解；(b) 说明 A 为何必然正定',
    ], a, { dock, ySide: 270 });

    const g1 = a * gin(T.c9);
    if (g1 > 0) {
      B.qhead('6.7 Q3 · 无行交换消元，主元规律递推 2 → 3/2 → 4/3 → 5/4', g1, C.peri);
      B.card(DX, DY - 135, 830, 225, g1, C.i);
      texAt('q67_lu', DX, DY - 135, 20, { alpha: g1, reveal: rv(T.c9, 2.8) });

      // 四主元与四阶顺序主子式条
      const pivs = [['u₁₁ = 2', T.c9], ['u₂₂ = 3/2', T.c9p2], ['u₃₃ = 4/3', T.c9p3], ['u₄₄ = 5/4', T.c9p4]];
      pivs.forEach(([txt, t0], i) => {
        const gp = g1 * gin(t0);
        const xx = DX - 300 + i * 200;
        B.card(xx, DY + 55, 178, 72, gp, OK);
        ctag(txt, xx, DY + 55, { px: 23, a: gp, color: OK, font: F.serif });
      });

      const gPd = g1 * gin(T.c10);
      if (gPd > 0) {
        B.card(DX, DY + 175, 800, 96, gPd, OK);
        texAt('q67_minors', DX, DY + 175, 24, { alpha: gPd, reveal: rv(T.c10m, 1.5) });
        ctag(`定理 6.7.1：对称 + 无行交换 + 4 主元全正（Δ = ${minors67.join(', ')} > 0）⇒ 正定`, DX, DY + 245, {
          px: 20, a: gPd * gin(T.c10m), color: C.i,
        });
      }
    }
  }

  // Shot 5: 6.7 Q4(d) LDLᵀ 与 Cholesky 因子
  function shot67q4d() {
    const a = B.win(T.c11 - 0.1, T.d2 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c11u - 0.2, T.c11u + 0.6));
    B.examCard('6.7 Q4(d)', '3 阶对称正定矩阵 LDLᵀ 与 Cholesky 分解', [
      'A = [[9, 3, −6], [3, 4, 1], [−6, 1, 9]]',
      '!分解为 A = LDLᵀ，并写出 Cholesky 因子 L₁ = LD^(1/2)',
    ], a, { dock, ySide: 270, col: OK });

    const g1 = a * gin(T.c11u);
    if (g1 > 0) {
      B.qhead('6.7 Q4(d) · 提取 U 主元得 D，对称性自动核验 U = DLᵀ', g1, OK);
      B.card(DX, DY - 115, 830, 195, g1, OK);
      texAt('q67_ldl', DX, DY - 115, 21, { alpha: g1, reveal: rv(T.c11u, 2.2) });

      const gCh = g1 * gin(T.c12ch);
      if (gCh > 0) {
        B.card(DX, DY + 100, 810, 165, gCh, C.peri);
        texAt('q67_chol', DX, DY + 100, 23, { alpha: gCh, reveal: rv(T.c12ch, 1.6) });
        ctag(`顺序主子式 Δ = ${minors67d.join(', ')} > 0，Cholesky 分解 A = L₁L₁ᵀ 呼应 s1 帕斯卡矩阵`, DX, DY + 220, {
          px: 20, a: gCh, color: C.i,
        });
      }
    }
  }

  // Shot 6: 全套 25 组建议习题 4 段收官总图
  function shotOutro() {
    const a = B.win(T.d2 - 0.1, 1e9); if (a <= 0) return;
    B.qhead('Leon 9e 全套 25 组建议习题补完篇 · 四段收官总览', a, C.peri);
    [
      ['s1 · 第 1–2 章', '右乘列变换 · 多零行列式与辨析 · 伴随反求原阵 · 帕斯卡 LU', C.peri],
      ['s2 · 第 3–5 章', '双右端判张成 · 反求基 W=VS · 异维两基 · 四子空间 · 施密特', C.i],
      ['s3 · 第 6 章上', '相异根与亏损阵 · 6.3 对角化、A⁶、A⁻¹ · 可对角化与可逆辨析', OK],
      ['s4 · 第 6 章下', '6.6 旋转作图（det Q = +1）· 6.7 三对角正定 · LDLᵀ 与 Cholesky', C.k],
    ].forEach(([h, d, col], i) => {
      const yy = DY - 185 + i * 98;
      const ga = a * gin(T.d2 + i * 0.45);
      B.card(DX, yy, 825, 78, ga, col);
      ctag(h, DX - 275, yy, { px: 23, a: ga, color: col, font: F.serif });
      ctag(d, DX + 95, yy, { px: 20, a: ga, color: C.ink });
    });
    ctag('完整分步推导、SymPy 核验与 25 集精确时间戳均见配套精解手册', DX, DY + 235, {
      px: 23, a: a * gin(T.c13), color: OK, font: F.serif,
    });
  }

  function draw(t) {
    B.frame(t, () => { shotIntro(); shot66a(); shot66c(); shot67q3(); shot67q4d(); shotOutro(); });
  }
  return { TL, draw };
}
