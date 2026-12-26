// 期末分专题精讲 5 · 第 4 段 s4：【同济缺口演练位】拉格朗日配方法化标准形（100% 纯 Canvas 2D，平方收拢动效，零左栏叠字）。
import { base, C, F, lerp, prog, smoother, rgba, Plane, arrow, DX, DY, OK, I2 } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_explain', 'claude_point',
    'ds_confused', 'ds_ask', 'ds_shock', 'ds_happy',
    'gpt_explain', 'gpt_cross',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 5 · 同济缺口核心补强',
    title: '5.4 拉格朗日配方法',
    hi: 4,
    en: 'LAGRANGE SQUARE COMPLETION',
    titleEnd: () => B.L('C03').s,
    titlePx: 72,
    lead: 1.8,
    pre: { C03: 0.25, C08: 0.25, C10: 0.25, D03: 0.25, C14: 0.25 },
    post: { C02: 0.25, C07: 0.25, G01: 0.25, C13: 0.25, D04: 0.25 },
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
    c1: s('C01'), d1: s('D01'), c2: s('C02'), c2det: cue('C02', '行列式非零'),
    c3: s('C03'), c4: s('C04'), c4c: cue('C04', 'x二平方刚好消掉'),
    c5: s('C05'), c6: s('C06'), c6m: cue('C06', '写出三阶变换矩阵C十九'),
    d2: s('D02'), c7: s('C07'), c7uniq: cue('C07', '标准形并不唯一'),
    c8: s('C08'), c9: s('C09'), c9ok: cue('C09', '行列式等于六分之一非零'),
    g1: s('G01'),
    c10: s('C10'), c11: s('C11'), c11sq: cue('C11', '平方项凭空诞生'),
    c12: s('C12'), c13: s('C13'),
    d3: s('D03'), g2: s('G02'), c14: s('C14'), d4: s('D04'),
  };

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('pluck', T.d1, 0.25);
  TL.sfx('ding', T.c2det, 0.28);
  TL.sfx('swoosh_in', T.c3, 0.32);
  TL.sfx('pop', T.c4, 0.26);
  TL.sfx('ding', T.c4c, 0.28);
  TL.sfx('pop', T.c5, 0.26);
  TL.sfx('ding_hi', T.c6m, 0.32);
  TL.sfx('pluck', T.d2, 0.25);
  TL.sfx('sparkle', T.c7uniq, 0.32);
  TL.sfx('swoosh_in', T.c8, 0.32);
  TL.sfx('ding_hi', T.c9ok, 0.32);
  TL.sfx('bell_soft', T.g1, 0.28);
  TL.sfx('swoosh_in', T.c10, 0.32);
  TL.sfx('warp', T.c11sq, 0.32);
  TL.sfx('ding', T.c12, 0.28);
  TL.sfx('ding_hi', T.c13, 0.32);
  TL.sfx('pluck', T.d3, 0.25);
  TL.sfx('buzz', T.g2, 0.3);
  TL.sfx('shimmer', T.c14, 0.32);
  TL.sfx('ding_hi', T.d4, 0.3);

  // 自定义动效：平方项收拢进完全平方括号（先散开多项，再平滑动效收拢合并进 ( ... )² 方框）
  function drawSquareGather(cx, cy, gatherP, a, labels, packedText, remText) {
    if (a <= 0) return;
    ctx.save();
    const p = smoother(gatherP);
    // 左/散态词条向中心聚合
    const spreadW = lerp(190, 0, p);
    if (p < 0.92) {
      labels.forEach((txt, i) => {
        const x0 = cx + (i - 1) * spreadW;
        const aa = a * (1 - p * 0.95);
        ctx.globalAlpha = aa * 0.9;
        ctx.fillStyle = rgba(C.paperHi, 0.95);
        ctx.strokeStyle = C.peri;
        ctx.lineWidth = 2.5;
        ctx.fillRect(x0 - 82, cy - 26, 164, 52);
        ctx.strokeRect(x0 - 82, cy - 26, 164, 52);
        ctag(txt, x0, cy, { px: 23, a: aa, color: C.ink, font: F.serif });
      });
    }
    // 合态平方总框与补偿余项
    if (p > 0.15) {
      const pa = a * prog(p, 0.15, 0.75);
      B.card(cx - 145, cy, 340, 68, pa, OK);
      ctag(packedText, cx - 145, cy, { px: 25, a: pa, color: OK, font: F.serif });
      ctag(remText, cx + 190, cy, { px: 24, a: pa, color: C.peri, font: F.serif });
    }
    ctx.restore();
  }

  // Shot 1: 同济配方法 vs 正交对角化 (x = Qy vs x = Cy)
  function shotIntro() {
    const a = B.win(T.c1, T.c3 - 0.15); if (a <= 0) return;
    B.qhead('同济 Ch5 §6 · 可逆配方 x = Cy，免求特征值快三倍！', a, C.peri);
    const sh = smoother(prog(B.t, T.c2, T.c2det + 1.2));
    const P = new Plane({ ox: DX, oy: DY - 15, u: 32, R: 4 });
    ctx.save();
    ctx.beginPath(); ctx.rect(DX - 370, DY - 155, 740, 260); ctx.clip();
    P.grid(ctx, { M: I2, color: C.gridOld, width: 1, alpha: 0.25 * a });
    P.grid(ctx, { M: [[1, 0.45 * sh], [-0.25 * sh, 1.05]], color: OK, width: 2, alpha: 0.75 * a });
    ctx.restore();
    B.xcard('正交变换 x = Qy：刚性旋转（要算 λ 和施密特）', DX - 195, DY + 195, 370, 92, a * gin(T.c1 + 0.4), C.i, 20);
    B.xcard('拉格朗日 x = Cy：只要求 det C ≠ 0（直接配方！）', DX + 195, DY + 195, 370, 92, a * gin(T.c2), OK, 20);
  }

  // Shot 2: 含平方项重做 2019B Q7
  function shot2019Lag() {
    const a = B.win(T.c3 - 0.1, T.c8 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c4 - 0.2, T.c4 + 0.6));
    B.examCard('同济演练 · 2019B Q7 重做', '情况一：含平方项逐变量配方', [
      'f = x₁² + x₂² − x₃² + 2x₁x₂ + 2x₁x₃ − 2x₂x₃',
      '!用配方法化标准形，并写出可逆变换 x = Cy。',
    ], a, { dock, ySide: 280 });

    const g1 = a * gin(T.c4 - 0.05);
    if (g1 > 0) {
      const gDiff = g1 * gin(T.d2 - 0.1);
      const gSteps = g1 * (1 - gin(T.d2 - 0.1));
      if (gSteps > 0) {
        B.qhead('抓含 x₁ 项收拢配方 → 余项消去 x₂² 再配 x₃ → 反解 x = Cy', gSteps, C.peri);
        // 顶部平方收拢动效条
        const gp = prog(B.t, T.c4 + 0.4, T.c4c);
        drawSquareGather(DX, DY - 255, gp, gSteps * (1 - gin(T.c6)), ['x₁²', '+ 2x₁x₂', '+ 2x₁x₃'], '(x₁ + x₂ + x₃)²', '余 −2x₃² − 4x₂x₃');

        const st = B.t < T.c4c ? 0 : (B.t < T.c5 + 1.0 ? 1 : (B.t < T.c6 ? 2 : 3));
        B.compSq([
          { tag: '① 抓含 x₁', expr: '(x₁ + x₂ + x₃)² − (x₂ + x₃)² + x₂² − x₃² − 2x₂x₃', note: '收齐 x₁ 交叉项', col: C.i },
          { tag: '② 化简余项', expr: '= (x₁ + x₂ + x₃)² − 2x₃² − 4x₂x₃', note: 'x₂² 刚好消掉！', col: C.peri },
          { tag: '③ 再配 x₃', expr: '= (x₁ + x₂ + x₃)² − 2(x₂ + x₃)² + 2x₂²', note: 'y₁² − 2y₂² + 2y₃²', col: OK },
          { tag: '④ 反解 x=Cy', expr: 'x₁ = y₁ − y₂,  x₂ = y₃,  x₃ = y₂ − y₃', note: 'det C₁₉ = −1 ≠ 0 ✓', col: C.gpt },
        ], st, gSteps, { y: DY - 135, rowH: 74, gap: 10, px: 22 });

        const gc = gSteps * gin(T.c6m);
        if (gc > 0) {
          B.card(DX, DY + 255, 810, 104, gc, OK);
          texAt('c19_lag', DX, DY + 255, 22, { alpha: gc, reveal: rv(T.c6m, 1.4) });
        }
      }

      if (gDiff > 0) {
        B.qhead('为什么系数与第 1 段不同？标准形不唯一，正负个数守恒！', gDiff, OK);
        B.xcard('5.1 正交变换 x = Qy\n2u₁² + u₂² − 2u₃²', DX - 205, DY - 80, 380, 130, gDiff, C.i, 24);
        B.xcard('5.4 拉格朗日 x = Cy\ny₁² − 2y₂² + 2y₃²', DX + 205, DY - 80, 380, 130, gDiff, OK, 24);
        B.card(DX, DY + 95, 810, 118, gDiff * gin(T.c7), C.peri);
        texAt('c19_lag', DX, DY + 95, 22, { alpha: gDiff * gin(T.c7) });
        B.xcard('系数不同，但两条路都给出：2 正 1 负（照样秒判不定）✓', DX, DY + 225, 790, 74, gDiff * gin(T.c7uniq), OK, 24);
      }
    }
  }

  // Shot 3: 2023A Q5 配方法重做 + Cholesky 暗线
  function shot2023Lag() {
    const a = B.win(T.c8 - 0.1, T.c10 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c8 + 1.8, T.c8 + 2.6));
    B.examCard('2023A Q5 · 配方法速通', '正定二次型一键化完全平方和', [
      'f = 4x₁² + 10x₂² + 5x₃² + 4x₁x₂ − 4x₁x₃ + 4x₂x₃',
      '!配方法再证正定并写出 C₂₃。',
    ], a, { dock, ySide: 280 });

    const g1 = a * gin(T.c8 + 1.8);
    if (g1 > 0) {
      B.qhead('2023A Q5 · 三项系数 1, 1, 3 全正再证正定 + Cholesky 暗线！', g1, OK);
      const st = B.t < T.c9 ? 0 : (B.t < T.c9ok ? 1 : 2);
      B.compSq([
        { tag: '① 配 x₁', expr: '(2x₁ + x₂ − x₃)² + 9x₂² + 6x₂x₃ + 4x₃²', note: '余项化简完毕', col: C.i },
        { tag: '② 配 x₂', expr: '(2x₁ + x₂ − x₃)² + (3x₂ + x₃)² + 3x₃²', note: 'y₁² + y₂² + 3y₃² (全正!)', col: OK },
        { tag: '③ 求逆', expr: 'y = P₂₃x  ⇒  x = C₂₃y = P₂₃⁻¹y', note: 'det C₂₃ = 1/6 ≠ 0 ✓', col: C.peri },
      ], st, g1, { y: DY - 195, rowH: 82, gap: 12, px: 23 });

      const gc = g1 * gin(T.c9);
      if (gc > 0) {
        B.card(DX, DY + 105, 810, 128, gc, OK);
        texAt('c23_lag', DX, DY + 105, 20, { alpha: gc, reveal: rv(T.c9, 1.8) });
      }
      B.xcard('彩蛋：P₂₃ 的三行除去最后 √3，正是 5.3 Cholesky 因子 L₁ᵀ！', DX, DY + 240, 800, 74, g1 * gin(T.g1), C.gpt, 23);
    }
  }

  // Shot 4: 纯交叉项无平方项（平方差代换）
  function shotCross() {
    const a = B.win(T.c10 - 0.1, T.d3 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c11 - 0.2, T.c11 + 0.6));
    B.examCard('同济必考压轴 · 无平方项', '平方差代换劈出平方项', [
      'g = 2x₁x₂ + 2x₁x₃ − 2x₂x₃',
      '!主对角线全是 0，直接配方无从下手！',
    ], a, { dock, ySide: 280, col: C.free });

    const g0 = a * B.win(T.c10, T.c11 - 0.05);
    if (g0 > 0) {
      B.qhead('主对角线全是 0：必须请出 45° 平方差代换！', g0, C.free);
      B.card(DX, DY - 20, 780, 180, g0, C.free);
      texAt('ag_mat', DX, DY - 20, 26, { alpha: g0 });
    }

    const g1 = a * gin(T.c11 - 0.05);
    if (g1 > 0) {
      B.qhead('x₁ = u₁+u₂, x₂ = u₁−u₂, x₃ = u₃ → 平方项凭空诞生！', g1, C.peri);
      const st = B.t < T.c12 ? 0 : (B.t < T.c13 ? 1 : 2);
      B.compSq([
        { tag: '① 平方差代换', expr: '2x₁x₂ = 2(u₁² − u₂²),  余项合并为 + 4u₂u₃', note: '45° 劈开交叉项', col: C.peri },
        { tag: '② 回到情形一', expr: '2u₁² − 2(u₂ − u₃)² + 2u₃² = 2y₁² − 2y₂² + 2y₃²', note: '再对 u₂ 配方', col: OK },
        { tag: '③ 合成总变换', expr: 'x₁=y₁+y₂+y₃,  x₂=y₁−y₂−y₃,  x₃=y₃', note: 'det C_g = −2 ≠ 0 ✓', col: C.gpt },
      ], st, g1, { y: DY - 190, rowH: 82, gap: 14, px: 22 });

      const gcg = g1 * gin(T.c13);
      if (gcg > 0) {
        B.card(DX, DY + 170, 810, 145, gcg, OK);
        texAt('cg_lag', DX, DY + 170, 22, { alpha: gcg, reveal: rv(T.c13, 1.6) });
      }
    }
  }

  // Shot 5: 阅卷防坑三大死命令 + 套路卡
  function shotPitfalls() {
    const a = B.win(T.d3 - 0.1, 1e9); if (a <= 0) return;
    const gWarn = a * (1 - gin(T.c14 - 0.15));
    if (gWarn > 0) {
      B.qhead('考场阅卷三大死命令（扣分重灾区）！', gWarn, C.free);
      [
        '死命令 ①：必须写齐全部 n 个变量，如 x₃ = y₃ 不可漏写！',
        '死命令 ②：必须反解成 x = Cy 的方向，绝不能交 y = Px！',
        '死命令 ③：务必补明 det C ≠ 0 并快速验算对角元 ✓',
      ].forEach((tx, i) => {
        B.xcard(tx, DX, DY - 135 + i * 108, 800, 82, gWarn * gin(T.g2 + i * 1.6), C.free, 23);
      });
    }

    const gEnd = a * gin(T.c14 - 0.15);
    if (gEnd > 0) {
      B.qhead('5.4 拉格朗日配方法 · 考场套路卡', gEnd, OK);
      [
        '① 有平方项：抓含 x₁ 全部项一口气配平方，逐层向下消化',
        '② 无平方项：选非零交叉项做 x₁=u₁+u₂, x₂=u₁−u₂, 其余照抄',
        '③ 两步合写 x = Cy 并补 det C ≠ 0；系数正负秒判正定与惯性指数',
      ].forEach((tx, i) => {
        B.xcard(tx, DX, DY - 135 + i * 105, 800, 78, gEnd * gin(T.c14 + i * 0.6), i === 1 ? C.peri : OK, 22);
      });
      ctag('下一段 5.5：合同矩阵、规范形与惯性定理 →', DX, DY + 235, { px: 29, a: gEnd * gin(T.d4), color: C.ds, font: F.serif });
    }
  }

  function draw(t) {
    B.frame(t, () => { shotIntro(); shot2019Lag(); shot2023Lag(); shotCross(); shotPitfalls(); });
  }
  return { TL, draw };
}
