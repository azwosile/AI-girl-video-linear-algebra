// 期末分专题精讲 6 · 第 3 段 s3：【同济缺口演练位】矩阵等价标准形 PAQ、非零子式与 r(A*) 三台阶（100% 纯 Canvas 2D，零叠字，零版权扫描图依赖）。
import { base, C, F, prog, smooth, smoother, DX, DY, OK, arrow } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_point', 'claude_explain',
    'gpt_explain', 'gpt_point', 'gpt_cross',
    'ds_ask', 'ds_proud',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 6 · 综合、等价与秩证明',
    title: '6.3 等价 PAQ 与伴随秩',
    hi: 3,
    en: 'EQUIVALENCE PAQ & ADJUGATE RANK',
    titleEnd: () => B.L('C02').s,
    titlePx: 68,
    lead: 1.8,
    pre: { C02: 0.25, C04: 0.25, C07: 0.25, D01: 0.25, C11: 0.25 },
    post: { C01: 0.25, G01: 0.25, G02: 0.25, G03: 0.25, G04: 0.25 },
    tail: 0.8,
    dir: {
      C: { x: 250, y: 1095, h: 470, in: [0.8, 1.5] },
      D: { x: 1738, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
      G: { x: 1716, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
    },
  });
  const { L, TL, ctx, gin, rv, texAt, ctag } = B;
  const s = id => L(id).s;

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('swoosh_in', s('C02'), 0.3);
  TL.sfx('ding', s('C03'), 0.28);
  TL.sfx('ding_hi', s('G01'), 0.3);
  TL.sfx('swoosh_in', s('C04'), 0.3);
  TL.sfx('click', s('C05'), 0.25);
  TL.sfx('ding_hi', s('C06'), 0.32);
  TL.sfx('sparkle', s('G02'), 0.3);
  TL.sfx('swoosh_in', s('C07'), 0.3);
  TL.sfx('pop', s('C08'), 0.26);
  TL.sfx('impact', s('C09'), 0.3);
  TL.sfx('ding_hi', s('G03'), 0.3);
  TL.sfx('crack', s('G04'), 0.32);
  TL.sfx('bell_soft', s('C11'), 0.3);
  TL.sfx('shimmer', L('D02').e + 0.1, 0.35);

  // ── 题 1：2023A Q1(2) & 2024A Q1(2) 跨年姊妹题 ──
  function shotQ1() {
    const a = B.win(s('C02') - 0.1, s('C04') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C03') - 0.25, s('C03') + 0.45));
    B.examCard('2023A Q1(2) · 2024A Q1(2)', '跨年姊妹题：初等阵与相加秩', [
      'A = [[1,2,4],[2,1,3],[1,0,2]]，B = [[1,2,4],[2,1,3],[2,2,6]]',
      '2023A：求初等矩阵 E 使 EA = B',
      '!2024A：求 rank(A + B)（注意：矩阵相加不保秩！）',
    ], a, { dock, col: C.peri, pxSide: 20 });

    const wA = a * smooth(prog(B.t, s('C03') - 0.1, s('C03') + 0.4)); if (wA <= 0) return;
    B.qhead('左乘 = 行变换；行等价保秩保 det，但相加必须实算！', wA);

    B.answer('q1_eb', DX, DY - 40, 23, wA, { w: 810, h: 165, col: OK });
    B.xcard('A, B 行等价 ⇒ rank = 3, det = −4；A + B 实算仍满秩 3 ✓', DX, DY + 145, 800, 80, wA * gin(s('G01')), C.gpt, 24);
  }

  // ── 题 2：行列双侧夹击化 PAQ = diag(E_r, O) 动效 ──
  function shotPAQ() {
    const a = B.win(s('C04') - 0.1, s('C07') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C05') - 0.25, s('C05') + 0.45));
    B.examCard('同济 Ch3 §1 · 实战演练', '矩阵等价标准形 PAQ', [
      'A = [[1, 1, 2], [0, 1, 1], [0, 2, 2]]（rank = 2）',
      '左乘 P（初等行变换）+ 右乘 Q（初等列变换）',
      '!目标：压成左上块 E₂、其余全零的等价标准形！',
    ], a, { dock, col: C.i });

    const wA = a * smooth(prog(B.t, s('C05') - 0.1, s('C05') + 0.4)); if (wA <= 0) return;
    B.qhead('双侧夹击：左乘 P 消成 RREF → 右乘 Q 消成 diag(E₂, 0)', wA);

    // 三阶段矩阵夹击演进可视化 (A -> U -> PAQ)
    const gU = wA * gin(s('C05'));
    const gQ = wA * gin(s('C06'));
    B.mat(DX - 255, DY - 170, [[1, 1, 2], [0, 1, 1], [0, 2, 2]], { px: 28, a: wA, col: C.ink });
    ctag('原阵 A', DX - 255, DY - 250, { px: 22, a: wA, color: C.inkMid });

    arrow(ctx, [DX - 155, DY - 170], [DX - 95, DY - 170], { color: C.i, width: 5, head: 14, alpha: gU });
    ctag('左乘 P', DX - 125, DY - 205, { px: 20, a: gU, color: C.i, font: F.serif });

    B.mat(DX, DY - 170, [[1, 0, 1], [0, 1, 1], [0, 0, 0]], {
      px: 28, a: gU, cell: (i, j) => ({ col: i < 2 && j < 2 ? C.i : (i < 2 ? C.peri : C.inkMid) }),
    });
    ctag('行最简 U', DX, DY - 250, { px: 22, a: gU, color: C.i });

    arrow(ctx, [DX + 95, DY - 170], [DX + 155, DY - 170], { color: OK, width: 5, head: 14, alpha: gQ });
    ctag('右乘 Q', DX + 125, DY - 205, { px: 20, a: gQ, color: OK, font: F.serif });

    B.mat(DX + 255, DY - 170, [[1, 0, 0], [0, 1, 0], [0, 0, 0]], {
      px: 28, a: gQ, cell: (i, j) => ({ col: i === j && i < 2 ? OK : C.inkMid }),
    });
    ctag('标准形 E₂', DX + 255, DY - 250, { px: 22, a: gQ, color: OK });

    B.card(DX, DY + 45, 820, 155, gQ, OK);
    texAt('q2_paq', DX, DY + 45, 20, { alpha: gQ });
    B.xcard('同济黄金定理：同型矩阵 A ≃ B（等价） ⇔ rank(A) = rank(B)！', DX, DY + 195, 810, 74, wA * gin(s('G02')), C.peri, 24);
  }

  // ── 题 3：最高阶非零子式与 r(A*) 三台阶图 ──
  function shotAdj() {
    const a = B.win(s('C07') - 0.1, s('D01') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C08') - 0.25, s('C08') + 0.45));
    B.examCard('同济 Ch3 §2 · 伴随秩三台阶', '非零子式与 r(A*) 三分类', [
      'rank(A) = 最高阶非零子式的阶数',
      '!设 A 为 n 阶方阵 (n ≥ 2)，按 r(A) 分三档：',
      '?r(A) = n  |  r(A) = n − 1  |  r(A) ≤ n − 2',
    ], a, { dock, col: OK });

    const wA = a * smooth(prog(B.t, s('C08') - 0.1, s('C08') + 0.4)); if (wA <= 0) return;
    B.qhead('伴随矩阵的秩 r(A*) 三台阶：满秩 → 降为 1 → 归零！', wA);

    B.card(DX, DY - 195, 760, 165, wA, C.peri);
    texAt('q3_adj', DX, DY - 195, 23, { alpha: wA });

    // 三台阶柱状阶梯可视化
    const steps = [
      { x: DX - 255, h: 170, lbl: 'r(A) = n', res: 'r(A*) = n', ex: 'diag(1,2,3) → 3', col: OK, at: s('C08') },
      { x: DX,       h: 105, lbl: 'r(A) = n−1', res: 'r(A*) = 1', ex: 'r=2 阵 → r(A*)=1', col: C.peri, at: s('C09') },
      { x: DX + 255, h: 56,  lbl: 'r(A) ≤ n−2', res: 'r(A*) = 0', ex: '秩 1 阵 → A*=O', col: C.free, at: s('G03') },
    ];
    const baseY = DY + 210;
    steps.forEach(st => {
      const ga = wA * gin(st.at);
      if (ga <= 0) return;
      ctx.save(); ctx.globalAlpha = ga * 0.2; ctx.fillStyle = st.col;
      ctx.fillRect(st.x - 108, baseY - st.h, 216, st.h);
      ctx.globalAlpha = ga; ctx.strokeStyle = st.col; ctx.lineWidth = 3.5;
      ctx.strokeRect(st.x - 108, baseY - st.h, 216, st.h);
      ctx.restore();
      ctag(st.res, st.x, baseY - st.h - 24, { px: 26, a: ga, color: st.col, font: F.serif });
      ctag(st.lbl, st.x, baseY - st.h / 2 - 8, { px: 22, a: ga, color: C.ink, font: F.serif });
      ctag(st.ex, st.x, baseY + 26, { px: 19, a: ga, color: C.inkMid });
    });
  }

  // ── 红线警报：行+列变换边界与套路卡 ──
  function shotWarn() {
    const a = B.win(s('D01') - 0.1, 1e9); if (a <= 0) return;
    B.qhead('绝对红线：行/列变换何时能混用、何时严禁动列！', a, C.free);

    B.card(DX, DY - 195, 820, 108, a * gin(s('G04')), C.free);
    texAt('q4_bad', DX, DY - 195, 22, { alpha: a * gin(s('G04')) });
    B.cross(DX + 365, DY - 195, prog(B.t, s('G04'), s('G04') + 0.45), a * gin(s('G04')), 28);

    const gRule = a * gin(s('C11'));
    if (gRule > 0) {
      B.card(DX - 210, DY + 35, 385, 220, gRule, OK);
      ctag('✓ 允许行 + 列混用', DX - 210, DY - 35, { px: 26, a: gRule, color: OK, font: F.serif });
      ctag('· 求矩阵的秩 rank(A)', DX - 210, DY + 18, { px: 22, a: gRule, color: C.ink });
      ctag('· 算行列式 det(A)', DX - 210, DY + 62, { px: 22, a: gRule, color: C.ink });
      ctag('· 化等价标准形 PAQ', DX - 210, DY + 106, { px: 22, a: gRule, color: C.ink });

      B.card(DX + 210, DY + 35, 385, 220, gRule, C.free);
      ctag('✗ 严禁动列（只准行！）', DX + 210, DY - 35, { px: 26, a: gRule, color: C.free, font: F.serif });
      ctag('· 解方程组 Ax = b', DX + 210, DY + 18, { px: 22, a: gRule, color: C.ink });
      ctag('· 求基础解系 N(A)', DX + 210, DY + 62, { px: 22, a: gRule, color: C.ink });
      ctag('· 高斯消元求逆 A⁻¹', DX + 210, DY + 106, { px: 22, a: gRule, color: C.ink });
    }
    ctag('下一段 6.4：四大全学期高频秩与空间证明压轴！→', DX, DY + 220, { px: 27, a: a * gin(s('D02')), color: C.ds, font: F.serif });
  }

  function draw(t) {
    B.frame(t, () => { shotQ1(); shotPAQ(); shotAdj(); shotWarn(); });
  }
  return { TL, draw };
}
