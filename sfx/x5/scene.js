// 特别篇 · 期末速成 x5：实对称正交对角化、二次型、正定 + 同济核心演练位（拉格朗日配方法、合同矩阵、规范形与惯性定理）。
// 100% 纯 Canvas 2D 矢量渲染，零版权扫描图依赖。
import {
  base, C, F, lerp, prog, smooth, smoother, outCubic, outBack,
  rgba, Plane, arrow, LX, DX, DY, OK, I2,
} from '../common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_explain', 'claude_point',
    'ds_confused', 'ds_ask', 'ds_happy', 'ds_shock', 'ds_proud',
    'gpt_point', 'gpt_cross', 'gpt_explain',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '特别篇 · 期末速成 x5',
    title: '实对称、二次型与正定',
    hi: 3,
    en: 'SYMMETRIC · QUADRATIC · CONGRUENCE',
    titleEnd: () => B.L('C03').s,
    titlePx: 74,
    lead: 1.8,
    pre: { C03: 0.25, C06: 0.25, C10: 0.25, G03: 0.2, G04: 0.25, D05: 0.2, C18: 0.25 },
    post: { C02: 0.25, G01: 0.25, C09: 0.25, C12: 0.25, G03: 0.25, C16: 0.25, G05: 0.25, C19: 0.25 },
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
    c1: s('C01'), d1: s('D01'), c2: s('C02'), c2rot: cue('C02', '刚性旋转'),
    c3: s('C03'), c4: s('C04'), c4e: cue('C04', '特征值四和二'),
    c5: s('C05'), d2: s('D02'), g1: s('G01'), g1gs: cue('G01', '施密特'),
    c6: s('C06'), d3: s('D03'), g2: s('G02'), g2div: cue('G02', '除以二'),
    c7: s('C07'), c7ok: cue('C07', '完全稳妥'),
    c8: s('C08'), c9: s('C09'), c9no: cue('C09', '不是正定'),
    c10: s('C10'), c11: s('C11'), c12: s('C12'), c12ans: cue('C12', '最终答案'),
    g3: s('G03'),
    g4: s('G04'), c13: s('C13'), c13b: cue('C13', '再对x三配一次'),
    c14: s('C14'), d4: s('D04'), c15: s('C15'), c15s: cue('C15', '劈成'),
    c16: s('C16'),
    d5: s('D05'), c17: s('C17'), c17n: cue('C17', '规范形'),
    g5: s('G05'), g5c: cue('G05', '所以它们合同'),
    c18: s('C18'), c19: s('C19'), d6: s('D06'),
  };

  TL.sfx('swoosh_in', 0.3, 0.4);
  TL.sfx('pluck', T.d1, 0.25);
  TL.sfx('pop', T.c2rot, 0.28);
  TL.sfx('swoosh_in', T.c3, 0.32);
  TL.sfx('ding', T.c4e, 0.28);
  TL.sfx('ding_hi', T.c5 + 2.5, 0.3);
  TL.sfx('pluck', T.d2, 0.25);
  TL.sfx('bell_soft', T.g1gs, 0.28);
  TL.sfx('swoosh_in', T.c6, 0.32);
  TL.sfx('buzz', T.g2, 0.28);
  TL.sfx('ding', T.c7ok, 0.28);
  TL.sfx('ding_hi', T.c8 + 2.5, 0.3);
  TL.sfx('slam', T.c9no, 0.34);
  TL.sfx('swoosh_in', T.c10, 0.32);
  TL.sfx('ding_hi', T.c12ans, 0.34);
  TL.sfx('swoosh_soft', T.g3, 0.28);
  TL.sfx('sting', T.g4, 0.3);
  TL.sfx('pop', T.c13, 0.26);
  TL.sfx('pop', T.c13b, 0.26);
  TL.sfx('ding', T.c14 + 2.0, 0.28);
  TL.sfx('pluck', T.d4, 0.25);
  TL.sfx('warp', T.c15s, 0.3);
  TL.sfx('ding_hi', T.c16 + 2.5, 0.3);
  TL.sfx('sting', T.d5, 0.28);
  TL.sfx('pop', T.c17n, 0.28);
  TL.sfx('sparkle', T.g5c, 0.34);
  TL.sfx('shimmer', T.c18, 0.3);
  TL.sfx('shimmer', T.c19, 0.3);
  TL.sfx('ding_hi', T.d6, 0.3);

  // 辅助：绘制椭圆主轴刚性旋转（纯 Canvas 2D）
  function drawRotatedEllipse(cx, cy, rx, ry, ang, a, col = C.peri) {
    if (a <= 0) return;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.translate(cx, cy);
    // 静止标准坐标轴
    ctx.strokeStyle = rgba(C.inkMid, 0.45);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-220, 0); ctx.lineTo(220, 0);
    ctx.moveTo(0, -180); ctx.lineTo(0, 180);
    ctx.stroke();
    // 旋转椭圆与主轴
    ctx.rotate(ang);
    ctx.fillStyle = rgba(col, 0.14);
    ctx.strokeStyle = col;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    // 内层等高线
    ctx.strokeStyle = rgba(col, 0.45);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx * 0.62, ry * 0.62, 0, 0, Math.PI * 2);
    ctx.stroke();
    // 主轴向量 u1, u2
    arrow(ctx, [0, 0], [rx * 1.15, 0], { color: OK, width: 5, head: 16, alpha: a });
    arrow(ctx, [0, 0], [0, -ry * 1.25], { color: C.i, width: 5, head: 16, alpha: a });
    ctx.restore();
  }

  // ── Shot 1: 开场椭圆主轴刚性旋转 ──
  function shotIntro() {
    const a = B.win(T.c1, T.c3 - 0.15); if (a <= 0) return;
    const rotP = smoother(prog(B.t, T.c2rot, T.c2rot + 2.4));
    const ang = lerp(-Math.PI / 4, 0, rotP);
    drawRotatedEllipse(DX, DY + 20, 195, 108, ang, a * gin(T.c1 + 0.4), C.peri);
    ctag(rotP > 0.7 ? '已对齐正交主轴：无交叉项！' : '斜椭圆：含交叉项 2aᵢⱼ xᵢxⱼ', DX, DY - 210, {
      px: 30, a: a * gin(T.c2), color: rotP > 0.7 ? OK : C.peri, font: F.serif,
    });
    B.card(DX, DY + 250, 440, 82, a * gin(T.c2 + 0.2), OK);
    texAt('qtaq', DX, DY + 250, 40, { alpha: a * gin(T.c2 + 0.2) });
  }

  // ── Shot 2: 2025 Q3(2) 四阶分块对称正交对角化 ──
  function shot2025() {
    const a = B.win(T.c3 - 0.1, T.c6 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c4 - 0.2, T.c4 + 0.7));
    B.examCard('2025 期末 · Q3(2) · 17 分', '实对称正交对角化与二次型', [
      '设 A = diag(I₂, [[3, 1], [1, 3]])，',
      '!求正交矩阵 Q，使 x = Qu 将 xᵀAx 化为对角形 uᵀDu。',
      '?套路：分块对角阵按块各自对角化！',
    ], a, { dock, ySide: 290 });

    const g1 = a * gin(T.c4 + 0.2);
    if (g1 > 0) {
      B.qhead('2025 Q3(2) · 分块对角化 + 45° 主轴旋转', g1, C.peri);
      B.card(DX - 195, DY - 150, 380, 210, g1, C.i);
      texAt('a25', DX - 195, DY - 150, 25, { alpha: g1 });
      // 右侧小椭圆演示右下 2×2 块 [[3,1],[1,3]] 45° 摆正
      const rp = smoother(prog(B.t, T.c4e, T.c5 + 1.8));
      drawRotatedEllipse(DX + 215, DY - 150, 128, 78, lerp(-Math.PI / 4, 0, rp), g1, OK);
      ctag('右下块：λ = 4, 2', DX + 215, DY - 275, { px: 24, a: g1 * gin(T.c4e), color: OK, font: F.serif });

      const g2 = a * gin(T.c5);
      if (g2 > 0) {
        B.card(DX, DY + 95, 810, 168, g2, OK);
        texAt('q25', DX, DY + 95, 24, { alpha: g2, reveal: rv(T.c5, 2.2) });
        B.answer('u25', DX, DY + 250, 31, g2 * gin(T.c5 + 2.5), { col: OK });
      }
      const g3 = a * gin(T.g1);
      if (g3 > 0) {
        B.recipe('重特征值铁律', '一般实对称阵二重根内部必须先施密特正交化再单位化！', 510, g3, C.gpt, { px: 22, w: 560 });
      }
    }
  }

  // ── Shot 3: 2019B Q7 三阶实对称正交对角化 + 判正定 ──
  function shot2019() {
    const a = B.win(T.c6 - 0.1, T.c10 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.d3 - 0.2, T.d3 + 0.6));
    B.examCard('2019–20 期末 B · Q7 · 20 分', '写对称阵 · 正交对角化 · 判正定', [
      'f = x₁² + x₂² − x₃² + 2x₁x₂ + 2x₁x₃ − 2x₂x₃',
      '!(1) 写对称阵 A；(2) 求正交阵 Q；(3) 是否正定？',
    ], a, { dock, ySide: 280 });

    // D03 → G02 交叉项除以 2 打假
    const gTrap = a * B.win(T.d3, T.c7 - 0.1);
    if (gTrap > 0) {
      B.qhead('排雷：交叉项系数必须 ÷ 2 对称分摊！', gTrap, C.free);
      B.card(DX, DY - 255, 780, 74, gTrap, C.i);
      texAt('f19', DX, DY - 255, 28, { alpha: gTrap });
      B.card(DX - 210, DY - 40, 320, 210, gTrap, C.free);
      B.mat(DX - 210, DY - 40, [[1, 2, 2], [2, 1, -2], [2, -2, -1]], { px: 34, a: gTrap });
      B.cross(DX - 210, DY - 40, prog(B.t, T.g2, T.g2 + 0.4), gTrap, 62);
      ctag('错：直接填 2', DX - 210, DY + 100, { px: 26, a: gTrap, color: C.free, font: F.serif });

      const gFix = gTrap * gin(T.g2div);
      if (gFix > 0) {
        arrow(ctx, [DX - 30, DY - 40], [DX + 45, DY - 40], { color: OK, width: 6, head: 18, alpha: gFix });
        B.card(DX + 215, DY - 40, 320, 210, gFix, OK);
        texAt('a19', DX + 215, DY - 40, 30, { alpha: gFix });
        ctag('对：2aᵢⱼ ÷ 2', DX + 215, DY + 100, { px: 26, a: gFix, color: OK, font: F.serif });
      }
    }

    // C07–C09 特征值双验 + 正交阵 Q + 不正定印章
    const gSol = a * gin(T.c7 - 0.1);
    if (gSol > 0) {
      B.qhead('2019B Q7 · 迹/行列式双验 → 正交阵 Q → 否决正定', gSol, C.peri);
      B.card(DX, DY - 265, 760, 82, gSol, C.peri);
      texAt('char19', DX, DY - 265, 29, { alpha: gSol, reveal: rv(T.c7, 1.6) });
      ctag('双验：2+1−2 = 1 = tr A  ·  2×1×(−2) = −4 = det A ✓', DX, DY - 180, {
        px: 24, a: gSol * gin(T.c7ok), color: OK, font: F.serif,
      });

      const gq = gSol * gin(T.c8);
      if (gq > 0) {
        B.card(DX, DY + 10, 810, 178, gq, OK);
        texAt('q19', DX, DY + 10, 24, { alpha: gq, reveal: rv(T.c8, 2.2) });
        ctag('相异特征值 (1,1,0) ⊥ (1,−1,1) ⊥ (−1,1,2) 自动正交！', DX, DY + 135, {
          px: 24, a: gq, color: C.i,
        });
      }
      const gn = gSol * gin(T.c9no);
      if (gn > 0) {
        B.stamp(DX + 290, DY + 240, false, gin(T.c9no, 0.35), gn, '✗ 不正定');
        B.xcard('理由：λ₃ = −2 < 0（或主对角元 a₃₃ = −1 < 0）', DX - 90, DY + 240, 560, 74, gn, C.free, 25);
      }
    }
  }

  // ── Shot 4: 2022A Q1(6) 含参正定滑块 + 2023A/2024A 回看卡 ──
  function shot2022() {
    const a = B.win(T.c10 - 0.1, T.g4 - 0.15); if (a <= 0) return;
    const gMain = a * (1 - gin(T.g3 - 0.15));
    if (gMain > 0) {
      const dock = smoother(prog(B.t, T.c11 - 0.2, T.c11 + 0.6));
      B.examCard('2022A · Q1(6) · 填空压轴', '含参正定：赫尔维茨顺序主子式', [
        'f = x₁² + 4x₂² + 4x₃² + 2tx₁x₂ − 2x₁x₃ + 4x₂x₃',
        '!正定，求参数 t 的取值范围。',
      ], gMain, { dock, ySide: 280 });

      const gs = gMain * gin(T.c11 + 0.1);
      if (gs > 0) {
        B.qhead('赫尔维茨判据：Δ₁, Δ₂, Δ₃ 全 > 0', gs, C.peri);
        B.card(DX, DY - 245, 420, 148, gs, C.i);
        texAt('a22', DX, DY - 245, 28, { alpha: gs });
        B.card(DX, DY - 95, 810, 76, gs * gin(T.c12), C.peri);
        texAt('hur22', DX, DY - 95, 24, { alpha: gs * gin(T.c12), reveal: rv(T.c12, 2.0) });

        // 数轴与参数 t 动态滑块 [-2.5, 2.0]
        const axY = DY + 55, x0 = DX - 310, x1 = DX + 310;
        const mapT = v => lerp(x0, x1, (v + 3) / 6);
        B.line2([x0, axY], [x1, axY], C.inkMid, gs * gin(T.c12), 4);
        [-2, 0, 1, 2].forEach(v => {
          const px = mapT(v);
          B.line2([px, axY - 10], [px, axY + 10], C.ink, gs * gin(T.c12), 3);
          ctag(String(v), px, axY + 30, { px: 24, a: gs * gin(T.c12), color: C.ink });
        });
        // 合法绿区间 (-2, 1)
        const gInt = gs * gin(T.c12ans);
        if (gInt > 0) {
          B.line2([mapT(-2), axY], [mapT(1), axY], OK, gInt, 10);
          ctx.save(); ctx.globalAlpha = gInt; ctx.fillStyle = C.paperHi; ctx.strokeStyle = OK; ctx.lineWidth = 4;
          for (const v of [-2, 1]) { ctx.beginPath(); ctx.arc(mapT(v), axY, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
          ctx.restore();
          // 滑块扫过
          const tv = lerp(-1.6, 0.8, 0.5 + 0.5 * Math.sin(B.t * 1.4));
          B.dot(mapT(tv), axY, 10, C.peri, gInt);
          const d3v = -4 * (tv + 2) * (tv - 1);
          ctag(`t = ${tv.toFixed(1)}  ⇒  Δ₃ = ${d3v.toFixed(1)} > 0（碗面正定）`, DX, axY - 40, {
            px: 23, a: gInt, color: OK, font: F.serif,
          });
          B.answer('ans22', DX, DY + 215, 42, gInt, { col: OK });
          B.burst(DX, DY + 215, T.c12ans, OK, { r1: 200 });
        }
      }
    }
    // G03 回看卡
    const gRecap = a * gin(T.g3 - 0.15);
    if (gRecap > 0) {
      B.recapCard('2023A Q5 · 2024A Q5', '第 6 集 s6_7 / s6_xb', [
        '2023A Q5：顺序主子式 Δ₁=4, Δ₂=36, Δ₃=108 全正 ⇒ 正定',
        '2024A Q5：LDLᵀ 与 Cholesky 分解 L = [[2,0,0],[1,3,0],[1,3,2]]',
      ], gRecap);
    }
  }

  // ── Shot 5: 同济核心演练 ① 拉格朗日配方法（有平方 + 无平方）──
  function shotLagrange() {
    const a = B.win(T.g4 - 0.1, T.d5 - 0.15); if (a <= 0) return;
    const gCase1 = a * (1 - gin(T.d4 - 0.15));
    if (gCase1 > 0) {
      B.qhead('【同济演练 ①】拉格朗日配方法 · 情形一：含平方项', gCase1, C.gpt);
      const st1 = B.t < T.c13 ? 0 : (B.t < T.c13b ? 1 : (B.t < T.c14 ? 2 : 3));
      B.compSq([
        { tag: '原二次型', expr: 'f = x₁² + x₂² − x₃² + 2x₁x₂ + 2x₁x₃ − 2x₂x₃', note: '2019B Q7 重做', col: C.i },
        { tag: '归拢 x₁', expr: '= (x₁ + x₂ + x₃)² − 2x₃² − 4x₂x₃', note: '一次收净全部 x₁ 交叉项', col: C.peri },
        { tag: '再配 x₃', expr: '= (x₁ + x₂ + x₃)² − 2(x₂ + x₃)² + 2x₂²', note: 'y₁² − 2y₂² + 2y₃²', col: OK },
        { tag: '必写可逆阵', expr: 'x = Cy：x₁=y₁−y₂, x₂=y₃, x₃=y₂−y₃', note: 'det C = −1 ≠ 0 ✓', col: C.gpt },
      ], st1, gCase1, { y: DY - 240, rowH: 88, gap: 14, px: 25 });
      const gc = gCase1 * gin(T.c14 + 1.0);
      if (gc > 0) {
        B.card(DX, DY + 235, 810, 128, gc, OK);
        texAt('c19', DX, DY + 235, 24, { alpha: gc });
      }
    }

    const gCase2 = a * gin(T.d4 - 0.15);
    if (gCase2 > 0) {
      B.qhead('【同济演练 ①】情形二：无平方项 → 平方差代换', gCase2, C.peri);
      const st2 = B.t < T.c15 ? 0 : (B.t < T.c15s ? 1 : (B.t < T.c16 ? 2 : 3));
      B.compSq([
        { tag: '纯交叉项', expr: 'g = 2x₁x₂ + 2x₁x₃ − 2x₂x₃', note: '一个平方项都没有！', col: C.free },
        { tag: '平方差代换', expr: 'x₁ = y₁ + y₂,  x₂ = y₁ − y₂,  x₃ = y₃', note: '45° 劈出 2y₁² − 2y₂²', col: C.peri },
        { tag: '继续配方', expr: 'g = 2y₁² − 2(y₂ − y₃)² + 2y₃²', note: '2z₁² − 2z₂² + 2z₃²', col: OK },
        { tag: '合并校验', expr: 'x = Cz，det C_g = −2 ≠ 0', note: 'C_gᵀ A_g C_g = diag(2, −2, 2)', col: C.gpt },
      ], st2, gCase2, { y: DY - 240, rowH: 88, gap: 14, px: 25 });
      const gcg = gCase2 * gin(T.c16 + 1.5);
      if (gcg > 0) {
        B.card(DX, DY + 235, 810, 128, gcg, OK);
        texAt('cg', DX, DY + 235, 24, { alpha: gcg });
      }
    }
  }

  // ── Shot 6: 同济核心演练 ② 合同矩阵、规范形、惯性定理 + 套路卡 ──
  function shotCongruence(D) {
    const a = B.win(T.d5 - 0.1, 1e9); if (a <= 0) return;
    const g1 = a * (1 - gin(T.c18 - 0.15));
    if (g1 > 0) {
      B.qhead('【同济演练 ②】合同 B = CᵀAC · 规范形 · 西尔维斯特惯性定理', g1, OK);
      // 左：正交旋转 vs 右：合同斜拉网格
      const gGrid = g1 * (1 - gin(T.g5 - 0.15));
      if (gGrid > 0) {
        B.card(DX - 215, DY - 90, 370, 260, gGrid, C.peri);
        ctag('正交变换 QᵀAQ（旋转）', DX - 215, DY - 190, { px: 24, a: gGrid, color: C.peri, font: F.serif });
        ctag('特征值：1, 1, −2（不变）', DX - 215, DY - 135, { px: 22, a: gGrid, color: C.ink });
        drawRotatedEllipse(DX - 215, DY - 25, 86, 46, lerp(-0.6, 0, smoother(prog(B.t, T.c17, T.c17 + 1.6))), gGrid, C.peri);

        B.card(DX + 215, DY - 90, 370, 260, gGrid, OK);
        ctag('合同变换 CᵀAC（斜拉）', DX + 215, DY - 190, { px: 24, a: gGrid, color: OK, font: F.serif });
        ctag('对角元：2, −2, 2（变了！）', DX + 215, DY - 135, { px: 22, a: gGrid, color: OK });
        // 斜拉网格示意
        const sh = smoother(prog(B.t, T.c17, T.c17 + 1.8));
        const P = new Plane({ ox: DX + 215, oy: DY - 25, u: 28, R: 3 });
        ctx.save();
        ctx.beginPath(); ctx.rect(DX + 55, DY - 105, 320, 160); ctx.clip();
        P.grid(ctx, { M: I2, color: C.gridOld, width: 1, alpha: 0.2 * gGrid });
        P.grid(ctx, { M: [[1, 0.55 * sh], [0.25 * sh, 1.15]], color: OK, width: 1.8, alpha: 0.7 * gGrid });
        ctx.restore();

        B.card(DX, DY + 150, 780, 96, gGrid * gin(T.c17n), OK);
        texAt('canon', DX, DY + 150, 30, { alpha: gGrid * gin(T.c17n) });
      }
      // G05 惯性定理 + 三关系预览
      const gIn = g1 * gin(T.g5 - 0.15);
      if (gIn > 0) {
        B.triRel(3, gIn, { y: DY - 40 });
        B.xcard('2019B A（tr=1）与 A_g（tr=0）：不相似，但同为 (p,q)=(2,1) ⇒ 合同！', DX, DY + 275, 820, 76, gIn * gin(T.g5c), OK, 24);
        B.burst(DX, DY + 275, T.g5c, OK, { r1: 220 });
      }
    }

    // C18–D06 套路卡收尾
    const gEnd = a * gin(T.c18 - 0.15);
    if (gEnd > 0) {
      B.qhead('第五段 · 考场套路卡', gEnd, C.peri);
      B.card(DX, DY - 135, 820, 150, gEnd * gin(T.c18), C.peri);
      ctag('套路卡 ⑨ · 正交对角化与正定', DX, DY - 175, { px: 28, a: gEnd * gin(T.c18), color: C.peri, font: F.serif });
      ctag('交叉项先 ÷ 2 · 重根必先施密特正交化 · 含参正定首选赫尔维茨', DX, DY - 110, { px: 25, a: gEnd * gin(T.c18), color: C.ink });

      B.card(DX, DY + 70, 820, 150, gEnd * gin(T.c19), OK);
      ctag('套路卡 ⑩ · 拉格朗日配方与合同惯性', DX, DY + 30, { px: 28, a: gEnd * gin(T.c19), color: OK, font: F.serif });
      ctag('有平方先归拢 · 无平方平方差代换 · 必验 det C ≠ 0 · 合同只看 (p, q)', DX, DY + 95, { px: 25, a: gEnd * gin(T.c19), color: C.ink });

      ctag('下一段：期中高频回炉 + 矩阵等价标准形 →', DX, DY + 245, { px: 30, a: gEnd * gin(T.d6), color: C.ds, font: F.serif });
    }
  }

  const SECS = [
    {
      t0: T.g3 - 0.1, t1: T.g4 - 0.2, head: '正片回看卡',
      items: [
        ['2023A Q5：顺序主子式全正', T.g3, { color: OK }],
        ['2024A Q5：LDLᵀ 与 Cholesky', T.g3 + 0.6, { color: C.i }],
      ],
    },
    {
      t0: T.g4 - 0.1, t1: 1e9, head: '同济配方与合同',
      items: [
        ['有平方归拢 · 无平方平方差', T.c13, { color: C.peri }],
        ['必写 x = Cy 并验 det C ≠ 0', T.c14, { color: C.gpt }],
        ['合同保惯性指数 (p, q)', T.g5, { color: OK }],
      ],
    },
  ];

  function draw(t) {
    B.frame(t, D => {
      shotIntro();
      shot2025();
      shot2019();
      shot2022();
      shotLagrange();
      shotCongruence(D);
      B.left(SECS);
    });
  }
  return { TL, draw };
}
