// 期末分专题精讲 1 · 第 1 段 s1：Rⁿ → Rᵐ 的核与像（100% 纯 Canvas 2D，零叠字，零版权扫描图依赖）。
import { base, C, F, lerp, prog, smooth, smoother, DX, DY, OK, Plane, arrow } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_point', 'claude_explain',
    'ds_confused', 'ds_happy', 'ds_shock', 'ds_proud',
    'gpt_point', 'gpt_explain', 'gpt_cross',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 1 · 线性变换与相似',
    title: '1.1 Rⁿ→Rᵐ 的核与像',
    hi: 3,
    en: 'KERNEL & RANGE IN R^n',
    titleEnd: () => B.L('C04').s,
    titlePx: 74,
    lead: 1.8,
    pre: { C04: 0.25, C10: 0.25, C16: 0.25, C22: 0.25, C23: 0.2 },
    post: { C03: 0.25, D02: 0.25, G03: 0.2, C21: 0.25, C22: 0.25 },
    tail: 0.8,
    dir: {
      C: { x: 250, y: 1095, h: 470, in: [0.8, 1.5] },
      D: { x: 1738, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
      G: { x: 1716, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
    },
  });
  const { L, cue, TL, ctx, gin, rv, texAt, ctag } = B;
  const s = id => L(id).s;

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('pop', s('C02'), 0.28);
  TL.sfx('pluck', s('D01'), 0.25);
  TL.sfx('ding', s('C03'), 0.28);
  TL.sfx('swoosh_in', s('C04'), 0.3);
  TL.sfx('click', s('C07'), 0.24);
  TL.sfx('ding_hi', s('C08'), 0.3);
  TL.sfx('sparkle', s('G01'), 0.28);
  TL.sfx('ding_hi', s('G02'), 0.3);
  TL.sfx('swoosh_in', s('C10'), 0.3);
  TL.sfx('ding', s('C13'), 0.28);
  TL.sfx('ding', s('C15'), 0.28);
  TL.sfx('sting', s('C16'), 0.3);
  TL.sfx('crack', s('G04'), 0.32);
  TL.sfx('impact', s('C18'), 0.3);
  TL.sfx('ding_hi', s('C20'), 0.32);
  TL.sfx('ding', s('C21'), 0.28);
  TL.sfx('whoosh', s('C22'), 0.28);
  TL.sfx('bell_soft', s('C23'), 0.3);
  TL.sfx('shimmer', L('D05').e + 0.1, 0.35);

  const P2 = new Plane({ ox: DX, oy: DY + 45, u: 56, R: 6 });

  // ── 开场：SF1 五段全景 + 核心铁律 ──
  function shotIntro() {
    const a = B.win(s('C01'), s('C04') - 0.15); if (a <= 0) return;
    B.card(DX, DY - 200, 790, 110, a * gin(s('C01') + 0.3), C.peri);
    ctag('11 / 11 套期末卷全考 · 常占 12–20 分大题！', DX, DY - 200, { px: 30, a: a * gin(s('C01') + 0.3), color: C.peri, font: F.serif });

    const segs = ['1.1 核与像', '1.2 多项式算子', '1.3 两基矩阵', '1.4 换基相似', '1.5 单满同构'];
    segs.forEach((tx, i) => {
      B.xcard(tx, DX - 310 + i * 155, DY - 35, 146, 78, a * gin(s('C02') + i * 0.25), i === 0 ? C.peri : C.i, 20);
    });

    const gRule = a * gin(s('C03'));
    if (gRule > 0) {
      B.card(DX, DY + 135, 800, 130, gRule, OK);
      ctag('铁律：先写标准矩阵 A', DX, DY + 102, { px: 28, a: gRule, color: OK, font: F.serif });
      ctag('核 ker(L) = 零空间 N(A)    ·    整个值域 Im(L) = 列空间 R(A)', DX, DY + 158, { px: 25, a: gRule, color: C.ink, font: F.serif });
    }
  }

  // ── 题 1：2021A Q4 & 2024A Q2（一字不差重考）──
  function shotQ1(D) {
    const a = B.win(s('C04') - 0.1, s('C10') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C06') - 0.25, s('C06') + 0.45));
    B.examCard('2021A Q4 · 2024A Q2', '原题三年后重考', [
      'b₁ = (1, 1)ᵀ，b₂ = (−1, 1)ᵀ，L: ℝ³ → ℝ²',
      'L(x) = x₁b₁ + (x₂ + x₃)b₂',
      '!求：标准矩阵 A、核 ker(L) 与值域 Im(L)',
    ], a, { dock, col: C.peri });

    const wA = a * smooth(prog(B.t, s('C06') - 0.1, s('C06') + 0.4)); if (wA <= 0) return;
    B.qhead('2021A Q4 & 2024A Q2：标准矩阵 RREF + 无关性秒杀', wA);

    const gMat = wA * (1 - gin(s('G01') - 0.2));
    if (gMat > 0) {
      B.card(DX, DY - 205, 810, 145, gMat * gin(s('C07')), C.peri);
      texAt('q1_rref', DX, DY - 205, 25, { alpha: gMat * gin(s('C07')), reveal: rv(s('C07'), 1.5) });

      const gR = gMat * gin(s('C09'));
      if (gR > 0) {
        B.card(DX, DY + 20, 790, 140, gR, OK);
        texAt('q1_ran', DX, DY + 20, 26, { alpha: gR });
      }
    }

    const gFast = wA * gin(s('G01') - 0.2);
    if (gFast > 0) {
      ctx.save(); B.K.clip(D);
      P2.grid(ctx, { color: C.gridOld, width: 1.2, alpha: 0.14 * gFast });
      P2.axes(ctx, { color: C.inkMid, width: 2, alpha: 0.5 * gFast });
      ctx.restore();
      const O = P2.S([0, 0]);
      arrow(ctx, O, P2.S([1, 1]), { color: C.i, width: 6, head: 18, alpha: gFast });
      arrow(ctx, O, P2.S([-1, 1]), { color: C.j, width: 6, head: 18, alpha: gFast });
      ctag('b₁=(1,1)', P2.S([1, 1])[0] + 62, P2.S([1, 1])[1] - 12, { px: 24, a: gFast, color: C.i, font: F.serif });
      ctag('b₂=(−1,1)', P2.S([-1, 1])[0] - 68, P2.S([-1, 1])[1] - 12, { px: 24, a: gFast, color: C.j, font: F.serif });

      B.card(DX, DY - 220, 810, 118, gFast, C.gpt);
      ctag('考场两秒秒杀：b₁, b₂ 无关 ⇒ 系数直接清零！', DX, DY - 244, { px: 25, a: gFast, color: C.gpt, font: F.serif });
      ctag('x₁ = 0 且 x₂ + x₃ = 0  ⇒  ker(L) = Span{(0, −1, 1)ᵀ}', DX, DY - 194, { px: 25, a: gFast, color: C.ink, font: F.serif });
      ctag('秩–零化度：dim ker + dim Im = 1 + 2 = 3 ✓', DX, DY + 225, { px: 27, a: gFast * gin(s('G02')), color: OK, font: F.serif });
    }
  }

  // ── 题 2：2023A Q2（子空间的像 L(S) 大坑！）──
  function shotQ2(D) {
    const a = B.win(s('C10') - 0.1, s('C22') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C12') - 0.25, s('C12') + 0.45));
    B.examCard('2023A 期末 · Q2 · 10 分', '高频重坑：L(S) 与值域之辨', [
      'L(x₁,x₂,x₃) = (2x₁−x₃, x₁+x₂)ᵀ',
      'S = Span{s₁=(1,1,−1)ᵀ, s₂=(3,1,0)ᵀ}',
      '!求：(1) S⊥；(2) ker(L)；(3) L(S)；(4) L 的值域',
    ], a, { dock, col: C.i });

    const wA = a * smooth(prog(B.t, s('C12') - 0.1, s('C12') + 0.4)); if (wA <= 0) return;
    B.qhead('2023A Q2：S⊥、ker(L) 与“L(S) 压扁成 1 维”揭秘', wA);

    // 阶段 1：S^perp 与 ker(L) (C12-C15)
    const g1 = wA * (1 - gin(s('C16') - 0.2));
    if (g1 > 0) {
      B.card(DX, DY - 195, 810, 140, g1, C.i);
      texAt('q2_sperp', DX, DY - 195, 25, { alpha: g1, reveal: rv(s('C13'), 1.3) });
      ctag('点积验算：(−1,3,2)·s₁ = 0，(−1,3,2)·s₂ = 0 ✓', DX, DY - 85, { px: 23, a: g1 * gin(s('G03')), color: OK, font: F.serif });

      const gKer = g1 * gin(s('C14'));
      if (gKer > 0) {
        B.card(DX, DY + 95, 820, 150, gKer, C.peri);
        texAt('q2_ker', DX, DY + 95, 23, { alpha: gKer, reveal: rv(s('C15'), 1.2) });
      }
    }

    // 阶段 2：L(S) 大坑 (C16-C20)
    const g2 = wA * gin(s('C16') - 0.2) * (1 - gin(s('C21') - 0.2));
    if (g2 > 0) {
      const gTrap = g2 * B.win(s('D03'), s('C17') + 0.2);
      if (gTrap > 0) {
        B.card(DX, DY - 245, 760, 100, gTrap, C.free);
        ctag('误区：S 是 2 维，值域也是 ℝ² ⇒ L(S) = ℝ² ？', DX, DY - 245, { px: 27, a: gTrap, color: C.free, font: F.serif });
        B.cross(DX + 320, DY - 245, prog(B.t, s('G04'), s('G04') + 0.45), gTrap, 34);
      }

      const gPlane = g2 * gin(s('C17'));
      if (gPlane > 0) {
        const P3 = new Plane({ ox: DX - 140, oy: DY + 195, u: 38, R: 7 });
        ctx.save(); B.K.clip(D);
        P3.grid(ctx, { color: C.gridOld, width: 1.2, alpha: 0.14 * gPlane });
        P3.axes(ctx, { color: C.inkMid, width: 2, alpha: 0.5 * gPlane });
        ctx.restore();
        const O = P3.S([0, 0]);
        arrow(ctx, O, P3.S([3, 2]), { color: OK, width: 7, head: 18, alpha: gPlane });
        arrow(ctx, O, P3.S([6, 4]), { color: C.peri, width: 5, head: 15, alpha: gPlane * gin(cue('C17', 'L作用在s二')) });
        ctag('L(s₁)=(3,2)', P3.S([3, 2])[0] + 68, P3.S([3, 2])[1] + 22, { px: 22, a: gPlane, color: OK, font: F.serif });
        ctag('L(s₂)=(6,4)=2L(s₁)', P3.S([6, 4])[0] + 20, P3.S([6, 4])[1] - 24, { px: 22, a: gPlane * gin(s('C18')), color: C.peri, font: F.serif });

        B.card(DX, DY - 175, 810, 125, gPlane, C.peri);
        texAt('q2_ls', DX, DY - 175, 24, { alpha: gPlane });

        const gWhy = gPlane * gin(s('C20'));
        if (gWhy > 0) {
          B.card(DX + 165, DY + 135, 480, 145, gWhy, C.gpt);
          ctag('为什么压扁成 1 维？', DX + 165, DY + 96, { px: 24, a: gWhy, color: C.gpt, font: F.serif });
          texAt('q2_kern', DX + 165, DY + 158, 22, { alpha: gWhy });
        }
      }
    }

    // 阶段 3：整个值域 L(R^3) (C21)
    const g3 = wA * gin(s('C21') - 0.2);
    if (g3 > 0) {
      B.card(DX, DY - 110, 800, 130, g3, OK);
      ctag('对照总结：L(S) 只有 1 维，而完整值域满 2 维！', DX, DY - 142, { px: 25, a: g3, color: C.peri, font: F.serif });
      texAt('q2_ran', DX, DY - 85, 24, { alpha: g3 });
      B.answer('q2_ls', DX, DY + 95, 24, g3, { w: 800, h: 118, col: C.i });
    }
  }

  // ── 回看卡 + 套路卡收尾 ──
  function shotOutro() {
    const a = B.win(s('C22') - 0.1, 1e9); if (a <= 0) return;
    const gRec = a * (1 - gin(s('C23') - 0.2));
    if (gRec > 0) {
      B.recapCard('2018A Q4 · 2020A Q3(1)', '第 4 集 s4_xb', [
        'L(x) = (x₂−x₁, x₃−x₂, x₃−x₁)ᵀ，S = Span{(1,0,1)ᵀ}',
        'Leon 第 4 章测验 B 原题：ker(L) = Span{(1,1,1)ᵀ}，L(S) = Span{(−1,1,0)ᵀ}',
      ], gRec);
    }

    const gCard = a * gin(s('C23') - 0.2);
    if (gCard > 0) {
      B.qhead('1.1 核与像 · 考场四步铁律卡', gCard, C.peri);
      [
        '① 写出标准矩阵 A：第 j 列 = L(eⱼ)',
        '② 求核 ker(L)：解齐次方程 Ax = 0（RREF 读自由变量）',
        '③ 求整个值域 Im(L)：取原矩阵 A 的主元列',
        '④ 求子空间像 L(S)：必代全部 sᵢ 算像并重查相关性（防核方向压扁！）',
      ].forEach((tx, i) => {
        B.xcard(tx, DX, DY - 180 + i * 95, 810, 74, gCard * gin(s('C23') + i * 0.45), i === 3 ? C.free : (i % 2 === 0 ? C.peri : OK), 23);
      });
      ctag('下一段 1.2：多项式空间微分算子与 Pₙ 维数排雷 →', DX, DY + 235, { px: 28, a: gCard * gin(s('D05')), color: C.ds, font: F.serif });
    }
  }

  function draw(t) {
    B.frame(t, D => { shotIntro(); shotQ1(D); shotQ2(D); shotOutro(); });
  }
  return { TL, draw };
}
