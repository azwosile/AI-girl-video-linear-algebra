// 期末分专题精讲 5 · 第 1 段 s1：实对称矩阵正交对角化 Q^T A Q = D（100% 纯 Canvas 2D，零左栏叠字，零版权扫描图依赖）。
import { base, C, F, lerp, prog, smoother, rgba, Plane, arrow, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_explain', 'claude_point',
    'ds_confused', 'ds_happy', 'ds_proud',
    'gpt_cross', 'gpt_point',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 5 · 实对称、二次型与正定',
    title: '5.1 实对称正交对角化',
    hi: 4,
    en: 'REAL SYMMETRIC · QᵀAQ = D',
    titleEnd: () => B.L('C03').s,
    titlePx: 72,
    lead: 1.8,
    pre: { C03: 0.25, C06: 0.25, C07: 0.25, C12: 0.25 },
    post: { C02: 0.25, C05: 0.25, C06: 0.25, G03: 0.25, D03: 0.25 },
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
    c1: s('C01'), d1: s('D01'), d1gs: cue('D01', '施密特正交化'),
    c2: s('C02'), c2orth: cue('C02', '两两正交'),
    c3: s('C03'), g1: s('G01'), g1div: cue('G01', '除以二'),
    c4: s('C04'), c4ok: cue('C04', '双验稳妥'),
    c5: s('C05'), c5no: cue('C05', '不是正定'),
    c6: s('C06'), c6sub: cue('C06', '右下块秒出'),
    c7: s('C07'), c8: s('C08'), c8tr: cue('C08', '第三根立刻出五'),
    c9: s('C09'), d2: s('D02'),
    g2: s('G02'), g2dot: cue('G02', '点积等于一'),
    c10: s('C10'), c10gs: cue('C10', '格拉姆施密特'),
    c11: s('C11'), c11m1: cue('C11', '样卷一第五题'),
    g3: s('G03'), g3qr: cue('G03', '做Q R分解'),
    c12: s('C12'), d3: s('D03'),
  };

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('pluck', T.d1, 0.25);
  TL.sfx('pop', T.c2orth, 0.28);
  TL.sfx('swoosh_in', T.c3, 0.32);
  TL.sfx('buzz', T.g1, 0.28);
  TL.sfx('ding', T.g1div, 0.28);
  TL.sfx('ding_hi', T.c4ok, 0.3);
  TL.sfx('slam', T.c5no, 0.34);
  TL.sfx('swoosh_in', T.c6, 0.32);
  TL.sfx('ding_hi', T.c6sub, 0.32);
  TL.sfx('swoosh_in', T.c7, 0.32);
  TL.sfx('ding', T.c8tr, 0.28);
  TL.sfx('pluck', T.d2, 0.25);
  TL.sfx('buzz', T.g2dot, 0.3);
  TL.sfx('warp', T.c10gs, 0.3);
  TL.sfx('ding_hi', T.c11, 0.32);
  TL.sfx('bell_soft', T.g3qr, 0.3);
  TL.sfx('shimmer', T.c12, 0.32);
  TL.sfx('ding_hi', T.d3, 0.3);

  function drawRotatedEllipse(cx, cy, rx, ry, ang, a, col = C.peri) {
    if (a <= 0) return;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.translate(cx, cy);
    ctx.strokeStyle = rgba(C.inkMid, 0.45);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-210, 0); ctx.lineTo(210, 0);
    ctx.moveTo(0, -165); ctx.lineTo(0, 165);
    ctx.stroke();
    ctx.rotate(ang);
    ctx.fillStyle = rgba(col, 0.14);
    ctx.strokeStyle = col;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    arrow(ctx, [0, 0], [rx * 1.15, 0], { color: OK, width: 5, head: 15, alpha: a });
    arrow(ctx, [0, 0], [0, -ry * 1.25], { color: C.i, width: 5, head: 15, alpha: a });
    ctx.restore();
  }

  // Shot 1: 开场实对称三大定理 + 椭圆正交旋转
  function shotIntro() {
    const a = B.win(T.c1, T.c3 - 0.15); if (a <= 0) return;
    const rotP = smoother(prog(B.t, T.c2, T.c2orth + 1.8));
    drawRotatedEllipse(DX, DY - 35, 190, 102, lerp(-Math.PI / 4, 0, rotP), a * gin(T.c1 + 0.3), C.peri);
    ctag(rotP > 0.7 ? '正交旋转对齐主轴：交叉项清零！' : '实对称矩阵 QᵀAQ = D：近四年期末 100% 必考', DX, DY - 235, {
      px: 29, a: a * gin(T.c1 + 0.3), color: rotP > 0.7 ? OK : C.peri, font: F.serif,
    });
    B.card(DX, DY + 140, 560, 74, a * gin(T.c2), OK);
    texAt('qtaq', DX, DY + 140, 32, { alpha: a * gin(T.c2) });
    ['① 特征值全为实数', '② 相异特征向量天生正交', '③ 永不亏损必正交对角化'].forEach((t, i) => {
      B.xcard(t, DX - 265 + i * 265, DY + 250, 248, 76, a * gin(T.c2orth + i * 0.45), i === 1 ? OK : C.i, 21);
    });
  }

  // Shot 2: 2019B Q7 (写对称阵 ÷2 防坑 -> 正交对角化 -> 不正定)
  function shot2019() {
    const a = B.win(T.c3 - 0.1, T.c6 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.g1 - 0.2, T.g1 + 0.6));
    B.examCard('2019B 期末 · Q7 · 20 分', '实对称正交对角化与判正定', [
      'f = x₁² + x₂² − x₃² + 2x₁x₂ + 2x₁x₃ − 2x₂x₃',
      '!(1) 写对称阵 A；(2) 求正交阵 Q；(3) 判正定。',
      '?注意：交叉项系数务必 ÷ 2！',
    ], a, { dock, ySide: 280 });

    const gTrap = a * B.win(T.g1, T.c4 - 0.1);
    if (gTrap > 0) {
      B.qhead('第一关防坑：交叉项 2aᵢⱼ 必须 ÷ 2 对称平摊！', gTrap, C.free);
      B.card(DX, DY - 245, 780, 74, gTrap, C.i);
      texAt('f19', DX, DY - 245, 25, { alpha: gTrap });
      B.card(DX - 210, DY - 30, 310, 200, gTrap, C.free);
      B.mat(DX - 210, DY - 30, [[1, 2, 2], [2, 1, -2], [2, -2, -1]], { px: 32, a: gTrap });
      B.cross(DX - 210, DY - 30, prog(B.t, T.g1, T.g1 + 0.5), gTrap, 58);
      ctag('错：直接填 2', DX - 210, DY + 105, { px: 25, a: gTrap, color: C.free, font: F.serif });
      const gf = gTrap * gin(T.g1div);
      if (gf > 0) {
        arrow(ctx, [DX - 35, DY - 30], [DX + 45, DY - 30], { color: OK, width: 6, head: 18, alpha: gf });
        B.card(DX + 215, DY - 30, 310, 200, gf, OK);
        texAt('a19', DX + 215, DY - 30, 27, { alpha: gf });
        ctag('对：上下三角平分 ÷ 2', DX + 215, DY + 105, { px: 25, a: gf, color: OK, font: F.serif });
      }
    }

    const gSol = a * gin(T.c4 - 0.1);
    if (gSol > 0) {
      B.qhead('2019B Q7 · 双验特征值 → 单位化 Q → 否决正定', gSol, C.peri);
      B.card(DX, DY - 255, 780, 78, gSol, C.peri);
      texAt('char19', DX, DY - 255, 25, { alpha: gSol, reveal: rv(T.c4, 1.5) });
      ctag('双验：2+1−2 = 1 = tr(A)  ·  2×1×(−2) = −4 = det(A) ✓', DX, DY - 175, {
        px: 24, a: gSol * gin(T.c4ok), color: OK, font: F.serif,
      });
      const gq = gSol * gin(T.c5);
      if (gq > 0) {
        B.card(DX, DY + 15, 810, 180, gq, OK);
        texAt('q19', DX, DY + 15, 22, { alpha: gq, reveal: rv(T.c5, 1.8) });
        ctag('互异特征值 → 向量两两内积为 0，直接除 √2, √3, √6 单位化！', DX, DY + 135, { px: 22, a: gq, color: C.i });
      }
      const gn = gSol * gin(T.c5no);
      if (gn > 0) {
        B.stamp(DX + 295, DY + 235, false, gin(T.c5no, 0.35), gn, '✗ 不正定');
        B.xcard('理由：λ₃ = −2 < 0（且 a₃₃ = −1 < 0）', DX - 85, DY + 235, 550, 72, gn, C.free, 24);
      }
    }
  }

  // Shot 3: 2025 Q3(2) 四阶分块对称正交对角化
  function shot2025() {
    const a = B.win(T.c6 - 0.1, T.c7 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c6 + 0.3, T.c6 + 1.1));
    B.examCard('2025 期末 · Q3(2) · 17 分后半', '四阶分块对称阵正交变换', [
      'A = diag(I₂, [[3, 1], [1, 3]])，',
      '!求正交矩阵 Q 使 x = Qu 化为对角形。',
    ], a, { dock, ySide: 280 });

    const g1 = a * gin(T.c6 + 0.4);
    if (g1 > 0) {
      B.qhead('2025 Q3(2) · 按块各自分解 + 45° 旋转', g1, C.peri);
      B.card(DX - 195, DY - 150, 380, 195, g1, C.i);
      texAt('a25', DX - 195, DY - 150, 24, { alpha: g1 });
      const rp = smoother(prog(B.t, T.c6sub, T.c6sub + 2.0));
      drawRotatedEllipse(DX + 215, DY - 150, 118, 68, lerp(-Math.PI / 4, 0, rp), g1, OK);
      ctag('右下块迹 6 积 8 ⇒ λ = 4, 2', DX + 215, DY - 265, { px: 23, a: g1 * gin(T.c6sub), color: OK, font: F.serif });
      B.card(DX, DY + 80, 810, 140, g1 * gin(T.c6sub), OK);
      texAt('q25', DX, DY + 80, 25, { alpha: g1 * gin(T.c6sub), reveal: rv(T.c6sub, 1.8) });
      B.answer('u25', DX, DY + 230, 30, g1 * gin(T.c6sub + 1.4), { col: OK });
    }
  }

  // Shot 4: 模2 Q6 + 模1 Q5 重特征值施密特 + QR
  function shotMulti() {
    const a = B.win(T.c7 - 0.1, T.c12 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c8 - 0.2, T.c8 + 0.6));
    B.examCard('模2 Q6 · 模1 Q5 · 20 分压轴', '重特征值必须先施密特正交化！', [
      'A = [[1, 2, 2], [2, 1, 2], [2, 2, 1]]',
      '!求正交阵 Q 使 QᵀAQ = D',
      '?第 (4) 问：未正交化特征阵 X 做 QR 分解',
    ], a, { dock, ySide: 280 });

    // C08–C09 秩 1 秒算 + 两向量点积≠0 红牌
    const gRank = a * B.win(T.c8, T.c10 - 0.1);
    if (gRank > 0) {
      B.qhead('模2 Q6 · 秩 1 降阶秒出重根 · 重根空间警告！', gRank, C.peri);
      B.card(DX, DY - 235, 800, 136, gRank, C.i);
      texAt('aplus_i', DX, DY - 235, 22, { alpha: gRank, reveal: rv(T.c8, 1.6) });

      const gw = gRank * gin(T.c9);
      if (gw > 0) {
        // 右侧点积夹角示意
        const P = new Plane({ ox: DX - 210, oy: DY + 65, u: 80, R: 2 });
        P.grid(ctx, { color: C.gridOld, width: 1, alpha: 0.3 * gw });
        P.axes(ctx, { color: C.inkMid, width: 2, alpha: 0.45 * gw });
        arrow(ctx, P.S([0, 0]), P.S([1.5, -0.3]), { color: C.peri, width: 5, head: 15, alpha: gw });
        arrow(ctx, P.S([0, 0]), P.S([0.9, 1.2]), { color: C.free, width: 5, head: 15, alpha: gw });
        ctag('w₁', ...P.S([1.65, -0.32]), { px: 22, a: gw, color: C.peri, font: F.serif });
        ctag('w₂', ...P.S([0.96, 1.35]), { px: 22, a: gw, color: C.free, font: F.serif });
        ctag('w₁·w₂ = 1 ≠ 0（斜交 60°！）', DX + 195, DY - 15, { px: 25, a: gw * gin(T.g2), color: C.free, font: F.serif });
        const gb = gw * gin(T.g2dot);
        if (gb > 0) {
          B.xcard('直接单位化拼进 Q ⇒ QᵀQ 出现 1/2，整问重扣！', DX + 195, DY + 90, 440, 94, gb, C.free, 22);
          B.stamp(DX + 195, DY + 215, false, gin(T.g2dot, 0.35), gb, '✗ 红牌');
        }
      }
    }

    // C10–G03 GS 正交化 + 模1 Q5 + QR
    const gGS = a * gin(T.c10 - 0.1);
    if (gGS > 0) {
      const gQr = gGS * gin(T.g3 - 0.1);
      const gPre = gGS * (1 - gin(T.g3 - 0.1));
      if (gPre > 0) {
        B.qhead('补做格拉姆–施密特：减掉投影 → 化整单位化！', gPre, OK);
        B.card(DX, DY - 215, 810, 128, gPre, C.peri);
        texAt('gs_step', DX, DY - 215, 23, { alpha: gPre, reveal: rv(T.c10gs, 1.6) });
        const gq2 = gPre * gin(T.c11);
        if (gq2 > 0) {
          B.card(DX, DY + 20, 810, 175, gq2, OK);
          texAt('q_m2', DX, DY + 20, 21, { alpha: gq2, reveal: rv(T.c11, 1.6) });
          B.xcard('模1 Q5 同法：λ = −7 二重根，GS 得 (−4/5, −2/5, 1)ᵀ 再单位化！', DX, DY + 205, 790, 74, gq2 * gin(T.c11m1), C.gpt, 22);
        }
      }
      if (gQr > 0) {
        B.qhead('模2 Q6(4) · 未正交化特征阵 X 做 QR 分解', gQr, C.gpt);
        B.card(DX, DY - 10, 790, 195, gQr, C.gpt);
        texAt('qr_m2', DX, DY - 10, 28, { alpha: gQr, reveal: rv(T.g3qr, 1.8) });
        ctag('R₁₂ = 0（原本正交） · R₂₃ = √2/2（精确记录减去投影系数！）', DX, DY + 195, {
          px: 24, a: gQr, color: OK, font: F.serif,
        });
      }
    }
  }

  // Shot 5: 套路卡收尾
  function shotOutro() {
    const a = B.win(T.c12 - 0.1, 1e9); if (a <= 0) return;
    B.qhead('5.1 实对称正交对角化 · 考场套路卡', a, C.peri);
    [
      '① 二次型写对称阵：交叉项系数务必先除以 2',
      '② 相异特征值自动正交：解出基后直接单位化',
      '③ 重特征值必须先做 Gram–Schmidt 正交化再单位化',
      '④ 必验三关：Σλ = tr(A)、Πλ = det(A)、QᵀQ = I 且列序对齐 D',
    ].forEach((tx, i) => {
      B.xcard(tx, DX, DY - 185 + i * 95, 790, 74, a * gin(T.c12 + i * 0.5), i % 2 === 0 ? C.peri : OK, 23);
    });
    ctag('下一段 5.2：正定二次型判据与含参正定范围 →', DX, DY + 235, { px: 29, a: a * gin(T.d3), color: C.ds, font: F.serif });
  }

  function draw(t) {
    B.frame(t, () => { shotIntro(); shot2019(); shot2025(); shotMulti(); shotOutro(); });
  }
  return { TL, draw };
}
