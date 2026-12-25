// 特别篇 · 期末速成 x3：最小二乘与数据拟合（100% 纯 Canvas 2D，零 WebGL，零版权扫描图依赖）：
// 三把兵器总览 → 2025 Q5（直线拟合散点与残差方块最小化）→ 2021A Q6（正规方程与残差正交验算）
// → 2023A Q4（标准正交列 QᵀQ=I 坍缩秒杀）→ 2020A Q3(4)(c)（QR 法 + 原图手抄笔误排雷）
// → 2018B Q6（民间答案把 quadratic 误算成直线的血泪彩蛋）→ 套路卡 ⑤⑥。
import { base, C, F, lerp, prog, smooth, smoother, DX, DY, OK, Plane } from '../common.js';

export const assets = {
  chars: ['claude_smile', 'claude_explain', 'claude_point', 'ds_confused', 'ds_ask', 'ds_shock', 'ds_happy', 'gpt_explain', 'gpt_point', 'gpt_cross'],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '特别篇 · 期末速成',
    title: '三 · 最小二乘与拟合',
    hi: 3,
    en: 'LEAST SQUARES & FITTING',
    titleEnd: () => B.L('C03').s,
    pre: { C03: 0.3, C07: 0.3, C11: 0.3, C15: 0.3, G03: 0.3, C20: 0.3 },
    post: { C02: 0.3, C06: 0.35, G01: 0.3, C14: 0.35, C19: 0.35, G04: 0.3 },
  });
  const { L, cue, TL, ctx, gin, rv, texAt, ctag } = B;
  const s = id => L(id).s;

  TL.sfx('swoosh_in', 0.3, 0.45);
  TL.sfx('pop', s('C02'), 0.28);
  TL.sfx('pop', s('C03'), 0.26); TL.sfx('click', s('C05'), 0.25); TL.sfx('ding_hi', s('C06'), 0.3);
  TL.sfx('pop', s('C07'), 0.26); TL.sfx('click', s('C08'), 0.25); TL.sfx('ding', s('C10'), 0.28); TL.sfx('ding_hi', s('G01'), 0.32);
  TL.sfx('pop', s('C11'), 0.26); TL.sfx('pluck', s('D02'), 0.26); TL.sfx('sting', s('C13'), 0.3); TL.sfx('ding_hi', s('C14'), 0.32);
  TL.sfx('pop', s('C15'), 0.26); TL.sfx('crack', s('G02'), 0.28); TL.sfx('click', s('C18'), 0.25); TL.sfx('ding_hi', s('C19'), 0.3);
  TL.sfx('impact', s('G03'), 0.32); TL.sfx('pluck', s('D03'), 0.28); TL.sfx('sting', s('G04'), 0.3);
  TL.sfx('bell_soft', s('C20'), 0.3); TL.sfx('bell_soft', s('C21'), 0.3); TL.sfx('shimmer', L('D04').e + 0.15, 0.36);

  // ── 开场：三把兵器 ──
  function shotIntro() {
    const a = B.win(s('C01') - 0.2, s('C03') - 0.2); if (a <= 0) return;
    ctag('最小二乘三把兵器（按省事程度排序）', DX, DY - 270, { px: 32, a: a * gin(s('C02')), color: C.peri, font: F.serif });
    [
      ['① 标准正交列', 'x̂ = Aᵀb（1 秒口算）', OK, -270],
      ['② 已有 QR 分解', 'Rx̂ = Qᵀb（直接回代）', C.i, 0],
      ['③ 一般矩阵', 'AᵀAx̂ = Aᵀb（正规方程）', C.peri, 270],
    ].forEach(([h, b, col, dx], i) => {
      const ga = a * gin(s('C02') + 0.4 + i * 0.9);
      B.card(DX + dx, DY - 40, 248, 175, ga, col);
      ctag(h, DX + dx, DY - 85, { px: 26, a: ga, color: col, font: F.serif });
      ctag(b, DX + dx, DY - 15, { px: 22, a: ga, color: C.ink, font: F.serif });
    });
  }

  // ── 题 1：2025 Q5（直线拟合 + 散点残差方块动画）──
  const Pfit = new Plane({ ox: DX - 180, oy: DY + 95, u: 90, R: 3 });
  function shotQ1(D) {
    const a = B.win(s('C03') - 0.2, s('C07') - 0.2); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C04') - 0.3, s('C04') + 0.4));
    B.examCard('2025 期末 · Q5 · 9 分', '直线最小二乘数据拟合', [
      '数据点：(−1, 0), (0, 1), (1, 3)',
      '!求最佳最小二乘直线 f(x) = a + bx',
    ], a, { dock, col: OK });

    const wA = a * smooth(prog(B.t, s('C04') - 0.1, s('C04') + 0.4)); if (wA <= 0) return;
    B.qhead('2025 Q5：常数项贡献全 1 列 + 对称横坐标秒变对角阵！', wA);

    // 左侧：散点 + 动态拟合直线 + 残差正方形
    ctx.save(); B.K.clip(D);
    Pfit.grid(ctx, { color: C.gridOld, width: 1.2, alpha: 0.15 * wA });
    Pfit.axes(ctx, { color: C.inkMid, width: 2, alpha: 0.6 * wA });
    ctx.restore();
    const fitP = smoother(prog(B.t, s('C05'), s('C06') + 0.8));
    const aa = lerp(0.8, 4 / 3, fitP), bb = lerp(1.0, 1.5, fitP);
    B.line2(Pfit.S([-1.6, aa + bb * (-1.6)]), Pfit.S([1.6, aa + bb * 1.6]), OK, wA, 4.5);
    const pts = [[-1, 0], [0, 1], [1, 3]];
    pts.forEach(([xi, yi]) => {
      const fi = aa + bb * xi;
      const p = Pfit.S([xi, yi]), q = Pfit.S([xi, fi]);
      B.line2(p, q, C.free, wA * 0.9, 3.5);
      const sd = Math.abs(q[1] - p[1]);
      ctx.save(); ctx.globalAlpha = wA * 0.24; ctx.fillStyle = C.free;
      ctx.fillRect(p[0], Math.min(p[1], q[1]), sd, sd); ctx.restore();
      B.dot(p[0], p[1], 7, C.peri, wA);
    });

    // 右侧：设计矩阵 A 与结论
    ctag('设计矩阵 A = [1, x]', DX + 215, DY - 210, { px: 24, a: wA, color: C.i });
    B.mat(DX + 215, DY - 105, [[1, -1], [1, 0], [1, 1]], { px: 30, a: wA, cell: (i, j) => ({ col: j === 0 ? C.peri : C.ink }) });
    B.card(DX, DY + 215, 810, 118, wA * gin(s('C05')), OK);
    texAt('q1_lsq', DX, DY + 215, 27, { alpha: wA * gin(s('C05')), reveal: rv(s('C06'), 1.1) });
  }

  // ── 题 2：2021A Q6（正规方程与残差正交验算）──
  function shotQ2() {
    const a = B.win(s('C07') - 0.2, s('C11') - 0.2); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C08') - 0.3, s('C08') + 0.4));
    B.examCard('2021A 期末 · Q6 · 12 分', '矛盾方程组与正规方程', [
      '−x₁ + x₂ = 2， 2x₁ − x₂ = 5， x₁ − 2x₂ = 2',
      '!求最小二乘解 x̂，并验证残差正交',
    ], a, { dock, col: C.peri });

    const wA = a * smooth(prog(B.t, s('C08') - 0.1, s('C08') + 0.4)); if (wA <= 0) return;
    B.qhead('2021A Q6：正规方程 AᵀAx̂ = Aᵀb + 残差正交 Aᵀr = 0 验算', wA);

    B.card(DX, DY - 115, 810, 145, wA, C.peri);
    texAt('q2_lsq', DX, DY - 115, 26, { alpha: wA, reveal: rv(s('C08'), 1.5) });

    const gR = wA * gin(s('G01'));
    if (gR > 0) {
      B.card(DX, DY + 115, 810, 165, gR, OK);
      ctag('丑分数必杀验算：提公因子 13/11，验证 (3,1,1)ᵀ ⊥ A 的两列 ✓', DX, DY + 55, { px: 24, a: gR, color: OK, font: F.serif });
      texAt('q2_res', DX, DY + 135, 26, { alpha: gR });
    }
  }

  // ── 题 3：2023A Q4（标准正交列坍缩秒杀）──
  function shotQ3() {
    const a = B.win(s('C11') - 0.2, s('C15') - 0.2); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C13') - 0.3, s('C13') + 0.4));
    B.examCard('2023A 期末 · Q4 · 12 分', '标准正交列秒杀最小二乘', [
      'A = ½[(1,1,1,1)ᵀ, (−1,−1,1,1)ᵀ]，b = (4, 0, 0, 0)ᵀ',
      '?(a) 证 A 的列标准正交； !(b) 解最小二乘 Ax = b',
    ], a, { dock, col: OK });

    const wA = a * smooth(prog(B.t, s('C13') - 0.1, s('C13') + 0.4)); if (wA <= 0) return;
    B.qhead('2023A Q4：AᵀA 整块坍缩成单位阵 I₂，2 秒口算！', wA);

    B.card(DX, DY - 95, 790, 150, wA, OK);
    texAt('q3_fast', DX, DY - 95, 32, { alpha: wA, reveal: rv(s('C13'), 1.2) });
    B.burst(DX, DY - 95, s('C13') + 0.2, OK);

    ctag('a₁ᵀb = ½ × 4 = 2     ·     a₂ᵀb = −½ × 4 = −2', DX, DY + 90, { px: 32, a: wA * gin(s('C14')), color: C.peri, font: F.serif });
    ctag('千万别在已证标准正交后还傻算 (AᵀA)⁻¹！', DX, DY + 170, { px: 26, a: wA * gin(s('C14') + 0.8), color: C.free });
  }

  // ── 题 4：2020A Q3(4)(c)（QR 法 + 原图手抄勘误）+ 2018B Q6 彩蛋 ──
  function shotQ4() {
    const a = B.win(s('C15') - 0.2, s('C20') - 0.2); if (a <= 0) return;
    const g20 = a * (1 - gin(s('G03') - 0.2));
    if (g20 > 0) {
      const dock = smoother(prog(B.t, s('C17') - 0.3, s('C17') + 0.4));
      B.examCard('2020A 期末 · Q3(4)(c)', 'QR 法直接回代 Rx̂ = Qᵀb', [
        'A = QR，R = [[5, −2], [0, 4]]，b = (−1, 1, 1, 2)ᵀ',
        '!用 QR 分解求最小二乘解（零求逆回代）',
      ], g20, { dock, col: C.i });

      const wA = g20 * smooth(prog(B.t, s('C17') - 0.1, s('C17') + 0.4));
      if (wA > 0) {
        B.qhead('2020A Q3(4)(c)：消去 Rᵀ 直接回代 Rx̂ = Qᵀb', wA);
        B.card(DX, DY - 85, 810, 155, wA, C.i);
        texAt('q4_qr', DX, DY - 85, 25, { alpha: wA, reveal: rv(s('C18'), 1.3) });
        B.card(DX, DY + 130, 800, 108, wA, C.gpt);
        ctag('往年截图勘误：手补左下角 −4 实应为 +4，刷旧卷必自己验正交！', DX, DY + 130, { px: 24, a: wA, color: C.gpt, font: F.serif });
      }
    }

    // 2018B Q6 审题警示彩蛋
    const g18 = a * gin(s('G03') - 0.2);
    if (g18 > 0) {
      ctag('血泪审题警示：2018B 卷第 6 题（民间答案翻车现场！）', DX, DY - 340, { px: 32, a: g18, color: C.free, font: F.serif });
      B.card(DX - 210, DY - 85, 390, 230, g18, C.free);
      ctag('民间答案误算（✗）', DX - 210, DY - 165, { px: 26, a: g18, color: C.free, font: F.serif });
      ctag('没看清 quadratic！', DX - 210, DY - 105, { px: 24, a: g18, color: C.ink });
      ctag('错按直线 y = 0.9x + 1.3', DX - 210, DY - 40, { px: 24, a: g18, color: C.inkMid, font: F.serif });

      B.card(DX + 210, DY - 85, 390, 230, g18, OK);
      ctag('按题面二次拟合正解（✓）', DX + 210, DY - 165, { px: 26, a: g18, color: OK, font: F.serif });
      ctag('设计矩阵三列 [1, x, x²]', DX + 210, DY - 105, { px: 23, a: g18, color: C.ink });
      texAt('q5_quad', DX + 210, DY - 30, 25, { alpha: g18 });

      ctag('英文卷盯死关键词：linear 写 2 列，quadratic 写 3 列！', DX, DY + 145, { px: 28, a: g18 * gin(s('G04')), color: C.peri, font: F.serif });
    }
  }

  // ── 套路卡 ⑤⑥ ──
  function shotOutro() {
    const a = B.win(s('C20') - 0.2, 1e9); if (a <= 0) return;
    B.card(DX, DY - 140, 810, 168, a, C.peri);
    ctag('套路卡 ⑤ · 最小二乘三连招', DX, DY - 190, { px: 28, a, color: C.peri, font: F.serif });
    ctag('标准正交列 → x̂ = Aᵀb   |   有 QR → Rx̂ = Qᵀb   |   一般 → AᵀAx̂ = Aᵀb', DX, DY - 125, { px: 23, a, color: C.ink, font: F.serif });
    ctag('算完必做便宜验算：Aᵀ(b − Ax̂) = 0！', DX, DY - 80, { px: 25, a, color: OK });

    const g2 = a * gin(s('C21'));
    B.card(DX, DY + 85, 810, 165, g2, C.i);
    ctag('套路卡 ⑥ · 数据拟合审题防坑', DX, DY + 35, { px: 28, a: g2, color: C.i, font: F.serif });
    ctag('设计矩阵第一列永远是全 1；看清 linear（2 列）还是 quadratic（3 列）', DX, DY + 95, { px: 24, a: g2, color: C.ink });
    ctag('不盲信流传手写答案，考场自己验一遍最稳！', DX, DY + 142, { px: 24, a: g2, color: C.free });
  }

  function draw(t) {
    B.frame(t, D => { shotIntro(); shotQ1(D); shotQ2(); shotQ3(); shotQ4(); shotOutro(); });
  }
  return { TL, draw };
}
